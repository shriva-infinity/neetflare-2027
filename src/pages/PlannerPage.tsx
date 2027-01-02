import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Crown,
  CheckCircle2,
  Circle,
  Clock,
  Flame,
  Pencil,
  Plus,
  Target,
  Trash2,
  X,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { DEFAULT_NEET_2027_PROFILE, type NeetSubjectId } from "@/config/examProfile";
import { BUSINESS_CONFIG, FREE_DEMO_CHAPTER_IDS, FREE_DEMO_LIMITS } from "@/config/businessConfig";
import { NEET_2027_SYLLABUS_BASELINE } from "@/data/neetSyllabus";
import {
  formatISTDateKeyReadable,
  getCurrentMonthRangeIST,
  getCurrentWeekRangeIST,
  getTodayISTKey,
  getTomorrowISTKey,
} from "@/lib/dateIST";
import {
  createStudyGoal,
  createStudyTask,
  deleteStudyGoal,
  deleteStudyTask,
  subscribeToGoals,
  subscribeToSuggestedRevisions,
  subscribeToTasks,
  TASK_TYPE_OPTIONS,
  toggleGoalCompleted,
  toggleStudyTaskCompleted,
  updateGoalProgress,
  updateStudyTask,
} from "@/services/plannerService";
import type {
  RevisionItem,
  StudyGoal,
  StudyTask,
  TaskPriority,
} from "@/types/firestore";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type TaskFilterTab = "today" | "tomorrow" | "upcoming" | "overdue" | "completed";

export function PlannerPage() {
  const { firebaseUser, effectiveSubscriptionStatus, isAdmin } = useAuth();
  const hasFullAccess = isAdmin || effectiveSubscriptionStatus === "active";
  const todayIST = getTodayISTKey();
  const tomorrowIST = getTomorrowISTKey();

  const [tasks, setTasks] = useState<StudyTask[]>([]);
  const [goals, setGoals] = useState<StudyGoal[]>([]);
  const [revisions, setRevisions] = useState<RevisionItem[]>([]);
  const [activeTab, setActiveTab] = useState<TaskFilterTab>("today");

  // Task form state (create or edit)
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [subjectId, setSubjectId] = useState<NeetSubjectId>("physics");
  const [chapterId, setChapterId] = useState<string>("");
  const [topicId, setTopicId] = useState<string>("");
  const [taskType, setTaskType] = useState<StudyTask["taskType"]>("read_ncert");
  const [title, setTitle] = useState("");
  const [estimatedMinutes, setEstimatedMinutes] = useState(60);
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [plannedDateIST, setPlannedDateIST] = useState(todayIST);
  const [taskSaving, setTaskSaving] = useState(false);
  const [taskError, setTaskError] = useState<string | null>(null);

  // Goal form state
  const [goalPeriod, setGoalPeriod] = useState<"weekly" | "monthly">("weekly");
  const [goalTitle, setGoalTitle] = useState("");
  const [goalTargetHours, setGoalTargetHours] = useState(35);
  const [goalSaving, setGoalSaving] = useState(false);

  useEffect(() => {
    if (!firebaseUser) return;
    const u1 = subscribeToTasks(firebaseUser.uid, setTasks);
    const u2 = subscribeToGoals(firebaseUser.uid, setGoals);
    const u3 = subscribeToSuggestedRevisions(firebaseUser.uid, setRevisions);
    return () => {
      u1();
      u2();
      u3();
    };
  }, [firebaseUser]);

  // Dynamic chapters & topics for selected subject
  const subjectChapters = useMemo(() => {
    const all = NEET_2027_SYLLABUS_BASELINE.units
      .filter((u) => u.subjectId === subjectId)
      .flatMap((u) => u.chapters);
    return hasFullAccess ? all : all.filter((c) => FREE_DEMO_CHAPTER_IDS.has(c.id));
  }, [subjectId, hasFullAccess]);

  const chapterTopics = useMemo(() => {
    const ch = subjectChapters.find((c) => c.id === chapterId);
    return ch ? ch.topics : [];
  }, [subjectChapters, chapterId]);

  // Reset chapter/topic when subject changes during new task creation
  function handleSubjectChange(next: NeetSubjectId) {
    setSubjectId(next);
    setChapterId("");
    setTopicId("");
  }

  function resetTaskForm() {
    setEditingTaskId(null);
    setTitle("");
    setChapterId("");
    setTopicId("");
    setTaskType("read_ncert");
    setEstimatedMinutes(60);
    setPriority("medium");
    setPlannedDateIST(todayIST);
    setTaskError(null);
  }

  function startEditTask(task: StudyTask) {
    setEditingTaskId(task.id);
    setSubjectId(task.subjectId);
    setChapterId(task.chapterId || "");
    setTopicId(task.topicId || "");
    setTaskType(task.taskType);
    setTitle(task.title);
    setEstimatedMinutes(task.estimatedMinutes);
    setPriority(task.priority);
    setPlannedDateIST(task.plannedDateIST);
    setTaskError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleTaskSubmit(e: FormEvent) {
    e.preventDefault();
    if (!firebaseUser) return;
    if (!hasFullAccess && !editingTaskId && tasks.length >= FREE_DEMO_LIMITS.maxPlannerTasks) {
      setTaskError(
        `Free Demo allows up to ${FREE_DEMO_LIMITS.maxPlannerTasks} study tasks. Upgrade to ${BUSINESS_CONFIG.subscription.formattedPrice} Premium (6 months) for unlimited daily, weekly & monthly planning across all 82 chapters.`
      );
      return;
    }
    setTaskError(null);
    setTaskSaving(true);
    try {
      const selectedTopic = chapterTopics.find((t) => t.id === topicId);
      const selectedPreset =
        TASK_TYPE_OPTIONS.find((o) => o.value === taskType)?.label || "Study";
      const finalTitle =
        title.trim() ||
        (selectedTopic
          ? `${selectedPreset}: ${selectedTopic.title}`
          : `${selectedPreset} (${subjectId})`);

      if (editingTaskId) {
        await updateStudyTask(firebaseUser.uid, editingTaskId, {
          subjectId,
          chapterId: chapterId || null,
          topicId: topicId || null,
          title: finalTitle,
          taskType,
          estimatedMinutes,
          priority,
          plannedDateIST,
        });
      } else {
        await createStudyTask(firebaseUser.uid, {
          subjectId,
          chapterId: chapterId || null,
          topicId: topicId || null,
          title: finalTitle,
          taskType,
          estimatedMinutes,
          priority,
          plannedDateIST,
        });
      }
      resetTaskForm();
    } catch (err) {
      setTaskError(err instanceof Error ? err.message : "Could not save task.");
    } finally {
      setTaskSaving(false);
    }
  }

  async function handleAddRevisionToToday(rev: RevisionItem) {
    if (!firebaseUser) return;
    await createStudyTask(firebaseUser.uid, {
      subjectId: rev.subjectId,
      chapterId: rev.chapterId,
      topicId: rev.topicId,
      title: `Revision: ${rev.topicTitle}`,
      taskType: "revise_notes",
      estimatedMinutes: 45,
      priority: "high",
      plannedDateIST: todayIST,
    });
  }

  async function handleGoalSubmit(e: FormEvent) {
    e.preventDefault();
    if (!firebaseUser || !goalTitle.trim()) return;
    if (!hasFullAccess && goals.length >= FREE_DEMO_LIMITS.maxPlannerGoals) {
      setTaskError(
        `Free Demo allows ${FREE_DEMO_LIMITS.maxPlannerGoals} study goal. Upgrade to ${BUSINESS_CONFIG.subscription.formattedPrice} Premium for unlimited weekly & monthly goals.`
      );
      return;
    }
    setGoalSaving(true);
    try {
      const range =
        goalPeriod === "weekly"
          ? getCurrentWeekRangeIST()
          : getCurrentMonthRangeIST();
      await createStudyGoal(firebaseUser.uid, {
        period: goalPeriod,
        title: goalTitle,
        targetHours: goalTargetHours,
        startDateIST: range.start,
        endDateIST: range.end,
      });
      setGoalTitle("");
    } finally {
      setGoalSaving(false);
    }
  }

  // Categorized task lists
  const taskBuckets = useMemo(() => {
    return {
      today: tasks.filter((t) => !t.completed && t.plannedDateIST === todayIST),
      tomorrow: tasks.filter((t) => !t.completed && t.plannedDateIST === tomorrowIST),
      upcoming: tasks.filter((t) => !t.completed && t.plannedDateIST > tomorrowIST),
      overdue: tasks.filter((t) => !t.completed && t.plannedDateIST < todayIST),
      completed: tasks.filter((t) => t.completed),
    };
  }, [tasks, todayIST, tomorrowIST]);

  const visibleTasks = taskBuckets[activeTab];

  // Due/overdue revision suggestions not already scheduled in today's tasks
  const suggestedRevisions = useMemo(() => {
    const todayTopicIds = new Set(
      tasks
        .filter((t) => t.plannedDateIST === todayIST && t.topicId)
        .map((t) => t.topicId)
    );
    return revisions.filter(
      (r) =>
        r.status === "scheduled" &&
        r.nextReviewDateIST <= todayIST &&
        !todayTopicIds.has(r.topicId)
    );
  }, [revisions, tasks, todayIST]);

  // Real study-hour & subject distribution metrics
  const studyMetrics = useMemo(() => {
    let completedMinutesTotal = 0;
    let plannedMinutesToday = 0;
    let completedMinutesToday = 0;
    const subjectMinutes: Record<NeetSubjectId, number> = {
      physics: 0,
      chemistry: 0,
      botany: 0,
      zoology: 0,
    };

    for (const t of tasks) {
      if (t.plannedDateIST === todayIST) {
        plannedMinutesToday += t.estimatedMinutes;
        if (t.completed) completedMinutesToday += t.estimatedMinutes;
      }
      if (t.completed) {
        completedMinutesTotal += t.estimatedMinutes;
        subjectMinutes[t.subjectId] += t.estimatedMinutes;
      }
    }

    return {
      completedHoursTotal: Number((completedMinutesTotal / 60).toFixed(1)),
      plannedHoursToday: Number((plannedMinutesToday / 60).toFixed(1)),
      completedHoursToday: Number((completedMinutesToday / 60).toFixed(1)),
      subjectMinutes,
      completedMinutesTotal,
    };
  }, [tasks, todayIST]);

  const weeklyGoals = goals.filter((g) => g.period === "weekly");
  const monthlyGoals = goals.filter((g) => g.period === "monthly");

  return (
    <div className="space-y-6">
      {!hasFullAccess && (
        <div className="flex flex-col gap-2.5 rounded-2xl border border-orange-200 bg-[#FFF7ED] p-3.5 sm:flex-row sm:items-center sm:justify-between text-xs">
          <span className="text-neutral-700">
            <strong className="text-[#171717]">Free Demo Planner:</strong> Up to{" "}
            {FREE_DEMO_LIMITS.maxPlannerTasks} tasks ({tasks.length}/{FREE_DEMO_LIMITS.maxPlannerTasks}),{" "}
            {FREE_DEMO_LIMITS.maxPlannerGoals} goal, and 8 demo chapters unlocked.
          </span>
          <Link
            to="/app/upgrade"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#171717] px-3.5 py-2 font-bold text-white hover:bg-neutral-800"
          >
            <Crown className="h-3.5 w-3.5 text-[#FBBF24]" />
            Unlock Unlimited ({BUSINESS_CONFIG.subscription.formattedPrice})
          </Link>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="ivory">Flexible NEET Schedule · IST</Badge>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
            Daily Study Planner & Goals
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            Plan lectures, NCERT reading, DPPs, MCQs, revisions, and mock tests at your own pace.
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs font-medium text-neutral-600">
          <span className="rounded-xl border border-neutral-200 bg-white px-3 py-2">
            Today: <strong className="text-[#171717]">{studyMetrics.completedHoursToday}h</strong> /{" "}
            {studyMetrics.plannedHoursToday}h
          </span>
          <span className="rounded-xl border border-neutral-200 bg-white px-3 py-2">
            Logged Total:{" "}
            <strong className="text-[#F97316]">{studyMetrics.completedHoursTotal}h</strong>
          </span>
        </div>
      </div>

      {/* Add / Edit Task Form */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base">
                {editingTaskId ? "Edit Study Task" : "Add NEET Study Task"}
              </CardTitle>
              <CardDescription>
                Link a subject, chapter, and topic or write a custom task.
              </CardDescription>
            </div>
            {editingTaskId && (
              <Button type="button" variant="ghost" size="sm" onClick={resetTaskForm}>
                <X className="h-4 w-4" />
                Cancel Edit
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={(e) => void handleTaskSubmit(e)} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Subject
                </label>
                <select
                  value={subjectId}
                  onChange={(e) => handleSubjectChange(e.target.value as NeetSubjectId)}
                  className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm text-[#171717] focus:border-[#F97316] focus:outline-none"
                >
                  {DEFAULT_NEET_2027_PROFILE.subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Chapter (optional)
                </label>
                <select
                  value={chapterId}
                  onChange={(e) => {
                    setChapterId(e.target.value);
                    setTopicId("");
                  }}
                  className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm text-[#171717] focus:border-[#F97316] focus:outline-none"
                >
                  <option value="">All / General</option>
                  {subjectChapters.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Topic (optional)
                </label>
                <select
                  value={topicId}
                  onChange={(e) => setTopicId(e.target.value)}
                  disabled={chapterTopics.length === 0}
                  className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm text-[#171717] disabled:bg-neutral-50 disabled:text-neutral-400 focus:border-[#F97316] focus:outline-none"
                >
                  <option value="">Select topic...</option>
                  {chapterTopics.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Task Type
                </label>
                <select
                  value={taskType}
                  onChange={(e) => setTaskType(e.target.value as StudyTask["taskType"])}
                  className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm text-[#171717] focus:border-[#F97316] focus:outline-none"
                >
                  {TASK_TYPE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Task Description
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Read NCERT Ch. 4 + solve 35 PYQ-style MCQs"
                  className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3.5 text-sm text-[#171717] placeholder:text-neutral-400 focus:border-[#F97316] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Duration (mins) & Priority
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    min={5}
                    max={600}
                    step={5}
                    value={estimatedMinutes}
                    onChange={(e) => setEstimatedMinutes(Number(e.target.value))}
                    className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm text-[#171717] focus:border-[#F97316] focus:outline-none"
                  />
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as TaskPriority)}
                    className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-2 text-sm text-[#171717] focus:border-[#F97316] focus:outline-none"
                  >
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Planned Date (IST)
                </label>
                <input
                  type="date"
                  value={plannedDateIST}
                  onChange={(e) => setPlannedDateIST(e.target.value)}
                  className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm text-[#171717] focus:border-[#F97316] focus:outline-none"
                />
              </div>
            </div>

            {taskError && <p className="text-xs font-medium text-red-600">{taskError}</p>}

            <div className="flex justify-end">
              <Button type="submit" variant="flame" disabled={taskSaving}>
                <Plus className="h-4 w-4" />
                {editingTaskId ? "Update Task" : "Add to Planner"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Suggested Revisions from Revision Engine */}
      {suggestedRevisions.length > 0 && (
        <Card className="border-orange-200/80 bg-[#FFF7ED]/70">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Flame className="h-4 w-4 text-[#F97316]" />
              Suggested Revisions Due from Revision Engine ({suggestedRevisions.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {suggestedRevisions.slice(0, 6).map((rev) => (
              <button
                key={rev.id}
                type="button"
                onClick={() => void handleAddRevisionToToday(rev)}
                className="inline-flex items-center gap-2 rounded-xl border border-orange-200 bg-white px-3 py-2 text-xs font-medium text-[#171717] hover:border-[#F97316]"
              >
                <Plus className="h-3.5 w-3.5 text-[#F97316]" />
                <span>{rev.topicTitle}</span>
              </button>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Task Schedule Tabs + List */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: "today", label: "Today", count: taskBuckets.today.length },
                { key: "tomorrow", label: "Tomorrow", count: taskBuckets.tomorrow.length },
                { key: "upcoming", label: "Upcoming", count: taskBuckets.upcoming.length },
                { key: "overdue", label: "Overdue", count: taskBuckets.overdue.length },
                { key: "completed", label: "Completed", count: taskBuckets.completed.length },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors",
                  activeTab === tab.key
                    ? "bg-[#171717] text-white"
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200/70"
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px]",
                    activeTab === tab.key
                      ? "bg-white/20 text-white"
                      : tab.key === "overdue" && tab.count > 0
                        ? "bg-orange-100 text-orange-700"
                        : "bg-white text-neutral-600"
                  )}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </CardHeader>

        <CardContent>
          {visibleTasks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-neutral-200 bg-[#FAFAFA] py-10 text-center">
              <CalendarDays className="mx-auto h-7 w-7 text-neutral-400" />
              <p className="mt-2.5 text-sm font-semibold text-[#171717]">
                No tasks in &ldquo;{activeTab}&rdquo;
              </p>
              <p className="mt-1 text-xs text-neutral-500">
                Add a task above to build a flexible schedule that fits your day.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {visibleTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex flex-col gap-3 rounded-2xl border border-neutral-200/80 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <button
                      type="button"
                      onClick={() => firebaseUser && void toggleStudyTaskCompleted(firebaseUser.uid, task)}
                      className="mt-0.5 shrink-0 text-neutral-400 hover:text-[#F97316]"
                      aria-label={task.completed ? "Mark incomplete" : "Mark completed"}
                    >
                      {task.completed ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                      ) : (
                        <Circle className="h-5 w-5" />
                      )}
                    </button>
                    <div className="min-w-0">
                      <p
                        className={cn(
                          "text-sm font-semibold",
                          task.completed
                            ? "line-through text-neutral-400"
                            : "text-[#171717]"
                        )}
                      >
                        {task.title}
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px] text-neutral-500">
                        <Badge variant="ivory" className="capitalize">
                          {task.subjectId}
                        </Badge>
                        <Badge variant="outline">
                          <Clock className="h-3 w-3" />
                          {task.estimatedMinutes}m
                        </Badge>
                        <Badge
                          variant={task.priority === "high" ? "flame" : "subtle"}
                          className="capitalize"
                        >
                          {task.priority}
                        </Badge>
                        <span>{formatISTDateKeyReadable(task.plannedDateIST)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => startEditTask(task)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 hover:text-[#171717]"
                      aria-label="Edit task"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        firebaseUser && void deleteStudyTask(firebaseUser.uid, task.id)
                      }
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 hover:bg-red-50 hover:text-red-600"
                      aria-label="Delete task"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Subject-Wise Study Distribution + Weekly/Monthly Goals */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Subject-Wise Study Distribution */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Subject-Wise Study Distribution</CardTitle>
            <CardDescription>Computed from your completed planner tasks.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {studyMetrics.completedMinutesTotal === 0 ? (
              <p className="text-xs text-neutral-500 py-4">
                Complete tasks in your planner to see real subject-wise study hours here.
              </p>
            ) : (
              DEFAULT_NEET_2027_PROFILE.subjects.map((s) => {
                const mins = studyMetrics.subjectMinutes[s.id];
                const pct = Math.round((mins / studyMetrics.completedMinutesTotal) * 100);
                return (
                  <div key={s.id} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#171717]">{s.name}</span>
                      <span className="text-neutral-500">
                        {(mins / 60).toFixed(1)}h ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-100">
                      <div
                        className="h-full rounded-full bg-flame-gradient"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </CardContent>
        </Card>

        {/* Weekly & Monthly Goals Manager */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Target className="h-4 w-4 text-[#F97316]" />
              Weekly Plans & Monthly Targets
            </CardTitle>
            <CardDescription>
              Set concrete hour or syllabus targets and track your real progress.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <form
              onSubmit={(e) => void handleGoalSubmit(e)}
              className="grid gap-2.5 sm:grid-cols-12"
            >
              <select
                value={goalPeriod}
                onChange={(e) => setGoalPeriod(e.target.value as "weekly" | "monthly")}
                className="sm:col-span-3 h-10 rounded-xl border border-neutral-200 bg-white px-3 text-xs font-semibold text-[#171717]"
              >
                <option value="weekly">Weekly Goal</option>
                <option value="monthly">Monthly Target</option>
              </select>
              <input
                type="text"
                required
                value={goalTitle}
                onChange={(e) => setGoalTitle(e.target.value)}
                placeholder="e.g., Finish Mechanics + NCERT Human Physiology"
                className="sm:col-span-5 h-10 rounded-xl border border-neutral-200 bg-white px-3 text-xs text-[#171717]"
              />
              <input
                type="number"
                min={1}
                max={500}
                value={goalTargetHours}
                onChange={(e) => setGoalTargetHours(Number(e.target.value))}
                title="Target study hours"
                className="sm:col-span-2 h-10 rounded-xl border border-neutral-200 bg-white px-3 text-xs text-[#171717]"
              />
              <Button
                type="submit"
                variant="flame"
                size="sm"
                className="sm:col-span-2 h-10"
                disabled={goalSaving}
              >
                Add Goal
              </Button>
            </form>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { heading: "Weekly Goals", items: weeklyGoals },
                { heading: "Monthly Targets", items: monthlyGoals },
              ].map((group) => (
                <div key={group.heading} className="space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                    {group.heading} ({group.items.length})
                  </p>
                  {group.items.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-neutral-200 p-3.5 text-xs text-neutral-500">
                      No {group.heading.toLowerCase()} created yet.
                    </p>
                  ) : (
                    group.items.map((g) => {
                      const pct = Math.min(
                        100,
                        Math.round((g.completedHours / Math.max(1, g.targetHours)) * 100)
                      );
                      return (
                        <div
                          key={g.id}
                          className="rounded-xl border border-neutral-200/80 bg-[#FAFAFA] p-3 space-y-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                firebaseUser && void toggleGoalCompleted(firebaseUser.uid, g)
                              }
                              className="text-left text-xs font-semibold text-[#171717] hover:text-[#F97316]"
                            >
                              {g.completed ? "✓ " : ""}
                              {g.title}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                firebaseUser && void deleteStudyGoal(firebaseUser.uid, g.id)
                              }
                              className="text-neutral-400 hover:text-red-600"
                              aria-label="Delete goal"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
                            <div
                              className="h-full rounded-full bg-flame-gradient"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <div className="flex items-center justify-between text-[11px] text-neutral-500">
                            <span>
                              {g.completedHours}h / {g.targetHours}h ({pct}%)
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                firebaseUser && void updateGoalProgress(firebaseUser.uid, g, 1)
                              }
                              className="font-semibold text-[#F97316] hover:underline"
                            >
                              +1 hr
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
