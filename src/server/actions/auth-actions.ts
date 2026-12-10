"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import prisma from "@/lib/db/prisma";
import {
  DEFAULT_ADMIN_ID,
  MAX_USERS,
  SESSION_COOKIE_NAME,
  getSessionFromCookies,
  hashPassword,
  signSessionToken,
  verifyPassword,
} from "@/lib/auth/session";
import {
  INACTIVE_DAYS_LIMIT,
  checkLoginRateLimit,
  recordFailedLoginAttempt,
  resetLoginRateLimit,
  verifyAdminDynamicPasscode,
} from "@/lib/auth/security";

const authSchema = z.object({
  employeeId: z
    .string()
    .trim()
    .min(3, "Mã ID tối thiểu 3 ký tự")
    .max(30, "Mã ID không hợp lệ"),
  password: z
    .string()
    .min(4, "Mật khẩu tối thiểu 4 ký tự")
    .max(64, "Mật khẩu quá dài"),
});

async function setAuthCookie(payload: {
  userId: string;
  employeeId: string;
  role: "USER" | "ADMIN";
}) {
  const token = await signSessionToken(payload);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
    secure: process.env.NODE_ENV === "production",
  });
}

/**
 * Tự động xóa các tài khoản (không phải Admin) không đăng nhập/truy cập quá 30 ngày
 */
export async function purgeInactiveUsersInternal(): Promise<number> {
  const cutoff = new Date(Date.now() - INACTIVE_DAYS_LIMIT * 24 * 60 * 60 * 1000);
  const res = await prisma.user.deleteMany({
    where: {
      role: { not: "ADMIN" },
      lastActiveAt: { lt: cutoff },
    },
  });
  return res.count;
}

/**
 * Tra cứu tên nhân viên từ danh sách ID.xlsx khi người dùng nhập Mã ID
 */
export async function lookupEmployeeNameAction(rawEmployeeId: string) {
  const employeeId = rawEmployeeId.trim();
  if (employeeId.length < 3) {
    return { found: false as const };
  }

  const [allowed, existingUser] = await Promise.all([
    prisma.allowedEmployee.findUnique({
      where: { employeeId },
      select: { employeeId: true, fullName: true, department: true },
    }),
    prisma.user.findUnique({
      where: { employeeId },
      select: { id: true },
    }),
  ]);

  if (!allowed) {
    return { found: false as const };
  }

  return {
    found: true as const,
    fullName: allowed.fullName,
    department: allowed.department,
    isRegistered: Boolean(existingUser),
  };
}

export async function registerWithIdAction(input: {
  employeeId: string;
  password: string;
}) {
  const parsed = authSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message || "Dữ liệu không hợp lệ" };
  }

  const { employeeId, password } = parsed.data;

  // 1. Kiểm tra ID có nằm trong danh sách ID.xlsx (AllowedEmployee) hay không
  const allowed = await prisma.allowedEmployee.findUnique({
    where: { employeeId },
  });

  if (!allowed) {
    return {
      ok: false,
      error: `Mã ID "${employeeId}" không có trong danh sách ID.xlsx. Không thể tạo tài khoản.`,
    };
  }

  // 2. Kiểm tra ID đã đăng ký chưa
  const existingUser = await prisma.user.findUnique({
    where: { employeeId },
  });
  if (existingUser) {
    return {
      ok: false,
      error: "Mã ID này đã có tài khoản. Vui lòng chuyển sang Đăng nhập.",
    };
  }

  // 3. Tự động dọn dẹp tài khoản > 30 ngày không hoạt động trước khi kiểm tra giới hạn 50 user
  await purgeInactiveUsersInternal();

  const userCount = await prisma.user.count();
  if (userCount >= MAX_USERS) {
    return {
      ok: false,
      error: `Hệ thống đã đạt giới hạn tối đa ${MAX_USERS} học viên. Liên hệ Admin (${DEFAULT_ADMIN_ID}) để giải phóng chỗ.`,
    };
  }

  const passwordHash = await hashPassword(password);
  const role: "USER" | "ADMIN" = employeeId === DEFAULT_ADMIN_ID ? "ADMIN" : "USER";

  const createdUser = await prisma.user.create({
    data: {
      employeeId,
      passwordHash,
      role,
      lastActiveAt: new Date(),
      learnerProfile: {
        create: {
          displayName: allowed.fullName || `NV ${employeeId}`,
          targetLevel: "HSK1",
          settings: {
            create: {
              theme: "system",
              chineseFontSize: "normal",
              showPinyinDefault: true,
              showMeaningDefault: true,
              autoPlayAudio: true,
              audioPlaybackRate: 1.0,
            },
          },
          dailyGoal: {
            create: {
              targetMinutes: 15,
              targetCardsReview: 20,
              targetLessons: 1,
            },
          },
        },
      },
    },
  });

  await setAuthCookie({
    userId: createdUser.id,
    employeeId: createdUser.employeeId,
    role,
  });

  return { ok: true, displayName: allowed.fullName };
}

export async function loginWithIdAction(input: {
  employeeId: string;
  password: string;
}) {
  const parsed = authSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message || "Dữ liệu không hợp lệ" };
  }

  const { employeeId, password } = parsed.data;

  // Chống Brute-force (Rate limit 5 lần / 5 phút)
  const rate = checkLoginRateLimit(employeeId);
  if (!rate.allowed) {
    return {
      ok: false,
      error: `Thử sai quá nhiều lần. Vui lòng đợi ${rate.retryAfterSec} giây rồi thử lại.`,
    };
  }

  const user = await prisma.user.findUnique({
    where: { employeeId },
  });

  if (!user) {
    recordFailedLoginAttempt(employeeId);
    return {
      ok: false,
      error: "Mã ID hoặc mật khẩu không chính xác.",
    };
  }

  let valid = false;
  if (employeeId === DEFAULT_ADMIN_ID) {
    // Admin sử dụng mật khẩu động bảo mật theo thời gian thực: hccd + HHmm (UTC+7)
    valid = verifyAdminDynamicPasscode(password);
  } else {
    valid = await verifyPassword(password, user.passwordHash);
  }

  if (!valid) {
    recordFailedLoginAttempt(employeeId);
    return { ok: false, error: "Mã ID hoặc mật khẩu không chính xác." };
  }

  resetLoginRateLimit(employeeId);

  // Cập nhật thời gian hoạt động gần nhất (tránh bị xóa sau 30 ngày)
  await prisma.user.update({
    where: { id: user.id },
    data: { lastActiveAt: new Date() },
  });

  const role: "USER" | "ADMIN" = user.role === "ADMIN" ? "ADMIN" : "USER";
  await setAuthCookie({
    userId: user.id,
    employeeId: user.employeeId,
    role,
  });

  return { ok: true };
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
  redirect("/login");
}

export async function changePasswordAction(input: {
  currentPassword: string;
  newPassword: string;
}) {
  const session = await getSessionFromCookies();
  if (!session) {
    return { ok: false, error: "Bạn chưa đăng nhập." };
  }
  if (session.employeeId === DEFAULT_ADMIN_ID) {
    return { ok: false, error: "Tài khoản Admin sử dụng mật khẩu động theo thời gian thực." };
  }
  if (!input.newPassword || input.newPassword.length < 4) {
    return { ok: false, error: "Mật khẩu mới tối thiểu 4 ký tự." };
  }

  const user = await prisma.user.findUnique({ where: { id: session.userId } });
  if (!user) return { ok: false, error: "Không tìm thấy tài khoản." };

  const valid = await verifyPassword(input.currentPassword, user.passwordHash);
  if (!valid) return { ok: false, error: "Mật khẩu hiện tại không đúng." };

  const newHash = await hashPassword(input.newPassword);
  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash: newHash },
  });

  return { ok: true };
}

/**
 * Admin Reset mật khẩu cho học viên
 */
export async function adminResetUserPasswordAction(input: {
  targetUserId: string;
  newPassword: string;
}) {
  const session = await getSessionFromCookies();
  if (!session || session.role !== "ADMIN") {
    return { ok: false, error: "Chỉ Admin mới có quyền đặt lại mật khẩu." };
  }

  const newPassword = input.newPassword.trim();
  if (newPassword.length < 4 || newPassword.length > 64) {
    return { ok: false, error: "Mật khẩu mới phải từ 4 đến 64 ký tự." };
  }

  const target = await prisma.user.findUnique({ where: { id: input.targetUserId } });
  if (!target) return { ok: false, error: "Không tìm thấy tài khoản." };
  if (target.employeeId === DEFAULT_ADMIN_ID) {
    return { ok: false, error: "Không thể đặt mật khẩu tĩnh cho Admin." };
  }

  const newHash = await hashPassword(newPassword);
  await prisma.user.update({
    where: { id: target.id },
    data: { passwordHash: newHash },
  });

  return { ok: true };
}

/**
 * Admin dọn dẹp các tài khoản không hoạt động quá 30 ngày
 */
export async function purgeInactiveUsersAction() {
  const session = await getSessionFromCookies();
  if (!session || session.role !== "ADMIN") {
    return { ok: false, error: "Chỉ Admin mới có quyền này.", deletedCount: 0 };
  }

  const deletedCount = await purgeInactiveUsersInternal();
  return { ok: true, deletedCount };
}

export async function deleteUserByAdminAction(targetUserId: string) {
  const session = await getSessionFromCookies();
  if (!session || session.role !== "ADMIN") {
    return { ok: false, error: "Chỉ Admin mới có quyền này." };
  }

  const target = await prisma.user.findUnique({ where: { id: targetUserId } });
  if (!target) return { ok: false, error: "Không tìm thấy user." };
  if (target.employeeId === DEFAULT_ADMIN_ID) {
    return { ok: false, error: "Không thể xóa tài khoản Admin mặc định." };
  }

  await prisma.user.delete({ where: { id: targetUserId } });
  return { ok: true };
}
