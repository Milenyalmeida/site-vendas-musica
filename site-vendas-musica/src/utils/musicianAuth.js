const MUSICIAN_KEY = 'musician_session';
const OWNER_EMAILS = ['dono@escobarstore.com', 'admin@escobarstore.com'];

export const loginWithGoogle = (email = '', profile = {}) => {
  const normalizedEmail = String(email).trim().toLowerCase();
  const isOwner = OWNER_EMAILS.includes(normalizedEmail);

  if (!isOwner) {
    return { isOwner: false, profile: null };
  }

  const payload = {
    name: profile.name || 'Musico Independente',
    handle: profile.handle || '@palco.session',
    email: normalizedEmail,
    isOwner: true,
    loginAt: new Date().toISOString()
  };

  localStorage.setItem(MUSICIAN_KEY, JSON.stringify(payload));
  return { isOwner: true, profile: payload };
};

export const logoutMusician = () => {
  localStorage.removeItem(MUSICIAN_KEY);
};

export const getMusicianProfile = () => {
  const raw = localStorage.getItem(MUSICIAN_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch (error) {
    localStorage.removeItem(MUSICIAN_KEY);
    return null;
  }
};

export const isMusicianLoggedIn = () => Boolean(getMusicianProfile()?.isOwner);
