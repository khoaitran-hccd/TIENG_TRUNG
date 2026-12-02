export const hsk1CourseData = {
  level: {
    code: "HSK1",
    title: "Cấp độ HSK 1: Giao tiếp khởi đầu",
    description: "Làm chủ 150-500 từ vựng cốt lõi HSK 3.0/2.0, các cấu trúc ngữ pháp cơ bản để giao tiếp sinh hoạt hàng ngày.",
    orderIndex: 1,
  },
  modules: [
    {
      code: "HSK1_M1",
      title: "Module 1 — Chào hỏi và Xã giao lịch sự",
      description: "Học cách chào hỏi tôn trọng, cảm ơn, xin lỗi và đáp lại trong tiếng Trung.",
      orderIndex: 1,
      lessons: [
        {
          code: "L_HSK1_01",
          title: "Bài 1: Lời chào thân thiện (你好 & 您好)",
          description: "Phân biệt cách xưng hô thân mật '你' và tôn trọng '您', nói lời cảm ơn và tạm biệt.",
          estimatedMinutes: 20,
          orderIndex: 1,
          isUnlockedDefault: false,
          sections: [
            {
              title: "Từ vựng trọng tâm",
              sectionType: "VOCABULARY",
              orderIndex: 1,
              contentJson: JSON.stringify({
                intro: "Các từ vựng cốt lõi dùng mỗi ngày:",
                vocabList: [
                  { hanzi: "你好", pinyin: "nǐ hǎo", meaning: "xin chào" },
                  { hanzi: "您好", pinyin: "nín hǎo", meaning: "chào ngài / chào thầy / chào bác (kính cẩn)" },
                  { hanzi: "再见", pinyin: "zàijiàn", meaning: "tạm biệt, hẹn gặp lại" },
                  { hanzi: "谢谢", pinyin: "xièxie", meaning: "cảm ơn" },
                  { hanzi: "不客气", pinyin: "bú kèqi", meaning: "đừng khách sáo, không có chi" },
                ],
              }),
            },
            {
              title: "Hội thoại mẫu",
              sectionType: "DIALOGUE",
              orderIndex: 2,
              contentJson: JSON.stringify({
                lines: [
                  { speaker: "A (Tiểu Minh)", hanzi: "老师，您好！", pinyin: "Lǎoshī, nín hǎo!", meaning: "Em chào thầy ạ!" },
                  { speaker: "B (Thầy Vương)", hanzi: "你好！请坐。", pinyin: "Nǐ hǎo! Qǐng zuò.", meaning: "Chào em! Mời ngồi." },
                  { speaker: "A (Tiểu Minh)", hanzi: "谢谢老师！", pinyin: "Xièxie lǎoshī!", meaning: "Cảm ơn thầy ạ!" },
                  { speaker: "B (Thầy Vương)", hanzi: "不客气。", pinyin: "Bú kèqi.", meaning: "Không có gì." },
                ],
              }),
            },
            {
              title: "Ngữ pháp: Đại từ xưng hô tôn kính '您'",
              sectionType: "GRAMMAR",
              orderIndex: 3,
              contentJson: JSON.stringify({
                point: "Chữ '您' (nín) gồm chữ '你' (bạn) ở trên và chữ '心' (tâm) ở dưới: đặt người đối diện trong tim.",
                usage: "Dùng để chào hỏi người lớn tuổi, thầy cô giáo, cấp trên hoặc khách hàng.",
              }),
            },
          ],
          vocabularies: [
            {
              simplified: "您好",
              pinyin: "nín hǎo",
              meaningVi: "chào ngài / bác / thầy (tôn kính)",
              partOfSpeech: "phrase",
              hskLevel: "HSK1",
              examples: [
                { chineseText: "王老师，您好！", pinyinText: "Wáng lǎoshī, nín hǎo!", meaningVi: "Chào thầy Vương ạ!" },
              ],
            },
            {
              simplified: "再见",
              pinyin: "zàijiàn",
              meaningVi: "tạm biệt, hẹn gặp lại",
              partOfSpeech: "verb",
              hskLevel: "HSK1",
              examples: [
                { chineseText: "明天见，再见！", pinyinText: "Míngtiān jiàn, zàijiàn!", meaningVi: "Ngày mai gặp lại, tạm biệt!" },
              ],
            },
            {
              simplified: "谢谢",
              pinyin: "xièxie",
              meaningVi: "cảm ơn",
              partOfSpeech: "verb",
              hskLevel: "HSK1",
              examples: [
                { chineseText: "谢谢你的帮助。", pinyinText: "Xièxie nǐ de bāngzhù.", meaningVi: "Cảm ơn sự giúp đỡ của bạn." },
              ],
            },
            {
              simplified: "不客气",
              pinyin: "bú kèqi",
              meaningVi: "không có gì, đừng khách sáo",
              partOfSpeech: "phrase",
              hskLevel: "HSK1",
              examples: [
                { chineseText: "不用谢，不客气。", pinyinText: "Bú yòng xiè, bú kèqi.", meaningVi: "Không cần cảm ơn, đừng khách sáo." },
              ],
            },
          ],
          exercises: [
            {
              exerciseType: "MULTIPLE_CHOICE",
              prompt: "Khi người khác nói '谢谢' (xièxie) với bạn, câu đáp lịch sự nhất là gì?",
              explanationVi: "Khi được cảm ơn '谢谢', ta đáp lại bằng '不客气' (bú kèqi - Đừng khách sáo / Không có chi).",
              orderIndex: 1,
              options: [
                { content: "不客气 (bú kèqi)", isCorrect: true, orderIndex: 1 },
                { content: "再见 (zàijiàn)", isCorrect: false, orderIndex: 2 },
                { content: "你好 (nǐ hǎo)", isCorrect: false, orderIndex: 3 },
                { content: "没关系 (méi guānxi)", isCorrect: false, orderIndex: 4 },
              ],
            },
            {
              exerciseType: "MULTIPLE_CHOICE",
              prompt: "Điểm khác biệt giữa '你' (nǐ) và '您' (nín) là gì?",
              explanationVi: "'您' mang sắc thái kính trọng, lịch sự, dùng cho thầy cô, người lớn tuổi hoặc đối tác.",
              orderIndex: 2,
              options: [
                { content: "'您' thể hiện sự tôn trọng, lễ phép hơn '你'", isCorrect: true, orderIndex: 1 },
                { content: "'您' dùng cho số nhiều, '你' dùng cho số ít", isCorrect: false, orderIndex: 2 },
                { content: "'你' chỉ dùng cho phụ nữ", isCorrect: false, orderIndex: 3 },
                { content: "Hai từ hoàn toàn giống nhau, không có khác biệt", isCorrect: false, orderIndex: 4 },
              ],
            },
          ],
        },
        {
          code: "L_HSK1_02",
          title: "Bài 2: Tự giới thiệu bản thân (Tôi là ai?)",
          description: "Sử dụng câu chữ '是' (shì) để giới thiệu tên tuổi, nghề nghiệp và quốc tịch.",
          estimatedMinutes: 20,
          orderIndex: 2,
          isUnlockedDefault: false,
          sections: [
            {
              title: "Từ vựng giới thiệu bản thân",
              sectionType: "VOCABULARY",
              orderIndex: 1,
              contentJson: JSON.stringify({
                vocabList: [
                  { hanzi: "我", pinyin: "wǒ", meaning: "tôi, mình" },
                  { hanzi: "是", pinyin: "shì", meaning: "là (động từ phán đoán)" },
                  { hanzi: "老师", pinyin: "lǎoshī", meaning: "giáo viên, thầy cô giáo" },
                  { hanzi: "学生", pinyin: "xuésheng", meaning: "học sinh, sinh viên" },
                  { hanzi: "中国人", pinyin: "zhōngguórén", meaning: "người Trung Quốc" },
                  { hanzi: "越南人", pinyin: "yuènánrén", meaning: "người Việt Nam" },
                ],
              }),
            },
            {
              title: "Ngữ pháp: Câu chữ 是 (Phán đoán A là B)",
              sectionType: "GRAMMAR",
              orderIndex: 2,
              contentJson: JSON.stringify({
                formula: "Chủ ngữ + 是 + Tân ngữ",
                negation: "Chủ ngữ + 不是 + Tân ngữ",
                examples: [
                  "我是越南人。(Wǒ shì yuènánrén. - Tôi là người Việt Nam.)",
                  "他不是老师，他是学生。(Tā bú shì lǎoshī, tā shì xuésheng. - Anh ấy không phải giáo viên, anh ấy là sinh viên.)",
                ],
              }),
            },
          ],
          vocabularies: [
            {
              simplified: "我",
              pinyin: "wǒ",
              meaningVi: "tôi, mình",
              partOfSpeech: "pron",
              hskLevel: "HSK1",
              examples: [
                { chineseText: "我是学生。", pinyinText: "Wǒ shì xuésheng.", meaningVi: "Tôi là học sinh." },
              ],
            },
            {
              simplified: "是",
              pinyin: "shì",
              meaningVi: "là (động từ)",
              partOfSpeech: "verb",
              hskLevel: "HSK1",
              examples: [
                { chineseText: "这是书。", pinyinText: "Zhè shì shū.", meaningVi: "Đây là sách." },
              ],
            },
            {
              simplified: "老师",
              pinyin: "lǎoshī",
              meaningVi: "thầy giáo, cô giáo",
              partOfSpeech: "noun",
              hskLevel: "HSK1",
              examples: [
                { chineseText: "王老师很好。", pinyinText: "Wáng lǎoshī hěn hǎo.", meaningVi: "Thầy Vương rất tốt." },
              ],
            },
            {
              simplified: "学生",
              pinyin: "xuésheng",
              meaningVi: "học sinh, sinh viên",
              partOfSpeech: "noun",
              hskLevel: "HSK1",
              examples: [
                { chineseText: "他们是学生。", pinyinText: "Tāmen shì xuésheng.", meaningVi: "Họ là sinh viên." },
              ],
            },
          ],
          exercises: [
            {
              exerciseType: "MULTIPLE_CHOICE",
              prompt: "Câu 'Tôi là người Việt Nam' viết bằng tiếng Trung như thế nào?",
              explanationVi: "'我是越南人' (Wǒ shì yuènánrén). Cấu trúc câu chữ 是: Chủ ngữ (我) + 是 + Tân ngữ (越南人).",
              orderIndex: 1,
              options: [
                { content: "我是越南人 (Wǒ shì yuènánrén)", isCorrect: true, orderIndex: 1 },
                { content: "我不是越南人 (Wǒ bú shì yuènánrén)", isCorrect: false, orderIndex: 2 },
                { content: "他叫越南人 (Tā jiào yuènánrén)", isCorrect: false, orderIndex: 3 },
                { content: "老师是越南人 (Lǎoshī shì yuènánrén)", isCorrect: false, orderIndex: 4 },
              ],
            },
          ],
        },
      ],
    },
  ],
};
