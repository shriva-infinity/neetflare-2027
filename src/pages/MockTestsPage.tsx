import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  BookmarkPlus,
  CheckCircle2,
  Clock,
  Crown,
  Lock,
  FileCheck2,
  Flag,
  Play,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { DEFAULT_NEET_2027_PROFILE, type NeetSubjectId } from "@/config/examProfile";
import { BUSINESS_CONFIG, FREE_DEMO_CHAPTER_IDS, FREE_DEMO_LIMITS } from "@/config/businessConfig";
import type { NeetQuestion, QuestionDifficulty } from "@/data/questionBankData";
import { subscribeToGlobalQuestionBank } from "@/services/questionBankService";
import {
  evaluateMockTest,
  saveTestAttempt,
  saveWrongAnswersToErrorNotebook,
  subscribeToTestAttempts,
  type MockTestMode,
  type StoredTestAttempt,
} from "@/services/mockTestService";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn, formatISTDate } from "@/lib/utils";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTimer(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function MockTestsPage() {
  const { firebaseUser, effectiveSubscriptionStatus, isAdmin } = useAuth();
  const hasFullAccess = isAdmin || effectiveSubscriptionStatus === "active";
  const [bank, setBank] = useState<NeetQuestion[]>([]);
  const [history, setHistory] = useState<StoredTestAttempt[]>([]);

  // Test builder state
  const [mode, setMode] = useState<MockTestMode>("full_length");
  const [selectedSubject, setSelectedSubject] = useState<NeetSubjectId>("physics");
  const [selectedChapterId, setSelectedChapterId] = useState<string>("");
  const [customSubject, setCustomSubject] = useState<NeetSubjectId | "all">("all");
  const [customChapterIds, setCustomChapterIds] = useState<string[]>([]);
  const [customQuestionsPerChapter, setCustomQuestionsPerChapter] = useState<number>(10);
  const [customDifficulty, setCustomDifficulty] = useState<QuestionDifficulty | "all">("all");
  const [customMinutes, setCustomMinutes] = useState<number>(30);

  // Active exam session state
  const [sessionQuestions, setSessionQuestions] = useState<NeetQuestion[] | null>(null);
  const [sessionTitle, setSessionTitle] = useState("");
  const [sessionMode, setSessionMode] = useState<MockTestMode>("full_length");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [markedForReview, setMarkedForReview] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [initialDurationSeconds, setInitialDurationSeconds] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  // Result view state
  const [activeResult, setActiveResult] = useState<{
    attempt: Omit<StoredTestAttempt, "id">;
    questions: NeetQuestion[];
  } | null>(null);
  const [errorNotebookSaved, setErrorNotebookSaved] = useState<number | null>(null);

  const answersRef = useRef(answers);
  answersRef.current = answers;

  useEffect(() => {
    const u1 = subscribeToGlobalQuestionBank(setBank);
    const u2 = firebaseUser ? subscribeToTestAttempts(firebaseUser.uid, setHistory) : () => {};
    return () => {
      u1();
      u2();
    };
  }, [firebaseUser]);

  const accessibleBank = useMemo(() => {
    if (hasFullAccess) return bank;
    return bank.filter((q) => FREE_DEMO_CHAPTER_IDS.has(q.chapterId));
  }, [bank, hasFullAccess]);

  const availableChapters = useMemo(() => {
    const map = new Map<string, { title: string; subjectId: NeetSubjectId; count: number }>();
    for (const q of accessibleBank) {
      const prev = map.get(q.chapterId);
      map.set(q.chapterId, {
        title: q.chapterTitle,
        subjectId: q.subjectId,
        count: (prev?.count ?? 0) + 1,
      });
    }
    return Array.from(map.entries());
  }, [accessibleBank]);

  const customSubjectChapters = useMemo(() => {
    return availableChapters.filter(
      ([, meta]) => customSubject === "all" || meta.subjectId === customSubject
    );
  }, [availableChapters, customSubject]);

  const buildCustomPool = useCallback(() => {
    const selectedSet = new Set(customChapterIds);
    const byChapter = new Map<string, NeetQuestion[]>();
    for (const q of bank) {
      if (customSubject !== "all" && q.subjectId !== customSubject) continue;
      if (selectedSet.size > 0 && !selectedSet.has(q.chapterId)) continue;
      if (customDifficulty !== "all" && q.difficulty !== customDifficulty) continue;
      const arr = byChapter.get(q.chapterId) || [];
      arr.push(q);
      byChapter.set(q.chapterId, arr);
    }
    const result: NeetQuestion[] = [];
    for (const [, qs] of byChapter) {
      const limit = customQuestionsPerChapter === 0 ? qs.length : customQuestionsPerChapter;
      result.push(...qs.slice(0, limit));
    }
    return result;
  }, [bank, customSubject, customChapterIds, customDifficulty, customQuestionsPerChapter]);

  const customPreviewCount = useMemo(() => buildCustomPool().length, [buildCustomPool]);

  const handleSubmitTest = useCallback(
    async (forcedByTimer = false) => {
      if (!sessionQuestions || submitting) return;
      setSubmitting(true);
      try {
        const timeSpentSeconds = forcedByTimer
          ? initialDurationSeconds
          : Math.max(1, initialDurationSeconds - secondsLeft);

        const evaluated = evaluateMockTest({
          title: sessionTitle,
          mode: sessionMode,
          questions: sessionQuestions,
          answers: answersRef.current,
          timeSpentSeconds,
        });

        if (firebaseUser) {
          await saveTestAttempt(firebaseUser.uid, evaluated);
        }

        setActiveResult({ attempt: evaluated, questions: sessionQuestions });
        setSessionQuestions(null);
        setErrorNotebookSaved(null);
      } finally {
        setSubmitting(false);
      }
    },
    [
      firebaseUser,
      initialDurationSeconds,
      secondsLeft,
      sessionMode,
      sessionQuestions,
      sessionTitle,
      submitting,
    ]
  );

  // Countdown timer with automatic submission on 0
  useEffect(() => {
    if (!sessionQuestions) return;
    if (secondsLeft <= 0) {
      void handleSubmitTest(true);
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [sessionQuestions, secondsLeft, handleSubmitTest]);

  function startTest() {
    let pool: NeetQuestion[] = [];
    let title = "NEET 2027 Full-Length Mock Test";
    let minutes = 20;

    if (!hasFullAccess && (mode === "subject_wise" || mode === "custom")) {
      return;
    }

    if (mode === "full_length") {
      const subjectOrder: NeetSubjectId[] = ["physics", "chemistry", "botany", "zoology"];
      if (!hasFullAccess) {
        pool = shuffleArray(accessibleBank).slice(0, FREE_DEMO_LIMITS.demoFullMockQuestions);
        title = `NEET 2027 Demo Mini-Mock (${pool.length} Qs · 10% Preview)`;
        minutes = Math.max(10, pool.length);
      } else {
        pool = subjectOrder.flatMap((subj) =>
          shuffleArray(bank.filter((q) => q.subjectId === subj)).slice(0, 45)
        );
        title = `NEET 2027 NTA Full-Length Mock (${pool.length} Qs · 720 Marks)`;
        minutes = pool.length >= 180 ? 180 : Math.max(15, pool.length);
      }
    } else if (mode === "subject_wise") {
      pool = shuffleArray(bank.filter((q) => q.subjectId === selectedSubject)).slice(0, 45);
      title = `${selectedSubject.toUpperCase()} NTA Subject Test (${pool.length} Qs)`;
      minutes = Math.max(15, pool.length);
    } else if (mode === "chapter_wise") {
      const targetChapter = selectedChapterId || availableChapters[0]?.[0] || "";
      const chPool = shuffleArray(accessibleBank.filter((q) => q.chapterId === targetChapter));
      pool = hasFullAccess ? chPool : chPool.slice(0, FREE_DEMO_LIMITS.demoChapterMockQuestions);
      const chTitle =
        availableChapters.find(([id]) => id === targetChapter)?.[1].title || "Chapter";
      title = `Chapter Test${!hasFullAccess ? " (Demo)" : ""}: ${chTitle} (${pool.length} Qs)`;
      minutes = Math.max(8, Math.round(pool.length * 1.5));
    } else {
      pool = shuffleArray(buildCustomPool());
      const subjLabel = customSubject === "all" ? "All Subjects" : customSubject.toUpperCase();
      const chLabel = customChapterIds.length > 0 ? `${customChapterIds.length} ch` : "All ch";
      title = `Custom Test · ${subjLabel} (${chLabel}, ${pool.length} Qs)`;
      minutes = Math.max(5, customMinutes);
    }

    if (pool.length === 0) return;

    setActiveResult(null);
    setSessionQuestions(pool);
    setSessionTitle(title);
    setSessionMode(mode);
    setCurrentIndex(0);
    setAnswers({});
    setMarkedForReview({});
    setSecondsLeft(minutes * 60);
    setInitialDurationSeconds(minutes * 60);
  }

  async function handleExportErrorNotebook() {
    if (!firebaseUser || !activeResult) return;
    const count = await saveWrongAnswersToErrorNotebook(
      firebaseUser.uid,
      activeResult.attempt.wrongQuestionIds,
      activeResult.attempt.answers
    );
    setErrorNotebookSaved(count);
  }

  // ===================== VIEW 1: LIVE TIMED EXAM RUNNER =====================
  if (sessionQuestions) {
    const q = sessionQuestions[currentIndex];
    const selectedOption = answers[q.id];
    const isMarked = !!markedForReview[q.id];
    const answeredCount = Object.keys(answers).length;

    return (
      <div className="space-y-5">
        {/* Sticky Exam Top Bar */}
        <div className="sticky top-16 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-[#171717] px-5 py-3.5 text-white shadow-card">
          <div>
            <p className="text-xs text-neutral-400">{sessionTitle}</p>
            <p className="text-sm font-bold">
              Question {currentIndex + 1} of {sessionQuestions.length} · Answered {answeredCount}/
              {sessionQuestions.length}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-sm font-bold",
                secondsLeft <= 60 ? "bg-red-600 text-white" : "bg-white/10 text-[#FBBF24]"
              )}
            >
              <Clock className="h-4 w-4" />
              <span>{formatTimer(secondsLeft)}</span>
            </div>
            <Button
              type="button"
              variant="flame"
              size="sm"
              disabled={submitting}
              onClick={() => void handleSubmitTest(false)}
            >
              Submit Test
            </Button>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {/* Active Question Panel */}
          <Card className="lg:col-span-2">
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="ivory" className="capitalize">
                  {q.subjectId}
                </Badge>
                <Badge variant="outline" className="capitalize">
                  {q.difficulty}
                </Badge>
                <Badge variant="subtle">+4 / -1 / 0</Badge>
              </div>
              <p className="text-xs text-neutral-500 pt-1">{q.chapterTitle}</p>
              <CardTitle className="text-base leading-relaxed pt-1 whitespace-pre-line">{q.questionText}</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-2.5">
                {q.options.map((opt, idx) => {
                  const chosen = selectedOption === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                      className={cn(
                        "flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition-all",
                        chosen
                          ? "border-[#F97316] bg-[#FFF7ED] font-semibold text-[#171717] ring-1 ring-[#F97316]"
                          : "border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-800"
                      )}
                    >
                      <span
                        className={cn(
                          "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold",
                          chosen ? "bg-[#F97316] text-white" : "bg-neutral-100 text-neutral-700"
                        )}
                      >
                        {OPTION_LETTERS[idx]}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-100 pt-4">
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setMarkedForReview((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                    }
                  >
                    <Flag className={cn("h-3.5 w-3.5", isMarked && "text-[#F97316] fill-current")} />
                    {isMarked ? "Unmark Review" : "Mark for Review"}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      setAnswers((prev) => {
                        const next = { ...prev };
                        delete next[q.id];
                        return next;
                      })
                    }
                  >
                    Clear Response
                  </Button>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={currentIndex === 0}
                    onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  >
                    Previous
                  </Button>
                  <Button
                    type="button"
                    variant="default"
                    size="sm"
                    disabled={currentIndex === sessionQuestions.length - 1}
                    onClick={() =>
                      setCurrentIndex((i) => Math.min(sessionQuestions.length - 1, i + 1))
                    }
                  >
                    Save & Next
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Question Palette */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Question Palette</CardTitle>
              <CardDescription className="text-xs">
                Tap any number to jump directly.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-5 gap-2">
                {sessionQuestions.map((item, idx) => {
                  const isAns = answers[item.id] !== undefined;
                  const isRev = !!markedForReview[item.id];
                  const isCurr = idx === currentIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={cn(
                        "h-10 rounded-xl text-xs font-bold border transition-all",
                        isCurr && "ring-2 ring-[#171717] ring-offset-1",
                        isRev
                          ? "bg-amber-100 border-amber-400 text-amber-900"
                          : isAns
                            ? "bg-emerald-100 border-emerald-400 text-emerald-900"
                            : "bg-neutral-50 border-neutral-200 text-neutral-600"
                      )}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-1.5 border-t border-neutral-100 pt-3 text-[11px] text-neutral-600">
                <p className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-emerald-200 border border-emerald-400" />
                  Answered ({answeredCount})
                </p>
                <p className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-amber-200 border border-amber-400" />
                  Marked for Review ({Object.values(markedForReview).filter(Boolean).length})
                </p>
                <p className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-neutral-100 border border-neutral-300" />
                  Unanswered ({sessionQuestions.length - answeredCount})
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // ===================== VIEW 2: DETAILED RESULT ANALYSIS =====================
  if (activeResult) {
    const { attempt, questions } = activeResult;
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Badge variant="flame">Result Analysis Saved</Badge>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-[#171717]">
              {attempt.title}
            </h1>
            <p className="text-xs text-neutral-500">
              Time spent: {formatTimer(attempt.timeSpentSeconds)} · Marking: +
              {attempt.markingSchemeUsed.correct} / {attempt.markingSchemeUsed.incorrect} /{" "}
              {attempt.markingSchemeUsed.unattempted}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {attempt.wrongQuestionIds.length > 0 && (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => void handleExportErrorNotebook()}
              >
                <BookmarkPlus className="h-4 w-4 text-[#F97316]" />
                {errorNotebookSaved !== null
                  ? `Saved ${errorNotebookSaved} to Error Notebook`
                  : `Add ${attempt.wrongQuestionIds.length} Wrong to Error Notebook`}
              </Button>
            )}
            <Button
              type="button"
              variant="default"
              size="sm"
              onClick={() => setActiveResult(null)}
            >
              <RotateCcw className="h-4 w-4" />
              Back to Mock Tests
            </Button>
          </div>
        </div>

        {/* Summary KPIs */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="text-xs">Total Score</CardDescription>
              <CardTitle className="text-2xl text-[#F97316]">
                {attempt.score}/{attempt.maxScore}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="text-xs">Accuracy</CardDescription>
              <CardTitle className="text-2xl">{attempt.accuracyPercent}%</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="text-xs">Correct</CardDescription>
              <CardTitle className="text-2xl text-emerald-700">{attempt.correctCount}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="text-xs">Incorrect</CardDescription>
              <CardTitle className="text-2xl text-red-600">{attempt.incorrectCount}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="text-xs">Unattempted</CardDescription>
              <CardTitle className="text-2xl text-neutral-500">
                {attempt.unattemptedCount}
              </CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Subject-Wise & Weak Topics */}
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Subject-Wise Score</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5 text-xs">
              {attempt.subjectBreakdown.map((s) => (
                <div
                  key={s.subjectId}
                  className="flex items-center justify-between rounded-xl bg-[#FAFAFA] border border-neutral-200/70 px-3.5 py-2.5"
                >
                  <span className="font-bold capitalize text-[#171717]">{s.subjectId}</span>
                  <span>
                    <strong>
                      {s.score}/{s.maxScore}
                    </strong>{" "}
                    · {s.accuracyPercent}% acc ({s.correct}✓ / {s.incorrect}✗)
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Weak Topics Identified</CardTitle>
            </CardHeader>
            <CardContent>
              {attempt.weakTopicTitles.length === 0 ? (
                <p className="text-xs text-emerald-700 font-medium">
                  Zero incorrect answers in this attempt.
                </p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {attempt.weakTopicTitles.map((wt) => (
                    <Badge key={wt} variant="ivory">
                      {wt}
                    </Badge>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Question-by-Question Detailed Explanations */}
        <div className="space-y-4">
          <h2 className="font-display text-lg font-bold text-[#171717]">
            Detailed Solutions & Incorrect-Option Explanations
          </h2>
          {questions.map((q, idx) => {
            const chosen = attempt.answers[q.id];
            const isCorrect = chosen === q.correctOptionIndex;
            const isUnattempted = chosen === undefined;

            return (
              <Card key={q.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-neutral-500">
                      Q{idx + 1} · {q.chapterTitle}
                    </span>
                    {isUnattempted ? (
                      <Badge variant="subtle">Unattempted (0)</Badge>
                    ) : isCorrect ? (
                      <Badge variant="outline" className="border-emerald-300 bg-emerald-50 text-emerald-700">
                        <CheckCircle2 className="h-3 w-3" />
                        Correct (+{attempt.markingSchemeUsed.correct})
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="border-red-300 bg-red-50 text-red-700">
                        <XCircle className="h-3 w-3" />
                        Incorrect ({attempt.markingSchemeUsed.incorrect})
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-sm leading-relaxed pt-1">{q.questionText}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2.5 text-xs">
                  <p>
                    <strong className="text-emerald-700">
                      Correct Answer ({OPTION_LETTERS[q.correctOptionIndex]}):
                    </strong>{" "}
                    {q.options[q.correctOptionIndex]}
                  </p>
                  {!isUnattempted && !isCorrect && (
                    <p className="text-red-700">
                      <strong>Your Answer ({OPTION_LETTERS[chosen]}):</strong> {q.options[chosen]}
                    </p>
                  )}
                  <p className="text-neutral-700 leading-relaxed">
                    <strong>Solution:</strong> {q.detailedSolution}
                  </p>
                  <div className="rounded-xl bg-[#FAFAFA] p-3 border border-neutral-200/70 space-y-1">
                    <p className="font-semibold text-[#171717]">Incorrect Options Explained:</p>
                    {([0, 1, 2, 3] as const)
                      .filter((i) => i !== q.correctOptionIndex)
                      .map((i) => (
                        <p key={i} className="text-neutral-600">
                          <strong>{OPTION_LETTERS[i]}:</strong> {q.incorrectOptionExplanations[i]}
                        </p>
                      ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  // ===================== VIEW 3: TEST LAUNCHER & ATTEMPT HISTORY =====================
  return (
    <div className="space-y-6">
      <div>
        <Badge variant="ivory">
          Active Pattern: +{DEFAULT_NEET_2027_PROFILE.markingScheme.correct} /{" "}
          {DEFAULT_NEET_2027_PROFILE.markingScheme.incorrect} /{" "}
          {DEFAULT_NEET_2027_PROFILE.markingScheme.unattempted} (Editable)
        </Badge>
        <h1 className="mt-2 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
          NEET 2027 Mock Test Simulator
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Timed exam environment with question palette, mark-for-review, auto-submit, and error
          notebook creation.
        </p>
      </div>

      {/* Mode Selector & Launcher */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-base">Configure & Start Mock Test</CardTitle>
          <CardDescription>
            Choose Full-Length, Subject-Wise, Chapter-Wise, or Custom timed practice.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {(
              [
                { id: "full_length", label: "Full-Length Mock" },
                { id: "subject_wise", label: "Subject-Wise" },
                { id: "chapter_wise", label: "Chapter-Wise" },
                { id: "custom", label: "Custom Timed" },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={cn(
                  "rounded-xl border px-3.5 py-3 text-xs font-semibold transition-all",
                  mode === m.id
                    ? "border-[#F97316] bg-[#FFF7ED] text-[#171717] ring-1 ring-[#F97316]"
                    : "border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50"
                )}
              >
                {m.label}
              </button>
            ))}
          </div>

          {mode === "full_length" && (
            <div className="rounded-xl border border-[#F97316]/30 bg-[#FFF7ED] px-4 py-3 text-xs text-neutral-700">
              {hasFullAccess ? (
                <>
                  <p className="font-semibold text-[#171717]">
                    NTA Latest NEET UG Pattern: 180 Compulsory MCQs · 720 Marks · 180 Minutes
                  </p>
                  <p className="mt-1 text-neutral-600">
                    Draws 45 Physics + 45 Chemistry + 45 Botany + 45 Zoology randomly shuffled from
                    all {availableChapters.length} chapters ({bank.length} verified MCQs including
                    Statement I/II, Assertion-Reason &amp; Match List-I/II).
                  </p>
                </>
              ) : (
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-[#171717]">
                      Free Demo Mini-Mock: {FREE_DEMO_LIMITS.demoFullMockQuestions} MCQs (10%
                      Preview) · 18 Minutes
                    </p>
                    <p className="mt-0.5 text-neutral-600">
                      Upgrade to {BUSINESS_CONFIG.subscription.formattedPrice} (6 months) to unlock
                      the full 180-question, 720-mark NTA Full-Length Mock Test across all 82
                      chapters.
                    </p>
                  </div>
                  <Link
                    to="/app/upgrade"
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#171717] px-3.5 py-2 text-xs font-bold text-white hover:bg-neutral-800"
                  >
                    <Crown className="h-3.5 w-3.5 text-[#FBBF24]" />
                    Unlock 180-Q Mock
                  </Link>
                </div>
              )}
            </div>
          )}

          {!hasFullAccess && (mode === "subject_wise" || mode === "custom") && (
            <div className="rounded-2xl border border-orange-200 bg-[#FFF7ED] p-5 text-center space-y-3">
              <Lock className="mx-auto h-6 w-6 text-[#F97316]" />
              <div>
                <p className="font-display text-sm font-bold text-[#171717]">
                  {mode === "subject_wise"
                    ? "45-Question Subject-Wise NTA Tests are a Premium Feature"
                    : "Custom Multi-Chapter Mock Builder is a Premium Feature"}
                </p>
                <p className="mt-1 text-xs text-neutral-600 max-w-md mx-auto">
                  Free Demo includes the 18-Q Mini-Mock and 8 Demo Chapter Tests (~10%). Upgrade for{" "}
                  <strong>{BUSINESS_CONFIG.subscription.formattedPrice} (6 months)</strong> to
                  unlock unlimited Subject-Wise, Full-Length (180 Qs), and Custom Chapter Mocks.
                </p>
              </div>
              <Link
                to="/app/upgrade"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#171717] px-4 py-2.5 text-xs font-bold text-white hover:bg-neutral-800"
              >
                <Crown className="h-3.5 w-3.5 text-[#FBBF24]" />
                Upgrade to Premium ({BUSINESS_CONFIG.subscription.formattedPrice})
              </Link>
            </div>
          )}

          {hasFullAccess && mode === "subject_wise" && (
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value as NeetSubjectId)}
              className="h-11 w-full sm:w-64 rounded-xl border border-neutral-200 bg-white px-3 text-sm"
            >
              {DEFAULT_NEET_2027_PROFILE.subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          )}

          {mode === "chapter_wise" && (
            <select
              value={selectedChapterId || availableChapters[0]?.[0] || ""}
              onChange={(e) => setSelectedChapterId(e.target.value)}
              className="h-11 w-full sm:w-96 rounded-xl border border-neutral-200 bg-white px-3 text-sm"
            >
              {availableChapters.map(([id, meta]) => (
                <option key={id} value={id}>
                  {meta.title} ({meta.subjectId} · {meta.count} Qs)
                </option>
              ))}
            </select>
          )}

          {hasFullAccess && mode === "custom" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={customSubject}
                  onChange={(e) => {
                    setCustomSubject(e.target.value as NeetSubjectId | "all");
                    setCustomChapterIds([]);
                  }}
                  className="h-11 rounded-xl border border-neutral-200 bg-white px-3 text-sm"
                >
                  <option value="all">All 4 Subjects ({availableChapters.length} Chapters)</option>
                  {DEFAULT_NEET_2027_PROFILE.subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>

                <select
                  value={customQuestionsPerChapter}
                  onChange={(e) => setCustomQuestionsPerChapter(Number(e.target.value))}
                  className="h-11 rounded-xl border border-neutral-200 bg-white px-3 text-sm"
                >
                  <option value={3}>3 Qs / Chapter</option>
                  <option value={5}>5 Qs / Chapter</option>
                  <option value={10}>10 Qs / Chapter (NTA Standard)</option>
                  <option value={15}>Up to 15 Qs / Chapter</option>
                  <option value={0}>All Available / Chapter</option>
                </select>

                <select
                  value={customDifficulty}
                  onChange={(e) =>
                    setCustomDifficulty(e.target.value as QuestionDifficulty | "all")
                  }
                  className="h-11 rounded-xl border border-neutral-200 bg-white px-3 text-sm"
                >
                  <option value="all">All Difficulties</option>
                  <option value="easy">Easy</option>
                  <option value="moderate">Moderate</option>
                  <option value="tough">Tough</option>
                </select>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-neutral-600">Minutes:</span>
                  <input
                    type="number"
                    min={5}
                    max={180}
                    value={customMinutes}
                    onChange={(e) => setCustomMinutes(Number(e.target.value))}
                    className="h-11 w-24 rounded-xl border border-neutral-200 bg-white px-3 text-sm"
                  />
                </div>
              </div>

              {/* Multi-chapter selector */}
              <div className="rounded-xl border border-neutral-200 bg-[#FAFAFA] p-3 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#171717]">
                    Select Chapters ({customChapterIds.length === 0 ? `All ${customSubjectChapters.length}` : `${customChapterIds.length} selected`}) ·{" "}
                    <span className="text-[#F97316]">{customPreviewCount} matching Qs</span>
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setCustomChapterIds(customSubjectChapters.map(([id]) => id))}
                      className="text-[11px] font-semibold text-[#F97316] hover:underline"
                    >
                      Select All
                    </button>
                    <button
                      type="button"
                      onClick={() => setCustomChapterIds([])}
                      className="text-[11px] font-semibold text-neutral-500 hover:underline"
                    >
                      Reset (All)
                    </button>
                  </div>
                </div>
                <div className="max-h-44 overflow-y-auto flex flex-wrap gap-1.5 pr-1">
                  {customSubjectChapters.map(([id, meta]) => {
                    const active = customChapterIds.includes(id);
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() =>
                          setCustomChapterIds((prev) =>
                            prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
                          )
                        }
                        className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                          active
                            ? "border-[#171717] bg-[#171717] text-white"
                            : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400"
                        }`}
                      >
                        {meta.title} ({meta.count})
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100">
            <p className="text-xs text-neutral-500 flex items-center gap-1.5">
              <AlertCircle className="h-4 w-4 text-[#F97316]" />
              Timer auto-submits when time reaches 00:00.
            </p>
            <Button type="button" variant="flame" onClick={startTest} disabled={bank.length === 0 || (!hasFullAccess && (mode === "subject_wise" || mode === "custom"))}>
              <Play className="h-4 w-4" />
              Start Timed Test
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Past Test Attempts */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <FileCheck2 className="h-4 w-4 text-[#F97316]" />
            Your Mock Test History ({history.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {history.length === 0 ? (
            <p className="rounded-xl border border-dashed border-neutral-200 bg-[#FAFAFA] py-8 text-center text-xs text-neutral-500">
              No tests submitted yet. Start your first timed mock test above to generate real
              accuracy and score analytics.
            </p>
          ) : (
            <div className="space-y-2.5">
              {history.map((att) => (
                <div
                  key={att.id}
                  className="flex flex-col gap-2 rounded-2xl border border-neutral-200/80 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-sm font-bold text-[#171717]">{att.title}</p>
                    <p className="text-xs text-neutral-500">
                      {formatISTDate(att.submittedAt)} · {att.correctCount}✓ {att.incorrectCount}✗{" "}
                      {att.unattemptedCount} skipped · Time: {formatTimer(att.timeSpentSeconds)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="flame">
                      {att.score}/{att.maxScore}
                    </Badge>
                    <Badge variant="outline">{att.accuracyPercent}% acc</Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
