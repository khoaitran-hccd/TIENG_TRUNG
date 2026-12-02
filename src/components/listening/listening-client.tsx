"use client";

import { useState, useMemo } from "react";
import {
  Volume2,
  Headphones,
  Play,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Eye,
  EyeOff,
  Flame,
} from "lucide-react";
import { playMandarinTTS } from "@/lib/audio/speech";
import { cn } from "@/lib/utils";

export interface ListeningItem {
  id: string;
  chineseText: string;
  pinyinText: string;
  meaningVi: string;
  hskLevel: string;
}

export function ListeningClient({ items }: { items: ListeningItem[] }) {
  const [levelFilter, setLevelFilter] = useState<string>("ALL");
  const [speed, setSpeed] = useState<number>(0.9);
  const [showScript, setShowScript] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [roundKey, setRoundKey] = useState(0);
  const [score, setScore] = useState({ correct: 0, total: 0, combo: 0 });

  const pool = useMemo(() => {
    const filtered = items.filter((it) => levelFilter === "ALL" || it.hskLevel === levelFilter);
    return filtered.length >= 4 ? filtered : items;
  }, [items, levelFilter]);

  const currentChallenge = useMemo(() => {
    if (pool.length < 4) return null;
    const targetIdx = (roundKey * 7 + 3) % pool.length;
    const target = pool[targetIdx];

    const distractors: ListeningItem[] = [];
    let offset = 1;
    while (distractors.length < 3 && offset < pool.length) {
      const candidate = pool[(targetIdx + offset * 5) % pool.length];
      if (
        candidate.id !== target.id &&
        candidate.meaningVi !== target.meaningVi &&
        !distractors.some((d) => d.meaningVi === candidate.meaningVi)
      ) {
        distractors.push(candidate);
      }
      offset++;
    }

    const options = [target, ...distractors].sort(
      (a, b) =>
        ((a.chineseText.charCodeAt(0) + roundKey * 3) % 11) -
        ((b.chineseText.charCodeAt(0) + roundKey * 3) % 11)
    );

    return { target, options };
  }, [pool, roundKey]);

  const handleNext = () => {
    setSelectedOption(null);
    setShowScript(false);
    const nextKey = roundKey + 1;
    setRoundKey(nextKey);
    const nextIdx = (nextKey * 7 + 3) % pool.length;
    if (pool[nextIdx]) {
      playMandarinTTS(pool[nextIdx].chineseText, speed);
    }
  };

  if (!currentChallenge) {
    return (
      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500">
        Chưa đủ dữ liệu câu ví dụ trong cơ sở dữ liệu.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Level Filter & Stats */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {["ALL", "HSK1", "HSK2", "HSK3"].map((lvl) => (
            <button
              key={lvl}
              onClick={() => {
                setLevelFilter(lvl);
                setSelectedOption(null);
                setShowScript(false);
                setRoundKey((k) => k + 1);
              }}
              className={cn(
                "px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all",
                levelFilter === lvl
                  ? "bg-brand-500 text-white border-brand-500 shadow-sm"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-brand-500"
              )}
            >
              {lvl === "ALL" ? `Tất cả (${items.length} câu)` : lvl}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {score.combo >= 2 && (
            <span className="px-2.5 py-1 rounded-full bg-orange-100 dark:bg-orange-950 text-orange-600 dark:text-orange-400 text-xs font-extrabold flex items-center gap-1">
              <Flame className="w-3.5 h-3.5" /> Combo x{score.combo}
            </span>
          )}
          <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">
            Đúng: {score.correct}/{score.total}
          </span>
        </div>
      </div>

      {/* Audio Player Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-brand-100 dark:bg-brand-950 text-brand-600 dark:text-brand-400 flex items-center justify-center font-bold text-xs">
              <Headphones className="w-4 h-4" />
            </span>
            <span className="font-bold text-sm text-slate-800 dark:text-slate-200">
              Cấp độ: {currentChallenge.target.hskLevel}
            </span>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
            {[0.7, 0.9, 1.1].map((spd) => (
              <button
                key={spd}
                onClick={() => setSpeed(spd)}
                className={cn(
                  "px-2.5 py-1 rounded-lg text-xs font-bold transition-all",
                  speed === spd
                    ? "bg-white dark:bg-slate-700 text-brand-600 dark:text-brand-400 shadow-sm"
                    : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                )}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center py-4 space-y-4">
          <button
            onClick={() => playMandarinTTS(currentChallenge.target.chineseText, speed)}
            className="w-20 h-20 rounded-full bg-gradient-to-tr from-brand-600 to-teal-400 text-white shadow-xl shadow-brand-500/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
            title="Phát âm thanh"
          >
            <Play className="w-8 h-8 fill-white ml-1" />
          </button>
          <p className="text-xs font-medium text-slate-400">
            Nhấn nút để nghe đoạn hội thoại (tốc độ {speed}x)
          </p>

          <button
            onClick={() => setShowScript(!showScript)}
            className="text-xs font-semibold text-slate-500 hover:text-brand-600 flex items-center gap-1.5"
          >
            {showScript ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {showScript ? "Ẩn văn bản gốc" : "Xem gợi ý chữ Hán & Pinyin"}
          </button>

          {showScript && (
            <div className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-center space-y-1">
              <p className="text-xl font-bold font-chinese text-slate-900 dark:text-white">
                {currentChallenge.target.chineseText}
              </p>
              <p className="text-sm font-semibold text-brand-600 dark:text-brand-400">
                {currentChallenge.target.pinyinText}
              </p>
            </div>
          )}
        </div>

        <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <h4 className="font-bold text-slate-900 dark:text-white text-base">
            Nghe và chọn nghĩa tiếng Việt đúng nhất:
          </h4>

          <div className="space-y-2.5">
            {currentChallenge.options.map((opt) => {
              const isSelected = selectedOption === opt.id;
              const isCorrect = opt.id === currentChallenge.target.id;
              const isAnswered = selectedOption !== null;

              let style =
                "border-slate-200 dark:border-slate-800 hover:border-brand-500 hover:bg-brand-50/40 dark:hover:bg-slate-800";
              if (isAnswered) {
                if (isCorrect) {
                  style =
                    "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200";
                } else if (isSelected && !isCorrect) {
                  style =
                    "border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200";
                } else {
                  style = "opacity-45 border-slate-200 dark:border-slate-800";
                }
              }

              return (
                <button
                  key={opt.id}
                  disabled={isAnswered}
                  onClick={() => {
                    setSelectedOption(opt.id);
                    setShowScript(true);
                    setScore((prev) => ({
                      correct: prev.correct + (isCorrect ? 1 : 0),
                      total: prev.total + 1,
                      combo: isCorrect ? prev.combo + 1 : 0,
                    }));
                  }}
                  className={cn(
                    "w-full p-4 rounded-2xl border text-left font-medium text-sm transition-all flex items-center justify-between gap-2",
                    style
                  )}
                >
                  <span>{opt.meaningVi}</span>
                  {isAnswered && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  )}
                  {isAnswered && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {selectedOption !== null && (
          <div className="flex justify-end pt-2">
            <button
              onClick={handleNext}
              className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs shadow-md flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Câu nghe tiếp theo
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
