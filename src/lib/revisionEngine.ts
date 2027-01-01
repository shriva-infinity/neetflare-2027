import { addDaysToDateKey, getTodayISTKey } from "@/lib/dateIST";
import type { ExaminationProfile } from "@/config/examProfile";
import type { RevisionDifficultyFeedback, RevisionItem } from "@/types/firestore";

/**
 * Phase A default spaced revision intervals (in days from the preceding learning/revision date).
 * D0 (0), D1 (1), D3 (3), D7 (7), D15 (15), D30 (30), D45 (45).
 */
export const PHASE_A_INTERVAL_DAYS = [0, 1, 3, 7, 15, 30, 45] as const;

export const PHASE_A_INTERVAL_LABELS = [
  "D0 (Same-day recall)",
  "D1 (+1 day)",
  "D3 (+3 days)",
  "D7 (+7 days)",
  "D15 (+15 days)",
  "D30 (+30 days)",
  "D45 (+45 days)",
] as const;

export type PlanningWindowId =
  | "unconfirmed_date"
  | "gt_90"
  | "days_61_90"
  | "days_31_60"
  | "days_15_30"
  | "final_14";

export interface ActivePhaseGuidance {
  phase: "A" | "B" | "C";
  windowId: PlanningWindowId;
  daysRemaining: number | null;
  title: string;
  strategy: string;
  focusAreas: string[];
}

export interface FinalCalendarBlock {
  daysBeforeExam: string;
  dateRangeLabel: string;
  blockTitle: string;
  focus: string;
  restNote: string;
}

export function diffDaysBetweenKeys(fromKey: string, toKey: string): number {
  const [y1, m1, d1] = fromKey.split("-").map(Number);
  const [y2, m2, d2] = toKey.split("-").map(Number);
  const t1 = Date.UTC(y1, m1 - 1, d1);
  const t2 = Date.UTC(y2, m2 - 1, d2);
  return Math.round((t2 - t1) / (1000 * 60 * 60 * 24));
}

export function getActivePhaseGuidance(
  examProfile: ExaminationProfile,
  todayIST: string = getTodayISTKey()
): ActivePhaseGuidance {
  if (!examProfile.isOfficialDateConfirmed || !examProfile.targetExamDate) {
    return {
      phase: "A",
      windowId: "unconfirmed_date",
      daysRemaining: null,
      title: "Phase A — Learning & Initial Spaced Revision",
      strategy:
        "NTA has not yet confirmed the official NEET UG 2027 date. Continue steady syllabus learning with D0 → D45 spaced recall without abandoning unfinished chapters.",
      focusAreas: [
        "Same-day recall (D0) after finishing any new topic",
        "Follow D1, D3, D7, D15, D30, D45 adaptive intervals",
        "Flag difficult topics early for targeted MCQ practice",
      ],
    };
  }

  const daysRemaining = diffDaysBetweenKeys(todayIST, examProfile.targetExamDate);

  if (daysRemaining > 90) {
    return {
      phase: "A",
      windowId: "gt_90",
      daysRemaining,
      title: "Phase A (> 90 Days Remaining) — Spaced Revision & Syllabus Completion",
      strategy:
        "Continue spaced revision (D0–D45) while steadily completing remaining Physics, Chemistry, Botany, and Zoology chapters.",
      focusAreas: [
        "Complete core NCERT chapters with same-day recall",
        "Keep overdue revisions near zero",
        "Do not abandon unfinished syllabus topics",
      ],
    };
  }

  if (daysRemaining >= 61) {
    return {
      phase: "B",
      windowId: "days_61_90",
      daysRemaining,
      title: "Phase B (61–90 Days) — Weekly Cumulative Revision & Mixed Practice",
      strategy:
        "Increase weekly subject-wise cumulative revision and mixed-topic MCQ sets while continuing remaining syllabus topics.",
      focusAreas: [
        "Weekly Biology NCERT cumulative sweep",
        "Physics formula + numerical revision",
        "Chemistry reactions, mechanisms & formula drills",
      ],
    };
  }

  if (daysRemaining >= 31) {
    return {
      phase: "B",
      windowId: "days_31_60",
      daysRemaining,
      title: "Phase B (31–60 Days) — High-Yield, Weak Topics & Regular Full Mocks",
      strategy:
        "Prioritise high-yield revision, weak topics, PYQ-topic practice, and regular full-length mock tests with deep mistake analysis.",
      focusAreas: [
        "Reattempt incorrect questions from error notebook",
        "PYQ-topic mapped drills across all 4 subjects",
        "2–3 timed mock tests per week (with full analysis)",
      ],
    };
  }

  if (daysRemaining >= 15) {
    return {
      phase: "C",
      windowId: "days_15_30",
      daysRemaining,
      title: "Phase C (15–30 Days) — Rapid Cumulative Revision & Error Logs",
      strategy:
        "Focus on rapid cumulative revision blocks, error logs, and spaced timed mock tests with dedicated recovery and analysis days.",
      focusAreas: [
        "NCERT Biology rapid recall blocks",
        "Physics & Chemistry formula/reaction sheets",
        "Alternating timed mock tests + analysis (never daily overload)",
      ],
    };
  }

  return {
    phase: "C",
    windowId: "final_14",
    daysRemaining: Math.max(0, daysRemaining),
    title: "Phase C (Final 14 Days) — Calm Final Revision, Sleep & Buffer",
    strategy:
      "Execute a realistic final revision strategy prioritising high-yield NCERT points, formula sheets, error logs, adequate sleep, and rest buffer.",
    focusAreas: [
      "Final Biology NCERT & volatile facts recall",
      "Weak-topic & incorrect-question review blocks",
      "Mandatory sleep hygiene and pre-exam rest buffer",
    ],
  };
}

/**
 * Generates backwards-calculated Phase C revision blocks ONLY when the official exam date is confirmed.
 * Never schedules a full mock test every single day; always includes rest & buffer time.
 */
export function buildPhaseCFinalCalendar(
  confirmedExamDateIST: string
): FinalCalendarBlock[] {
  const mkRange = (startOffset: number, endOffset: number) =>
    `${addDaysToDateKey(confirmedExamDateIST, -startOffset)} → ${addDaysToDateKey(
      confirmedExamDateIST,
      -endOffset
    )}`;

  return [
    {
      daysBeforeExam: "D-30 to D-22",
      dateRangeLabel: mkRange(30, 22),
      blockTitle: "Weak-Topic & Incorrect-Question Reattempt Block",
      focus: "Clear flagged difficult topics + reattempt error notebook + 2 full mocks with deep analysis.",
      restNote: "Includes 1 lighter recovery half-day to prevent burnout.",
    },
    {
      daysBeforeExam: "D-21 to D-15",
      dateRangeLabel: mkRange(21, 15),
      blockTitle: "Physics Formula & Chemistry Reaction Consolidation Block",
      focus: "Physics formula/numerical drills + Organic/Inorganic/Physical Chemistry reaction sweeps + 2 mocks.",
      restNote: "Alternate test days with full analysis & 7.5+ hrs sleep.",
    },
    {
      daysBeforeExam: "D-14 to D-8",
      dateRangeLabel: mkRange(14, 8),
      blockTitle: "Final Biology NCERT & High-Yield Cumulative Block",
      focus: "Complete Botany & Zoology NCERT rapid recall + high-yield diagrams/tables + 1–2 final mocks.",
      restNote: "No daily mock tests; keep 2 hours/day as catch-up buffer.",
    },
    {
      daysBeforeExam: "D-7 to D-2",
      dateRangeLabel: mkRange(7, 2),
      blockTitle: "Rapid Cumulative Formula, NCERT & Error-Log Sweep",
      focus: "Light-weight rapid review of volatile facts, formulas, and top mistakes only.",
      restNote: "Stop heavy full mocks at least 3 days before exam.",
    },
    {
      daysBeforeExam: "D-1 (Exam Eve)",
      dateRangeLabel: addDaysToDateKey(confirmedExamDateIST, -1),
      blockTitle: "Rest, Logistics & Early Sleep Buffer",
      focus: "Admit card & centre check, brief calm glance at 1-page formula sheet, early sleep.",
      restNote: "Zero new topics. Prioritise calm mind and full sleep.",
    },
  ];
}

export interface AdaptiveNextScheduleResult {
  nextIntervalStepIndex: number;
  nextReviewDateIST: string;
  isWeakTopic: boolean;
  canQualifyForMastery: boolean;
  feedbackSummary: string;
}

/**
 * Pure adaptive scheduling algorithm evaluated after a student completes a revision.
 * - Difficult: earlier review (+1 day), marks topic weak, recommends targeted questions.
 * - Average: continues standard interval progression.
 * - Easy: advances to next interval without prematurely marking Mastered (requires >= 4 recalls + non-weak).
 */
export function computeNextRevisionSchedule(
  item: RevisionItem,
  feedback: RevisionDifficultyFeedback,
  todayIST: string = getTodayISTKey()
): AdaptiveNextScheduleResult {
  const nextCompletedCount = item.completedCount + 1;

  if (feedback === "difficult") {
    const steppedBackIndex = Math.max(1, item.intervalStepIndex - 1);
    const nextReviewDateIST = addDaysToDateKey(todayIST, 1);
    return {
      nextIntervalStepIndex: steppedBackIndex,
      nextReviewDateIST,
      isWeakTopic: true,
      canQualifyForMastery: false,
      feedbackSummary:
        "Marked as weak topic. Pulled next review closer (+1 day) and recommended targeted MCQs.",
    };
  }

  if (feedback === "average") {
    const nextStep = Math.min(
      PHASE_A_INTERVAL_DAYS.length - 1,
      Math.max(1, item.intervalStepIndex + 1)
    );
    const deltaDays = PHASE_A_INTERVAL_DAYS[nextStep];
    return {
      nextIntervalStepIndex: nextStep,
      nextReviewDateIST: addDaysToDateKey(todayIST, deltaDays),
      isWeakTopic: item.isWeakTopic && nextCompletedCount < 2,
      canQualifyForMastery: false,
      feedbackSummary: `Scheduled next standard review in +${deltaDays} day(s) (${PHASE_A_INTERVAL_LABELS[nextStep]}).`,
    };
  }

  // feedback === "easy"
  const nextStep = Math.min(
    PHASE_A_INTERVAL_DAYS.length - 1,
    Math.max(1, item.intervalStepIndex + 1)
  );
  const deltaDays = PHASE_A_INTERVAL_DAYS[nextStep];
  // Never immediately mark mastered on 1 easy review; require sustained recall evidence (>= 4 recalls)
  const canQualifyForMastery = nextCompletedCount >= 4 && nextStep >= 4;

  return {
    nextIntervalStepIndex: nextStep,
    nextReviewDateIST: addDaysToDateKey(todayIST, deltaDays),
    isWeakTopic: false,
    canQualifyForMastery,
    feedbackSummary: canQualifyForMastery
      ? `Strong sustained recall (${nextCompletedCount} reviews). Scheduled maintenance review in +${deltaDays} days.`
      : `Moved to next interval (+${deltaDays} days). Complete more recall & MCQ evidence before Mastery.`,
  };
}

/**
 * Calculates consecutive IST days with at least one completed revision up to today or yesterday.
 */
export function computeRevisionStreakIST(
  items: RevisionItem[],
  todayIST: string = getTodayISTKey()
): number {
  const reviewedDates = new Set<string>();
  for (const item of items) {
    if (item.lastReviewedDateIST) {
      reviewedDates.add(item.lastReviewedDateIST);
    }
  }
  if (reviewedDates.size === 0) return 0;

  let cursor = reviewedDates.has(todayIST)
    ? todayIST
    : addDaysToDateKey(todayIST, -1);

  if (!reviewedDates.has(cursor)) return 0;

  let streak = 0;
  while (reviewedDates.has(cursor)) {
    streak++;
    cursor = addDaysToDateKey(cursor, -1);
  }
  return streak;
}
