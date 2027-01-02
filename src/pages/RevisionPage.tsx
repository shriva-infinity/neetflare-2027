import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  CalendarClock,
  Crown,
  CheckCircle2,
  Flame,
  Info,
  Library,
  Plus,
  RefreshCw,
  Trash2,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { DEFAULT_NEET_2027_PROFILE, type NeetSubjectId } from "@/config/examProfile";
import { BUSINESS_CONFIG, FREE_DEMO_CHAPTER_IDS, FREE_DEMO_LIMITS } from "@/config/businessConfig";
import { getAllSyllabusTopics } from "@/data/neetSyllabus";
import { formatISTDateKeyReadable, getTodayISTKey } from "@/lib/dateIST";
import {
  buildPhaseCFinalCalendar,
  computeRevisionStreakIST,
  getActivePhaseGuidance,
  PHASE_A_INTERVAL_LABELS,
} from "@/lib/revisionEngine";
import {
  enrollTopicInRevisionEngine,
  removeRevisionItem,
  rescheduleRevisionItem,
  submitRevisionFeedback,
  subscribeToRevisionItems,
} from "@/services/revisionService";
import type { RevisionDifficultyFeedback, RevisionItem } from "@/types/firestore";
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

type RevisionTab = "attention" | "today" | "overdue" | "upcoming" | "weak" | "completed";

export function RevisionPage() {
  const { firebaseUser, effectiveSubscriptionStatus, isAdmin } = useAuth();
  const hasFullAccess = isAdmin || effectiveSubscriptionStatus === "active";
  const todayIST = getTodayISTKey();
  const allTopics = useMemo(() => getAllSyllabusTopics(), []);

  const [items, setItems] = useState<RevisionItem[]>([]);
  const [activeTab, setActiveTab] = useState<RevisionTab>("attention");
  const [selectedSubject, setSelectedSubject] = useState<NeetSubjectId>("physics");
  const [selectedTopicId, setSelectedTopicId] = useState<string>("");
  const [startDateIST, setStartDateIST] = useState<string>(todayIST);
  const [enrolling, setEnrolling] = useState(false);
  const [bannerMessage, setBannerMessage] = useState<string | null>(null);
  const [rescheduleTargetId, setRescheduleTargetId] = useState<string | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState<string>(todayIST);

  useEffect(() => {
    if (!firebaseUser) return;
    return subscribeToRevisionItems(firebaseUser.uid, setItems);
  }, [firebaseUser]);

  const subjectTopics = useMemo(
    () =>
      allTopics.filter(
        (t) =>
          t.subjectId === selectedSubject &&
          (hasFullAccess || FREE_DEMO_CHAPTER_IDS.has(t.chapterId))
      ),
    [allTopics, selectedSubject, hasFullAccess]
  );

  const phaseGuidance = useMemo(
    () => getActivePhaseGuidance(DEFAULT_NEET_2027_PROFILE, todayIST),
    [todayIST]
  );

  const phaseCCalendar = useMemo(() => {
    if (
      DEFAULT_NEET_2027_PROFILE.isOfficialDateConfirmed &&
      DEFAULT_NEET_2027_PROFILE.targetExamDate
    ) {
      return buildPhaseCFinalCalendar(DEFAULT_NEET_2027_PROFILE.targetExamDate);
    }
    return null;
  }, []);

  const buckets = useMemo(() => {
    const overdue = items.filter((i) => i.nextReviewDateIST < todayIST);
    const dueToday = items.filter((i) => i.nextReviewDateIST === todayIST);
    const upcoming = items.filter((i) => i.nextReviewDateIST > todayIST);
    const weak = items.filter((i) => i.isWeakTopic || i.lastFeedback === "difficult");
    const completed = items.filter((i) => i.completedCount > 0);
    const attentionIds = new Set<string>();
    const attention: RevisionItem[] = [];
    for (const i of [...overdue, ...dueToday, ...weak]) {
      if (!attentionIds.has(i.id)) {
        attentionIds.add(i.id);
        attention.push(i);
      }
    }
    return { attention, today: dueToday, overdue, upcoming, weak, completed };
  }, [items, todayIST]);

  const streak = useMemo(() => computeRevisionStreakIST(items, todayIST), [items, todayIST]);

  const subjectRevisionCompletion = useMemo(() => {
    return DEFAULT_NEET_2027_PROFILE.subjects.map((subj) => {
      const subjItems = items.filter((i) => i.subjectId === subj.id);
      const totalEnrolled = subjItems.length;
      const revisedAtLeastOnce = subjItems.filter((i) => i.completedCount > 0).length;
      const pct = totalEnrolled > 0 ? Math.round((revisedAtLeastOnce / totalEnrolled) * 100) : 0;
      return { ...subj, totalEnrolled, revisedAtLeastOnce, pct };
    });
  }, [items]);

  async function handleEnroll(e: FormEvent) {
    e.preventDefault();
    if (!firebaseUser) return;
    const topic = subjectTopics.find((t) => t.id === selectedTopicId) || subjectTopics[0];
    if (!topic) return;

    if (!hasFullAccess && items.length >= FREE_DEMO_LIMITS.maxRevisionTopics) {
      setBannerMessage(
        `Free Demo allows up to ${FREE_DEMO_LIMITS.maxRevisionTopics} revision topics. Upgrade to ${BUSINESS_CONFIG.subscription.formattedPrice} Premium (6 months) to schedule all 246 NEET topics.`
      );
      return;
    }
    setEnrolling(true);
    setBannerMessage(null);
    try {
      const res = await enrollTopicInRevisionEngine(firebaseUser.uid, topic, startDateIST);
      if (res.alreadyExists) {
        setBannerMessage(
          `"${topic.title}" is already in your revision engine (duplicate scheduling prevented).`
        );
      } else {
        setBannerMessage(
          `Scheduled "${topic.title}" starting D0 (${formatISTDateKeyReadable(startDateIST)}).`
        );
      }
    } finally {
      setEnrolling(false);
    }
  }

  async function handleFeedback(item: RevisionItem, feedback: RevisionDifficultyFeedback) {
    if (!firebaseUser) return;
    const res = await submitRevisionFeedback(firebaseUser.uid, item, feedback);
    setBannerMessage(`${item.topicTitle}: ${res.feedbackSummary}`);
  }

  async function handleRescheduleSave(itemId: string) {
    if (!firebaseUser) return;
    await rescheduleRevisionItem(firebaseUser.uid, itemId, rescheduleDate);
    setRescheduleTargetId(null);
    setBannerMessage(`Revision rescheduled to ${formatISTDateKeyReadable(rescheduleDate)} (IST).`);
  }

  const visibleItems = buckets[activeTab];

  return (
    <div className="space-y-6 max-w-full overflow-x-hidden">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="flame">Phase {phaseGuidance.phase} Active</Badge>
            <Badge variant="outline">Asia/Kolkata (IST)</Badge>
          </div>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
            NEET 2027 Adaptive Revision Engine
          </h1>
          <p className="mt-1 text-sm text-neutral-600">{phaseGuidance.strategy}</p>
        </div>
        <div className="rounded-2xl border border-orange-200/80 bg-[#FFF7ED] px-4 py-2.5 text-xs">
          <span className="text-neutral-600">Revision Streak: </span>
          <strong className="text-[#C2410C] font-bold">{streak} day{streak === 1 ? "" : "s"}</strong>
        </div>
      </div>

      {!hasFullAccess && (
        <div className="flex flex-col gap-2.5 rounded-2xl border border-orange-200 bg-[#FFF7ED] p-3.5 sm:flex-row sm:items-center sm:justify-between text-xs">
          <span className="text-neutral-700">
            <strong className="text-[#171717]">Free Demo Revision Engine:</strong> Up to{" "}
            {FREE_DEMO_LIMITS.maxRevisionTopics} topics ({items.length}/
            {FREE_DEMO_LIMITS.maxRevisionTopics}) from 8 demo chapters unlocked.
          </span>
          <Link
            to="/app/upgrade"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#171717] px-3.5 py-2 font-bold text-white hover:bg-neutral-800"
          >
            <Crown className="h-3.5 w-3.5 text-[#FBBF24]" />
            Unlock All 246 Topics ({BUSINESS_CONFIG.subscription.formattedPrice})
          </Link>
        </div>
      )}

      {/* Top Metrics */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-semibold uppercase">Due Today</CardDescription>
            <CardTitle className="text-3xl">{buckets.today.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-semibold uppercase">Overdue</CardDescription>
            <CardTitle className="text-3xl text-[#F97316]">{buckets.overdue.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-semibold uppercase">Weak / Difficult</CardDescription>
            <CardTitle className="text-3xl">{buckets.weak.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-semibold uppercase">Completed Reviews</CardDescription>
            <CardTitle className="text-3xl">
              {items.reduce((sum, i) => sum + i.completedCount, 0)}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Enroll Topic Form */}
      <Card className="overflow-hidden">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Generate Spaced Revision Schedule for a Topic</CardTitle>
          <CardDescription>
            Starts at D0 (same-day recall) and adapts across D1, D3, D7, D15, D30, and D45 based on
            your recall feedback. Duplicate topics are automatically blocked.
          </CardDescription>
        </CardHeader>
        <CardContent className="min-w-0">
          <form
            onSubmit={(e) => void handleEnroll(e)}
            className="flex flex-col gap-2.5 sm:grid sm:grid-cols-12 min-w-0"
          >
            <div className="grid grid-cols-2 gap-2.5 sm:contents">
              <select
                value={selectedSubject}
                onChange={(e) => {
                  setSelectedSubject(e.target.value as NeetSubjectId);
                  setSelectedTopicId("");
                }}
                aria-label="Select subject"
                className="w-full min-w-0 max-w-full truncate sm:col-span-3 h-10 rounded-xl border border-neutral-200 bg-white px-2.5 text-xs sm:text-sm text-[#171717]"
              >
                {DEFAULT_NEET_2027_PROFILE.subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>

              <input
                type="date"
                value={startDateIST}
                onChange={(e) => setStartDateIST(e.target.value)}
                aria-label="Start date"
                className="w-full min-w-0 max-w-full sm:col-span-2 sm:order-3 h-10 rounded-xl border border-neutral-200 bg-white px-2.5 text-xs sm:text-sm text-[#171717]"
              />
            </div>

            <div className="w-full min-w-0 overflow-hidden sm:col-span-5 sm:order-2">
              <select
                value={selectedTopicId || subjectTopics[0]?.id || ""}
                onChange={(e) => setSelectedTopicId(e.target.value)}
                aria-label="Select topic"
                className="w-full min-w-0 max-w-full truncate h-10 rounded-xl border border-neutral-200 bg-white px-2.5 text-xs sm:text-sm text-[#171717]"
              >
                {subjectTopics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title.length > 44 ? `${t.title.slice(0, 43)}…` : t.title}
                  </option>
                ))}
              </select>
            </div>

            <Button
              type="submit"
              variant="flame"
              className="w-full sm:col-span-2 sm:order-4 h-10"
              disabled={enrolling}
            >
              <Plus className="h-4 w-4 shrink-0" />
              Schedule
            </Button>
          </form>

          {bannerMessage && (
            <div className="mt-3 rounded-xl border border-orange-200 bg-[#FFF7ED] px-3.5 py-2.5 text-xs font-medium text-[#171717] flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F97316]" />
              <span>{bannerMessage}</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Revision Queue Tabs */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: "attention", label: "Needs Attention", count: buckets.attention.length },
                { key: "today", label: "Due Today", count: buckets.today.length },
                { key: "overdue", label: "Overdue", count: buckets.overdue.length },
                { key: "upcoming", label: "Upcoming", count: buckets.upcoming.length },
                { key: "weak", label: "Difficult / Weak", count: buckets.weak.length },
                { key: "completed", label: "Reviewed", count: buckets.completed.length },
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
                    activeTab === tab.key ? "bg-white/20 text-white" : "bg-white text-neutral-600"
                  )}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </CardHeader>

        <CardContent>
          {visibleItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-neutral-200 bg-[#FAFAFA] py-10 text-center">
              <Flame className="mx-auto h-7 w-7 text-neutral-400" />
              <p className="mt-2.5 text-sm font-semibold text-[#171717]">
                No revision items in this view
              </p>
              <p className="mt-1 text-xs text-neutral-500">
                Schedule a topic above to generate its adaptive D0 → D45 recall timeline.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {visibleItems.map((item) => {
                const isOverdue = item.nextReviewDateIST < todayIST;
                const isDueToday = item.nextReviewDateIST === todayIST;
                const intervalLabel =
                  PHASE_A_INTERVAL_LABELS[item.intervalStepIndex] ?? "Adaptive Review";

                return (
                  <div
                    key={item.id}
                    className={cn(
                      "rounded-2xl border p-4 space-y-3 bg-white",
                      isOverdue ? "border-orange-300 bg-[#FFF7ED]/30" : "border-neutral-200/80"
                    )}
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Badge variant="ivory" className="capitalize">
                            {item.subjectId}
                          </Badge>
                          <Badge variant="outline">{intervalLabel}</Badge>
                          {isOverdue && <Badge variant="flame">Overdue</Badge>}
                          {isDueToday && <Badge variant="charcoal">Due Today</Badge>}
                          {item.isWeakTopic && (
                            <Badge variant="outline" className="border-red-300 text-red-700 bg-red-50">
                              <AlertTriangle className="h-3 w-3" />
                              Weak Topic
                            </Badge>
                          )}
                        </div>
                        <h3 className="mt-2 font-display text-sm font-bold text-[#171717] break-words">
                          {item.topicTitle}
                        </h3>
                        <p className="mt-0.5 text-xs text-neutral-500">
                          Next review: <strong>{formatISTDateKeyReadable(item.nextReviewDateIST)}</strong>{" "}
                          (IST) · Completed {item.completedCount} time
                          {item.completedCount === 1 ? "" : "s"}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setRescheduleTargetId(
                              rescheduleTargetId === item.id ? null : item.id
                            );
                            setRescheduleDate(item.nextReviewDateIST);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 px-2.5 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
                        >
                          <RefreshCw className="h-3.5 w-3.5" />
                          Reschedule
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            firebaseUser && void removeRevisionItem(firebaseUser.uid, item.id)
                          }
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-400 hover:bg-red-50 hover:text-red-600"
                          aria-label="Remove revision item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {/* Optional Reschedule Drawer */}
                    {rescheduleTargetId === item.id && (
                      <div className="flex flex-wrap items-center gap-2 rounded-xl bg-neutral-50 p-3 border border-neutral-200/80">
                        <span className="text-xs font-semibold text-neutral-700">
                          Move to IST Date:
                        </span>
                        <input
                          type="date"
                          value={rescheduleDate}
                          onChange={(e) => setRescheduleDate(e.target.value)}
                          className="h-9 rounded-lg border border-neutral-200 bg-white px-2.5 text-xs"
                        />
                        <Button
                          type="button"
                          variant="default"
                          size="sm"
                          onClick={() => void handleRescheduleSave(item.id)}
                        >
                          Save Date
                        </Button>
                      </div>
                    )}

                    {/* Adaptive Feedback Bar */}
                    <div className="flex flex-col gap-2.5 border-t border-neutral-100 pt-3 sm:flex-row sm:items-center sm:justify-between">
                      <span className="text-xs font-semibold text-neutral-600">
                        Finished revising? Rate your recall:
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => void handleFeedback(item, "difficult")}
                          className="rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                        >
                          Difficult (+1d & Flag Weak)
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleFeedback(item, "average")}
                          className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100"
                        >
                          Average (Standard)
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleFeedback(item, "easy")}
                          className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                        >
                          Easy (Next Interval)
                        </button>
                        {item.isWeakTopic && (
                          <Link
                            to="/app/questions"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#F97316] hover:underline ml-1"
                          >
                            <Library className="h-3.5 w-3.5" />
                            Practice MCQs
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Subject-Wise Revision Completion & Phase C Readiness */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Subject-Wise Revision Completion</CardTitle>
            <CardDescription>Topics enrolled & revised at least once.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {subjectRevisionCompletion.map((s) => (
              <div key={s.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#171717]">{s.name}</span>
                  <span className="text-neutral-500">
                    {s.revisedAtLeastOnce}/{s.totalEnrolled} revised ({s.pct}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-100">
                  <div
                    className="h-full rounded-full bg-flame-gradient"
                    style={{ width: `${s.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <CalendarClock className="h-4 w-4 text-[#F97316]" />
              Phase B & C Exam-Date Calendar
            </CardTitle>
            <CardDescription>
              Backwards-calculated final blocks activate automatically once NTA confirms the
              official NEET UG 2027 date.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {phaseCCalendar ? (
              <div className="space-y-2.5">
                {phaseCCalendar.map((blk) => (
                  <div
                    key={blk.daysBeforeExam}
                    className="rounded-xl border border-neutral-200/80 bg-[#FAFAFA] p-3 text-xs"
                  >
                    <p className="font-bold text-[#171717]">
                      {blk.daysBeforeExam}: {blk.blockTitle}
                    </p>
                    <p className="mt-0.5 text-neutral-600">{blk.focus}</p>
                    <p className="mt-1 text-[11px] text-[#C2410C]">{blk.restNote}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-orange-200/80 bg-[#FFF7ED] p-4 text-xs text-neutral-700 space-y-2">
                <p className="font-semibold text-[#171717] flex items-center gap-1.5">
                  <Info className="h-4 w-4 text-[#F97316]" />
                  {DEFAULT_NEET_2027_PROFILE.unconfirmedDateNotice}
                </p>
                <p className="leading-relaxed">
                  Planning windows (90+, 61–90, 31–60, 15–30, final 14 days) and backwards-calculated
                  Phase C NCERT, formula, weak-topic, and rest-buffer blocks are built and ready to
                  activate as soon as the administrator enters NTA&apos;s confirmed 2027 date.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
