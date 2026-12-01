import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readLocal, rememberLogin } from '../../src/lib/localPrefs';

function memoryStorage() {
  const m = new Map<string, string>();
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
    keys: () => [...m.keys()],
  };
}

describe('rememberLogin', () => {
  let store: ReturnType<typeof memoryStorage>;
  beforeEach(() => {
    store = memoryStorage();
    vi.stubGlobal('localStorage', store);
  });
  afterEach(() => vi.unstubAllGlobals());

  it('keeps the employee ID when the box is ticked', () => {
    rememberLogin('remember.employeeId', '900002', true);
    expect(readLocal('remember.employeeId')).toBe('900002');
  });

  it('forgets a saved ID when the box is unticked', () => {
    rememberLogin('remember.employeeId', '900002', true);
    rememberLogin('remember.employeeId', '900002', false);
    expect(readLocal('remember.employeeId')).toBeNull();
  });

  it('stores only the sign-in name, under its own key', () => {
    rememberLogin('remember.hrEmail', 'hr@example.test', true);
    expect(store.keys()).toEqual(['talent-review.remember.hrEmail']);
  });

  it('does nothing harmful when storage is blocked', () => {
    vi.stubGlobal('localStorage', { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('blocked'); }, removeItem: () => { throw new Error('blocked'); } });
    expect(() => rememberLogin('remember.employeeId', '900002', true)).not.toThrow();
    expect(readLocal('remember.employeeId')).toBeNull();
  });
});
