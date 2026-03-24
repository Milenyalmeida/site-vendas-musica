import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { Op } from 'sequelize';
import { authRequired } from '../middleware/auth.js';
import { issueToken } from '../utils/jwt.js';
import { User, UserCredential } from '../models/index.js';
import { normalizeText } from '../utils/validation.js';

const router = Router();

const MIN_PASSWORD_LENGTH = 6;
const USER_TYPES = {
  CLIENTE: 'cliente',
  MUSICO: 'musico'
};

const normalizeUserType = (value) => {
  const normalized = String(value || '').trim().toLowerCase();
  if (['musico', 'músico', 'owner'].includes(normalized)) {
    return USER_TYPES.MUSICO;
  }

  return USER_TYPES.CLIENTE;
};

const parseRequestedType = (value) => {
  if (typeof value === 'undefined' || value === null || String(value).trim() === '') {
    return null;
  }

  return normalizeUserType(value);
};

const userTypeFromLegacyRole = (role) => (role === 'owner' ? USER_TYPES.MUSICO : USER_TYPES.CLIENTE);
const toLegacyRole = (userType) => (userType === USER_TYPES.MUSICO ? 'owner' : 'client');

const normalizeEmailRaw = (value) => String(value || '').trim().toLowerCase().replace(/\s+/g, '');

const canonicalizeEmail = (email) => {
  const normalized = normalizeEmailRaw(email);
  const [localPart, domainPart] = normalized.split('@');

  if (!localPart || !domainPart) {
    return normalized;
  }

  if (domainPart === 'gmail.com' || domainPart === 'googlemail.com') {
    const localWithoutAlias = localPart.split('+')[0].replace(/\./g, '');
    return `${localWithoutAlias}@gmail.com`;
  }

  return normalized;
};

const normalizeEmail = (value) => canonicalizeEmail(value);

const getEmailCandidates = (value) => {
  const raw = normalizeEmailRaw(value);
  const canonical = canonicalizeEmail(raw);

  return raw && raw !== canonical ? [canonical, raw] : [canonical];
};

const resolveUserType = (user) => normalizeUserType(user?.type || userTypeFromLegacyRole(user?.role));

const serializeUser = (user) => {
  const type = resolveUserType(user);

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    type,
    role: toLegacyRole(type),
    subscriptionPlan: user.subscriptionPlan || 'none',
    subscriptionCycle: user.subscriptionCycle || 'monthly',
    subscriptionStatus: user.subscriptionStatus || 'inactive',
    subscriptionStartedAt: user.subscriptionStartedAt || null
  };
};

const applyAccessType = (user, userType) => {
  user.type = userType;
  user.role = toLegacyRole(userType);
};

router.post('/register', async (req, res) => {
  try {
    const name = normalizeText(req.body?.name, { minLength: 2, maxLength: 120 });
    const emailCandidates = getEmailCandidates(req.body?.email);
    const email = emailCandidates[0];
    const password = String(req.body?.password || '');
    const requestedType = parseRequestedType(req.body?.type);

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email and password are required' });
    }

    if (email.length > 254 || !email.includes('@')) {
      return res.status(400).json({ error: 'Invalid email' });
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
      return res.status(400).json({ error: `Password must have at least ${MIN_PASSWORD_LENGTH} characters` });
    }

    const existingUser = await User.findOne({
      where: {
        email: emailCandidates.length > 1 ? { [Op.in]: emailCandidates } : email
      },
      include: [{ model: UserCredential, as: 'credential' }]
    });

    if (existingUser?.credential) {
      return res.status(409).json({ error: 'Email already registered' });
    }

    const userType = requestedType || USER_TYPES.CLIENTE;
    const passwordHash = await bcrypt.hash(password, 12);

    let user = existingUser;

    if (!user) {
      user = await User.create({
        name,
        email,
        type: userType,
        role: toLegacyRole(userType)
      });
    } else {
      user.name = name;
      user.email = email;
      applyAccessType(user, requestedType || resolveUserType(user));
      await user.save();
    }

    await UserCredential.create({
      userId: user.id,
      passwordHash
    });

    const token = issueToken(user);

    return res.status(201).json({
      token,
      user: serializeUser(user)
    });
  } catch (error) {
    console.error('Register error:', error);
    return res.status(500).json({ error: 'Failed to register user' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const emailCandidates = getEmailCandidates(req.body?.email);
    const email = emailCandidates[0];
    const password = String(req.body?.password || '');

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await User.findOne({
      where: {
        email: emailCandidates.length > 1 ? { [Op.in]: emailCandidates } : email
      },
      include: [{ model: UserCredential, as: 'credential' }]
    });

    if (!user?.credential) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const passwordCandidates = password === password.trim() ? [password] : [password, password.trim()];

    let matches = false;
    for (const candidate of passwordCandidates) {
      if (await bcrypt.compare(candidate, user.credential.passwordHash)) {
        matches = true;
        break;
      }
    }

    if (!matches) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const expectedType = resolveUserType(user);
    const expectedRole = toLegacyRole(expectedType);

    if (user.type !== expectedType || user.role !== expectedRole) {
      applyAccessType(user, expectedType);
      await user.save();
    }

    const token = issueToken(user);

    return res.json({
      token,
      user: serializeUser(user)
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ error: 'Failed to login' });
  }
});

router.get('/me', authRequired, async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    return res.json({ user: serializeUser(user) });
  } catch (error) {
    console.error('Me error:', error);
    return res.status(500).json({ error: 'Failed to load current user' });
  }
});

router.post('/subscription', authRequired, async (req, res) => {
  return res.status(410).json({
    error: 'Direct subscription activation is disabled. Use /subscriptions/checkout to process payment first.'
  });
});

export default router;
