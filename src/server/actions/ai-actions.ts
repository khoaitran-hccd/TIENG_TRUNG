"use server";

import { AiService } from "../services/ai-service";
import { AnalyticsService } from "../services/analytics-service";
import { revalidatePath } from "next/cache";

export async function getAiStatusAction() {
  return { isConfigured: AiService.isAiConfigured() };
}

export async function getOrCreateConversationSessionAction(
  scenarioCode: string,
  title: string,
  targetHskLevel: string = "A0"
) {
  const profile = await AnalyticsService.getOrCreateProfile();
  return AiService.getOrCreateSession(profile.id, scenarioCode, title, targetHskLevel);
}

export async function sendAiMessageAction(params: {
  sessionId: string;
  userChineseText: string;
  scenarioCode: string;
  targetHskLevel: string;
}) {
  const profile = await AnalyticsService.getOrCreateProfile();
  const res = await AiService.sendMessage({
    ...params,
    learnerProfileId: profile.id,
  });

  revalidatePath("/speaking");
  return res;
}

export async function clearConversationHistoryAction(sessionId: string) {
  await AiService.clearSessionHistory(sessionId);
  revalidatePath("/speaking");
  return { success: true };
}
