"use server";

import { SrsService } from "../services/srs-service";
import { AnalyticsService } from "../services/analytics-service";
import { revalidatePath } from "next/cache";

export async function getDueFlashcardsAction(limit?: number) {
  const profile = await AnalyticsService.getOrCreateProfile();
  return SrsService.getDueFlashcards(profile.id, limit);
}

export async function getFlashcardStatsAction() {
  const profile = await AnalyticsService.getOrCreateProfile();
  return SrsService.getFlashcardStats(profile.id);
}

export async function reviewFlashcardAction(params: {
  flashcardId: string;
  rating: 1 | 2 | 3 | 4;
  responseTimeMs?: number;
}) {
  const profile = await AnalyticsService.getOrCreateProfile();
  const res = await SrsService.reviewFlashcard({
    ...params,
    learnerProfileId: profile.id,
  });

  revalidatePath("/");
  revalidatePath("/flashcards");
  return res;
}
