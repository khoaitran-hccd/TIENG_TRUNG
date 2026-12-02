"use server";

import { ExamService } from "../services/exam-service";
import { AnalyticsService } from "../services/analytics-service";
import { revalidatePath } from "next/cache";

export async function getExamsAction(hskLevel?: string) {
  return ExamService.getExams(hskLevel);
}

export async function getExamForRunnerAction(examId: string) {
  return ExamService.getExamForRunner(examId);
}

export async function submitExamAction(params: {
  examId: string;
  mode: "PRACTICE" | "TIMED_EXAM";
  durationSeconds: number;
  answers: Array<{
    examQuestionId: string;
    selectedOptionId?: string;
    userAnswerText?: string;
  }>;
}) {
  const profile = await AnalyticsService.getOrCreateProfile();
  const res = await ExamService.submitExam({
    ...params,
    learnerProfileId: profile.id,
  });

  revalidatePath("/");
  revalidatePath("/exams");
  revalidatePath("/exams/history");
  return res;
}

export async function getExamHistoryAction() {
  const profile = await AnalyticsService.getOrCreateProfile();
  return ExamService.getAttemptHistory(profile.id);
}
