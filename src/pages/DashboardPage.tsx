import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CalendarCheck2,
  Clock,
  Crown,
  FileCheck2,
  Flame,
  Sparkles,
  Target,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { BUSINESS_CONFIG } from "@/config/businessConfig";
import { DEFAULT_NEET_2027_PROFILE } from "@/config/examProfile";
import {
  getAllSyllabusTopics,
  getTopicsBySubject,
} from "@/data/neetSyllabus";
import { subscribeToTopicProgress } from "@/services/topicProgressService";
import {
  getTodayISTDateKey,
  subscribeToDashboardCollections,
  type LiveDashboardData,
} from "@/services/dashboardService";
import { getSubscriptionBadgeMeta } from "@/services/userService";
import type { TopicProgressRecord } from "@/types/firestore";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatISTDate, getTodayISTLabel } from "@/lib/utils";

export function DashboardPage() {
  const { firebaseUser, profile, effectiveSubscriptionStatus } = useAuth();
  const [progressMap, setProgressMap] = useState<Record<string, TopicProgressRecord>>({});
  const [liveData, setLiveData] = useState<LiveDashboardData>({
    tasks: [],
    goals: [],
    revisions: [],
    testAttempts: [],
    aiUsage: null,
  });

  useEffect(() => {
    if (!firebaseUser) return;
    const unsubProgress = subscribeToTopicProgress(firebaseUser.uid, setProgressMap);
    const unsubDashboard = subscribeToDashboardCollections(firebaseUser.uid, (partial) => {
      setLiveData((prev) => ({ ...prev, ...partial }));
    });
    return () => {
      unsubProgress();
      unsubDashboard();
    };
  }, [firebaseUser]);

  const todayIST = getTodayISTDateKey();
  const allTopics = useMemo(() => getAllSyllabusTopics(), []);

  const syllabusMetrics = useMemo(() => {
    const total = allTopics.length;
    let completedOrMastered = 0;
    let mastered = 0;
    const weakTopics: Array<{ id: string; title: string; subject: string }> = [];

    for (const topic of allTopics) {
      const st = progressMap[topic.id]?.status;
      if (st === "completed" || st === "mastered") completedOrMastered++;
      if (st === "mastered") mastered++;
      if (st === "needs_revision") {
        weakTopics.push({
          id: topic.id,
          title: topic.title,
          subject: topic.subjectId,
        });
      }
    }

    const percent = total > 0 ? Math.round((completedOrMastered / total) * 100) : 0;
    return { total, completedOrMastered, mastered, percent, weakTopics };
  }, [allTopics, progressMap]);

  const subjectCards = useMemo(() => {
    return DEFAULT_NEET_2027_PROFILE.subjects.map((subj) => {
      const topics = getTopicsBySubject(subj.id);
      const total = topics.length;
      const completed = topics.filter((t) => {
        const st = progressMap[t.id]?.status;
        return st === "completed" || st === "mastered";
      }).length;
      const mastered = topics.filter((t) => progressMap[t.id]?.status === "mastered").length;
      const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
      return { ...subj, total, completed, mastered, percent };
    });
  }, [progressMap]);

  const todayTasks = useMemo(
    () => liveData.tasks.filter((t) => t.plannedDateIST === todayIST),
    [liveData.tasks, todayIST]
  );

  const dueTodayRevisions = useMemo(
    () =>
      liveData.revisions.filter(
        (r) => r.status === "scheduled" && r.nextReviewDateIST === todayIST
      ),
    [liveData.revisions, todayIST]
  );

  const overdueRevisions = useMemo(
    () =>
      liveData.revisions.filter(
        (r) => r.status === "scheduled" && r.nextReviewDateIST < todayIST
      ),
    [liveData.revisions, todayIST]
  );

  const weeklyGoals = useMemo(
    () => liveData.goals.filter((g) => g.period === "weekly"),
    [liveData.goals]
  );
  const monthlyGoals = useMemo(
    () => liveData.goals.filter((g) => g.period === "monthly"),
    [liveData.goals]
  );

  const recentTest = liveData.testAttempts[0] ?? null;
  const averageAccuracy = useMemo(() => {
    if (liveData.testAttempts.length === 0) return null;
    const sum = liveData.testAttempts.reduce((acc, t) => acc + t.accuracyPercent, 0);
    return Math.round(sum / liveData.testAttempts.length);
  }, [liveData.testAttempts]);

  const doubtsUsed = liveData.aiUsage?.doubtSolvingCount ?? 0;
  const practiceUsed = liveData.aiUsage?.practiceQuestionCount ?? 0;
  const subMeta = getSubscriptionBadgeMeta(effectiveSubscriptionStatus);
  const exam = DEFAULT_NEET_2027_PROFILE;

  const firstName = profile?.name?.split(" ")[0] || "Aspirant";

  return (
    <div className="space-y-6">
      {/* Welcome & Exam Date Header */}
      <div className="flex flex-col gap-4 rounded-3xl border border-neutral-200/80 bg-white p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium text-neutral-500">{getTodayISTLabel()} · IST</p>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
            Welcome, {firstName}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-neutral-600">
            <span className="inline-flex items-center gap-1 font-medium text-[#171717]">
              <Target className="h-3.5 w-3.5 text-[#F97316]" />
              Target: {profile?.targetScore ?? 650}/720
            </span>
            <span>·</span>
            <span>Preferred: {profile?.preferredStudyHours ?? 8} hrs/day</span>
            <span>·</span>
            <Badge variant={subMeta.tone}>{subMeta.label}</Badge>
          </div>
        </div>

        {/* Honest Exam Date Status (Countdown ONLY when NTA confirms date) */}
        <div className="rounded-2xl border border-orange-200/80 bg-[#FFF7ED] px-4 py-3 text-xs sm:max-w-xs">
          <div className="flex items-center gap-1.5 font-semibold text-[#C2410C]">
            <Clock className="h-3.5 w-3.5" />
            <span>{exam.examName} Countdown</span>
          </div>
          {exam.isOfficialDateConfirmed && exam.targetExamDate ? (
            <p className="mt-1 font-semibold text-[#171717]">
              Exam Date: {formatISTDate(exam.targetExamDate)} (IST)
            </p>
          ) : (
            <p className="mt-1 text-neutral-700 leading-relaxed">
              {exam.unconfirmedDateNotice}
            </p>
          )}
        </div>
      </div>

      {/* Top 4 Real-Data Summary Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-semibold uppercase tracking-wider">
              Syllabus Completion
            </CardDescription>
            <CardTitle className="text-3xl">{syllabusMetrics.percent}%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-100">
              <div
                className="h-full rounded-full bg-flame-gradient transition-all duration-300"
                style={{ width: `${syllabusMetrics.percent}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-neutral-500">
              {syllabusMetrics.completedOrMastered}/{syllabusMetrics.total} topics done ·{" "}
              {syllabusMetrics.mastered} mastered
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-semibold uppercase tracking-wider">
              Today&apos;s Tasks
            </CardDescription>
            <CardTitle className="text-3xl">
              {todayTasks.filter((t) => t.completed).length}/{todayTasks.length}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-neutral-500">
              {todayTasks.length === 0
                ? "No study tasks planned for today yet."
                : `${todayTasks.filter((t) => !t.completed).length} remaining today.`}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-semibold uppercase tracking-wider">
              Revisions Due / Overdue
            </CardDescription>
            <CardTitle className="text-3xl">
              {dueTodayRevisions.length}{" "}
              <span className="text-base font-semibold text-neutral-400">
                / {overdueRevisions.length} overdue
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-neutral-500">
              {overdueRevisions.length > 0
                ? "Clear overdue revisions first."
                : "No overdue revisions right now."}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-semibold uppercase tracking-wider">
              AI Mentor Allowance
            </CardDescription>
            <CardTitle className="text-2xl">
              {BUSINESS_CONFIG.aiLimits.monthlyDoubtSolving - doubtsUsed}
              <span className="text-xs font-medium text-neutral-500"> doubts left</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-neutral-500">
              {BUSINESS_CONFIG.aiLimits.monthlyPracticeQuestions - practiceUsed}/
              {BUSINESS_CONFIG.aiLimits.monthlyPracticeQuestions} AI practice Qs remaining this
              month.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Subject-Wise Preparation Progress */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-[#171717]">
            Subject-Wise Preparation Progress
          </h2>
          <Link
            to="/app/subjects"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#F97316] hover:underline"
          >
            Open Full Syllabus
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {subjectCards.map((subj) => (
            <Link key={subj.id} to={`/app/subjects?subject=${subj.id}`}>
              <Card className="h-full hover:border-orange-300 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{subj.name}</CardTitle>
                    <span className="text-sm font-bold text-[#F97316]">{subj.percent}%</span>
                  </div>
                  <CardDescription className="text-xs">
                    {subj.completed} of {subj.total} core topics done
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-100">
                    <div
                      className="h-full rounded-full bg-flame-gradient transition-all duration-300"
                      style={{ width: `${subj.percent}%` }}
                    />
                  </div>
                  <p className="mt-2 text-[11px] text-neutral-500">
                    {subj.mastered} mastered
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Two-Column Action Grid */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Today's Tasks & Revisions */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <CalendarCheck2 className="h-4 w-4 text-[#F97316]" />
                Today&apos;s Study & Revision Queue
              </CardTitle>
              <Link to="/app/planner" className="text-xs font-semibold text-[#F97316] hover:underline">
                Planner
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {todayTasks.length === 0 && dueTodayRevisions.length === 0 && overdueRevisions.length === 0 ? (
              <div className="rounded-xl border border-dashed border-neutral-200 bg-[#FAFAFA] p-5 text-center">
                <p className="text-sm font-semibold text-[#171717]">No tasks scheduled for today</p>
                <p className="mt-1 text-xs text-neutral-500">
                  Start by marking your current chapters in Subjects or adding tasks in Study
                  Planner (Stage 4).
                </p>
                <Link to="/app/subjects" className="mt-3 inline-block">
                  <Button variant="secondary" size="sm">
                    <BookOpen className="h-3.5 w-3.5" />
                    Update Topic Status
                  </Button>
                </Link>
              </div>
            ) : (
              <ul className="space-y-2 text-sm">
                {overdueRevisions.slice(0, 3).map((rev) => (
                  <li
                    key={rev.id}
                    className="flex items-center justify-between rounded-xl border border-orange-200 bg-[#FFF7ED] px-3.5 py-2.5"
                  >
                    <span className="font-medium text-[#171717] truncate">{rev.topicTitle}</span>
                    <Badge variant="flame">Overdue</Badge>
                  </li>
                ))}
                {todayTasks.slice(0, 4).map((task) => (
                  <li
                    key={task.id}
                    className="flex items-center justify-between rounded-xl border border-neutral-200/80 px-3.5 py-2.5"
                  >
                    <span className={task.completed ? "line-through text-neutral-400" : "text-[#171717]"}>
                      {task.title}
                    </span>
                    <Badge variant="outline">{task.estimatedMinutes}m</Badge>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        {/* Weak Topics & Recent Test Performance */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-[#F97316]" />
                Weak Topics & Recent Test Accuracy
              </CardTitle>
              <Link to="/app/tests" className="text-xs font-semibold text-[#F97316] hover:underline">
                Mock Tests
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#FAFAFA] border border-neutral-200/70 p-3.5">
                <p className="text-[11px] font-medium text-neutral-500">Recent Test Score</p>
                <p className="mt-1 font-display text-lg font-bold text-[#171717]">
                  {recentTest ? `${recentTest.score}/${recentTest.maxScore}` : "No tests yet"}
                </p>
              </div>
              <div className="rounded-xl bg-[#FAFAFA] border border-neutral-200/70 p-3.5">
                <p className="text-[11px] font-medium text-neutral-500">Average Accuracy</p>
                <p className="mt-1 font-display text-lg font-bold text-[#171717]">
                  {averageAccuracy !== null ? `${averageAccuracy}%` : "—"}
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-neutral-700 mb-2">
                Topics Flagged &ldquo;Needs Revision&rdquo; ({syllabusMetrics.weakTopics.length})
              </p>
              {syllabusMetrics.weakTopics.length === 0 ? (
                <p className="text-xs text-neutral-500">
                  No weak topics flagged yet. Mark tricky topics as &ldquo;Needs revision&rdquo; in
                  the Syllabus Tracker to surface them here.
                </p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {syllabusMetrics.weakTopics.slice(0, 6).map((wt) => (
                    <Link
                      key={wt.id}
                      to={`/app/subjects?subject=${wt.subject}`}
                      className="rounded-lg bg-orange-50 border border-orange-200 px-2.5 py-1 text-xs font-medium text-orange-800 hover:bg-orange-100"
                    >
                      {wt.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Goals & Subscription Strip */}
      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Flame className="h-4 w-4 text-[#F97316]" />
              Weekly & Monthly Goals
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-neutral-200/80 bg-[#FAFAFA] p-4">
              <p className="text-xs font-semibold text-neutral-500">Weekly Goals</p>
              {weeklyGoals.length === 0 ? (
                <p className="mt-1.5 text-xs text-neutral-500">
                  No weekly goals set yet. Create them in Stage 4 Study Planner.
                </p>
              ) : (
                <p className="mt-1.5 text-sm font-semibold text-[#171717]">
                  {weeklyGoals.filter((g) => g.completed).length}/{weeklyGoals.length} completed
                </p>
              )}
            </div>
            <div className="rounded-xl border border-neutral-200/80 bg-[#FAFAFA] p-4">
              <p className="text-xs font-semibold text-neutral-500">Monthly Goals</p>
              {monthlyGoals.length === 0 ? (
                <p className="mt-1.5 text-xs text-neutral-500">
                  No monthly targets set yet. Create them in Stage 4 Study Planner.
                </p>
              ) : (
                <p className="mt-1.5 text-sm font-semibold text-[#171717]">
                  {monthlyGoals.filter((g) => g.completed).length}/{monthlyGoals.length} completed
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#171717] text-white border-[#171717]">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-white flex items-center gap-2">
              <Crown className="h-4 w-4 text-[#FBBF24]" />
              Subscription Status
            </CardTitle>
            <CardDescription className="text-neutral-300 text-xs">
              {effectiveSubscriptionStatus === "active" && profile?.subscriptionExpiresAt
                ? `Active until ${formatISTDate(profile.subscriptionExpiresAt)} (IST)`
                : `${BUSINESS_CONFIG.subscription.formattedPrice} for 6 calendar months from manual activation.`}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-between gap-2">
            <Badge variant={subMeta.tone}>{subMeta.label}</Badge>
            {effectiveSubscriptionStatus !== "active" && (
              <Link to="/app/upgrade">
                <Button variant="flame" size="sm">
                  <Sparkles className="h-3.5 w-3.5" />
                  Upgrade
                </Button>
              </Link>
            )}
            {effectiveSubscriptionStatus === "active" && (
              <Link to="/app/tests">
                <Button variant="secondary" size="sm">
                  <FileCheck2 className="h-3.5 w-3.5" />
                  Take Test
                </Button>
              </Link>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
