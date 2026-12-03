import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { clearSession, getStoredUser } from '../utils/storage';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '');

export class ApiError extends Error {
  statusCode?: number;
  isNetworkError: boolean;
  details?: unknown;

  constructor(message: string, statusCode?: number, isNetworkError = false, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.isNetworkError = isNetworkError;
    this.details = details;
  }
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const user = getStoredUser();
  if (user?.id) {
    config.headers['X-User-Id'] = String(user.id);
  }
  if (user?.email) {
    config.headers['X-User-Email'] = user.email;
  }
  if (user?.auth_token) {
    config.headers.Authorization = `Bearer ${user.auth_token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    const body = response.data;
    if (body && typeof body === 'object' && body.status === 'error' && body.success === false) {
      throw new ApiError(body.message || 'Request failed.', response.status, false, body);
    }
    return response;
  },
  (error: AxiosError<{ message?: string }>) => {
    const status = error.response?.status;
    if (status === 401) {
      clearSession(true);
    }
    const serverMessage = error.response?.data?.message;
    const isNetwork = !error.response;
    const message =
      serverMessage ||
      (isNetwork
        ? 'Unable to reach the SYNAPSE backend. Verify XAMPP Apache is running.'
        : error.message || 'An unexpected error occurred.');
    return Promise.reject(new ApiError(message, status, isNetwork, error.response?.data));
  }
);

export function toFormUrlEncoded(fields: Record<string, string | number | boolean | undefined | null>): URLSearchParams {
  const params = new URLSearchParams();
  Object.entries(fields).forEach(([k, v]) => {
    if (v !== undefined && v !== null) {
      params.append(k, String(v));
    }
  });
  return params;
}

export function getUserQueryParams(overrideUserId?: number, overrideEmail?: string) {
  const user = getStoredUser();
  return {
    user_id: overrideUserId ?? user?.id,
    email: overrideEmail ?? user?.email,
  };
}
