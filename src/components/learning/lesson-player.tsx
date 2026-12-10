"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Volume2,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Trophy,
  BookOpen,
  Flame,
  RotateCcw,
  AlertTriangle,
} from "lucide-react";
import {
  playMandarinTTS,
  extractChineseAnswerForTTS,
  extractChineseFromPromptForTTS,
} from "@/lib/audio/speech";
import { submitLessonProgressAction } from "@/server/actions/curriculum-actions";
import { VocabMatchGame } from "./vocab-match-game";
import { cn } from "@/lib/utils";

interface LessonSectionData {
  id: string;
  title: string;
  sectionType: string;
  contentJson: string;
  orderIndex: number;
}

interface ExerciseOptionData {
  id: string;
  content: string;
  isCorrect: boolean;
  orderIndex: number;
}

interface ExerciseData {
  id: string;
  prompt: string;
  explanationVi?: string | null;
  exerciseType: string;
  orderIndex: number;
  options: ExerciseOptionData[];
}

interface VocabularyData {
  id: string;
  simplified: string;
  pinyin: string;
  meaningVi: string;
  examples: Array<{
    chineseText: string;
    pinyinText: string;
    meaningVi: string;
  }>;
}

interface LessonPlayerDataProps {
  lesson: {
    id: string;
    code: string;
    title: string;
    description?: string | null;
    sections: LessonSectionData[];
    exercises: ExerciseData[];
    vocabularies: VocabularyData[];
    nextLesson?: {
      code: string;
      title: string;
      moduleTitle?: string;
      levelCode?: string;
    } | null;
  };
}

export function LessonPlayer({ lesson }: LessonPlayerDataProps) {
  // Tổng hợp các bước học (Sections + Exercises)
  const totalSteps = lesson.sections.length + lesson.exercises.length;
  const [currentStep, setCurrentStep] = useState(0);

  // Cấu hình hiển thị
  const [showPinyin, setShowPinyin] = useState(true);
  const [showMeaning, setShowMeaning] = useState(true);

  // Trạng thái làm bài tập
  const [exerciseAnswers, setExerciseAnswers] = useState<
    Record<string, { selectedOptionId: string; isCorrect: boolean }>
  >({});
  const [combo, setCombo] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Xác định bước hiện tại là Section hay Exercise
  const isSectionStep = currentStep < lesson.sections.length;
  const currentSection = isSectionStep ? lesson.sections[currentStep] : null;
  const exerciseIndex = currentStep - lesson.sections.length;
  const currentExercise = !isSectionStep ? lesson.exercises[exerciseIndex] : null;

  // Xử lý chọn đáp án bài tập
  const handleSelectOption = (exerciseId: string, option: ExerciseOptionData) => {
    if (exerciseAnswers[exerciseId]) return; // Đã trả lời rồi không cho sửa

    setExerciseAnswers((prev) => ({
      ...prev,
      [exerciseId]: {
        selectedOptionId: option.id,
        isCorrect: option.isCorrect,
      },
    }));

    if (option.isCorrect) {
      setCombo((c) => c + 1);
      const chineseAudioText = extractChineseAnswerForTTS(option.content);
      if (chineseAudioText) {
        playMandarinTTS(chineseAudioText);
      }
    } else {
      setCombo(0);
    }
  };

  // Làm lại phần kiểm tra khi chưa đạt >= 80%
  const handleRetryExercises = () => {
    setExerciseAnswers({});
    setCombo(0);
    setIsCompleted(false);
    setCurrentStep(lesson.sections.length);
  };

  // Hoàn thành toàn bộ bài học
  const handleFinishLesson = async () => {
    setIsSubmitting(true);
    try {
      const correctCount = Object.values(exerciseAnswers).filter((a) => a.isCorrect).length;
      const totalExercises = lesson.exercises.length;
      const scorePercent =
        totalExercises > 0 ? Math.round((correctCount / totalExercises) * 100) : 100;

      await submitLessonProgressAction({
        lessonId: lesson.id,
        completedSections: lesson.sections.length,
        totalSections: lesson.sections.length,
        scorePercent,
        isFinished: true,
        durationMinutes: 15,
      });

      setIsCompleted(true);
    } catch (err) {
      console.error("Lỗi khi nộp bài học:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Màn hình tổng kết khi hoàn thành (Kiểm tra Mastery Gate >= 80%)
  if (isCompleted) {
    const correctCount = Object.values(exerciseAnswers).filter((a) => a.isCorrect).length;
    const totalExercises = lesson.exercises.length;
    const scorePercent =
      totalExercises > 0 ? Math.round((correctCount / totalExercises) * 100) : 100;
    const isPassed = scorePercent >= 80;

    if (!isPassed) {
      return (
        <div className="max-w-2xl mx-auto py-12 px-4 text-center space-y-6">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/10">
            <AlertTriangle className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Cổng kiểm tra đạt chuẩn • {lesson.code}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Chưa đạt mức mở khóa bài mới ({scorePercent}%)
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto leading-relaxed">
              Bạn cần đạt tối thiểu <strong>80%</strong> ({Math.ceil(totalExercises * 0.8)}/{totalExercises} câu đúng) để chắc chắn nắm vững từ vựng và mẫu câu trước khi chuyển sang bài tiếp theo.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-900/60 shadow-sm grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-xs text-slate-500 font-medium">Điểm hiện tại</p>
              <p className="text-3xl font-extrabold text-amber-600 dark:text-amber-400 mt-1">
                {scorePercent}%
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Yêu cầu tối thiểu</p>
              <p className="text-3xl font-extrabold text-slate-800 dark:text-slate-200 mt-1">
                80%
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <button
              onClick={handleRetryExercises}
              className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Làm lại phần kiểm tra ngay
            </button>
            <button
              onClick={() => {
                setIsCompleted(false);
                setCurrentStep(0);
              }}
              className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-sm"
            >
              Xem lại lý thuyết từ đầu
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="max-w-2xl mx-auto py-12 px-4 text-center space-y-6">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/10">
          <Trophy className="w-10 h-10 animate-bounce" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            {lesson.code}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Chúc mừng bạn đã hoàn thành bài học!
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Bạn đã nạp thành công các kiến thức và từ vựng mới vào bộ nhớ.
          </p>
        </div>

        {/* Thống kê kết quả */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm grid grid-cols-2 gap-4 text-center">
          <div>
            <p className="text-xs text-slate-500 font-medium">Điểm số bài tập</p>
            <p className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
              {scorePercent}%
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Từ mới thu nạp</p>
            <p className="text-3xl font-extrabold text-brand-600 dark:text-brand-400 mt-1">
              +{lesson.vocabularies.length}
            </p>
          </div>
        </div>

        {/* Danh sách từ vựng đã thu nạp */}
        {lesson.vocabularies.length > 0 && (
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-left space-y-3">
            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-brand-500" /> Từ vựng đã thêm vào Flashcards SRS
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {lesson.vocabularies.map((voc) => (
                <div
                  key={voc.id}
                  className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between"
                >
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white mr-2">
                      {voc.simplified}
                    </span>
                    <span className="text-xs text-brand-600 dark:text-brand-400 mr-2">
                      [{voc.pinyin}]
                    </span>
                    <span className="text-xs text-slate-500">{voc.meaningVi}</span>
                  </div>
                  <button
                    onClick={() => playMandarinTTS(voc.simplified)}
                    className="p-1 rounded-lg text-slate-400 hover:text-brand-500"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center pt-4">
          {lesson.nextLesson && (
            <Link
              href={`/lessons/${lesson.nextLesson.code}`}
              data-testid="next-lesson-btn"
              className="px-6 py-3 rounded-2xl bg-brand-500 hover:bg-brand-600 font-bold text-sm text-white shadow-md shadow-brand-500/20 inline-flex items-center justify-center gap-2"
            >
              <span>Tiếp tục: {lesson.nextLesson.title}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          )}
          <Link
            href="/flashcards"
            className={cn(
              "px-6 py-3 rounded-2xl font-bold text-sm inline-flex items-center justify-center gap-2",
              lesson.nextLesson
                ? "bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:hover:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                : "bg-brand-500 hover:bg-brand-600 text-white shadow-md shadow-brand-500/20"
            )}
          >
            Ôn luyện với Flashcards
          </Link>
          <Link
            href="/curriculum"
            className="px-6 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 font-bold text-sm text-slate-700 dark:text-slate-200 inline-flex items-center justify-center"
          >
            Quay lại Lộ trình
          </Link>
        </div>
      </div>
    );
  }

  // Parse Section JSON Content
  let sectionContent: any = {};
  if (currentSection) {
    try {
      sectionContent = JSON.parse(currentSection.contentJson);
    } catch {
      sectionContent = {};
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      {/* Top Bar: Progress and Toggles */}
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/curriculum"
          className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 flex items-center gap-1"
        >
          <ArrowLeft className="w-4 h-4" /> Thoát
        </Link>

        {/* Step Progress Bar */}
        <div className="flex-1 max-w-md">
          <div className="flex justify-between text-[11px] font-semibold text-slate-400 mb-1">
            <span>
              Bước {currentStep + 1} / {totalSteps}
            </span>
            <span>
              {isSectionStep
                ? "Lý thuyết & Bài học"
                : `Thực hành (${exerciseIndex + 1}/${lesson.exercises.length})`}
            </span>
          </div>
          <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand-500 to-teal-400 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Toggle Tones & Meaning */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setShowPinyin(!showPinyin)}
            className={cn(
              "px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors",
              showPinyin
                ? "bg-brand-50 dark:bg-brand-950/60 border-brand-300 text-brand-600 dark:text-brand-400"
                : "bg-slate-100 dark:bg-slate-800 border-slate-300 text-slate-400"
            )}
            title="Bật/Tắt hiển thị Pinyin"
          >
            Pinyin
          </button>
          <button
            onClick={() => setShowMeaning(!showMeaning)}
            className={cn(
              "px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors",
              showMeaning
                ? "bg-brand-50 dark:bg-brand-950/60 border-brand-300 text-brand-600 dark:text-brand-400"
                : "bg-slate-100 dark:bg-slate-800 border-slate-300 text-slate-400"
            )}
            title="Bật/Tắt hiển thị nghĩa tiếng Việt"
          >
            Nghĩa
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm min-h-[420px] flex flex-col justify-between space-y-6">
        {/* Section View */}
        {isSectionStep && currentSection && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <span className="px-2.5 py-0.5 rounded-md bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-300 text-xs font-bold uppercase">
                {currentSection.sectionType}
              </span>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                {currentSection.title}
              </h3>
            </div>

            {/* Intro paragraph (nếu có mô tả dẫn nhập) */}
            {sectionContent.intro && (
              <p className="p-4 rounded-2xl bg-brand-50/60 dark:bg-brand-950/30 border border-brand-200/70 dark:border-brand-900/60 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {sectionContent.intro}
              </p>
            )}

            {/* Slides / Paragraphs */}
            {sectionContent.slides && (
              <div className="space-y-6">
                {sectionContent.slides.map((slide: any, idx: number) => (
                  <div key={idx} className="space-y-3">
                    {slide.heading && (
                      <h4 className="font-bold text-slate-800 dark:text-slate-200 text-base flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-brand-500" /> {slide.heading}
                      </h4>
                    )}
                    {slide.formula && (
                      <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 text-amber-900 dark:text-amber-200 font-bold text-center text-base">
                        {slide.formula}
                      </div>
                    )}
                    {slide.paragraphs && (
                      <div className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {slide.paragraphs.map((p: string, pIdx: number) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                      </div>
                    )}
                    {slide.example && (
                      <div className="p-4 rounded-2xl bg-teal-50 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900/60 flex items-center justify-between">
                        <div>
                          <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-bold text-slate-900 dark:text-white font-chinese">
                              {slide.example.hanzi}
                            </span>
                            {showPinyin && (
                              <span className="text-lg font-bold text-brand-600 dark:text-brand-400">
                                {slide.example.pinyin}
                              </span>
                            )}
                          </div>
                          {showMeaning && (
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                              {slide.example.meaning} ({slide.example.initial} +{" "}
                              {slide.example.final} + {slide.example.tone})
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => playMandarinTTS(slide.example.hanzi)}
                          className="p-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white shadow-sm"
                        >
                          <Volume2 className="w-5 h-5" />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Sound Groups (Module A0.2) */}
            {sectionContent.soundGroups && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {sectionContent.soundGroups.map((sg: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-black text-brand-600 dark:text-brand-400">
                          {sg.symbol}
                        </span>
                        <span className="text-xs text-slate-400">{sg.ipa}</span>
                      </div>
                      <button
                        onClick={() => {
                          const chineseSample = extractChineseFromPromptForTTS(
                            sg.exampleWord || ""
                          );
                          if (chineseSample) {
                            playMandarinTTS(chineseSample, 0.85);
                          }
                        }}
                        className="p-2 rounded-lg bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-200 hover:text-brand-500 shadow-sm"
                        title="Nghe phát âm từ ví dụ"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {sg.desc}
                    </p>
                    <div className="pt-1 text-xs font-semibold text-brand-700 dark:text-brand-300">
                      Ví dụ: {sg.exampleWord}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Tones (Module A0.4) */}
            {sectionContent.tones && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {sectionContent.tones.map((t: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-black text-brand-600 dark:text-brand-400">
                        {t.symbol}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 font-bold">
                        Cao độ: {t.pitch}
                      </span>
                    </div>
                    <h5 className="font-bold text-sm text-slate-900 dark:text-white">{t.name}</h5>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {t.desc}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Basic Strokes (Module A0.6 - 永字八法) */}
            {sectionContent.strokes && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {sectionContent.strokes.map((stroke: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-start gap-3"
                  >
                    <span className="w-7 h-7 rounded-lg bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-300 font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <div className="space-y-1">
                      <h5 className="font-bold text-sm text-slate-900 dark:text-white">
                        {stroke.name}
                      </h5>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {stroke.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Stroke Order Rules (Module A0.6) */}
            {sectionContent.rules && (
              <div className="space-y-2.5">
                {sectionContent.rules.map((ruleText: string, idx: number) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-start gap-3"
                  >
                    <Sparkles className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {ruleText}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Tone Sandhi / Single Rule + Example + Additional Rules (Module A0.4) */}
            {(sectionContent.rule || sectionContent.example || sectionContent.additionalRules) && (
              <div className="space-y-4">
                {sectionContent.rule && (
                  <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 text-amber-900 dark:text-amber-200 font-bold text-sm leading-relaxed">
                    {sectionContent.rule}
                  </div>
                )}
                {sectionContent.example && (
                  <div className="p-4 rounded-2xl bg-teal-50 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900/60 text-sm text-teal-900 dark:text-teal-200 leading-relaxed">
                    <span className="font-bold block text-xs uppercase tracking-wider text-teal-600 dark:text-teal-400 mb-1">
                      Ví dụ minh họa
                    </span>
                    {sectionContent.example}
                  </div>
                )}
                {sectionContent.additionalRules && (
                  <div className="space-y-2">
                    <h5 className="font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Quy tắc biến điệu mở rộng
                    </h5>
                    {sectionContent.additionalRules.map((item: string, idx: number) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-sm text-slate-700 dark:text-slate-200 leading-relaxed flex items-start gap-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Grammar Point + Usage (HSK1.01) */}
            {(sectionContent.point || sectionContent.usage) && (
              <div className="space-y-3">
                {sectionContent.point && (
                  <div className="p-4 rounded-2xl bg-brand-50/70 dark:bg-brand-950/30 border border-brand-200 dark:border-brand-900/60 text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                    <span className="font-bold block text-xs uppercase tracking-wider text-brand-600 dark:text-brand-400 mb-1">
                      Điểm ngữ pháp trọng tâm
                    </span>
                    {sectionContent.point}
                  </div>
                )}
                {sectionContent.usage && (
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    <span className="font-bold block text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                      Cách sử dụng
                    </span>
                    {sectionContent.usage}
                  </div>
                )}
              </div>
            )}

            {/* Grammar Formula + Negation + Examples (HSK1.02) */}
            {(sectionContent.formula || sectionContent.negation || sectionContent.examples) && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {sectionContent.formula && (
                    <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 space-y-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                        Thể khẳng định
                      </span>
                      <p className="text-base font-bold text-emerald-900 dark:text-emerald-100">
                        {sectionContent.formula}
                      </p>
                    </div>
                  )}
                  {sectionContent.negation && (
                    <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 space-y-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                        Thể phủ định
                      </span>
                      <p className="text-base font-bold text-rose-900 dark:text-rose-100">
                        {sectionContent.negation}
                      </p>
                    </div>
                  )}
                </div>
                {sectionContent.examples && (
                  <div className="space-y-2.5">
                    <h5 className="font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Câu ví dụ
                    </h5>
                    {sectionContent.examples.map((ex: string, idx: number) => {
                      const chinesePart = extractChineseFromPromptForTTS(ex);
                      return (
                        <div
                          key={idx}
                          className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-between gap-3"
                        >
                          <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                            {ex}
                          </p>
                          {chinesePart && (
                            <button
                              onClick={() => playMandarinTTS(chinesePart, 0.85)}
                              className="p-2 rounded-xl bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-200 hover:text-brand-500 shadow-sm shrink-0"
                              title="Nghe phát âm ví dụ"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Takeaways / Summary (Module A0.1) */}
            {sectionContent.takeaways && (
              <div className="space-y-3">
                {sectionContent.takeaways.map((item: string, idx: number) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* VocabList View (HSK1 / HSK2 / HSK3 / Factory Electronics) + Inline Mini-Game */}
            {sectionContent.vocabList && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {sectionContent.vocabList.map((v: any, idx: number) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl font-black text-slate-900 dark:text-white font-chinese">
                            {v.hanzi}
                          </span>
                          {showPinyin && (
                            <span className="text-sm font-bold text-brand-600 dark:text-brand-400">
                              {v.pinyin}
                            </span>
                          )}
                        </div>
                        {showMeaning && (
                          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                            {v.meaning}
                          </p>
                        )}
                        {v.note && (
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            💡 {v.note}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => playMandarinTTS(v.hanzi, 0.85)}
                        className="p-2 rounded-xl bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-200 hover:text-brand-500 shadow-sm shrink-0"
                        title="Nghe phát âm"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <VocabMatchGame items={sectionContent.vocabList} />
              </div>
            )}

            {/* Dialogue View */}
            {sectionContent.lines && (
              <div className="space-y-3">
                {sectionContent.lines.map((line: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <span className="text-xs font-bold text-brand-600 dark:text-brand-400">
                        {line.speaker}
                      </span>
                      <p className="text-base font-bold text-slate-900 dark:text-white font-chinese">
                        {line.hanzi}
                      </p>
                      {showPinyin && (
                        <p className="text-xs font-medium text-slate-500">{line.pinyin}</p>
                      )}
                      {showMeaning && (
                        <p className="text-xs text-slate-600 dark:text-slate-300">{line.meaning}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => playMandarinTTS(line.hanzi, 0.7)}
                        className="px-2.5 py-2 rounded-xl bg-white dark:bg-slate-700 text-[11px] font-bold text-slate-600 dark:text-slate-200 hover:text-brand-500 shadow-sm"
                        title="Nghe chậm 0.7x để đọc theo"
                      >
                        0.7x
                      </button>
                      <button
                        onClick={() => playMandarinTTS(line.hanzi, 0.95)}
                        className="p-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white shadow-sm"
                        title="Nghe tốc độ chuẩn"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Exercise View */}
        {!isSectionStep && currentExercise && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 text-xs font-bold uppercase">
                  {currentExercise.exerciseType === "LISTENING_CHOICE"
                    ? "Nghe & Chọn đáp án"
                    : currentExercise.exerciseType === "CLOZE"
                    ? "Điền từ vào hội thoại"
                    : currentExercise.exerciseType === "SENTENCE_ORDER"
                    ? "Sắp xếp câu"
                    : "Bài tập kiểm tra"}
                </span>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  Câu hỏi {exerciseIndex + 1}
                </h3>
              </div>
              {combo >= 2 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-100 dark:bg-orange-950 text-orange-600 dark:text-orange-400 text-xs font-extrabold animate-pulse">
                  <Flame className="w-3.5 h-3.5" /> Combo x{combo}
                </span>
              )}
            </div>

            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-base font-bold text-slate-900 dark:text-white">
                  {currentExercise.prompt}
                </p>
                {currentExercise.exerciseType === "LISTENING_CHOICE" && (
                  <button
                    onClick={() => {
                      const textToSpeak = extractChineseFromPromptForTTS(currentExercise.prompt);
                      if (textToSpeak) {
                        playMandarinTTS(textToSpeak, 0.85);
                      }
                    }}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-sm flex items-center gap-1.5 shrink-0 w-fit"
                  >
                    <Volume2 className="w-4 h-4" /> Nghe phát âm
                  </button>
                )}
              </div>

              {/* Options */}
              <div className="space-y-2.5">
                {currentExercise.options.map((option) => {
                  const currentAnswer = exerciseAnswers[currentExercise.id];
                  const isSelected = currentAnswer?.selectedOptionId === option.id;
                  const isAnswered = Boolean(currentAnswer);

                  let optionStyle =
                    "border-slate-200 dark:border-slate-800 hover:border-brand-500 hover:bg-brand-50/40 dark:hover:bg-slate-800";
                  if (isAnswered) {
                    if (option.isCorrect) {
                      optionStyle =
                        "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200";
                    } else if (isSelected && !option.isCorrect) {
                      optionStyle =
                        "border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200";
                    } else {
                      optionStyle = "border-slate-200 dark:border-slate-800 opacity-50";
                    }
                  }

                  return (
                    <button
                      key={option.id}
                      onClick={() => handleSelectOption(currentExercise.id, option)}
                      data-testid={option.isCorrect ? "option-correct" : undefined}
                      disabled={isAnswered}
                      className={cn(
                        "w-full p-4 rounded-2xl border text-left font-medium text-sm transition-all flex items-center justify-between",
                        optionStyle
                      )}
                    >
                      <span>{option.content}</span>
                      {isAnswered && option.isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                      )}
                      {isAnswered && isSelected && !option.isCorrect && (
                        <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Pedagogical Explanation when answered */}
              {exerciseAnswers[currentExercise.id] && currentExercise.explanationVi && (
                <div
                  data-testid="exercise-feedback"
                  className={cn(
                    "p-4 rounded-2xl border text-xs leading-relaxed space-y-1 animate-in fade-in-50",
                    exerciseAnswers[currentExercise.id].isCorrect
                      ? "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200"
                      : "bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200"
                  )}
                >
                  <p className="font-bold">
                    {exerciseAnswers[currentExercise.id].isCorrect
                      ? "🎉 Chính xác!"
                      : "💡 Giải thích kiến thức:"}
                  </p>
                  <p>{currentExercise.explanationVi}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
            disabled={currentStep === 0}
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" /> Quay lại
          </button>

          {currentStep < totalSteps - 1 ? (
            <button
              onClick={() => setCurrentStep((prev) => prev + 1)}
              data-testid="next-section-btn"
              className="px-6 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold shadow-sm flex items-center gap-1.5"
            >
              Tiếp tục <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleFinishLesson}
              data-testid="finish-lesson-btn"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/20 flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              {isSubmitting ? "Đang lưu..." : "Hoàn thành bài học"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
