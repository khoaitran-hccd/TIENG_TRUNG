import { describe, it, expect } from "vitest";
import { compareChineseSpeech } from "@/lib/audio/speech";

describe("Chinese Speech Comparison Engine", () => {
  it("so sánh hai câu giống hệt nhau phải đạt điểm 100% và isAccurate = true", () => {
    const target = "你好！我是学生。";
    const recognized = "你好！我是学生。";

    const result = compareChineseSpeech(target, recognized);
    expect(result.similarityScore).toBe(100);
    expect(result.isAccurate).toBe(true);
    expect(result.comparisons.every((c) => c.status === "MATCHED")).toBe(true);
  });

  it("so sánh câu bị thiếu từ phải phát hiện chính xác từ bị MISSED", () => {
    const target = "我是越南人";
    const recognized = "我是人";

    const result = compareChineseSpeech(target, recognized);
    expect(result.similarityScore).toBeLessThan(100);
    expect(result.comparisons.some((c) => c.char === "越" && c.status === "MISSED")).toBe(true);
    expect(result.comparisons.some((c) => c.char === "南" && c.status === "MISSED")).toBe(true);
  });

  it("bỏ qua dấu câu và khoảng trắng khi đối chiếu", () => {
    const target = "明天见，再见！";
    const recognized = "明天见再见";

    const result = compareChineseSpeech(target, recognized);
    expect(result.similarityScore).toBe(100);
    expect(result.isAccurate).toBe(true);
  });
});
