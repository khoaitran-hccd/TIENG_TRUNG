import { describe, it, expect } from "vitest";
import {
  getHanziForPinyinTone,
  INITIAL_GUIDES,
  MINIMAL_PAIR_GROUPS,
  TONE_SANDHI_RULES,
} from "@/lib/pinyin/pinyin-data";

describe("Pinyin Data & Representative Hanzi Mapper", () => {
  it("maps common syllables across all 4 tones to valid Chinese characters", () => {
    expect(getHanziForPinyinTone("ba", 1)).toBe("八");
    expect(getHanziForPinyinTone("ba", 4)).toBe("爸");
    expect(getHanziForPinyinTone("ma", 1)).toBe("妈");
    expect(getHanziForPinyinTone("ma", 3)).toBe("马");
    expect(getHanziForPinyinTone("zhi", 1)).toBe("知");
    expect(getHanziForPinyinTone("zhi", 4)).toBe("制");
  });

  it("includes Vietnamese articulation guides for all 23 initials", () => {
    const initials = ["b", "p", "m", "f", "d", "t", "n", "l", "g", "k", "h", "j", "q", "x", "zh", "ch", "sh", "r", "z", "c", "s", "y", "w"];
    for (const init of initials) {
      expect(INITIAL_GUIDES[init]).toBeDefined();
      expect(INITIAL_GUIDES[init].vietnameseTip.length).toBeGreaterThan(10);
    }
  });

  it("includes minimal pair drills and tone sandhi rules", () => {
    expect(MINIMAL_PAIR_GROUPS.length).toBeGreaterThanOrEqual(3);
    expect(TONE_SANDHI_RULES.length).toBeGreaterThanOrEqual(3);
  });
});
