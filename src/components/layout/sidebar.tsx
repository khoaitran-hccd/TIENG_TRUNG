"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Map,
  Grid,
  Layers,
  Headphones,
  Mic,
  PenTool,
  BookOpen,
  Search,
  Award,
  BarChart3,
  Settings,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Tổng quan", icon: LayoutDashboard },
  { href: "/curriculum", label: "Lộ trình học", icon: Map },
  { href: "/pinyin", label: "Học Pinyin", icon: Grid },
  { href: "/flashcards", label: "Flashcards SRS", icon: Layers },
  { href: "/listening", label: "Luyện nghe", icon: Headphones },
  { href: "/speaking", label: "Luyện nói & AI", icon: Mic },
  { href: "/writing", label: "Luyện viết chữ Hán", icon: PenTool },
  { href: "/grammar", label: "Ngữ pháp", icon: BookOpen },
  { href: "/dictionary", label: "Từ điển cá nhân", icon: Search },
  { href: "/exams", label: "Thi thử HSK", icon: Award },
  { href: "/analytics", label: "Thống kê", icon: BarChart3 },
  { href: "/settings", label: "Cài đặt & Sao lưu", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex w-64 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 h-screen sticky top-0">
      {/* Brand Logo */}
      <div className="h-16 flex items-center px-6 border-b border-slate-200 dark:border-slate-800 gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-brand-400 flex items-center justify-center text-white shadow-md shadow-brand-500/20 font-bold text-xl">
          汉
        </div>
        <div>
          <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-brand-600 to-teal-500 dark:from-brand-400 dark:to-teal-300 bg-clip-text text-transparent">
            HANZIPATH
          </span>
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Học tiếng Trung từ số 0
          </p>
        </div>
      </div>

      {/* Nav Menu */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-150",
                isActive
                  ? "bg-brand-500 text-white shadow-sm shadow-brand-500/30 font-semibold"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60"
              )}
            >
              <Icon className={cn("w-4 h-4", isActive ? "text-white" : "text-slate-400")} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>

      {/* Footer Level Info */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <div className="p-3 bg-brand-50 dark:bg-slate-800/80 rounded-xl border border-brand-100 dark:border-slate-700/60 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-brand-500 text-white">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Mục tiêu hiện tại</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white">A0 → HSK 3</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
