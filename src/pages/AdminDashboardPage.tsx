import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  Loader2,
  Search,
  Settings,
  ShieldCheck,
  Users,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DEFAULT_NEET_2027_PROFILE } from "@/config/examProfile";
import { useAuth } from "@/contexts/AuthContext";
import {
  adminApprovePayment,
  adminRejectPayment,
  adminRevokeSubscription,
  adminUpdateSettings,
  DEFAULT_PAYMENT_INSTRUCTIONS,
  subscribeToAllPaymentRequestsAdmin,
  subscribeToAllStudentsAdmin,
  subscribeToAuditLogsAdmin,
  subscribeToPaymentInstructions,
  type AuditLogEntry,
  type PaymentInstructionsConfig,
} from "@/services/paymentService";
import { getEffectiveSubscriptionStatus, getSubscriptionBadgeMeta } from "@/services/userService";
import type { PaymentRequest, StudentProfile } from "@/types/firestore";

type AdminTab = "payments" | "students" | "settings" | "audit";
type PaymentFilter = "pending" | "approved" | "rejected" | "all";

function formatISTDateTime(iso: string | null | undefined): string {
  if (!iso) return "—";
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function AdminDashboardPage() {
  const { firebaseUser } = useAuth();
  const [activeTab, setActiveTab] = useState<AdminTab>("payments");

  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [payments, setPayments] = useState<PaymentRequest[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);

  const [paymentFilter, setPaymentFilter] = useState<PaymentFilter>("pending");
  const [paymentSearch, setPaymentSearch] = useState("");
  const [studentSearch, setStudentSearch] = useState("");

  const [busyPaymentId, setBusyPaymentId] = useState<string | null>(null);
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [revokingUid, setRevokingUid] = useState<string | null>(null);
  const [revokeReason, setRevokeReason] = useState("");
  const [busyStudentUid, setBusyStudentUid] = useState<string | null>(null);

  const [actionNotice, setActionNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Settings form state
  const [paymentCfg, setPaymentCfg] = useState<PaymentInstructionsConfig>(
    DEFAULT_PAYMENT_INSTRUCTIONS
  );
  const [examCfg, setExamCfg] = useState({
    targetExamDate: "",
    isOfficialDateConfirmed: false,
    totalMarks: DEFAULT_NEET_2027_PROFILE.totalMarks,
    questionCount: DEFAULT_NEET_2027_PROFILE.questionCount,
    durationMinutes: DEFAULT_NEET_2027_PROFILE.durationMinutes,
    syllabusVersion: DEFAULT_NEET_2027_PROFILE.syllabusVersion,
    examModeStatus: DEFAULT_NEET_2027_PROFILE.examModeStatus,
  });
  const [aiCfg, setAiCfg] = useState({
    doubtLimit: 100,
    practiceLimit: 30,
  });
  const [savingSetting, setSavingSetting] = useState<string | null>(null);

  useEffect(() => {
    const unsubStudents = subscribeToAllStudentsAdmin(setStudents);
    const unsubPayments = subscribeToAllPaymentRequestsAdmin(setPayments);
    const unsubAudit = subscribeToAuditLogsAdmin(setAuditLogs);
    const unsubPayCfg = subscribeToPaymentInstructions(setPaymentCfg);

    return () => {
      unsubStudents();
      unsubPayments();
      unsubAudit();
      unsubPayCfg();
    };
  }, []);

  const kpis = useMemo(() => {
    let active = 0;
    let expired = 0;
    for (const s of students) {
      const eff = getEffectiveSubscriptionStatus(s);
      if (eff === "active") active++;
      else if (eff === "expired") expired++;
    }
    const pendingPayments = payments.filter((p) => p.status === "pending").length;
    const rejectedPayments = payments.filter((p) => p.status === "rejected").length;
    return {
      totalStudents: students.length,
      active,
      pendingPayments,
      rejectedPayments,
      expired,
    };
  }, [students, payments]);

  const filteredPayments = useMemo(() => {
    const q = paymentSearch.trim().toLowerCase();
    return payments.filter((p) => {
      if (paymentFilter !== "all" && p.status !== paymentFilter) return false;
      if (!q) return true;
      return (
        p.registeredEmail.toLowerCase().includes(q) ||
        p.studentName.toLowerCase().includes(q) ||
        p.transactionReference.toLowerCase().includes(q)
      );
    });
  }, [payments, paymentFilter, paymentSearch]);

  const filteredStudents = useMemo(() => {
    const q = studentSearch.trim().toLowerCase();
    if (!q) return students;
    return students.filter(
      (s) =>
        s.email.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.uid.toLowerCase().includes(q)
    );
  }, [students, studentSearch]);

  async function handleApprove(p: PaymentRequest) {
    if (!firebaseUser) return;
    setActionNotice(null);
    setBusyPaymentId(p.id);
    try {
      const res = await adminApprovePayment(firebaseUser, p.uid, p.id);
      setActionNotice({
        type: "success",
        text: `Approved ${p.registeredEmail} (UTR: ${p.transactionReference}). Premium active until ${formatISTDateTime(
          String(res.expiresAt || "")
        )} IST.`,
      });
    } catch (err) {
      setActionNotice({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to approve payment.",
      });
    } finally {
      setBusyPaymentId(null);
    }
  }

  async function handleReject(p: PaymentRequest) {
    if (!firebaseUser) return;
    if (rejectReason.trim().length < 3) {
      setActionNotice({
        type: "error",
        text: "Please enter a clear rejection reason (at least 3 characters).",
      });
      return;
    }
    setActionNotice(null);
    setBusyPaymentId(p.id);
    try {
      await adminRejectPayment(firebaseUser, p.uid, p.id, rejectReason.trim());
      setActionNotice({
        type: "success",
        text: `Rejected payment request for ${p.registeredEmail}.`,
      });
      setRejectingId(null);
      setRejectReason("");
    } catch (err) {
      setActionNotice({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to reject payment.",
      });
    } finally {
      setBusyPaymentId(null);
    }
  }

  async function handleRevokeStudent(student: StudentProfile) {
    if (!firebaseUser) return;
    setBusyStudentUid(student.uid);
    setActionNotice(null);
    try {
      await adminRevokeSubscription(firebaseUser, student.uid, revokeReason);
      setRevokingUid(null);
      setRevokeReason("");
      setActionNotice({
        type: "success",
        text: `Revoked Premium access for ${student.name} (${student.email}). Account is now back on Free Demo.`,
      });
    } catch (err) {
      setActionNotice({
        type: "error",
        text: err instanceof Error ? err.message : "Could not revoke subscription.",
      });
    } finally {
      setBusyStudentUid(null);
    }
  }

  async function handleSaveSetting(
    settingId: "paymentInstructions" | "examProfile" | "aiLimits",
    values: Record<string, string | number | boolean | null>
  ) {
    if (!firebaseUser) return;
    setActionNotice(null);
    setSavingSetting(settingId);
    try {
      await adminUpdateSettings(firebaseUser, settingId, values);
      setActionNotice({
        type: "success",
        text: `Saved ${settingId} settings successfully and recorded in audit log.`,
      });
    } catch (err) {
      setActionNotice({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to save settings.",
      });
    } finally {
      setSavingSetting(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F97316]">
            <ShieldCheck className="h-4 w-4" />
            <span>Protected Admin Console</span>
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#171717]">
            NEETFLARE 2027 Operations & Manual Payment Verification
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            Verify ₹299 bank/UPI credits independently, activate 6-month subscriptions, and
            manage official NEET UG 2027 settings.
          </p>
        </div>
      </div>

      {/* KPI Summary Row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs font-medium text-neutral-500">Registered Students</p>
            <p className="mt-1 text-2xl font-bold text-[#171717]">{kpis.totalStudents}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs font-medium text-neutral-500">Active Premium</p>
            <p className="mt-1 text-2xl font-bold text-emerald-600">{kpis.active}</p>
          </CardContent>
        </Card>
        <Card className="border-orange-200 bg-[#FFF7ED]/50">
          <CardContent className="p-4">
            <p className="text-xs font-medium text-orange-700">Pending Verification</p>
            <p className="mt-1 text-2xl font-bold text-[#F97316]">{kpis.pendingPayments}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs font-medium text-neutral-500">Rejected Requests</p>
            <p className="mt-1 text-2xl font-bold text-red-600">{kpis.rejectedPayments}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs font-medium text-neutral-500">Expired Accounts</p>
            <p className="mt-1 text-2xl font-bold text-neutral-600">{kpis.expired}</p>
          </CardContent>
        </Card>
      </div>

      {actionNotice && (
        <div
          className={`flex items-start gap-2.5 rounded-2xl border p-4 text-sm ${
            actionNotice.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-red-200 bg-red-50 text-red-900"
          }`}
        >
          {actionNotice.type === "success" ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
          )}
          <p>{actionNotice.text}</p>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-neutral-200 pb-3">
        {[
          { id: "payments" as const, label: `Payment Queue (${kpis.pendingPayments})`, icon: ShieldCheck },
          { id: "students" as const, label: `Students (${kpis.totalStudents})`, icon: Users },
          { id: "settings" as const, label: "System Settings", icon: Settings },
          { id: "audit" as const, label: "Audit Trail", icon: ClipboardList },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                active
                  ? "bg-[#171717] text-white"
                  : "bg-white text-neutral-600 border border-neutral-200 hover:bg-neutral-50"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: PAYMENT VERIFICATION QUEUE */}
      {activeTab === "payments" && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-900 leading-relaxed">
            <strong>Manual Verification Policy:</strong> Never approve a subscription solely
            because a screenshot link was provided. Always confirm the ₹299 credit and UTR
            number directly inside your own bank or UPI app before clicking{" "}
            <strong>Approve &amp; Activate</strong>.
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {(["pending", "approved", "rejected", "all"] as PaymentFilter[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setPaymentFilter(f)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                    paymentFilter === f
                      ? "bg-[#FFF7ED] text-[#F97316] ring-1 ring-[#F97316]/30"
                      : "bg-white text-neutral-600 border border-neutral-200 hover:bg-neutral-50"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={paymentSearch}
                onChange={(e) => setPaymentSearch(e.target.value)}
                placeholder="Search email, name, or UTR..."
                className="w-full rounded-xl border border-neutral-200 bg-white py-2 pl-9 pr-3 text-sm focus:border-[#F97316] focus:outline-none"
              />
            </div>
          </div>

          {filteredPayments.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center text-sm text-neutral-500">
                No payment requests match the current filter.
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {filteredPayments.map((p) => {
                const isBusy = busyPaymentId === p.id;
                const isRejecting = rejectingId === p.id;
                return (
                  <Card key={p.id} className="overflow-hidden">
                    <CardContent className="p-5">
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold text-[#171717]">
                              {p.studentName}
                            </span>
                            <span className="text-xs text-neutral-500">
                              ({p.registeredEmail})
                            </span>
                            <Badge
                              variant={
                                p.status === "approved"
                                  ? "flame"
                                  : p.status === "rejected"
                                  ? "outline"
                                  : "ivory"
                              }
                              className={
                                p.status === "rejected"
                                  ? "border-red-200 bg-red-50 text-red-700"
                                  : undefined
                              }
                            >
                              {p.status}
                            </Badge>
                          </div>

                          <div className="grid grid-cols-1 gap-x-6 gap-y-1 text-xs text-neutral-600 sm:grid-cols-3">
                            <p>
                              <span className="text-neutral-400">UTR / Ref:</span>{" "}
                              <strong className="font-mono text-[#171717]">
                                {p.transactionReference}
                              </strong>
                            </p>
                            <p>
                              <span className="text-neutral-400">Amount:</span>{" "}
                              <strong className="text-[#171717]">₹{p.amountINR}</strong>
                            </p>
                            <p>
                              <span className="text-neutral-400">Payment Date:</span>{" "}
                              {p.paymentDateIST}
                            </p>
                            <p>
                              <span className="text-neutral-400">Submitted:</span>{" "}
                              {formatISTDateTime(p.createdAt)}
                            </p>
                            {p.verifiedAt && (
                              <p>
                                <span className="text-neutral-400">Verified:</span>{" "}
                                {formatISTDateTime(p.verifiedAt)}
                              </p>
                            )}
                            {p.screenshotUrl && (
                              <p>
                                <a
                                  href={p.screenshotUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-semibold text-[#F97316] hover:underline"
                                >
                                  Inspect Evidence Link
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              </p>
                            )}
                          </div>

                          {p.rejectionReason && (
                            <p className="text-xs text-red-600">
                              Rejection reason: {p.rejectionReason}
                            </p>
                          )}
                        </div>

                        {p.status === "pending" && (
                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <Button
                              size="sm"
                              disabled={isBusy}
                              onClick={() => void handleApprove(p)}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white"
                            >
                              {isBusy ? (
                                <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                              ) : (
                                <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />
                              )}
                              Approve &amp; Activate (6 Mo)
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              disabled={isBusy}
                              onClick={() => {
                                setRejectingId(isRejecting ? null : p.id);
                                setRejectReason("");
                              }}
                              className="border-red-200 text-red-600 hover:bg-red-50"
                            >
                              <XCircle className="mr-1.5 h-3.5 w-3.5" />
                              Reject
                            </Button>
                          </div>
                        )}
                      </div>

                      {isRejecting && (
                        <div className="mt-4 flex flex-col gap-2 rounded-xl border border-red-200 bg-red-50/50 p-3 sm:flex-row sm:items-center">
                          <input
                            type="text"
                            value={rejectReason}
                            onChange={(e) => setRejectReason(e.target.value)}
                            placeholder="Reason (e.g., UTR not found in bank statement or amount mismatch)"
                            className="flex-1 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs focus:border-red-400 focus:outline-none"
                          />
                          <Button
                            size="sm"
                            disabled={isBusy}
                            onClick={() => void handleReject(p)}
                            className="bg-red-600 hover:bg-red-700 text-white"
                          >
                            Confirm Rejection
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: REGISTERED STUDENTS DIRECTORY */}
      {activeTab === "students" && (
        <div className="space-y-4">
          <div className="relative max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={studentSearch}
              onChange={(e) => setStudentSearch(e.target.value)}
              placeholder="Search student by email or name..."
              className="w-full rounded-xl border border-neutral-200 bg-white py-2 pl-9 pr-3 text-sm focus:border-[#F97316] focus:outline-none"
            />
          </div>

          <Card>
            <CardContent className="p-0 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-neutral-200 bg-neutral-50 text-neutral-500">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Student</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold">Activated (IST)</th>
                    <th className="px-4 py-3 font-semibold">Expires (IST)</th>
                    <th className="px-4 py-3 font-semibold">Target</th>
                    <th className="px-4 py-3 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {filteredStudents.map((s) => {
                    const eff = getEffectiveSubscriptionStatus(s);
                    const badge = getSubscriptionBadgeMeta(eff);
                    const isRevoking = revokingUid === s.uid;
                    const isBusy = busyStudentUid === s.uid;
                    return (
                      <tr key={s.uid} className="hover:bg-neutral-50/60">
                        <td className="px-4 py-3">
                          <p className="font-semibold text-[#171717]">{s.name}</p>
                          <p className="text-neutral-500">{s.email}</p>
                          {isRevoking && (
                            <div className="mt-2 flex flex-wrap items-center gap-1.5">
                              <input
                                type="text"
                                value={revokeReason}
                                onChange={(e) => setRevokeReason(e.target.value)}
                                placeholder="Optional reason (e.g., refund / duplicate)"
                                className="w-52 rounded-lg border border-red-200 bg-white px-2.5 py-1 text-[11px] focus:border-red-400 focus:outline-none"
                              />
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void handleRevokeStudent(s)}
                                className="rounded-lg bg-red-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                              >
                                {isBusy ? "Revoking..." : "Confirm Revoke"}
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setRevokingUid(null);
                                  setRevokeReason("");
                                }}
                                className="rounded-lg border border-neutral-200 bg-white px-2 py-1 text-[11px] font-medium text-neutral-600 hover:bg-neutral-50"
                              >
                                Cancel
                              </button>
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant={badge.tone}>{badge.label}</Badge>
                        </td>
                        <td className="px-4 py-3 text-neutral-600">
                          {formatISTDateTime(s.subscriptionActivatedAt)}
                        </td>
                        <td className="px-4 py-3 text-neutral-600">
                          {formatISTDateTime(s.subscriptionExpiresAt)}
                        </td>
                        <td className="px-4 py-3 text-neutral-600">
                          {s.targetScore}/720
                        </td>
                        <td className="px-4 py-3 text-right">
                          {eff === "active" && s.uid !== firebaseUser?.uid ? (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => {
                                setRevokingUid(isRevoking ? null : s.uid);
                                setRevokeReason("");
                              }}
                              className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                            >
                              Revoke
                            </button>
                          ) : (
                            <span className="text-neutral-400">—</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                  {filteredStudents.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-neutral-500">
                        No students found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>
      )}

      {/* TAB 3: SYSTEM SETTINGS */}
      {activeTab === "settings" && (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Payment Instructions Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Manual ₹299 Payment Instructions</CardTitle>
              <CardDescription>
                Displayed live to students on the Upgrade to Premium page.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-neutral-700">UPI ID</label>
                <input
                  type="text"
                  value={paymentCfg.upiId}
                  onChange={(e) => setPaymentCfg({ ...paymentCfg, upiId: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-neutral-700">Payee Name</label>
                <input
                  type="text"
                  value={paymentCfg.payeeName}
                  onChange={(e) =>
                    setPaymentCfg({ ...paymentCfg, payeeName: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-neutral-700">
                  Bank Transfer Details (Optional)
                </label>
                <textarea
                  rows={2}
                  value={paymentCfg.bankDetails}
                  onChange={(e) =>
                    setPaymentCfg({ ...paymentCfg, bankDetails: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-neutral-700">Support Email</label>
                <input
                  type="email"
                  value={paymentCfg.supportEmail}
                  onChange={(e) =>
                    setPaymentCfg({ ...paymentCfg, supportEmail: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-neutral-700">
                  Instructions Note
                </label>
                <textarea
                  rows={3}
                  value={paymentCfg.notes}
                  onChange={(e) => setPaymentCfg({ ...paymentCfg, notes: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm"
                />
              </div>
              <Button
                disabled={savingSetting === "paymentInstructions"}
                onClick={() =>
                  void handleSaveSetting("paymentInstructions", {
                    upiId: paymentCfg.upiId,
                    payeeName: paymentCfg.payeeName,
                    bankDetails: paymentCfg.bankDetails,
                    supportEmail: paymentCfg.supportEmail,
                    notes: paymentCfg.notes,
                  })
                }
              >
                {savingSetting === "paymentInstructions"
                  ? "Saving..."
                  : "Save Payment Instructions"}
              </Button>
            </CardContent>
          </Card>

          {/* NEET UG 2027 Examination Profile Settings */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  NEET UG 2027 Examination Configuration
                </CardTitle>
                <CardDescription>
                  Update immediately once NTA publishes the official NEET UG 2027 Information
                  Bulletin.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-neutral-700">
                      Official Exam Date (YYYY-MM-DD)
                    </label>
                    <input
                      type="date"
                      value={examCfg.targetExamDate}
                      onChange={(e) =>
                        setExamCfg({ ...examCfg, targetExamDate: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="flex items-end pb-2">
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-700">
                      <input
                        type="checkbox"
                        checked={examCfg.isOfficialDateConfirmed}
                        onChange={(e) =>
                          setExamCfg({
                            ...examCfg,
                            isOfficialDateConfirmed: e.target.checked,
                          })
                        }
                        className="h-4 w-4 rounded border-neutral-300 text-[#F97316]"
                      />
                      NTA Official Date Confirmed
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-neutral-700">Total Marks</label>
                    <input
                      type="number"
                      value={examCfg.totalMarks}
                      onChange={(e) =>
                        setExamCfg({ ...examCfg, totalMarks: Number(e.target.value) })
                      }
                      className="mt-1 w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-neutral-700">Questions</label>
                    <input
                      type="number"
                      value={examCfg.questionCount}
                      onChange={(e) =>
                        setExamCfg({ ...examCfg, questionCount: Number(e.target.value) })
                      }
                      className="mt-1 w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-neutral-700">Minutes</label>
                    <input
                      type="number"
                      value={examCfg.durationMinutes}
                      onChange={(e) =>
                        setExamCfg({ ...examCfg, durationMinutes: Number(e.target.value) })
                      }
                      className="mt-1 w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-700">
                    Official Syllabus Version
                  </label>
                  <input
                    type="text"
                    value={examCfg.syllabusVersion}
                    onChange={(e) =>
                      setExamCfg({ ...examCfg, syllabusVersion: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm"
                  />
                </div>

                <Button
                  disabled={savingSetting === "examProfile"}
                  onClick={() =>
                    void handleSaveSetting("examProfile", {
                      targetExamDate: examCfg.targetExamDate || null,
                      isOfficialDateConfirmed: examCfg.isOfficialDateConfirmed,
                      totalMarks: examCfg.totalMarks,
                      questionCount: examCfg.questionCount,
                      durationMinutes: examCfg.durationMinutes,
                      syllabusVersion: examCfg.syllabusVersion,
                      examModeStatus: examCfg.examModeStatus,
                    })
                  }
                >
                  {savingSetting === "examProfile" ? "Saving..." : "Save Exam Configuration"}
                </Button>
              </CardContent>
            </Card>

            {/* AI Mentor Monthly Quota Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">AI Mentor Monthly Quotas</CardTitle>
                <CardDescription>
                  Server-enforced per-student monthly allowances on active ₹299 subscriptions.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-neutral-700">
                      Doubt Solving / Month
                    </label>
                    <input
                      type="number"
                      value={aiCfg.doubtLimit}
                      onChange={(e) =>
                        setAiCfg({ ...aiCfg, doubtLimit: Number(e.target.value) })
                      }
                      className="mt-1 w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-neutral-700">
                      Practice Questions / Month
                    </label>
                    <input
                      type="number"
                      value={aiCfg.practiceLimit}
                      onChange={(e) =>
                        setAiCfg({ ...aiCfg, practiceLimit: Number(e.target.value) })
                      }
                      className="mt-1 w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <Button
                  disabled={savingSetting === "aiLimits"}
                  onClick={() =>
                    void handleSaveSetting("aiLimits", {
                      doubtLimit: aiCfg.doubtLimit,
                      practiceLimit: aiCfg.practiceLimit,
                    })
                  }
                >
                  {savingSetting === "aiLimits" ? "Saving..." : "Save AI Quotas"}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* TAB 4: AUDIT TRAIL */}
      {activeTab === "audit" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Immutable Admin Audit Trail</CardTitle>
            <CardDescription>
              Every payment approval, rejection, and system configuration update is logged
              automatically by the protected Cloudflare Worker backend.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-neutral-200 bg-neutral-50 text-neutral-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Timestamp (IST)</th>
                  <th className="px-4 py-3 font-semibold">Action</th>
                  <th className="px-4 py-3 font-semibold">Admin</th>
                  <th className="px-4 py-3 font-semibold">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {auditLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-neutral-50/60">
                    <td className="px-4 py-3 text-neutral-500 whitespace-nowrap">
                      {formatISTDateTime(log.createdAt)}
                    </td>
                    <td className="px-4 py-3 font-mono font-semibold text-[#171717]">
                      {log.action}
                    </td>
                    <td className="px-4 py-3 text-neutral-600">{log.adminEmail}</td>
                    <td className="px-4 py-3 text-neutral-600">
                      {log.transactionReference && `UTR: ${log.transactionReference} · `}
                      {log.targetUid && `Student UID: ${log.targetUid.slice(0, 10)}… `}
                      {log.settingId && `Setting: ${log.settingId} `}
                      {log.reason && `Reason: ${log.reason}`}
                    </td>
                  </tr>
                ))}
                {auditLogs.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-neutral-500">
                      No administrative actions recorded yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
