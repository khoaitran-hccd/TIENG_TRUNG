"use client";

import { useState, useEffect } from "react";
import {
  Download,
  Upload,
  ShieldCheck,
  Sparkles,
  Bot,
  Save,
  CheckCircle2,
  AlertTriangle,
  FileJson,
} from "lucide-react";
import { useTheme } from "next-themes";
import {
  updateUserProfile,
  updateUserSettings,
} from "@/server/actions/profile-actions";
import {
  exportLearnerDataAction,
  restoreLearnerDataAction,
} from "@/server/actions/backup-actions";
import { changePasswordAction } from "@/server/actions/auth-actions";
import { cn } from "@/lib/utils";

interface SettingsClientProps {
  initialProfile: {
    displayName: string;
    targetLevel: string;
    settings?: {
      theme: string;
      chineseFontSize: string;
      showPinyinDefault: boolean;
      showMeaningDefault: boolean;
      autoPlayAudio: boolean;
      audioPlaybackRate: number;
    } | null;
  };
  isAiConfigured: boolean;
}

export function SettingsClient({ initialProfile, isAiConfigured }: SettingsClientProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const [displayName, setDisplayName] = useState(initialProfile.displayName);
  const [targetLevel, setTargetLevel] = useState(initialProfile.targetLevel);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Backup & Restore states
  const [isExporting, setIsExporting] = useState(false);
  const [isRestoring, setIsRestoring] = useState(false);
  const [restoreStatus, setRestoreStatus] = useState<string | null>(null);

  // Change password states
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwMessage, setPwMessage] = useState<string | null>(null);

  const handleChangePassword = async () => {
    setPwMessage(null);
    const res = await changePasswordAction({ currentPassword, newPassword });
    if (res.ok) {
      setPwMessage("Đổi mật khẩu thành công!");
      setCurrentPassword("");
      setNewPassword("");
    } else {
      setPwMessage(`Lỗi: ${res.error}`);
    }
  };

  const handleSaveProfile = async () => {
    setIsSaving(true);
    setSaveSuccess(false);
    try {
      await updateUserProfile({ displayName, targetLevel });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error("Lỗi cập nhật profile:", err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleExportData = async () => {
    setIsExporting(true);
    try {
      const data = await exportLearnerDataAction();
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `hanzipath_backup_${new Date().toISOString().split("T")[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Lỗi xuất backup:", err);
    } finally {
      setIsExporting(false);
    }
  };

  const handleRestoreFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsRestoring(true);
    setRestoreStatus(null);

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      await restoreLearnerDataAction(parsed);
      setRestoreStatus("Khôi phục dữ liệu học tập thành công 100%! Vui lòng tải lại trang.");
    } catch (err: any) {
      console.error("Lỗi restore:", err);
      setRestoreStatus(`Lỗi khôi phục: ${err.message || "File không hợp lệ"}`);
    } finally {
      setIsRestoring(false);
    }
  };

  return (
    <div className="space-y-8 max-w-3xl">
      {/* 1. Hồ sơ cá nhân */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
        <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-brand-500" /> Hồ sơ người học (Local Profile)
        </h3>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Tên hiển thị:
            </label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:border-brand-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Mục tiêu học tập:
            </label>
            <select
              value={targetLevel}
              onChange={(e) => setTargetLevel(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:border-brand-500"
            >
              <option value="A0">A0 — Nền tảng tuyệt đối (Ngữ âm & Chữ Hán)</option>
              <option value="HSK1">HSK 1 — Giao tiếp sơ cấp (500 từ)</option>
              <option value="HSK2">HSK 2 — Giao tiếp mở rộng (1272 từ)</option>
              <option value="HSK3">HSK 3 — Thành thạo trung cấp (2245 từ)</option>
            </select>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleSaveProfile}
              disabled={isSaving}
              className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs shadow-sm flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              {isSaving ? "Đang lưu..." : "Lưu thay đổi"}
            </button>
            {saveSuccess && (
              <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Đã lưu thành công!
              </span>
            )}
          </div>
        </div>
      </div>

      {/* 1b. Đổi mật khẩu */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-brand-500" /> Đổi mật khẩu tài khoản
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Mật khẩu hiện tại"
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:border-brand-500"
          />
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Mật khẩu mới (tối thiểu 4 ký tự)"
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:border-brand-500"
          />
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleChangePassword}
            className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs shadow-sm"
          >
            Cập nhật mật khẩu
          </button>
          {pwMessage && (
            <span className={cn("text-xs font-bold", pwMessage.startsWith("Lỗi") ? "text-rose-600" : "text-emerald-600")}>
              {pwMessage}
            </span>
          )}
        </div>
      </div>

      {/* 2. Giao diện & Hiển thị */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
        <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-brand-500" /> Tùy chỉnh giao diện
        </h3>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Chế độ màu (Theme)</p>
            <p className="text-xs text-slate-400">Chọn giao diện Sáng, Tối hoặc Tự động theo hệ thống</p>
          </div>
          <div className="flex gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
            {["light", "dark", "system"].map((m) => {
              const isSelected = mounted && theme === m;
              return (
                <button
                  key={m}
                  onClick={() => setTheme(m)}
                  className={cn(
                    "px-3 py-1 rounded-lg text-xs font-bold capitalize transition-colors",
                    isSelected
                      ? "bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm"
                      : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
                  )}
                >
                  {m === "system" ? "Hệ thống" : m === "dark" ? "Tối" : "Sáng"}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Cấu hình AI Provider */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Bot className="w-5 h-5 text-brand-500" /> Kết nối Trợ lý AI (Google Gemini / OpenAI)
          </h3>
          <span
            className={cn(
              "text-xs font-bold px-2.5 py-1 rounded-full",
              isAiConfigured
                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
            )}
          >
            {isAiConfigured ? "Đã kích hoạt AI Online" : "Chế độ Local Offline"}
          </span>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          HanziPath hoạt động hoàn toàn độc lập mà không bắt buộc có API Key (dùng Web Speech API cho giọng nói và phát âm).
          Nếu bạn muốn sử dụng tính năng <strong>Hội thoại AI đóng vai sâu</strong>, hãy thêm API Key vào file{" "}
          <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-brand-600 font-mono text-[11px]">
            .env
          </code>{" "}
          theo hướng dẫn:
        </p>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 font-mono text-xs text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 overflow-x-auto">
          AI_API_KEY="AIzaSy...your_gemini_api_key_here"
        </div>
      </div>

      {/* 4. Sao lưu & Khôi phục dữ liệu (Backup / Restore) */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
        <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <FileJson className="w-5 h-5 text-brand-500" /> Sao lưu & Khôi phục dữ liệu học tập
        </h3>

        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          Toàn bộ tiến độ hoàn thành bài học, flashcards SRS, lịch sử thi và cài đặt cá nhân có thể được xuất ra file JSON để lưu trữ dự phòng hoặc chuyển sang máy tính khác.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          {/* Nút Xuất JSON */}
          <button
            onClick={handleExportData}
            disabled={isExporting}
            className="flex-1 py-3 px-4 rounded-2xl bg-slate-900 dark:bg-white hover:opacity-90 text-white dark:text-slate-900 font-bold text-xs shadow-sm flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            {isExporting ? "Đang xuất dữ liệu..." : "Xuất bản sao lưu (JSON)"}
          </button>

          {/* Nút Khôi phục JSON */}
          <label className="flex-1 py-3 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs shadow-sm flex items-center justify-center gap-2 cursor-pointer border border-slate-200 dark:border-slate-700">
            <Upload className="w-4 h-4 text-brand-500" />
            {isRestoring ? "Đang nạp file..." : "Khôi phục từ file JSON"}
            <input
              type="file"
              accept=".json"
              onChange={handleRestoreFile}
              className="hidden"
            />
          </label>
        </div>

        {restoreStatus && (
          <div
            className={cn(
              "p-4 rounded-2xl text-xs font-semibold animate-in fade-in-50",
              restoreStatus.includes("thành công")
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-rose-50 text-rose-700 border border-rose-200"
            )}
          >
            {restoreStatus}
          </div>
        )}
      </div>
    </div>
  );
}
