import React, {
  createContext,
  useCallback,
  useContext,
  useState,
} from 'react';

const ADMIN_CREDENTIAL_KEY = 'tra_admin_credential_v1';

interface StoredCredential {
  salt: string;
  hash: string;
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

function readStoredCredential(): StoredCredential | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(ADMIN_CREDENTIAL_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredCredential>;
    if (typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
      return { salt: parsed.salt, hash: parsed.hash };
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

async function hashPasswordWithSalt(
  password: string,
  salt: string
): Promise<string> {
  const input = `${salt}:${password}`;
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const encoded = new TextEncoder().encode(input);
    const digest = await window.crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(digest), (b) =>
      b.toString(16).padStart(2, '0')
    ).join('');
  }
  // Deterministic fallback if SubtleCrypto is unavailable in a non-HTTPS context
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16);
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

  const currentHash = await hashPasswordWithSalt(
    params.currentPassword,
    stored.salt
  );
  if (currentHash !== stored.hash) {
    return { ok: false, error: 'Current password is incorrect.' };
  }

  if (params.newPassword.length < 8) {
    return {
      ok: false,
      error: 'New password must be at least 8 characters.',
    };
  }

  const nextSalt = generateSaltHex();
  const nextHash = await hashPasswordWithSalt(params.newPassword, nextSalt);
  try {
    window.localStorage.setItem(
      ADMIN_CREDENTIAL_KEY,
      JSON.stringify({ salt: nextSalt, hash: nextHash })
    );
  } catch {
    return { ok: false, error: 'Unable to update saved password.' };
  }
  return { ok: true };
}

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [needsSetup, setNeedsSetup] = useState<boolean>(
    () => !readStoredCredential()
  );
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
    const hash = await hashPasswordWithSalt(password, salt);
    try {
      window.localStorage.setItem(
        ADMIN_CREDENTIAL_KEY,
        JSON.stringify({ salt, hash })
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

    const candidateHash = await hashPasswordWithSalt(password, stored.salt);
    if (candidateHash !== stored.hash) {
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
