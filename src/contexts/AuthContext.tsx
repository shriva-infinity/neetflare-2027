import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut as firebaseSignOut,
  type User,
} from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import {
  auth,
  db,
  googleProvider,
  isFirebaseConfigured,
} from "@/lib/firebase";
import {
  checkIsAdminUser,
  ensureStudentProfile,
  getEffectiveSubscriptionStatus,
  updateStudentPreferences,
  type EditableStudentPreferences,
} from "@/services/userService";
import type { StudentProfile, SubscriptionStatus } from "@/types/firestore";

interface AuthContextValue {
  firebaseUser: User | null;
  profile: StudentProfile | null;
  effectiveSubscriptionStatus: SubscriptionStatus;
  isAdmin: boolean;
  loading: boolean;
  signingIn: boolean;
  authError: string | null;
  isFirebaseConfigured: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  updatePreferences: (prefs: EditableStudentPreferences) => Promise<void>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(isFirebaseConfigured);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth || !db) {
      setLoading(false);
      return;
    }

    // Complete redirect sign-in on mobile/tablet browsers if applicable
    getRedirectResult(auth).catch((err) => {
      const code = (err as { code?: string })?.code;
      if (code && code !== "auth/popup-closed-by-user") {
        setAuthError("Could not complete Google Sign-In. Please try again.");
      }
    });

    let unsubscribeProfile: (() => void) | null = null;

    const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      if (unsubscribeProfile) {
        unsubscribeProfile();
        unsubscribeProfile = null;
      }

      setFirebaseUser(user);

      if (!user) {
        setProfile(null);
        setIsAdmin(false);
        setLoading(false);
        return;
      }

      try {
        const ensured = await ensureStudentProfile(user);
        setProfile(ensured);

        const adminFlag = await checkIsAdminUser(user.uid);
        setIsAdmin(adminFlag);

        const userRef = doc(db!, "users", user.uid);
        unsubscribeProfile = onSnapshot(
          userRef,
          (snap) => {
            if (snap.exists()) {
              setProfile(snap.data() as StudentProfile);
            }
          },
          () => {
            // Keep existing profile state if live listener encounters transient error
          }
        );
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : "Unable to load your student profile. Check Firestore Security Rules.";
        setAuthError(msg);
      } finally {
        setLoading(false);
      }
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeProfile) unsubscribeProfile();
    };
  }, []);

  const signInWithGoogle = useCallback(async () => {
    if (!isFirebaseConfigured || !auth || !googleProvider) {
      setAuthError(
        "Firebase is not configured yet. Add your VITE_FIREBASE_* variables first."
      );
      return;
    }

    setAuthError(null);
    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (code === "auth/popup-blocked" || code === "auth/operation-not-supported-in-this-environment") {
        await signInWithRedirect(auth, googleProvider);
        return;
      }
      if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
        setAuthError("Sign-in window was closed before completing.");
      } else if (code === "auth/unauthorized-domain") {
        setAuthError(
          "This website domain is not authorized in Firebase Authentication yet. Add it under Firebase Console → Authentication → Settings → Authorized domains."
        );
      } else {
        setAuthError("Google Sign-In failed. Please try again.");
      }
    } finally {
      setSigningIn(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    if (!auth) return;
    await firebaseSignOut(auth);
    setProfile(null);
    setIsAdmin(false);
  }, []);

  const updatePreferences = useCallback(
    async (prefs: EditableStudentPreferences) => {
      if (!firebaseUser) {
        throw new Error("You must be signed in to update your profile.");
      }
      await updateStudentPreferences(firebaseUser.uid, prefs);
    },
    [firebaseUser]
  );

  const clearAuthError = useCallback(() => setAuthError(null), []);

  const effectiveSubscriptionStatus = getEffectiveSubscriptionStatus(profile);

  return (
    <AuthContext.Provider
      value={{
        firebaseUser,
        profile,
        effectiveSubscriptionStatus,
        isAdmin,
        loading,
        signingIn,
        authError,
        isFirebaseConfigured,
        signInWithGoogle,
        signOut,
        updatePreferences,
        clearAuthError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return ctx;
}
