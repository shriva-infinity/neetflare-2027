import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bookmark,
  Crown,
  Lock,
  CheckCircle2,
  Filter,
  Info,
  Layers,
  Library,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { DEFAULT_NEET_2027_PROFILE, type NeetSubjectId } from "@/config/examProfile";
import { BUSINESS_CONFIG, FREE_DEMO_CHAPTER_IDS } from "@/config/businessConfig";
import {
  VERIFIED_PYQ_TOPIC_MAPPINGS,
  type NeetQuestion,
  type QuestionDifficulty,
} from "@/data/questionBankData";
import {
  recordQuestionAttempt,
  subscribeToGlobalQuestionBank,
  subscribeToQuestionStates,
  toggleQuestionBookmark,
  type StudentQuestionState,
} from "@/services/questionBankService";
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

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

const SOURCE_LABELS: Record<NeetQuestion["sourceType"], string> = {
  original_neetflare: "Original NEETFLARE Question",
  ai_practice: "AI-Generated Practice",
  pyq_topic_mapping: "PYQ Topic Mapping",
  verified_official_pyq: "Verified Official PYQ",
};

export function QuestionsPage() {
  const { firebaseUser, effectiveSubscriptionStatus, isAdmin } = useAuth();
  const hasFullAccess = isAdmin || effectiveSubscriptionStatus === "active";
  const [sectionTab, setSectionTab] = useState<"bank" | "pyq">("bank");
  const [questions, setQuestions] = useState<NeetQuestion[]>([]);
  const [states, setStates] = useState<Record<string, StudentQuestionState>>({});
  const [localSelections, setLocalSelections] = useState<Record<string, number>>({});

  // Filters
  const [subjectFilter, setSubjectFilter] = useState<NeetSubjectId | "all">("all");
  const [chapterFilter, setChapterFilter] = useState<string>("all");
  const [difficultyFilter, setDifficultyFilter] = useState<QuestionDifficulty | "all">("all");
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [onlyIncorrect, setOnlyIncorrect] = useState(false);
  const [visibleCount, setVisibleCount] = useState(30);

  useEffect(() => {
    setVisibleCount(30);
  }, [subjectFilter, chapterFilter, difficultyFilter, onlyBookmarked, onlyIncorrect, sectionTab]);

  useEffect(() => {
    const u1 = subscribeToGlobalQuestionBank(setQuestions);
    const u2 = firebaseUser
      ? subscribeToQuestionStates(firebaseUser.uid, setStates)
      : () => {};
    return () => {
      u1();
      u2();
    };
  }, [firebaseUser]);

  const accessibleQuestions = useMemo(() => {
    if (hasFullAccess) return questions;
    return questions.filter((q) => FREE_DEMO_CHAPTER_IDS.has(q.chapterId));
  }, [questions, hasFullAccess]);

  const availableChapters = useMemo(() => {
    const map = new Map<string, string>();
    for (const q of accessibleQuestions) {
      if (subjectFilter === "all" || q.subjectId === subjectFilter) {
        map.set(q.chapterId, q.chapterTitle);
      }
    }
    return Array.from(map.entries());
  }, [accessibleQuestions, subjectFilter]);

  const filteredQuestions = useMemo(() => {
    return accessibleQuestions.filter((q) => {
      if (subjectFilter !== "all" && q.subjectId !== subjectFilter) return false;
      if (chapterFilter !== "all" && q.chapterId !== chapterFilter) return false;
      if (difficultyFilter !== "all" && q.difficulty !== difficultyFilter) return false;
      const st = states[q.id];
      if (onlyBookmarked && !st?.bookmarked) return false;
      if (onlyIncorrect && !st?.isIncorrect) return false;
      return true;
    });
  }, [
    accessibleQuestions,
    subjectFilter,
    chapterFilter,
    difficultyFilter,
    onlyBookmarked,
    onlyIncorrect,
    states,
  ]);

  const filteredPyqMappings = useMemo(() => {
    return VERIFIED_PYQ_TOPIC_MAPPINGS.filter((m) => {
      if (!hasFullAccess && !FREE_DEMO_CHAPTER_IDS.has(m.chapterId)) return false;
      if (subjectFilter !== "all" && m.subjectId !== subjectFilter) return false;
      return true;
    });
  }, [subjectFilter, hasFullAccess]);

  const incorrectCount = useMemo(
    () => Object.values(states).filter((s) => s.isIncorrect).length,
    [states]
  );
  const bookmarkedCount = useMemo(
    () => Object.values(states).filter((s) => s.bookmarked).length,
    [states]
  );

  async function handleSelectOption(question: NeetQuestion, optionIndex: number) {
    setLocalSelections((prev) => ({ ...prev, [question.id]: optionIndex }));
    if (firebaseUser) {
      await recordQuestionAttempt(
        firebaseUser.uid,
        question,
        optionIndex,
        states[question.id]
      );
    }
  }

  function handleReattempt(questionId: string) {
    setLocalSelections((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="ivory">Verified Content Governance</Badge>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
            Question Bank & PYQ Topic Mapping
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            Practice original NEET-style MCQs with explanations for every incorrect option, or
            explore verified PYQ concept mappings.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSectionTab("bank")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors",
              sectionTab === "bank"
                ? "bg-[#171717] text-white"
                : "bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-50"
            )}
          >
            <Library className="h-4 w-4" />
            Question Bank ({accessibleQuestions.length}{!hasFullAccess ? `/${questions.length}` : ''})
          </button>
          <button
            type="button"
            onClick={() => setSectionTab("pyq")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors",
              sectionTab === "pyq"
                ? "bg-[#171717] text-white"
                : "bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-50"
            )}
          >
            <Layers className="h-4 w-4" />
            PYQ Topic Mapping ({hasFullAccess ? VERIFIED_PYQ_TOPIC_MAPPINGS.length : `8/${VERIFIED_PYQ_TOPIC_MAPPINGS.length}`})
          </button>
        </div>
      </div>

      {!hasFullAccess && (
        <div className="flex flex-col gap-3 rounded-2xl border border-orange-200 bg-[#FFF7ED] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5 text-xs text-neutral-700">
            <Lock className="h-4 w-4 shrink-0 text-[#F97316] mt-0.5" />
            <div>
              <p className="font-bold text-[#171717]">
                Free Demo Access · {accessibleQuestions.length} of {questions.length} MCQs &amp; 8
                of {VERIFIED_PYQ_TOPIC_MAPPINGS.length} PYQ Mappings Unlocked (~10%)
              </p>
              <p className="mt-0.5">
                Upgrade for{" "}
                <strong>{BUSINESS_CONFIG.subscription.formattedPrice} (6 months)</strong> to unlock
                all 82 chapters, 820 NTA-pattern MCQs &amp; complete PYQ Topic Mapping.
              </p>
            </div>
          </div>
          <Link
            to="/app/upgrade"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#171717] px-4 py-2 text-xs font-bold text-white hover:bg-neutral-800"
          >
            <Crown className="h-3.5 w-3.5 text-[#FBBF24]" />
            Unlock All ({BUSINESS_CONFIG.subscription.formattedPrice})
          </Link>
        </div>
      )}

      {/* Filter Bar */}
      <Card>
        <CardContent className="p-4 space-y-3">
          <div className="grid gap-3 sm:grid-cols-3">
            <select
              value={subjectFilter}
              onChange={(e) => {
                setSubjectFilter(e.target.value as NeetSubjectId | "all");
                setChapterFilter("all");
              }}
              className="h-10 rounded-xl border border-neutral-200 bg-white px-3 text-xs font-semibold text-[#171717]"
            >
              <option value="all">All Subjects</option>
              {DEFAULT_NEET_2027_PROFILE.subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>

            {sectionTab === "bank" && (
              <>
                <select
                  value={chapterFilter}
                  onChange={(e) => setChapterFilter(e.target.value)}
                  className="h-10 rounded-xl border border-neutral-200 bg-white px-3 text-xs font-semibold text-[#171717]"
                >
                  <option value="all">All Chapters ({availableChapters.length})</option>
                  {availableChapters.map(([id, title]) => (
                    <option key={id} value={id}>
                      {title}
                    </option>
                  ))}
                </select>

                <select
                  value={difficultyFilter}
                  onChange={(e) =>
                    setDifficultyFilter(e.target.value as QuestionDifficulty | "all")
                  }
                  className="h-10 rounded-xl border border-neutral-200 bg-white px-3 text-xs font-semibold text-[#171717]"
                >
                  <option value="all">All Difficulties</option>
                  <option value="easy">Easy</option>
                  <option value="moderate">Moderate</option>
                  <option value="tough">Tough</option>
                </select>
              </>
            )}
          </div>

          {sectionTab === "bank" && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setOnlyBookmarked((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
                  onlyBookmarked
                    ? "border-[#F97316] bg-[#FFF7ED] text-[#C2410C]"
                    : "border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50"
                )}
              >
                <Bookmark className="h-3.5 w-3.5" />
                Bookmarked ({bookmarkedCount})
              </button>
              <button
                type="button"
                onClick={() => setOnlyIncorrect((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
                  onlyIncorrect
                    ? "border-red-300 bg-red-50 text-red-700"
                    : "border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50"
                )}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reattempt Incorrect ({incorrectCount})
              </button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* TAB 1: ORIGINAL QUESTION BANK */}
      {sectionTab === "bank" ? (
        filteredQuestions.length === 0 ? (
          <Card className="border-dashed border-neutral-300">
            <CardContent className="py-12 text-center">
              <Filter className="mx-auto h-7 w-7 text-neutral-400" />
              <p className="mt-3 font-display text-base font-bold text-[#171717]">
                No questions match your current filters
              </p>
              <p className="mt-1 text-xs text-neutral-500">
                Try switching back to &ldquo;All Subjects&rdquo; or clearing the bookmark/incorrect
                toggles.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-neutral-500 px-1">
              <span>
                Showing <strong className="text-[#171717]">{Math.min(visibleCount, filteredQuestions.length)}</strong> of{" "}
                <strong className="text-[#171717]">{filteredQuestions.length}</strong> matching questions
              </span>
              <span>{availableChapters.length} chapters available</span>
            </div>
            {filteredQuestions.slice(0, visibleCount).map((q) => {
              const savedState = states[q.id];
              const selectedIdx = localSelections[q.id];
              const isAnswered = selectedIdx !== undefined;
              const isCorrect = selectedIdx === q.correctOptionIndex;

              return (
                <Card key={q.id}>
                  <CardHeader className="pb-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge variant="ivory" className="capitalize">
                          {q.subjectId}
                        </Badge>
                        <Badge variant="outline" className="capitalize">
                          {q.difficulty}
                        </Badge>
                        <Badge variant="subtle">{SOURCE_LABELS[q.sourceType]}</Badge>
                        {q.verificationStatus === "verified" && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            Verified
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5">
                        {isAnswered && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => handleReattempt(q.id)}
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            Retry
                          </Button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            firebaseUser &&
                            void toggleQuestionBookmark(firebaseUser.uid, q.id, savedState)
                          }
                          className={cn(
                            "inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-colors",
                            savedState?.bookmarked
                              ? "border-[#F97316] bg-[#FFF7ED] text-[#F97316]"
                              : "border-neutral-200 bg-white text-neutral-400 hover:text-[#171717]"
                          )}
                          aria-label="Bookmark question"
                        >
                          <Bookmark
                            className={cn("h-4 w-4", savedState?.bookmarked && "fill-current")}
                          />
                        </button>
                      </div>
                    </div>

                    <p className="text-[11px] text-neutral-500 pt-1">
                      {q.chapterTitle} · {q.topicTitle}
                    </p>
                    <CardTitle className="text-base leading-relaxed pt-1 whitespace-pre-line">
                      {q.questionText}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {q.options.map((opt, idx) => {
                        const isThisSelected = selectedIdx === idx;
                        const isThisCorrect = idx === q.correctOptionIndex;

                        let styleClass =
                          "border-neutral-200 bg-white hover:border-neutral-300 text-[#171717]";
                        if (isAnswered) {
                          if (isThisCorrect) {
                            styleClass =
                              "border-emerald-400 bg-emerald-50 text-emerald-900 font-semibold";
                          } else if (isThisSelected && !isThisCorrect) {
                            styleClass =
                              "border-red-300 bg-red-50 text-red-900 font-semibold";
                          } else {
                            styleClass = "border-neutral-200/70 bg-neutral-50/70 text-neutral-500";
                          }
                        }

                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={isAnswered}
                            onClick={() => void handleSelectOption(q, idx)}
                            className={cn(
                              "flex items-start gap-2.5 rounded-xl border p-3.5 text-left text-sm transition-all",
                              styleClass
                            )}
                          >
                            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-black/5 text-xs font-bold">
                              {OPTION_LETTERS[idx]}
                            </span>
                            <span className="leading-snug">{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Detailed Solution + Explanation for EVERY Incorrect Option */}
                    {isAnswered && (
                      <div className="rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-4 space-y-3 text-xs">
                        <div className="flex items-center gap-2 font-bold text-sm">
                          {isCorrect ? (
                            <span className="inline-flex items-center gap-1.5 text-emerald-700">
                              <CheckCircle2 className="h-4 w-4" />
                              Correct! Option {OPTION_LETTERS[q.correctOptionIndex]}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-red-700">
                              <XCircle className="h-4 w-4" />
                              Incorrect — Correct answer is Option{" "}
                              {OPTION_LETTERS[q.correctOptionIndex]}
                            </span>
                          )}
                        </div>

                        <div>
                          <p className="font-semibold text-[#171717]">Detailed Solution:</p>
                          <p className="mt-1 text-neutral-700 leading-relaxed">
                            {q.detailedSolution}
                          </p>
                        </div>

                        <div className="border-t border-neutral-200/80 pt-3 space-y-1.5">
                          <p className="font-semibold text-[#171717]">
                            Why the other options are incorrect:
                          </p>
                          {([0, 1, 2, 3] as const)
                            .filter((i) => i !== q.correctOptionIndex)
                            .map((i) => (
                              <p key={i} className="text-neutral-600 leading-relaxed">
                                <strong className="text-[#171717]">
                                  Option {OPTION_LETTERS[i]}:
                                </strong>{" "}
                                {q.incorrectOptionExplanations[i] ||
                                  "Does not satisfy the underlying NCERT/NEET principle."}
                              </p>
                            ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
            {visibleCount < filteredQuestions.length && (
              <div className="flex justify-center pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setVisibleCount((prev) => prev + 30)}
                >
                  Load 30 More Questions ({filteredQuestions.length - visibleCount} remaining)
                </Button>
              </div>
            )}
          </div>
        )
      ) : (
        /* TAB 2: VERIFIED PYQ TOPIC MAPPING */
        <div className="space-y-4">
          <div className="rounded-2xl border border-orange-200/80 bg-[#FFF7ED] p-4 text-xs text-neutral-700 flex items-start gap-2.5">
            <Info className="h-4 w-4 shrink-0 text-[#F97316] mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-[#171717]">Strict Non-Fabrication Policy:</strong> NEETFLARE
              never fabricates historical questions, invents examination years, or labels original
              questions as official PYQs. Where verbatim paper reproduction is not authorised, we
              provide verified concept-level topic mapping and official NTA archive references.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {filteredPyqMappings.map((entry) => (
              <Card key={entry.id}>
                <CardHeader className="pb-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge variant="ivory" className="capitalize">
                      {entry.subjectId}
                    </Badge>
                    <Badge variant="outline">{entry.questionType}</Badge>
                    <Badge variant="subtle" className="capitalize">
                      {entry.difficulty}
                    </Badge>
                  </div>
                  <CardTitle className="text-base pt-1">{entry.chapterTitle}</CardTitle>
                  <CardDescription className="text-xs">{entry.topicTitle}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2.5 text-xs text-neutral-700">
                  <div>
                    <span className="font-semibold text-[#171717]">Concept Tested: </span>
                    {entry.conceptTested}
                  </div>
                  <div>
                    <span className="font-semibold text-[#171717]">Trend Note: </span>
                    {entry.verifiedTrendNote}
                  </div>
                  <p className="pt-1 text-[11px] text-neutral-500 border-t border-neutral-100">
                    {entry.officialReferenceNote}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
