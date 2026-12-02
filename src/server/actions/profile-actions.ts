"use server";

import prisma from "@/lib/db/prisma";
import { AnalyticsService } from "../services/analytics-service";
import { revalidatePath } from "next/cache";

export async function getLearnerProfile() {
  return AnalyticsService.getOrCreateProfile();
}

export async function getDashboardData() {
  const profile = await AnalyticsService.getOrCreateProfile();
  const stats = await AnalyticsService.getDashboardStats(profile.id);
  return stats;
}

export async function updateUserSettings(data: {
  theme?: string;
  chineseFontSize?: string;
  showPinyinDefault?: boolean;
  showMeaningDefault?: boolean;
  autoPlayAudio?: boolean;
  audioPlaybackRate?: number;
}) {
  const profile = await AnalyticsService.getOrCreateProfile();
  const updated = await prisma.userSettings.update({
    where: { learnerProfileId: profile.id },
    data,
  });
  revalidatePath("/");
  revalidatePath("/settings");
  return updated;
}

export async function updateUserProfile(data: {
  displayName: string;
  targetLevel: string;
}) {
  const profile = await AnalyticsService.getOrCreateProfile();
  const updated = await prisma.learnerProfile.update({
    where: { id: profile.id },
    data,
  });
  revalidatePath("/");
  revalidatePath("/settings");
  return updated;
}
