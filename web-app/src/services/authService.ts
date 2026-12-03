import { apiClient } from './apiClient';
import type { AuthResponse } from '../types/api';
import { clearSession, setStoredUser, type StoredUser } from '../utils/storage';
import { resolveMediaUrl } from '../utils/media';

export interface LoginPayload {
  email?: string;
  user_id?: number | string;
  password: string;
}

export interface SignupPayload {
  name: string;
  email: string;
  phone?: string;
  password: string;
  confirm_password?: string;
}

function persistAuthUser(data: AuthResponse): StoredUser | null {
  const user = data.user || data.data?.user;
  if (!user) return null;
  const stored: StoredUser = {
    id: user.id ?? user.user_id ?? data.user_id ?? 0,
    name: user.name,
    email: user.email,
    phone: user.phone ?? null,
    auth_token: data.token || data.auth_token || data.data?.token || data.data?.auth_token || user.auth_token,
    avatar_url: resolveMediaUrl(user.avatar_url || user.profile_image),
  };
  setStoredUser(stored);
  return stored;
}

export const authService = {
  async login(payload: LoginPayload): Promise<{ response: AuthResponse; user: StoredUser | null }> {
    const { data } = await apiClient.post<AuthResponse>('auth/login.php', payload);
    const user = persistAuthUser(data);
    return { response: data, user };
  },

  async signup(payload: SignupPayload): Promise<{ response: AuthResponse; user: StoredUser | null }> {
    const { data } = await apiClient.post<AuthResponse>('auth/signup.php', payload);
    const user = persistAuthUser(data);
    return { response: data, user };
  },

  async register(payload: SignupPayload): Promise<{ response: AuthResponse; user: StoredUser | null }> {
    const { data } = await apiClient.post<AuthResponse>('auth/register.php', payload);
    const user = persistAuthUser(data);
    return { response: data, user };
  },

  async forgotPassword(payload: { email?: string; user_id?: number | string }): Promise<AuthResponse> {
    const { data } = await apiClient.post<AuthResponse>('auth/forgot_password.php', payload);
    return data;
  },

  async resetPassword(payload: {
    email?: string;
    user_id?: number | string;
    new_password: string;
    confirm_password: string;
  }): Promise<AuthResponse> {
    const { data } = await apiClient.post<AuthResponse>('auth/reset_password.php', payload);
    return data;
  },

  logout(): void {
    clearSession(false);
  },
};
