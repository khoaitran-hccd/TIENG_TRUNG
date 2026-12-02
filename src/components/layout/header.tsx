"use client";

import { useTheme } from "next-themes";
import { Sun, Moon, Flame, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";

export function Header({
  displayName = "Người học HanziPath",
  streak = 0,
}: {
  displayName?: string;
  streak?: number;
}) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-30 px-4 sm:px-6 flex items-center justify-between">
      {/* Mobile Title */}
      <div className="flex items-center gap-3 lg:hidden">
        <div className="w-8 h-8 rounded-lg bg-brand-500 text-white flex items-center justify-center font-bold text-sm">
          汉
        </div>
        <span className="font-bold text-slate-900 dark:text-white tracking-tight">
          HANZIPATH
        </span>
      </div>

      {/* Desktop Greeting */}
      <div className="hidden lg:flex items-center gap-2">
        <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          Xin chào, <span className="text-brand-600 dark:text-brand-400">{displayName}</span>
        </h2>
        <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 flex items-center gap-1">
          <ShieldCheck className="w-3 h-3 text-brand-500" /> Bản cá nhân Offline-ready
        </span>
      </div>

      {/* Badges & Actions */}
      <div className="flex items-center gap-3">
        {/* Streak Flame */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-amber-600 dark:text-amber-400 font-bold text-xs shadow-sm">
          <Flame className="w-4 h-4 fill-amber-500 text-amber-500 animate-pulse" />
          <span data-testid="user-streak">{streak} ngày liên tiếp</span>
        </div>

        {/* Theme Toggle Button */}
        {mounted && (
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Chuyển chế độ Sáng / Tối"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600" />
            )}
          </button>
        )}
      </div>
    </header>
  );
}
