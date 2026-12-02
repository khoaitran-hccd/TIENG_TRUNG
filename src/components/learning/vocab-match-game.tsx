"use client";

import { useState, useMemo } from "react";
import { Sparkles, RotateCcw, CheckCircle2, Volume2 } from "lucide-react";
import { playMandarinTTS } from "@/lib/audio/speech";
import { cn } from "@/lib/utils";

interface VocabItem {
  hanzi: string;
  pinyin: string;
  meaning: string;
}

export function VocabMatchGame({ items }: { items: VocabItem[] }) {
  // Lấy tối đa 6 từ để ghép cặp nhanh (vừa mắt, chơi 20 giây/ván)
  const gameItems = useMemo(() => items.slice(0, 6), [items]);
  const [seed, setSeed] = useState(0);

  const { leftCards, rightCards } = useMemo(() => {
    const left = gameItems.map((it, idx) => ({
      id: idx,
      text: it.hanzi,
      sub: it.pinyin,
    }));
    const right = [...gameItems]
      .map((it, idx) => ({ id: idx, text: it.meaning }))
      .sort((a, b) => ((a.id * 7 + seed * 3) % 11) - ((b.id * 7 + seed * 3) % 11));
    return { leftCards: left, rightCards: right };
  }, [gameItems, seed]);

  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [matchedIds, setMatchedIds] = useState<number[]>([]);
  const [wrongPair, setWrongPair] = useState<{ left: number; right: number } | null>(null);

  if (gameItems.length < 2) return null;

  const isAllMatched = matchedIds.length === gameItems.length;

  const handleRightClick = (rightId: number) => {
    if (selectedLeft === null || matchedIds.includes(rightId)) return;

    if (selectedLeft === rightId) {
      setMatchedIds((prev) => [...prev, rightId]);
      setSelectedLeft(null);
      const matched = gameItems[rightId];
      if (matched) playMandarinTTS(matched.hanzi, 0.9);
    } else {
      setWrongPair({ left: selectedLeft, right: rightId });
      setTimeout(() => {
        setWrongPair(null);
        setSelectedLeft(null);
      }, 500);
    }
  };

  const resetGame = () => {
    setMatchedIds([]);
    setSelectedLeft(null);
    setWrongPair(null);
    setSeed((s) => s + 1);
  };

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900/60 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <h4 className="font-bold text-sm text-indigo-950 dark:text-indigo-200">
            Mini-Game: Ghép cặp từ vừa học ({matchedIds.length}/{gameItems.length})
          </h4>
        </div>
        <button
          onClick={resetGame}
          className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Chơi lại
        </button>
      </div>

      {isAllMatched ? (
        <div className="p-4 rounded-xl bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 text-sm font-bold flex items-center justify-between">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            Tuyệt vời! Bạn đã ghép đúng toàn bộ {gameItems.length} cặp từ!
          </span>
          <button
            onClick={resetGame}
            className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold"
          >
            Chơi vòng mới
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {/* Cột trái: Chữ Hán */}
          <div className="space-y-2">
            {leftCards.map((card) => {
              const isMatched = matchedIds.includes(card.id);
              const isSelected = selectedLeft === card.id;
              const isWrong = wrongPair?.left === card.id;

              return (
                <button
                  key={card.id}
                  disabled={isMatched}
                  onClick={() => {
                    setSelectedLeft(card.id);
                    playMandarinTTS(card.text, 0.85);
                  }}
                  className={cn(
                    "w-full p-2.5 rounded-xl border text-left transition-all flex items-center justify-between",
                    isMatched && "bg-emerald-500/15 border-emerald-400 opacity-50",
                    !isMatched && isSelected && "bg-indigo-600 text-white border-indigo-600 shadow-sm",
                    !isMatched && isWrong && "bg-rose-500 text-white border-rose-500",
                    !isMatched && !isSelected && !isWrong && "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-indigo-400"
                  )}
                >
                  <div>
                    <span className="font-bold text-base font-chinese block">{card.text}</span>
                    <span className={cn("text-[11px]", isSelected ? "text-indigo-100" : "text-slate-400")}>
                      {card.sub}
                    </span>
                  </div>
                  <Volume2 className={cn("w-3.5 h-3.5 shrink-0", isSelected ? "text-white" : "text-slate-400")} />
                </button>
              );
            })}
          </div>

          {/* Cột phải: Nghĩa tiếng Việt */}
          <div className="space-y-2">
            {rightCards.map((card) => {
              const isMatched = matchedIds.includes(card.id);
              const isWrong = wrongPair?.right === card.id;

              return (
                <button
                  key={card.id}
                  disabled={isMatched}
                  onClick={() => handleRightClick(card.id)}
                  className={cn(
                    "w-full p-3 rounded-xl border text-left text-xs font-semibold transition-all min-h-[54px] flex items-center",
                    isMatched && "bg-emerald-500/15 border-emerald-400 text-emerald-700 dark:text-emerald-300 opacity-50",
                    !isMatched && isWrong && "bg-rose-500 text-white border-rose-500",
                    !isMatched && !isWrong && "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-indigo-400 text-slate-700 dark:text-slate-200"
                  )}
                >
                  {card.text}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
