import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowRight, BarChart3, Compass, Info } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { DEFAULT_NEET_2027_PROFILE } from "@/config/examProfile";
import { getAllSyllabusTopics, getTopicsBySubject } from "@/data/neetSyllabus";
import { getTodayISTKey } from "@/lib/dateIST";
import { subscribeToTopicProgress } from "@/services/topicProgressService";
import { subscribeToTasks } from "@/services/plannerService";
import { subscribeToRevisionItems } from "@/services/revisionService";
import {
  subscribeToTestAttempts,
  type StoredTestAttempt,
} from "@/services/mockTestService";
import type { RevisionItem, StudyTask, TopicProgressRecord } from "@/types/firestore";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatISTDate } from "@/lib/utils";

export function AnalyticsPage() {
  const { firebaseUser, profile } = useAuth();
  const [tasks, setTasks] = useState<StudyTask[]>([]);
  const [revisions, setRevisions] = useState<RevisionItem[]>([]);
  const [progressMap, setProgressMap] = useState<Record<string, TopicProgressRecord>>({});
  const [attempts, setAttempts] = useState<StoredTestAttempt[]>([]);

  useEffect(() => {
    if (!firebaseUser) return;
    const u1 = subscribeToTasks(firebaseUser.uid, setTasks);
    const u2 = subscribeToRevisionItems(firebaseUser.uid, setRevisions);
    const u3 = subscribeToTopicProgress(firebaseUser.uid, setProgressMap);
    const u4 = subscribeToTestAttempts(firebaseUser.uid, setAttempts);
    return () => {
      u1();
      u2();
      u3();
      u4();
    };
  }, [firebaseUser]);

  const todayIST = getTodayISTKey();
  const allTopics = useMemo(() => getAllSyllabusTopics(), []);

  // Separated Metrics (never conflating study time with mastery!)
  const separatedMetrics = useMemo(() => {
    const completedTasks = tasks.filter((t) => t.completed);
    const totalStudyHours = Number(
      (completedTasks.reduce((s, t) => s + t.estimatedMinutes, 0) / 60).toFixed(1)
    );
    const taskCompletionRate =
      tasks.length > 0 ? Math.round((completedTasks.length / tasks.length) * 100) : 0;

    const totalTopics = allTopics.length;
    const completedTopics = allTopics.filter((t) => {
      const st = progressMap[t.id]?.status;
      return st === "completed" || st === "mastered";
    }).length;
    const masteredTopics = allTopics.filter(
      (t) => progressMap[t.id]?.status === "mastered"
    ).length;

    const syllabusCompletionPct =
      totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
    const masteryPct = totalTopics > 0 ? Math.round((masteredTopics / totalTopics) * 100) : 0;

    const revisedCount = revisions.filter((r) => r.completedCount > 0).length;
    const revisionCompletionPct =
      revisions.length > 0 ? Math.round((revisedCount / revisions.length) * 100) : 0;

    const avgTestAccuracy =
      attempts.length > 0
        ? Math.round(attempts.reduce((s, a) => s + a.accuracyPercent, 0) / attempts.length)
        : null;

    return {
      totalStudyHours,
      taskCompletionRate,
      syllabusCompletionPct,
      revisionCompletionPct,
      avgTestAccuracy,
      masteryPct,
    };
  }, [tasks, allTopics, progressMap, revisions, attempts]);

  // Subject comparison chart data (Syllabus vs Revision vs Accuracy vs Mastery)
  const subjectChartData = useMemo(() => {
    return DEFAULT_NEET_2027_PROFILE.subjects.map((subj) => {
      const topics = getTopicsBySubject(subj.id);
      const total = topics.length || 1;
      const done = topics.filter((t) => {
        const st = progressMap[t.id]?.status;
        return st === "completed" || st === "mastered";
      }).length;
      const mastered = topics.filter((t) => progressMap[t.id]?.status === "mastered").length;

      const subjRevs = revisions.filter((r) => r.subjectId === subj.id);
      const revPct =
        subjRevs.length > 0
          ? Math.round(
              (subjRevs.filter((r) => r.completedCount > 0).length / subjRevs.length) * 100
            )
          : 0;

      const subjAttempts = attempts
        .flatMap((a) => a.subjectBreakdown)
        .filter((b) => b.subjectId === subj.id);
      const accPct =
        subjAttempts.length > 0
          ? Math.round(
              subjAttempts.reduce((s, b) => s + b.accuracyPercent, 0) / subjAttempts.length
            )
          : 0;

      return {
        subject: subj.name,
        Syllabus: Math.round((done / total) * 100),
        Revision: revPct,
        Accuracy: accPct,
        Mastery: Math.round((mastered / total) * 100),
      };
    });
  }, [progressMap, revisions, attempts]);

  // Mock-test score trend (oldest -> newest)
  const scoreTrendData = useMemo(() => {
    return [...attempts]
      .reverse()
      .map((a, idx) => ({
        name: `Test ${idx + 1}`,
        date: formatISTDate(a.submittedAt),
        Score: a.score,
        Accuracy: a.accuracyPercent,
        Incorrect: a.incorrectCount,
      }));
  }, [attempts]);

  // Personalised "What should I study next?" recommendations
  const recommendations = useMemo(() => {
    const recs: Array<{
      priority: string;
      title: string;
      reason: string;
      to: string;
      actionLabel: string;
    }> = [];

    const overdue = revisions.filter((r) => r.nextReviewDateIST < todayIST);
    if (overdue.length > 0) {
      recs.push({
        priority: "Priority 1 · Overdue Revision",
        title: `Clear ${overdue[0].topicTitle}`,
        reason: `You have ${overdue.length} overdue revision item(s). Clearing overdue recall prevents forgetting curves from resetting.`,
        to: "/app/revision",
        actionLabel: "Open Revision Engine",
      });
    }

    const weakTopic = allTopics.find((t) => progressMap[t.id]?.status === "needs_revision");
    if (weakTopic) {
      recs.push({
        priority: "Priority 2 · Weak Topic",
        title: `Strengthen ${weakTopic.title}`,
        reason: "Flagged as 'Needs revision'. Pair a focused NCERT review with 15–20 targeted MCQs.",
        to: "/app/questions",
        actionLabel: "Practice MCQs",
      });
    }

    const latestAttempt = attempts[0];
    if (latestAttempt && latestAttempt.incorrectCount > 0) {
      recs.push({
        priority: "Priority 3 · Recent Test Mistakes",
        title: `Reattempt ${latestAttempt.incorrectCount} incorrect question(s) from ${latestAttempt.title}`,
        reason: "Reviewing incorrect-option explanations is the fastest way to raise NEET accuracy.",
        to: "/app/questions",
        actionLabel: "Open Error Notebook",
      });
    }

    const nextUnstarted = allTopics.find(
      (t) => !progressMap[t.id] || progressMap[t.id].status === "not_started"
    );
    if (nextUnstarted) {
      recs.push({
        priority: `Priority 4 · Syllabus (${profile?.preferredStudyHours ?? 8}h/day budget)`,
        title: `Start ${nextUnstarted.title}`,
        reason: `High-value incomplete syllabus topic (${nextUnstarted.ncertRef}).`,
        to: `/app/subjects?subject=${nextUnstarted.subjectId}`,
        actionLabel: "Go to Syllabus",
      });
    }

    return recs;
  }, [revisions, todayIST, allTopics, progressMap, attempts, profile]);

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="ivory">Real Student Metrics Only</Badge>
        <h1 className="mt-2 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
          NEET 2027 Preparation Analytics
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Study time, syllabus completion, revision completion, test accuracy, and mastery are
          tracked independently so your readiness is always honest.
        </p>
      </div>

      {/* 5 Separated Core Pillars */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs">Time Studied</CardDescription>
            <CardTitle className="text-2xl">{separatedMetrics.totalStudyHours}h</CardTitle>
          </CardHeader>
          <CardContent className="text-[11px] text-neutral-500">
            Task completion: {separatedMetrics.taskCompletionRate}%
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs">Syllabus Done</CardDescription>
            <CardTitle className="text-2xl">{separatedMetrics.syllabusCompletionPct}%</CardTitle>
          </CardHeader>
          <CardContent className="text-[11px] text-neutral-500">
            Completed + Mastered
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs">Revision Rate</CardDescription>
            <CardTitle className="text-2xl">{separatedMetrics.revisionCompletionPct}%</CardTitle>
          </CardHeader>
          <CardContent className="text-[11px] text-neutral-500">
            Enrolled topics revised
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs">Test Accuracy</CardDescription>
            <CardTitle className="text-2xl">
              {separatedMetrics.avgTestAccuracy !== null
                ? `${separatedMetrics.avgTestAccuracy}%`
                : "—"}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-[11px] text-neutral-500">
            Across {attempts.length} mock test{attempts.length === 1 ? "" : "s"}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs">True Mastery</CardDescription>
            <CardTitle className="text-2xl text-[#F97316]">
              {separatedMetrics.masteryPct}%
            </CardTitle>
          </CardHeader>
          <CardContent className="text-[11px] text-neutral-500">
            Not derived from hours alone
          </CardContent>
        </Card>
      </div>

      {/* Personalised "What should I study next?" */}
      <Card className="border-orange-200/80 bg-[#FFF7ED]/50">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Compass className="h-4 w-4 text-[#F97316]" />
            What Should I Study Next?
          </CardTitle>
          <CardDescription>
            Prioritised from your overdue revisions, weak topics, recent test mistakes, and
            incomplete syllabus.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          {recommendations.map((rec) => (
            <div
              key={rec.priority}
              className="rounded-2xl border border-neutral-200/80 bg-white p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <Badge variant="ivory" className="mb-2">
                  {rec.priority}
                </Badge>
                <p className="text-sm font-bold text-[#171717]">{rec.title}</p>
                <p className="mt-1 text-xs text-neutral-600 leading-relaxed">{rec.reason}</p>
              </div>
              <Link
                to={rec.to}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#F97316] hover:underline"
              >
                {rec.actionLabel}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Recharts Visualizations */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-[#F97316]" />
              Subject-Wise Separation (Syllabus vs Accuracy vs Mastery)
            </CardTitle>
          </CardHeader>
          <CardContent className="h-72 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                <XAxis dataKey="subject" tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="Syllabus" fill="#171717" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Accuracy" fill="#F97316" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Mastery" fill="#FBBF24" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Mock-Test Score & Accuracy Trend</CardTitle>
          </CardHeader>
          <CardContent className="h-72 pt-2">
            {scoreTrendData.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-200 bg-[#FAFAFA] p-6 text-center">
                <Info className="h-6 w-6 text-neutral-400" />
                <p className="mt-2 text-sm font-semibold text-[#171717]">
                  No mock test attempts recorded yet
                </p>
                <p className="mt-1 text-xs text-neutral-500">
                  Complete a timed mock test to plot your real score and incorrect-question trends.
                </p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={scoreTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Line
                    type="monotone"
                    dataKey="Score"
                    stroke="#F97316"
                    strokeWidth={2.5}
                    dot={{ r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="Accuracy"
                    stroke="#171717"
                    strokeWidth={2}
                    dot={{ r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
