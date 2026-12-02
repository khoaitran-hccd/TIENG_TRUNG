import { AnalyticsService } from "@/server/services/analytics-service";
import { AiService } from "@/server/services/ai-service";
import { SettingsClient } from "@/components/settings/settings-client";
import { Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const profile = await AnalyticsService.getOrCreateProfile();
  const isAiConfigured = AiService.isAiConfigured();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          Quản trị dữ liệu & Cấu hình hệ thống
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Cài đặt & Sao lưu dữ liệu
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Tùy chỉnh thông tin người học, giao diện hiển thị, cấu hình kết nối AI và xuất/nhập dữ liệu dự phòng.
        </p>
      </div>

      <SettingsClient initialProfile={profile as any} isAiConfigured={isAiConfigured} />
    </div>
  );
}
