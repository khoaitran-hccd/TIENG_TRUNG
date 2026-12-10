import { describe, it, expect } from "vitest";
import {
  compareChineseSpeech,
  extractChineseAnswerForTTS,
  extractChineseFromPromptForTTS,
} from "@/lib/audio/speech";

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

describe("Mandarin TTS Text Extraction Guard", () => {
  it("trả về null cho đáp án tiếng Việt để không đọc méo bằng giọng Trung", () => {
    expect(extractChineseAnswerForTTS("Không bật hơi, đọc giống âm 'p' nhẹ")).toBeNull();
    expect(extractChineseAnswerForTTS("Xin chào / Chào bạn")).toBeNull();
    expect(extractChineseAnswerForTTS("Thanh 2 (bú)")).toBeNull();
    expect(extractChineseAnswerForTTS("piányi")).toBeNull();
    expect(extractChineseAnswerForTTS("Trước khi vào ca đừng quên chấm công.")).toBeNull();
  });

  it("trả về null cho câu giải thích tiếng Việt có trích dẫn chữ Hán", () => {
    expect(
      extractChineseAnswerForTTS("'您' thể hiện sự tôn trọng, lễ phép hơn '你'")
    ).toBeNull();
  });

  it("trích xuất sạch phần chữ Hán và bỏ Pinyin trong ngoặc khi đáp án là tiếng Trung", () => {
    expect(extractChineseAnswerForTTS("不客气 (bú kèqi)")).toBe("不客气");
    expect(extractChineseAnswerForTTS("我是越南人 (Wǒ shì yuènánrén)")).toBe("我是越南人");
    expect(extractChineseAnswerForTTS("没关系 (méi guānxi - không sao đâu)")).toBe("没关系");
    expect(extractChineseAnswerForTTS("我 | 想 | 请假 | 一天")).toBe("我想请假一天");
    expect(extractChineseAnswerForTTS("我不吃辣。")).toBe("我不吃辣。");
  });

  it("trích xuất đúng câu tiếng Trung trong đề bài nghe hoặc ví dụ hỗn hợp", () => {
    expect(
      extractChineseFromPromptForTTS("Nghe câu sau và chọn nghĩa đúng: 「上班前别忘了打卡。」")
    ).toBe("上班前别忘了打卡。");
    expect(
      extractChineseFromPromptForTTS("Nghe câu sau và chọn đáp án đúng: '你好！我是老师。'")
    ).toBe("你好！我是老师。");
    expect(extractChineseFromPromptForTTS("爸爸 (bàba - bố)")).toBe("爸爸");
    expect(
      extractChineseFromPromptForTTS("Câu hỏi tiếng Việt hoàn toàn không có chữ Hán")
    ).toBeNull();
  });
});
