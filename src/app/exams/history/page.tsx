import Link from "next/link";
import { ArrowLeft, Trophy, Clock, CheckCircle2, XCircle } from "lucide-react";
import { getExamHistoryAction } from "@/server/actions/exam-actions";
import { formatVietnamDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ExamHistoryPage() {
  const history = await getExamHistoryAction();

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <Link
            href="/exams"
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 flex items-center gap-1 mb-1"
          >
            <ArrowLeft className="w-4 h-4" /> Quay lại đề thi
          </Link>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Lịch sử thi thử HSK
          </h1>
        </div>
      </div>

      {history.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-400 space-y-3">
          <Clock className="w-12 h-12 mx-auto text-slate-300" />
          <p className="font-semibold text-slate-700 dark:text-slate-300">
            Bạn chưa làm bài thi thử nào
          </p>
          <Link
            href="/exams"
            className="inline-block px-5 py-2.5 rounded-xl bg-purple-600 text-white font-bold text-xs"
          >
            Bắt đầu làm bài thi đầu tiên
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {history.map((attempt) => (
            <div
              key={attempt.id}
              className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300">
                    {attempt.exam.hskLevel}
                  </span>
                  <h4 className="font-bold text-slate-900 dark:text-white">
                    {attempt.exam.title}
                  </h4>
                </div>
                <p className="text-xs text-slate-400">
                  Ngày làm bài: {formatVietnamDate(attempt.submittedAt)} • Thời gian:{" "}
                  {Math.round(attempt.durationSeconds / 60)} phút
                </p>
                <div className="flex gap-4 text-xs font-medium text-slate-500 pt-1">
                  <span>Nghe: {attempt.listeningScore}đ</span>
                  <span>•</span>
                  <span>Đọc: {attempt.readingScore}đ</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <span
                    className={`text-2xl font-black ${
                      attempt.isPassed ? "text-emerald-600" : "text-amber-600"
                    }`}
                  >
                    {attempt.totalScore}
                  </span>
                  <span className="text-xs text-slate-400"> / 200đ</span>
                  <p
                    className={`text-[11px] font-bold ${
                      attempt.isPassed ? "text-emerald-600" : "text-amber-600"
                    }`}
                  >
                    {attempt.isPassed ? "ĐẠT CHUẨN" : "CHƯA ĐẠT"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
