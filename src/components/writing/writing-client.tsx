"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import {
  RotateCcw,
  Volume2,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
  Search,
  BookOpen,
  PenTool,
  Sparkles,
} from "lucide-react";
import { playMandarinTTS } from "@/lib/audio/speech";
import { cn } from "@/lib/utils";

export interface HanziItem {
  character: string;
  pinyin: string;
  strokeCount: number | null;
  radical: string;
  meaningVi: string;
  hskLevel: string;
  strokeOrder: string[];
  relatedWords: Array<{ hanzi: string; pinyin: string; meaning: string }>;
}

const BASIC_STROKES = [
  { symbol: "一", name: "Ngang (Héng)", direction: "Kéo từ trái sang phải", example: "一, 工, 三" },
  { symbol: "丨", name: "Sổ (Shù)", direction: "Kéo thẳng từ trên xuống dưới", example: "十, 中, 山" },
  { symbol: "丿", name: "Phẩy (Piě)", direction: "Từ trên phải cong nhẹ xuống trái", example: "人, 大, 厂" },
  { symbol: "㇏", name: "Mác (Nà)", direction: "Từ trên trái kéo xuống phải, nhấn nhẹ cuối nét", example: "人, 大, 入" },
  { symbol: "丶", name: "Chấm (Diǎn)", direction: "Chấm nhẹ từ trên xuống phải", example: "六, 主, 料" },
  { symbol: "㇀", name: "Hất (Tí)", direction: "Đặt bút dưới trái, hất nhanh lên trên phải", example: "打, 找, 线" },
  { symbol: "┐", name: "Gập (Zhé)", direction: "Đi ngang rồi gập vuông góc xuống (viết liền 1 nét)", example: "口, 品, 电" },
  { symbol: "亅", name: "Móc (Gōu)", direction: "Kéo thẳng xuống rồi móc nhẹ lên", example: "小, 停, 机" },
];

const STROKE_RULES = [
  { rule: "1. Ngang trước, Sổ sau", example: "十", desc: "Viết nét ngang 一 trước, rồi mới sổ 丨 cắt ngang." },
  { rule: "2. Phẩy trước, Mác sau", example: "人", desc: "Viết nét phẩy 丿 bên trái trước, rồi nét mác ㇏ bên phải." },
  { rule: "3. Trên trước, Dưới sau", example: "工", desc: "Viết từ phần trên cùng xuống dưới cùng." },
  { rule: "4. Trái trước, Phải sau", example: "线", desc: "Chữ ghép trái-phải luôn viết bộ bên trái trước." },
  { rule: "5. Ngoài trước, Trong sau", example: "间", desc: "Viết khung bao bên ngoài trước, rồi viết ruột bên trong." },
  { rule: "6. Vào trước, Đóng sau", example: "回", desc: "Viết khung mở, điền bên trong, rồi mới đóng nét đáy cuối cùng." },
  { rule: "7. Giữa trước, Hai bên sau", example: "小", desc: "Chữ đối xứng: viết nét trục giữa trước, hai bên trái-phải sau." },
];

export function WritingClient({ characters }: { characters: HanziItem[] }) {
  const [showGuideBook, setShowGuideBook] = useState(true);
  const [levelFilter, setLevelFilter] = useState<string>("CƠ BẢN");
  const [query, setQuery] = useState("");
  const [customChar, setCustomChar] = useState("");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showGuide, setShowGuide] = useState(true);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return characters.filter((c) => {
      const matchLvl = levelFilter === "ALL" || c.hskLevel === levelFilter;
      const matchQ =
        !q ||
        c.character.includes(q) ||
        c.pinyin.toLowerCase().includes(q) ||
        c.meaningVi.toLowerCase().includes(q);
      return matchLvl && matchQ;
    });
  }, [characters, levelFilter, query]);

  const safeIdx = currentIdx < filtered.length ? currentIdx : 0;

  // Nếu người dùng nhập chữ Hán tự do
  const activeCustomItem: HanziItem | null = useMemo(() => {
    const ch = Array.from(customChar.trim()).find((c) => /[\u4e00-\u9fff]/.test(c));
    if (!ch) return null;
    const foundInDb = characters.find((item) => item.character === ch);
    if (foundInDb) return foundInDb;
    return {
      character: ch,
      pinyin: "Tự nhập",
      strokeCount: null,
      radical: "Tự do",
      meaningVi: "Chữ Hán tự nhập để luyện viết theo mẫu ô điền.",
      hskLevel: "CUSTOM",
      strokeOrder: ["Áp dụng 7 quy tắc: Trên → Dưới, Trái → Phải, Ngoài → Trong"],
      relatedWords: [],
    };
  }, [customChar, characters]);

  const currentHanzi = activeCustomItem || filtered[safeIdx] || characters[0];

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);

  const drawGrid = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = "rgba(239, 68, 68, 0.4)";
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, width, height);

    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = "rgba(239, 68, 68, 0.25)";
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.moveTo(width / 2, 0);
    ctx.lineTo(width / 2, height);
    ctx.moveTo(0, 0);
    ctx.lineTo(width, height);
    ctx.moveTo(width, 0);
    ctx.lineTo(0, height);
    ctx.stroke();
    ctx.setLineDash([]);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    drawGrid(ctx, canvas.width, canvas.height);
  }, [currentHanzi?.character]);

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    drawGrid(ctx, canvas.width, canvas.height);
  };

  const getCoordinates = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    if ("touches" in e) {
      const touch = e.touches[0];
      return { x: touch.clientX - rect.left, y: touch.clientY - rect.top };
    }
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    isDrawingRef.current = true;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { x, y } = getCoordinates(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { x, y } = getCoordinates(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    isDrawingRef.current = false;
  };

  const jumpToCharacter = (ch: string) => {
    setCustomChar("");
    setLevelFilter("ALL");
    const idx = characters.findIndex((c) => c.character === ch);
    if (idx >= 0) {
      setQuery("");
      setCurrentIdx(idx);
    } else {
      setCustomChar(ch);
    }
  };

  if (!currentHanzi) return null;

  return (
    <div className="space-y-6">
      {/* 1. Giáo trình Nền tảng cho người mới (8 Nét cơ bản & 7 Quy tắc bút thuận) */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <button
          type="button"
          onClick={() => setShowGuideBook((v) => !v)}
          className="w-full p-5 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base text-slate-900 dark:text-white">
                Bắt đầu từ đâu? — 8 Nét cơ bản & 7 Quy tắc viết chữ Hán
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Nắm 7 quy tắc này để viết đúng bất kỳ chữ Hán nào mà không cần học vẹt.
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-brand-600 dark:text-brand-400 shrink-0">
            {showGuideBook ? "Thu gọn ▲" : "Mở hướng dẫn ▼"}
          </span>
        </button>

        {showGuideBook && (
          <div className="p-5 pt-0 border-t border-slate-100 dark:border-slate-800 space-y-6">
            {/* 8 Nét cơ bản */}
            <div className="space-y-3 pt-4">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" /> Bước 1: Làm quen 8 nét bút cơ bản
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {BASIC_STROKES.map((st) => (
                  <div
                    key={st.name}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-black text-brand-600 dark:text-brand-400 font-chinese">
                        {st.symbol}
                      </span>
                      <span className="text-[11px] font-bold text-slate-400">{st.example}</span>
                    </div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{st.name}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                      {st.direction}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 7 Quy tắc vàng */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <PenTool className="w-4 h-4 text-brand-500" /> Bước 2: 7 Quy tắc Bút thuận (Bấm vào chữ mẫu để viết thử ngay)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {STROKE_RULES.map((r) => (
                  <button
                    key={r.rule}
                    type="button"
                    onClick={() => jumpToCharacter(r.example)}
                    className="p-3 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/50 hover:border-brand-500 text-left flex items-center justify-between gap-3 transition-all"
                  >
                    <div className="space-y-0.5">
                      <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                        {r.rule}
                      </p>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
                        {r.desc}
                      </p>
                    </div>
                    <span className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-amber-200 dark:border-slate-700 font-chinese text-xl font-black text-brand-600 flex items-center justify-center shrink-0">
                      {r.example}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2. Bộ lọc cấp độ + Tìm kiếm + Nhập chữ Hán bất kỳ */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {["CƠ BẢN", "HSK1", "HSK2", "HSK3", "ALL"].map((lvl) => (
              <button
                key={lvl}
                onClick={() => {
                  setCustomChar("");
                  setLevelFilter(lvl);
                  setCurrentIdx(0);
                }}
                className={cn(
                  "px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all",
                  levelFilter === lvl && !activeCustomItem
                    ? "bg-brand-500 text-white border-brand-500 shadow-sm"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-brand-500"
                )}
              >
                {lvl === "ALL" ? `Tất cả (${characters.length})` : lvl}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setCustomChar("");
                  setQuery(e.target.value);
                  setCurrentIdx(0);
                }}
                placeholder="Tìm chữ / nghĩa..."
                className="w-full sm:w-44 pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:border-brand-500"
              />
            </div>

            <input
              type="text"
              value={customChar}
              onChange={(e) => setCustomChar(e.target.value)}
              placeholder="Gõ/dán chữ Hán bất kỳ..."
              className="w-full sm:w-48 px-3 py-2 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/50 dark:bg-indigo-950/20 text-xs font-semibold focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Selector pills */}
        {!activeCustomItem && (
          <div className="flex flex-wrap gap-2 max-h-36 overflow-y-auto p-1">
            {filtered.map((hz, idx) => (
              <button
                key={hz.character}
                onClick={() => setCurrentIdx(idx)}
                className={cn(
                  "w-11 h-11 rounded-xl font-chinese text-lg font-bold transition-all shadow-sm flex items-center justify-center",
                  safeIdx === idx
                    ? "bg-brand-500 text-white shadow-brand-500/20 scale-105"
                    : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-brand-500"
                )}
                title={`${hz.character} (${hz.pinyin}) - ${hz.meaningVi}`}
              >
                {hz.character}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 3. Main Canvas and Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center space-y-4">
          <div className="relative w-[280px] h-[280px] rounded-2xl overflow-hidden bg-amber-50/20 dark:bg-slate-800/40 border-2 border-red-400/40 select-none">
            {showGuide && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none text-red-500/15 font-chinese text-[210px] leading-none">
                {currentHanzi.character}
              </div>
            )}

            <canvas
              ref={canvasRef}
              width={280}
              height={280}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
              className="relative z-10 w-full h-full cursor-crosshair touch-none"
            />
          </div>

          <div className="flex items-center gap-2 w-full">
            <button
              onClick={handleClear}
              className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Xóa viết lại
            </button>
            <button
              onClick={() => setShowGuide(!showGuide)}
              className={cn(
                "px-4 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors",
                showGuide
                  ? "bg-brand-50 dark:bg-brand-950/60 border-brand-300 text-brand-600 dark:text-brand-400"
                  : "border-slate-200 dark:border-slate-700 text-slate-400"
              )}
            >
              {showGuide ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              {showGuide ? "Mẫu nét" : "Tự viết"}
            </button>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <span className="text-4xl font-black text-slate-900 dark:text-white font-chinese mr-3">
                {currentHanzi.character}
              </span>
              <span className="text-xl font-bold text-brand-600 dark:text-brand-400">
                {currentHanzi.pinyin}
              </span>
            </div>
            <button
              onClick={() => playMandarinTTS(currentHanzi.character)}
              className="p-2.5 rounded-xl bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 hover:bg-brand-500 hover:text-white transition-colors"
              title="Nghe phát âm"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 space-y-0.5">
              <span className="text-slate-400">Số nét:</span>
              <p className="font-bold text-slate-900 dark:text-white text-sm">
                {currentHanzi.strokeCount ? `${currentHanzi.strokeCount} nét` : "Theo quy tắc bút thuận"}
              </p>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 space-y-0.5">
              <span className="text-slate-400">Bộ thủ / Cấp độ:</span>
              <p className="font-bold text-slate-900 dark:text-white text-sm">
                {currentHanzi.radical}
              </p>
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-xs text-slate-400">Ý nghĩa tiếng Việt:</span>
            <p className="font-semibold text-sm text-slate-800 dark:text-slate-200">
              {currentHanzi.meaningVi}
            </p>
          </div>

          {currentHanzi.strokeOrder.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Thứ tự bút thuận từng nét:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {currentHanzi.strokeOrder.map((st, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-300 text-xs font-medium"
                  >
                    {idx + 1}. {st}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Từ ghép thực tế chứa chữ Hán này (kèm Pinyin) */}
          {currentHanzi.relatedWords.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Từ ghép thực tế chứa chữ 「{currentHanzi.character}」:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentHanzi.relatedWords.map((rw) => (
                  <button
                    key={rw.hanzi}
                    type="button"
                    onClick={() => playMandarinTTS(rw.hanzi)}
                    className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 hover:border-brand-500 text-left flex items-center justify-between gap-2"
                  >
                    <div>
                      <span className="font-bold font-chinese text-base text-slate-900 dark:text-white mr-1.5">
                        {rw.hanzi}
                      </span>
                      <span className="text-xs font-bold text-brand-600 dark:text-brand-400">
                        {rw.pinyin}
                      </span>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {rw.meaning}
                      </p>
                    </div>
                    <Volume2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {!activeCustomItem && filtered.length > 1 && (
            <div className="flex justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => {
                  setCurrentIdx((prev) => (prev > 0 ? prev - 1 : filtered.length - 1));
                  handleClear();
                }}
                className="text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" /> Chữ trước
              </button>
              <button
                onClick={() => {
                  setCurrentIdx((prev) => (prev + 1) % filtered.length);
                  handleClear();
                }}
                className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1"
              >
                Chữ kế tiếp <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
