import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { NeetflareLogo } from "@/components/brand/NeetflareLogo";
import { BUSINESS_CONFIG } from "@/config/businessConfig";

function LegalLayout({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-[#171717]">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4 sm:px-6">
          <Link to="/">
            <NeetflareLogo />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 hover:text-[#171717]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h1 className="font-display text-3xl font-extrabold text-[#171717]">{title}</h1>
        <p className="mt-2 text-xs text-neutral-500">
          Effective Date: 1 January 2027 · Applicable Jurisdiction: India
        </p>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-neutral-700">{children}</div>
      </main>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Privacy Policy">
      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#171717]">1. Data Minimisation</h2>
        <p>
          NEETFLARE 2027 collects only the minimum information required to provide your personal
          NEET UG 2027 study workspace: your Google account name, email address, Firebase UID,
          study tasks, revision history, test attempts, and manual payment reference details if you
          request a subscription.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#171717]">
          2. Students Under 18 & Indian Data Protection
        </h2>
        <p>
          In line with applicable Indian data-protection principles (including the Digital Personal
          Data Protection Act, 2023), students under 18 years of age should use NEETFLARE 2027 with
          the consent and supervision of a parent or lawful guardian. We do not run behavioural
          advertising or sell student personal data to third parties.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#171717]">
          3. Account Isolation & Security
        </h2>
        <p>
          All student records are strictly scoped to your unique Firebase UID via Firestore
          Security Rules. Students cannot view or modify another student&apos;s data. AI Mentor
          requests are routed through protected server endpoints without exposing API keys.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#171717]">
          4. Payment Verification Records
        </h2>
        <p>
          Manual payment references and optional payment screenshots are retained solely for
          independent bank/UPI verification, subscription activation, and audit logging.
        </p>
      </section>
    </LegalLayout>
  );
}

export function TermsOfUsePage() {
  return (
    <LegalLayout title="Terms of Use">
      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#171717]">
          1. Independent Educational Platform
        </h2>
        <p>
          NEETFLARE 2027 is an independent NEET UG 2027 preparation platform. It is not affiliated
          with, endorsed by, or officially connected to the National Testing Agency (NTA) or the
          National Medical Commission (NMC). Always verify official dates and rules on{" "}
          <span className="font-medium text-[#171717]">neet.nta.nic.in</span>.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#171717]">
          2. Subscription & Manual Activation
        </h2>
        <p>
          Premium access is priced at {BUSINESS_CONFIG.subscription.formattedPrice} for six
          calendar months from the date of manual administrator activation. Submitting a payment
          reference or screenshot does not automatically activate access; every payment is
          independently verified against bank/UPI records.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#171717]">
          3. Fair Usage & AI Mentor Limits
        </h2>
        <p>
          AI Mentor usage is subject to monthly per-account quotas (initially{" "}
          {BUSINESS_CONFIG.aiLimits.monthlyDoubtSolving} doubt-solving requests and{" "}
          {BUSINESS_CONFIG.aiLimits.monthlyPracticeQuestions} AI practice questions per month) to
          ensure reliable service for all students.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#171717]">4. Account Integrity</h2>
        <p>
          Accounts are strictly individual. Sharing accounts, attempting to bypass subscription
          checks, or abusing AI endpoints may result in suspension.
        </p>
      </section>
    </LegalLayout>
  );
}
