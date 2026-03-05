import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import dotenv from 'dotenv';
import { User } from '../models/index.js';

dotenv.config();

const getOwnerEmails = () =>
  (process.env.OWNER_EMAILS || '')
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL
    },
    async (_accessToken, _refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0]?.value?.toLowerCase();
        if (!email) {
          return done(new Error('Google account missing email'));
        }

        const isOwner = getOwnerEmails().includes(email);
        const [user] = await User.findOrCreate({
          where: { email },
          defaults: {
            name: profile.displayName || 'Cliente',
            googleId: profile.id,
            role: isOwner ? 'owner' : 'client'
          }
        });

        if (user.googleId !== profile.id || user.role !== (isOwner ? 'owner' : 'client')) {
          user.googleId = profile.id;
          user.role = isOwner ? 'owner' : 'client';
          await user.save();
        }

        return done(null, user);
      } catch (error) {
        return done(error);
      }
    }
  )
);

export default passport;
