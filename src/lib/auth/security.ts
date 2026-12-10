/**
 * Các biện pháp bảo mật chuẩn cho xác thực & chống tấn công Brute-force
 */

export const INACTIVE_DAYS_LIMIT = 30;
const RATE_LIMIT_MAX_ATTEMPTS = 5;
const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000; // 5 phút

const attemptMap = new Map<string, { count: number; resetAt: number }>();

/**
 * So sánh chuỗi theo thời gian hằng (chống Timing Attack)
 */
export function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

/**
 * Định dạng HHmm theo múi giờ Việt Nam (Asia/Ho_Chi_Minh, UTC+7)
 */
export function getVietnamHHmm(date: Date): string {
  const vnTime = new Date(date.getTime() + 7 * 60 * 60 * 1000);
  const hh = String(vnTime.getUTCHours()).padStart(2, "0");
  const mm = String(vnTime.getUTCMinutes()).padStart(2, "0");
  return `${hh}${mm}`;
}

/**
 * Xác thực mật khẩu động của Admin: "hccd" + HHmm (giờ phút hiện tại UTC+7)
 * Chấp nhận sai số đồng hồ ±1 phút để tránh lệch giây giao thời
 */
export function verifyAdminDynamicPasscode(
  inputPassword: string,
  now: Date = new Date()
): boolean {
  const trimmed = inputPassword.trim();
  if (trimmed.length !== 8 || !trimmed.startsWith("hccd")) {
    return false;
  }

  const offsetsMs = [0, -60_000, 60_000];
  let matched = false;
  for (const offset of offsetsMs) {
    const expected = `hccd${getVietnamHHmm(new Date(now.getTime() + offset))}`;
    if (constantTimeEqual(trimmed, expected)) {
      matched = true;
    }
  }
  return matched;
}

/**
 * Giới hạn số lần đăng nhập sai (Rate Limit theo ID: tối đa 5 lần / 5 phút)
 */
export function checkLoginRateLimit(key: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const entry = attemptMap.get(key);

  if (!entry || now > entry.resetAt) {
    return { allowed: true, retryAfterSec: 0 };
  }

  if (entry.count >= RATE_LIMIT_MAX_ATTEMPTS) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }

  return { allowed: true, retryAfterSec: 0 };
}

export function recordFailedLoginAttempt(key: string): void {
  const now = Date.now();
  const entry = attemptMap.get(key);
  if (!entry || now > entry.resetAt) {
    attemptMap.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

export function resetLoginRateLimit(key: string): void {
  attemptMap.delete(key);
}
