/**
 * UI preferences that are not settings: values the interface remembers for
 * the visitor but that must never enter `gp_settings_v1`, a backup export or
 * an import diff. Stored under their own keys, through the same GM /
 * localStorage pair the settings use.
 */

function storage() {
  if (typeof GM_getValue === 'function') {
    return {
      get: (key) => GM_getValue(key, null),
      set: (key, value) => GM_setValue(key, value),
    };
  }
  if (typeof localStorage !== 'undefined') {
    return {
      get: (key) => localStorage.getItem(key),
      set: (key, value) => localStorage.setItem(key, String(value)),
    };
  }
  return null;
}

/** A stored number, or `fallback` when it is missing, unreadable or not numeric. */
export function readNumberPref(key, fallback) {
  try {
    const store = storage();
    if (!store) return fallback;
    const raw = store.get(key);
    if (raw === null || raw === undefined || raw === '') return fallback;
    const value = typeof raw === 'number' ? raw : Number(String(raw).trim());
    return Number.isFinite(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

/** Persist a number; `false` means the storage refused it and the caller keeps going. */
export function writeNumberPref(key, value) {
  try {
    const store = storage();
    if (!store) return false;
    store.set(key, Number(value));
    return true;
  } catch {
    return false;
  }
}
