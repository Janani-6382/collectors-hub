import { useSearchParams } from 'react-router-dom';
import { useCallback } from 'react';

/**
 * Thin wrapper over useSearchParams that reads/writes a single key,
 * so filter selections persist in the URL and survive back/forward
 * navigation between pages (a required "logical requirement").
 */
export function useUrlState(key: string, defaultValue = '') {
  const [params, setParams] = useSearchParams();
  const value = params.get(key) ?? defaultValue;

  const setValue = useCallback(
    (next: string) => {
      const updated = new URLSearchParams(params);
      if (!next || next === defaultValue) {
        updated.delete(key);
      } else {
        updated.set(key, next);
      }
      setParams(updated, { replace: true });
    },
    [key, defaultValue, params, setParams]
  );

  return [value, setValue] as const;
}
