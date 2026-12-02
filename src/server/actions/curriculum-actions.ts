"use server";

import { CurriculumService } from "../services/curriculum-service";
import { AnalyticsService } from "../services/analytics-service";
import { revalidatePath } from "next/cache";

export async function getCurriculumRoadmapAction() {
  const profile = await AnalyticsService.getOrCreateProfile();
  return CurriculumService.getCurriculumRoadmap(profile.id);
}

export async function getLessonDetailsAction(lessonCode: string) {
  const profile = await AnalyticsService.getOrCreateProfile();
  return CurriculumService.getLessonDetails(lessonCode, profile.id);
}

export async function submitLessonProgressAction(params: {
  lessonId: string;
  completedSections: number;
  totalSections: number;
  scorePercent: number;
  isFinished: boolean;
  durationMinutes?: number;
}) {
  const profile = await AnalyticsService.getOrCreateProfile();
  const res = await CurriculumService.submitLessonProgress({
    ...params,
    learnerProfileId: profile.id,
  });

  revalidatePath("/");
  revalidatePath("/curriculum");
  revalidatePath(`/lessons/${params.lessonId}`);
  revalidatePath("/flashcards");
  return res;
}
