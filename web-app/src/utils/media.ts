const BACKEND_ORIGIN = (
  import.meta.env.VITE_BACKEND_ORIGIN || 'http://localhost/Synapse_backend'
).replace(/\/+$/, '');

/**
 * Resolves a relative backend media path (e.g. "upload/profile/avatar.jpg")
 * into an absolute URL, preserving http(s), data, and blob URLs.
 */
export function resolveMediaUrl(rawPath?: string | null): string | null {
  if (!rawPath) return null;
  const trimmed = rawPath.trim();
  if (!trimmed) return null;
  if (/^(?:https?:|data:|blob:)/i.test(trimmed)) {
    return trimmed;
  }
  const cleanPath = trimmed.replace(/^\/+/, '');
  return `${BACKEND_ORIGIN}/${cleanPath}`;
}
