import { PrismaClient } from "@prisma/client";
import { a0CourseData } from "./data/a0-data";
import { hsk1CourseData } from "./data/hsk1-data";
import { hsk2And3CourseData } from "./data/hsk2-3-data";
import {
  FACTORY_HSK1_MODULES,
  FACTORY_HSK2_MODULES,
  FACTORY_HSK3_MODULES,
  FACTORY_HANZI_LIST,
  type SeedModuleInput,
} from "./data/factory-electronics-data";
import {
  DAILY_HSK1_EXPANSION,
  DAILY_HSK2_EXPANSION,
  DAILY_HSK3_EXPANSION,
} from "./data/daily-expanded-data";
import {
  EXPANDED_GRAMMAR_POINTS,
  EXTRA_VOCABULARIES,
  EXTRA_HANZI_CHARACTERS,
} from "./data/grammar-and-vocab-expansion";
import { mockExamsData } from "./data/exam-data";

const prisma = new PrismaClient();

async function seedModulesForLevel(courseLevelId: string, modules: SeedModuleInput[]) {
  for (const mod of modules) {
    const createdModule = await prisma.module.upsert({
      where: { code: mod.code },
      update: {
        courseLevelId,
        title: mod.title,
        description: mod.description,
        orderIndex: mod.orderIndex,
      },
      create: {
        courseLevelId,
        code: mod.code,
        title: mod.title,
        description: mod.description,
        orderIndex: mod.orderIndex,
      },
    });

    for (const lesson of mod.lessons) {
      const createdLesson = await prisma.lesson.upsert({
        where: { code: lesson.code },
        update: {
          moduleId: createdModule.id,
          title: lesson.title,
          description: lesson.description,
          estimatedMinutes: lesson.estimatedMinutes,
          orderIndex: lesson.orderIndex,
          isUnlockedDefault: lesson.isUnlockedDefault,
        },
        create: {
          moduleId: createdModule.id,
          code: lesson.code,
          title: lesson.title,
          description: lesson.description,
          estimatedMinutes: lesson.estimatedMinutes,
          orderIndex: lesson.orderIndex,
          isUnlockedDefault: lesson.isUnlockedDefault,
        },
      });

      // Xóa dữ liệu con cũ của bài học (giữ nguyên Lesson.id và LessonProgress)
      await prisma.lessonSection.deleteMany({ where: { lessonId: createdLesson.id } });
      await prisma.vocabulary.deleteMany({ where: { lessonId: createdLesson.id } });
      await prisma.exercise.deleteMany({ where: { lessonId: createdLesson.id } });

      for (const sec of lesson.sections) {
        await prisma.lessonSection.create({
          data: {
            lessonId: createdLesson.id,
            title: sec.title,
            sectionType: sec.sectionType,
            contentJson: sec.contentJson,
            orderIndex: sec.orderIndex,
          },
        });
      }

      for (const voc of lesson.vocabularies) {
        const createdVoc = await prisma.vocabulary.create({
          data: {
            lessonId: createdLesson.id,
            simplified: voc.simplified,
            pinyin: voc.pinyin,
            meaningVi: voc.meaningVi,
            partOfSpeech: voc.partOfSpeech,
            hskLevel: voc.hskLevel,
            notes: voc.notes,
          },
        });

        for (const ex of voc.examples) {
          await prisma.vocabularyExample.create({
            data: {
              vocabularyId: createdVoc.id,
              chineseText: ex.chineseText,
              pinyinText: ex.pinyinText,
              meaningVi: ex.meaningVi,
            },
          });
        }
      }

      for (const ex of lesson.exercises) {
        const createdEx = await prisma.exercise.create({
          data: {
            lessonId: createdLesson.id,
            exerciseType: ex.exerciseType,
            prompt: ex.prompt,
            explanationVi: ex.explanationVi,
            orderIndex: ex.orderIndex,
          },
        });

        for (const opt of ex.options) {
          await prisma.exerciseOption.create({
            data: {
              exerciseId: createdEx.id,
              content: opt.content,
              isCorrect: opt.isCorrect,
              orderIndex: opt.orderIndex,
            },
          });
        }
      }
    }
  }
}

async function main() {
  console.log("🌱 Bắt đầu nạp dữ liệu giáo trình HanziPath (Idempotent Seed)...");

  // 1. Tạo Giáo trình chính (Curriculum)
  const curriculum = await prisma.curriculum.upsert({
    where: { code: a0CourseData.curriculum.code },
    update: {
      title: a0CourseData.curriculum.title,
      description: a0CourseData.curriculum.description,
      version: a0CourseData.curriculum.version,
    },
    create: {
      code: a0CourseData.curriculum.code,
      title: a0CourseData.curriculum.title,
      description: a0CourseData.curriculum.description,
      version: a0CourseData.curriculum.version,
    },
  });

  // 2. Nạp Course Level A0
  const levelA0 = await prisma.courseLevel.upsert({
    where: { code: a0CourseData.level.code },
    update: {
      title: a0CourseData.level.title,
      description: a0CourseData.level.description,
      orderIndex: a0CourseData.level.orderIndex,
    },
    create: {
      curriculumId: curriculum.id,
      code: a0CourseData.level.code,
      title: a0CourseData.level.title,
      description: a0CourseData.level.description,
      orderIndex: a0CourseData.level.orderIndex,
    },
  });
  await seedModulesForLevel(levelA0.id, a0CourseData.modules as SeedModuleInput[]);

  // 3. Nạp Course Level HSK 1 + Công xưởng cơ bản
  const levelHSK1 = await prisma.courseLevel.upsert({
    where: { code: hsk1CourseData.level.code },
    update: {
      title: hsk1CourseData.level.title,
      description: hsk1CourseData.level.description,
      orderIndex: hsk1CourseData.level.orderIndex,
    },
    create: {
      curriculumId: curriculum.id,
      code: hsk1CourseData.level.code,
      title: hsk1CourseData.level.title,
      description: hsk1CourseData.level.description,
      orderIndex: hsk1CourseData.level.orderIndex,
    },
  });
  await seedModulesForLevel(levelHSK1.id, [
    ...(hsk1CourseData.modules as SeedModuleInput[]),
    ...FACTORY_HSK1_MODULES,
    ...DAILY_HSK1_EXPANSION,
  ]);

  // 4. Nạp Course Level HSK 2 + Công xưởng Linh kiện Điện tử
  const levelHSK2 = await prisma.courseLevel.upsert({
    where: { code: hsk2And3CourseData.hsk2Level.code },
    update: {
      title: hsk2And3CourseData.hsk2Level.title,
      description: hsk2And3CourseData.hsk2Level.description,
      orderIndex: hsk2And3CourseData.hsk2Level.orderIndex,
    },
    create: {
      curriculumId: curriculum.id,
      code: hsk2And3CourseData.hsk2Level.code,
      title: hsk2And3CourseData.hsk2Level.title,
      description: hsk2And3CourseData.hsk2Level.description,
      orderIndex: hsk2And3CourseData.hsk2Level.orderIndex,
    },
  });
  await seedModulesForLevel(levelHSK2.id, [
    ...(hsk2And3CourseData.hsk2Level.modules as SeedModuleInput[]),
    ...FACTORY_HSK2_MODULES,
    ...DAILY_HSK2_EXPANSION,
  ]);

  // 5. Nạp Course Level HSK 3 + Báo cáo & Xử lý sự cố Công xưởng
  const levelHSK3 = await prisma.courseLevel.upsert({
    where: { code: hsk2And3CourseData.hsk3Level.code },
    update: {
      title: hsk2And3CourseData.hsk3Level.title,
      description: hsk2And3CourseData.hsk3Level.description,
      orderIndex: hsk2And3CourseData.hsk3Level.orderIndex,
    },
    create: {
      curriculumId: curriculum.id,
      code: hsk2And3CourseData.hsk3Level.code,
      title: hsk2And3CourseData.hsk3Level.title,
      description: hsk2And3CourseData.hsk3Level.description,
      orderIndex: hsk2And3CourseData.hsk3Level.orderIndex,
    },
  });
  await seedModulesForLevel(levelHSK3.id, [
    ...FACTORY_HSK3_MODULES,
    ...(hsk2And3CourseData.hsk3Level.modules as SeedModuleInput[]).map((m) => ({
      ...m,
      orderIndex: m.orderIndex + 1,
    })),
    ...DAILY_HSK3_EXPANSION,
  ]);

  // 6. Nạp chữ Hán cốt lõi + chữ Hán Công xưởng Điện tử
  const coreHanziList = [
    { character: "你", pinyin: "nǐ", strokeCount: 7, radical: "亻", meaningVi: "bạn, anh, chị (đối phương)", strokes: "Phẩy, Sổ, Phẩy, Hoành câu, Phẩy, Điểm, Điểm" },
    { character: "好", pinyin: "hǎo", strokeCount: 6, radical: "女", meaningVi: "tốt, đẹp, hay", strokes: "Phẩy chấm, Phẩy, Ngang, Ngang phẩy cong câu, Ngang" },
    { character: "我", pinyin: "wǒ", strokeCount: 7, radical: "戈", meaningVi: "tôi, mình, bản thân", strokes: "Phẩy, Ngang, Thụ câu, Đề, Tà câu, Phẩy, Điểm" },
    { character: "大", pinyin: "dà", strokeCount: 3, radical: "大", meaningVi: "to, lớn", strokes: "Ngang, Phẩy, Mác" },
    { character: "人", pinyin: "rén", strokeCount: 2, radical: "人", meaningVi: "người", strokes: "Phẩy, Mác" },
    { character: "十", pinyin: "shí", strokeCount: 2, radical: "十", meaningVi: "số 10", strokes: "Ngang, Sổ" },
    { character: "一", pinyin: "yī", strokeCount: 1, radical: "一", meaningVi: "số 1", strokes: "Ngang" },
    { character: "不", pinyin: "bù", strokeCount: 4, radical: "一", meaningVi: "không, chẳng", strokes: "Ngang, Phẩy, Sổ, Chấm" },
    ...FACTORY_HANZI_LIST,
    ...EXTRA_HANZI_CHARACTERS,
  ];

  for (const hz of coreHanziList) {
    await prisma.hanziCharacter.upsert({
      where: { character: hz.character },
      update: {
        pinyin: hz.pinyin,
        strokeCount: hz.strokeCount,
        radical: hz.radical,
        meaningVi: hz.meaningVi,
      },
      create: {
        character: hz.character,
        pinyin: hz.pinyin,
        strokeCount: hz.strokeCount,
        radical: hz.radical,
        meaningVi: hz.meaningVi,
        strokeData: {
          create: {
            mediansJson: "[]",
            strokesJson: "[]",
            strokeOrderList: hz.strokes,
          },
        },
      },
    });
  }

  // 6b. Nạp thư viện Ngữ pháp đối chiếu Việt - Trung (GrammarPoints)
  for (const gp of EXPANDED_GRAMMAR_POINTS) {
    await prisma.grammarPoint.upsert({
      where: { code: gp.code },
      update: {
        title: gp.title,
        formula: gp.formula,
        hskLevel: gp.hskLevel,
        explanationVi: gp.explanationVi,
        examplesJson: gp.examplesJson,
        commonMistakes: gp.commonMistakes,
      },
      create: {
        code: gp.code,
        title: gp.title,
        formula: gp.formula,
        hskLevel: gp.hskLevel,
        explanationVi: gp.explanationVi,
        examplesJson: gp.examplesJson,
        commonMistakes: gp.commonMistakes,
      },
    });
  }

  // 6c. Nạp kho từ vựng mở rộng (tránh trùng lặp theo simplified)
  for (const voc of EXTRA_VOCABULARIES) {
    const existing = await prisma.vocabulary.findFirst({
      where: { simplified: voc.simplified },
    });
    if (!existing) {
      const createdVoc = await prisma.vocabulary.create({
        data: {
          simplified: voc.simplified,
          pinyin: voc.pinyin,
          meaningVi: voc.meaningVi,
          partOfSpeech: voc.partOfSpeech,
          hskLevel: voc.hskLevel,
        },
      });
      await prisma.vocabularyExample.create({
        data: {
          vocabularyId: createdVoc.id,
          chineseText: voc.example.chineseText,
          pinyinText: voc.example.pinyinText,
          meaningVi: voc.example.meaningVi,
        },
      });
    }
  }

  // 7. Nạp đề thi mô phỏng HSK & Đề thi Công xưởng Điện tử
  for (const examData of mockExamsData) {
    const exam = await prisma.exam.upsert({
      where: { code: examData.code },
      update: {
        title: examData.title,
        hskLevel: examData.hskLevel,
        curriculumVer: examData.curriculumVer,
        totalTimeMinutes: examData.totalTimeMinutes,
        totalQuestions: examData.totalQuestions,
        passingScore: examData.passingScore,
      },
      create: {
        code: examData.code,
        title: examData.title,
        hskLevel: examData.hskLevel,
        curriculumVer: examData.curriculumVer,
        totalTimeMinutes: examData.totalTimeMinutes,
        totalQuestions: examData.totalQuestions,
        passingScore: examData.passingScore,
      },
    });

    await prisma.examQuestion.deleteMany({ where: { examId: exam.id } });

    for (const q of examData.questions) {
      const question = await prisma.examQuestion.create({
        data: {
          examId: exam.id,
          section: q.section,
          questionNum: q.questionNum,
          promptText: q.promptText,
          points: q.points,
        },
      });

      for (const opt of q.options) {
        await prisma.examOption.create({
          data: {
            examQuestionId: question.id,
            optionLabel: opt.optionLabel,
            content: opt.content,
            isCorrect: opt.isCorrect,
          },
        });
      }
    }
  }

  console.log("🎉 Seed hoàn thành 100% giáo trình A0 → HSK 3 + Công xưởng Linh kiện Điện tử!");
}

main()
  .catch((e) => {
    console.error("Lỗi khi chạy seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
