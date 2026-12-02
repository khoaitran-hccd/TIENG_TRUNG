"use client";

import { useState, useMemo } from "react";
import { AlertTriangle, Volume2, Search } from "lucide-react";
import { playMandarinTTS } from "@/lib/audio/speech";
import { cn } from "@/lib/utils";

interface GrammarItem {
  id: string;
  code: string;
  title: string;
  formula: string;
  hskLevel: string;
  explanationVi: string;
  examplesJson: string;
  commonMistakes: string | null;
}

export function GrammarClient({ points }: { points: GrammarItem[] }) {
  const [levelFilter, setLevelFilter] = useState<string>("ALL");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return points.filter((p) => {
      const matchLevel = levelFilter === "ALL" || p.hskLevel === levelFilter;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.formula.toLowerCase().includes(q) ||
        p.explanationVi.toLowerCase().includes(q);
      return matchLevel && matchQuery;
    });
  }, [points, levelFilter, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {["ALL", "A0", "HSK1", "HSK2", "HSK3"].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setLevelFilter(lvl)}
              className={cn(
                "px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all",
                levelFilter === lvl
                  ? "bg-brand-500 text-white border-brand-500 shadow-sm"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-brand-500"
              )}
            >
              {lvl === "ALL" ? `Tất cả (${points.length})` : lvl}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm điểm ngữ pháp..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:border-brand-500"
          />
        </div>
      </div>

      <div className="space-y-6">
        {filtered.map((g) => {
          let examples: Array<{ chinese: string; pinyin: string; meaning: string }> = [];
          try {
            examples = JSON.parse(g.examplesJson);
          } catch {
            examples = [];
          }

          return (
            <div
              key={g.id}
              className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-brand-600 dark:text-brand-400 uppercase tracking-wider">
                    {g.code} • {g.hskLevel}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {g.title}
                  </h3>
                </div>
                <div className="px-4 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 font-mono text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-200 w-fit">
                  {g.formula}
                </div>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {g.explanationVi}
              </p>

              {examples.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {examples.map((ex, idx) => (
                    <button
                      key={idx}
                      onClick={() => playMandarinTTS(ex.chinese, 0.85)}
                      className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 hover:border-brand-500 transition-all text-left flex items-start justify-between gap-3 group"
                    >
                      <div className="space-y-1">
                        <p className="text-base font-bold text-slate-900 dark:text-white font-chinese">
                          {ex.chinese}
                        </p>
                        <p className="text-xs font-medium text-brand-600 dark:text-brand-400">
                          {ex.pinyin}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {ex.meaning}
                        </p>
                      </div>
                      <Volume2 className="w-4 h-4 text-slate-400 group-hover:text-brand-500 shrink-0 mt-1" />
                    </button>
                  ))}
                </div>
              )}

              {g.commonMistakes && (
                <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 flex items-start gap-2.5 text-xs text-rose-800 dark:text-rose-200">
                  <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>Lỗi cần tránh:</strong> {g.commonMistakes}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
