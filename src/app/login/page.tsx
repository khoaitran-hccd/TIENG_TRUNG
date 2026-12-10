"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  LogIn,
  UserPlus,
  AlertCircle,
  Sparkles,
  UserCheck,
  Building2,
} from "lucide-react";
import {
  loginWithIdAction,
  registerWithIdAction,
  lookupEmployeeNameAction,
} from "@/server/actions/auth-actions";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"LOGIN" | "REGISTER">("LOGIN");
  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Tự động tra tên từ ID.xlsx khi nhập Mã ID
  const [lookup, setLookup] = useState<{
    status: "IDLE" | "LOADING" | "FOUND" | "NOT_FOUND";
    fullName?: string;
    department?: string | null;
    isRegistered?: boolean;
  }>({ status: "IDLE" });

  useEffect(() => {
    const trimmed = employeeId.trim();
    if (trimmed.length < 4) {
      setLookup({ status: "IDLE" });
      return;
    }

    setLookup({ status: "LOADING" });
    const timer = setTimeout(async () => {
      try {
        const res = await lookupEmployeeNameAction(trimmed);
        if (res.found) {
          setLookup({
            status: "FOUND",
            fullName: res.fullName,
            department: res.department,
            isRegistered: res.isRegistered,
          });
        } else {
          setLookup({ status: "NOT_FOUND" });
        }
      } catch {
        setLookup({ status: "IDLE" });
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [employeeId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const res =
        mode === "LOGIN"
          ? await loginWithIdAction({ employeeId, password })
          : await registerWithIdAction({ employeeId, password });

      if (!res.ok) {
        setError(res.error || "Thao tác thất bại.");
      } else {
        router.push("/");
        router.refresh();
      }
    } catch (err: any) {
      setError(err?.message || "Lỗi kết nối máy chủ.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-brand-600 to-teal-400 text-white flex items-center justify-center font-bold text-2xl shadow-lg shadow-brand-500/20">
            汉
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            HanziPath — Hệ thống học theo Mã ID
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {mode === "LOGIN" ? "Đăng nhập học tập" : "Đăng ký tài khoản mới"}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Mỗi Mã ID có lộ trình học, Flashcard SRS và điểm thi lưu riêng biệt.
          </p>
        </div>

        {/* Switcher */}
        <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl">
          <button
            type="button"
            onClick={() => {
              setMode("LOGIN");
              setError(null);
            }}
            className={cn(
              "py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all",
              mode === "LOGIN"
                ? "bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm"
                : "text-slate-500"
            )}
          >
            <LogIn className="w-3.5 h-3.5" /> Đăng nhập
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("REGISTER");
              setError(null);
            }}
            className={cn(
              "py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all",
              mode === "REGISTER"
                ? "bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm"
                : "text-slate-500"
            )}
          >
            <UserPlus className="w-3.5 h-3.5" /> Tạo tài khoản
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Mã ID nhân viên (trong file ID.xlsx):
            </label>
            <input
              type="text"
              required
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              placeholder="Nhập Mã ID của bạn..."
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold focus:outline-none focus:border-brand-500"
            />

            {/* Auto-displayed Employee Name */}
            {lookup.status === "FOUND" && (
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 space-y-1 animate-in fade-in-50">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                    <UserCheck className="w-4 h-4 text-emerald-600" />
                    {lookup.fullName}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                    {lookup.isRegistered ? "Đã kích hoạt" : "Chưa có TK"}
                  </span>
                </div>
                {lookup.department && (
                  <p className="text-[11px] text-emerald-700/80 dark:text-emerald-400/80 flex items-center gap-1">
                    <Building2 className="w-3 h-3 shrink-0" />
                    <span className="truncate">{lookup.department}</span>
                  </p>
                )}
              </div>
            )}

            {lookup.status === "NOT_FOUND" && employeeId.trim().length >= 6 && (
              <p className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 px-1">
                Mã ID chưa có trong danh sách ID.xlsx.
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Mật khẩu:
            </label>
            <input
              type="password"
              required
              minLength={4}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Tối thiểu 4 ký tự"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:border-brand-500"
            />
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-semibold flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white font-bold text-sm shadow-md transition-all"
          >
            {isLoading
              ? "Đang xử lý..."
              : mode === "LOGIN"
              ? "Đăng nhập ngay"
              : "Kiểm tra ID & Tạo tài khoản"}
          </button>
        </form>

        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-[11px] text-slate-500 dark:text-slate-400 flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
          <span>
            Chỉ các Mã ID hợp lệ trong <strong>ID.xlsx</strong> mới được tạo tài khoản (tối đa 50 học viên; tài khoản không truy cập quá 30 ngày sẽ tự động được dọn dẹp).
          </span>
        </div>
      </div>
    </div>
  );
}
