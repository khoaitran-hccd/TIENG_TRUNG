"use client";

import { useState, useRef, useMemo } from "react";
import {
  Mic,
  Square,
  RotateCcw,
  Bot,
  Volume2,
  Trash2,
  AlertCircle,
  Send,
} from "lucide-react";
import {
  playMandarinTTS,
  compareChineseSpeech,
  isSpeechRecognitionSupported,
  type SpeechComparisonResult,
} from "@/lib/audio/speech";
import { sendAiMessageAction } from "@/server/actions/ai-actions";
import { cn } from "@/lib/utils";

export interface SpeakingSentence {
  id: string;
  text: string;
  pinyin: string;
  meaning: string;
  hskLevel: string;
}

const AI_SCENARIOS = [
  { code: "FACTORY_SMT_SHORTAGE", label: "Báo thiếu liệu trên chuyền SMT", level: "HSK2", starter: "你好！我是产线组长，请问你们工位现在还缺什么料？" },
  { code: "FACTORY_QC_DEFECT", label: "Báo lỗi NG & Xử lý hàng với QC", level: "HSK2", starter: "这批电路板刚才全检完了，你发现了什么不良现象？" },
  { code: "FACTORY_ASK_LEAVE", label: "Xin nghỉ phép / Đổi ca với Tổ trưởng", level: "HSK1", starter: "你找我有什么事？明天要请假还是换班？" },
  { code: "FACTORY_MORNING_MEETING", label: "Họp giao ban đầu ca (早会)", level: "HSK3", starter: "开早会了！请汇报一下昨天产线的目标产量和达成率。" },
  { code: "DAILY_LIFE_CANTEEN", label: "Giao tiếp Căn tin & Đời sống", level: "HSK1", starter: "你好！今天中午你想吃什么？食堂有米饭和面条。" },
];

export function SpeakingClient({ sentences }: { sentences: SpeakingSentence[] }) {
  const [activeTab, setActiveTab] = useState<"REPEAT" | "AI_CHAT">("REPEAT");
  const [levelFilter, setLevelFilter] = useState<string>("ALL");

  const filteredSentences = useMemo(() => {
    const list = sentences.filter((s) => levelFilter === "ALL" || s.hskLevel === levelFilter);
    return list.length > 0 ? list : sentences;
  }, [sentences, levelFilter]);

  // Mode 1: Repeat States
  const [sentenceIdx, setSentenceIdx] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [comparison, setComparison] = useState<SpeechComparisonResult | null>(null);
  const [recognitionError, setRecognitionError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recognitionRef = useRef<any>(null);

  // Mode 2: AI Chat States
  const [selectedScenario, setSelectedScenario] = useState(AI_SCENARIOS[0]);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<
    Array<{
      sender: "user" | "assistant";
      chinese: string;
      pinyin?: string | null;
      meaning?: string | null;
      feedback?: string | null;
    }>
  >([
    {
      sender: "assistant",
      chinese: AI_SCENARIOS[0].starter,
      pinyin: null,
      meaning: `Kịch bản: ${AI_SCENARIOS[0].label} (${AI_SCENARIOS[0].level})`,
    },
  ]);
  const [isSending, setIsSending] = useState(false);

  const safeIdx = sentenceIdx % Math.max(1, filteredSentences.length);
  const currentSentence = filteredSentences[safeIdx] || {
    id: "fallback",
    text: "你好！我是越南人。",
    pinyin: "Nǐ hǎo! Wǒ shì yuènánrén.",
    meaning: "Xin chào! Tôi là người Việt Nam.",
    hskLevel: "HSK1",
  };

  const startRecording = async () => {
    setAudioUrl(null);
    setComparison(null);
    setRecognitionError(null);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        setAudioUrl(URL.createObjectURL(audioBlob));
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);

      if (isSpeechRecognitionSupported()) {
        const SpeechRecognitionClass =
          (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognitionClass();
        recognitionRef.current = recognition;
        recognition.lang = "zh-CN";
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          const compResult = compareChineseSpeech(currentSentence.text, transcript);
          setComparison(compResult);
        };

        recognition.onerror = (event: any) => {
          console.warn("Speech Recognition Event:", event.error);
        };

        recognition.start();
      } else {
        setRecognitionError("Trình duyệt không hỗ trợ Web Speech API nhận diện trực tiếp.");
      }
    } catch (err: any) {
      console.error("Lỗi Microphone:", err);
      setRecognitionError("Không thể truy cập Microphone. Vui lòng cấp quyền trong cài đặt trình duyệt.");
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const handleSendAiMessage = async () => {
    if (!chatInput.trim() || isSending) return;

    const userText = chatInput.trim();
    setChatInput("");
    setChatMessages((prev) => [...prev, { sender: "user", chinese: userText }]);
    setIsSending(true);

    try {
      const res = await sendAiMessageAction({
        sessionId: `roleplay_${selectedScenario.code}`,
        userChineseText: userText,
        scenarioCode: selectedScenario.label,
        targetHskLevel: selectedScenario.level,
      });

      if (res && res.message) {
        setChatMessages((prev) => [
          ...prev,
          {
            sender: "assistant",
            chinese: res.message.chineseContent,
            pinyin: res.message.pinyinContent,
            meaning: res.message.meaningVi,
            feedback: res.message.feedbackVi,
          },
        ]);
        playMandarinTTS(res.message.chineseContent);
      }
    } catch (err) {
      console.error("Lỗi gửi tin nhắn AI:", err);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-2 p-1.5 bg-slate-100 dark:bg-slate-900 rounded-2xl">
        <button
          onClick={() => setActiveTab("REPEAT")}
          className={cn(
            "flex-1 py-2.5 rounded-xl font-bold text-xs transition-all",
            activeTab === "REPEAT"
              ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm"
              : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
          )}
        >
          Chế độ 1: Lặp lại theo mẫu ({filteredSentences.length} câu)
        </button>
        <button
          onClick={() => setActiveTab("AI_CHAT")}
          className={cn(
            "flex-1 py-2.5 rounded-xl font-bold text-xs transition-all",
            activeTab === "AI_CHAT"
              ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm"
              : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
          )}
        >
          Chế độ 2: Hội thoại với AI (Gemini Flash)
        </button>
      </div>

      {/* MODE 1: REPEAT VIEW */}
      {activeTab === "REPEAT" && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {["ALL", "HSK1", "HSK2", "HSK3"].map((lvl) => (
              <button
                key={lvl}
                onClick={() => {
                  setLevelFilter(lvl);
                  setSentenceIdx(0);
                  setComparison(null);
                }}
                className={cn(
                  "px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all",
                  levelFilter === lvl
                    ? "bg-brand-500 text-white border-brand-500 shadow-sm"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-brand-500"
                )}
              >
                {lvl === "ALL" ? `Tất cả (${sentences.length})` : lvl}
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-center space-y-4">
            <div className="flex justify-between items-center text-xs font-semibold text-slate-400">
              <span>
                Mẫu câu {safeIdx + 1} / {filteredSentences.length} ({currentSentence.hskLevel})
              </span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    const rand = Math.floor(Math.random() * filteredSentences.length);
                    setSentenceIdx(rand);
                    setComparison(null);
                  }}
                  className="text-indigo-600 dark:text-indigo-400 hover:underline font-bold"
                >
                  Ngẫu nhiên
                </button>
                <button
                  onClick={() => {
                    setSentenceIdx((prev) => (prev + 1) % filteredSentences.length);
                    setComparison(null);
                  }}
                  className="text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" /> Câu tiếp theo
                </button>
              </div>
            </div>

            <div className="py-2 space-y-2">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-chinese">
                {currentSentence.text}
              </span>
              <p className="text-base font-bold text-brand-600 dark:text-brand-400">
                {currentSentence.pinyin}
              </p>
              <p className="text-sm text-slate-500">{currentSentence.meaning}</p>
            </div>

            <div className="flex justify-center gap-2">
              <button
                onClick={() => playMandarinTTS(currentSentence.text, 0.7)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs"
              >
                Nghe chậm 0.7x
              </button>
              <button
                onClick={() => playMandarinTTS(currentSentence.text, 0.95)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs"
              >
                <Volume2 className="w-4 h-4" /> Nghe phát âm mẫu
              </button>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-center space-y-4">
            <div className="flex justify-center">
              {!isRecording ? (
                <button
                  onClick={startRecording}
                  className="w-20 h-20 rounded-full bg-rose-500 hover:bg-rose-600 text-white flex items-center justify-center shadow-lg shadow-rose-500/30 hover:scale-105 active:scale-95 transition-transform"
                >
                  <Mic className="w-8 h-8" />
                </button>
              ) : (
                <button
                  onClick={stopRecording}
                  className="w-20 h-20 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center shadow-lg animate-pulse"
                >
                  <Square className="w-8 h-8 fill-current" />
                </button>
              )}
            </div>

            <p className="text-xs font-semibold text-slate-500">
              {isRecording
                ? "Đang ghi âm... Nhấn lại để hoàn thành và đối soát"
                : "Nhấn nút Mic để bắt đầu nói"}
            </p>

            {recognitionError && (
              <p className="text-xs text-amber-600 bg-amber-50 dark:bg-amber-950/40 p-2.5 rounded-xl border border-amber-200">
                {recognitionError}
              </p>
            )}

            {audioUrl && (
              <div className="pt-2 flex justify-center">
                <audio controls src={audioUrl} className="h-10" />
              </div>
            )}
          </div>

          {comparison && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 animate-in fade-in-50">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">
                  Kết quả phân tích nhận dạng ký tự:
                </h4>
                <span
                  className={cn(
                    "text-xs font-black px-2.5 py-1 rounded-full",
                    comparison.isAccurate
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                      : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                  )}
                >
                  Trùng khớp: {comparison.similarityScore}%
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 flex flex-wrap gap-2 justify-center">
                {comparison.comparisons.map((c, idx) => (
                  <span
                    key={idx}
                    className={cn(
                      "px-3 py-1.5 rounded-xl font-chinese text-2xl font-black shadow-sm",
                      c.status === "MATCHED"
                        ? "bg-emerald-500 text-white"
                        : "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300 border border-rose-300"
                    )}
                  >
                    {c.char}
                  </span>
                ))}
              </div>

              <div className="text-[11px] text-slate-400 text-center flex items-center justify-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                Độ tương đồng dựa trên chuỗi ký tự nhận diện qua Web Speech API.
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE 2: AI CHAT VIEW */}
      {activeTab === "AI_CHAT" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {AI_SCENARIOS.map((sc) => (
              <button
                key={sc.code}
                onClick={() => {
                  setSelectedScenario(sc);
                  setChatMessages([
                    {
                      sender: "assistant",
                      chinese: sc.starter,
                      pinyin: null,
                      meaning: `Kịch bản: ${sc.label} (${sc.level})`,
                    },
                  ]);
                }}
                className={cn(
                  "px-3 py-1.5 rounded-xl text-xs font-bold transition-all border",
                  selectedScenario.code === sc.code
                    ? "bg-brand-500 text-white border-brand-500 shadow-sm"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-brand-500"
                )}
              >
                {sc.label}
              </button>
            ))}
          </div>

          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-[520px]">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-xs text-slate-900 dark:text-white">
                    Trợ lý AI — {selectedScenario.label}
                  </p>
                  <p className="text-[10px] text-slate-400">
                    Trình độ {selectedScenario.level} • Gemini 2.0 Flash • Sửa lỗi tiếng Việt
                  </p>
                </div>
              </div>

              <button
                onClick={() =>
                  setChatMessages([
                    {
                      sender: "assistant",
                      chinese: selectedScenario.starter,
                      pinyin: null,
                      meaning: `Kịch bản: ${selectedScenario.label}`,
                    },
                  ])
                }
                className="text-xs text-slate-400 hover:text-rose-500 flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" /> Xóa chat
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "flex flex-col max-w-[85%] space-y-1",
                    msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
                  )}
                >
                  <div
                    className={cn(
                      "p-3.5 rounded-2xl text-sm space-y-1",
                      msg.sender === "user"
                        ? "bg-brand-500 text-white rounded-br-none"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-bl-none"
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-chinese font-bold text-base">{msg.chinese}</p>
                      {msg.sender === "assistant" && (
                        <button
                          onClick={() => playMandarinTTS(msg.chinese)}
                          className="p-1 rounded-lg bg-white/80 dark:bg-slate-700 text-brand-600 dark:text-brand-400 shrink-0"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    {msg.pinyin && <p className="text-xs text-slate-500 dark:text-slate-400">{msg.pinyin}</p>}
                    {msg.meaning && <p className="text-xs text-slate-600 dark:text-slate-300">{msg.meaning}</p>}
                  </div>

                  {msg.feedback && (
                    <span className="text-[11px] px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-900">
                      💡 {msg.feedback}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="p-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendAiMessage()}
                placeholder="Nhập câu tiếng Trung..."
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs focus:outline-none focus:border-brand-500"
              />
              <button
                onClick={handleSendAiMessage}
                disabled={isSending || !chatInput.trim()}
                className="p-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 disabled:opacity-40 text-white shadow-sm"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
