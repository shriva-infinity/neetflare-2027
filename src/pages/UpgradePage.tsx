import { useEffect, useState, type FormEvent } from "react";
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Crown,
  Loader2,
  QrCode,
  ShieldCheck,
  Smartphone,
  XCircle,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { BUSINESS_CONFIG } from "@/config/businessConfig";
import { getTodayISTKey } from "@/lib/dateIST";
import {
  DEFAULT_PAYMENT_INSTRUCTIONS,
  submitManualPaymentRequest,
  subscribeToMyPaymentRequests,
  subscribeToPaymentInstructions,
  type PaymentInstructionsConfig,
} from "@/services/paymentService";
import { getSubscriptionBadgeMeta } from "@/services/userService";
import type { PaymentRequest } from "@/types/firestore";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatISTDate } from "@/lib/utils";

export function UpgradePage() {
  const { firebaseUser, profile, effectiveSubscriptionStatus } = useAuth();
  const [instructions, setInstructions] = useState<PaymentInstructionsConfig>(
    DEFAULT_PAYMENT_INSTRUCTIONS
  );
  const [history, setHistory] = useState<PaymentRequest[]>([]);

  const [studentName, setStudentName] = useState(profile?.name || "");
  const [transactionReference, setTransactionReference] = useState("");
  const [paymentDateIST, setPaymentDateIST] = useState(getTodayISTKey());
  const [screenshotUrl, setScreenshotUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [copiedUpi, setCopiedUpi] = useState(false);

  useEffect(() => {
    if (profile?.name && !studentName) setStudentName(profile.name);
  }, [profile, studentName]);

  useEffect(() => {
    const u1 = subscribeToPaymentInstructions(setInstructions);
    const u2 = firebaseUser
      ? subscribeToMyPaymentRequests(firebaseUser.uid, setHistory)
      : () => {};
    return () => {
      u1();
      u2();
    };
  }, [firebaseUser]);

  const hasPendingRequest = history.some((h) => h.status === "pending");
  const subMeta = getSubscriptionBadgeMeta(effectiveSubscriptionStatus);

  const cleanUpiId = instructions.upiId.trim();
  const hasValidUpiId = /^[\w.-]+@[\w.-]+$/.test(cleanUpiId);
  const upiUri = hasValidUpiId
    ? `upi://pay?pa=${encodeURIComponent(cleanUpiId)}&pn=${encodeURIComponent(
        instructions.payeeName.trim() || "NEETFLARE 2027"
      )}&am=499&cu=INR&tn=${encodeURIComponent("NEETFLARE 2027 6-Month Premium")}`
    : "";
  const qrImageUrl = upiUri
    ? `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=${encodeURIComponent(
        upiUri
      )}`
    : "";

  async function handleCopyUpi() {
    if (!hasValidUpiId) return;
    try {
      await navigator.clipboard.writeText(cleanUpiId);
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!firebaseUser || !profile) return;
    setErrorMsg(null);
    setSubmittedNotice(false);
    setSubmitting(true);
    try {
      await submitManualPaymentRequest({
        uid: firebaseUser.uid,
        registeredEmail: profile.email,
        studentName,
        transactionReference,
        paymentDateIST,
        screenshotUrl: screenshotUrl.trim() || null,
      });
      setTransactionReference("");
      setScreenshotUrl("");
      setSubmittedNotice(true);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Could not submit payment request.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Badge variant="flame">₹499 · 6 Calendar Months</Badge>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
            Upgrade to NEETFLARE 2027 Premium
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            Manual UPI / bank transfer verified independently by the administrator.
          </p>
        </div>
        <Badge variant={subMeta.tone}>{subMeta.label}</Badge>
      </div>

      {/* Active Subscription Banner */}
      {effectiveSubscriptionStatus === "active" && profile?.subscriptionExpiresAt && (
        <Card className="border-emerald-300 bg-emerald-50">
          <CardContent className="p-5 flex items-start gap-3 text-sm text-emerald-900">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
            <div>
              <p className="font-bold">Your Premium Subscription is Active</p>
              <p className="mt-1 text-xs">
                Valid until <strong>{formatISTDate(profile.subscriptionExpiresAt)} (IST)</strong>.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Pending Verification Banner */}
      {(hasPendingRequest || submittedNotice) && effectiveSubscriptionStatus !== "active" && (
        <Card className="border-orange-300 bg-[#FFF7ED]">
          <CardContent className="p-5 flex items-start gap-3 text-sm text-[#171717]">
            <Clock className="h-5 w-5 shrink-0 text-[#F97316] mt-0.5" />
            <div>
              <p className="font-bold">Payment verification pending.</p>
              <p className="mt-1 text-xs text-neutral-700 leading-relaxed">
                Your transaction reference has been recorded. The administrator will independently
                verify your transfer against bank/UPI records and activate your 6-month access.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 1: Payment Instructions + Auto-Generated ₹499 UPI QR Code */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Crown className="h-4 w-4 text-[#F97316]" />
            Step 1 — Complete Manual Payment ({BUSINESS_CONFIG.subscription.formattedPrice})
          </CardTitle>
          <CardDescription>{instructions.notes}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-[220px_1fr] items-start">
            {/* Auto-generated scannable UPI QR */}
            <div className="flex flex-col items-center rounded-2xl border border-neutral-200 bg-white p-4 text-center">
              {hasValidUpiId ? (
                <>
                  <img
                    src={qrImageUrl}
                    alt={`Scan to pay ₹499 to ${instructions.payeeName}`}
                    width={184}
                    height={184}
                    className="h-44 w-44 rounded-xl border border-neutral-100"
                  />
                  <p className="mt-2.5 text-[11px] font-semibold text-[#171717] flex items-center gap-1">
                    <QrCode className="h-3.5 w-3.5 text-[#F97316]" />
                    Scan with any UPI App
                  </p>
                  <p className="text-[11px] text-neutral-500">₹499 pre-filled</p>
                </>
              ) : (
                <div className="flex h-44 w-44 flex-col items-center justify-center rounded-xl border border-dashed border-neutral-300 bg-[#FAFAFA] px-3 text-center">
                  <QrCode className="h-8 w-8 text-neutral-400" />
                  <p className="mt-2 text-[11px] text-neutral-500">
                    UPI QR appears automatically once Admin configures a valid UPI ID.
                  </p>
                </div>
              )}
            </div>

            {/* UPI & Bank Details */}
            <div className="grid gap-3 sm:grid-cols-2 text-xs">
              <div className="rounded-xl bg-[#FAFAFA] border border-neutral-200/80 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-neutral-500">UPI ID</p>
                  {hasValidUpiId && (
                    <button
                      type="button"
                      onClick={() => void handleCopyUpi()}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F97316] hover:underline"
                    >
                      {copiedUpi ? (
                        <>
                          <Check className="h-3 w-3" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  )}
                </div>
                <p className="mt-1 font-mono text-sm font-bold text-[#171717] break-all">
                  {instructions.upiId}
                </p>
              </div>

              <div className="rounded-xl bg-[#FAFAFA] border border-neutral-200/80 p-3.5">
                <p className="text-neutral-500">Payee Name &amp; Amount</p>
                <p className="mt-1 text-sm font-bold text-[#171717]">
                  {instructions.payeeName} · {BUSINESS_CONFIG.subscription.formattedPrice}
                </p>
              </div>

              <div className="rounded-xl bg-[#FAFAFA] border border-neutral-200/80 p-3.5 sm:col-span-2">
                <p className="text-neutral-500">Bank Transfer / Notes</p>
                <p className="mt-1 text-neutral-700">{instructions.bankDetails}</p>
              </div>

              {hasValidUpiId && (
                <div className="sm:col-span-2">
                  <a
                    href={upiUri}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#171717] px-4 py-2.5 text-xs font-semibold text-white hover:bg-neutral-800 transition-colors"
                  >
                    <Smartphone className="h-4 w-4 text-[#FBBF24]" />
                    Open UPI App to Pay ₹499
                  </a>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Step 2: Submit Transaction Reference */}
      {effectiveSubscriptionStatus !== "active" && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">
              Step 2 — Submit Payment Reference for Verification
            </CardTitle>
            <CardDescription>
              Submitting this form creates a pending request; it never activates an account
              automatically.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    Registered Email
                  </label>
                  <input
                    type="email"
                    readOnly
                    value={profile?.email || ""}
                    className="h-11 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 text-sm text-neutral-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    Student Name
                  </label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3.5 text-sm text-[#171717]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    UPI / Bank Transaction Reference (UTR)
                  </label>
                  <input
                    type="text"
                    required
                    value={transactionReference}
                    onChange={(e) => setTransactionReference(e.target.value)}
                    placeholder="e.g., 401234567890"
                    className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3.5 text-sm font-mono text-[#171717]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    Payment Amount (INR)
                  </label>
                  <input
                    type="text"
                    readOnly
                    value="₹499"
                    className="h-11 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 text-sm font-bold text-neutral-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    Payment Date (IST)
                  </label>
                  <input
                    type="date"
                    required
                    value={paymentDateIST}
                    onChange={(e) => setPaymentDateIST(e.target.value)}
                    className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3.5 text-sm text-[#171717]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Optional Payment Screenshot Link (Google Drive / image link)
                </label>
                <input
                  type="url"
                  value={screenshotUrl}
                  onChange={(e) => setScreenshotUrl(e.target.value)}
                  placeholder="https://... (optional — never used as sole proof of payment)"
                  className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3.5 text-sm text-[#171717]"
                />
              </div>

              {errorMsg && <p className="text-xs font-medium text-red-600">{errorMsg}</p>}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-[11px] text-neutral-500 flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#F97316]" />
                  Verified manually by administrator against bank/UPI statement.
                </p>
                <Button type="submit" variant="flame" disabled={submitting || hasPendingRequest}>
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : hasPendingRequest ? (
                    "Verification Pending"
                  ) : (
                    "Submit Payment Reference"
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Student Payment History (Retained even when expired) */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Your Payment History ({history.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {history.length === 0 ? (
            <p className="text-xs text-neutral-500">No payment requests submitted yet.</p>
          ) : (
            <div className="space-y-2.5">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-2 rounded-xl border border-neutral-200/80 bg-[#FAFAFA] p-3.5 sm:flex-row sm:items-center sm:justify-between text-xs"
                >
                  <div>
                    <p className="font-bold text-[#171717]">
                      Ref: <span className="font-mono">{item.transactionReference}</span> · ₹
                      {item.amountINR}
                    </p>
                    <p className="text-neutral-500 mt-0.5">
                      Submitted {formatISTDate(item.createdAt)} · Payment date: {item.paymentDateIST}
                    </p>
                    {item.status === "rejected" && item.rejectionReason && (
                      <p className="mt-1 text-red-700 font-medium flex items-center gap-1">
                        <XCircle className="h-3.5 w-3.5" />
                        Reason: {item.rejectionReason}
                      </p>
                    )}
                  </div>
                  <Badge
                    variant={
                      item.status === "approved"
                        ? "flame"
                        : item.status === "pending"
                          ? "ivory"
                          : "outline"
                    }
                    className="capitalize w-fit"
                  >
                    {item.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
