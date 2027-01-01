import { CalendarClock, Info } from "lucide-react";
import { DEFAULT_NEET_2027_PROFILE } from "@/config/examProfile";
import { formatISTDate } from "@/lib/utils";

export function ExamStatusBanner() {
  const profile = DEFAULT_NEET_2027_PROFILE;

  if (profile.isOfficialDateConfirmed && profile.targetExamDate) {
    return (
      <div className="border-b border-orange-200/70 bg-[#FFF7ED] px-4 py-2 text-center text-xs font-medium text-[#171717]">
        <span className="inline-flex items-center gap-1.5">
          <CalendarClock className="h-3.5 w-3.5 text-[#F97316]" />
          <span>
            Official {profile.examName} Date:{" "}
            <strong>{formatISTDate(profile.targetExamDate)}</strong> (IST)
          </span>
        </span>
      </div>
    );
  }

  return (
    <div className="border-b border-neutral-200/80 bg-[#FFF7ED] px-4 py-2 text-center text-xs font-medium text-[#171717]">
      <span className="inline-flex items-center justify-center gap-1.5">
        <Info className="h-3.5 w-3.5 shrink-0 text-[#F97316]" />
        <span>{profile.unconfirmedDateNotice}</span>
      </span>
    </div>
  );
}
