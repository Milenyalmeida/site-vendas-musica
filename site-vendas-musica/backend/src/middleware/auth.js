import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';

const isMusician = (user) => user?.type === 'musico' || user?.role === 'owner';
const BEARER_REGEX = /^Bearer\s+(.+)$/i;

export const authRequired = (req, res, next) => {
  const header = req.headers.authorization || '';
  const match = header.match(BEARER_REGEX);
  const token = match?.[1]?.trim() || '';

  if (!token) {
    return res.status(401).json({ error: 'Missing token' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;
    return next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

export const ownerOnly = async (req, res, next) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ error: 'Missing user context' });
    }

    const dbUser = await User.findByPk(req.user.id);
    if (!dbUser) {
      return res.status(401).json({ error: 'User not found' });
    }

    req.user.type = dbUser.type;
    req.user.role = dbUser.role;

    if (!isMusician(req.user)) {
      return res.status(403).json({ error: 'Owner access required' });
    }

    return next();
  } catch (error) {
    console.error('Owner auth error:', error);
    return res.status(500).json({ error: 'Failed to validate user permissions' });
  }
};
