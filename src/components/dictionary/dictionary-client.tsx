"use client";

import { useState } from "react";
import { Search, Volume2, BookOpen } from "lucide-react";
import { playMandarinTTS } from "@/lib/audio/speech";
import { cn } from "@/lib/utils";

interface VocabItem {
  id: string;
  simplified: string;
  pinyin: string;
  meaningVi: string;
  partOfSpeech?: string | null;
  hskLevel: string;
  examples: Array<{
    chineseText: string;
    pinyinText: string;
    meaningVi: string;
  }>;
}

export function DictionaryClient({ vocabularies }: { vocabularies: VocabItem[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState<string>("ALL");

  const filtered = vocabularies.filter((voc) => {
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      voc.simplified.includes(q) ||
      voc.pinyin.toLowerCase().includes(q) ||
      voc.meaningVi.toLowerCase().includes(q);

    const matchesLevel = selectedLevel === "ALL" || voc.hskLevel === selectedLevel;

    return matchesQuery && matchesLevel;
  });

  return (
    <div className="space-y-6">
      {/* Search Input and Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm theo chữ Hán, Pinyin hoặc nghĩa tiếng Việt (ví dụ: 你, ni, xin chào)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:border-brand-500 shadow-sm"
          />
        </div>

        {/* Level Filters */}
        <div className="flex gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl">
          {["ALL", "A0", "HSK1", "HSK2", "HSK3"].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setSelectedLevel(lvl)}
              className={cn(
                "px-3 py-1.5 rounded-xl font-bold text-xs transition-colors",
                selectedLevel === lvl
                  ? "bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              {lvl === "ALL" ? "Tất cả" : lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <p className="text-xs font-semibold text-slate-400">
        Tìm thấy {filtered.length} từ vựng
      </p>

      {/* Vocab Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((voc) => (
          <div
            key={voc.id}
            className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-brand-500 transition-all space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400">
                  {voc.hskLevel}
                </span>
                <button
                  onClick={() => playMandarinTTS(voc.simplified)}
                  className="p-2 rounded-xl text-slate-400 hover:text-brand-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              <div>
                <span className="text-3xl font-black text-slate-900 dark:text-white font-chinese mr-2">
                  {voc.simplified}
                </span>
                <span className="text-sm font-bold text-brand-600 dark:text-brand-400 font-sans">
                  [{voc.pinyin}]
                </span>
              </div>

              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                {voc.meaningVi}
              </p>
            </div>

            {/* Example sentence */}
            {voc.examples[0] && (
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-0.5 text-xs">
                <p className="font-bold font-chinese text-slate-800 dark:text-slate-200">
                  {voc.examples[0].chineseText}
                </p>
                <p className="text-[11px] text-slate-500">{voc.examples[0].meaningVi}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
