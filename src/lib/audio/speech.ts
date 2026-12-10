/**
 * Tiện ích âm thanh và nhận diện giọng nói tiếng Trung (Mandarin)
 * Chạy 100% trên trình duyệt mà không bắt buộc có API Key ngoài
 */

const HANZI_REGEX = /[\u4e00-\u9fff]/;
const LATIN_LOWER_OR_VI_REGEX = /[a-z\u00C0-\u024F\u1E00-\u1EFF]/;

/**
 * Trích xuất phần tiếng Trung thuần túy từ một đáp án bài tập để phát âm zh-CN.
 * Trả về null nếu đáp án là tiếng Việt, chỉ có Pinyin, hoặc câu giải thích tiếng Việt có trích chữ Hán.
 */
export function extractChineseAnswerForTTS(text: string): string | null {
  if (!text) return null;

  const cleaned = text
    .replace(/\s*\|\s*/g, "")
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/\s*（[^）]*）/g, "")
    .trim();

  if (!HANZI_REGEX.test(cleaned)) return null;
  if (LATIN_LOWER_OR_VI_REGEX.test(cleaned)) return null;

  return cleaned;
}

/**
 * Trích xuất câu/từ tiếng Trung từ đề bài hoặc ví dụ có kèm chữ tiếng Việt
 * (ví dụ: "Nghe câu sau: '你好！我是老师。'" hoặc "爸爸 (bàba - bố)").
 */
export function extractChineseFromPromptForTTS(text: string): string | null {
  if (!text) return null;

  const quotedPatterns = [/「([^」]+)」/, /'([^']+)'/, /"([^"]+)"/];
  for (const pattern of quotedPatterns) {
    const match = text.match(pattern);
    if (match?.[1] && HANZI_REGEX.test(match[1])) {
      return match[1].trim();
    }
  }

  const hanziRun = text.match(/[\u4e00-\u9fff][\u4e00-\u9fff\s，。？！、；：]*/);
  if (hanziRun?.[0]) {
    return hanziRun[0].trim();
  }

  return null;
}

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function isSpeechRecognitionSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    ("SpeechRecognition" in window || "webkitSpeechRecognition" in window)
  );
}

/**
 * Phát âm tiếng Trung chuẩn Mandarin (zh-CN)
 */
export function playMandarinTTS(
  text: string,
  playbackRate: number = 0.9,
  onEnd?: () => void
): void {
  if (!isSpeechSynthesisSupported()) {
    console.warn("Trình duyệt không hỗ trợ Web SpeechSynthesis API.");
    return;
  }

  // Dừng phát âm thanh trước đó nếu đang chạy
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN";
  utterance.rate = playbackRate;

  // Tìm giọng đọc zh-CN ưu tiên
  const voices = window.speechSynthesis.getVoices();
  const zhVoice =
    voices.find((v) => v.lang === "zh-CN" && !v.name.includes("Cantonese")) ||
    voices.find((v) => v.lang.startsWith("zh"));

  if (zhVoice) {
    utterance.voice = zhVoice;
  }

  if (onEnd) {
    utterance.onend = onEnd;
  }

  window.speechSynthesis.speak(utterance);
}

/**
 * So sánh văn bản người học nói và câu mẫu tiếng Trung
 * Trả về chi tiết từng ký tự: MATCHED, MISSED, EXTRA
 */
export interface CharacterComparison {
  char: string;
  status: "MATCHED" | "MISSED" | "WRONG";
}

export interface SpeechComparisonResult {
  similarityScore: number; // 0 - 100%
  isAccurate: boolean;
  comparisons: CharacterComparison[];
  recognizedClean: string;
  targetClean: string;
}

export function compareChineseSpeech(
  targetText: string,
  recognizedText: string
): SpeechComparisonResult {
  // Loại bỏ dấu câu và khoảng trắng
  const cleanTarget = targetText.replace(/[\s\p{P}]/gu, "").trim();
  const cleanRecognized = recognizedText.replace(/[\s\p{P}]/gu, "").trim();

  if (!cleanTarget) {
    return {
      similarityScore: 100,
      isAccurate: true,
      comparisons: [],
      recognizedClean: "",
      targetClean: "",
    };
  }

  const comparisons: CharacterComparison[] = [];
  let matchedCount = 0;

  for (let i = 0; i < cleanTarget.length; i++) {
    const targetChar = cleanTarget[i];
    if (i < cleanRecognized.length && cleanRecognized[i] === targetChar) {
      comparisons.push({ char: targetChar, status: "MATCHED" });
      matchedCount++;
    } else if (cleanRecognized.includes(targetChar)) {
      // Có trong câu nhưng lệch vị trí
      comparisons.push({ char: targetChar, status: "MATCHED" });
      matchedCount++;
    } else {
      comparisons.push({ char: targetChar, status: "MISSED" });
    }
  }

  const similarityScore = Math.min(
    100,
    Math.round((matchedCount / cleanTarget.length) * 100)
  );

  return {
    similarityScore,
    isAccurate: similarityScore >= 80,
    comparisons,
    recognizedClean: cleanRecognized,
    targetClean: cleanTarget,
  };
}
