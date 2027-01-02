import { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  BookOpen,
  Crown,
  Lock,
  ChevronDown,
  ChevronRight,
  Flame,
  Info,
  Library,
  Loader2,
  Search,
  Sparkles,
} from "lucide-react";
import { DEFAULT_NEET_2027_PROFILE, type NeetSubjectId } from "@/config/examProfile";
import { BUSINESS_CONFIG, FREE_DEMO_CHAPTER_IDS } from "@/config/businessConfig";
import {
  getTopicsBySubject,
  NEET_2027_SYLLABUS_BASELINE,
} from "@/data/neetSyllabus";
import { useAuth } from "@/contexts/AuthContext";
import {
  MASTERY_STATUS_OPTIONS,
  saveTopicMasteryStatus,
  subscribeToTopicProgress,
} from "@/services/topicProgressService";
import type { TopicMasteryStatus, TopicProgressRecord } from "@/types/firestore";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn, formatISTDate } from "@/lib/utils";

const VALID_SUBJECTS: NeetSubjectId[] = ["physics", "chemistry", "botany", "zoology"];

export function SubjectsPage() {
  const { firebaseUser, effectiveSubscriptionStatus, isAdmin } = useAuth();
  const hasFullAccess = isAdmin || effectiveSubscriptionStatus === "active";
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSubject = searchParams.get("subject") as NeetSubjectId | null;

  const [activeSubject, setActiveSubject] = useState<NeetSubjectId>(
    initialSubject && VALID_SUBJECTS.includes(initialSubject) ? initialSubject : "physics"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<TopicMasteryStatus | "all">("all");
  const [progressMap, setProgressMap] = useState<Record<string, TopicProgressRecord>>({});
  const [loading, setLoading] = useState(true);
  const [savingTopicId, setSavingTopicId] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [collapsedUnits, setCollapsedUnits] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!firebaseUser) return;
    setLoading(true);
    const unsub = subscribeToTopicProgress(
      firebaseUser.uid,
      (records) => {
        setProgressMap(records);
        setLoading(false);
      },
      () => {
        setLoading(false);
      }
    );
    return unsub;
  }, [firebaseUser]);

  function handleSelectSubject(subjectId: NeetSubjectId) {
    setActiveSubject(subjectId);
    setSearchParams({ subject: subjectId }, { replace: true });
  }

  function toggleUnit(unitId: string) {
    setCollapsedUnits((prev) => ({ ...prev, [unitId]: !prev[unitId] }));
  }

  async function handleStatusChange(
    topicId: string,
    subjectId: NeetSubjectId,
    chapterId: string,
    nextStatus: TopicMasteryStatus
  ) {
    if (!firebaseUser) return;
    setSaveError(null);
    setSavingTopicId(topicId);
    try {
      await saveTopicMasteryStatus({
        uid: firebaseUser.uid,
        topicId,
        subjectId,
        chapterId,
        status: nextStatus,
        existing: progressMap[topicId],
      });
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Could not save topic status.");
    } finally {
      setSavingTopicId(null);
    }
  }

  const subjectStats = useMemo(() => {
    return DEFAULT_NEET_2027_PROFILE.subjects.map((subj) => {
      const topics = getTopicsBySubject(subj.id);
      const total = topics.length;
      const done = topics.filter((t) => {
        const st = progressMap[t.id]?.status;
        return st === "completed" || st === "mastered";
      }).length;
      const mastered = topics.filter((t) => progressMap[t.id]?.status === "mastered").length;
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      return { ...subj, total, done, mastered, pct };
    });
  }, [progressMap]);

  const filteredUnits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NEET_2027_SYLLABUS_BASELINE.units
      .filter((u) => u.subjectId === activeSubject)
      .map((unit) => {
        const chapters = unit.chapters
          .map((ch) => {
            const topics = ch.topics.filter((t) => {
              const currentStatus: TopicMasteryStatus =
                progressMap[t.id]?.status ?? "not_started";
              const matchesStatus =
                statusFilter === "all" || currentStatus === statusFilter;
              const matchesQuery =
                !q ||
                t.title.toLowerCase().includes(q) ||
                ch.title.toLowerCase().includes(q) ||
                unit.title.toLowerCase().includes(q) ||
                t.subtopics.some((s) => s.toLowerCase().includes(q));
              return matchesStatus && matchesQuery;
            });
            return { ...ch, topics };
          })
          .filter((ch) => ch.topics.length > 0);
        return { ...unit, chapters };
      })
      .filter((u) => u.chapters.length > 0);
  }, [activeSubject, progressMap, searchQuery, statusFilter]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="ivory">{NEET_2027_SYLLABUS_BASELINE.version}</Badge>
          </div>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
            NEET 2027 Syllabus & Mastery Tracker
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            Track Physics, Chemistry, Botany, and Zoology topic by topic. Progress syncs live to
            your account.
          </p>
        </div>
      </div>

      {!hasFullAccess && (
        <div className="flex flex-col gap-3 rounded-2xl border border-orange-200 bg-[#FFF7ED] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5 text-xs text-neutral-700">
            <Crown className="h-4 w-4 shrink-0 text-[#F97316] mt-0.5" />
            <div>
              <p className="font-bold text-[#171717]">
                Free Demo Mode · 8 of 82 Chapters Unlocked (~10% Preview)
              </p>
              <p className="mt-0.5">
                Try the first 2 chapters of every subject free. Upgrade for{" "}
                <strong>{BUSINESS_CONFIG.subscription.formattedPrice} (6 months)</strong> to unlock
                all 82 chapters, 246 topics &amp; 701 subtopics.
              </p>
            </div>
          </div>
          <Link
            to="/app/upgrade"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#171717] px-4 py-2 text-xs font-bold text-white hover:bg-neutral-800"
          >
            <Crown className="h-3.5 w-3.5 text-[#FBBF24]" />
            Unlock All ({BUSINESS_CONFIG.subscription.formattedPrice})
          </Link>
        </div>
      )}

      {/* Subject Selector Cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {subjectStats.map((subj) => {
          const isActive = activeSubject === subj.id;
          return (
            <button
              key={subj.id}
              type="button"
              onClick={() => handleSelectSubject(subj.id)}
              className={cn(
                "text-left rounded-2xl border p-4 transition-all bg-white",
                isActive
                  ? "border-[#F97316] ring-2 ring-[#F97316]/20 shadow-soft"
                  : "border-neutral-200/80 hover:border-neutral-300"
              )}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-[#171717]">
                  {subj.name}
                </span>
                <span className="text-xs font-bold text-[#F97316]">{subj.pct}%</span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
                <div
                  className="h-full rounded-full bg-flame-gradient transition-all duration-300"
                  style={{ width: `${subj.pct}%` }}
                />
              </div>
              <p className="mt-2 text-[11px] text-neutral-500">
                {subj.done}/{subj.total} done · {subj.mastered} mastered
              </p>
            </button>
          );
        })}
      </div>

      {/* Search & Status Filters */}
      <Card>
        <CardContent className="p-4 space-y-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${activeSubject} chapters, topics, or subtopics...`}
              className="h-11 w-full rounded-xl border border-neutral-200 bg-[#FAFAFA] pl-10 pr-4 text-sm text-[#171717] placeholder:text-neutral-400 focus:border-[#F97316] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setStatusFilter("all")}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-semibold border transition-colors",
                statusFilter === "all"
                  ? "bg-[#171717] text-white border-[#171717]"
                  : "bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-50"
              )}
            >
              All Topics
            </button>
            {MASTERY_STATUS_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setStatusFilter(opt.value)}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold border transition-colors",
                  statusFilter === opt.value
                    ? "bg-[#FFF7ED] text-[#C2410C] border-[#F97316]"
                    : "bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-50"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {saveError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
          {saveError}
        </div>
      )}

      {/* Units → Chapters → Topics Tree */}
      {loading ? (
        <div className="flex items-center justify-center py-16 text-sm text-neutral-500 gap-2">
          <Loader2 className="h-4 w-4 animate-spin text-[#F97316]" />
          <span>Loading your syllabus progress...</span>
        </div>
      ) : filteredUnits.length === 0 ? (
        <Card className="border-dashed border-neutral-300">
          <CardContent className="py-12 text-center">
            <BookOpen className="mx-auto h-8 w-8 text-neutral-400" />
            <p className="mt-3 font-display text-base font-bold text-[#171717]">
              No matching topics found
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              Try clearing your search or selecting &ldquo;All Topics&rdquo;.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredUnits.map((unit) => {
            const isCollapsed = !!collapsedUnits[unit.id];
            return (
              <Card key={unit.id} className="overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleUnit(unit.id)}
                  className="flex w-full items-center justify-between bg-[#FAFAFA] px-5 py-4 text-left border-b border-neutral-100 hover:bg-neutral-100/70 transition-colors"
                >
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#F97316]">
                      Unit {unit.unitNumber}
                    </p>
                    <h2 className="font-display text-base font-bold text-[#171717]">
                      {unit.title}
                    </h2>
                  </div>
                  {isCollapsed ? (
                    <ChevronRight className="h-5 w-5 text-neutral-400 shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-neutral-400 shrink-0" />
                  )}
                </button>

                {!isCollapsed && (
                  <div className="divide-y divide-neutral-100">
                    {unit.chapters.map((chapter) => {
                      const isChapterUnlocked =
                        hasFullAccess || FREE_DEMO_CHAPTER_IDS.has(chapter.id);

                      if (!isChapterUnlocked) {
                        return (
                          <div
                            key={chapter.id}
                            className="p-4 sm:p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between bg-neutral-50/70"
                          >
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <Lock className="h-3.5 w-3.5 text-neutral-400 shrink-0" />
                                <h3 className="font-display text-sm font-bold text-neutral-600">
                                  {chapter.title}
                                </h3>
                                <Badge variant="outline">{chapter.classLevel}</Badge>
                                <Badge variant="subtle">Premium</Badge>
                              </div>
                              <p className="text-xs text-neutral-500">
                                {chapter.topics.length} structured topics · Unlock with{" "}
                                {BUSINESS_CONFIG.subscription.formattedPrice} Premium (6 months).
                              </p>
                            </div>
                            <Link
                              to="/app/upgrade"
                              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#F97316]/40 bg-white px-3.5 py-2 text-xs font-semibold text-[#C2410C] hover:bg-[#FFF7ED]"
                            >
                              <Crown className="h-3.5 w-3.5 text-[#F97316]" />
                              Unlock Chapter
                            </Link>
                          </div>
                        );
                      }

                      return (
                      <div key={chapter.id} className="p-5 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-display text-sm font-bold text-[#171717]">
                            {chapter.title}
                          </h3>
                          <Badge variant="outline">{chapter.classLevel}</Badge>
                        </div>

                        <div className="space-y-3">
                          {chapter.topics.map((topic) => {
                            const record = progressMap[topic.id];
                            const currentStatus: TopicMasteryStatus =
                              record?.status ?? "not_started";
                            const isSaving = savingTopicId === topic.id;

                            return (
                              <div
                                key={topic.id}
                                className="rounded-2xl border border-neutral-200/80 bg-white p-4 space-y-3"
                              >
                                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                                  <div className="space-y-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                      <p className="text-sm font-semibold text-[#171717]">
                                        {topic.title}
                                      </p>
                                      {topic.highYieldTag && (
                                        <span className="inline-flex items-center gap-1 rounded-md bg-[#FFF7ED] px-1.5 py-0.5 text-[10px] font-bold text-[#C2410C]">
                                          <Sparkles className="h-2.5 w-2.5" />
                                          High-Yield
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-xs text-neutral-500">
                                      {topic.ncertRef}
                                    </p>
                                  </div>

                                  {isSaving && (
                                    <span className="inline-flex items-center gap-1 text-xs text-[#F97316] font-medium">
                                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                      Saving...
                                    </span>
                                  )}
                                </div>

                                {/* Subtopics */}
                                <div className="flex flex-wrap gap-1.5">
                                  {topic.subtopics.map((sub) => (
                                    <span
                                      key={sub}
                                      className="rounded-lg bg-neutral-50 border border-neutral-200/70 px-2.5 py-1 text-[11px] text-neutral-700"
                                    >
                                      {sub}
                                    </span>
                                  ))}
                                </div>

                                {/* Mastery Status Controls */}
                                <div className="pt-1 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-neutral-100">
                                  <div className="flex flex-wrap gap-1.5">
                                    {MASTERY_STATUS_OPTIONS.map((opt) => {
                                      const selected = currentStatus === opt.value;
                                      return (
                                        <button
                                          key={opt.value}
                                          type="button"
                                          disabled={isSaving}
                                          onClick={() =>
                                            void handleStatusChange(
                                              topic.id,
                                              topic.subjectId,
                                              chapter.id,
                                              opt.value
                                            )
                                          }
                                          className={cn(
                                            "rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-all",
                                            selected
                                              ? `${opt.badgeClass} ring-1 ring-current`
                                              : "border-neutral-200 bg-white text-neutral-500 hover:bg-neutral-50 hover:text-[#171717]"
                                          )}
                                        >
                                          {opt.label}
                                        </button>
                                      );
                                    })}
                                  </div>

                                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-neutral-500">
                                    <span>
                                      {record?.lastRevisedAt
                                        ? `Updated ${formatISTDate(record.lastRevisedAt)}`
                                        : "No revision yet"}
                                    </span>
                                    <Link
                                      to="/app/revision"
                                      className="inline-flex items-center gap-1 font-semibold text-[#F97316] hover:underline"
                                    >
                                      <Flame className="h-3 w-3" />
                                      Revision
                                    </Link>
                                    <Link
                                      to="/app/questions"
                                      className="inline-flex items-center gap-1 font-semibold text-[#171717] hover:underline"
                                    >
                                      <Library className="h-3 w-3" />
                                      PYQs & MCQs
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                      );
                    })}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}

      {/* Syllabus Governance Note */}
      <div className="rounded-2xl border border-neutral-200/80 bg-white p-4 text-xs text-neutral-600 flex items-start gap-2.5">
        <Info className="h-4 w-4 shrink-0 text-[#F97316] mt-0.5" />
        <p className="leading-relaxed">
          {NEET_2027_SYLLABUS_BASELINE.sourceNote} Administrators can publish official updates
          immediately once NTA releases the NEET UG 2027 Information Bulletin.
        </p>
      </div>
    </div>
  );
}
