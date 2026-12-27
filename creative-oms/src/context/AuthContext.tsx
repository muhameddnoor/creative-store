import React, { createContext, useContext, useEffect, useState } from 'react';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '../lib/firebase';
import { StaffUser, UserRole } from '../types/oms';

interface AuthContextValue {
  user: StaffUser | null;
  loading: boolean;
  isLiveAuth: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  loginDemoRole: (role: UserRole) => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const DEMO_USER_KEY = 'cr_oms_demo_staff';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<StaffUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isFirebaseConfigured && auth && db) {
      const unsub = onAuthStateChanged(auth, async (fbUser) => {
        if (!fbUser) {
          setUser(null);
          setLoading(false);
          return;
        }
        try {
          const snap = await getDoc(doc(db!, 'users', fbUser.uid));
          if (snap.exists() && snap.data().active === true) {
            setUser({
              uid: fbUser.uid,
              email: fbUser.email || '',
              displayName: snap.data().displayName || fbUser.email || 'Staff',
              role: snap.data().role as UserRole,
              active: true,
            });
          } else {
            await signOut(auth!);
            setUser(null);
          }
        } catch {
          setUser(null);
        }
        setLoading(false);
      });
      return () => unsub();
    }

    // Local preview mode (no public sign-up — pre-authorized Owner/Staff session)
    try {
      const raw = sessionStorage.getItem(DEMO_USER_KEY);
      if (raw) setUser(JSON.parse(raw) as StaffUser);
    } catch {
      /* ignore */
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    if (isFirebaseConfigured && auth) {
      try {
        await signInWithEmailAndPassword(auth, email, password);
        return { ok: true };
      } catch {
        return { ok: false, error: 'Invalid authorized staff credentials.' };
      }
    }
    if (!email.trim() || password.length < 4) {
      return { ok: false, error: 'Enter staff email and password (demo: min 4 chars).' };
    }
    const staff: StaffUser = {
      uid: 'staff-owner',
      email: email.trim(),
      displayName: 'CREATIVE® Owner',
      role: 'OWNER',
      active: true,
    };
    sessionStorage.setItem(DEMO_USER_KEY, JSON.stringify(staff));
    setUser(staff);
    return { ok: true };
  };

  const loginDemoRole = (role: UserRole) => {
    const names: Record<UserRole, string> = {
      OWNER: 'CREATIVE® Owner',
      ADMIN: 'Operations Admin',
      PRODUCTION: 'Production Lead',
      SHIPPING: 'Shipping Coordinator',
    };
    const staff: StaffUser = {
      uid: `staff-${role.toLowerCase()}`,
      email: `${role.toLowerCase()}@creative-eg.internal`,
      displayName: names[role],
      role,
      active: true,
    };
    sessionStorage.setItem(DEMO_USER_KEY, JSON.stringify(staff));
    setUser(staff);
  };

  const logout = async () => {
    if (isFirebaseConfigured && auth) {
      await signOut(auth);
    }
    sessionStorage.removeItem(DEMO_USER_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, isLiveAuth: isFirebaseConfigured, login, loginDemoRole, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
