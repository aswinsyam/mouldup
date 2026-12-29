export const AUTH_STORAGE_KEY = 'mould_up_user';

const normalizeUser = (value) => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  if (typeof value.email !== 'string' || !value.email.trim()) return null;

  return {
    name: typeof value.name === 'string' ? value.name : '',
    email: value.email,
    isMember: value.isMember === true,
    membershipTier:
      typeof value.membershipTier === 'string' ? value.membershipTier : null,
    joinedDate:
      typeof value.joinedDate === 'string'
        ? value.joinedDate
        : new Date().toISOString().split('T')[0],
  };
};

export const readUser = () => {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    return normalizeUser(JSON.parse(raw));
  } catch {
    return null;
  }
};

export const writeUser = (user) => {
  try {
    const normalized = normalizeUser(user);
    if (normalized) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(normalized));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  } catch (error) {
    console.error('Failed to save user to localStorage', error);
  }
};

export const clearUser = () => {
  try {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear user from localStorage', error);
  }
};