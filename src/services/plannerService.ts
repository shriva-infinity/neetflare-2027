import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  updateDoc,
  type Unsubscribe,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { NeetSubjectId } from "@/config/examProfile";
import type {
  RevisionItem,
  StudyGoal,
  StudyTask,
  TaskPriority,
} from "@/types/firestore";

export const TASK_TYPE_OPTIONS: Array<{
  value: StudyTask["taskType"];
  label: string;
}> = [
  { value: "watch_lecture", label: "Watch lecture" },
  { value: "read_ncert", label: "Read NCERT" },
  { value: "solve_dpp", label: "Solve DPP" },
  { value: "practise_mcqs", label: "Practise MCQs" },
  { value: "revise_notes", label: "Revise notes" },
  { value: "take_mock_test", label: "Take mock test" },
  { value: "analyse_mistakes", label: "Analyse mistakes" },
  { value: "custom", label: "Custom study task" },
];

export function subscribeToTasks(
  uid: string,
  onChange: (tasks: StudyTask[]) => void
): Unsubscribe {
  if (!db) {
    onChange([]);
    return () => {};
  }
  return onSnapshot(collection(db, "users", uid, "tasks"), (snap) => {
    const items = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<StudyTask, "id">),
    }));
    items.sort((a, b) => {
      if (a.plannedDateIST !== b.plannedDateIST) {
        return a.plannedDateIST.localeCompare(b.plannedDateIST);
      }
      return (b.createdAt || "").localeCompare(a.createdAt || "");
    });
    onChange(items);
  });
}

export function subscribeToGoals(
  uid: string,
  onChange: (goals: StudyGoal[]) => void
): Unsubscribe {
  if (!db) {
    onChange([]);
    return () => {};
  }
  return onSnapshot(collection(db, "users", uid, "goals"), (snap) => {
    const items = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<StudyGoal, "id">),
    }));
    items.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
    onChange(items);
  });
}

export function subscribeToSuggestedRevisions(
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
    onChange(items);
  });
}

export interface CreateTaskInput {
  subjectId: NeetSubjectId;
  chapterId: string | null;
  topicId: string | null;
  title: string;
  taskType: StudyTask["taskType"];
  estimatedMinutes: number;
  priority: TaskPriority;
  plannedDateIST: string;
}

export async function createStudyTask(
  uid: string,
  input: CreateTaskInput
): Promise<void> {
  if (!db) throw new Error("Firestore is not configured.");
  const title = input.title.trim();
  if (!title) throw new Error("Task title is required.");

  const payload: Omit<StudyTask, "id"> = {
    subjectId: input.subjectId,
    chapterId: input.chapterId,
    topicId: input.topicId,
    title,
    taskType: input.taskType,
    estimatedMinutes: Math.max(5, Math.min(600, Math.round(input.estimatedMinutes))),
    priority: input.priority,
    plannedDateIST: input.plannedDateIST,
    completed: false,
    completedAt: null,
    createdAt: new Date().toISOString(),
  };

  await addDoc(collection(db, "users", uid, "tasks"), payload);
}

export async function updateStudyTask(
  uid: string,
  taskId: string,
  updates: Partial<Omit<StudyTask, "id" | "createdAt">>
): Promise<void> {
  if (!db) throw new Error("Firestore is not configured.");
  await updateDoc(doc(db, "users", uid, "tasks", taskId), updates);
}

export async function toggleStudyTaskCompleted(
  uid: string,
  task: StudyTask
): Promise<void> {
  const next = !task.completed;
  await updateStudyTask(uid, task.id, {
    completed: next,
    completedAt: next ? new Date().toISOString() : null,
  });
}

export async function deleteStudyTask(uid: string, taskId: string): Promise<void> {
  if (!db) throw new Error("Firestore is not configured.");
  await deleteDoc(doc(db, "users", uid, "tasks", taskId));
}

export interface CreateGoalInput {
  period: "weekly" | "monthly";
  title: string;
  targetHours: number;
  startDateIST: string;
  endDateIST: string;
}

export async function createStudyGoal(
  uid: string,
  input: CreateGoalInput
): Promise<void> {
  if (!db) throw new Error("Firestore is not configured.");
  const title = input.title.trim();
  if (!title) throw new Error("Goal title is required.");

  const payload: Omit<StudyGoal, "id"> = {
    period: input.period,
    title,
    targetHours: Math.max(1, Math.min(500, Number(input.targetHours))),
    completedHours: 0,
    startDateIST: input.startDateIST,
    endDateIST: input.endDateIST,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  await addDoc(collection(db, "users", uid, "goals"), payload);
}

export async function updateGoalProgress(
  uid: string,
  goal: StudyGoal,
  deltaHours: number
): Promise<void> {
  if (!db) throw new Error("Firestore is not configured.");
  const nextHours = Math.max(0, Number((goal.completedHours + deltaHours).toFixed(1)));
  await updateDoc(doc(db, "users", uid, "goals", goal.id), {
    completedHours: nextHours,
    completed: nextHours >= goal.targetHours,
  });
}

export async function toggleGoalCompleted(
  uid: string,
  goal: StudyGoal
): Promise<void> {
  if (!db) throw new Error("Firestore is not configured.");
  await updateDoc(doc(db, "users", uid, "goals", goal.id), {
    completed: !goal.completed,
  });
}

export async function deleteStudyGoal(uid: string, goalId: string): Promise<void> {
  if (!db) throw new Error("Firestore is not configured.");
  await deleteDoc(doc(db, "users", uid, "goals", goalId));
}
