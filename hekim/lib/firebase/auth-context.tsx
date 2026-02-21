"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { onAuthStateChanged, signOut as firebaseSignOut, type User } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { getFirebaseAuth, getFirestoreDb, isFirebaseConfigured } from "./config";
import type { User as HekimUser } from "@/types";

interface AuthState {
  user: User | null;
  userProfile: HekimUser | null;
  loading: boolean;
}

interface AuthContextValue extends AuthState {
  signOut: () => Promise<void>;
  refreshUserProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    userProfile: null,
    loading: true,
  });

  useEffect(() => {
    if (!isFirebaseConfigured()) {
      setState({ user: null, userProfile: null, loading: false });
      return;
    }
    const auth = getFirebaseAuth();
    const db = getFirestoreDb();

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const profileDoc = await getDoc(doc(db, "users", firebaseUser.uid));
          const profile = profileDoc.exists()
            ? (profileDoc.data() as HekimUser)
            : null;
          setState({
            user: firebaseUser,
            userProfile: profile,
            loading: false,
          });
        } catch {
          setState({
            user: firebaseUser,
            userProfile: null,
            loading: false,
          });
        }
      } else {
        setState({ user: null, userProfile: null, loading: false });
      }
    });

    return () => unsubscribe();
  }, []);

  const signOut = useCallback(async () => {
    if (!isFirebaseConfigured()) return;
    const auth = getFirebaseAuth();
    await firebaseSignOut(auth);
    setState({ user: null, userProfile: null, loading: false });
  }, []);

  const refreshUserProfile = useCallback(async () => {
    if (!isFirebaseConfigured() || !state.user) return;
    const db = getFirestoreDb();
    try {
      const profileDoc = await getDoc(doc(db, "users", state.user.uid));
      const profile = profileDoc.exists()
        ? (profileDoc.data() as HekimUser)
        : null;
      setState((prev) => ({ ...prev, userProfile: profile }));
    } catch {
      // keep current state
    }
  }, [state.user]);

  const value: AuthContextValue = {
    ...state,
    signOut,
    refreshUserProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuthContext must be used within AuthProvider");
  }
  return ctx;
}
