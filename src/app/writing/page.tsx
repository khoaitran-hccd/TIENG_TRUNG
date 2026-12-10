import { Sparkles } from "lucide-react";
import prisma from "@/lib/db/prisma";
import { WritingClient, type HanziItem } from "@/components/writing/writing-client";

export const dynamic = "force-dynamic";

export default async function WritingPage() {
  const [hanziRows, vocabRows] = await Promise.all([
    prisma.hanziCharacter.findMany({
      include: { strokeData: true },
      orderBy: { strokeCount: "asc" },
    }),
    prisma.vocabulary.findMany({
      select: {
        simplified: true,
        pinyin: true,
        meaningVi: true,
        hskLevel: true,
      },
      orderBy: { hskLevel: "asc" },
    }),
  ]);

  const charMap = new Map<string, HanziItem>();

  // 1. Nạp các chữ Hán có sẵn dữ liệu nét chi tiết
  for (const r of hanziRows) {
    charMap.set(r.character, {
      character: r.character,
      pinyin: r.pinyin,
      strokeCount: r.strokeCount,
      radical: r.radical || "Cơ bản",
      meaningVi: r.meaningVi,
      hskLevel: "CƠ BẢN",
      strokeOrder: (r.strokeData?.strokeOrderList || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      relatedWords: [],
    });
  }

  // 2. Tự động mở rộng từ toàn bộ 300+ từ vựng trong Database (mỗi chữ Hán duy nhất + từ ghép liên quan)
  for (const v of vocabRows) {
    const chars = Array.from(v.simplified).filter((ch) => /[\u4e00-\u9fff]/.test(ch));
    for (const ch of chars) {
      const existing = charMap.get(ch);
      if (existing) {
        if (existing.relatedWords.length < 4 && !existing.relatedWords.some((w) => w.hanzi === v.simplified)) {
          existing.relatedWords.push({
            hanzi: v.simplified,
            pinyin: v.pinyin,
            meaning: v.meaningVi,
          });
        }
      } else {
        charMap.set(ch, {
          character: ch,
          pinyin: chars.length === 1 ? v.pinyin : `trong "${v.simplified}" (${v.pinyin})`,
          strokeCount: null,
          radical: v.hskLevel,
          meaningVi: `Xuất hiện trong: ${v.simplified} — ${v.meaningVi}`,
          hskLevel: v.hskLevel,
          strokeOrder: [],
          relatedWords: [
            {
              hanzi: v.simplified,
              pinyin: v.pinyin,
              meaning: v.meaningVi,
            },
          ],
        });
      }
    }
  }

  const characters = Array.from(charMap.values());

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="space-y-2 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          Giáo trình Luyện viết từ con số 0 • {characters.length} chữ Hán + Tập viết tự do
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Học & Luyện viết chữ Hán bài bản
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Nắm vững 8 nét cơ bản & 7 quy tắc bút thuận trước khi viết, hiểu chữ qua từ ghép thực tế và tự nhập bất kỳ chữ nào để luyện tập.
        </p>
      </div>

      <WritingClient characters={characters} />
    </div>
  );
}
