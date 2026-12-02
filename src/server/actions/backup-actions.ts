"use server";

import prisma from "@/lib/db/prisma";
import { AnalyticsService } from "../services/analytics-service";
import { BackupDataSchema, type BackupData } from "@/lib/validation/schemas";
import { revalidatePath } from "next/cache";

export async function exportLearnerDataAction(): Promise<BackupData> {
  const profile = await AnalyticsService.getOrCreateProfile();

  const fullProfile = await prisma.learnerProfile.findUnique({
    where: { id: profile.id },
    include: {
      settings: true,
      dailyGoal: true,
      lessonProgress: {
        include: { lesson: true },
      },
      flashcards: {
        include: {
          vocabulary: true,
          srsState: true,
        },
      },
      dailyActivities: true,
    },
  });

  if (!fullProfile) {
    throw new Error("Không tìm thấy hồ sơ người học.");
  }

  const exportPayload: BackupData = {
    version: "1.0",
    exportedAt: new Date().toISOString(),
    profile: {
      displayName: fullProfile.displayName,
      targetLevel: fullProfile.targetLevel,
      settings: {
        theme: fullProfile.settings?.theme ?? "system",
        chineseFontSize: fullProfile.settings?.chineseFontSize ?? "normal",
        showPinyinDefault: fullProfile.settings?.showPinyinDefault ?? true,
        showMeaningDefault: fullProfile.settings?.showMeaningDefault ?? true,
        autoPlayAudio: fullProfile.settings?.autoPlayAudio ?? true,
        audioPlaybackRate: fullProfile.settings?.audioPlaybackRate ?? 1.0,
      },
      dailyGoal: {
        targetMinutes: fullProfile.dailyGoal?.targetMinutes ?? 15,
        targetCardsReview: fullProfile.dailyGoal?.targetCardsReview ?? 20,
        targetLessons: fullProfile.dailyGoal?.targetLessons ?? 1,
      },
    },
    progress: fullProfile.lessonProgress.map((p) => ({
      lessonCode: p.lesson.code,
      status: p.status,
      completedSections: p.completedSections,
      totalSections: p.totalSections,
      scorePercent: p.scorePercent,
      completedAt: p.completedAt ? p.completedAt.toISOString() : null,
    })),
    flashcards: fullProfile.flashcards.map((f) => ({
      vocabularySimplified: f.vocabulary.simplified,
      easeFactor: f.srsState?.easeFactor ?? 2.5,
      intervalDays: f.srsState?.intervalDays ?? 0,
      repetitionCount: f.srsState?.repetitionCount ?? 0,
      state: f.srsState?.state ?? "NEW",
      nextReviewDate: f.srsState?.nextReviewDate
        ? f.srsState.nextReviewDate.toISOString()
        : new Date().toISOString(),
    })),
    activities: fullProfile.dailyActivities.map((a) => ({
      dateString: a.dateString,
      totalMinutes: a.totalMinutes,
      lessonsFinished: a.lessonsFinished,
      cardsReviewed: a.cardsReviewed,
      isStreakQualified: a.isStreakQualified,
    })),
  };

  return exportPayload;
}

export async function restoreLearnerDataAction(rawData: unknown) {
  // 1. Xác thực bằng Zod
  const validation = BackupDataSchema.safeParse(rawData);
  if (!validation.success) {
    throw new Error(
      `File dữ liệu sao lưu không đúng định dạng: ${validation.error.issues
        .map((i) => i.message)
        .join(", ")}`
    );
  }

  const data = validation.data;
  const profile = await AnalyticsService.getOrCreateProfile();

  // 2. Khôi phục Profile và Settings
  await prisma.learnerProfile.update({
    where: { id: profile.id },
    data: {
      displayName: data.profile.displayName,
      targetLevel: data.profile.targetLevel,
      settings: {
        upsert: {
          update: data.profile.settings,
          create: data.profile.settings,
        },
      },
      dailyGoal: {
        upsert: {
          update: data.profile.dailyGoal,
          create: data.profile.dailyGoal,
        },
      },
    },
  });

  // 3. Khôi phục Tiến độ bài học
  for (const prog of data.progress) {
    const lesson = await prisma.lesson.findUnique({
      where: { code: prog.lessonCode },
    });
    if (lesson) {
      await prisma.lessonProgress.upsert({
        where: {
          learnerProfileId_lessonId: {
            learnerProfileId: profile.id,
            lessonId: lesson.id,
          },
        },
        update: {
          status: prog.status,
          completedSections: prog.completedSections,
          totalSections: prog.totalSections,
          scorePercent: prog.scorePercent,
          completedAt: prog.completedAt ? new Date(prog.completedAt) : null,
        },
        create: {
          learnerProfileId: profile.id,
          lessonId: lesson.id,
          status: prog.status,
          completedSections: prog.completedSections,
          totalSections: prog.totalSections,
          scorePercent: prog.scorePercent,
          completedAt: prog.completedAt ? new Date(prog.completedAt) : null,
        },
      });
    }
  }

  // 4. Khôi phục Flashcards & Trạng thái SRS
  for (const fc of data.flashcards) {
    const voc = await prisma.vocabulary.findFirst({
      where: { simplified: fc.vocabularySimplified },
    });
    if (voc) {
      const card = await prisma.flashcard.upsert({
        where: {
          learnerProfileId_vocabularyId: {
            learnerProfileId: profile.id,
            vocabularyId: voc.id,
          },
        },
        update: {},
        create: {
          learnerProfileId: profile.id,
          vocabularyId: voc.id,
        },
      });

      await prisma.spacedRepetitionState.upsert({
        where: { flashcardId: card.id },
        update: {
          easeFactor: fc.easeFactor,
          intervalDays: fc.intervalDays,
          repetitionCount: fc.repetitionCount,
          state: fc.state,
          nextReviewDate: new Date(fc.nextReviewDate),
        },
        create: {
          flashcardId: card.id,
          easeFactor: fc.easeFactor,
          intervalDays: fc.intervalDays,
          repetitionCount: fc.repetitionCount,
          state: fc.state,
          nextReviewDate: new Date(fc.nextReviewDate),
        },
      });
    }
  }

  // 5. Khôi phục Hoạt động học
  for (const act of data.activities) {
    await prisma.dailyActivity.upsert({
      where: {
        learnerProfileId_dateString: {
          learnerProfileId: profile.id,
          dateString: act.dateString,
        },
      },
      update: {
        totalMinutes: act.totalMinutes,
        lessonsFinished: act.lessonsFinished,
        cardsReviewed: act.cardsReviewed,
        isStreakQualified: act.isStreakQualified,
      },
      create: {
        learnerProfileId: profile.id,
        dateString: act.dateString,
        totalMinutes: act.totalMinutes,
        lessonsFinished: act.lessonsFinished,
        cardsReviewed: act.cardsReviewed,
        isStreakQualified: act.isStreakQualified,
      },
    });
  }

  revalidatePath("/");
  revalidatePath("/settings");
  revalidatePath("/curriculum");
  revalidatePath("/flashcards");

  return { success: true };
}
