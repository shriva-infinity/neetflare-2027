import {
  firestoreDocUrl,
  getFirestoreAdminAccessToken,
  verifyFirebaseIdToken,
  type WorkerEnv,
} from "./firebaseAuth";
import { addSixCalendarMonths, handleAdminRequest } from "./adminRoutes";

type MentorMode = "SOLVE" | "TEACH" | "PRACTICE" | "ANALYSE";
type NeetSubject = "physics" | "chemistry" | "botany" | "zoology";

const DEFAULT_MONTHLY_DOUBT_LIMIT = 100;
const DEFAULT_MONTHLY_PRACTICE_LIMIT = 30;

// In-memory per-isolate burst rate limiter (10 requests / 60s per UID)
const burstTracker = new Map<string, number[]>();

function checkBurstRateLimit(uid: string): boolean {
  const now = Date.now();
  const windowMs = 60_000;
  const recent = (burstTracker.get(uid) || []).filter((ts) => now - ts < windowMs);
  if (recent.length >= 10) return false;
  recent.push(now);
  burstTracker.set(uid, recent);
  return true;
}

function getISTMonthKey(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
  }).formatToParts(new Date());
  const y = parts.find((p) => p.type === "year")?.value ?? "2027";
  const m = parts.find((p) => p.type === "month")?.value ?? "01";
  return `${y}-${m}`;
}

function corsHeaders(env: WorkerEnv): Record<string, string> {
  return {
    "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
  };
}

function jsonResponse(
  body: unknown,
  status: number,
  env: WorkerEnv
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders(env),
    },
  });
}

function buildSystemInstruction(mode: MentorMode, subject: NeetSubject): string {
  const subjectRules: Record<NeetSubject, string> = {
    physics:
      "Subject: NEET Physics. State relevant formulas explicitly, show every calculation step by step, include SI units on every numerical quantity, and explain the underlying physical concept clearly.",
    chemistry:
      "Subject: NEET Chemistry. Clearly identify whether the concept belongs to Physical, Inorganic, or Organic Chemistry. Explain reactions, mechanisms where applicable, and step-by-step numerical calculations.",
    botany:
      "Subject: NEET Botany. Prioritise NCERT conceptual alignment, explain mechanisms clearly, call out common NEET student misconceptions, and end with concise exam-relevant recall points.",
    zoology:
      "Subject: NEET Zoology. Prioritise NCERT conceptual alignment, explain physiological/biological concepts clearly, call out common NEET traps and misconceptions, and end with concise recall points.",
  };

  const modeRules: Record<MentorMode, string> = {
    SOLVE:
      "Mode: SOLVE. Solve the student's doubt step by step with clear reasoning and final takeaway.",
    TEACH:
      "Mode: TEACH. Teach the topic from fundamentals using intuitive examples and NEET-focused clarity.",
    PRACTICE:
      "Mode: PRACTICE. Create ONE original NEET-style multiple-choice question with 4 options (A, B, C, D), state the correct option, provide a detailed solution, AND explain why each of the other 3 options is incorrect. Clearly label it as 'AI-Generated Practice Question (Not an official PYQ)'.",
    ANALYSE:
      "Mode: ANALYSE. Analyse the student's performance details and give a concrete, realistic set of next study and revision steps tailored for NEET UG 2027.",
  };

  return [
    "You are the NEETFLARE 2027 AI Mentor for Indian NEET UG 2027 aspirants.",
    subjectRules[subject],
    modeRules[mode],
    "STRICT INTEGRITY RULES: NEVER invent NCERT page numbers, NEVER fabricate verbatim NCERT quotations, NEVER invent historical PYQ years or official NTA references, and NEVER claim to be affiliated with NTA or NMC.",
  ].join("\n\n");
}

async function getFirestoreDoc(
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

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(env) });
    }

    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return jsonResponse({ status: "ok", service: "neetflare-2027-api" }, 200, env);
    }

    // Instant UTR Payment Submission & Auto-Activation (/api/payments/submit-and-activate)
    if (url.pathname === "/api/payments/submit-and-activate" && request.method === "POST") {
      try {
        const authHeader = request.headers.get("Authorization") || "";
        const idToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
        if (!idToken) {
          return jsonResponse({ error: "Missing Authorization Bearer token." }, 401, env);
        }

        const verified = await verifyFirebaseIdToken(idToken, env.FIREBASE_PROJECT_ID);

        if (!checkBurstRateLimit(verified.uid)) {
          return jsonResponse(
            { error: "Too many requests. Please wait a minute and try again." },
            429,
            env
          );
        }

        const body = (await request.json()) as {
          studentName?: string;
          transactionReference?: string;
          paymentDateIST?: string;
          screenshotUrl?: string | null;
        };

        const rawRef = (body.transactionReference || "").trim();
        const normalizedRef = rawRef.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
        if (normalizedRef.length < 10 || normalizedRef.length > 32) {
          return jsonResponse(
            { error: "Please enter a valid UPI UTR / bank transaction reference (10 to 32 alphanumeric characters)." },
            400,
            env
          );
        }

        // Reject obvious dummy/repeated UTR patterns
        const dummySet = new Set([
          "0000000000", "000000000000", "1111111111", "111111111111",
          "1234567890", "123456789012", "9876543210", "987654321098",
          "9999999999", "999999999999", "TEST123456", "TEST12345678",
        ]);
        if (dummySet.has(normalizedRef) || /^([A-Z0-9])+$/.test(normalizedRef)) {
          return jsonResponse(
            { error: "Invalid UTR / Transaction Reference. Please enter the exact UTR from your UPI app." },
            400,
            env
          );
        }

        const accessToken = await getFirestoreAdminAccessToken(env);

        // Check if student account is blocked from auto-activation due to prior fraud/revocation
        const userFields = await getFirestoreDoc(
          env.FIREBASE_PROJECT_ID,
          accessToken,
          `users/${verified.uid}`
        );
        if (userFields?.paymentBlocked?.booleanValue === true) {
          return jsonResponse(
            {
              error:
                "Your account is blocked from instant activation due to a prior payment discrepancy. Please contact support.",
            },
            403,
            env
          );
        }

        // Prevent duplicate UTR reuse across accounts
        const existingUtr = await getFirestoreDoc(
          env.FIREBASE_PROJECT_ID,
          accessToken,
          `usedUtrRefs/${normalizedRef}`
        );
        if (existingUtr) {
          return jsonResponse(
            {
              error:
                "This UTR / Transaction Reference has already been submitted. Please enter your own unique UPI UTR.",
            },
            409,
            env
          );
        }

        const now = new Date();
        const nowIso = now.toISOString();
        const expiresAtIso = addSixCalendarMonths(now).toISOString();
        const paymentId = `pay_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
        const studentName = (body.studentName || userFields?.name?.stringValue || "Student").trim().slice(0, 120);
        const paymentDateIST = (body.paymentDateIST || nowIso.slice(0, 10)).trim().slice(0, 20);
        const screenshotUrl = (body.screenshotUrl || "").trim().slice(0, 500) || null;

        // 1. Lock the UTR so it cannot be reused
        const lockRes = await fetch(
          firestoreDocUrl(env.FIREBASE_PROJECT_ID, `usedUtrRefs/${normalizedRef}`),
          {
            method: "PATCH",
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              fields: {
                normalizedRef: { stringValue: normalizedRef },
                rawRef: { stringValue: rawRef },
                uid: { stringValue: verified.uid },
                email: { stringValue: verified.email },
                paymentId: { stringValue: paymentId },
                createdAt: { stringValue: nowIso },
              },
            }),
          }
        );
        if (!lockRes.ok) {
          throw new Error("Could not record UTR reference.");
        }

        // 2. Create approved payment request record for admin audit
        const payRes = await fetch(
          firestoreDocUrl(env.FIREBASE_PROJECT_ID, `users/${verified.uid}/paymentRequests/${paymentId}`),
          {
            method: "PATCH",
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              fields: {
                uid: { stringValue: verified.uid },
                studentName: { stringValue: studentName },
                registeredEmail: { stringValue: verified.email },
                transactionReference: { stringValue: rawRef },
                amountINR: { integerValue: "299" },
                paymentDateIST: { stringValue: paymentDateIST },
                screenshotUrl: screenshotUrl ? { stringValue: screenshotUrl } : { nullValue: null },
                status: { stringValue: "approved" },
                rejectionReason: { nullValue: null },
                verifiedBy: { stringValue: "auto_utr_instant" },
                verifiedAt: { stringValue: nowIso },
                createdAt: { stringValue: nowIso },
              },
            }),
          }
        );
        if (!payRes.ok) {
          throw new Error("Could not save payment record.");
        }

        // 3. Immediately activate 6-month Premium subscription on student profile
        const userPatchUrl = `${firestoreDocUrl(
          env.FIREBASE_PROJECT_ID,
          `users/${verified.uid}`
        )}?updateMask.fieldPaths=subscriptionStatus&updateMask.fieldPaths=subscriptionActivatedAt&updateMask.fieldPaths=subscriptionExpiresAt&updateMask.fieldPaths=updatedAt`;
        const userRes = await fetch(userPatchUrl, {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fields: {
              subscriptionStatus: { stringValue: "active" },
              subscriptionActivatedAt: { stringValue: nowIso },
              subscriptionExpiresAt: { stringValue: expiresAtIso },
              updatedAt: { stringValue: nowIso },
            },
          }),
        });
        if (!userRes.ok) {
          throw new Error("Could not activate subscription.");
        }

        // 4. Write Audit Log entry
        const logId = `audit_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
        await fetch(
          firestoreDocUrl(env.FIREBASE_PROJECT_ID, `auditLogs/${logId}`),
          {
            method: "PATCH",
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              fields: {
                action: { stringValue: "AUTO_APPROVE_PAYMENT" },
                adminEmail: { stringValue: "auto_utr_instant" },
                targetUid: { stringValue: verified.uid },
                paymentId: { stringValue: paymentId },
                transactionReference: { stringValue: rawRef },
                createdAt: { stringValue: nowIso },
              },
            }),
          }
        );

        return jsonResponse(
          {
            activated: true,
            paymentId,
            subscriptionActivatedAt: nowIso,
            subscriptionExpiresAt: expiresAtIso,
          },
          200,
          env
        );
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Could not process payment activation.";
        return jsonResponse({ error: msg }, 400, env);
      }
    }

    // Protected Admin Endpoints (/api/admin/*)
    const adminResponse = await handleAdminRequest(request, url, env, jsonResponse);
    if (adminResponse) return adminResponse;

    // Protected AI Mentor Endpoint
    if (url.pathname === "/api/ai/mentor" && request.method === "POST") {
      try {
        const authHeader = request.headers.get("Authorization") || "";
        const idToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
        if (!idToken) {
          return jsonResponse({ error: "Missing Authorization Bearer token." }, 401, env);
        }

        const verified = await verifyFirebaseIdToken(idToken, env.FIREBASE_PROJECT_ID);

        if (!checkBurstRateLimit(verified.uid)) {
          return jsonResponse(
            { error: "Too many requests. Please wait a minute before asking again." },
            429,
            env
          );
        }

        const body = (await request.json()) as {
          mode?: MentorMode;
          subject?: NeetSubject;
          prompt?: string;
        };

        const validModes: MentorMode[] = ["SOLVE", "TEACH", "PRACTICE", "ANALYSE"];
        const validSubjects: NeetSubject[] = ["physics", "chemistry", "botany", "zoology"];

        if (!body.mode || !validModes.includes(body.mode)) {
          return jsonResponse({ error: "Invalid AI Mentor mode." }, 400, env);
        }
        if (!body.subject || !validSubjects.includes(body.subject)) {
          return jsonResponse({ error: "Invalid NEET subject." }, 400, env);
        }
        const cleanPrompt = (body.prompt || "").trim();
        if (cleanPrompt.length < 3 || cleanPrompt.length > 2000) {
          return jsonResponse(
            { error: "Prompt must be between 3 and 2000 characters." },
            400,
            env
          );
        }

        const accessToken = await getFirestoreAdminAccessToken(env);

        const userFields = await getFirestoreDoc(
          env.FIREBASE_PROJECT_ID,
          accessToken,
          `users/${verified.uid}`
        );
        const subStatus = userFields?.subscriptionStatus?.stringValue || "not_subscribed";
        const expiresAt = userFields?.subscriptionExpiresAt?.stringValue || null;
        const isExpired = expiresAt ? new Date(expiresAt).getTime() < Date.now() : true;

        if (subStatus !== "active" || isExpired) {
          return jsonResponse(
            {
              error:
                "Active NEETFLARE 2027 Premium subscription required. Submit manual UPI verification on the Upgrade page.",
              code: "SUBSCRIPTION_REQUIRED",
            },
            403,
            env
          );
        }

        const limitsFields = await getFirestoreDoc(
          env.FIREBASE_PROJECT_ID,
          accessToken,
          "systemSettings/aiLimits"
        );
        const doubtLimit = Number(
          limitsFields?.monthlyDoubtSolving?.integerValue || DEFAULT_MONTHLY_DOUBT_LIMIT
        );
        const practiceLimit = Number(
          limitsFields?.monthlyPracticeQuestions?.integerValue || DEFAULT_MONTHLY_PRACTICE_LIMIT
        );

        const monthKey = getISTMonthKey();
        const usageFields = await getFirestoreDoc(
          env.FIREBASE_PROJECT_ID,
          accessToken,
          `users/${verified.uid}/aiUsage/${monthKey}`
        );
        const doubtUsed = Number(usageFields?.doubtSolvingCount?.integerValue || 0);
        const practiceUsed = Number(usageFields?.practiceQuestionCount?.integerValue || 0);

        const isPracticeMode = body.mode === "PRACTICE";
        if (isPracticeMode && practiceUsed >= practiceLimit) {
          return jsonResponse(
            {
              error: `Monthly AI Practice Question limit reached (${practiceLimit}/${practiceLimit}). Resets next month.`,
              code: "QUOTA_EXCEEDED",
            },
            429,
            env
          );
        }
        if (!isPracticeMode && doubtUsed >= doubtLimit) {
          return jsonResponse(
            {
              error: `Monthly AI Mentor request limit reached (${doubtLimit}/${doubtLimit}). Resets next month.`,
              code: "QUOTA_EXCEEDED",
            },
            429,
            env
          );
        }

        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
            env.GEMINI_API_KEY
          )}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              systemInstruction: {
                parts: [{ text: buildSystemInstruction(body.mode, body.subject) }],
              },
              contents: [{ role: "user", parts: [{ text: cleanPrompt }] }],
              generationConfig: {
                temperature: body.mode === "PRACTICE" ? 0.5 : 0.3,
                maxOutputTokens: 1400,
              },
            }),
          }
        );

        if (!geminiRes.ok) {
          return jsonResponse(
            { error: "AI Mentor is temporarily busy. Please try again in a moment." },
            502,
            env
          );
        }

        const geminiJson = (await geminiRes.json()) as {
          candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        };
        const answerText =
          geminiJson.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("") || "";

        if (!answerText) {
          return jsonResponse({ error: "Empty response from AI Mentor." }, 502, env);
        }

        const nextDoubtUsed = isPracticeMode ? doubtUsed : doubtUsed + 1;
        const nextPracticeUsed = isPracticeMode ? practiceUsed + 1 : practiceUsed;

        await fetch(
          firestoreDocUrl(
            env.FIREBASE_PROJECT_ID,
            `users/${verified.uid}/aiUsage/${monthKey}`
          ),
          {
            method: "PATCH",
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              fields: {
                monthKey: { stringValue: monthKey },
                doubtSolvingCount: { integerValue: String(nextDoubtUsed) },
                practiceQuestionCount: { integerValue: String(nextPracticeUsed) },
                updatedAt: { stringValue: new Date().toISOString() },
              },
            }),
          }
        );

        return jsonResponse(
          {
            answer: answerText,
            mode: body.mode,
            subject: body.subject,
            usage: {
              monthKey,
              doubtSolvingCount: nextDoubtUsed,
              doubtSolvingLimit: doubtLimit,
              practiceQuestionCount: nextPracticeUsed,
              practiceQuestionLimit: practiceLimit,
            },
          },
          200,
          env
        );
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Authentication or server error.";
        return jsonResponse({ error: msg }, 401, env);
      }
    }

    if (url.pathname === "/api/ai/report" && request.method === "POST") {
      try {
        const authHeader = request.headers.get("Authorization") || "";
        const idToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
        if (!idToken) return jsonResponse({ error: "Unauthorized" }, 401, env);

        const verified = await verifyFirebaseIdToken(idToken, env.FIREBASE_PROJECT_ID);
        const body = (await request.json()) as {
          mode?: string;
          subject?: string;
          prompt?: string;
          answer?: string;
          reason?: string;
        };

        const accessToken = await getFirestoreAdminAccessToken(env);
        const reportId = `rep_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

        await fetch(
          firestoreDocUrl(env.FIREBASE_PROJECT_ID, `aiReports/${reportId}`),
          {
            method: "PATCH",
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              fields: {
                uid: { stringValue: verified.uid },
                email: { stringValue: verified.email },
                mode: { stringValue: String(body.mode || "") },
                subject: { stringValue: String(body.subject || "") },
                prompt: { stringValue: String(body.prompt || "").slice(0, 1000) },
                answer: { stringValue: String(body.answer || "").slice(0, 2000) },
                reason: { stringValue: String(body.reason || "Reported as inaccurate").slice(0, 500) },
                createdAt: { stringValue: new Date().toISOString() },
              },
            }),
          }
        );

        return jsonResponse({ reported: true, reportId }, 200, env);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Could not submit report.";
        return jsonResponse({ error: msg }, 400, env);
      }
    }

    return jsonResponse({ error: "Endpoint not found." }, 404, env);
  },
};
