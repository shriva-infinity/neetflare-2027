import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { doc, onSnapshot } from "firebase/firestore";
import {
  AlertCircle,
  CheckCircle2,
  Crown,
  Flag,
  Loader2,
  Send,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { db } from "@/lib/firebase";
import { BUSINESS_CONFIG } from "@/config/businessConfig";
import { DEFAULT_NEET_2027_PROFILE, type NeetSubjectId } from "@/config/examProfile";
import { getCurrentISTMonthKey } from "@/services/dashboardService";
import {
  askAiMentor,
  isAiBackendConfigured,
  reportIncorrectAiAnswer,
  type AiMentorMode,
} from "@/services/aiMentorService";
import type { AiUsageRecord } from "@/types/firestore";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const MODES: Array<{ id: AiMentorMode; label: string; desc: string }> = [
  { id: "SOLVE", label: "SOLVE", desc: "Step-by-step doubt solving" },
  { id: "TEACH", label: "TEACH", desc: "Teach NEET concepts from basics" },
  { id: "PRACTICE", label: "PRACTICE", desc: "Original NEET-style MCQ" },
  { id: "ANALYSE", label: "ANALYSE", desc: "Performance & next steps" },
];

interface MentorMessage {
  id: string;
  mode: AiMentorMode;
  subject: NeetSubjectId;
  prompt: string;
  answer: string;
  reported?: boolean;
}

export function AiMentorPage() {
  const { firebaseUser, effectiveSubscriptionStatus } = useAuth();
  const [mode, setMode] = useState<AiMentorMode>("SOLVE");
  const [subject, setSubject] = useState<NeetSubjectId>("physics");
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [messages, setMessages] = useState<MentorMessage[]>([]);
  const [usage, setUsage] = useState<AiUsageRecord | null>(null);

  const monthKey = getCurrentISTMonthKey();

  useEffect(() => {
    if (!firebaseUser || !db) return;
    return onSnapshot(
      doc(db, "users", firebaseUser.uid, "aiUsage", monthKey),
      (snap) => setUsage(snap.exists() ? (snap.data() as AiUsageRecord) : null),
      () => setUsage(null)
    );
  }, [firebaseUser, monthKey]);

  const doubtsUsed = usage?.doubtSolvingCount ?? 0;
  const practiceUsed = usage?.practiceQuestionCount ?? 0;
  const isPremium = effectiveSubscriptionStatus === "active";

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!firebaseUser || !prompt.trim() || loading) return;

    setLoading(true);
    setErrorMsg(null);
    const currentPrompt = prompt.trim();
    try {
      const res = await askAiMentor({
        firebaseUser,
        mode,
        subject,
        prompt: currentPrompt,
      });
      setMessages((prev) => [
        {
          id: `${Date.now()}`,
          mode,
          subject,
          prompt: currentPrompt,
          answer: res.answer,
        },
        ...prev,
      ]);
      setPrompt("");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Could not get AI Mentor response.");
    } finally {
      setLoading(false);
    }
  }

  async function handleReport(msg: MentorMessage) {
    if (!firebaseUser || msg.reported) return;
    try {
      await reportIncorrectAiAnswer({
        firebaseUser,
        mode: msg.mode,
        subject: msg.subject,
        prompt: msg.prompt,
        answer: msg.answer,
        reason: "Student flagged AI answer for scientific/NCERT review",
      });
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, reported: true } : m))
      );
    } catch {
      setErrorMsg("Could not submit report right now.");
    }
  }

  return (
    <div className="space-y-6">
      {/* Header & Monthly Quota */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="flame">Protected Cloudflare Worker · Gemini</Badge>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
            NEET 2027 AI Mentor
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            Subject-aware mentoring for Physics, Chemistry, Botany, and Zoology—never fabricating
            NCERT page numbers or PYQ years.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-xl border border-neutral-200 bg-white px-3 py-2 font-medium">
            Doubts:{" "}
            <strong>
              {doubtsUsed}/{BUSINESS_CONFIG.aiLimits.monthlyDoubtSolving}
            </strong>
          </span>
          <span className="rounded-xl border border-neutral-200 bg-white px-3 py-2 font-medium">
            AI Practice Qs:{" "}
            <strong>
              {practiceUsed}/{BUSINESS_CONFIG.aiLimits.monthlyPracticeQuestions}
            </strong>
          </span>
        </div>
      </div>

      {/* Subscription Gate Notice */}
      {!isPremium && (
        <Card className="border-orange-200 bg-[#FFF7ED]">
          <CardContent className="p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Crown className="h-5 w-5 shrink-0 text-[#F97316] mt-0.5" />
              <div className="text-xs text-neutral-700">
                <p className="font-bold text-[#171717] text-sm">
                  Premium Subscription Required for AI Mentor
                </p>
                <p className="mt-1 leading-relaxed">
                  Server-side verification requires an active NEETFLARE 2027 subscription (
                  {BUSINESS_CONFIG.subscription.formattedPrice} for 6 calendar months via manual
                  UPI verification).
                </p>
              </div>
            </div>
            <Link to="/app/upgrade">
              <Button variant="flame" size="sm">
                Upgrade ({BUSINESS_CONFIG.subscription.formattedPrice})
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}

      {/* Backend Worker Config Notice */}
      {!isAiBackendConfigured && (
        <Card className="border-amber-300 bg-amber-50/70">
          <CardContent className="p-4 flex items-start gap-2.5 text-xs text-neutral-700">
            <Wrench className="h-4 w-4 shrink-0 text-[#F97316] mt-0.5" />
            <p className="leading-relaxed">
              <strong>Backend Endpoint Setup Needed:</strong> Deploy the included{" "}
              <code>worker/</code> folder to Cloudflare Workers and set{" "}
              <code>VITE_API_BASE_URL</code> in Cloudflare Pages so Gemini requests stay 100%
              server-side.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Prompt Composer */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-base">Choose Mode & Subject</CardTitle>
          <CardDescription>
            Every request is authenticated with your Firebase ID token and metered by UID.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={cn(
                    "rounded-xl border p-3 text-left transition-all",
                    mode === m.id
                      ? "border-[#F97316] bg-[#FFF7ED] ring-1 ring-[#F97316]"
                      : "border-neutral-200 bg-white hover:bg-neutral-50"
                  )}
                >
                  <p className="text-xs font-extrabold text-[#171717]">{m.label}</p>
                  <p className="mt-0.5 text-[11px] text-neutral-500">{m.desc}</p>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {DEFAULT_NEET_2027_PROFILE.subjects.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSubject(s.id)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                    subject === s.id
                      ? "border-[#171717] bg-[#171717] text-white"
                      : "border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50"
                  )}
                >
                  {s.name}
                </button>
              ))}
            </div>

            <textarea
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              maxLength={2000}
              placeholder={
                mode === "PRACTICE"
                  ? `Ask for an original NEET-style ${subject} MCQ on a specific chapter/topic...`
                  : `Type your NEET ${subject} doubt, concept, or performance question...`
              }
              className="w-full rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-3.5 text-sm text-[#171717] placeholder:text-neutral-400 focus:border-[#F97316] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
            />

            {errorMsg && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[11px] text-neutral-500 flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#F97316]" />
                Requires internet connection. API keys are never stored in your browser.
              </p>
              <Button
                type="submit"
                variant="flame"
                disabled={loading || !prompt.trim() || !isAiBackendConfigured || !isPremium}
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Thinking...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Ask AI Mentor
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* AI Responses */}
      {messages.length === 0 ? (
        <Card className="border-dashed border-neutral-300">
          <CardContent className="py-12 text-center">
            <Sparkles className="mx-auto h-7 w-7 text-[#F97316]" />
            <p className="mt-3 font-display text-base font-bold text-[#171717]">
              Ready for your first NEET 2027 question
            </p>
            <p className="mt-1 text-xs text-neutral-500 max-w-md mx-auto">
              Use SOLVE for step-by-step physics/chemistry numericals, TEACH for NCERT clarity,
              PRACTICE for original MCQs, or ANALYSE for study priorities.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <Card key={msg.id}>
              <CardHeader className="pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Badge variant="flame">{msg.mode}</Badge>
                    <Badge variant="ivory" className="capitalize">
                      {msg.subject}
                    </Badge>
                  </div>
                  <button
                    type="button"
                    disabled={msg.reported}
                    onClick={() => void handleReport(msg)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 hover:text-red-600 disabled:text-emerald-700"
                  >
                    {msg.reported ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Reported for review
                      </>
                    ) : (
                      <>
                        <Flag className="h-3.5 w-3.5" />
                        Report Incorrect Answer
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-2 text-sm font-semibold text-[#171717]">{msg.prompt}</p>
              </CardHeader>
              <CardContent>
                <div className="rounded-2xl bg-[#FAFAFA] border border-neutral-200/80 p-4 text-sm text-neutral-800 whitespace-pre-wrap leading-relaxed">
                  {msg.answer}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
