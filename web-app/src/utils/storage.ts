export interface StoredUser {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  auth_token?: string;
  avatar_url?: string | null;
}

const USER_KEY = 'synapse_web_user';
export const AUTH_EXPIRED_EVENT = 'synapse:auth-expired';

export function getStoredUser(): StoredUser | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as StoredUser) : null;
  } catch {
    return null;
  }
}

export function setStoredUser(user: StoredUser | null): void {
  if (!user) {
    localStorage.removeItem(USER_KEY);
    return;
  }
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearSession(notify = false): void {
  localStorage.removeItem(USER_KEY);
  if (notify) {
    window.dispatchEvent(new CustomEvent(AUTH_EXPIRED_EVENT));
  }
}
