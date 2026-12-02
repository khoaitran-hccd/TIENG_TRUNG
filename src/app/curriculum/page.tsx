import Link from "next/link";
import {
  CheckCircle2,
  Lock,
  PlayCircle,
  Clock,
  Sparkles,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import { AnalyticsService } from "@/server/services/analytics-service";
import { CurriculumService } from "@/server/services/curriculum-service";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function CurriculumPage() {
  const profile = await AnalyticsService.getOrCreateProfile();
  const roadmap = await CurriculumService.getCurriculumRoadmap(profile.id);

  // Tính tổng số bài học & bài học tiếp theo
  let totalLessons = 0;
  let completedLessons = 0;
  let todayLesson: { code: string; title: string; estimatedMinutes: number } | null = null;

  for (const lvl of roadmap) {
    for (const mod of lvl.modules) {
      for (const les of mod.lessons) {
        totalLessons++;
        if (les.userStatus === "COMPLETED") {
          completedLessons++;
        } else if (!todayLesson && (les.userStatus === "IN_PROGRESS" || les.userStatus === "AVAILABLE")) {
          todayLesson = {
            code: les.code,
            title: les.title,
            estimatedMinutes: les.estimatedMinutes,
          };
        }
      }
    }
  }

  const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 text-xs font-semibold border border-brand-200 dark:border-brand-800">
          <Sparkles className="w-3.5 h-3.5" />
          Tiêu chuẩn HSK 3.0 & Tiếng Trung Công xưởng Linh kiện Điện tử
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Lộ trình học tập theo từng ngày
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-3xl">
          Chỉ cần đi lần lượt từng bài mỗi ngày từ A0 đến HSK 3 kết hợp thực chiến Công xưởng Điện tử (SMT, PCB, QC, Kho & ESD). Hoàn thành bài trước sẽ tự động mở khóa bài tiếp theo.
        </p>
      </div>

      {/* Daily Progress & Quick Start Card */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-brand-600 to-teal-600 text-white shadow-lg shadow-brand-500/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2 flex-1">
          <div className="flex items-center justify-between text-xs font-bold text-teal-100">
            <span>TIẾN ĐỘ LỘ TRÌNH TOÀN KHÓA</span>
            <span>{completedLessons}/{totalLessons} bài học ({progressPercent}%)</span>
          </div>
          <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          {todayLesson && (
            <p className="text-sm font-medium text-teal-50 pt-1">
              🎯 <strong>Mục tiêu hôm nay:</strong> {todayLesson.title} (~{todayLesson.estimatedMinutes} phút)
            </p>
          )}
        </div>

        {todayLesson && (
          <Link
            href={`/lessons/${todayLesson.code}`}
            className="px-6 py-3 rounded-2xl bg-white text-brand-700 font-extrabold text-sm shadow-md hover:bg-teal-50 transition-all flex items-center gap-2 shrink-0 w-fit"
          >
            <PlayCircle className="w-5 h-5" />
            Vào học hôm nay
          </Link>
        )}
      </div>

      {/* Levels list */}
      <div className="space-y-12">
        {roadmap.map((level) => (
          <div key={level.id} className="space-y-6">
            {/* Level Title Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 gap-2">
              <div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 mr-2">
                  {level.code}
                </span>
                <span className="text-xl font-bold text-slate-900 dark:text-white">
                  {level.title}
                </span>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {level.description}
                </p>
              </div>
            </div>

            {/* Modules in Level */}
            <div className="space-y-6">
              {level.modules.map((mod) => (
                <div
                  key={mod.id}
                  className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4"
                >
                  <div className="space-y-1">
                    <h3 className="font-bold text-slate-900 dark:text-white text-base">
                      {mod.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {mod.description}
                    </p>
                  </div>

                  {/* Lessons Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    {mod.lessons.map((lesson) => {
                      const isCompleted = lesson.userStatus === "COMPLETED";
                      const isAvailable = lesson.userStatus === "AVAILABLE";
                      const isLocked = lesson.userStatus === "LOCKED";
                      const isInProgress = lesson.userStatus === "IN_PROGRESS";

                      return (
                        <div
                          key={lesson.id}
                          className={cn(
                            "p-5 rounded-2xl border transition-all flex flex-col justify-between space-y-4",
                            isCompleted &&
                              "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/60",
                            (isAvailable || isInProgress) &&
                              "bg-white dark:bg-slate-800/80 border-brand-300 dark:border-brand-700 shadow-md shadow-brand-500/5 hover:border-brand-500",
                            isLocked &&
                              "bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 opacity-60 cursor-not-allowed"
                          )}
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span
                                className={cn(
                                  "text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md",
                                  isCompleted &&
                                    "bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300",
                                  (isAvailable || isInProgress) &&
                                    "bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-300",
                                  isLocked &&
                                    "bg-slate-200 dark:bg-slate-800 text-slate-500"
                                )}
                              >
                                {lesson.code}
                              </span>

                              {isCompleted && (
                                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                                  <CheckCircle2 className="w-4 h-4" /> Đã hoàn thành (
                                  {lesson.scorePercent}%)
                                </span>
                              )}
                              {isInProgress && (
                                <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 dark:text-brand-400">
                                  Đang học dở
                                </span>
                              )}
                              {isLocked && (
                                <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                                  <Lock className="w-3.5 h-3.5" /> Chưa mở khóa
                                </span>
                              )}
                            </div>

                            <h4 className="font-bold text-slate-900 dark:text-white text-base">
                              {lesson.title}
                            </h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                              {lesson.description}
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                            <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" /> {lesson.estimatedMinutes}p
                              </span>
                              <span>•</span>
                              <span>{lesson._count.sections} phần</span>
                              <span>•</span>
                              <span>{lesson._count.vocabularies} từ</span>
                            </div>

                            {!isLocked ? (
                              <Link
                                href={`/lessons/${lesson.code}`}
                                className={cn(
                                  "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold shadow-sm transition-all",
                                  isCompleted
                                    ? "bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                                    : "bg-brand-500 hover:bg-brand-600 text-white"
                                )}
                              >
                                {isCompleted ? "Ôn lại" : "Vào học"}
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            ) : (
                              <button
                                disabled
                                className="px-3 py-1.5 rounded-xl text-xs font-medium text-slate-400 bg-slate-100 dark:bg-slate-800 flex items-center gap-1"
                              >
                                <Lock className="w-3 h-3" /> Khóa
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
