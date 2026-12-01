// Per-browser conveniences for screens shown before sign-in. Storage may be unavailable.
const PREFIX = 'talent-review.';

export function readLocal(key: string): string | null {
  try {
    return localStorage.getItem(PREFIX + key);
  } catch {
    return null;
  }
}

export function writeLocal(key: string, value: string): void {
  try {
    localStorage.setItem(PREFIX + key, value);
  } catch {
    // Preferences simply will not persist.
  }
}

export function removeLocal(key: string): void {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    // Nothing stored, nothing to remove.
  }
}

/**
 * Sign-in name remembered on this browser only (employee ID or HR email); never a PIN or password.
 * Saved after a successful sign-in when the box is ticked, cleared when it is not.
 */
export function rememberLogin(key: 'remember.employeeId' | 'remember.hrEmail', value: string, remember: boolean): void {
  if (remember && value) writeLocal(key, value);
  else removeLocal(key);
}
