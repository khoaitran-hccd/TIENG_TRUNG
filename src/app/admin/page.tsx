import { redirect } from "next/navigation";
import { Sparkles } from "lucide-react";
import prisma from "@/lib/db/prisma";
import { getSessionFromCookies } from "@/lib/auth/session";
import { purgeInactiveUsersInternal } from "@/server/actions/auth-actions";
import { AdminClient } from "@/components/admin/admin-client";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getSessionFromCookies();
  if (!session || session.role !== "ADMIN") {
    redirect("/");
  }

  // Tự động dọn các tài khoản quá 30 ngày không truy cập khi Admin vào trang
  await purgeInactiveUsersInternal();

  const [users, allowedCount] = await Promise.all([
    prisma.user.findMany({
      include: {
        learnerProfile: {
          include: {
            lessonProgress: {
              where: { status: "COMPLETED" },
              select: { id: true },
            },
            _count: {
              select: { flashcards: true },
            },
          },
        },
      },
      orderBy: { createdAt: "asc" },
    }),
    prisma.allowedEmployee.count(),
  ]);

  const nowMs = Date.now();
  const rows = users.map((u) => {
    const daysInactive = Math.floor(
      (nowMs - u.lastActiveAt.getTime()) / (1000 * 60 * 60 * 24)
    );
    return {
      id: u.id,
      employeeId: u.employeeId,
      role: u.role,
      displayName: u.learnerProfile?.displayName || `NV ${u.employeeId}`,
      targetLevel: u.learnerProfile?.targetLevel || "HSK1",
      completedLessons: u.learnerProfile?.lessonProgress.length || 0,
      flashcardsCount: u.learnerProfile?._count.flashcards || 0,
      lastActiveAt: u.lastActiveAt.toISOString(),
      daysInactive,
    };
  });

  return (
    <div className="space-y-8">
      <div className="space-y-2 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          Quản trị hệ thống (Admin: {session.employeeId})
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Quản lý học viên, Reset mật khẩu & Giới hạn 50 User
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Theo dõi tiến độ từng Mã ID, đặt lại mật khẩu cho học viên và tự động dọn tài khoản quá 30 ngày không truy cập.
        </p>
      </div>

      <AdminClient users={rows} allowedCount={allowedCount} />
    </div>
  );
}
