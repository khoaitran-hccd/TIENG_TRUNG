import Link from "next/link";
import { Award, Clock, HelpCircle, ArrowRight, History, Sparkles } from "lucide-react";
import { getExamsAction } from "@/server/actions/exam-actions";

export const dynamic = "force-dynamic";

export default async function ExamsPage() {
  const exams = await getExamsAction();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Đề thi mô phỏng định dạng chuẩn HSK
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Thi thử & Luyện đề HSK
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Đánh giá năng lực thực tế qua đề thi phân tách kỹ năng Nghe và Đọc hiểu. Chấm điểm tự động minh bạch.
          </p>
        </div>

        <Link
          href="/exams/history"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-xs transition-colors shrink-0"
        >
          <History className="w-4 h-4 text-brand-500" />
          <span>Lịch sử bài thi</span>
        </Link>
      </div>

      {/* Exam Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {exams.map((exam) => (
          <div
            key={exam.id}
            className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-purple-500 transition-all flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300">
                  {exam.hskLevel}
                </span>
                <span className="text-xs text-slate-400 font-semibold">{exam.code}</span>
              </div>

              <h3 className="font-extrabold text-xl text-slate-900 dark:text-white">
                {exam.title}
              </h3>

              <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-500 pt-1">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-purple-500" /> Thời gian: {exam.totalTimeMinutes} phút
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-purple-500" /> {exam.totalQuestions} câu hỏi
                </span>
                <span>•</span>
                <span>Điểm đạt: {exam.passingScore}/200</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400">
                Đã làm: {exam._count.attempts} lượt
              </span>

              <Link
                href={`/exams/${exam.id}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-600/20 transition-all"
              >
                <span>Bắt đầu làm đề</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
