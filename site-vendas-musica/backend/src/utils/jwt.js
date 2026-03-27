import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const resolveType = (user) => {
  if (user?.type === 'musico') {
    return 'musico';
  }

  if (user?.role === 'owner') {
    return 'musico';
  }

  return 'cliente';
};

const toLegacyRole = (type) => (type === 'musico' ? 'owner' : 'client');

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET?.trim();
  
  if (!secret || secret === 'change_me' || secret.length < 8) {
    throw new Error(
      'JWT_SECRET must be set in environment variables and be at least 8 characters long. ' +
      'Current value is invalid or too weak.'
    );
  }
  
  return secret;
};

export const issueToken = (user) => {
  const type = resolveType(user);

  return jwt.sign(
    {
      id: user.id,
      name: user.name,
      email: user.email,
      type,
      role: toLegacyRole(type),
      subscriptionPlan: user.subscriptionPlan || 'none',
      subscriptionCycle: user.subscriptionCycle || 'monthly',
      subscriptionStatus: user.subscriptionStatus || 'inactive'
    },
    getJwtSecret(),
    { expiresIn: '2h' }
  );
};
