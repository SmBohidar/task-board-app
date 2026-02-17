// Storage Keys - prefixed to avoid collision with other apps
export const STORAGE_KEYS = {
  TASKS: "taskboard_tasks",
  TAGS: "taskboard_tags",
  THEME: "taskboard_theme",
  AUTH: "taskboard_auth",
} as const;

/**
 * Safe JSON Get from localStorage
 * Returns fallback if key doesn't exist, value is corrupted, or parse fails
 */
export function safeGet<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    if (value === null) return fallback;
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

/**
 * Safe JSON Set to localStorage
 * Handles write failures gracefully
 */
export function safeSet(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    console.error("Storage write failed for key:", key);
  }
}

/**
 * Safe Remove from localStorage
 */
export function safeRemove(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    console.error("Storage remove failed for key:", key);
  }
}

/**
 * Session storage safe get (for temporary auth)
 */
export function sessionGet<T>(key: string, fallback: T): T {
  try {
    const value = sessionStorage.getItem(key);
    if (value === null) return fallback;
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

/**
 * Session storage safe set
 */
export function sessionSet(key: string, value: unknown): void {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    console.error("Session storage write failed for key:", key);
  }
}

/**
 * Session storage safe remove
 */
export function sessionRemove(key: string): void {
  try {
    sessionStorage.removeItem(key);
  } catch {
    console.error("Session storage remove failed for key:", key);
  }
}

/**
 * Check if auth exists in either localStorage or sessionStorage
 */
export function isAuthenticated(): boolean {
  return (
    safeGet<boolean>(STORAGE_KEYS.AUTH, false) === true ||
    sessionGet<boolean>(STORAGE_KEYS.AUTH, false) === true
  );
}
