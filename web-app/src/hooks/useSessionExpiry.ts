import { useEffect } from 'react';
import { AUTH_EXPIRED_EVENT } from '../utils/storage';

/**
 * Subscribes to global 401 session expiry events emitted by apiClient.
 */
export function useSessionExpiry(onExpired: () => void) {
  useEffect(() => {
    const handler = () => onExpired();
    window.addEventListener(AUTH_EXPIRED_EVENT, handler);
    return () => window.removeEventListener(AUTH_EXPIRED_EVENT, handler);
  }, [onExpired]);
}
