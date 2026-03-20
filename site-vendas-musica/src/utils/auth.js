const AUTH_STORAGE_KEY = 'auth_session';
const AUTH_EVENT = 'auth:changed';

const apiBaseUrl = (process.env.REACT_APP_API_URL || 'http://localhost:4000').replace(/\/+$/, '');

const notifyAuthChange = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(AUTH_EVENT));
  }
};

const safeParse = (value) => {
  try {
    return JSON.parse(value);
  } catch (_error) {
    return null;
  }
};

export const getApiBaseUrl = () => apiBaseUrl;

export const getAuthSession = () => {
  const raw = localStorage.getItem(AUTH_STORAGE_KEY);
  if (!raw) return null;

  const parsed = safeParse(raw);
  if (!parsed?.token) {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    return null;
  }

  return parsed;
};

export const setAuthSession = ({ token, user }) => {
  if (!token) return;

  const session = {
    token,
    user: user || null,
    loginAt: new Date().toISOString()
  };

  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
  notifyAuthChange();
};

export const clearAuthSession = () => {
  localStorage.removeItem(AUTH_STORAGE_KEY);
  notifyAuthChange();
};

export const getAuthToken = () => getAuthSession()?.token || null;

export const getAuthUser = () => getAuthSession()?.user || null;

export const isLoggedIn = () => Boolean(getAuthToken());

export const isOwnerLoggedIn = () => {
  const user = getAuthUser();
  return user?.type === 'musico' || user?.role === 'owner';
};

export const subscribeAuthChanges = (callback) => {
  const handler = () => callback(getAuthSession());

  window.addEventListener('storage', handler);
  window.addEventListener(AUTH_EVENT, handler);

  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener(AUTH_EVENT, handler);
  };
};
