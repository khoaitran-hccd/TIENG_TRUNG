export const hsk2And3CourseData = {
  hsk2Level: {
    code: "HSK2",
    title: "Cấp độ HSK 2: Mở rộng giao tiếp",
    description: "Nắm vững 300-1272 từ vựng, giao tiếp tự tin về thời tiết, ăn uống, phương tiện giao thông và sinh hoạt thường ngày.",
    orderIndex: 2,
    modules: [
      {
        code: "HSK2_M1",
        title: "Module 1 — Thời tiết & Sinh hoạt",
        description: "Hỏi đáp về thời tiết, nhiệt độ và các hoạt động cuối tuần.",
        orderIndex: 1,
        lessons: [
          {
            code: "L_HSK2_01",
            title: "Bài 1: Hôm nay thời tiết thế nào? (今天天气怎么样)",
            description: "Học từ vựng thời tiết (nóng, lạnh, mưa, tuyết) và cấu trúc miêu tả trạng thái.",
            estimatedMinutes: 25,
            orderIndex: 1,
            isUnlockedDefault: false,
            sections: [
              {
                title: "Từ vựng thời tiết",
                sectionType: "VOCABULARY",
                orderIndex: 1,
                contentJson: JSON.stringify({
                  vocabList: [
                    { hanzi: "天气", pinyin: "tiānqì", meaning: "thời tiết" },
                    { hanzi: "怎么样", pinyin: "zěnmeyàng", meaning: "thế nào, ra sao" },
                    { hanzi: "热", pinyin: "rè", meaning: "nóng" },
                    { hanzi: "冷", pinyin: "lěng", meaning: "lạnh" },
                    { hanzi: "下雨", pinyin: "xiàyǔ", meaning: "mưa, đổ mưa" },
                  ],
                }),
              },
            ],
            vocabularies: [
              {
                simplified: "天气",
                pinyin: "tiānqì",
                meaningVi: "thời tiết",
                partOfSpeech: "noun",
                hskLevel: "HSK2",
                examples: [
                  { chineseText: "今天天气很好。", pinyinText: "Jīntiān tiānqì hěn hǎo.", meaningVi: "Hôm nay thời tiết rất đẹp." },
                ],
              },
              {
                simplified: "怎么样",
                pinyin: "zěnmeyàng",
                meaningVi: "thế nào, ra sao (hỏi tính chất)",
                partOfSpeech: "pron",
                hskLevel: "HSK2",
                examples: [
                  { chineseText: "你最近怎么样？", pinyinText: "Nǐ zuìjìn zěnmeyàng?", meaningVi: "Dạo này bạn thế nào?" },
                ],
              },
            ],
            exercises: [
              {
                exerciseType: "MULTIPLE_CHOICE",
                prompt: "Từ '下雨' (xiàyǔ) trong tiếng Trung có nghĩa là gì?",
                explanationVi: "'下雨' có nghĩa là trời mưa / đổ mưa.",
                orderIndex: 1,
                options: [
                  { content: "Trời mưa", isCorrect: true, orderIndex: 1 },
                  { content: "Trời nắng", isCorrect: false, orderIndex: 2 },
                  { content: "Trời lạnh", isCorrect: false, orderIndex: 3 },
                  { content: "Có tuyết", isCorrect: false, orderIndex: 4 },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  hsk3Level: {
    code: "HSK3",
    title: "Cấp độ HSK 3: Thành thạo trung cấp",
    description: "Làm chủ hơn 2200 từ vựng và cấu trúc ngữ pháp phức tạp (câu chữ 把, câu chữ 被, bổ ngữ kết quả/xu hướng).",
    orderIndex: 3,
    modules: [
      {
        code: "HSK3_M1",
        title: "Module 1 — Tường thuật & Trải nghiệm",
        description: "Miêu tả cảm xúc, kể lại câu chuyện và giải thích nguyên nhân lý do.",
        orderIndex: 1,
        lessons: [
          {
            code: "L_HSK3_01",
            title: "Bài 1: Kể về chuyến du lịch (旅游经历)",
            description: "Cấu trúc bổ ngữ kết quả, câu chữ 比 so sánh và diễn đạt trải nghiệm.",
            estimatedMinutes: 25,
            orderIndex: 1,
            isUnlockedDefault: false,
            sections: [
              {
                title: "Từ vựng trải nghiệm",
                sectionType: "VOCABULARY",
                orderIndex: 1,
                contentJson: JSON.stringify({
                  vocabList: [
                    { hanzi: "旅游", pinyin: "lǚyóu", meaning: "du lịch" },
                    { hanzi: "经验", pinyin: "jīngyàn", meaning: "kinh nghiệm" },
                    { hanzi: "有趣", pinyin: "yǒuqù", meaning: "thú vị, hay ho" },
                  ],
                }),
              },
            ],
            vocabularies: [
              {
                simplified: "旅游",
                pinyin: "lǚyóu",
                meaningVi: "du lịch",
                partOfSpeech: "verb",
                hskLevel: "HSK3",
                examples: [
                  { chineseText: "我们去北京旅游。", pinyinText: "Wǒmen qù Běijīng lǚyóu.", meaningVi: "Chúng tôi đi Bắc Kinh du lịch." },
                ],
              },
            ],
            exercises: [
              {
                exerciseType: "MULTIPLE_CHOICE",
                prompt: "Từ '旅游' (lǚyóu) có nghĩa là gì?",
                explanationVi: "'旅游' nghĩa là đi du lịch.",
                orderIndex: 1,
                options: [
                  { content: "Du lịch", isCorrect: true, orderIndex: 1 },
                  { content: "Học tập", isCorrect: false, orderIndex: 2 },
                  { content: "Làm việc", isCorrect: false, orderIndex: 3 },
                  { content: "Mua sắm", isCorrect: false, orderIndex: 4 },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
};
