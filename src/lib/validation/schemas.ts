import { z } from "zod";

export const UserSettingsUpdateSchema = z.object({
  theme: z.enum(["light", "dark", "system"]).default("system"),
  chineseFontSize: z.enum(["normal", "large"]).default("normal"),
  showPinyinDefault: z.boolean().default(true),
  showMeaningDefault: z.boolean().default(true),
  autoPlayAudio: z.boolean().default(true),
  audioPlaybackRate: z.number().min(0.5).max(1.5).default(1.0),
  preferredVoice: z.string().default("zh-CN"),
});

export const UserProfileUpdateSchema = z.object({
  displayName: z.string().min(1, "Tên không được để trống").max(50),
  targetLevel: z.enum(["A0", "HSK1", "HSK2", "HSK3"]),
});

export const LessonProgressSubmitSchema = z.object({
  lessonId: z.string(),
  completedSections: z.number().int().min(0),
  totalSections: z.number().int().min(1),
  scorePercent: z.number().min(0).max(100),
  status: z.enum(["IN_PROGRESS", "COMPLETED"]),
});

export const ExerciseAttemptSubmitSchema = z.object({
  exerciseId: z.string(),
  selectedOptionId: z.string().optional(),
  userAnswerText: z.string().optional(),
  isCorrect: z.boolean(),
});

export const FlashcardReviewSubmitSchema = z.object({
  flashcardId: z.string(),
  rating: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
  responseTimeMs: z.number().int().optional(),
});

export const ExamSubmissionSchema = z.object({
  examId: z.string(),
  mode: z.enum(["PRACTICE", "TIMED_EXAM"]),
  durationSeconds: z.number().int().min(0),
  answers: z.array(
    z.object({
      examQuestionId: z.string(),
      selectedOptionId: z.string().optional(),
      userAnswerText: z.string().optional(),
    })
  ),
});

export const BackupDataSchema = z.object({
  version: z.string(),
  exportedAt: z.string(),
  profile: z.object({
    displayName: z.string(),
    targetLevel: z.string(),
    settings: z.object({
      theme: z.string(),
      chineseFontSize: z.string(),
      showPinyinDefault: z.boolean(),
      showMeaningDefault: z.boolean(),
      autoPlayAudio: z.boolean(),
      audioPlaybackRate: z.number(),
    }),
    dailyGoal: z.object({
      targetMinutes: z.number(),
      targetCardsReview: z.number(),
      targetLessons: z.number(),
    }),
  }),
  progress: z.array(
    z.object({
      lessonCode: z.string(),
      status: z.string(),
      completedSections: z.number(),
      totalSections: z.number(),
      scorePercent: z.number().nullable(),
      completedAt: z.string().nullable(),
    })
  ),
  flashcards: z.array(
    z.object({
      vocabularySimplified: z.string(),
      easeFactor: z.number(),
      intervalDays: z.number(),
      repetitionCount: z.number(),
      state: z.string(),
      nextReviewDate: z.string(),
    })
  ),
  activities: z.array(
    z.object({
      dateString: z.string(),
      totalMinutes: z.number(),
      lessonsFinished: z.number(),
      cardsReviewed: z.number(),
      isStreakQualified: z.boolean(),
    })
  ),
});

export type BackupData = z.infer<typeof BackupDataSchema>;
