import type { User } from "firebase/auth";
import type { NeetSubjectId } from "@/config/examProfile";

export type AiMentorMode = "SOLVE" | "TEACH" | "PRACTICE" | "ANALYSE";

export interface AiMentorResponse {
  answer: string;
  mode: AiMentorMode;
  subject: NeetSubjectId;
  usage: {
    monthKey: string;
    doubtSolvingCount: number;
    doubtSolvingLimit: number;
    practiceQuestionCount: number;
    practiceQuestionLimit: number;
  };
}

const rawApiBase = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim() || "";
export const API_BASE_URL = rawApiBase.replace(/\/+$/, "");
export const isAiBackendConfigured =
  API_BASE_URL.length > 0 && !API_BASE_URL.includes("yourdomain.workers.dev");

export async function askAiMentor(params: {
  firebaseUser: User;
  mode: AiMentorMode;
  subject: NeetSubjectId;
  prompt: string;
}): Promise<AiMentorResponse> {
  if (!isAiBackendConfigured) {
    throw new Error(
      "AI Mentor backend URL (VITE_API_BASE_URL) is not configured yet. Deploy the Cloudflare Worker first."
    );
  }

  const idToken = await params.firebaseUser.getIdToken();
  const res = await fetch(`${API_BASE_URL}/api/ai/mentor`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({
      mode: params.mode,
      subject: params.subject,
      prompt: params.prompt,
    }),
  });

  const data = (await res.json()) as AiMentorResponse & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || "Could not reach AI Mentor.");
  }
  return data;
}

export async function reportIncorrectAiAnswer(params: {
  firebaseUser: User;
  mode: AiMentorMode;
  subject: NeetSubjectId;
  prompt: string;
  answer: string;
  reason: string;
}): Promise<void> {
  if (!isAiBackendConfigured) {
    throw new Error("Backend API is not configured.");
  }
  const idToken = await params.firebaseUser.getIdToken();
  const res = await fetch(`${API_BASE_URL}/api/ai/report`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({
      mode: params.mode,
      subject: params.subject,
      prompt: params.prompt,
      answer: params.answer,
      reason: params.reason,
    }),
  });
  if (!res.ok) {
    throw new Error("Could not submit error report.");
  }
}
