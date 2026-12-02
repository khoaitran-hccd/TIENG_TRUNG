import { describe, it, expect } from "vitest";
import { calculateSm2 } from "@/lib/srs/sm2";

describe("SM-2 Spaced Repetition Algorithm", () => {
  it("đánh giá Rating = 1 (Chưa nhớ) phải reset repetition và đưa interval về 1 ngày", () => {
    const result = calculateSm2({
      rating: 1,
      currentRepetitions: 5,
      currentIntervalDays: 14,
      currentEaseFactor: 2.5,
    });

    expect(result.nextRepetitions).toBe(0);
    expect(result.nextIntervalDays).toBe(1);
    expect(result.nextState).toBe("LEARNING");
  });

  it("đánh giá Rating = 4 (Rất dễ) trong lần đầu phải tăng interval lên 2 ngày và tăng nhẹ ease factor", () => {
    const result = calculateSm2({
      rating: 4,
      currentRepetitions: 0,
      currentIntervalDays: 0,
      currentEaseFactor: 2.5,
    });

    expect(result.nextRepetitions).toBe(1);
    expect(result.nextIntervalDays).toBe(2);
    expect(result.nextEaseFactor).toBeGreaterThanOrEqual(2.5);
  });

  it("đánh giá Rating = 3 (Nhớ được) liên tiếp phải tính lũy kế theo chu kỳ SM-2", () => {
    // Lần 1:
    const step1 = calculateSm2({
      rating: 3,
      currentRepetitions: 0,
      currentIntervalDays: 0,
      currentEaseFactor: 2.5,
    });
    expect(step1.nextIntervalDays).toBe(1);
    expect(step1.nextRepetitions).toBe(1);

    // Lần 2:
    const step2 = calculateSm2({
      rating: 3,
      currentRepetitions: step1.nextRepetitions,
      currentIntervalDays: step1.nextIntervalDays,
      currentEaseFactor: step1.nextEaseFactor,
    });
    expect(step2.nextIntervalDays).toBe(4);
    expect(step2.nextRepetitions).toBe(2);

    // Lần 3:
    const step3 = calculateSm2({
      rating: 3,
      currentRepetitions: step2.nextRepetitions,
      currentIntervalDays: step2.nextIntervalDays,
      currentEaseFactor: step2.nextEaseFactor,
    });
    expect(step3.nextIntervalDays).toBeGreaterThan(4);
    expect(step3.nextRepetitions).toBe(3);
  });

  it("Ease Factor không bao giờ được tụt xuống dưới mức tối thiểu 1.3", () => {
    let ef = 1.4;
    for (let i = 0; i < 5; i++) {
      const res = calculateSm2({
        rating: 1,
        currentRepetitions: 0,
        currentIntervalDays: 1,
        currentEaseFactor: ef,
      });
      ef = res.nextEaseFactor;
    }
    expect(ef).toBe(1.3);
  });
});
