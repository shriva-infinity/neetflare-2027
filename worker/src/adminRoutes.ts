import {
  firestoreDocUrl,
  getFirestoreAdminAccessToken,
  verifyFirebaseIdToken,
  type WorkerEnv,
} from "./firebaseAuth";

/**
 * Adds exactly 6 calendar months to a Date while clamping end-of-month dates cleanly
 * (e.g., Aug 31 + 6 months -> Feb 28/29 rather than overflowing into March).
 */
export function addSixCalendarMonths(fromDate: Date): Date {
  const year = fromDate.getUTCFullYear();
  const month = fromDate.getUTCMonth();
  const day = fromDate.getUTCDate();
  const targetMonthIndex = month + 6;
  const targetYear = year + Math.floor(targetMonthIndex / 12);
  const normalizedMonth = targetMonthIndex % 12;
  const maxDaysInTargetMonth = new Date(
    Date.UTC(targetYear, normalizedMonth + 1, 0)
  ).getUTCDate();
  const clampedDay = Math.min(day, maxDaysInTargetMonth);
  return new Date(
    Date.UTC(
      targetYear,
      normalizedMonth,
      clampedDay,
      fromDate.getUTCHours(),
      fromDate.getUTCMinutes(),
      fromDate.getUTCSeconds()
    )
  );
}

async function readFirestoreDoc(
  projectId: string,
  accessToken: string,
  docPath: string
): Promise<Record<string, { stringValue?: string; integerValue?: string; booleanValue?: boolean }> | null> {
  const res = await fetch(firestoreDocUrl(projectId, docPath), {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Firestore read failed (${res.status}).`);
  const json = (await res.json()) as {
    fields?: Record<string, { stringValue?: string; integerValue?: string; booleanValue?: boolean }>;
  };
  return json.fields || null;
}

async function patchFirestoreDoc(
  projectId: string,
  accessToken: string,
  docPath: string,
  fields: Record<string, unknown>,
  updateMask?: string[]
): Promise<void> {
  const maskQuery =
    updateMask && updateMask.length > 0
      ? `?${updateMask.map((f) => `updateMask.fieldPaths=${encodeURIComponent(f)}`).join("&")}`
      : "";
  const res = await fetch(`${firestoreDocUrl(projectId, docPath)}${maskQuery}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ fields }),
  });
  if (!res.ok) {
    throw new Error(`Firestore write failed (${res.status}).`);
  }
}

async function writeAuditLog(
  projectId: string,
  accessToken: string,
  entry: Record<string, string>
): Promise<void> {
  const logId = `audit_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const fields: Record<string, { stringValue: string }> = {};
  for (const [k, v] of Object.entries(entry)) {
    fields[k] = { stringValue: v };
  }
  fields.createdAt = { stringValue: new Date().toISOString() };
  await patchFirestoreDoc(projectId, accessToken, `auditLogs/${logId}`, fields);
}

export async function handleAdminRequest(
  request: Request,
  url: URL,
  env: WorkerEnv,
  jsonResponse: (body: unknown, status: number, env: WorkerEnv) => Response
): Promise<Response | null> {
  if (!url.pathname.startsWith("/api/admin/")) {
    return null;
  }

  try {
    const authHeader = request.headers.get("Authorization") || "";
    const idToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
    if (!idToken) {
      return jsonResponse({ error: "Missing Authorization Bearer token." }, 401, env);
    }

    const verified = await verifyFirebaseIdToken(idToken, env.FIREBASE_PROJECT_ID);
    const accessToken = await getFirestoreAdminAccessToken(env);

    // Server-side admin role verification
    const adminDoc = await readFirestoreDoc(
      env.FIREBASE_PROJECT_ID,
      accessToken,
      `adminUsers/${verified.uid}`
    );
    if (!adminDoc || adminDoc.active?.booleanValue !== true) {
      return jsonResponse({ error: "Administrator privileges required." }, 403, env);
    }

    // 1. APPROVE PAYMENT & ACTIVATE 6-MONTH SUBSCRIPTION
    if (url.pathname === "/api/admin/payments/approve" && request.method === "POST") {
      const body = (await request.json()) as {
        studentUid?: string;
        paymentId?: string;
      };
      if (!body.studentUid || !body.paymentId) {
        return jsonResponse({ error: "studentUid and paymentId are required." }, 400, env);
      }

      const paymentPath = `users/${body.studentUid}/paymentRequests/${body.paymentId}`;
      const paymentDoc = await readFirestoreDoc(
        env.FIREBASE_PROJECT_ID,
        accessToken,
        paymentPath
      );
      if (!paymentDoc) {
        return jsonResponse({ error: "Payment request not found." }, 404, env);
      }

      // Prevent duplicate payment activation
      const currentStatus = paymentDoc.status?.stringValue;
      if (currentStatus !== "pending") {
        return jsonResponse(
          { error: `Payment request already processed (status: ${currentStatus}).` },
          409,
          env
        );
      }

      const now = new Date();
      const activatedAtIso = now.toISOString();
      const expiresAtIso = addSixCalendarMonths(now).toISOString();

      await patchFirestoreDoc(
        env.FIREBASE_PROJECT_ID,
        accessToken,
        paymentPath,
        {
          status: { stringValue: "approved" },
          verifiedBy: { stringValue: verified.uid },
          verifiedAt: { stringValue: activatedAtIso },
          rejectionReason: { nullValue: null },
        },
        ["status", "verifiedBy", "verifiedAt", "rejectionReason"]
      );

      await patchFirestoreDoc(
        env.FIREBASE_PROJECT_ID,
        accessToken,
        `users/${body.studentUid}`,
        {
          subscriptionStatus: { stringValue: "active" },
          subscriptionActivatedAt: { stringValue: activatedAtIso },
          subscriptionExpiresAt: { stringValue: expiresAtIso },
          updatedAt: { stringValue: activatedAtIso },
        },
        [
          "subscriptionStatus",
          "subscriptionActivatedAt",
          "subscriptionExpiresAt",
          "updatedAt",
        ]
      );

      await writeAuditLog(env.FIREBASE_PROJECT_ID, accessToken, {
        action: "APPROVE_PAYMENT",
        adminUid: verified.uid,
        adminEmail: verified.email,
        targetUid: body.studentUid,
        paymentId: body.paymentId,
        transactionReference: paymentDoc.transactionReference?.stringValue || "",
        activatedAt: activatedAtIso,
        expiresAt: expiresAtIso,
      });

      return jsonResponse(
        {
          approved: true,
          studentUid: body.studentUid,
          paymentId: body.paymentId,
          activatedAt: activatedAtIso,
          expiresAt: expiresAtIso,
        },
        200,
        env
      );
    }

    // 2. REJECT PAYMENT WITH REASON
    if (url.pathname === "/api/admin/payments/reject" && request.method === "POST") {
      const body = (await request.json()) as {
        studentUid?: string;
        paymentId?: string;
        reason?: string;
      };
      const reason = (body.reason || "").trim();
      if (!body.studentUid || !body.paymentId || reason.length < 3) {
        return jsonResponse(
          { error: "studentUid, paymentId, and rejection reason are required." },
          400,
          env
        );
      }

      const paymentPath = `users/${body.studentUid}/paymentRequests/${body.paymentId}`;
      const paymentDoc = await readFirestoreDoc(
        env.FIREBASE_PROJECT_ID,
        accessToken,
        paymentPath
      );
      if (!paymentDoc) {
        return jsonResponse({ error: "Payment request not found." }, 404, env);
      }
      if (paymentDoc.status?.stringValue !== "pending") {
        return jsonResponse({ error: "Payment request is no longer pending." }, 409, env);
      }

      const nowIso = new Date().toISOString();
      await patchFirestoreDoc(
        env.FIREBASE_PROJECT_ID,
        accessToken,
        paymentPath,
        {
          status: { stringValue: "rejected" },
          rejectionReason: { stringValue: reason.slice(0, 400) },
          verifiedBy: { stringValue: verified.uid },
          verifiedAt: { stringValue: nowIso },
        },
        ["status", "rejectionReason", "verifiedBy", "verifiedAt"]
      );

      // Only set user status to rejected if they do not already have an active non-expired subscription
      const userDoc = await readFirestoreDoc(
        env.FIREBASE_PROJECT_ID,
        accessToken,
        `users/${body.studentUid}`
      );
      if (userDoc?.subscriptionStatus?.stringValue !== "active") {
        await patchFirestoreDoc(
          env.FIREBASE_PROJECT_ID,
          accessToken,
          `users/${body.studentUid}`,
          {
            subscriptionStatus: { stringValue: "rejected" },
            updatedAt: { stringValue: nowIso },
          },
          ["subscriptionStatus", "updatedAt"]
        );
      }

      await writeAuditLog(env.FIREBASE_PROJECT_ID, accessToken, {
        action: "REJECT_PAYMENT",
        adminUid: verified.uid,
        adminEmail: verified.email,
        targetUid: body.studentUid,
        paymentId: body.paymentId,
        reason: reason.slice(0, 400),
      });

      return jsonResponse({ rejected: true, paymentId: body.paymentId }, 200, env);
    }

    // 2B. REVOKE ACTIVE SUBSCRIPTION (DOWNGRADE TO FREE DEMO)
    if (url.pathname === "/api/admin/students/revoke" && request.method === "POST") {
      const body = (await request.json()) as {
        studentUid?: string;
        reason?: string;
      };
      const studentUid = (body.studentUid || "").trim();
      const reason = (body.reason || "Revoked by administrator").trim().slice(0, 400);
      if (!studentUid) {
        return jsonResponse({ error: "studentUid is required." }, 400, env);
      }
      if (studentUid === verified.uid) {
        return jsonResponse({ error: "You cannot revoke your own admin account." }, 400, env);
      }

      const nowIso = new Date().toISOString();
      await patchFirestoreDoc(
        env.FIREBASE_PROJECT_ID,
        accessToken,
        `users/${studentUid}`,
        {
          subscriptionStatus: { stringValue: "free" },
          subscriptionActivatedAt: { nullValue: null },
          subscriptionExpiresAt: { nullValue: null },
          paymentBlocked: { booleanValue: true },
          paymentBlockedReason: { stringValue: reason },
          updatedAt: { stringValue: nowIso },
        },
        [
          "subscriptionStatus",
          "subscriptionActivatedAt",
          "subscriptionExpiresAt",
          "paymentBlocked",
          "paymentBlockedReason",
          "updatedAt",
        ]
      );

      await writeAuditLog(env.FIREBASE_PROJECT_ID, accessToken, {
        action: "REVOKE_SUBSCRIPTION",
        adminUid: verified.uid,
        adminEmail: verified.email,
        targetUid: studentUid,
        reason,
      });

      return jsonResponse({ revoked: true, studentUid, revokedAt: nowIso }, 200, env);
    }

    // 3. UPDATE SYSTEM SETTINGS (Payment Instructions / Exam Profile / AI Limits)
    if (url.pathname === "/api/admin/settings/update" && request.method === "POST") {
      const body = (await request.json()) as {
        settingId?: "paymentInstructions" | "examProfile" | "aiLimits";
        values?: Record<string, string | number | boolean | null>;
      };

      const allowed = ["paymentInstructions", "examProfile", "aiLimits"];
      if (!body.settingId || !allowed.includes(body.settingId) || !body.values) {
        return jsonResponse({ error: "Invalid settingId or values." }, 400, env);
      }

      const fields: Record<string, unknown> = {
        updatedAt: { stringValue: new Date().toISOString() },
        updatedBy: { stringValue: verified.email || verified.uid },
      };

      for (const [k, v] of Object.entries(body.values)) {
        if (typeof v === "string") fields[k] = { stringValue: v };
        else if (typeof v === "number") fields[k] = { integerValue: String(Math.round(v)) };
        else if (typeof v === "boolean") fields[k] = { booleanValue: v };
        else if (v === null) fields[k] = { nullValue: null };
      }

      await patchFirestoreDoc(
        env.FIREBASE_PROJECT_ID,
        accessToken,
        `systemSettings/${body.settingId}`,
        fields
      );

      await writeAuditLog(env.FIREBASE_PROJECT_ID, accessToken, {
        action: "UPDATE_SYSTEM_SETTINGS",
        adminUid: verified.uid,
        adminEmail: verified.email,
        settingId: body.settingId,
      });

      return jsonResponse({ updated: true, settingId: body.settingId }, 200, env);
    }

    return jsonResponse({ error: "Admin endpoint not found." }, 404, env);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Admin request failed.";
    return jsonResponse({ error: msg }, 500, env);
  }
}
