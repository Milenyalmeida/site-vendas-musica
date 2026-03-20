import jwt from 'jsonwebtoken';

const isMusician = (user) => user?.type === 'musico' || user?.role === 'owner';

export const authRequired = (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.replace('Bearer ', '').trim();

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

export const ownerOnly = (req, res, next) => {
  if (!isMusician(req.user)) {
    return res.status(403).json({ error: 'Owner access required' });
  }

  return next();
};
