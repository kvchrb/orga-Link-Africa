import { useCallback, useEffect, useRef, useState } from 'react';
import { readJson, writeJson } from '../lib/storage';

/**
 * État React persisté dans le localStorage sous `key`.
 * - Lecture initiale depuis le stockage (sinon `initial`).
 * - Écriture automatique à chaque changement.
 * - Synchronisation entre onglets via l'événement `storage`.
 */
export function useLocalStorage<T>(
  key: string,
  initial: T | (() => T),
): [T, (value: T | ((prev: T) => T)) => void] {
  const getInitial = useCallback((): T => {
    const fallback =
      typeof initial === 'function' ? (initial as () => T)() : initial;
    return readJson<T>(key, fallback);
  }, [key, initial]);

  const [state, setState] = useState<T>(getInitial);

  // Évite d'écrire au tout premier rendu (valeur déjà en phase avec le stockage).
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    writeJson(key, state);
  }, [key, state]);

  // Synchronisation inter-onglets.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === key && e.newValue != null) {
        try {
          setState(JSON.parse(e.newValue) as T);
        } catch {
          /* ignore */
        }
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [key]);

  const set = useCallback(
    (value: T | ((prev: T) => T)) => setState(value),
    [],
  );

  return [state, set];
}
