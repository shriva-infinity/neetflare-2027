import {
  collection,
  doc,
  onSnapshot,
  setDoc,
  type Unsubscribe,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { NeetSubjectId } from "@/config/examProfile";
import type { TopicMasteryStatus, TopicProgressRecord } from "@/types/firestore";

export function subscribeToTopicProgress(
  uid: string,
  onChange: (recordsByTopicId: Record<string, TopicProgressRecord>) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  if (!db) {
    onChange({});
    return () => {};
  }

  const colRef = collection(db, "users", uid, "topicProgress");
  return onSnapshot(
    colRef,
    (snapshot) => {
      const map: Record<string, TopicProgressRecord> = {};
      snapshot.forEach((docSnap) => {
        const data = docSnap.data() as TopicProgressRecord;
        map[data.topicId || docSnap.id] = data;
      });
      onChange(map);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

export async function saveTopicMasteryStatus(params: {
  uid: string;
  topicId: string;
  subjectId: NeetSubjectId;
  chapterId: string;
  status: TopicMasteryStatus;
  existing?: TopicProgressRecord;
}): Promise<void> {
  if (!db) {
    throw new Error("Firestore is not configured.");
  }

  const nowIso = new Date().toISOString();
  const ref = doc(db, "users", params.uid, "topicProgress", params.topicId);
  const record: TopicProgressRecord = {
    topicId: params.topicId,
    subjectId: params.subjectId,
    chapterId: params.chapterId,
    status: params.status,
    accuracyPercent: params.existing?.accuracyPercent ?? null,
    questionsAttempted: params.existing?.questionsAttempted ?? 0,
    questionsCorrect: params.existing?.questionsCorrect ?? 0,
    lastRevisedAt:
      params.status === "mastered" || params.status === "completed"
        ? nowIso
        : params.existing?.lastRevisedAt ?? null,
    updatedAt: nowIso,
  };

  await setDoc(ref, record, { merge: true });
}

export const MASTERY_STATUS_OPTIONS: Array<{
  value: TopicMasteryStatus;
  label: string;
  badgeClass: string;
}> = [
  {
    value: "not_started",
    label: "Not started",
    badgeClass: "bg-neutral-100 text-neutral-600 border-neutral-200",
  },
  {
    value: "learning",
    label: "Learning",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    value: "completed",
    label: "Completed",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
  },
  {
    value: "needs_revision",
    label: "Needs revision",
    badgeClass: "bg-orange-50 text-orange-700 border-orange-200",
  },
  {
    value: "mastered",
    label: "Mastered",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
];
