import prisma from "@/lib/db/prisma";
import { AnalyticsService } from "./analytics-service";

export class ExamService {
  /**
   * Lấy danh sách đề thi theo cấp độ HSK
   */
  static async getExams(hskLevel?: string) {
    const where = hskLevel ? { hskLevel } : {};
    const exams = await prisma.exam.findMany({
      where,
      include: {
        _count: {
          select: {
            questions: true,
            attempts: true,
          },
        },
      },
      orderBy: { code: "asc" },
    });

    return exams;
  }

  /**
   * Lấy chi tiết đề thi để làm bài (chưa lộ đáp án đúng ở client)
   */
  static async getExamForRunner(examId: string) {
    const exam = await prisma.exam.findUnique({
      where: { id: examId },
      include: {
        questions: {
          orderBy: [{ section: "asc" }, { questionNum: "asc" }],
          include: {
            options: {
              orderBy: { optionLabel: "asc" },
              select: {
                id: true,
                examQuestionId: true,
                optionLabel: true,
                content: true,
                // Không gửi isCorrect về client trong lúc làm bài thi thử
              },
            },
          },
        },
      },
    });

    return exam;
  }

  /**
   * Nộp bài thi và chấm điểm tự động từ database
   */
  static async submitExam(params: {
    learnerProfileId: string;
    examId: string;
    mode: "PRACTICE" | "TIMED_EXAM";
    durationSeconds: number;
    answers: Array<{
      examQuestionId: string;
      selectedOptionId?: string;
      userAnswerText?: string;
    }>;
  }) {
    const { learnerProfileId, examId, mode, durationSeconds, answers } = params;

    const exam = await prisma.exam.findUnique({
      where: { id: examId },
      include: {
        questions: {
          include: {
            options: true,
          },
        },
      },
    });

    if (!exam) {
      throw new Error("Đề thi không tồn tại.");
    }

    let listeningScore = 0;
    let readingScore = 0;
    let writingScore = 0;
    let totalScore = 0;

    const detailedAnswers: Array<{
      examQuestionId: string;
      selectedOptionId?: string;
      userAnswerText?: string;
      isCorrect: boolean;
      pointsAwarded: number;
    }> = [];

    const answerMap = new Map(answers.map((a) => [a.examQuestionId, a]));

    for (const q of exam.questions) {
      const userAns = answerMap.get(q.id);
      let isCorrect = false;

      if (userAns?.selectedOptionId) {
        const correctOpt = q.options.find((opt) => opt.isCorrect);
        if (correctOpt && correctOpt.id === userAns.selectedOptionId) {
          isCorrect = true;
        }
      }

      const points = isCorrect ? q.points : 0;

      if (q.section === "LISTENING") {
        listeningScore += points;
      } else if (q.section === "READING") {
        readingScore += points;
      } else if (q.section === "WRITING") {
        writingScore += points;
      }

      detailedAnswers.push({
        examQuestionId: q.id,
        selectedOptionId: userAns?.selectedOptionId,
        userAnswerText: userAns?.userAnswerText,
        isCorrect,
        pointsAwarded: points,
      });
    }

    totalScore = listeningScore + readingScore + writingScore;
    const isPassed = totalScore >= exam.passingScore;

    // Lưu kết quả bài thi vào database
    const attempt = await prisma.examAttempt.create({
      data: {
        learnerProfileId,
        examId,
        mode,
        listeningScore,
        readingScore,
        writingScore,
        totalScore,
        isPassed,
        durationSeconds,
        answers: {
          create: detailedAnswers.map((a) => ({
            examQuestionId: a.examQuestionId,
            selectedOptionId: a.selectedOptionId,
            userAnswerText: a.userAnswerText,
            isCorrect: a.isCorrect,
          })),
        },
      },
      include: {
        answers: true,
      },
    });

    // Ghi nhận hoạt động vào Analytics
    await AnalyticsService.logActivity({
      learnerProfileId,
      activityType: "EXAM",
      durationMinutes: durationSeconds / 60,
      itemsCompleted: exam.totalQuestions,
    });

    return {
      attemptId: attempt.id,
      listeningScore,
      readingScore,
      writingScore,
      totalScore,
      passingScore: exam.passingScore,
      isPassed,
      durationSeconds,
      totalQuestions: exam.totalQuestions,
      correctCount: detailedAnswers.filter((a) => a.isCorrect).length,
    };
  }

  /**
   * Lấy lịch sử làm bài thi của người học
   */
  static async getAttemptHistory(learnerProfileId: string) {
    const attempts = await prisma.examAttempt.findMany({
      where: { learnerProfileId },
      orderBy: { submittedAt: "desc" },
      include: {
        exam: true,
      },
    });

    return attempts;
  }
}
