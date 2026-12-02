import { Sparkles } from "lucide-react";
import prisma from "@/lib/db/prisma";
import { ListeningClient } from "@/components/listening/listening-client";

export const dynamic = "force-dynamic";

export default async function ListeningPage() {
  const examples = await prisma.vocabularyExample.findMany({
    include: {
      vocabulary: {
        select: {
          hskLevel: true,
        },
      },
    },
  });

  const items = examples.map((ex) => ({
    id: ex.id,
    chineseText: ex.chineseText,
    pinyinText: ex.pinyinText,
    meaningVi: ex.meaningVi,
    hskLevel: ex.vocabulary.hskLevel,
  }));

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="space-y-2 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          Kho luyện nghe thực chiến ({items.length} mẫu câu từ Database)
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Luyện nghe hiểu tiếng Trung
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Nghe các câu giao tiếp đời sống & công xưởng điện tử, tùy chỉnh tốc độ 0.7x–1.1x và kiểm tra độ hiểu ngay lập tức.
        </p>
      </div>

      <ListeningClient items={items} />
    </div>
  );
}
