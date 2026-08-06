import React, { createContext, useContext, useEffect, useState } from "react";
import type { User } from "firebase/auth";
import { toast } from "sonner";

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginAsAdmin: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, displayName: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  firebaseReady: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [firebaseReady, setFirebaseReady] = useState(false);

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;

    const init = async () => {
      try {
        const { auth } = await import("@/lib/firebase");
        if (!auth) throw new Error("Firebase auth not initialized");
        const { onAuthStateChanged } = await import("firebase/auth");
        setFirebaseReady(true);
        unsubscribe = onAuthStateChanged(auth, async (u) => {
          let admin = false;
          if (u) {
            try {
              const token = await u.getIdTokenResult();
              admin = token.claims.admin === true;
            } catch (error) {
              console.warn("Unable to verify administrator privileges:", error);
            }
          }
          setUser(u);
          setIsAdmin(admin);
          setLoading(false);
          // Auto-save customer profile for every authenticated user (catches existing users)
          if (u) {
            saveCustomerProfile(u);
          }
        });
      } catch {
        console.warn("Firebase not configured. Auth disabled.");
        setLoading(false);
      }
    };

    init();
    return () => unsubscribe?.();
  }, []);

  const saveCustomerProfile = async (u: User) => {
    try {
      const { db } = await import("@/lib/firebase");
      const { doc, setDoc, serverTimestamp } = await import("firebase/firestore");
      await setDoc(doc(db, "customers", u.uid), {
        uid: u.uid,
        email: u.email || "",
        displayName: u.displayName || "",
        photoURL: u.photoURL || "",
        lastLogin: serverTimestamp(),
      }, { merge: true });
    } catch (e) {
      console.warn("Failed to save customer profile:", e);
    }
  };

  const login = async (email: string, password: string) => {
    if (!firebaseReady) { toast.error("Firebase not configured"); return; }
    const { auth } = await import("@/lib/firebase");
    const { signInWithEmailAndPassword } = await import("firebase/auth");
    const result = await signInWithEmailAndPassword(auth, email, password);
    await saveCustomerProfile(result.user);
  };

  const loginAsAdmin = async (email: string, password: string) => {
    if (!firebaseReady) throw new Error("auth/firebase-not-ready");
    const { auth } = await import("@/lib/firebase");
    const { signInWithEmailAndPassword, signOut } = await import("firebase/auth");
    const result = await signInWithEmailAndPassword(auth, email, password);
    const token = await result.user.getIdTokenResult(true);
    if (token.claims.admin !== true) {
      await signOut(auth);
      setUser(null);
      setIsAdmin(false);
      const error = new Error("This account does not have administrator access.") as Error & { code: string };
      error.code = "auth/not-admin";
      throw error;
    }
    setUser(result.user);
    setIsAdmin(true);
  };

  const signup = async (email: string, password: string, displayName: string) => {
    if (!firebaseReady) { toast.error("Firebase not configured"); return; }
    const { auth } = await import("@/lib/firebase");
    const { createUserWithEmailAndPassword, updateProfile } = await import("firebase/auth");
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(result.user, { displayName });
    await saveCustomerProfile({ ...result.user, displayName } as User);
  };

  const loginWithGoogle = async () => {
    if (!firebaseReady) { toast.error("Firebase not configured"); return; }
    const { auth } = await import("@/lib/firebase");
    const { GoogleAuthProvider, signInWithPopup, signInWithRedirect } = await import("firebase/auth");
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      await saveCustomerProfile(result.user);
    } catch (popupError: any) {
      if (popupError?.code === "auth/popup-blocked" || popupError?.code === "auth/cancelled-popup-request" || popupError?.code === "auth/popup-closed-by-user") {
        await signInWithRedirect(auth, provider);
      } else {
        throw popupError;
      }
    }
  };

  const resetPassword = async (email: string) => {
    if (!firebaseReady) { toast.error("Firebase not configured"); return; }
    const { auth } = await import("@/lib/firebase");
    const { sendPasswordResetEmail } = await import("firebase/auth");
    await sendPasswordResetEmail(auth, email);
  };

  const logout = async () => {
    if (!firebaseReady) return;
    const { auth } = await import("@/lib/firebase");
    const { signOut } = await import("firebase/auth");
    await signOut(auth);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAdmin, loading, login, loginAsAdmin, signup, loginWithGoogle, logout, resetPassword, firebaseReady }}>
      {children}
    </AuthContext.Provider>
  );
};
