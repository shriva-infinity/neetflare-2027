export type NeetSubjectId = "physics" | "chemistry" | "botany" | "zoology";

export interface SubjectAllocation {
  id: NeetSubjectId;
  name: "Physics" | "Chemistry" | "Botany" | "Zoology";
  provisionalQuestionCount: number;
  provisionalMarks: number;
  accentBg: string;
  accentText: string;
  accentBorder: string;
}

export interface ExaminationProfile {
  examName: string;
  targetExamDate: string | null;
  isOfficialDateConfirmed: boolean;
  unconfirmedDateNotice: string;
  subjects: SubjectAllocation[];
  totalMarks: number;
  questionCount: number;
  durationMinutes: number;
  markingScheme: {
    correct: number;
    incorrect: number;
    unattempted: number;
  };
  examModeStatus: string;
  syllabusVersion: string;
  configUpdatedAt: string;
  timezone: "Asia/Kolkata";
}

/**
 * Default NEET UG 2027 Examination Profile.
 * In Stage 9, administrators can update this live in Firestore (`systemSettings/examProfile`)
 * immediately when NTA publishes the official NEET UG 2027 Information Bulletin.
 */
export const DEFAULT_NEET_2027_PROFILE: ExaminationProfile = {
  examName: "NEET UG 2027",
  targetExamDate: null,
  isOfficialDateConfirmed: false,
  unconfirmedDateNotice:
    "NEET UG 2027 examination date: Awaiting official confirmation.",
  subjects: [
    {
      id: "physics",
      name: "Physics",
      provisionalQuestionCount: 45,
      provisionalMarks: 180,
      accentBg: "bg-orange-50",
      accentText: "text-orange-700",
      accentBorder: "border-orange-200/70",
    },
    {
      id: "chemistry",
      name: "Chemistry",
      provisionalQuestionCount: 45,
      provisionalMarks: 180,
      accentBg: "bg-amber-50",
      accentText: "text-amber-700",
      accentBorder: "border-amber-200/70",
    },
    {
      id: "botany",
      name: "Botany",
      provisionalQuestionCount: 45,
      provisionalMarks: 180,
      accentBg: "bg-emerald-50",
      accentText: "text-emerald-700",
      accentBorder: "border-emerald-200/70",
    },
    {
      id: "zoology",
      name: "Zoology",
      provisionalQuestionCount: 45,
      provisionalMarks: 180,
      accentBg: "bg-rose-50",
      accentText: "text-rose-700",
      accentBorder: "border-rose-200/70",
    },
  ],
  totalMarks: 720,
  questionCount: 180,
  durationMinutes: 180,
  markingScheme: {
    correct: 4,
    incorrect: -1,
    unattempted: 0,
  },
  examModeStatus: "Pending NTA 2027 Information Bulletin (editable by Admin)",
  syllabusVersion: "Latest Official NMC Baseline (Editable for 2027 Bulletin)",
  configUpdatedAt: "2027-01-01",
  timezone: "Asia/Kolkata",
};
