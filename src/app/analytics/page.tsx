import {
  Flame,
  Clock,
  BookOpen,
  Layers,
  Award,
  Sparkles,
  BarChart3,
  Calendar,
} from "lucide-react";
import { AnalyticsService } from "@/server/services/analytics-service";
import { SrsService } from "@/server/services/srs-service";

export const dynamic = "force-dynamic";

export default async function AnalyticsPage() {
  const profile = await AnalyticsService.getOrCreateProfile();
  const stats = await AnalyticsService.getDashboardStats(profile.id);
  const flashcardStats = await SrsService.getFlashcardStats(profile.id);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          Dữ liệu thống kê thực tế theo múi giờ Asia/Ho_Chi_Minh
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Báo cáo tiến độ học tập
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Theo dõi chuỗi ngày học, mức độ ghi nhớ từ vựng và thời gian rèn luyện tích lũy.
        </p>
      </div>

      {/* 4 Big Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-amber-500">
            <span className="text-xs font-semibold text-slate-400">Chuỗi ngày học</span>
            <Flame className="w-5 h-5 fill-amber-500" />
          </div>
          <p className="text-4xl font-black text-slate-900 dark:text-white">{stats.streak}</p>
          <p className="text-xs text-slate-400">ngày liên tục</p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-teal-600">
            <span className="text-xs font-semibold text-slate-400">Từ vựng đã học</span>
            <BookOpen className="w-5 h-5" />
          </div>
          <p className="text-4xl font-black text-slate-900 dark:text-white">
            {stats.learnedWordsCount}
          </p>
          <p className="text-xs text-slate-400">từ trong từ điển</p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-indigo-600">
            <span className="text-xs font-semibold text-slate-400">Bài học hoàn thành</span>
            <Award className="w-5 h-5" />
          </div>
          <p className="text-4xl font-black text-slate-900 dark:text-white">
            {stats.completedLessonsCount}
          </p>
          <p className="text-xs text-slate-400">bài trong lộ trình</p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-emerald-600">
            <span className="text-xs font-semibold text-slate-400">Thời gian học</span>
            <Clock className="w-5 h-5" />
          </div>
          <p className="text-4xl font-black text-slate-900 dark:text-white">
            {stats.totalMinutes}
          </p>
          <p className="text-xs text-slate-400">phút tích lũy</p>
        </div>
      </div>

      {/* Vocabulary SRS Distribution */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
        <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <Layers className="w-4 h-4 text-brand-500" /> Phân bổ ghi nhớ từ vựng theo thuật toán SM-2
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="p-5 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 space-y-1">
            <span className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase">
              Từ mới (New)
            </span>
            <p className="text-3xl font-black text-amber-900 dark:text-amber-200">
              {flashcardStats.newCount}
            </p>
            <p className="text-[11px] text-amber-600 dark:text-amber-400">Chưa bắt đầu ôn tập</p>
          </div>

          <div className="p-5 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900 space-y-1">
            <span className="text-xs font-bold text-indigo-700 dark:text-indigo-400 uppercase">
              Đang ôn tập (Learning / Review)
            </span>
            <p className="text-3xl font-black text-indigo-900 dark:text-indigo-200">
              {flashcardStats.learningCount + flashcardStats.reviewCount}
            </p>
            <p className="text-[11px] text-indigo-600 dark:text-indigo-400">Khoảng cách 1-20 ngày</p>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900 space-y-1">
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase">
              Ghi nhớ sâu (Graduated)
            </span>
            <p className="text-3xl font-black text-emerald-900 dark:text-emerald-200">
              {flashcardStats.graduatedCount}
            </p>
            <p className="text-[11px] text-emerald-600 dark:text-emerald-400">Khoảng cách &ge; 21 ngày</p>
          </div>
        </div>
      </div>

      {/* 7-Day Activity Chart */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
        <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <Calendar className="w-4 h-4 text-brand-500" /> Lịch sử hoạt động 7 ngày gần nhất
        </h3>

        {stats.recentActivities.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-6">
            Chưa có hoạt động học nào được ghi nhận. Hãy hoàn thành bài học đầu tiên hôm nay!
          </p>
        ) : (
          <div className="space-y-3">
            {stats.recentActivities.map((act) => (
              <div
                key={act.id}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs"
              >
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-200 mr-2">
                    {act.dateString}
                  </span>
                  <span className="text-slate-400">
                    ({act.totalMinutes} phút học, {act.lessonsFinished} bài xong, {act.cardsReviewed} thẻ ôn)
                  </span>
                </div>
                {act.isStreakQualified && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400 font-bold text-[10px]">
                    🔥 Đạt chuẩn streak
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
