import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  setDoc,
  type Unsubscribe,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  ORIGINAL_QUESTION_BANK,
  type NeetQuestion,
} from "@/data/questionBankData";
import type { TopicProgressRecord } from "@/types/firestore";

export interface StudentQuestionState {
  questionId: string;
  bookmarked: boolean;
  lastSelectedIndex: number | null;
  isIncorrect: boolean;
  attemptsCount: number;
  updatedAt: string;
}

/**
 * Listens to student bookmark & attempt states stored under users/{uid}/bookmarks/{questionId}.
 */
export function subscribeToQuestionStates(
  uid: string,
  onChange: (map: Record<string, StudentQuestionState>) => void
): Unsubscribe {
  if (!db) {
    onChange({});
    return () => {};
  }
  return onSnapshot(collection(db, "users", uid, "bookmarks"), (snap) => {
    const map: Record<string, StudentQuestionState> = {};
    snap.forEach((docSnap) => {
      const data = docSnap.data() as StudentQuestionState;
      map[data.questionId || docSnap.id] = data;
    });
    onChange(map);
  });
}

/**
 * Merges any admin-published questions from global Firestore `questionBank`
 * with the verified Original NEETFLARE starter bank.
 */
export function subscribeToGlobalQuestionBank(
  onChange: (questions: NeetQuestion[]) => void
): Unsubscribe {
  if (!db) {
    onChange(ORIGINAL_QUESTION_BANK);
    return () => {};
  }

  return onSnapshot(
    collection(db, "questionBank"),
    (snap) => {
      const merged = new Map<string, NeetQuestion>();
      for (const q of ORIGINAL_QUESTION_BANK) {
        merged.set(q.id, q);
      }
      snap.forEach((docSnap) => {
        const q = docSnap.data() as NeetQuestion;
        if (q && q.questionText && Array.isArray(q.options) && q.options.length === 4) {
          merged.set(docSnap.id, { ...q, id: docSnap.id });
        }
      });
      onChange(Array.from(merged.values()));
    },
    () => {
      onChange(ORIGINAL_QUESTION_BANK);
    }
  );
}

export async function toggleQuestionBookmark(
  uid: string,
  questionId: string,
  existing?: StudentQuestionState
): Promise<void> {
  if (!db) throw new Error("Firestore is not configured.");
  const ref = doc(db, "users", uid, "bookmarks", questionId);
  const next: StudentQuestionState = {
    questionId,
    bookmarked: !(existing?.bookmarked ?? false),
    lastSelectedIndex: existing?.lastSelectedIndex ?? null,
    isIncorrect: existing?.isIncorrect ?? false,
    attemptsCount: existing?.attemptsCount ?? 0,
    updatedAt: new Date().toISOString(),
  };
  await setDoc(ref, next, { merge: true });
}

/**
 * Records a question attempt, updates incorrect-reattempt flag, and updates topic-wise accuracy
 * in users/{uid}/topicProgress/{topicId}.
 */
export async function recordQuestionAttempt(
  uid: string,
  question: NeetQuestion,
  selectedOptionIndex: number,
  existingState?: StudentQuestionState
): Promise<boolean> {
  if (!db) throw new Error("Firestore is not configured.");

  const isCorrect = selectedOptionIndex === question.correctOptionIndex;
  const nowIso = new Date().toISOString();

  // 1. Persist question-level bookmark/attempt record
  const qRef = doc(db, "users", uid, "bookmarks", question.id);
  const nextState: StudentQuestionState = {
    questionId: question.id,
    bookmarked: existingState?.bookmarked ?? false,
    lastSelectedIndex: selectedOptionIndex,
    isIncorrect: !isCorrect,
    attemptsCount: (existingState?.attemptsCount ?? 0) + 1,
    updatedAt: nowIso,
  };
  await setDoc(qRef, nextState, { merge: true });

  // 2. Update topic-wise accuracy in users/{uid}/topicProgress/{topicId}
  const tpRef = doc(db, "users", uid, "topicProgress", question.topicId);
  const tpSnap = await getDoc(tpRef);
  const prev = tpSnap.exists() ? (tpSnap.data() as TopicProgressRecord) : null;
  const questionsAttempted = (prev?.questionsAttempted ?? 0) + 1;
  const questionsCorrect = (prev?.questionsCorrect ?? 0) + (isCorrect ? 1 : 0);
  const accuracyPercent = Math.round((questionsCorrect / questionsAttempted) * 100);

  await setDoc(
    tpRef,
    {
      topicId: question.topicId,
      subjectId: question.subjectId,
      chapterId: question.chapterId,
      status: prev?.status ?? "learning",
      questionsAttempted,
      questionsCorrect,
      accuracyPercent,
      lastRevisedAt: prev?.lastRevisedAt ?? null,
      updatedAt: nowIso,
    },
    { merge: true }
  );

  return isCorrect;
}
