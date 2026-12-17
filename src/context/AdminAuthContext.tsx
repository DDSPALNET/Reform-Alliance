import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db, googleProvider } from '../firebase';

const PRIMARY_ADMIN_EMAIL = 'dipedipo@gmail.com';
const LEGACY_ADMIN_CREDENTIAL_KEYS = [
  'tra_admin_credential_v1',
  'tra_admin_credential_v2',
] as const;

interface AdminAuthContextValue {
  loading: boolean;
  authReady: boolean;
  authenticated: boolean;
  user: User | null;
  authNotice: string | null;
  loginWithGoogle: () => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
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

async function checkIsAdminUser(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (user.email?.toLowerCase() === PRIMARY_ADMIN_EMAIL) {
    return true;
  }
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authenticated, setAuthenticated] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  useEffect(() => {
    clearLegacyAdminCredentials();
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setAuthenticated(false);
        setAuthNotice(null);
        setAuthReady(true);
        return;
      }

      const isAdmin = await checkIsAdminUser(nextUser);
      setAuthenticated(isAdmin);
      if (!isAdmin) {
        setAuthNotice(
          `Signed in as ${nextUser.email || 'this account'}, which does not have Secretariat Admin permissions.`
        );
      } else {
        setAuthNotice(null);
      }
      setAuthReady(true);
    });

    return unsubscribe;
  }, []);

  const loginWithGoogle = useCallback(async (): Promise<{
    ok: boolean;
    error?: string;
  }> => {
    setAuthNotice(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const isAdmin = await checkIsAdminUser(result.user);
      setUser(result.user);
      setAuthenticated(isAdmin);

      if (!isAdmin) {
        const msg = `The account ${result.user.email || ''} is not authorised for Secretariat Admin access.`;
        setAuthNotice(msg);
        return { ok: false, error: msg };
      }
      return { ok: true };
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Google sign-in could not be completed.';
      return { ok: false, error: message };
    }
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
    setAuthenticated(false);
    setUser(null);
    setAuthNotice(null);
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{
        loading: !authReady,
        authReady,
        authenticated,
        user,
        authNotice,
        loginWithGoogle,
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
