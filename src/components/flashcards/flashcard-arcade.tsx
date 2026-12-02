"use client";

import { useState, useMemo } from "react";
import { Gamepad2, Layers, Volume2, Sparkles, Flame, RotateCcw, CheckCircle2, XCircle, Eye } from "lucide-react";
import { FlashcardDeck } from "./flashcard-view";
import { VocabMatchGame } from "@/components/learning/vocab-match-game";
import { playMandarinTTS } from "@/lib/audio/speech";
import { cn } from "@/lib/utils";

interface ArcadeVocab {
  simplified: string;
  pinyin: string;
  meaningVi: string;
  hskLevel: string;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function FlashcardArcade({
  initialCards,
  stats,
  arcadeVocab,
}: {
  initialCards: any[];
  stats: any;
  arcadeVocab: ArcadeVocab[];
}) {
  const [mode, setMode] = useState<"SRS" | "MATCH" | "AUDIO_QUIZ" | "RECALL">("SRS");
  const [levelFilter, setLevelFilter] = useState<string>("ALL");
  const [roundSeed, setRoundSeed] = useState(1);

  const pool = useMemo(() => {
    const list = arcadeVocab.filter((v) => levelFilter === "ALL" || v.hskLevel === levelFilter);
    return list.length >= 6 ? list : arcadeVocab;
  }, [arcadeVocab, levelFilter]);

  // Match game random 6 items
  const matchItems = useMemo(() => {
    if (pool.length === 0) return [];
    const shuffled = shuffleArray(pool);
    return shuffled.slice(0, 6).map((v) => ({
      hanzi: v.simplified,
      pinyin: v.pinyin,
      meaning: v.meaningVi,
    }));
  }, [pool, roundSeed]);

  // Audio Speed Quiz & Recall Quiz states
  const [quizScore, setQuizScore] = useState({ correct: 0, total: 0, combo: 0 });
  const [quizSeed, setQuizSeed] = useState(1);
  const [selectedAns, setSelectedAns] = useState<string | null>(null);

  const currentQuiz = useMemo(() => {
    if (pool.length < 4) return null;
    const shuffled = shuffleArray(pool);
    const target = shuffled[0];
    const distractors = shuffled.slice(1, 4);
    const options = shuffleArray([target, ...distractors]);
    return { target, options };
  }, [pool, quizSeed]);

  const handleNextQuiz = (speakNext: boolean) => {
    setSelectedAns(null);
    setQuizSeed((s) => s + 1);
    if (speakNext && pool.length > 0) {
      // Wait for next render or let user click; trigger audio smoothly
      setTimeout(() => {
        // Audio is triggered via button or effect
      }, 50);
    }
  };

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-wrap gap-2 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-2xl w-fit border border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setMode("SRS")}
          className={cn(
            "px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all",
            mode === "SRS"
              ? "bg-white dark:bg-slate-800 text-brand-600 dark:text-brand-400 shadow-sm"
              : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
          )}
        >
          <Layers className="w-4 h-4" /> Ôn thẻ SRS ({initialCards.length})
        </button>
        <button
          onClick={() => {
            setMode("MATCH");
            setRoundSeed((s) => s + 1);
          }}
          className={cn(
            "px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all",
            mode === "MATCH"
              ? "bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm"
              : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
          )}
        >
          <Gamepad2 className="w-4 h-4" /> Ghép cặp từ
        </button>
        <button
          onClick={() => {
            setMode("AUDIO_QUIZ");
            setSelectedAns(null);
            setQuizSeed((s) => s + 1);
          }}
          className={cn(
            "px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all",
            mode === "AUDIO_QUIZ"
              ? "bg-white dark:bg-slate-800 text-amber-600 dark:text-amber-400 shadow-sm"
              : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
          )}
        >
          <Volume2 className="w-4 h-4" /> Đố vui Nghe nhanh
        </button>
        <button
          onClick={() => {
            setMode("RECALL");
            setSelectedAns(null);
            setQuizSeed((s) => s + 1);
          }}
          className={cn(
            "px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all",
            mode === "RECALL"
              ? "bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 shadow-sm"
              : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
          )}
        >
          <Eye className="w-4 h-4" /> Nhìn Hán tự đoán nghĩa
        </button>
      </div>

      {/* Level Filter for Mini-Games */}
      {mode !== "SRS" && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-500 mr-1">Lọc cấp độ:</span>
          {["ALL", "HSK1", "HSK2", "HSK3"].map((lvl) => (
            <button
              key={lvl}
              onClick={() => {
                setLevelFilter(lvl);
                setRoundSeed((s) => s + 1);
                setQuizSeed((s) => s + 1);
                setSelectedAns(null);
              }}
              className={cn(
                "px-3 py-1 rounded-lg text-xs font-bold border transition-all",
                levelFilter === lvl
                  ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
              )}
            >
              {lvl === "ALL" ? `Tất cả (${arcadeVocab.length} từ)` : lvl}
            </button>
          ))}
        </div>
      )}

      {/* MODE 1: SRS DECK */}
      {mode === "SRS" && <FlashcardDeck initialCards={initialCards} stats={stats} />}

      {/* MODE 2: MATCHING GAME */}
      {mode === "MATCH" && (
        <div className="space-y-4 max-w-3xl">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Ghép chữ Hán với nghĩa tiếng Việt từ {pool.length} từ ngẫu nhiên (không lặp lại).
            </p>
            <button
              onClick={() => setRoundSeed((s) => s + 1)}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Đổi bộ 6 từ mới
            </button>
          </div>
          <VocabMatchGame key={`${levelFilter}-${roundSeed}`} items={matchItems} />
        </div>
      )}

      {/* MODE 3 & 4: AUDIO QUIZ OR HANZI RECALL */}
      {(mode === "AUDIO_QUIZ" || mode === "RECALL") && currentQuiz && (
        <div className="max-w-2xl p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span className="font-bold text-sm text-slate-900 dark:text-white">
                {mode === "AUDIO_QUIZ"
                  ? "Nghe âm & Bắt nghĩa siêu tốc"
                  : "Nhìn chữ Hán chọn nghĩa đúng (Đọc hiểu)"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {quizScore.combo >= 2 && (
                <span className="px-2.5 py-1 rounded-full bg-orange-100 dark:bg-orange-950 text-orange-600 dark:text-orange-400 text-xs font-extrabold flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5" /> Combo x{quizScore.combo}
                </span>
              )}
              <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300">
                Đúng: {quizScore.correct}/{quizScore.total}
              </span>
            </div>
          </div>

          <div className="text-center space-y-3 py-2">
            {mode === "AUDIO_QUIZ" ? (
              <button
                onClick={() => playMandarinTTS(currentQuiz.target.simplified, 0.85)}
                className="px-6 py-4 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-base shadow-lg shadow-amber-500/20 inline-flex items-center gap-2 transition-transform hover:scale-105 active:scale-95"
              >
                <Volume2 className="w-5 h-5" /> Nghe phát âm từ vựng
              </button>
            ) : (
              <div className="space-y-1">
                <span className="text-5xl font-black font-chinese text-slate-900 dark:text-white block">
                  {currentQuiz.target.simplified}
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  Cấp độ: {currentQuiz.target.hskLevel}
                </span>
              </div>
            )}

            {selectedAns && (
              <p className="text-sm font-bold text-brand-600 dark:text-brand-400">
                {currentQuiz.target.simplified} ({currentQuiz.target.pinyin})
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentQuiz.options.map((opt) => {
              const isSelected = selectedAns === opt.simplified;
              const isCorrect = opt.simplified === currentQuiz.target.simplified;
              const isAnswered = selectedAns !== null;

              let style =
                "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-amber-500";
              if (isAnswered) {
                if (isCorrect) style = "bg-emerald-500 text-white border-emerald-600";
                else if (isSelected) style = "bg-rose-500 text-white border-rose-600";
                else style = "opacity-45 border-slate-200";
              }

              return (
                <button
                  key={opt.simplified}
                  disabled={isAnswered}
                  onClick={() => {
                    setSelectedAns(opt.simplified);
                    playMandarinTTS(currentQuiz.target.simplified, 0.9);
                    setQuizScore((prev) => ({
                      correct: prev.correct + (isCorrect ? 1 : 0),
                      total: prev.total + 1,
                      combo: isCorrect ? prev.combo + 1 : 0,
                    }));
                  }}
                  className={cn(
                    "p-4 rounded-2xl border-2 text-left font-bold text-sm transition-all flex items-center justify-between gap-2",
                    style
                  )}
                >
                  <div>
                    <span className="block">{opt.meaningVi}</span>
                    {isAnswered && (
                      <span className="text-xs opacity-85 font-normal">
                        {opt.simplified} ({opt.pinyin})
                      </span>
                    )}
                  </div>
                  {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                  {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 shrink-0" />}
                </button>
              );
            })}
          </div>

          {selectedAns && (
            <div className="flex justify-end">
              <button
                onClick={() => handleNextQuiz(mode === "AUDIO_QUIZ")}
                className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold"
              >
                Từ tiếp theo →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
