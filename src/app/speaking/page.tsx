import { Sparkles } from "lucide-react";
import prisma from "@/lib/db/prisma";
import { SpeakingClient } from "@/components/speaking/speaking-client";

export const dynamic = "force-dynamic";

export default async function SpeakingPage() {
  const examples = await prisma.vocabularyExample.findMany({
    include: {
      vocabulary: {
        select: {
          hskLevel: true,
        },
      },
    },
  });

  const sentences = examples.map((ex) => ({
    id: ex.id,
    text: ex.chineseText,
    pinyin: ex.pinyinText,
    meaning: ex.meaningVi,
    hskLevel: ex.vocabulary.hskLevel,
  }));

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="space-y-2 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          Kho phản xạ nói ({sentences.length} mẫu câu từ Database) & AI Gemini Flash
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Luyện nói & Hội thoại AI
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Lặp lại theo mẫu câu thực tế trong xưởng & đời sống hoặc đóng vai đối thoại cùng AI.
        </p>
      </div>

      <SpeakingClient sentences={sentences} />
    </div>
  );
}
