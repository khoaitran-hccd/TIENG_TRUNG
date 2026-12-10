"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Trash2,
  ShieldCheck,
  Users,
  KeyRound,
  Clock,
  Search,
  CheckCircle2,
} from "lucide-react";
import {
  deleteUserByAdminAction,
  adminResetUserPasswordAction,
  purgeInactiveUsersAction,
} from "@/server/actions/auth-actions";
import { DEFAULT_ADMIN_ID, MAX_USERS } from "@/lib/auth/constants";
import { cn } from "@/lib/utils";

interface AdminUserRow {
  id: string;
  employeeId: string;
  role: string;
  displayName: string;
  targetLevel: string;
  completedLessons: number;
  flashcardsCount: number;
  lastActiveAt: string;
  daysInactive: number;
}

export function AdminClient({
  users,
  allowedCount,
}: {
  users: AdminUserRow[];
  allowedCount: number;
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"USERS" | "INACTIVE">("USERS");
  const [query, setQuery] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [resetTarget, setResetTarget] = useState<AdminUserRow | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [statusMsg, setStatusMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [isPurging, setIsPurging] = useState(false);

  const inactiveUsers = useMemo(
    () => users.filter((u) => u.role !== "ADMIN" && u.daysInactive > 30),
    [users]
  );

  const filteredUsers = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = activeTab === "INACTIVE" ? inactiveUsers : users;
    if (!q) return list;
    return list.filter(
      (u) =>
        u.employeeId.toLowerCase().includes(q) ||
        u.displayName.toLowerCase().includes(q)
    );
  }, [users, inactiveUsers, activeTab, query]);

  const handleDelete = async (userId: string, empId: string) => {
    if (!confirm(`Xác nhận xóa tài khoản ${empId} và toàn bộ tiến độ học?`)) {
      return;
    }
    setDeletingId(userId);
    setStatusMsg(null);
    try {
      const res = await deleteUserByAdminAction(userId);
      if (!res.ok) setStatusMsg({ type: "err", text: res.error || "Không thể xóa." });
      else {
        setStatusMsg({ type: "ok", text: `Đã xóa tài khoản ${empId}.` });
        router.refresh();
      }
    } finally {
      setDeletingId(null);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetTarget) return;
    setStatusMsg(null);
    const res = await adminResetUserPasswordAction({
      targetUserId: resetTarget.id,
      newPassword,
    });
    if (res.ok) {
      setStatusMsg({
        type: "ok",
        text: `Đã đặt lại mật khẩu mới cho ID ${resetTarget.employeeId} (${resetTarget.displayName}).`,
      });
      setResetTarget(null);
      setNewPassword("");
    } else {
      setStatusMsg({ type: "err", text: res.error || "Lỗi đặt lại mật khẩu." });
    }
  };

  const handlePurgeInactive = async () => {
    setIsPurging(true);
    setStatusMsg(null);
    try {
      const res = await purgeInactiveUsersAction();
      if (res.ok) {
        setStatusMsg({
          type: "ok",
          text: `Đã dọn sạch ${res.deletedCount} tài khoản không hoạt động quá 30 ngày.`,
        });
        router.refresh();
      } else {
        setStatusMsg({ type: "err", text: res.error || "Lỗi dọn dẹp." });
      }
    } finally {
      setIsPurging(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Số học viên đã đăng ký</p>
          <p className="text-3xl font-black text-brand-600 dark:text-brand-400 mt-1">
            {users.length} / {MAX_USERS}
          </p>
        </div>
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Danh sách ID hợp lệ (ID.xlsx)</p>
          <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">
            {allowedCount.toLocaleString()} mã
          </p>
        </div>
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Không hoạt động &gt; 30 ngày</p>
          <p className="text-3xl font-black text-amber-600 dark:text-amber-400 mt-1">
            {inactiveUsers.length} user
          </p>
        </div>
      </div>

      {/* Tabs & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-900 rounded-2xl w-fit border border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setActiveTab("USERS")}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all",
              activeTab === "USERS"
                ? "bg-white dark:bg-slate-800 text-brand-600 dark:text-brand-400 shadow-sm"
                : "text-slate-500"
            )}
          >
            <Users className="w-4 h-4" /> Tất cả User ({users.length})
          </button>
          <button
            onClick={() => setActiveTab("INACTIVE")}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all",
              activeTab === "INACTIVE"
                ? "bg-white dark:bg-slate-800 text-amber-600 dark:text-amber-400 shadow-sm"
                : "text-slate-500"
            )}
          >
            <Clock className="w-4 h-4" /> Quá 30 ngày ({inactiveUsers.length})
          </button>
        </div>

        <div className="flex items-center gap-2">
          {activeTab === "INACTIVE" && inactiveUsers.length > 0 && (
            <button
              onClick={handlePurgeInactive}
              disabled={isPurging}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
            >
              {isPurging ? "Đang dọn..." : "Xóa tất cả > 30 ngày"}
            </button>
          )}
          <div className="relative w-full sm:w-56">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm Mã ID / Họ tên..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:border-brand-500"
            />
          </div>
        </div>
      </div>

      {statusMsg && (
        <div
          className={cn(
            "p-3.5 rounded-xl text-xs font-bold border flex items-center gap-2",
            statusMsg.type === "ok"
              ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800"
              : "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800"
          )}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Reset Password Inline Modal */}
      {resetTarget && (
        <form
          onSubmit={handleResetPassword}
          className="p-5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 space-y-3"
        >
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-sm text-indigo-950 dark:text-indigo-200 flex items-center gap-2">
              <KeyRound className="w-4 h-4" />
              Đặt lại mật khẩu cho: {resetTarget.employeeId} ({resetTarget.displayName})
            </h4>
            <button
              type="button"
              onClick={() => setResetTarget(null)}
              className="text-xs font-bold text-slate-500 hover:text-slate-900"
            >
              Đóng
            </button>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="password"
              required
              minLength={4}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Nhập mật khẩu mới (tối thiểu 4 ký tự)..."
              className="flex-1 px-4 py-2 rounded-xl border border-indigo-200 dark:border-indigo-700 bg-white dark:bg-slate-900 text-xs focus:outline-none"
            />
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
            >
              Xác nhận Reset
            </button>
          </div>
        </form>
      )}

      {/* Users Table */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500">
              <tr>
                <th className="py-3 px-4 font-bold">Mã ID</th>
                <th className="py-3 px-4 font-bold">Họ tên</th>
                <th className="py-3 px-4 font-bold">Quyền</th>
                <th className="py-3 px-4 font-bold">Bài đã đạt</th>
                <th className="py-3 px-4 font-bold">Thẻ SRS</th>
                <th className="py-3 px-4 font-bold">Truy cập gần nhất</th>
                <th className="py-3 px-4 font-bold text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                  <td className="py-3 px-4 font-mono font-bold text-slate-900 dark:text-white">
                    {u.employeeId}
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-700 dark:text-slate-300">
                    {u.displayName}
                  </td>
                  <td className="py-3 px-4">
                    {u.role === "ADMIN" ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
                        <ShieldCheck className="w-3 h-3" /> ADMIN
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-semibold">
                        Học viên
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 font-bold text-emerald-600 dark:text-emerald-400">
                    {u.completedLessons} bài
                  </td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                    {u.flashcardsCount} thẻ
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-500">
                    {u.daysInactive === 0 ? "Hôm nay" : `${u.daysInactive} ngày trước`}
                  </td>
                  <td className="py-3 px-4 text-right">
                    {u.employeeId !== DEFAULT_ADMIN_ID && (
                      <div className="inline-flex items-center gap-1">
                        <button
                          onClick={() => {
                            setResetTarget(u);
                            setNewPassword("");
                          }}
                          className="p-2 rounded-lg text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/40"
                          title="Reset mật khẩu"
                        >
                          <KeyRound className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(u.id, u.employeeId)}
                          disabled={deletingId === u.id}
                          className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 disabled:opacity-40"
                          title="Xóa tài khoản"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
