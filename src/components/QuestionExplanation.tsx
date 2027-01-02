import { useState } from "react";
import { Link } from "react-router-dom";
import { BookOpenCheck, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import type { NeetQuestion } from "@/data/questionBankData";
import { askAiMentor, isAiBackendConfigured } from "@/services/aiMentorService";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

const BOILERPLATE_SUBSTRINGS = [
  "does not match the verified ncert concept/calculation",
  "does not satisfy the underlying ncert/neet principle",
];

function isBoilerplateExplanation(text?: string): boolean {
  if (!text || !text.trim()) return true;
  const lower = text.toLowerCase();
  return BOILERPLATE_SUBSTRINGS.some((s) => lower.includes(s));
}

export function QuestionExplanation({ question }: { question: NeetQuestion }) {
  const { firebaseUser, effectiveSubscriptionStatus, isAdmin } = useAuth();
  const isPremium = effectiveSubscriptionStatus === "active" || isAdmin;

  const [aiBreakdown, setAiBreakdown] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const lines = question.detailedSolution
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  const genuineIncorrectNotes = ([0, 1, 2, 3] as const)
    .filter((i) => i !== question.correctOptionIndex)
    .map((i) => ({ index: i, text: question.incorrectOptionExplanations?.[i] }))
    .filter((item) => !isBoilerplateExplanation(item.text));

  async function handleGenerateAiBreakdown() {
    if (!firebaseUser || !isPremium) return;
    setLoadingAi(true);
    setAiError(null);
    try {
      const ansLetter = OPTION_LETTERS[question.correctOptionIndex];
      const ansText = question.options[question.correctOptionIndex];
      const prompt = [
        `Explain this NEET UG 2027 ${question.subjectId.toUpperCase()} question strictly according to NCERT:`,
        `Chapter: ${question.chapterTitle} (${question.topicTitle})`,
        `Question: ${question.questionText}`,
        `Options:`,
        `(A) ${question.options[0]}`,
        `(B) ${question.options[1]}`,
        `(C) ${question.options[2]}`,
        `(D) ${question.options[3]}`,
        `Correct Answer: (${ansLetter}) ${ansText}`,
        ``,
        `Provide:`,
        `1. Exact NCERT Concept / Formula (include SI units for numericals).`,
        `2. Clear Step-by-Step Solution (show every calculation or reasoning step).`,
        `3. Specific reason why each of the other 3 options is wrong (never use generic filler).`,
      ].join("\n");

      const res = await askAiMentor({
        firebaseUser,
        mode: "SOLVE",
        subject: question.subjectId,
        prompt: prompt.slice(0, 1950),
      });
      setAiBreakdown(res.answer);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : "Could not load step-by-step NCERT breakdown.");
    } finally {
      setLoadingAi(false);
    }
  }

  return (
    <div className="space-y-3">
      {/* Structured Step-by-Step Solution */}
      <div className="space-y-1.5">
        <p className="font-semibold text-[#171717] flex items-center gap-1.5">
          <BookOpenCheck className="h-3.5 w-3.5 text-[#F97316]" />
          Step-by-Step NCERT Solution:
        </p>
        <div className="space-y-1 text-neutral-700 leading-relaxed">
          {lines.map((line, idx) => {
            const isHeader =
              line.startsWith("NCERT Reference:") || line.startsWith("NCERT Concept");
            const isStep = /^Step \d+/i.test(line);
            const isFinal =
              line.startsWith("Final Answer:") || line.startsWith("Correct Answer:");

            if (isHeader) {
              return (
                <p
                  key={idx}
                  className="text-[11px] font-semibold text-[#C2410C] bg-orange-50/70 border border-orange-200/70 rounded-lg px-2.5 py-1 inline-block"
                >
                  {line}
                </p>
              );
            }
            if (isStep) {
              const colonIdx = line.indexOf(":");
              const label = colonIdx > 0 ? line.slice(0, colonIdx + 1) : "";
              const rest = colonIdx > 0 ? line.slice(colonIdx + 1) : line;
              return (
                <p key={idx} className="pl-1">
                  <strong className="text-[#171717]">{label}</strong>
                  {rest}
                </p>
              );
            }
            if (isFinal) {
              return (
                <p key={idx} className="font-semibold text-emerald-800 pt-0.5">
                  {line}
                </p>
              );
            }
            return (
              <p key={idx} className="pl-1">
                {line}
              </p>
            );
          })}
        </div>
      </div>

      {/* Only render option-specific distractor notes when genuinely informative */}
      {genuineIncorrectNotes.length > 0 && (
        <div className="border-t border-neutral-200/80 pt-2.5 space-y-1">
          <p className="font-semibold text-[#171717]">Why other options are incorrect:</p>
          {genuineIncorrectNotes.map((item) => (
            <p key={item.index} className="text-neutral-600 leading-relaxed">
              <strong className="text-[#171717]">Option {OPTION_LETTERS[item.index]}:</strong>{" "}
              {item.text}
            </p>
          ))}
        </div>
      )}

      {/* 1-Tap Full Step-by-Step AI NCERT Breakdown (includes specific A/B/C/D distractor analysis) */}
      {isAiBackendConfigured && (
        <div className="border-t border-neutral-200/80 pt-2.5">
          {!aiBreakdown ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              {isPremium ? (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={loadingAi}
                  onClick={() => void handleGenerateAiBreakdown()}
                  className="text-xs border-[#F97316]/35 text-[#C2410C] hover:bg-[#FFF7ED]"
                >
                  {loadingAi ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5 text-[#F97316]" />
                  )}
                  {loadingAi
                    ? "Generating Step-by-Step NCERT Solution..."
                    : "Explain Step-by-Step & All 4 Options (NCERT AI)"}
                </Button>
              ) : (
                <Link
                  to="/app/upgrade"
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#C2410C] hover:underline"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#F97316]" />
                  Unlock Premium for 1-tap AI step-by-step NCERT &amp; 4-option breakdown
                </Link>
              )}
              {aiError && <p className="text-[11px] text-red-600">{aiError}</p>}
            </div>
          ) : (
            <div className="rounded-xl border border-orange-200 bg-[#FFF7ED]/70 p-3 space-y-1.5">
              <p className="text-[11px] font-bold text-[#C2410C] flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[#F97316]" />
                Detailed Step-by-Step NCERT &amp; Option-by-Option Breakdown
              </p>
              <div className="text-xs text-neutral-800 whitespace-pre-line leading-relaxed">
                {aiBreakdown}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
