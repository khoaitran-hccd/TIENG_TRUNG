import Link from "next/link";
import { ArrowLeft, HelpCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-md mx-auto py-20 px-4 text-center space-y-5">
      <div className="w-16 h-16 mx-auto rounded-3xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center shadow-md">
        <HelpCircle className="w-8 h-8" />
      </div>
      <div className="space-y-1">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">
          Không tìm thấy trang (404)
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Trang hoặc bài học bạn đang tìm kiếm không tồn tại hoặc đã được chuyển hướng.
        </p>
      </div>
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs shadow-sm"
      >
        <ArrowLeft className="w-4 h-4" /> Quay về Trang chủ
      </Link>
    </div>
  );
}
