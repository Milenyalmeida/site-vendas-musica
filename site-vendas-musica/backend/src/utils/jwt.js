import jwt from 'jsonwebtoken';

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

export const issueToken = (user) => {
  const type = resolveType(user);

  return jwt.sign(
    { id: user.id, name: user.name, email: user.email, type, role: toLegacyRole(type) },
    process.env.JWT_SECRET,
    { expiresIn: '2h' }
  );
};
