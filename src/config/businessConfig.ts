export const BUSINESS_CONFIG = {
  brandName: "NEETFLARE",
  productName: "NEETFLARE 2027",
  tagline: "Plan smarter. Revise better. Crack NEET 2027.",
  subscription: {
    priceINR: 499,
    currencySymbol: "₹",
    formattedPrice: "₹499",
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
