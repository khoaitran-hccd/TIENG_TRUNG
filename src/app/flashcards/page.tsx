import { getDueFlashcardsAction, getFlashcardStatsAction } from "@/server/actions/flashcard-actions";
import prisma from "@/lib/db/prisma";
import { FlashcardArcade } from "@/components/flashcards/flashcard-arcade";
import { Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function FlashcardsPage() {
  const [dueCards, stats, arcadeVocab] = await Promise.all([
    getDueFlashcardsAction(50),
    getFlashcardStatsAction(),
    prisma.vocabulary.findMany({
      select: {
        simplified: true,
        pinyin: true,
        meaningVi: true,
        hskLevel: true,
      },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          Spaced Repetition SM-2 & Mini-Game Phản xạ liên tục
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Ôn tập Flashcards & Mini-Game
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Ôn thẻ nhớ thông minh theo thuật toán SM-2 hoặc chơi Mini-Game ghép cặp từ & nghe nhanh bất kỳ lúc nào.
        </p>
      </div>

      <FlashcardArcade
        initialCards={dueCards as any}
        stats={stats}
        arcadeVocab={arcadeVocab}
      />
    </div>
  );
}
