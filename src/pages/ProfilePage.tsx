import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Shield, UserCheck } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { getSubscriptionBadgeMeta } from "@/services/userService";
import { formatISTDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function ProfilePage() {
  const { profile, effectiveSubscriptionStatus, updatePreferences } = useAuth();

  const [name, setName] = useState(profile?.name || "");
  const [neetAttemptYear, setNeetAttemptYear] = useState(profile?.neetAttemptYear || 2027);
  const [targetScore, setTargetScore] = useState(profile?.targetScore || 650);
  const [preferredStudyHours, setPreferredStudyHours] = useState(
    profile?.preferredStudyHours || 8
  );
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!profile) return;
    setName(profile.name);
    setNeetAttemptYear(profile.neetAttemptYear);
    setTargetScore(profile.targetScore);
    setPreferredStudyHours(profile.preferredStudyHours);
  }, [profile]);

  if (!profile) return null;

  const badgeMeta = getSubscriptionBadgeMeta(effectiveSubscriptionStatus);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSavedNotice(null);
    setErrorMsg(null);
    try {
      await updatePreferences({
        name,
        neetAttemptYear,
        targetScore,
        preferredStudyHours,
      });
      setSavedNotice("Study profile updated.");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Could not save profile.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
          Student Profile & Preferences
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Manage your NEET UG 2027 target settings. Subscription status is verified server-side.
        </p>
      </div>

      {/* Account Ownership & Subscription Summary (Read-Only) */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <UserCheck className="h-4 w-4 text-[#F97316]" />
              Account Identity & Subscription
            </CardTitle>
            <Badge variant={badgeMeta.tone}>{badgeMeta.label}</Badge>
          </div>
          <CardDescription>
            Protected by Firebase UID ownership and Firestore Security Rules.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 text-sm">
          <div className="rounded-xl bg-[#FAFAFA] p-3.5 border border-neutral-200/70">
            <p className="text-xs text-neutral-500">Registered Email</p>
            <p className="mt-0.5 font-medium text-[#171717] break-all">{profile.email}</p>
          </div>
          <div className="rounded-xl bg-[#FAFAFA] p-3.5 border border-neutral-200/70">
            <p className="text-xs text-neutral-500">Account Created</p>
            <p className="mt-0.5 font-medium text-[#171717]">
              {formatISTDate(profile.createdAt)} (IST)
            </p>
          </div>
          <div className="rounded-xl bg-[#FAFAFA] p-3.5 border border-neutral-200/70">
            <p className="text-xs text-neutral-500">Subscription Valid Until</p>
            <p className="mt-0.5 font-medium text-[#171717]">
              {profile.subscriptionExpiresAt
                ? `${formatISTDate(profile.subscriptionExpiresAt)} (IST)`
                : "Not active yet"}
            </p>
          </div>
          <div className="rounded-xl bg-[#FAFAFA] p-3.5 border border-neutral-200/70">
            <p className="text-xs text-neutral-500">Student Ownership Key</p>
            <p className="mt-0.5 font-mono text-xs text-neutral-700 truncate" title={profile.uid}>
              {profile.uid}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Editable Study Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">NEET 2027 Preparation Settings</CardTitle>
          <CardDescription>
            These preferences personalize your dashboard and daily study planner.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
            <div>
              <label
                htmlFor="student-name"
                className="block text-xs font-semibold text-neutral-700 mb-1.5"
              >
                Full Name
              </label>
              <input
                id="student-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-11 rounded-xl border border-neutral-200 bg-white px-3.5 text-sm text-[#171717] focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="attempt-year"
                  className="block text-xs font-semibold text-neutral-700 mb-1.5"
                >
                  NEET Attempt Year
                </label>
                <input
                  id="attempt-year"
                  type="number"
                  min={2027}
                  max={2030}
                  value={neetAttemptYear}
                  onChange={(e) => setNeetAttemptYear(Number(e.target.value))}
                  className="w-full h-11 rounded-xl border border-neutral-200 bg-white px-3.5 text-sm text-[#171717] focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="target-score"
                  className="block text-xs font-semibold text-neutral-700 mb-1.5"
                >
                  Target Score (max 720)
                </label>
                <input
                  id="target-score"
                  type="number"
                  min={100}
                  max={720}
                  value={targetScore}
                  onChange={(e) => setTargetScore(Number(e.target.value))}
                  className="w-full h-11 rounded-xl border border-neutral-200 bg-white px-3.5 text-sm text-[#171717] focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="study-hours"
                  className="block text-xs font-semibold text-neutral-700 mb-1.5"
                >
                  Preferred Daily Hours
                </label>
                <input
                  id="study-hours"
                  type="number"
                  min={1}
                  max={18}
                  step={0.5}
                  value={preferredStudyHours}
                  onChange={(e) => setPreferredStudyHours(Number(e.target.value))}
                  className="w-full h-11 rounded-xl border border-neutral-200 bg-white px-3.5 text-sm text-[#171717] focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
                />
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs font-medium text-red-600">{errorMsg}</p>
            )}
            {savedNotice && (
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                {savedNotice}
              </p>
            )}

            <div className="pt-1 flex items-center justify-between gap-4">
              <p className="text-[11px] text-neutral-500 flex items-center gap-1.5">
                <Shield className="h-3.5 w-3.5 text-[#F97316]" />
                Subscription status cannot be modified from the browser.
              </p>
              <Button type="submit" variant="flame" disabled={saving}>
                {saving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save Preferences"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
