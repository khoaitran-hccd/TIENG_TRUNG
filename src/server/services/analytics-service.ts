import { cache } from "react";
import prisma from "@/lib/db/prisma";
import { getVietnamDateString } from "@/lib/utils";
import { getSessionFromCookies } from "@/lib/auth/session";

const getOrCreateProfileCached = cache(async (userId: string | null) => {
  if (userId) {
    let profile = await prisma.learnerProfile.findUnique({
      where: { userId },
      include: {
        settings: true,
        dailyGoal: true,
        user: { select: { employeeId: true, role: true } },
      },
    });

    if (!profile) {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { employeeId: true },
      });
      const allowed = user
        ? await prisma.allowedEmployee.findUnique({ where: { employeeId: user.employeeId } })
        : null;

      profile = await prisma.learnerProfile.create({
        data: {
          userId,
          displayName: allowed?.fullName || (user ? `NV ${user.employeeId}` : "Người học"),
          targetLevel: "HSK1",
          settings: {
            create: {
              theme: "system",
              chineseFontSize: "normal",
              showPinyinDefault: true,
              showMeaningDefault: true,
              autoPlayAudio: true,
              audioPlaybackRate: 1.0,
            },
          },
          dailyGoal: {
            create: {
              targetMinutes: 15,
              targetCardsReview: 20,
              targetLessons: 1,
            },
          },
        },
        include: {
          settings: true,
          dailyGoal: true,
          user: { select: { employeeId: true, role: true } },
        },
      });
    }

    return profile;
  }

  // Fallback khi chạy script nội bộ không có cookie
  let profile = await prisma.learnerProfile.findFirst({
    where: { userId: null },
    include: {
      settings: true,
      dailyGoal: true,
      user: { select: { employeeId: true, role: true } },
    },
  });

  if (!profile) {
    profile = await prisma.learnerProfile.create({
      data: {
        displayName: "Người học HanziPath",
        targetLevel: "HSK1",
        settings: {
          create: {
            theme: "system",
            chineseFontSize: "normal",
            showPinyinDefault: true,
            showMeaningDefault: true,
            autoPlayAudio: true,
            audioPlaybackRate: 1.0,
          },
        },
        dailyGoal: {
          create: {
            targetMinutes: 15,
            targetCardsReview: 20,
            targetLessons: 1,
          },
        },
      },
      include: {
        settings: true,
        dailyGoal: true,
        user: { select: { employeeId: true, role: true } },
      },
    });
  }

  return profile;
});

export class AnalyticsService {
  /**
   * Lấy hoặc tạo LearnerProfile theo User đang đăng nhập (tách biệt lộ trình từng user)
   */
  static async getOrCreateProfile() {
    const session = await getSessionFromCookies();
    return getOrCreateProfileCached(session?.userId ?? null);
  }

  /**
   * Tính chuỗi ngày học liên tục (Streak) dựa trên DailyActivity thực tế
   */
  static async calculateStreak(learnerProfileId: string): Promise<number> {
    const activities = await prisma.dailyActivity.findMany({
      where: {
        learnerProfileId,
        isStreakQualified: true,
      },
      orderBy: {
        dateString: "desc",
      },
      select: {
        dateString: true,
      },
    });

    if (activities.length === 0) {
      return 0;
    }

    const todayStr = getVietnamDateString(new Date());
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = getVietnamDateString(yesterday);

    const qualifiedDates = new Set(activities.map((a) => a.dateString));

    let checkDate: Date;
    let streak = 0;

    if (qualifiedDates.has(todayStr)) {
      checkDate = new Date();
    } else if (qualifiedDates.has(yesterdayStr)) {
      checkDate = yesterday;
    } else {
      return 0;
    }

    while (true) {
      const dateStr = getVietnamDateString(checkDate);
      if (qualifiedDates.has(dateStr)) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }

    return streak;
  }

  /**
   * Ghi nhận hoạt động học và cập nhật tiến độ ngày
   */
  static async logActivity(params: {
    learnerProfileId: string;
    activityType: "LESSON" | "FLASHCARD" | "LISTENING" | "SPEAKING" | "WRITING" | "EXAM";
    durationMinutes: number;
    itemsCompleted: number;
    lessonFinished?: boolean;
    cardsReviewedCount?: number;
  }) {
    const {
      learnerProfileId,
      activityType,
      durationMinutes,
      itemsCompleted,
      lessonFinished = false,
      cardsReviewedCount = 0,
    } = params;

    // 1. Ghi nhận StudySession
    await prisma.studySession.create({
      data: {
        learnerProfileId,
        activityType,
        durationMinutes,
        itemsCompleted,
      },
    });

    // 2. Cập nhật DailyActivity theo ngày Việt Nam
    const dateString = getVietnamDateString(new Date());

    const existingActivity = await prisma.dailyActivity.findUnique({
      where: {
        learnerProfileId_dateString: {
          learnerProfileId,
          dateString,
        },
      },
    });

    const newLessons = (existingActivity?.lessonsFinished ?? 0) + (lessonFinished ? 1 : 0);
    const newCards = (existingActivity?.cardsReviewed ?? 0) + cardsReviewedCount;
    const newMinutes = (existingActivity?.totalMinutes ?? 0) + Math.ceil(durationMinutes);

    // Điều kiện đạt chuẩn tính Streak: hoàn thành ít nhất 1 bài học HOẶC ôn từ 5 thẻ trở lên HOẶC học > 5 phút
    const isStreakQualified = newLessons >= 1 || newCards >= 5 || newMinutes >= 5;

    await prisma.dailyActivity.upsert({
      where: {
        learnerProfileId_dateString: {
          learnerProfileId,
          dateString,
        },
      },
      update: {
        totalMinutes: newMinutes,
        lessonsFinished: newLessons,
        cardsReviewed: newCards,
        isStreakQualified,
      },
      create: {
        learnerProfileId,
        dateString,
        totalMinutes: newMinutes,
        lessonsFinished: newLessons,
        cardsReviewed: newCards,
        isStreakQualified,
      },
    });
  }

  /**
   * Thống kê tổng hợp cho Dashboard
   */
  static async getDashboardStats(learnerProfileId: string) {
    const profile = await prisma.learnerProfile.findUnique({
      where: { id: learnerProfileId },
      include: {
        dailyGoal: true,
        settings: true,
      },
    });

    const streak = await this.calculateStreak(learnerProfileId);

    // Tổng số từ vựng đã học (có trong danh sách flashcards của người học)
    const learnedWordsCount = await prisma.flashcard.count({
      where: { learnerProfileId },
    });

    // Số thẻ đến hạn ôn hôm nay
    const dueFlashcardsCount = await prisma.spacedRepetitionState.count({
      where: {
        flashcard: { learnerProfileId },
        nextReviewDate: { lte: new Date() },
      },
    });

    // Tổng số bài hoàn thành
    const completedLessonsCount = await prisma.lessonProgress.count({
      where: {
        learnerProfileId,
        status: "COMPLETED",
      },
    });

    // Tổng thời gian học tích lũy (phút)
    const sessions = await prisma.studySession.aggregate({
      where: { learnerProfileId },
      _sum: { durationMinutes: true },
    });
    const totalMinutes = Math.round(sessions._sum.durationMinutes ?? 0);

    // Bài kiểm tra gần nhất
    const latestExam = await prisma.examAttempt.findFirst({
      where: { learnerProfileId },
      orderBy: { submittedAt: "desc" },
      include: { exam: true },
    });

    // Hoạt động 7 ngày gần nhất
    const recentActivities = await prisma.dailyActivity.findMany({
      where: { learnerProfileId },
      orderBy: { dateString: "desc" },
      take: 7,
    });

    return {
      profile,
      streak,
      learnedWordsCount,
      dueFlashcardsCount,
      completedLessonsCount,
      totalMinutes,
      latestExam,
      recentActivities: recentActivities.reverse(),
    };
  }
}
