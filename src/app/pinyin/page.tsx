"use client";

import { useState } from "react";
import {
  Volume2,
  Grid,
  Sparkles,
  HelpCircle,
  Play,
  CheckCircle2,
  XCircle,
  RotateCcw,
  AlertTriangle,
  ArrowRightLeft,
  BookOpen,
} from "lucide-react";
import { playMandarinTTS } from "@/lib/audio/speech";
import {
  INITIAL_GUIDES,
  MINIMAL_PAIR_GROUPS,
  TONE_SANDHI_RULES,
  getHanziForPinyinTone,
} from "@/lib/pinyin/pinyin-data";
import { cn } from "@/lib/utils";

const INITIALS = [
  "b", "p", "m", "f",
  "d", "t", "n", "l",
  "g", "k", "h",
  "j", "q", "x",
  "zh", "ch", "sh", "r",
  "z", "c", "s",
  "y", "w",
];

const VALID_SYLLABLES: Record<string, string[]> = {
  b: ["ba", "bo", "bai", "bei", "bao", "ban", "ben", "bang", "beng", "bi", "bie", "biao", "bian", "bin", "bing", "bu"],
  p: ["pa", "po", "pai", "pei", "pao", "pou", "pan", "pen", "pang", "peng", "pi", "pie", "piao", "pian", "pin", "ping", "pu"],
  m: ["ma", "mo", "me", "mai", "mei", "mao", "mou", "man", "men", "mang", "meng", "mi", "mie", "miao", "miu", "mian", "min", "ming", "mu"],
  f: ["fa", "fo", "fei", "fou", "fan", "fen", "fang", "feng", "fu"],
  d: ["da", "de", "dai", "dei", "dao", "dou", "dan", "den", "dang", "deng", "dong", "di", "die", "diao", "diu", "dian", "ding", "du", "duo", "dui", "duan", "dun"],
  t: ["ta", "te", "tai", "tei", "tao", "tou", "tan", "tang", "teng", "tong", "ti", "tie", "tiao", "tian", "ting", "tu", "tuo", "tui", "tuan", "tun"],
  n: ["na", "ne", "nai", "nei", "nao", "nou", "nan", "nen", "nang", "neng", "nong", "ni", "nie", "niao", "niu", "nian", "nin", "niang", "ning", "nu", "nuo", "nü", "nüe"],
  l: ["la", "le", "lai", "lei", "lao", "lou", "lan", "lang", "leng", "long", "li", "lia", "lie", "liao", "liu", "lian", "lin", "liang", "ling", "lu", "luo", "lü", "lüe"],
  g: ["ga", "ge", "gai", "gei", "gao", "gou", "gan", "gen", "gang", "geng", "gong", "gu", "gua", "guo", "guai", "gui", "guan", "gun", "guang"],
  k: ["ka", "ke", "kai", "kao", "kou", "kan", "ken", "kang", "keng", "kong", "ku", "kua", "kuo", "kuai", "kui", "kuan", "kun", "kuang"],
  h: ["ha", "he", "hai", "hei", "hao", "hou", "han", "hen", "hang", "heng", "hong", "hu", "hua", "huo", "huai", "hui", "huan", "hun", "huang"],
  j: ["ji", "jia", "jie", "jiao", "jiu", "jian", "jin", "jiang", "jing", "jiong", "ju", "jue", "juan", "jun"],
  q: ["qi", "qia", "qie", "qiao", "qiu", "qian", "qin", "qiang", "qing", "qiong", "qu", "que", "quan", "qun"],
  x: ["xi", "xia", "xie", "xiao", "xiu", "xian", "xin", "xiang", "xing", "xiong", "xu", "xue", "xuan", "xun"],
  zh: ["zha", "zhe", "zhi", "zhai", "zhei", "zhao", "zhou", "zhan", "zhen", "zhang", "zheng", "zhong", "zhu", "zhua", "zhuo", "zhuai", "zhui", "zhuan", "zhun", "zhuang"],
  ch: ["cha", "che", "chi", "chai", "chao", "chou", "chan", "chen", "chang", "cheng", "chong", "chu", "chua", "chuo", "chuai", "chui", "chuan", "chun", "chuang"],
  sh: ["sha", "she", "shi", "shai", "shei", "shao", "shou", "shan", "shen", "shang", "sheng", "shu", "shua", "shuo", "shuai", "shui", "shuan", "shun", "shuang"],
  r: ["re", "ri", "rao", "rou", "ran", "ren", "rang", "reng", "rong", "ru", "rua", "ruo", "rui", "ruan", "run"],
  z: ["za", "ze", "zi", "zai", "zei", "zao", "zou", "zan", "zen", "zang", "zeng", "zong", "zu", "zuo", "zui", "zuan", "zun"],
  c: ["ca", "ce", "ci", "cai", "cao", "cou", "can", "cen", "cang", "ceng", "cong", "cu", "cuo", "cui", "cuan", "cun"],
  s: ["sa", "se", "si", "sai", "sao", "sou", "san", "sen", "sang", "seng", "song", "su", "suo", "sui", "suan", "sun"],
  y: ["ya", "ye", "yao", "you", "yan", "yin", "yang", "ying", "yong", "yi", "yu", "yue", "yuan", "yun"],
  w: ["wa", "wo", "wai", "wei", "wan", "wen", "wang", "weng", "wu"],
};

function addToneToPinyin(syllable: string, tone: 1 | 2 | 3 | 4): string {
  const toneMap: Record<string, string[]> = {
    a: ["ā", "á", "ǎ", "à"],
    o: ["ō", "ó", "ǒ", "ò"],
    e: ["ē", "é", "ě", "è"],
    i: ["ī", "í", "ǐ", "ì"],
    u: ["ū", "ú", "ǔ", "ù"],
    ü: ["ǖ", "ǘ", "ǚ", "ǜ"],
  };

  const vowels = ["a", "o", "e", "i", "u", "ü"];
  let targetVowel = "";

  if (syllable.includes("a")) targetVowel = "a";
  else if (syllable.includes("o")) targetVowel = "o";
  else if (syllable.includes("e")) targetVowel = "e";
  else if (syllable.includes("iu")) targetVowel = "u";
  else if (syllable.includes("ui")) targetVowel = "i";
  else {
    for (const v of vowels) {
      if (syllable.includes(v)) {
        targetVowel = v;
        break;
      }
    }
  }

  if (!targetVowel || !toneMap[targetVowel]) return syllable;
  return syllable.replace(targetVowel, toneMap[targetVowel][tone - 1]);
}

export default function PinyinPage() {
  const [activeTab, setActiveTab] = useState<"CHART" | "PAIRS" | "SANDHI">("CHART");
  const [selectedInitial, setSelectedInitial] = useState<string>("b");
  const [activeModalSyllable, setActiveModalSyllable] = useState<string | null>(null);

  const [isTestMode, setIsTestMode] = useState(false);
  const [testScore, setTestScore] = useState({ correct: 0, total: 0 });
  const [testQuestion, setTestQuestion] = useState<{
    targetWord: string;
    targetHanzi: string;
    options: Array<{ pinyin: string; hanzi: string }>;
    answered: string | null;
  } | null>(null);

  const syllablesForInitial = VALID_SYLLABLES[selectedInitial] || [];
  const currentGuide = INITIAL_GUIDES[selectedInitial];

  const speakSyllableTone = (baseSyl: string, tone: 1 | 2 | 3 | 4) => {
    const hanzi = getHanziForPinyinTone(baseSyl, tone);
    const toned = addToneToPinyin(baseSyl, tone);
    playMandarinTTS(hanzi || toned, 0.85);
  };

  const generateTestQuestion = () => {
    const allInitials = Object.keys(VALID_SYLLABLES);
    const randInit = allInitials[Math.floor(Math.random() * allInitials.length)];
    const list = VALID_SYLLABLES[randInit];
    const randSyl = list[Math.floor(Math.random() * list.length)];
    const randTone = (Math.floor(Math.random() * 4) + 1) as 1 | 2 | 3 | 4;

    const targetWord = addToneToPinyin(randSyl, randTone);
    const targetHanzi = getHanziForPinyinTone(randSyl, randTone) || targetWord;

    const candidateTones = ([1, 2, 3, 4] as const).filter((t) => t !== randTone);
    const t1 = candidateTones[0];
    const t2 = candidateTones[1];
    const otherSyl = list.find((s) => s !== randSyl) || "ma";

    const rawOptions = [
      { pinyin: targetWord, hanzi: targetHanzi },
      { pinyin: addToneToPinyin(randSyl, t1), hanzi: getHanziForPinyinTone(randSyl, t1) || addToneToPinyin(randSyl, t1) },
      { pinyin: addToneToPinyin(randSyl, t2), hanzi: getHanziForPinyinTone(randSyl, t2) || addToneToPinyin(randSyl, t2) },
      { pinyin: addToneToPinyin(otherSyl, randTone), hanzi: getHanziForPinyinTone(otherSyl, randTone) || addToneToPinyin(otherSyl, randTone) },
    ];

    const seen = new Set<string>();
    const options = rawOptions
      .filter((o) => {
        if (seen.has(o.pinyin)) return false;
        seen.add(o.pinyin);
        return true;
      })
      .sort(() => Math.random() - 0.5);

    setTestQuestion({
      targetWord,
      targetHanzi,
      options,
      answered: null,
    });

    playMandarinTTS(targetHanzi, 0.85);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Phát âm chuẩn qua Hán tự & Khẩu hình cho người Việt
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Phòng Lab Ngữ Âm Pinyin
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Nghe chuẩn giọng Bắc Kinh, phân biệt âm bật hơi / uốn lưỡi và thực hành quy tắc biến điệu.
          </p>
        </div>

        <button
          onClick={() => {
            const next = !isTestMode;
            setIsTestMode(next);
            if (next) generateTestQuestion();
          }}
          className={cn(
            "px-5 py-2.5 rounded-xl font-bold text-sm shadow-sm transition-all flex items-center gap-2 shrink-0",
            isTestMode
              ? "bg-amber-500 text-white shadow-amber-500/20"
              : "bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
          )}
        >
          <Volume2 className="w-4 h-4" />
          {isTestMode ? "Thoát Luyện tai" : "Bật Chế độ Luyện tai"}
        </button>
      </div>

      {/* Ear Training Test Box */}
      {isTestMode && testQuestion && (
        <div className="p-6 rounded-3xl bg-amber-50 dark:bg-amber-950/30 border-2 border-amber-300 dark:border-amber-800 text-center space-y-4">
          <div className="flex items-center justify-between max-w-xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              Thử thách nghe phân biệt thanh điệu
            </span>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-200/70 dark:bg-amber-900 text-amber-900 dark:text-amber-200">
              Đúng: {testScore.correct}/{testScore.total}
            </span>
          </div>

          <h3 className="font-bold text-lg text-slate-900 dark:text-white">
            Hãy nghe kỹ phát âm chuẩn và chọn phiên âm đúng
          </h3>

          <div className="flex justify-center py-2">
            <button
              onClick={() => playMandarinTTS(testQuestion.targetHanzi, 0.85)}
              className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-base shadow-lg shadow-amber-500/30 flex items-center gap-2 transition-transform hover:scale-105 active:scale-95"
            >
              <Play className="w-5 h-5 fill-white" /> Nghe lại phát âm
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto pt-2">
            {testQuestion.options.map((opt, idx) => {
              const isSelected = testQuestion.answered === opt.pinyin;
              const isCorrect = opt.pinyin === testQuestion.targetWord;
              const isAnswered = testQuestion.answered !== null;

              let style =
                "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-amber-500";
              if (isAnswered) {
                if (isCorrect) {
                  style = "bg-emerald-500 text-white border-emerald-600";
                } else if (isSelected) {
                  style = "bg-rose-500 text-white border-rose-600";
                } else {
                  style = "opacity-40 border-slate-200";
                }
              }

              return (
                <button
                  key={idx}
                  disabled={isAnswered}
                  onClick={() => {
                    setTestQuestion((prev) => (prev ? { ...prev, answered: opt.pinyin } : null));
                    setTestScore((prev) => ({
                      correct: prev.correct + (isCorrect ? 1 : 0),
                      total: prev.total + 1,
                    }));
                    playMandarinTTS(opt.hanzi, 0.85);
                  }}
                  className={cn(
                    "p-4 rounded-2xl border-2 font-bold transition-all shadow-sm flex flex-col items-center justify-center gap-1",
                    style
                  )}
                >
                  <div className="flex items-center gap-1.5 text-xl">
                    <span>{opt.pinyin}</span>
                    {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5" />}
                    {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5" />}
                  </div>
                  {isAnswered && (
                    <span className="text-xs opacity-85 font-normal">({opt.hanzi})</span>
                  )}
                </button>
              );
            })}
          </div>

          {testQuestion.answered !== null && (
            <div className="pt-2">
              <button
                onClick={generateTestQuestion}
                className="px-6 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs shadow-md inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Câu tiếp theo
              </button>
            </div>
          )}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-2xl w-fit border border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setActiveTab("CHART")}
          className={cn(
            "px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all",
            activeTab === "CHART"
              ? "bg-white dark:bg-slate-800 text-brand-600 dark:text-brand-400 shadow-sm"
              : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
          )}
        >
          <Grid className="w-4 h-4" /> Bảng Pinyin & Khẩu hình
        </button>
        <button
          onClick={() => setActiveTab("PAIRS")}
          className={cn(
            "px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all",
            activeTab === "PAIRS"
              ? "bg-white dark:bg-slate-800 text-brand-600 dark:text-brand-400 shadow-sm"
              : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
          )}
        >
          <ArrowRightLeft className="w-4 h-4" /> Cặp âm dễ nhầm (Sửa ngọng)
        </button>
        <button
          onClick={() => setActiveTab("SANDHI")}
          className={cn(
            "px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all",
            activeTab === "SANDHI"
              ? "bg-white dark:bg-slate-800 text-brand-600 dark:text-brand-400 shadow-sm"
              : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
          )}
        >
          <BookOpen className="w-4 h-4" /> Biến điệu (一 / 不 / 3+3)
        </button>
      </div>

      {/* TAB 1: CHART & ARTICULATION GUIDE */}
      {activeTab === "CHART" && (
        <div className="space-y-6">
          <div className="space-y-3">
            <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm flex items-center gap-2">
              <Grid className="w-4 h-4 text-brand-500" /> Chọn Thanh mẫu (Phụ âm đầu):
            </h3>
            <div className="flex flex-wrap gap-2">
              {INITIALS.map((init) => {
                const guide = INITIAL_GUIDES[init];
                return (
                  <button
                    key={init}
                    onClick={() => setSelectedInitial(init)}
                    className={cn(
                      "px-3.5 py-1.5 rounded-xl font-bold text-sm transition-all shadow-sm flex items-center gap-1.5",
                      selectedInitial === init
                        ? "bg-brand-500 text-white shadow-brand-500/20"
                        : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-brand-500"
                    )}
                  >
                    <span>{init}</span>
                    {guide?.isAspirated && (
                      <span
                        className={cn(
                          "text-[9px] px-1 rounded font-semibold",
                          selectedInitial === init
                            ? "bg-white/25 text-white"
                            : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                        )}
                        title="Âm bật hơi mạnh"
                      >
                        Hơi
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Vietnamese Pronunciation Guide Card */}
          {currentGuide && (
            <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm grid grid-cols-1 lg:grid-cols-3 gap-4 items-center">
              <div className="lg:col-span-2 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-2xl font-black text-brand-600 dark:text-brand-400">
                    [{currentGuide.symbol}]
                  </span>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {currentGuide.group}
                  </span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong>Khẩu hình:</strong> {currentGuide.vietnameseTip}
                </p>
                <p className="text-xs text-amber-700 dark:text-amber-400 flex items-start gap-1.5 bg-amber-50 dark:bg-amber-950/30 p-2.5 rounded-xl border border-amber-200/60 dark:border-amber-900">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    <strong>Lỗi người Việt hay gặp:</strong> {currentGuide.commonMistake}
                  </span>
                </p>
              </div>

              <button
                onClick={() => playMandarinTTS(currentGuide.sampleWord.hanzi, 0.8)}
                className="p-4 rounded-2xl bg-brand-50 dark:bg-brand-950/30 border border-brand-200 dark:border-brand-800 hover:border-brand-500 transition-all text-left flex items-center justify-between group"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase text-brand-600 dark:text-brand-400">
                    Từ mẫu nghe thử
                  </span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-3xl font-black text-slate-900 dark:text-white">
                      {currentGuide.sampleWord.hanzi}
                    </span>
                    <span className="text-base font-bold text-brand-600 dark:text-brand-400">
                      {currentGuide.sampleWord.pinyin}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {currentGuide.sampleWord.meaning}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-brand-500 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Volume2 className="w-5 h-5" />
                </div>
              </button>
            </div>
          )}

          {/* Syllables Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-800 dark:text-slate-200 text-base">
                Các âm tiết hợp lệ với thanh mẫu:{" "}
                <span className="text-brand-600 dark:text-brand-400 uppercase font-black">
                  [{selectedInitial}]
                </span>
              </h3>
              <span className="text-xs text-slate-400">
                {syllablesForInitial.length} tổ hợp khả dụng
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
              {syllablesForInitial.map((syl) => (
                <button
                  key={syl}
                  onClick={() => setActiveModalSyllable(syl)}
                  className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand-500 hover:shadow-md transition-all text-center group"
                >
                  <span className="block text-lg font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400">
                    {syl}
                  </span>
                  <span className="text-[10px] text-slate-400 mt-0.5 flex items-center justify-center gap-1">
                    <Volume2 className="w-3 h-3 text-slate-400 group-hover:text-brand-500" /> 4 thanh
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MINIMAL PAIRS */}
      {activeTab === "PAIRS" && (
        <div className="space-y-6">
          {MINIMAL_PAIR_GROUPS.map((group) => (
            <div
              key={group.id}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
            >
              <div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                  {group.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {group.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {group.pairs.map((pair, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3"
                  >
                    <div className="grid grid-cols-2 gap-3">
                      {[pair.left, pair.right].map((side, sIdx) => (
                        <button
                          key={sIdx}
                          onClick={() => playMandarinTTS(side.hanzi, 0.8)}
                          className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-brand-500 transition-all text-left flex items-center justify-between group"
                        >
                          <div>
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-2xl font-black text-slate-900 dark:text-white">
                                {side.hanzi}
                              </span>
                              <span className="text-sm font-bold text-brand-600 dark:text-brand-400">
                                {side.pinyin}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {side.meaning}
                            </p>
                          </div>
                          <Volume2 className="w-4 h-4 text-slate-400 group-hover:text-brand-500 shrink-0" />
                        </button>
                      ))}
                    </div>
                    <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      💡 {pair.tip}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: TONE SANDHI */}
      {activeTab === "SANDHI" && (
        <div className="space-y-6">
          {TONE_SANDHI_RULES.map((rule) => (
            <div
              key={rule.id}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
            >
              <div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                  {rule.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  {rule.rule}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {rule.examples.map((ex, idx) => (
                  <button
                    key={idx}
                    onClick={() => playMandarinTTS(ex.hanzi, 0.85)}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 hover:border-brand-500 transition-all text-left space-y-1.5 group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-black text-slate-900 dark:text-white">
                        {ex.hanzi}
                      </span>
                      <Volume2 className="w-4 h-4 text-slate-400 group-hover:text-brand-500" />
                    </div>
                    <div className="text-xs space-y-0.5">
                      <p className="text-slate-400 line-through">Gốc: {ex.originalPinyin}</p>
                      <p className="font-bold text-emerald-600 dark:text-emerald-400">
                        Đọc chuẩn: {ex.actualPinyin}
                      </p>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 font-medium pt-1">
                      {ex.meaning}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tone Modal / Popup */}
      {activeModalSyllable && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800 space-y-6 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <span className="text-xs font-bold text-brand-600 dark:text-brand-400 uppercase tracking-wider">
                  Khám phá 4 thanh điệu (Phát âm qua Hán tự chuẩn)
                </span>
                <h3 className="font-black text-2xl text-slate-900 dark:text-white">
                  {activeModalSyllable}
                </h3>
              </div>
              <button
                onClick={() => setActiveModalSyllable(null)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {([1, 2, 3, 4] as const).map((tone) => {
                const toned = addToneToPinyin(activeModalSyllable, tone);
                const hanzi = getHanziForPinyinTone(activeModalSyllable, tone);
                return (
                  <button
                    key={tone}
                    onClick={() => speakSyllableTone(activeModalSyllable, tone)}
                    className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-brand-500 hover:bg-brand-50/50 dark:hover:bg-slate-800/80 transition-all text-left space-y-1 group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-black text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400">
                          {toned}
                        </span>
                        {hanzi && (
                          <span className="text-lg font-bold text-slate-500 dark:text-slate-400">
                            {hanzi}
                          </span>
                        )}
                      </div>
                      <Volume2 className="w-4 h-4 text-slate-400 group-hover:text-brand-500" />
                    </div>
                    <p className="text-[11px] font-semibold text-slate-400">
                      Thanh {tone} {tone === 1 && "(55 — Cao bằng)"} {tone === 2 && "(35 — Lên cao)"}{" "}
                      {tone === 3 && "(214 — Trầm xuống)"} {tone === 4 && "(51 — Rơi dứt khoát)"}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-500 dark:text-slate-400 flex items-start gap-2">
              <HelpCircle className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
              <span>
                Hệ thống tự động dùng chữ Hán đồng âm chuẩn để trình duyệt phát âm đúng cao độ 4 thanh điệu Bắc Kinh.
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
