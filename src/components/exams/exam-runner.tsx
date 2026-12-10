"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Clock,
  Volume2,
  CheckCircle2,
  XCircle,
  Trophy,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
} from "lucide-react";
import { playMandarinTTS, extractChineseFromPromptForTTS } from "@/lib/audio/speech";
import { submitExamAction } from "@/server/actions/exam-actions";
import { cn } from "@/lib/utils";

interface ExamQuestionItem {
  id: string;
  section: string;
  questionNum: number;
  promptText?: string | null;
  points: number;
  options: Array<{
    id: string;
    optionLabel: string;
    content: string;
  }>;
}

interface ExamRunnerProps {
  exam: {
    id: string;
    code: string;
    title: string;
    hskLevel: string;
    totalTimeMinutes: number;
    totalQuestions: number;
    passingScore: number;
    questions: ExamQuestionItem[];
  };
}

export function ExamRunner({ exam }: ExamRunnerProps) {
  const [mode, setMode] = useState<"TIMED_EXAM" | "PRACTICE">("TIMED_EXAM");
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({}); // questionId -> optionId
  const [secondsRemaining, setSecondsRemaining] = useState(exam.totalTimeMinutes * 60);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<any | null>(null);

  // Đếm ngược thời gian nếu ở chế độ TIMED_EXAM
  useEffect(() => {
    if (mode !== "TIMED_EXAM" || result) return;

    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [mode, result]);

  const currentQ = exam.questions[currentQuestionIdx];

  const handleSelectOption = (questionId: string, optionId: string) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
  };

  const handleSubmitExam = async () => {
    setIsSubmitting(true);
    const answersPayload = exam.questions.map((q) => ({
      examQuestionId: q.id,
      selectedOptionId: userAnswers[q.id],
    }));

    try {
      const res = await submitExamAction({
        examId: exam.id,
        mode,
        durationSeconds: exam.totalTimeMinutes * 60 - secondsRemaining,
        answers: answersPayload,
      });
      setResult(res);
    } catch (err) {
      console.error("Lỗi khi nộp bài thi:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Format thời gian phút:giây
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // MÀN HÌNH BÁO CÁO KẾT QUẢ THI
  if (result) {
    return (
      <div className="max-w-2xl mx-auto py-10 px-4 text-center space-y-6">
        <div
          className={cn(
            "w-20 h-20 mx-auto rounded-3xl flex items-center justify-center shadow-lg",
            result.isPassed
              ? "bg-emerald-100 text-emerald-600 shadow-emerald-500/20"
              : "bg-amber-100 text-amber-600 shadow-amber-500/20"
          )}
        >
          {result.isPassed ? <Trophy className="w-10 h-10 animate-bounce" /> : <RotateCcw className="w-10 h-10" />}
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
            {exam.code}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {result.isPassed ? "Chúc mừng! Bạn đã ĐẠT kỳ thi thử" : "Bạn chưa đạt điểm chuẩn (120/200)"}
          </h2>
          <p className="text-sm text-slate-500">
            Điểm đạt chuẩn: {result.passingScore} điểm. Đã hoàn thành trong {Math.round(result.durationSeconds / 60)} phút.
          </p>
        </div>

        {/* Bảng điểm chi tiết */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-xs text-slate-500 font-medium">Phần Nghe</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              {result.listeningScore}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Phần Đọc hiểu</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              {result.readingScore}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Tổng điểm</p>
            <p
              className={cn(
                "text-3xl font-black mt-1",
                result.isPassed ? "text-emerald-600" : "text-amber-600"
              )}
            >
              {result.totalScore}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
          <Link
            href="/exams"
            className="px-6 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 font-bold text-sm text-slate-700 dark:text-slate-200"
          >
            Quay lại danh sách đề thi
          </Link>
          <Link
            href="/curriculum"
            className="px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 font-bold text-sm text-white shadow-md shadow-purple-600/20"
          >
            Ôn lại bài học tương ứng
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      {/* Top Header: Timer and Mode Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 gap-3">
        <div>
          <span className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase">
            {exam.hskLevel} • {exam.title}
          </span>
          <h2 className="font-extrabold text-lg text-slate-900 dark:text-white">
            {currentQ ? `Phần: ${currentQ.section === "LISTENING" ? "NGHE HIỂU" : "ĐỌC HIỂU"}` : ""}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {/* Đồng hồ đếm ngược */}
          <div
            className={cn(
              "px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-sm",
              secondsRemaining < 300
                ? "bg-rose-50 text-rose-600 border border-rose-200 animate-pulse"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
            )}
          >
            <Clock className="w-4 h-4 text-purple-600" />
            <span>{formatTime(secondsRemaining)}</span>
          </div>

          <button
            onClick={handleSubmitExam}
            disabled={isSubmitting}
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-600/20"
          >
            {isSubmitting ? "Đang chấm..." : "Nộp bài thi"}
          </button>
        </div>
      </div>

      {/* Question Navigation Bubbles */}
      <div className="flex flex-wrap gap-2 p-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
        {exam.questions.map((q, idx) => {
          const isAnswered = Boolean(userAnswers[q.id]);
          const isCurrent = idx === currentQuestionIdx;

          return (
            <button
              key={q.id}
              onClick={() => setCurrentQuestionIdx(idx)}
              className={cn(
                "w-8 h-8 rounded-lg font-bold text-xs transition-all",
                isCurrent && "ring-2 ring-purple-600 ring-offset-2",
                isAnswered
                  ? "bg-purple-600 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
              )}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Question Card */}
      {currentQ && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300">
              Câu {currentQuestionIdx + 1} / {exam.totalQuestions} ({currentQ.points} điểm)
            </span>

            {/* Nút phát audio nếu có đề bài nghe */}
            {currentQ.promptText && currentQ.section === "LISTENING" && (
              <button
                onClick={() => {
                  const chineseText = extractChineseFromPromptForTTS(currentQ.promptText || "");
                  if (chineseText) {
                    playMandarinTTS(chineseText, 0.85);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300 hover:bg-purple-100 font-bold text-xs"
              >
                <Volume2 className="w-4 h-4" /> Nghe lại âm thanh
              </button>
            )}
          </div>

          <p className="text-base font-bold text-slate-900 dark:text-white leading-relaxed">
            {currentQ.promptText}
          </p>

          {/* Options */}
          <div className="space-y-3 pt-2">
            {currentQ.options.map((opt) => {
              const isSelected = userAnswers[currentQ.id] === opt.id;

              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(currentQ.id, opt.id)}
                  className={cn(
                    "w-full p-4 rounded-2xl border text-left text-sm font-medium transition-all flex items-center justify-between",
                    isSelected
                      ? "border-purple-600 bg-purple-50/60 dark:bg-purple-950/40 text-purple-900 dark:text-purple-100 font-bold"
                      : "border-slate-200 dark:border-slate-800 hover:border-purple-500 hover:bg-slate-50 dark:hover:bg-slate-800"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold",
                        isSelected
                          ? "bg-purple-600 text-white"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                      )}
                    >
                      {opt.optionLabel}
                    </span>
                    <span>{opt.content}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Bottom navigation buttons */}
          <div className="flex justify-between pt-6 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => setCurrentQuestionIdx((prev) => Math.max(0, prev - 1))}
              disabled={currentQuestionIdx === 0}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 disabled:opacity-30"
            >
              Câu trước
            </button>
            <button
              onClick={() =>
                setCurrentQuestionIdx((prev) =>
                  Math.min(exam.questions.length - 1, prev + 1)
                )
              }
              disabled={currentQuestionIdx === exam.questions.length - 1}
              className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold disabled:opacity-30"
            >
              Câu sau
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
