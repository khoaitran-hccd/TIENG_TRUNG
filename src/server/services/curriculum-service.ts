import prisma from "@/lib/db/prisma";
import { SrsService } from "./srs-service";
import { AnalyticsService } from "./analytics-service";

export class CurriculumService {
  /**
   * Lấy toàn bộ lộ trình học tập kèm trạng thái tiến độ của người học
   */
  static async getCurriculumRoadmap(learnerProfileId: string) {
    const levels = await prisma.courseLevel.findMany({
      orderBy: { orderIndex: "asc" },
      include: {
        modules: {
          orderBy: { orderIndex: "asc" },
          include: {
            lessons: {
              orderBy: { orderIndex: "asc" },
              include: {
                progress: {
                  where: { learnerProfileId },
                },
                _count: {
                  select: {
                    sections: true,
                    exercises: true,
                    vocabularies: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    // Xác định trạng thái mở khóa bài học tuần tự
    let previousLessonCompleted = true; // Bài đầu tiên luôn mở

    const mappedLevels = levels.map((lvl) => {
      const modules = lvl.modules.map((mod) => {
        const lessons = mod.lessons.map((lesson, idx) => {
          const userProgress = lesson.progress[0];
          let status: "LOCKED" | "AVAILABLE" | "IN_PROGRESS" | "COMPLETED" = "LOCKED";

          if (userProgress?.status === "COMPLETED") {
            status = "COMPLETED";
            previousLessonCompleted = true;
          } else if (userProgress?.status === "IN_PROGRESS") {
            status = "IN_PROGRESS";
            previousLessonCompleted = false;
          } else if (lesson.isUnlockedDefault || previousLessonCompleted) {
            status = "AVAILABLE";
            previousLessonCompleted = false;
          } else {
            status = "LOCKED";
            previousLessonCompleted = false;
          }

          return {
            ...lesson,
            userStatus: status,
            scorePercent: userProgress?.scorePercent ?? null,
            completedSections: userProgress?.completedSections ?? 0,
          };
        });

        return {
          ...mod,
          lessons,
        };
      });

      return {
        ...lvl,
        modules,
      };
    });

    return mappedLevels;
  }

  /**
   * Lấy chi tiết một bài học (nội dung sections, bài tập exercises, từ vựng)
   */
  static async getLessonDetails(lessonCode: string, learnerProfileId: string) {
    const lesson = await prisma.lesson.findUnique({
      where: { code: lessonCode },
      include: {
        module: {
          include: {
            courseLevel: true,
          },
        },
        sections: {
          orderBy: { orderIndex: "asc" },
        },
        exercises: {
          orderBy: { orderIndex: "asc" },
          include: {
            options: {
              orderBy: { orderIndex: "asc" },
            },
          },
        },
        vocabularies: {
          include: {
            examples: true,
          },
        },
        grammarPoints: true,
        progress: {
          where: { learnerProfileId },
        },
      },
    });

    if (!lesson) {
      return null;
    }

    // Tìm bài học kế tiếp theo đúng thứ tự lộ trình (CourseLevel -> Module -> Lesson)
    const orderedLessons = await prisma.lesson.findMany({
      select: {
        code: true,
        title: true,
        orderIndex: true,
        module: {
          select: {
            title: true,
            orderIndex: true,
            courseLevel: {
              select: {
                code: true,
                orderIndex: true,
              },
            },
          },
        },
      },
      orderBy: [
        { module: { courseLevel: { orderIndex: "asc" } } },
        { module: { orderIndex: "asc" } },
        { orderIndex: "asc" },
      ],
    });

    const currentIndex = orderedLessons.findIndex((item) => item.code === lesson.code);
    const nextRaw =
      currentIndex >= 0 && currentIndex < orderedLessons.length - 1
        ? orderedLessons[currentIndex + 1]
        : null;

    const nextLesson = nextRaw
      ? {
          code: nextRaw.code,
          title: nextRaw.title,
          moduleTitle: nextRaw.module.title,
          levelCode: nextRaw.module.courseLevel.code,
        }
      : null;

    return {
      ...lesson,
      nextLesson,
    };
  }

  /**
   * Cập nhật tiến độ hoàn thành bài học
   */
  static async submitLessonProgress(params: {
    learnerProfileId: string;
    lessonId: string;
    completedSections: number;
    totalSections: number;
    scorePercent: number;
    isFinished: boolean;
    durationMinutes?: number;
  }) {
    const {
      learnerProfileId,
      lessonId,
      completedSections,
      totalSections,
      scorePercent,
      isFinished,
      durationMinutes = 10,
    } = params;

    const PASSING_SCORE = 80;
    const passed = isFinished && scorePercent >= PASSING_SCORE;
    const status = passed ? "COMPLETED" : "IN_PROGRESS";

    // 1. Cập nhật LessonProgress (chỉ mở khóa bài sau khi đạt >= 80%)
    const progress = await prisma.lessonProgress.upsert({
      where: {
        learnerProfileId_lessonId: {
          learnerProfileId,
          lessonId,
        },
      },
      update: {
        completedSections,
        totalSections,
        scorePercent,
        status,
        lastStudiedAt: new Date(),
        completedAt: passed ? new Date() : undefined,
      },
      create: {
        learnerProfileId,
        lessonId,
        completedSections,
        totalSections,
        scorePercent,
        status,
        lastStudiedAt: new Date(),
        completedAt: passed ? new Date() : undefined,
      },
    });

    // 2. Chỉ khi đạt >= 80%: tự động nạp từ vựng vào Flashcard SRS
    if (passed) {
      await SrsService.addLessonVocabulariesToFlashcards(learnerProfileId, lessonId);
    }

    // 3. Ghi nhận hoạt động vào Analytics
    await AnalyticsService.logActivity({
      learnerProfileId,
      activityType: "LESSON",
      durationMinutes,
      itemsCompleted: completedSections,
      lessonFinished: passed,
    });

    return {
      ...progress,
      passed,
      requiredScore: PASSING_SCORE,
    };
  }
}
