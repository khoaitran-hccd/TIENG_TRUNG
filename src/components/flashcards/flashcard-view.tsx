"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Volume2,
  RotateCw,
  Sparkles,
  CheckCircle2,
  Layers,
  HelpCircle,
  BookOpen,
} from "lucide-react";
import { playMandarinTTS } from "@/lib/audio/speech";
import { reviewFlashcardAction } from "@/server/actions/flashcard-actions";
import { cn } from "@/lib/utils";

interface FlashcardData {
  id: string;
  vocabulary: {
    simplified: string;
    pinyin: string;
    meaningVi: string;
    partOfSpeech?: string | null;
    examples: Array<{
      chineseText: string;
      pinyinText: string;
      meaningVi: string;
    }>;
  };
  srsState?: {
    repetitionCount: number;
    intervalDays: number;
    easeFactor: number;
    state: string;
  } | null;
}

export function FlashcardDeck({
  initialCards,
  stats,
}: {
  initialCards: FlashcardData[];
  stats: {
    total: number;
    dueCount: number;
    learningCount: number;
    graduatedCount: number;
  };
}) {
  const [cards, setCards] = useState<FlashcardData[]>(initialCards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showFrontPinyin, setShowFrontPinyin] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [startTime, setStartTime] = useState<number>(0);

  const currentCard = cards[currentIndex];

  useEffect(() => {
    setStartTime(Date.now());
    setIsFlipped(false);
  }, [currentIndex]);

  const handleReview = useCallback(
    async (rating: 1 | 2 | 3 | 4) => {
      if (!currentCard || isSubmitting) return;

      setIsSubmitting(true);
      const responseTimeMs = Date.now() - startTime;

      try {
        await reviewFlashcardAction({
          flashcardId: currentCard.id,
          rating,
          responseTimeMs,
        });

        // Chuyển sang thẻ tiếp theo
        setCurrentIndex((prev) => prev + 1);
        setIsFlipped(false);
      } catch (err) {
        console.error("Lỗi khi ghi nhận thẻ:", err);
      } finally {
        setIsSubmitting(false);
      }
    },
    [currentCard, isSubmitting, startTime]
  );

  // Phím tắt bàn phím: Space để lật, 1-2-3-4 để đánh giá
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (isFlipped) {
        if (e.key === "1") handleReview(1);
        else if (e.key === "2") handleReview(2);
        else if (e.key === "3") handleReview(3);
        else if (e.key === "4") handleReview(4);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFlipped, handleReview]);

  // Khi hết thẻ trong hàng đợi
  if (!currentCard || currentIndex >= cards.length) {
    return (
      <div className="max-w-xl mx-auto py-16 px-4 text-center space-y-6">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-teal-100 dark:bg-teal-950/60 text-teal-600 flex items-center justify-center shadow-lg shadow-teal-500/10">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Tuyệt vời! Bạn đã hoàn thành các thẻ cần ôn
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Hệ thống SRS SM-2 đã tự động tính toán và dời lịch ôn tiếp theo vào thời điểm tối ưu
            nhất để não bộ ghi nhớ sâu.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-xs text-slate-500 font-medium">Tổng vốn từ</p>
            <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
              {stats.total}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Đang ghi nhớ</p>
            <p className="text-2xl font-extrabold text-brand-600 dark:text-brand-400 mt-1">
              {stats.learningCount}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Thuần thục</p>
            <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
              {stats.graduatedCount}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const voc = currentCard.vocabulary;

  return (
    <div className="max-w-xl mx-auto space-y-6">
      {/* Header Info */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-500">
        <span className="flex items-center gap-1.5">
          <Layers className="w-4 h-4 text-brand-500" />
          Thẻ {currentIndex + 1} / {cards.length} cần ôn
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowFrontPinyin((v) => !v)}
            className={cn(
              "px-2.5 py-1 rounded-full border transition-colors",
              showFrontPinyin
                ? "bg-brand-50 dark:bg-brand-950/60 border-brand-300 text-brand-600 dark:text-brand-400"
                : "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500"
            )}
          >
            {showFrontPinyin ? "Hiện Pinyin" : "Ẩn Pinyin"}
          </button>
          <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            Khoảng cách: {currentCard.srsState?.intervalDays ?? 0} ngày
          </span>
        </div>
      </div>

      {/* 3D Flashcard Container */}
      <div
        onClick={() => setIsFlipped(!isFlipped)}
        className="w-full h-80 sm:h-96 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 shadow-xl cursor-pointer select-none p-8 flex flex-col justify-between transition-all hover:border-brand-500 hover:shadow-brand-500/10 relative group"
      >
        {!isFlipped ? (
          /* FRONT SIDE */
          <div className="h-full flex flex-col justify-between items-center text-center">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">
              Mặt trước • Nhấn Space hoặc Click để lật
            </span>

            <div className="space-y-3">
              <span className="text-7xl sm:text-8xl font-black text-slate-900 dark:text-white font-chinese tracking-wide block">
                {voc.simplified}
              </span>
              {showFrontPinyin && (
                <p className="text-2xl font-bold text-brand-600 dark:text-brand-400">
                  {voc.pinyin}
                </p>
              )}
              {voc.partOfSpeech && (
                <span className="inline-block text-xs font-medium px-2 py-0.5 rounded bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400">
                  {voc.partOfSpeech}
                </span>
              )}
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                playMandarinTTS(voc.simplified);
              }}
              className="p-3 rounded-2xl bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 hover:bg-brand-500 hover:text-white transition-colors"
              title="Phát âm"
            >
              <Volume2 className="w-6 h-6" />
            </button>
          </div>
        ) : (
          /* BACK SIDE */
          <div className="h-full flex flex-col justify-between items-center text-center space-y-4">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-300">
              Mặt sau • Đáp án chi tiết
            </span>

            <div className="space-y-2">
              <span className="text-4xl font-black text-slate-900 dark:text-white font-chinese">
                {voc.simplified}
              </span>
              <p className="text-2xl font-bold text-brand-600 dark:text-brand-400 font-sans">
                {voc.pinyin}
              </p>
              <p className="text-lg font-bold text-slate-800 dark:text-slate-200">
                {voc.meaningVi}
              </p>
            </div>

            {/* Example sentence */}
            {voc.examples[0] && (
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 w-full text-left space-y-1">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-sm text-slate-900 dark:text-white font-chinese">
                    {voc.examples[0].chineseText}
                  </p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      playMandarinTTS(voc.examples[0].chineseText);
                    }}
                    className="p-1 rounded text-slate-400 hover:text-brand-500"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-brand-600 dark:text-brand-400">
                  {voc.examples[0].pinyinText}
                </p>
                <p className="text-xs text-slate-500">{voc.examples[0].meaningVi}</p>
              </div>
            )}

            <button
              onClick={(e) => {
                e.stopPropagation();
                playMandarinTTS(voc.simplified);
              }}
              className="p-2 rounded-xl text-slate-400 hover:text-brand-500"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Rating Buttons (SM-2) */}
      {isFlipped ? (
        <div className="space-y-2">
          <div className="grid grid-cols-4 gap-2.5">
            <button
              disabled={isSubmitting}
              onClick={() => handleReview(1)}
              className="p-3.5 rounded-2xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 font-bold text-xs flex flex-col items-center space-y-1 transition-transform active:scale-95"
            >
              <span>1. Chưa nhớ</span>
              <span className="text-[10px] text-rose-400 font-normal">Ôn lại ngay</span>
            </button>

            <button
              disabled={isSubmitting}
              onClick={() => handleReview(2)}
              className="p-3.5 rounded-2xl bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-700 dark:text-amber-300 font-bold text-xs flex flex-col items-center space-y-1 transition-transform active:scale-95"
            >
              <span>2. Khó</span>
              <span className="text-[10px] text-amber-500 font-normal">Tăng nhẹ</span>
            </button>

            <button
              disabled={isSubmitting}
              onClick={() => handleReview(3)}
              className="p-3.5 rounded-2xl bg-teal-50 hover:bg-teal-100 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-900 text-teal-700 dark:text-teal-300 font-bold text-xs flex flex-col items-center space-y-1 transition-transform active:scale-95"
            >
              <span>3. Nhớ được</span>
              <span className="text-[10px] text-teal-500 font-normal">Đúng chu kỳ</span>
            </button>

            <button
              disabled={isSubmitting}
              onClick={() => handleReview(4)}
              className="p-3.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300 font-bold text-xs flex flex-col items-center space-y-1 transition-transform active:scale-95"
            >
              <span>4. Rất dễ</span>
              <span className="text-[10px] text-emerald-500 font-normal">Giãn dài</span>
            </button>
          </div>
          <p className="text-center text-[11px] text-slate-400">
            Mẹo: Nhấn phím <span className="font-bold text-slate-600 dark:text-slate-300">1, 2, 3, 4</span> trên bàn phím để đánh giá nhanh.
          </p>
        </div>
      ) : (
        <button
          onClick={() => setIsFlipped(true)}
          className="w-full py-4 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm shadow-md flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
        >
          <RotateCw className="w-4 h-4" /> Lật xem đáp án (Phím Space)
        </button>
      )}
    </div>
  );
}
