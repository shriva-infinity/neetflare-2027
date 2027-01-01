import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  setDoc,
  updateDoc,
  type Unsubscribe,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { getTodayISTKey } from "@/lib/dateIST";
import {
  computeNextRevisionSchedule,
  getActivePhaseGuidance,
  type AdaptiveNextScheduleResult,
} from "@/lib/revisionEngine";
import { DEFAULT_NEET_2027_PROFILE } from "@/config/examProfile";
import type { SyllabusTopic } from "@/data/neetSyllabus";
import type { RevisionDifficultyFeedback, RevisionItem } from "@/types/firestore";

export function subscribeToRevisionItems(
  uid: string,
  onChange: (items: RevisionItem[]) => void
): Unsubscribe {
  if (!db) {
    onChange([]);
    return () => {};
  }

  return onSnapshot(collection(db, "users", uid, "revisionItems"), (snap) => {
    const items = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<RevisionItem, "id">),
    }));
    items.sort((a, b) => a.nextReviewDateIST.localeCompare(b.nextReviewDateIST));
    onChange(items);
  });
}

/**
 * Enrolls a NEET 2027 topic into the revision engine using a deterministic doc ID (`topic.id`)
 * to strictly prevent duplicate scheduling.
 */
export async function enrollTopicInRevisionEngine(
  uid: string,
  topic: SyllabusTopic,
  startDateIST: string = getTodayISTKey()
): Promise<{ alreadyExists: boolean }> {
  if (!db) throw new Error("Firestore is not configured.");

  const ref = doc(db, "users", uid, "revisionItems", topic.id);
  const existing = await getDoc(ref);
  if (existing.exists()) {
    return { alreadyExists: true };
  }

  const nowIso = new Date().toISOString();
  const phaseInfo = getActivePhaseGuidance(DEFAULT_NEET_2027_PROFILE, startDateIST);

  const payload: Omit<RevisionItem, "id"> = {
    subjectId: topic.subjectId,
    chapterId: topic.chapterId,
    topicId: topic.id,
    topicTitle: topic.title,
    phase: phaseInfo.phase,
    intervalStepIndex: 0, // Starts at D0 same-day recall
    nextReviewDateIST: startDateIST,
    lastReviewedDateIST: null,
    lastFeedback: null,
    isWeakTopic: false,
    completedCount: 0,
    status: "scheduled",
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  await setDoc(ref, payload);
  return { alreadyExists: false };
}

/**
 * Records student recall feedback (Difficult / Average / Easy), updates next review date
 * adaptively, and syncs weak-topic status to users/{uid}/topicProgress/{topicId}.
 */
export async function submitRevisionFeedback(
  uid: string,
  item: RevisionItem,
  feedback: RevisionDifficultyFeedback
): Promise<AdaptiveNextScheduleResult> {
  if (!db) throw new Error("Firestore is not configured.");

  const todayIST = getTodayISTKey();
  const nowIso = new Date().toISOString();
  const result = computeNextRevisionSchedule(item, feedback, todayIST);

  const revRef = doc(db, "users", uid, "revisionItems", item.id);
  await updateDoc(revRef, {
    intervalStepIndex: result.nextIntervalStepIndex,
    nextReviewDateIST: result.nextReviewDateIST,
    lastReviewedDateIST: todayIST,
    lastFeedback: feedback,
    isWeakTopic: result.isWeakTopic,
    completedCount: item.completedCount + 1,
    status: "scheduled",
    updatedAt: nowIso,
  });

  // Keep topicProgress aligned honestly: Difficult -> needs_revision; never prematurely Mastered
  const progressRef = doc(db, "users", uid, "topicProgress", item.topicId);
  await setDoc(
    progressRef,
    {
      topicId: item.topicId,
      subjectId: item.subjectId,
      chapterId: item.chapterId,
      status: feedback === "difficult" ? "needs_revision" : "completed",
      lastRevisedAt: nowIso,
      updatedAt: nowIso,
    },
    { merge: true }
  );

  return result;
}

export async function rescheduleRevisionItem(
  uid: string,
  revisionId: string,
  newDateIST: string
): Promise<void> {
  if (!db) throw new Error("Firestore is not configured.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(newDateIST)) {
    throw new Error("Invalid IST date format.");
  }
  await updateDoc(doc(db, "users", uid, "revisionItems", revisionId), {
    nextReviewDateIST: newDateIST,
    status: "scheduled",
    updatedAt: new Date().toISOString(),
  });
}

export async function removeRevisionItem(
  uid: string,
  revisionId: string
): Promise<void> {
  if (!db) throw new Error("Firestore is not configured.");
  await deleteDoc(doc(db, "users", uid, "revisionItems", revisionId));
}
