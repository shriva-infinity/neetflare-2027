import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  setDoc,
  type Unsubscribe,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  DEFAULT_NEET_2027_PROFILE,
  type ExaminationProfile,
  type NeetSubjectId,
} from "@/config/examProfile";
import type { NeetQuestion } from "@/data/questionBankData";

export type MockTestMode = "full_length" | "subject_wise" | "chapter_wise" | "custom";

export interface SubjectScoreBreakdown {
  subjectId: NeetSubjectId;
  correct: number;
  incorrect: number;
  unattempted: number;
  score: number;
  maxScore: number;
  accuracyPercent: number;
}

export interface ChapterAccuracyBreakdown {
  chapterId: string;
  chapterTitle: string;
  subjectId: NeetSubjectId;
  attempted: number;
  correct: number;
  accuracyPercent: number;
}

export interface StoredTestAttempt {
  id: string;
  title: string;
  mode: MockTestMode;
  questionIds: string[];
  answers: Record<string, number>; // questionId -> selected option index (0-3)
  score: number;
  maxScore: number;
  correctCount: number;
  incorrectCount: number;
  unattemptedCount: number;
  accuracyPercent: number;
  timeSpentSeconds: number;
  subjectBreakdown: SubjectScoreBreakdown[];
  chapterBreakdown: ChapterAccuracyBreakdown[];
  weakTopicTitles: string[];
  wrongQuestionIds: string[];
  markingSchemeUsed: ExaminationProfile["markingScheme"];
  submittedAt: string;
}

/**
 * Pure scoring engine strictly anchored to the active NEET 2027 examination profile.
 */
export function evaluateMockTest(params: {
  title: string;
  mode: MockTestMode;
  questions: NeetQuestion[];
  answers: Record<string, number>;
  timeSpentSeconds: number;
  examProfile?: ExaminationProfile;
}): Omit<StoredTestAttempt, "id"> {
  const profile = params.examProfile ?? DEFAULT_NEET_2027_PROFILE;
  const { correct: ptsCorrect, incorrect: ptsIncorrect, unattempted: ptsUnattempted } =
    profile.markingScheme;

  let correctCount = 0;
  let incorrectCount = 0;
  let unattemptedCount = 0;
  const wrongQuestionIds: string[] = [];
  const weakTopicSet = new Set<string>();

  const subjectMap: Record<
    NeetSubjectId,
    { correct: number; incorrect: number; unattempted: number; total: number }
  > = {
    physics: { correct: 0, incorrect: 0, unattempted: 0, total: 0 },
    chemistry: { correct: 0, incorrect: 0, unattempted: 0, total: 0 },
    botany: { correct: 0, incorrect: 0, unattempted: 0, total: 0 },
    zoology: { correct: 0, incorrect: 0, unattempted: 0, total: 0 },
  };

  const chapterMap = new Map<
    string,
    { chapterId: string; chapterTitle: string; subjectId: NeetSubjectId; attempted: number; correct: number }
  >();

  for (const q of params.questions) {
    subjectMap[q.subjectId].total += 1;
    const ch = chapterMap.get(q.chapterId) ?? {
      chapterId: q.chapterId,
      chapterTitle: q.chapterTitle,
      subjectId: q.subjectId,
      attempted: 0,
      correct: 0,
    };

    const chosen = params.answers[q.id];
    if (chosen === undefined) {
      unattemptedCount += 1;
      subjectMap[q.subjectId].unattempted += 1;
    } else if (chosen === q.correctOptionIndex) {
      correctCount += 1;
      subjectMap[q.subjectId].correct += 1;
      ch.attempted += 1;
      ch.correct += 1;
    } else {
      incorrectCount += 1;
      subjectMap[q.subjectId].incorrect += 1;
      ch.attempted += 1;
      wrongQuestionIds.push(q.id);
      weakTopicSet.add(q.topicTitle);
    }
    chapterMap.set(q.chapterId, ch);
  }

  const score =
    correctCount * ptsCorrect +
    incorrectCount * ptsIncorrect +
    unattemptedCount * ptsUnattempted;
  const maxScore = params.questions.length * ptsCorrect;
  const totalAttempted = correctCount + incorrectCount;
  const accuracyPercent =
    totalAttempted > 0 ? Math.round((correctCount / totalAttempted) * 100) : 0;

  const subjectBreakdown: SubjectScoreBreakdown[] = (
    ["physics", "chemistry", "botany", "zoology"] as NeetSubjectId[]
  )
    .filter((sid) => subjectMap[sid].total > 0)
    .map((sid) => {
      const s = subjectMap[sid];
      const att = s.correct + s.incorrect;
      return {
        subjectId: sid,
        correct: s.correct,
        incorrect: s.incorrect,
        unattempted: s.unattempted,
        score:
          s.correct * ptsCorrect +
          s.incorrect * ptsIncorrect +
          s.unattempted * ptsUnattempted,
        maxScore: s.total * ptsCorrect,
        accuracyPercent: att > 0 ? Math.round((s.correct / att) * 100) : 0,
      };
    });

  const chapterBreakdown: ChapterAccuracyBreakdown[] = Array.from(
    chapterMap.values()
  ).map((c) => ({
    ...c,
    accuracyPercent: c.attempted > 0 ? Math.round((c.correct / c.attempted) * 100) : 0,
  }));

  return {
    title: params.title,
    mode: params.mode,
    questionIds: params.questions.map((q) => q.id),
    answers: params.answers,
    score,
    maxScore,
    correctCount,
    incorrectCount,
    unattemptedCount,
    accuracyPercent,
    timeSpentSeconds: params.timeSpentSeconds,
    subjectBreakdown,
    chapterBreakdown,
    weakTopicTitles: Array.from(weakTopicSet),
    wrongQuestionIds,
    markingSchemeUsed: { ...profile.markingScheme },
    submittedAt: new Date().toISOString(),
  };
}

export async function saveTestAttempt(
  uid: string,
  attempt: Omit<StoredTestAttempt, "id">
): Promise<string> {
  if (!db) throw new Error("Firestore is not configured.");
  const ref = await addDoc(collection(db, "users", uid, "testAttempts"), attempt);
  return ref.id;
}

export function subscribeToTestAttempts(
  uid: string,
  onChange: (attempts: StoredTestAttempt[]) => void
): Unsubscribe {
  if (!db) {
    onChange([]);
    return () => {};
  }
  return onSnapshot(collection(db, "users", uid, "testAttempts"), (snap) => {
    const list = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<StoredTestAttempt, "id">),
    }));
    list.sort((a, b) => (b.submittedAt || "").localeCompare(a.submittedAt || ""));
    onChange(list);
  });
}

/**
 * Adds all wrong questions from a mock test to the student's Error Notebook
 * (users/{uid}/bookmarks/{questionId} with isIncorrect = true & bookmarked = true).
 */
export async function saveWrongAnswersToErrorNotebook(
  uid: string,
  wrongQuestionIds: string[],
  answers: Record<string, number>
): Promise<number> {
  if (!db) throw new Error("Firestore is not configured.");
  const firestore = db;
  const nowIso = new Date().toISOString();
  await Promise.all(
    wrongQuestionIds.map((qid) =>
      setDoc(
        doc(firestore, "users", uid, "bookmarks", qid),
        {
          questionId: qid,
          bookmarked: true,
          isIncorrect: true,
          lastSelectedIndex: answers[qid] ?? null,
          updatedAt: nowIso,
        },
        { merge: true }
      )
    )
  );
  return wrongQuestionIds.length;
}
