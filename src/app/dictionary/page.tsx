import { Search, Volume2, BookOpen, Sparkles } from "lucide-react";
import prisma from "@/lib/db/prisma";
import { DictionaryClient } from "@/components/dictionary/dictionary-client";

export const dynamic = "force-dynamic";

export default async function DictionaryPage() {
  const allVocabularies = await prisma.vocabulary.findMany({
    include: {
      examples: true,
    },
    orderBy: { simplified: "asc" },
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          Kho từ vựng tra cứu thực tế
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Từ điển cá nhân HanziPath
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Tra cứu nhanh từ vựng theo chữ Hán, Pinyin hoặc nghĩa tiếng Việt kèm câu ví dụ thực tế.
        </p>
      </div>

      <DictionaryClient vocabularies={allVocabularies as any} />
    </div>
  );
}
