import { Sparkles } from "lucide-react";
import prisma from "@/lib/db/prisma";
import { WritingClient } from "@/components/writing/writing-client";

export const dynamic = "force-dynamic";

export default async function WritingPage() {
  const rows = await prisma.hanziCharacter.findMany({
    include: { strokeData: true },
    orderBy: { strokeCount: "asc" },
  });

  const characters = rows.map((r) => ({
    character: r.character,
    pinyin: r.pinyin,
    strokeCount: r.strokeCount,
    radical: r.radical || "Cơ bản",
    meaningVi: r.meaningVi,
    strokeOrder: (r.strokeData?.strokeOrderList || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
  }));

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="space-y-2 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          Quy tắc bút thuận & Ô chữ điền ({characters.length} chữ Hán từ Database)
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Luyện viết chữ Hán tương tác
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Tập viết chữ Hán cơ bản và chuyên ngành Công xưởng Điện tử bằng chuột hoặc cảm ứng ngón tay.
        </p>
      </div>

      <WritingClient characters={characters} />
    </div>
  );
}
