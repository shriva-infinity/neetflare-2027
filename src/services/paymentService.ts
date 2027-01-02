import type { User } from "firebase/auth";
import {
  addDoc,
  collection,
  collectionGroup,
  doc,
  onSnapshot,
  type Unsubscribe,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { API_BASE_URL, isAiBackendConfigured } from "@/services/aiMentorService";
import type { PaymentRequest, StudentProfile } from "@/types/firestore";

export interface PaymentInstructionsConfig {
  upiId: string;
  payeeName: string;
  bankDetails: string;
  supportEmail: string;
  notes: string;
}

export const DEFAULT_PAYMENT_INSTRUCTIONS: PaymentInstructionsConfig = {
  upiId: "Configure your UPI ID in Admin Dashboard → Settings",
  payeeName: "NEETFLARE 2027",
  bankDetails: "Configure optional bank transfer details in Admin Settings",
  supportEmail: "support@neetflare.in",
  notes:
    "Pay ₹299 via UPI or bank transfer and submit your exact 12-digit UTR / transaction reference below. Your account is activated for 6 calendar months only after independent administrator verification.",
};

export function subscribeToPaymentInstructions(
  onChange: (cfg: PaymentInstructionsConfig) => void
): Unsubscribe {
  if (!db) {
    onChange(DEFAULT_PAYMENT_INSTRUCTIONS);
    return () => {};
  }
  return onSnapshot(
    doc(db, "systemSettings", "paymentInstructions"),
    (snap) => {
      if (snap.exists()) {
        onChange({
          ...DEFAULT_PAYMENT_INSTRUCTIONS,
          ...(snap.data() as Partial<PaymentInstructionsConfig>),
        });
      } else {
        onChange(DEFAULT_PAYMENT_INSTRUCTIONS);
      }
    },
    () => onChange(DEFAULT_PAYMENT_INSTRUCTIONS)
  );
}

export function subscribeToMyPaymentRequests(
  uid: string,
  onChange: (requests: PaymentRequest[]) => void
): Unsubscribe {
  if (!db) {
    onChange([]);
    return () => {};
  }
  return onSnapshot(collection(db, "users", uid, "paymentRequests"), (snap) => {
    const items = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<PaymentRequest, "id">),
    }));
    items.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
    onChange(items);
  });
}

export async function submitManualPaymentRequest(params: {
  uid: string;
  registeredEmail: string;
  studentName: string;
  transactionReference: string;
  paymentDateIST: string;
  screenshotUrl: string | null;
}): Promise<void> {
  if (!db) throw new Error("Firestore is not configured.");

  const refCode = params.transactionReference.trim();
  if (refCode.length < 6) {
    throw new Error("Please enter a valid UPI / bank transaction reference (at least 6 characters).");
  }

  const payload: Omit<PaymentRequest, "id"> = {
    uid: params.uid,
    studentName: params.studentName.trim(),
    registeredEmail: params.registeredEmail,
    transactionReference: refCode,
    amountINR: 299,
    paymentDateIST: params.paymentDateIST,
    screenshotUrl: params.screenshotUrl?.trim() || null,
    status: "pending",
    rejectionReason: null,
    verifiedBy: null,
    verifiedAt: null,
    createdAt: new Date().toISOString(),
  };

  await addDoc(collection(db, "users", params.uid, "paymentRequests"), payload);
}

// ===================== ADMIN SERVICES =====================

export function subscribeToAllStudentsAdmin(
  onChange: (students: StudentProfile[]) => void
): Unsubscribe {
  if (!db) {
    onChange([]);
    return () => {};
  }
  return onSnapshot(collection(db, "users"), (snap) => {
    const items = snap.docs.map((d) => d.data() as StudentProfile);
    items.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
    onChange(items);
  });
}

export function subscribeToAllPaymentRequestsAdmin(
  onChange: (requests: PaymentRequest[]) => void
): Unsubscribe {
  if (!db) {
    onChange([]);
    return () => {};
  }
  return onSnapshot(collectionGroup(db, "paymentRequests"), (snap) => {
    const items = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<PaymentRequest, "id">),
    }));
    items.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
    onChange(items);
  });
}

export interface AuditLogEntry {
  id: string;
  action: string;
  adminEmail: string;
  targetUid?: string;
  paymentId?: string;
  transactionReference?: string;
  reason?: string;
  settingId?: string;
  createdAt: string;
}

export function subscribeToAuditLogsAdmin(
  onChange: (logs: AuditLogEntry[]) => void
): Unsubscribe {
  if (!db) {
    onChange([]);
    return () => {};
  }
  return onSnapshot(collection(db, "auditLogs"), (snap) => {
    const items = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<AuditLogEntry, "id">),
    }));
    items.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
    onChange(items.slice(0, 50));
  });
}

async function callProtectedAdminApi(
  firebaseUser: User,
  path: string,
  body: unknown
): Promise<Record<string, unknown>> {
  if (!isAiBackendConfigured) {
    throw new Error(
      "Protected Cloudflare Worker API (VITE_API_BASE_URL) is not configured yet."
    );
  }
  const idToken = await firebaseUser.getIdToken();
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify(body),
  });
  const data = (await res.json()) as Record<string, unknown>;
  if (!res.ok) {
    throw new Error(String(data.error || "Admin action failed."));
  }
  return data;
}

export async function adminApprovePayment(
  firebaseUser: User,
  studentUid: string,
  paymentId: string
): Promise<Record<string, unknown>> {
  return callProtectedAdminApi(firebaseUser, "/api/admin/payments/approve", {
    studentUid,
    paymentId,
  });
}

export async function adminRejectPayment(
  firebaseUser: User,
  studentUid: string,
  paymentId: string,
  reason: string
): Promise<Record<string, unknown>> {
  return callProtectedAdminApi(firebaseUser, "/api/admin/payments/reject", {
    studentUid,
    paymentId,
    reason,
  });
}

export async function adminUpdateSettings(
  firebaseUser: User,
  settingId: "paymentInstructions" | "examProfile" | "aiLimits",
  values: Record<string, string | number | boolean | null>
): Promise<Record<string, unknown>> {
  return callProtectedAdminApi(firebaseUser, "/api/admin/settings/update", {
    settingId,
    values,
  });
}

export async function adminRevokeSubscription(
  firebaseUser: User,
  studentUid: string,
  reason?: string
): Promise<Record<string, unknown>> {
  return callProtectedAdminApi(firebaseUser, "/api/admin/students/revoke", {
    studentUid,
    reason: reason?.trim() || "Revoked by administrator",
  });
}
