import { Router } from 'express';
import passport from 'passport';
import { authRequired } from '../middleware/auth.js';
import { issueToken } from '../utils/jwt.js';

const router = Router();

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'], session: false }));

router.get(
  '/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: '/auth/failed' }),
  (req, res) => {
    const token = issueToken(req.user);
    return res.json({
      token,
      user: {
        id: req.user.id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role
      }
    });
  }
);

router.get('/me', authRequired, (req, res) => res.json({ user: req.user }));

router.get('/failed', (_req, res) => res.status(401).json({ error: 'Google authentication failed' }));

export default router;
