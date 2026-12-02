import Link from "next/link";
import {
  Flame,
  BookOpen,
  Layers,
  Clock,
  ArrowRight,
  Sparkles,
  Grid,
  PenTool,
  Headphones,
  Award,
  CheckCircle2,
} from "lucide-react";
import { AnalyticsService } from "@/server/services/analytics-service";
import { CurriculumService } from "@/server/services/curriculum-service";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const profile = await AnalyticsService.getOrCreateProfile();
  const [stats, roadmap] = await Promise.all([
    AnalyticsService.getDashboardStats(profile.id),
    CurriculumService.getCurriculumRoadmap(profile.id),
  ]);

  // Tìm bài học khả dụng đầu tiên hoặc đang học
  let nextLesson = null;
  for (const lvl of roadmap) {
    for (const mod of lvl.modules) {
      for (const les of mod.lessons) {
        if (les.userStatus === "IN_PROGRESS" || les.userStatus === "AVAILABLE") {
          nextLesson = les;
          break;
        }
      }
      if (nextLesson) break;
    }
    if (nextLesson) break;
  }

  // Lời chào theo giờ
  const hour = new Date().getHours();
  let timeGreeting = "Chào buổi sáng";
  if (hour >= 12 && hour < 18) timeGreeting = "Chào buổi chiều";
  else if (hour >= 18) timeGreeting = "Chào buổi tối";

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-600 via-teal-600 to-emerald-600 p-6 sm:p-8 text-white shadow-xl shadow-brand-500/10">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Lộ trình cá nhân hóa từ A0 đến HSK 3
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {timeGreeting}, {profile.displayName}!
          </h1>
          <p className="text-sm sm:text-base text-teal-100 font-medium leading-relaxed">
            Mỗi ngày một chút kiên trì, người Việt Nam hoàn toàn có thể làm chủ tiếng Trung nhờ nền tảng từ Hán-Việt tương đồng.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            {nextLesson ? (
              <Link
                href={`/lessons/${nextLesson.code}`}
                data-testid="start-learning-btn"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-brand-700 font-bold text-sm shadow-md hover:bg-teal-50 transition-all hover:scale-105 active:scale-95"
              >
                <span>
                  {nextLesson.userStatus === "IN_PROGRESS" ? "Tiếp tục học" : "Bắt đầu học ngay"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <Link
                href="/curriculum"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-brand-700 font-bold text-sm shadow-md hover:bg-teal-50"
              >
                <span>Xem lộ trình toàn diện</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}

            <Link
              href="/flashcards"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-700/60 hover:bg-brand-700 border border-white/20 text-white font-medium text-sm transition-colors"
            >
              <Layers className="w-4 h-4" />
              <span>Ôn tập thẻ ({stats.dueFlashcardsCount})</span>
            </Link>
          </div>
        </div>

        {/* Decorative Watermark */}
        <div className="absolute -right-4 -bottom-10 text-[180px] font-black text-white/10 select-none pointer-events-none">
          学
        </div>
      </div>

      {/* 4 Core Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Streak */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Chuỗi học liên tiếp
            </span>
            <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-500">
              <Flame className="w-4 h-4 fill-amber-500" />
            </div>
          </div>
          <div className="mt-4">
            <span
              data-testid="user-streak"
              className="text-3xl font-extrabold text-slate-900 dark:text-white"
            >
              {stats.streak}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 ml-1.5 font-medium">
              ngày
            </span>
          </div>
        </div>

        {/* Words Learned */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Từ vựng đã thu nạp
            </span>
            <div className="p-2 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-600">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <span
              data-testid="learned-words"
              className="text-3xl font-extrabold text-slate-900 dark:text-white"
            >
              {stats.learnedWordsCount}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 ml-1.5 font-medium">
              từ
            </span>
          </div>
        </div>

        {/* Due Flashcards */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Thẻ cần ôn hôm nay
            </span>
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {stats.dueFlashcardsCount}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 ml-1.5 font-medium">
              thẻ
            </span>
          </div>
        </div>

        {/* Study Time */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Thời gian học tích lũy
            </span>
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {stats.totalMinutes}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 ml-1.5 font-medium">
              phút
            </span>
          </div>
        </div>
      </div>

      {/* Suggested Lesson & Today Goals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Next Lesson Card */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-500 animate-ping" />
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                Bài học tiếp theo
              </h3>
            </div>
            <Link
              href="/curriculum"
              className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1"
            >
              Xem tất cả bài học <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {nextLesson ? (
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                  {nextLesson.code}
                </span>
                <h4 className="font-bold text-slate-900 dark:text-white text-lg">
                  {nextLesson.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {nextLesson.description}
                </p>
                <div className="flex items-center gap-4 pt-2 text-xs text-slate-500 font-medium">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {nextLesson.estimatedMinutes} phút
                  </span>
                  <span>•</span>
                  <span>{nextLesson._count.sections} phần học</span>
                  <span>•</span>
                  <span>{nextLesson._count.exercises} bài tập</span>
                </div>
              </div>

              <Link
                href={`/lessons/${nextLesson.code}`}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm shadow-sm text-center shrink-0"
              >
                Vào học ngay
              </Link>
            </div>
          ) : (
            <div className="p-8 text-center rounded-2xl bg-slate-50 dark:bg-slate-800/40 text-slate-500">
              <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-500 mb-2" />
              <p className="font-semibold text-slate-800 dark:text-slate-200">
                Bạn đã hoàn thành tất cả bài học hiện tại!
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Hãy chuyển sang ôn tập Flashcards hoặc thi thử HSK để củng cố kiến thức.
              </p>
            </div>
          )}
        </div>

        {/* Daily Goals Card */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">
            Mục tiêu hôm nay
          </h3>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-600 dark:text-slate-300">Hoàn thành bài học</span>
                <span className="text-brand-600 dark:text-brand-400">
                  {stats.completedLessonsCount} / {profile.dailyGoal?.targetLessons ?? 1} bài
                </span>
              </div>
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-brand-500 rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.min(
                      100,
                      (stats.completedLessonsCount / (profile.dailyGoal?.targetLessons ?? 1)) * 100
                    )}%`,
                  }}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-600 dark:text-slate-300">Ôn tập Flashcards</span>
                <span className="text-indigo-600 dark:text-indigo-400">
                  {stats.learnedWordsCount} / {profile.dailyGoal?.targetCardsReview ?? 20} thẻ
                </span>
              </div>
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-500 rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.min(
                      100,
                      (stats.learnedWordsCount / (profile.dailyGoal?.targetCardsReview ?? 20)) * 100
                    )}%`,
                  }}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-600 dark:text-slate-300">Thời gian học</span>
                <span className="text-emerald-600 dark:text-emerald-400">
                  {stats.totalMinutes} / {profile.dailyGoal?.targetMinutes ?? 15} phút
                </span>
              </div>
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.min(
                      100,
                      (stats.totalMinutes / (profile.dailyGoal?.targetMinutes ?? 15)) * 100
                    )}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Access Tools */}
      <div className="space-y-4">
        <h3 className="font-bold text-slate-900 dark:text-white text-base">
          Công cụ rèn luyện chuyên sâu
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Link
            href="/pinyin"
            className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand-500 dark:hover:border-brand-500 transition-all hover:shadow-md group flex flex-col items-center text-center space-y-2"
          >
            <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Grid className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Bảng Pinyin</h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Ma trận 4 thanh điệu & Luyện tai
            </p>
          </Link>

          <Link
            href="/flashcards"
            className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand-500 dark:hover:border-brand-500 transition-all hover:shadow-md group flex flex-col items-center text-center space-y-2"
          >
            <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Layers className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Flashcard SRS</h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Lặp lại ngắt quãng SM-2
            </p>
          </Link>

          <Link
            href="/writing"
            className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand-500 dark:hover:border-brand-500 transition-all hover:shadow-md group flex flex-col items-center text-center space-y-2"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <PenTool className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Luyện viết chữ Hán</h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Khung ô lưới & Bút thuận
            </p>
          </Link>

          <Link
            href="/exams"
            className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand-500 dark:hover:border-brand-500 transition-all hover:shadow-md group flex flex-col items-center text-center space-y-2"
          >
            <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Award className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Thi thử HSK</h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Đề bấm giờ & Chấm điểm tự động
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
