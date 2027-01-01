import { Link } from "react-router-dom";
import {
  BarChart3,
  BookOpen,
  CalendarDays,
  Crown,
  FileCheck2,
  Flame,
  LayoutDashboard,
  Library,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BUSINESS_CONFIG } from "@/config/businessConfig";
import { DEFAULT_NEET_2027_PROFILE } from "@/config/examProfile";
import { useAuth } from "@/contexts/AuthContext";

export type WorkspaceModuleKey =
  | "dashboard"
  | "subjects"
  | "planner"
  | "revision"
  | "questions"
  | "tests"
  | "mentor"
  | "analytics"
  | "upgrade";

const MODULE_META: Record<
  WorkspaceModuleKey,
  {
    stage: string;
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyBody: string;
    icon: typeof LayoutDashboard;
  }
> = {
  dashboard: {
    stage: "Stage 3 Next",
    title: "NEET 2027 Student Dashboard",
    subtitle: "Personalised overview powered strictly by your live Firestore study data.",
    emptyTitle: "Account connected — ready for Stage 3 study tracking",
    emptyBody:
      "Your isolated Firebase account is active. In Stage 3, this dashboard will display your real study tasks, overdue revisions, subject completion, test accuracy, weak topics, and AI allowance.",
    icon: LayoutDashboard,
  },
  subjects: {
    stage: "Stage 3",
    title: "NEET 2027 Subject Tracker",
    subtitle:
      "Physics, Chemistry, Botany, and Zoology organised by Units, Chapters, Topics, and Subtopics.",
    emptyTitle: "Official NMC baseline ready for Stage 3",
    emptyBody:
      "Track every topic across Not Started, Learning, Completed, Needs Revision, and Mastered—with administrator-editable syllabus versioning.",
    icon: BookOpen,
  },
  planner: {
    stage: "Stage 4",
    title: "Daily Study Planner & Goals",
    subtitle:
      "Flexible NEET task scheduling across Today, Tomorrow, Upcoming, Overdue, Weekly, and Monthly goals.",
    emptyTitle: "Your study planner starts clean",
    emptyBody:
      "Add custom NEET tasks (Watch lecture, Read NCERT, Solve DPP, Practise MCQs, Revise notes, Take mock test, Analyse mistakes) and receive suggested revision tasks in Stage 4.",
    icon: CalendarDays,
  },
  revision: {
    stage: "Stage 5",
    title: "NEET 2027 Adaptive Revision Engine",
    subtitle:
      "Three-phase spaced recall (D0–D45, consolidation windows, and final calendar) in Asia/Kolkata timezone.",
    emptyTitle: "No revision items scheduled yet",
    emptyBody:
      "In Stage 5, completing a topic generates your spaced revision timeline and adapts intervals based on Difficult, Average, or Easy recall ratings.",
    icon: Flame,
  },
  questions: {
    stage: "Stage 6",
    title: "Question Bank & PYQ Topic Mapping",
    subtitle:
      "Original NEET-style MCQs with incorrect-option explanations and verified PYQ topic mapping.",
    emptyTitle: "Verified question bank connects in Stage 6",
    emptyBody:
      "Filter by subject, chapter, topic, and difficulty, bookmark tricky questions, and reattempt mistakes—with zero fabricated PYQs.",
    icon: Library,
  },
  tests: {
    stage: "Stage 7",
    title: "Full NEET Mock Test Simulator",
    subtitle:
      "Timed full-length, subject-wise, chapter-wise, and custom exams following the active NEET 2027 pattern.",
    emptyTitle: "Mock test simulator activates in Stage 7",
    emptyBody:
      "Includes question palette, mark-for-review, auto-submit on timer expiry, subject/chapter accuracy breakdown, and automatic error notebook generation.",
    icon: FileCheck2,
  },
  mentor: {
    stage: "Stage 8",
    title: "Gemini AI Mentor",
    subtitle: "SOLVE, TEACH, PRACTICE, and ANALYSE modes via protected Cloudflare Worker endpoints.",
    emptyTitle: "Protected AI Mentor connects in Stage 8",
    emptyBody: `Configured with ${BUSINESS_CONFIG.aiLimits.monthlyDoubtSolving} doubt-solving requests and ${BUSINESS_CONFIG.aiLimits.monthlyPracticeQuestions} AI practice questions per month, tracked securely by Firebase UID.`,
    icon: Sparkles,
  },
  analytics: {
    stage: "Stage 7 & 8",
    title: "NEET Preparation Analytics",
    subtitle:
      "Separating study hours, syllabus completion, revision completion, accuracy, and true topic mastery.",
    emptyTitle: "No fabricated charts or sample scores",
    emptyBody:
      "Analytics will populate automatically from your real tasks, revisions, and test attempts once connected—alongside a 'What should I study next?' recommender.",
    icon: BarChart3,
  },
  upgrade: {
    stage: "Stage 9",
    title: `Upgrade to Premium (${BUSINESS_CONFIG.subscription.formattedPrice})`,
    subtitle: "Six calendar months of full access from manual administrator activation.",
    emptyTitle: "Manual UPI / Bank Verification Workflow",
    emptyBody:
      "Students pay via displayed UPI/bank instructions and submit their transaction reference. Accounts are never activated automatically through any third-party payment gateway; every request is verified independently by the administrator.",
    icon: Crown,
  },
};

export function AppModuleShellPage({ moduleKey }: { moduleKey: WorkspaceModuleKey }) {
  const { profile } = useAuth();
  const meta = MODULE_META[moduleKey];
  const Icon = meta.icon;

  const heading =
    moduleKey === "dashboard" && profile?.name
      ? `Welcome back, ${profile.name.split(" ")[0]}`
      : meta.title;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="ivory">{meta.stage}</Badge>
            <Badge variant="outline">
              Target: {profile?.targetScore ?? 650}/720 · {profile?.preferredStudyHours ?? 8}h/day
            </Badge>
          </div>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
            {heading}
          </h1>
          <p className="mt-1 text-sm text-neutral-600">{meta.subtitle}</p>
        </div>

        <Link to="/app/profile">
          <Button variant="outline" size="sm">
            Edit Study Targets
          </Button>
        </Link>
      </div>

      <Card className="border-dashed border-neutral-300 bg-white">
        <CardContent className="flex flex-col items-center justify-center py-14 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF7ED] text-[#F97316] ring-1 ring-[#F97316]/25">
            <Icon className="h-7 w-7" />
          </div>
          <h2 className="mt-4 font-display text-lg font-bold text-[#171717]">
            {meta.emptyTitle}
          </h2>
          <p className="mt-2 max-w-lg text-sm text-neutral-600 leading-relaxed">
            {meta.emptyBody}
          </p>
        </CardContent>
      </Card>

      {(moduleKey === "dashboard" || moduleKey === "subjects") && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DEFAULT_NEET_2027_PROFILE.subjects.map((subject) => (
            <Card key={subject.id}>
              <CardHeader className="pb-3">
                <CardDescription className="text-xs font-semibold uppercase tracking-wider">
                  {subject.name}
                </CardDescription>
                <CardTitle className="text-2xl">0%</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-100">
                  <div className="h-full w-0 rounded-full bg-flame-gradient" />
                </div>
                <p className="mt-2 text-xs text-neutral-500">
                  0 topics mastered · Real progress starts in Stage 3
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {moduleKey === "upgrade" && (
        <Card className="bg-[#FFF7ED]/70 border-orange-200/80">
          <CardContent className="p-5 flex items-start gap-3 text-sm text-neutral-700">
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#F97316] mt-0.5" />
            <div>
              <p className="font-semibold text-[#171717]">
                Manual Verification Only — No Third-Party Payment Gateway
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                {BUSINESS_CONFIG.subscription.verificationPolicy} Submitting a screenshot alone
                never activates an account.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
