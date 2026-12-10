import { describe, it, expect } from "vitest";
import {
  hashPassword,
  verifyPassword,
  signSessionToken,
  verifySessionToken,
  MAX_USERS,
  DEFAULT_ADMIN_ID,
} from "@/lib/auth/session";
import {
  verifyAdminDynamicPasscode,
  getVietnamHHmm,
  constantTimeEqual,
  checkLoginRateLimit,
  recordFailedLoginAttempt,
  resetLoginRateLimit,
} from "@/lib/auth/security";

describe("Edge Auth Session, Password Hashing & Security", () => {
  it("hashes and verifies passwords using Web Crypto PBKDF2", async () => {
    const hash = await hashPassword("my_secret_123");
    expect(hash).toContain(":");
    expect(await verifyPassword("my_secret_123", hash)).toBe(true);
    expect(await verifyPassword("wrong_pass", hash)).toBe(false);
  });

  it("signs and verifies JWT session tokens", async () => {
    const token = await signSessionToken({
      userId: "user_123",
      employeeId: "25114641",
      role: "ADMIN",
    });
    const decoded = await verifySessionToken(token);
    expect(decoded).toEqual({
      userId: "user_123",
      employeeId: "25114641",
      role: "ADMIN",
    });
  });

  it("validates Admin dynamic passcode hccd{HHmm} in Vietnam UTC+7 with ±1 min tolerance", () => {
    // 2026-12-10T04:39:00Z === 11:39 Vietnam (UTC+7)
    const fixedNow = new Date("2026-12-10T04:39:00.000Z");
    expect(getVietnamHHmm(fixedNow)).toBe("1139");
    expect(verifyAdminDynamicPasscode("hccd1139", fixedNow)).toBe(true);
    expect(verifyAdminDynamicPasscode("hccd1138", fixedNow)).toBe(true);
    expect(verifyAdminDynamicPasscode("hccd1140", fixedNow)).toBe(true);
    expect(verifyAdminDynamicPasscode("hccd1135", fixedNow)).toBe(false);
    expect(verifyAdminDynamicPasscode("wrong1139", fixedNow)).toBe(false);
    expect(verifyAdminDynamicPasscode("25114641", fixedNow)).toBe(false);
  });

  it("enforces constant-time comparison and login rate limiting", () => {
    expect(constantTimeEqual("abc123", "abc123")).toBe(true);
    expect(constantTimeEqual("abc123", "abc124")).toBe(false);
    expect(constantTimeEqual("abc", "abcd")).toBe(false);

    const testId = "test_rate_limit_user";
    resetLoginRateLimit(testId);
    for (let i = 0; i < 5; i++) {
      expect(checkLoginRateLimit(testId).allowed).toBe(true);
      recordFailedLoginAttempt(testId);
    }
    expect(checkLoginRateLimit(testId).allowed).toBe(false);
    resetLoginRateLimit(testId);
    expect(checkLoginRateLimit(testId).allowed).toBe(true);
  });

  it("enforces MAX_USERS = 50 and DEFAULT_ADMIN_ID = 25114641", () => {
    expect(MAX_USERS).toBe(50);
    expect(DEFAULT_ADMIN_ID).toBe("25114641");
  });
});
