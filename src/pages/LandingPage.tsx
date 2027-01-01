import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  FileCheck2,
  Flame,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { NeetflareLogo } from "@/components/brand/NeetflareLogo";
import { ExamStatusBanner } from "@/components/layout/ExamStatusBanner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BUSINESS_CONFIG } from "@/config/businessConfig";
import { DEFAULT_NEET_2027_PROFILE } from "@/config/examProfile";

const FEATURES = [
  {
    icon: Flame,
    title: "3-Phase Adaptive Revision Engine",
    description:
      "Starts with D0, D1, D3, D7, D15, D30, and D45 spaced recall, transitions into cumulative subject consolidation, and calculates final revision blocks once NTA confirms the 2027 date.",
  },
  {
    icon: BookOpen,
    title: "Four-Subject NEET 2027 Structure",
    description:
      "Dedicated Physics, Chemistry, Botany, and Zoology tracks organised by Units, Chapters, Topics, and Subtopics with mastery states from Not Started to Mastered.",
  },
  {
    icon: FileCheck2,
    title: "Editable NEET 2027 Mock Simulator",
    description:
      "Full-length, subject-wise, chapter-wise, and custom timed tests with question palette, mark-for-review, auto-submit, incorrect-option explanations, and an error notebook.",
  },
  {
    icon: Sparkles,
    title: "Gemini AI Mentor (4 NEET Modes)",
    description:
      "SOLVE doubts step by step, TEACH concepts with NCERT alignment, generate original PRACTICE MCQs, and ANALYSE weak areas through protected server endpoints.",
  },
  {
    icon: Layers,
    title: "Verified PYQ Topic Mapping",
    description:
      "Maps historical exam concepts by subject, chapter, and topic without fabricating questions, inventing years, or mislabelling AI questions as official PYQs.",
  },
  {
    icon: BarChart3,
    title: "Honest Preparation Analytics",
    description:
      "Separates study hours, syllabus completion, revision completion, test accuracy, and true topic mastery—so time spent reading never disguises weak recall.",
  },
];

const REVISION_PHASES = [
  {
    phase: "Phase A",
    title: "Learning & Initial Spaced Revision",
    points: [
      "Default D0 → D1 → D3 → D7 → D15 → D30 → D45 recall intervals",
      "Adaptive feedback after every session: Difficult, Average, or Easy",
      "Difficult ratings pull review dates closer and flag weak topics",
    ],
  },
  {
    phase: "Phase B",
    title: "Consolidation & Cumulative Revision",
    points: [
      "Configurable windows: 90+ days, 61–90, 31–60, 15–30, and final 14 days",
      "Balances NCERT Biology, Physics formulas, Chemistry reactions, and error logs",
      "Never abandons unfinished syllabus chapters automatically",
    ],
  },
  {
    phase: "Phase C",
    title: "Backwards-Calculated Final Calendar",
    points: [
      "Activates automatically once NTA confirms the official NEET UG 2027 date",
      "Schedules NCERT, formula, weak-topic, and mock-analysis blocks with rest & buffer",
      "All dates anchored accurately to Asia/Kolkata (IST)",
    ],
  },
];

export function LandingPage() {
  const exam = DEFAULT_NEET_2027_PROFILE;

  return (
    <div className="min-h-screen bg-white text-[#171717] flex flex-col">
      <ExamStatusBanner />

      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" aria-label="NEETFLARE Home">
            <NeetflareLogo />
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-600">
            <a href="#features" className="hover:text-[#171717] transition-colors">
              Features
            </a>
            <a href="#revision" className="hover:text-[#171717] transition-colors">
              Revision Engine
            </a>
            <a href="#exam-profile" className="hover:text-[#171717] transition-colors">
              NEET 2027 Pattern
            </a>
            <a href="#pricing" className="hover:text-[#171717] transition-colors">
              Pricing
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link to="/login">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </Link>
            <Link to="/app">
              <Button variant="flame" size="sm">
                Open Workspace
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-neutral-100 bg-gradient-to-b from-[#FFF7ED]/70 via-white to-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
            <div className="mx-auto max-w-3xl text-center">
              <Badge variant="ivory" className="mb-5 px-3.5 py-1 text-xs">
                <Flame className="h-3.5 w-3.5 text-[#F97316]" />
                Purpose-built for NEET UG 2027 Aspirants
              </Badge>

              <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#171717] sm:text-5xl lg:text-6xl leading-[1.08]">
                Plan smarter. Revise better.{" "}
                <span className="text-flame-gradient">Crack NEET 2027.</span>
              </h1>

              <p className="mt-6 text-base text-neutral-600 sm:text-lg leading-relaxed max-w-2xl mx-auto">
                A focused preparation system for Physics, Chemistry, Botany, and Zoology—combining
                date-aware spaced revision, NCERT-aligned practice, full mock simulations, and a
                protected Gemini AI Mentor.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <Link to="/login" className="w-full sm:w-auto">
                  <Button variant="flame" size="lg" className="w-full sm:w-auto">
                    Start Your NEET 2027 Prep
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/app" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    Explore Workspace Shell
                  </Button>
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-neutral-500">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#F97316]" />
                  {BUSINESS_CONFIG.subscription.formattedPrice} for 6 calendar months
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#F97316]" />
                  Zero fabricated PYQs or fake analytics
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#F97316]" />
                  Mobile-first PWA for Android, Tablet & Desktop
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Core Platform Capabilities */}
        <section id="features" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F97316]">
                Engineered for Medical Aspirants
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#171717] sm:text-4xl">
                Every workflow built around the NEET UG 2027 examination
              </h2>
              <p className="mt-3 text-neutral-600">
                Not a generic to-do list. Every screen maps directly to NCERT mastery, spaced
                recall, and timed exam execution.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Card key={feature.title} className="hover:border-orange-200 transition-colors">
                    <CardHeader>
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#F97316] ring-1 ring-[#F97316]/20">
                        <Icon className="h-5 w-5" />
                      </div>
                      <CardTitle className="text-base">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{feature.description}</CardDescription>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3-Phase Revision Engine Section */}
        <section id="revision" className="border-y border-neutral-100 bg-[#FAFAFA] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F97316]">
                Adaptive Spaced Repetition
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#171717] sm:text-4xl">
                Three-phase NEET 2027 revision engine
              </h2>
              <p className="mt-3 text-neutral-600">
                Moves smoothly from first-time learning to pre-exam cumulative recall without
                overloading your daily schedule.
              </p>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {REVISION_PHASES.map((item) => (
                <Card key={item.phase} className="bg-white">
                  <CardHeader>
                    <Badge variant="flame" className="w-fit mb-2">
                      {item.phase}
                    </Badge>
                    <CardTitle className="text-base">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2.5 text-sm text-neutral-600">
                      {item.points.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <CalendarCheck2 className="h-4 w-4 shrink-0 text-[#F97316] mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Configurable NEET 2027 Exam Profile */}
        <section id="exam-profile" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="rounded-3xl border border-neutral-200 bg-white p-6 sm:p-10 shadow-card">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-neutral-100 pb-6">
                <div>
                  <Badge variant="ivory" className="mb-2">
                    Admin-Editable Configuration
                  </Badge>
                  <h2 className="font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
                    {exam.examName} Examination Profile
                  </h2>
                  <p className="mt-1 text-sm text-neutral-600">
                    Baseline follows the latest published NTA/NMC pattern and updates immediately
                    when NTA releases the official 2027 bulletin.
                  </p>
                </div>
                <div className="rounded-xl bg-[#FFF7ED] px-4 py-3 text-xs font-medium text-[#171717] ring-1 ring-[#F97316]/25">
                  <div className="flex items-center gap-1.5 font-semibold text-[#C2410C]">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Exam Date Status</span>
                  </div>
                  <p className="mt-1">{exam.unconfirmedDateNotice}</p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {exam.subjects.map((subj) => (
                  <div
                    key={subj.id}
                    className="rounded-2xl border border-neutral-200/80 bg-[#FAFAFA] p-4"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                      Subject
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-[#171717]">
                      {subj.name}
                    </p>
                    <p className="mt-2 text-xs text-neutral-600">
                      Baseline: {subj.provisionalQuestionCount} Qs · {subj.provisionalMarks} Marks
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-4 border-t border-neutral-100 pt-6 text-xs text-neutral-600 sm:grid-cols-3">
                <div>
                  <span className="font-semibold text-[#171717]">Marking Scheme:</span>{" "}
                  +{exam.markingScheme.correct} correct, {exam.markingScheme.incorrect} incorrect,{" "}
                  {exam.markingScheme.unattempted} unattempted
                </div>
                <div>
                  <span className="font-semibold text-[#171717]">Baseline Total:</span>{" "}
                  {exam.questionCount} questions · {exam.totalMarks} marks · {exam.durationMinutes}{" "}
                  mins
                </div>
                <div>
                  <span className="font-semibold text-[#171717]">Timezone:</span> {exam.timezone}{" "}
                  (IST)
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section — Strict Manual Payment Verification */}
        <section id="pricing" className="border-t border-neutral-100 bg-[#FFF7ED]/50 py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F97316]">
                Simple, Transparent Access
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#171717] sm:text-4xl">
                One clear plan for serious NEET 2027 preparation
              </h2>
            </div>

            <div className="mt-10 rounded-3xl border border-neutral-200 bg-white p-6 sm:p-10 shadow-card">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <Badge variant="charcoal" className="mb-3">
                    NEETFLARE 2027 Premium
                  </Badge>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-5xl font-extrabold text-[#171717]">
                      {BUSINESS_CONFIG.subscription.formattedPrice}
                    </span>
                    <span className="text-sm font-medium text-neutral-500">
                      / 6 calendar months
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-neutral-600">
                    Valid for six full calendar months from manual administrator activation.
                  </p>
                </div>

                <Link to="/app/upgrade">
                  <Button variant="flame" size="lg" className="w-full sm:w-auto">
                    View Payment Steps
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>

              <div className="mt-8 grid gap-3 border-t border-neutral-100 pt-6 sm:grid-cols-2 text-sm text-neutral-700">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F97316] mt-0.5" />
                  <span>Full 4-subject syllabus & mastery tracker</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F97316] mt-0.5" />
                  <span>3-phase adaptive spaced revision engine</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F97316] mt-0.5" />
                  <span>Timed NEET mock tests & error notebook</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F97316] mt-0.5" />
                  <span>
                    Gemini AI Mentor ({BUSINESS_CONFIG.aiLimits.monthlyDoubtSolving} doubts &{" "}
                    {BUSINESS_CONFIG.aiLimits.monthlyPracticeQuestions} practice Qs/month)
                  </span>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-[#FAFAFA] border border-neutral-200/80 p-4 text-xs text-neutral-600 flex items-start gap-3">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#171717] mt-0.5" />
                <p className="leading-relaxed">
                  <strong className="text-[#171717]">Manual Payment Verification:</strong> Pay via
                  the displayed UPI/bank instructions and submit your transaction reference. Your
                  premium access is activated only after the administrator independently verifies
                  your payment in bank/UPI records.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-[#171717] text-neutral-300">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <NeetflareLogo darkText={false} />
            <p className="mt-2 text-xs text-neutral-400 max-w-md">
              {BUSINESS_CONFIG.tagline} Independent NEET UG 2027 preparation platform. Not
              affiliated with NTA or NMC.
            </p>
          </div>
          <div className="flex items-center gap-6 text-xs font-medium">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Use
            </Link>
            <Link to="/login" className="hover:text-white transition-colors">
              Student Login
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
