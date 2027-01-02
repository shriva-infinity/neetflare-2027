export const BUSINESS_CONFIG = {
  brandName: "NEETFLARE",
  productName: "NEETFLARE 2027",
  tagline: "Plan smarter. Revise better. Crack NEET 2027.",
  subscription: {
    priceINR: 599,
    currencySymbol: "₹",
    formattedPrice: "₹599",
    durationMonths: 6,
    durationLabel: "6 calendar months from manual activation",
    paymentMethod: "Manual UPI / Bank Transfer",
    verificationPolicy:
      "Every payment is independently verified by the administrator against bank/UPI records before activation. No automated payment gateway is used.",
  },
  aiLimits: {
    monthlyDoubtSolving: 100,
    monthlyPracticeQuestions: 30,
  },
} as const;

/**
 * ~10% Free Demo Access configuration for non-premium accounts.
 * Active ₹599 Premium subscribers and Admins bypass all demo limits automatically.
 */
export const FREE_DEMO_CHAPTER_IDS = new Set<string>([
  "phy-ch1",
  "phy-ch2",
  "chem-ch1",
  "chem-ch2",
  "bot-ch1",
  "bot-ch2",
  "zoo-ch1",
  "zoo-ch2",
]);

export const FREE_DEMO_LIMITS = {
  demoChaptersCount: 8, // 2 per subject out of 82 (~10%)
  demoQuestionsCount: 80, // 10 per demo chapter out of 820 (~10%)
  demoFullMockQuestions: 18, // 10% of 180-Q NTA Full Mock
  demoChapterMockQuestions: 5,
  maxPlannerTasks: 5,
  maxPlannerGoals: 1,
  maxRevisionTopics: 5,
} as const;
