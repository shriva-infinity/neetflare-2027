import { collection, doc, onSnapshot, type Unsubscribe } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { INDIA_TIMEZONE } from "@/lib/utils";
import type {
  AiUsageRecord,
  RevisionItem,
  StudyGoal,
  StudyTask,
} from "@/types/firestore";

export interface TestAttemptSummary {
  id: string;
  title: string;
  score: number;
  maxScore: number;
  accuracyPercent: number;
  submittedAt: string;
}

export interface LiveDashboardData {
  tasks: StudyTask[];
  goals: StudyGoal[];
  revisions: RevisionItem[];
  testAttempts: TestAttemptSummary[];
  aiUsage: AiUsageRecord | null;
}

export function getTodayISTDateKey(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: INDIA_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const year = parts.find((p) => p.type === "year")?.value ?? "2027";
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  const day = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${year}-${month}-${day}`;
}

export function getCurrentISTMonthKey(): string {
  return getTodayISTDateKey().slice(0, 7);
}

export function subscribeToDashboardCollections(
  uid: string,
  onUpdate: (partial: Partial<LiveDashboardData>) => void
): Unsubscribe {
  if (!db) return () => {};

  const unsubs: Unsubscribe[] = [];

  unsubs.push(
    onSnapshot(
      collection(db, "users", uid, "tasks"),
      (snap) => {
        const items = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StudyTask, "id">) }));
        onUpdate({ tasks: items });
      },
      () => onUpdate({ tasks: [] })
    )
  );

  unsubs.push(
    onSnapshot(
      collection(db, "users", uid, "goals"),
      (snap) => {
        const items = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StudyGoal, "id">) }));
        onUpdate({ goals: items });
      },
      () => onUpdate({ goals: [] })
    )
  );

  unsubs.push(
    onSnapshot(
      collection(db, "users", uid, "revisionItems"),
      (snap) => {
        const items = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<RevisionItem, "id">),
        }));
        onUpdate({ revisions: items });
      },
      () => onUpdate({ revisions: [] })
    )
  );

  unsubs.push(
    onSnapshot(
      collection(db, "users", uid, "testAttempts"),
      (snap) => {
        const items = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<TestAttemptSummary, "id">),
        }));
        items.sort((a, b) => (b.submittedAt || "").localeCompare(a.submittedAt || ""));
        onUpdate({ testAttempts: items });
      },
      () => onUpdate({ testAttempts: [] })
    )
  );

  const monthKey = getCurrentISTMonthKey();
  unsubs.push(
    onSnapshot(
      doc(db, "users", uid, "aiUsage", monthKey),
      (snap) => {
        onUpdate({ aiUsage: snap.exists() ? (snap.data() as AiUsageRecord) : null });
      },
      () => onUpdate({ aiUsage: null })
    )
  );

  return () => {
    unsubs.forEach((u) => u());
  };
}
