import type { User } from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { StudentProfile, SubscriptionStatus } from "@/types/firestore";

export async function ensureStudentProfile(
  firebaseUser: User
): Promise<StudentProfile> {
  if (!db) {
    throw new Error("Firestore is not configured.");
  }

  const userRef = doc(db, "users", firebaseUser.uid);
  const snap = await getDoc(userRef);

  if (snap.exists()) {
    return snap.data() as StudentProfile;
  }

  const nowIso = new Date().toISOString();
  const newProfile: StudentProfile = {
    uid: firebaseUser.uid,
    name: firebaseUser.displayName?.trim() || "NEET 2027 Aspirant",
    email: firebaseUser.email || "",
    photoURL: firebaseUser.photoURL || null,
    createdAt: nowIso,
    updatedAt: nowIso,
    neetAttemptYear: 2027,
    targetScore: 650,
    preferredStudyHours: 8,
    subscriptionStatus: "not_subscribed",
    subscriptionActivatedAt: null,
    subscriptionExpiresAt: null,
  };

  await setDoc(userRef, newProfile);
  return newProfile;
}

export interface EditableStudentPreferences {
  name: string;
  neetAttemptYear: number;
  targetScore: number;
  preferredStudyHours: number;
}

export async function updateStudentPreferences(
  uid: string,
  prefs: EditableStudentPreferences
): Promise<void> {
  if (!db) {
    throw new Error("Firestore is not configured.");
  }

  const cleanName = prefs.name.trim();
  if (!cleanName) {
    throw new Error("Student name cannot be empty.");
  }

  const safeTargetScore = Math.min(720, Math.max(0, Math.round(prefs.targetScore)));
  const safeHours = Math.min(18, Math.max(1, Number(prefs.preferredStudyHours)));

  const userRef = doc(db, "users", uid);
  await updateDoc(userRef, {
    name: cleanName,
    neetAttemptYear: prefs.neetAttemptYear || 2027,
    targetScore: safeTargetScore,
    preferredStudyHours: safeHours,
    updatedAt: new Date().toISOString(),
  });
}

export async function checkIsAdminUser(uid: string): Promise<boolean> {
  if (!db) return false;
  try {
    const adminRef = doc(db, "adminUsers", uid);
    const snap = await getDoc(adminRef);
    return snap.exists() && snap.data()?.active === true;
  } catch {
    return false;
  }
}

export function getEffectiveSubscriptionStatus(
  profile: StudentProfile | null
): SubscriptionStatus {
  if (!profile) return "not_subscribed";
  if (
    profile.subscriptionStatus === "active" &&
    profile.subscriptionExpiresAt &&
    new Date(profile.subscriptionExpiresAt).getTime() < Date.now()
  ) {
    return "expired";
  }
  return profile.subscriptionStatus;
}

export function getSubscriptionBadgeMeta(status: SubscriptionStatus): {
  label: string;
  tone: "flame" | "ivory" | "charcoal" | "outline" | "subtle";
} {
  switch (status) {
    case "active":
      return { label: "Premium Active", tone: "flame" };
    case "payment_pending":
      return { label: "Payment Pending", tone: "ivory" };
    case "expired":
      return { label: "Expired", tone: "outline" };
    case "rejected":
      return { label: "Payment Rejected", tone: "outline" };
    default:
      return { label: "Free Account", tone: "subtle" };
  }
}
