import { Sparkles } from "lucide-react";
import prisma from "@/lib/db/prisma";
import { GrammarClient } from "@/components/grammar/grammar-client";

export const dynamic = "force-dynamic";

export default async function GrammarPage() {
  const points = await prisma.grammarPoint.findMany({
    orderBy: { code: "asc" },
  });

  return (
    <div className="space-y-8">
      <div className="space-y-2 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          Thư viện ngữ pháp đối chiếu Việt - Trung ({points.length} cấu trúc)
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Cấu trúc ngữ pháp tiếng Trung
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Tổng hợp từ A0 đến HSK 3 kèm ví dụ thực tế trong đời sống và công xưởng điện tử, có phát âm chuẩn từng câu.
        </p>
      </div>

      <GrammarClient points={points} />
    </div>
  );
}
