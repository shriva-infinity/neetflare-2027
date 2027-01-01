import type { NeetSubjectId } from "@/config/examProfile";

export type SubscriptionStatus =
  | "not_subscribed"
  | "payment_pending"
  | "active"
  | "expired"
  | "rejected";

export type TopicMasteryStatus =
  | "not_started"
  | "learning"
  | "completed"
  | "needs_revision"
  | "mastered";

export type TaskPriority = "low" | "medium" | "high";

export type RevisionDifficultyFeedback = "difficult" | "average" | "easy";

export interface StudentProfile {
  uid: string;
  name: string;
  email: string;
  photoURL: string | null;
  createdAt: string;
  updatedAt: string;
  neetAttemptYear: number;
  targetScore: number;
  preferredStudyHours: number;
  subscriptionStatus: SubscriptionStatus;
  subscriptionActivatedAt: string | null;
  subscriptionExpiresAt: string | null;
}

export interface StudyTask {
  id: string;
  subjectId: NeetSubjectId;
  chapterId: string | null;
  topicId: string | null;
  title: string;
  taskType:
    | "watch_lecture"
    | "read_ncert"
    | "solve_dpp"
    | "practise_mcqs"
    | "revise_notes"
    | "take_mock_test"
    | "analyse_mistakes"
    | "custom";
  estimatedMinutes: number;
  priority: TaskPriority;
  plannedDateIST: string; // YYYY-MM-DD in Asia/Kolkata
  completed: boolean;
  completedAt: string | null;
  createdAt: string;
}

export interface StudyGoal {
  id: string;
  period: "weekly" | "monthly";
  title: string;
  targetHours: number;
  completedHours: number;
  startDateIST: string;
  endDateIST: string;
  completed: boolean;
  createdAt: string;
}

export interface TopicProgressRecord {
  topicId: string;
  subjectId: NeetSubjectId;
  chapterId: string;
  status: TopicMasteryStatus;
  accuracyPercent: number | null;
  questionsAttempted: number;
  questionsCorrect: number;
  lastRevisedAt: string | null;
  updatedAt: string;
}

export interface RevisionItem {
  id: string;
  subjectId: NeetSubjectId;
  chapterId: string;
  topicId: string;
  topicTitle: string;
  phase: "A" | "B" | "C";
  intervalStepIndex: number; // Maps to D0, D1, D3, D7, D15, D30, D45
  nextReviewDateIST: string; // YYYY-MM-DD in Asia/Kolkata
  lastReviewedDateIST: string | null;
  lastFeedback: RevisionDifficultyFeedback | null;
  isWeakTopic: boolean;
  completedCount: number;
  status: "scheduled" | "completed";
  createdAt: string;
  updatedAt: string;
}

export interface PaymentRequest {
  id: string;
  uid: string;
  studentName: string;
  registeredEmail: string;
  transactionReference: string;
  amountINR: number;
  paymentDateIST: string;
  screenshotUrl: string | null;
  status: "pending" | "approved" | "rejected";
  rejectionReason: string | null;
  verifiedBy: string | null;
  verifiedAt: string | null;
  createdAt: string;
}

export interface AiUsageRecord {
  monthKey: string; // e.g., "2027-01"
  doubtSolvingCount: number;
  practiceQuestionCount: number;
  updatedAt: string;
}
