import React, {
  createContext,
  useCallback,
  useContext,
  useState,
} from 'react';

const ADMIN_CREDENTIAL_KEY = 'tra_admin_credential_v2';
const LEGACY_ADMIN_CREDENTIAL_KEYS = ['tra_admin_credential_v1'] as const;
const PBKDF2_ITERATIONS = 100_000;

interface StoredCredential {
  salt: string;
  hash: string;
  algo?: 'pbkdf2-sha256' | 'sha256';
}

export interface DeveloperPasswordUpdateInput {
  currentPassword: string;
  newPassword: string;
  developerAuthorized: boolean;
}

interface AdminAuthContextValue {
  loading: boolean;
  needsSetup: boolean;
  authenticated: boolean;
  setupAdmin: (password: string) => Promise<{ ok: boolean; error?: string }>;
  login: (password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

function clearLegacyAdminCredentials(): void {
  if (typeof window === 'undefined') return;
  try {
    LEGACY_ADMIN_CREDENTIAL_KEYS.forEach((legacyKey) => {
      window.localStorage.removeItem(legacyKey);
    });
  } catch {
    // Ignore storage removal errors
  }
}

function readStoredCredential(): StoredCredential | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(ADMIN_CREDENTIAL_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredCredential>;
    if (typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
      return {
        salt: parsed.salt,
        hash: parsed.hash,
        algo: parsed.algo === 'pbkdf2-sha256' ? 'pbkdf2-sha256' : 'sha256',
      };
    }
    return null;
  } catch {
    return null;
  }
}

function generateSaltHex(): string {
  const bytes = new Uint8Array(16);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function hexToBytes(hex: string): Uint8Array {
  const clean = hex.length % 2 === 0 ? hex : `0${hex}`;
  const bytes = new Uint8Array(clean.length / 2);
  for (let i = 0; i < bytes.length; i += 1) {
    bytes[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16) || 0;
  }
  return bytes;
}

function timingSafeEqualString(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function hashPasswordWithSalt(
  password: string,
  salt: string,
  algo: 'pbkdf2-sha256' | 'sha256' = 'pbkdf2-sha256'
): Promise<{ hash: string; algo: 'pbkdf2-sha256' | 'sha256' }> {
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const encoder = new TextEncoder();
    if (algo === 'pbkdf2-sha256') {
      try {
        const keyMaterial = await window.crypto.subtle.importKey(
          'raw',
          encoder.encode(password),
          { name: 'PBKDF2' },
          false,
          ['deriveBits']
        );
        const saltBytes = hexToBytes(salt);
        const derivedBits = await window.crypto.subtle.deriveBits(
          {
            name: 'PBKDF2',
            salt: saltBytes as BufferSource,
            iterations: PBKDF2_ITERATIONS,
            hash: 'SHA-256',
          },
          keyMaterial,
          256
        );
        return {
          algo: 'pbkdf2-sha256',
          hash: Array.from(new Uint8Array(derivedBits), (b) =>
            b.toString(16).padStart(2, '0')
          ).join(''),
        };
      } catch {
        // Fall through to SHA-256 if PBKDF2 is unavailable
      }
    }

    const digest = await window.crypto.subtle.digest(
      'SHA-256',
      encoder.encode(`${salt}:${password}`)
    );
    return {
      algo: 'sha256',
      hash: Array.from(new Uint8Array(digest), (b) =>
        b.toString(16).padStart(2, '0')
      ).join(''),
    };
  }

  // Deterministic fallback if SubtleCrypto is unavailable in a non-HTTPS context
  const input = `${salt}:${password}`;
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return { algo: 'sha256', hash: (hash >>> 0).toString(16) };
}

/**
 * Developer-only password rotation guard.
 * Not exposed on AdminAuthContext or any Admin UI controls so regular admin
 * users cannot trigger password changes. Only callable when running in an
 * authorized developer context (Vite DEV build mode + explicit developer flag).
 */
export async function developerUpdateAdminPassword(
  params: DeveloperPasswordUpdateInput
): Promise<{ ok: boolean; error?: string }> {
  const isDevRuntime = Boolean(import.meta.env?.DEV);
  if (!isDevRuntime || params.developerAuthorized !== true) {
    return {
      ok: false,
      error:
        'Forbidden: Password updates are restricted strictly to authorized developer access.',
    };
  }

  const stored = readStoredCredential();
  if (!stored) {
    return { ok: false, error: 'No stored credential found.' };
  }

  const { hash: currentHash } = await hashPasswordWithSalt(
    params.currentPassword,
    stored.salt,
    stored.algo
  );
  if (!timingSafeEqualString(currentHash, stored.hash)) {
    return { ok: false, error: 'Current password is incorrect.' };
  }

  if (params.newPassword.length < 8) {
    return {
      ok: false,
      error: 'New password must be at least 8 characters.',
    };
  }

  const nextSalt = generateSaltHex();
  const nextDerived = await hashPasswordWithSalt(
    params.newPassword,
    nextSalt,
    'pbkdf2-sha256'
  );
  try {
    window.localStorage.setItem(
      ADMIN_CREDENTIAL_KEY,
      JSON.stringify({
        salt: nextSalt,
        hash: nextDerived.hash,
        algo: nextDerived.algo,
      })
    );
  } catch {
    return { ok: false, error: 'Unable to update saved password.' };
  }
  return { ok: true };
}

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [needsSetup, setNeedsSetup] = useState<boolean>(() => {
    clearLegacyAdminCredentials();
    return !readStoredCredential();
  });
  // Session state lives strictly in React memory
  const [authenticated, setAuthenticated] = useState<boolean>(false);

  const setupAdmin = useCallback(async (password: string) => {
    if (readStoredCredential()) {
      setNeedsSetup(false);
      return {
        ok: false,
        error: 'An admin password is already configured on this browser.',
      };
    }
    if (password.length < 8) {
      return {
        ok: false,
        error: 'Password must be at least 8 characters long.',
      };
    }

    const salt = generateSaltHex();
    const derived = await hashPasswordWithSalt(password, salt, 'pbkdf2-sha256');
    try {
      window.localStorage.setItem(
        ADMIN_CREDENTIAL_KEY,
        JSON.stringify({ salt, hash: derived.hash, algo: derived.algo })
      );
    } catch {
      return {
        ok: false,
        error: 'Unable to save admin password in browser storage.',
      };
    }

    setNeedsSetup(false);
    setAuthenticated(true);
    return { ok: true };
  }, []);

  const login = useCallback(async (password: string) => {
    const stored = readStoredCredential();
    if (!stored) {
      setNeedsSetup(true);
      return {
        ok: false,
        error: 'No admin password has been set up yet.',
      };
    }

    const { hash: candidateHash } = await hashPasswordWithSalt(
      password,
      stored.salt,
      stored.algo
    );
    if (!timingSafeEqualString(candidateHash, stored.hash)) {
      return {
        ok: false,
        error: 'Incorrect administrator password.',
      };
    }

    setAuthenticated(true);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    setAuthenticated(false);
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{
        loading: false,
        needsSetup,
        authenticated,
        setupAdmin,
        login,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export function useAdminAuth(): AdminAuthContextValue {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  }
  return ctx;
}
