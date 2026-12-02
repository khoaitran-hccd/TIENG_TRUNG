import { describe, it, expect } from "vitest";
import { BackupDataSchema } from "@/lib/validation/schemas";

describe("Backup & Restore Data Validation Schema", () => {
  it("file JSON sao lưu hợp lệ phải pass Zod validation", () => {
    const validBackup = {
      version: "1.0",
      exportedAt: new Date().toISOString(),
      profile: {
        displayName: "Người học Test",
        targetLevel: "HSK1",
        settings: {
          theme: "system",
          chineseFontSize: "normal",
          showPinyinDefault: true,
          showMeaningDefault: true,
          autoPlayAudio: true,
          audioPlaybackRate: 1.0,
        },
        dailyGoal: {
          targetMinutes: 15,
          targetCardsReview: 20,
          targetLessons: 1,
        },
      },
      progress: [
        {
          lessonCode: "L_A0_01",
          status: "COMPLETED",
          completedSections: 3,
          totalSections: 3,
          scorePercent: 100,
          completedAt: new Date().toISOString(),
        },
      ],
      flashcards: [
        {
          vocabularySimplified: "你好",
          easeFactor: 2.5,
          intervalDays: 1,
          repetitionCount: 1,
          state: "LEARNING",
          nextReviewDate: new Date().toISOString(),
        },
      ],
      activities: [
        {
          dateString: "2026-11-04",
          totalMinutes: 15,
          lessonsFinished: 1,
          cardsReviewed: 5,
          isStreakQualified: true,
        },
      ],
    };

    const result = BackupDataSchema.safeParse(validBackup);
    expect(result.success).toBe(true);
  });

  it("file JSON bị thiếu trường bắt buộc hoặc sai kiểu dữ liệu phải bị từ chối", () => {
    const invalidBackup = {
      version: "1.0",
      // Thiếu exportedAt, profile, progress...
    };

    const result = BackupDataSchema.safeParse(invalidBackup);
    expect(result.success).toBe(false);
  });
});
