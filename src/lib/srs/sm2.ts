/**
 * Thuật toán Spaced Repetition System (SRS) biến thể SM-2 chuẩn hóa
 * Dành cho người học tiếng Trung nhớ mặt chữ Hán, Pinyin và nghĩa
 */

export interface SrsCalculationInput {
  rating: 1 | 2 | 3 | 4; // 1: Chưa nhớ, 2: Khó, 3: Nhớ được, 4: Rất dễ
  currentRepetitions: number;
  currentIntervalDays: number;
  currentEaseFactor: number;
}

export interface SrsCalculationResult {
  nextRepetitions: number;
  nextIntervalDays: number;
  nextEaseFactor: number;
  nextState: "NEW" | "LEARNING" | "REVIEW" | "GRADUATED";
  nextReviewDate: Date;
}

export function calculateSm2(input: SrsCalculationInput): SrsCalculationResult {
  const { rating, currentRepetitions, currentIntervalDays, currentEaseFactor } = input;

  // Ánh xạ thang 1-4 của UI sang thang 1-5 của SM-2
  // 1 (Chưa nhớ) -> q=1
  // 2 (Khó)      -> q=3
  // 3 (Nhớ được) -> q=4
  // 4 (Rất dễ)   -> q=5
  const qMap: Record<number, number> = {
    1: 1,
    2: 3,
    3: 4,
    4: 5,
  };
  const q = qMap[rating] ?? 3;

  let nextRepetitions = currentRepetitions;
  let nextIntervalDays = currentIntervalDays;
  let nextEaseFactor = currentEaseFactor;
  let nextState: "NEW" | "LEARNING" | "REVIEW" | "GRADUATED" = "LEARNING";

  // 1. Cập nhật Ease Factor (EF)
  // Công thức SM-2: EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
  nextEaseFactor = currentEaseFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  if (nextEaseFactor < 1.3) {
    nextEaseFactor = 1.3;
  }
  // Giới hạn làm tròn 2 chữ số thập phân
  nextEaseFactor = Math.round(nextEaseFactor * 100) / 100;

  // 2. Tính khoảng cách ôn tiếp theo (Interval Days)
  if (rating === 1) {
    // Chưa nhớ: Reset chu kỳ ôn
    nextRepetitions = 0;
    nextIntervalDays = 1;
    nextState = "LEARNING";
  } else if (rating === 2) {
    // Khó: Tăng nhẹ nhưng giữ interval ngắn
    if (nextRepetitions === 0) {
      nextIntervalDays = 1;
    } else {
      nextIntervalDays = Math.max(1, Math.round(currentIntervalDays * 1.2));
    }
    nextState = "LEARNING";
  } else {
    // rating 3 (Nhớ được) hoặc 4 (Rất dễ)
    if (currentRepetitions === 0) {
      nextIntervalDays = rating === 4 ? 2 : 1;
      nextRepetitions = 1;
    } else if (currentRepetitions === 1) {
      nextIntervalDays = rating === 4 ? 6 : 4;
      nextRepetitions = 2;
    } else {
      const bonus = rating === 4 ? 1.15 : 1.0;
      nextIntervalDays = Math.round(currentIntervalDays * nextEaseFactor * bonus);
      nextRepetitions = currentRepetitions + 1;
    }

    if (nextIntervalDays >= 21) {
      nextState = "GRADUATED";
    } else {
      nextState = "REVIEW";
    }
  }

  // 3. Tính ngày ôn tiếp theo dựa trên múi giờ Việt Nam
  const nextReviewDate = new Date();
  nextReviewDate.setDate(nextReviewDate.getDate() + nextIntervalDays);
  // Đưa về 04:00 sáng ngày ôn để người học ôn bài vào đầu ngày mới
  nextReviewDate.setHours(4, 0, 0, 0);

  return {
    nextRepetitions,
    nextIntervalDays,
    nextEaseFactor,
    nextState,
    nextReviewDate,
  };
}
