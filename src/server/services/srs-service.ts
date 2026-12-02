import prisma from "@/lib/db/prisma";
import { calculateSm2 } from "@/lib/srs/sm2";
import { AnalyticsService } from "./analytics-service";

export class SrsService {
  /**
   * Lấy danh sách thẻ từ vựng cần ôn tập hôm nay
   */
  static async getDueFlashcards(learnerProfileId: string, limit: number = 50) {
    const now = new Date();

    const flashcards = await prisma.flashcard.findMany({
      where: {
        learnerProfileId,
        srsState: {
          nextReviewDate: { lte: now },
        },
      },
      include: {
        vocabulary: {
          include: {
            examples: true,
          },
        },
        srsState: true,
      },
      take: limit,
      orderBy: {
        srsState: {
          nextReviewDate: "asc",
        },
      },
    });

    return flashcards;
  }

  /**
   * Thống kê tổng số từ vựng theo trạng thái nhớ
   */
  static async getFlashcardStats(learnerProfileId: string) {
    const total = await prisma.flashcard.count({
      where: { learnerProfileId },
    });

    const dueCount = await prisma.spacedRepetitionState.count({
      where: {
        flashcard: { learnerProfileId },
        nextReviewDate: { lte: new Date() },
      },
    });

    const newCount = await prisma.spacedRepetitionState.count({
      where: {
        flashcard: { learnerProfileId },
        state: "NEW",
      },
    });

    const learningCount = await prisma.spacedRepetitionState.count({
      where: {
        flashcard: { learnerProfileId },
        state: "LEARNING",
      },
    });

    const reviewCount = await prisma.spacedRepetitionState.count({
      where: {
        flashcard: { learnerProfileId },
        state: "REVIEW",
      },
    });

    const graduatedCount = await prisma.spacedRepetitionState.count({
      where: {
        flashcard: { learnerProfileId },
        state: "GRADUATED",
      },
    });

    return {
      total,
      dueCount,
      newCount,
      learningCount,
      reviewCount,
      graduatedCount,
    };
  }

  /**
   * Ghi nhận kết quả ôn tập một thẻ và cập nhật lịch ôn tiếp theo
   */
  static async reviewFlashcard(params: {
    learnerProfileId: string;
    flashcardId: string;
    rating: 1 | 2 | 3 | 4;
    responseTimeMs?: number;
  }) {
    const { learnerProfileId, flashcardId, rating, responseTimeMs } = params;

    const flashcard = await prisma.flashcard.findUnique({
      where: { id: flashcardId },
      include: { srsState: true },
    });

    if (!flashcard || flashcard.learnerProfileId !== learnerProfileId) {
      throw new Error("Thẻ từ vựng không tồn tại hoặc không thuộc về người dùng.");
    }

    const currentState = flashcard.srsState ?? {
      repetitionCount: 0,
      intervalDays: 0,
      easeFactor: 2.5,
    };

    // Tính toán SM-2
    const sm2Result = calculateSm2({
      rating,
      currentRepetitions: currentState.repetitionCount,
      currentIntervalDays: currentState.intervalDays,
      currentEaseFactor: currentState.easeFactor,
    });

    // Cập nhật SpacedRepetitionState
    await prisma.spacedRepetitionState.upsert({
      where: { flashcardId },
      update: {
        easeFactor: sm2Result.nextEaseFactor,
        intervalDays: sm2Result.nextIntervalDays,
        repetitionCount: sm2Result.nextRepetitions,
        state: sm2Result.nextState,
        nextReviewDate: sm2Result.nextReviewDate,
        lastReviewedAt: new Date(),
        lastRating: rating,
      },
      create: {
        flashcardId,
        easeFactor: sm2Result.nextEaseFactor,
        intervalDays: sm2Result.nextIntervalDays,
        repetitionCount: sm2Result.nextRepetitions,
        state: sm2Result.nextState,
        nextReviewDate: sm2Result.nextReviewDate,
        lastReviewedAt: new Date(),
        lastRating: rating,
      },
    });

    // Lưu vào lịch sử FlashcardReview
    await prisma.flashcardReview.create({
      data: {
        learnerProfileId,
        flashcardId,
        rating,
        intervalDays: sm2Result.nextIntervalDays,
        easeFactor: sm2Result.nextEaseFactor,
        responseTimeMs,
      },
    });

    // Ghi nhận hoạt động vào Analytics
    await AnalyticsService.logActivity({
      learnerProfileId,
      activityType: "FLASHCARD",
      durationMinutes: (responseTimeMs ?? 5000) / 60000,
      itemsCompleted: 1,
      cardsReviewedCount: 1,
    });

    return sm2Result;
  }

  /**
   * Tự động thêm từ vựng của bài học vào bộ sưu tập Flashcards của người học
   */
  static async addLessonVocabulariesToFlashcards(
    learnerProfileId: string,
    lessonId: string
  ) {
    const vocabularies = await prisma.vocabulary.findMany({
      where: { lessonId },
    });

    for (const voc of vocabularies) {
      await prisma.flashcard.upsert({
        where: {
          learnerProfileId_vocabularyId: {
            learnerProfileId,
            vocabularyId: voc.id,
          },
        },
        update: {},
        create: {
          learnerProfileId,
          vocabularyId: voc.id,
          srsState: {
            create: {
              easeFactor: 2.5,
              intervalDays: 0,
              repetitionCount: 0,
              state: "NEW",
              nextReviewDate: new Date(),
            },
          },
        },
      });
    }
  }
}
