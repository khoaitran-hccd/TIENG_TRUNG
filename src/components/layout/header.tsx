"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { Sun, Moon, Flame, ShieldCheck, LogOut, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { logoutAction } from "@/server/actions/auth-actions";

export function Header({
  displayName = "Khách",
  employeeId,
  role,
  streak = 0,
  isLoggedIn = false,
}: {
  displayName?: string;
  employeeId?: string;
  role?: "USER" | "ADMIN";
  streak?: number;
  isLoggedIn?: boolean;
}) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-30 px-4 sm:px-6 flex items-center justify-between gap-2">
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
        {employeeId && (
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-mono font-bold flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-brand-500" /> ID: {employeeId}
          </span>
        )}
      </div>

      {/* Badges & Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        {isLoggedIn && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-amber-600 dark:text-amber-400 font-bold text-xs shadow-sm">
            <Flame className="w-4 h-4 fill-amber-500 text-amber-500 animate-pulse" />
            <span data-testid="user-streak">{streak} ngày</span>
          </div>
        )}

        {isLoggedIn && role === "ADMIN" && (
          <Link
            href="/admin"
            className="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-bold flex items-center gap-1.5 hover:bg-indigo-100 transition-colors"
          >
            <Users className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Quản trị</span>
          </Link>
        )}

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

        {isLoggedIn && (
          <form action={logoutAction}>
            <button
              type="submit"
              className="p-2 sm:px-3 sm:py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-rose-600 hover:border-rose-300 text-xs font-bold flex items-center gap-1.5 transition-colors"
              title="Đăng xuất"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Thoát</span>
            </button>
          </form>
        )}
      </div>
    </header>
  );
}
