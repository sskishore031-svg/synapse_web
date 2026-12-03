import { useEffect, useState } from 'react';

/**
 * Delays updating the returned value until `delayMs` has elapsed
 * since the last change to `value`, preventing excessive API calls or filtering.
 */
export function useDebounce<T>(value: T, delayMs = 300): T {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebounced(value);
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
}
