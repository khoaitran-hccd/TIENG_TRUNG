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
} from "lucide-react";
import { playMandarinTTS } from "@/lib/audio/speech";
import { cn } from "@/lib/utils";

export interface HanziItem {
  character: string;
  pinyin: string;
  strokeCount: number;
  radical: string;
  meaningVi: string;
  strokeOrder: string[];
}

export function WritingClient({ characters }: { characters: HanziItem[] }) {
  const [query, setQuery] = useState("");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showGuide, setShowGuide] = useState(true);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return characters;
    return characters.filter(
      (c) =>
        c.character.includes(q) ||
        c.pinyin.toLowerCase().includes(q) ||
        c.meaningVi.toLowerCase().includes(q)
    );
  }, [characters, query]);

  const safeIdx = currentIdx < filtered.length ? currentIdx : 0;
  const currentHanzi = filtered[safeIdx] || characters[0];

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
  }, [safeIdx, query]);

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

  if (!currentHanzi) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <span className="text-xs font-bold text-slate-500">
          Hiển thị {filtered.length} / {characters.length} chữ Hán trong kho dữ liệu
        </span>
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setCurrentIdx(0);
            }}
            placeholder="Tìm chữ Hán, Pinyin, nghĩa..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:border-brand-500"
          />
        </div>
      </div>

      {/* Selector pills */}
      <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto p-1">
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

      {/* Main Canvas and Info Grid */}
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
              <span className="text-3xl font-black text-slate-900 dark:text-white font-chinese mr-2">
                {currentHanzi.character}
              </span>
              <span className="text-xl font-bold text-brand-600 dark:text-brand-400">
                {currentHanzi.pinyin}
              </span>
            </div>
            <button
              onClick={() => playMandarinTTS(currentHanzi.character)}
              className="p-2.5 rounded-xl bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 hover:bg-brand-500 hover:text-white transition-colors"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 space-y-0.5">
              <span className="text-slate-400">Số nét:</span>
              <p className="font-bold text-slate-900 dark:text-white text-sm">
                {currentHanzi.strokeCount} nét
              </p>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 space-y-0.5">
              <span className="text-slate-400">Bộ thủ:</span>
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
        </div>
      </div>
    </div>
  );
}
