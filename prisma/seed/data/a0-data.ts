export const a0CourseData = {
  curriculum: {
    code: "HANZIPATH_STANDARDS",
    title: "Chương trình Học tiếng Trung từ số 0 (A0 đến HSK 3)",
    description: "Lộ trình bài bản thiết kế riêng cho người Việt Nam, từ con số 0 đến làm chủ giao tiếp và thi đỗ HSK 3.",
    version: "HSK3.0",
  },
  level: {
    code: "A0",
    title: "Cấp độ A0: Nền tảng tuyệt đối",
    description: "Nhập môn ngữ âm tiếng Trung, làm chủ 21 thanh mẫu, 36 vận mẫu, 4 thanh điệu, quy tắc biến điệu và 8 nét chữ Hán cơ bản.",
    orderIndex: 0,
  },
  modules: [
    {
      code: "A0_M1",
      title: "Module A0.1 — Làm quen với tiếng Trung",
      description: "Hiểu bản chất tiếng Trung phổ thông, chữ Hán giản thể, Hanyu Pinyin và phương pháp học hiệu quả.",
      orderIndex: 1,
      lessons: [
        {
          code: "L_A0_01",
          title: "Bài 1: Bức tranh toàn cảnh tiếng Trung",
          description: "Khám phá mối liên hệ Hán - Việt, cấu trúc một âm tiết tiếng Trung và lộ trình chinh phục.",
          estimatedMinutes: 15,
          orderIndex: 1,
          isUnlockedDefault: true,
          sections: [
            {
              title: "Tiếng Trung phổ thông và Chữ Hán",
              sectionType: "INTRODUCTION",
              orderIndex: 1,
              contentJson: JSON.stringify({
                slides: [
                  {
                    heading: "Tiếng Trung phổ thông (普通话 - Pǔtōnghuà) là gì?",
                    paragraphs: [
                      "Tiếng Trung phổ thông lấy âm chuẩn là ngữ âm Bắc Kinh, lấy từ vựng phương Bắc làm cơ sở. Đây là ngôn ngữ chính thức được sử dụng tại Trung Quốc, Singapore và các tổ chức quốc tế.",
                      "Là người Việt Nam, bạn sở hữu một lợi thế khổng lồ: khoảng 60% đến 70% từ vựng tiếng Việt là từ gốc Hán-Việt (ví dụ: Quốc gia - 国家, Hạnh phúc - 幸福, Đại học - 大学).",
                    ],
                  },
                  {
                    heading: "Chữ Hán giản thể (简体字)",
                    paragraphs: [
                      "Chữ Hán là chữ viết tượng hình và biểu ý, không phải chữ ghép vần theo bảng chữ cái Latinh.",
                      "Từ năm 1956, chính phủ Trung Quốc ban hành hệ thống 'Chữ Hán giản thể' giúp giảm số nét viết, chuẩn hóa và giúp người học dễ tiếp cận hơn rất nhiều so với chữ phồn thể truyền thống.",
                    ],
                  },
                ],
              }),
            },
            {
              title: "Cấu trúc của một âm tiết tiếng Trung (Pinyin)",
              sectionType: "PRONUNCIATION",
              orderIndex: 2,
              contentJson: JSON.stringify({
                slides: [
                  {
                    heading: "Một âm tiết Pinyin gồm 3 thành phần:",
                    formula: "Âm tiết = Thanh mẫu (Phụ âm đầu) + Vận mẫu (Vần) + Thanh điệu (Dấu)",
                    example: {
                      hanzi: "妈",
                      pinyin: "mā",
                      initial: "m (Thanh mẫu)",
                      final: "a (Vận mẫu)",
                      tone: "Thanh 1 (ngang cao)",
                      meaning: "Mẹ",
                    },
                    notes: [
                      "Thanh mẫu (Initials): Có 21 thanh mẫu cơ bản.",
                      "Vận mẫu (Finals): Có 36 vận mẫu đơn và kép.",
                      "Thanh điệu (Tones): Có 4 thanh điệu chính và 1 khinh thanh (thanh nhẹ).",
                    ],
                  },
                ],
              }),
            },
            {
              title: "Tổng kết bài học & Ghi nhớ",
              sectionType: "SUMMARY",
              orderIndex: 3,
              contentJson: JSON.stringify({
                takeaways: [
                  "Không học vẽ chữ Hán vô thức — luôn học chữ Hán gắn liền với Pinyin, ý nghĩa và bộ thủ.",
                  "Tận dụng vốn từ Hán-Việt để đoán nghĩa nhanh gấp 3 lần người phương Tây.",
                  "Phát âm chuẩn ngay từ ngày đầu tiên để không bị 'ngọng thanh điệu'.",
                ],
              }),
            },
          ],
          vocabularies: [
            {
              simplified: "你好",
              pinyin: "nǐ hǎo",
              meaningVi: "chào bạn, xin chào",
              partOfSpeech: "phrase",
              hskLevel: "A0",
              examples: [
                {
                  chineseText: "你好！我是李明。",
                  pinyinText: "Nǐ hǎo! Wǒ shì Lǐ Míng.",
                  meaningVi: "Chào bạn! Tôi là Lý Minh.",
                },
              ],
            },
            {
              simplified: "中文",
              pinyin: "zhōngwén",
              meaningVi: "tiếng Trung",
              partOfSpeech: "noun",
              hskLevel: "A0",
              examples: [
                {
                  chineseText: "我学中文。",
                  pinyinText: "Wǒ xué zhōngwén.",
                  meaningVi: "Tôi học tiếng Trung.",
                },
              ],
            },
          ],
          exercises: [
            {
              exerciseType: "MULTIPLE_CHOICE",
              prompt: "Một âm tiết Pinyin trong tiếng Trung hoàn chỉnh được cấu tạo từ những thành phần nào?",
              explanationVi: "Âm tiết tiếng Trung gồm 3 phần: Thanh mẫu (phụ âm đầu) + Vận mẫu (vần) + Thanh điệu (dấu).",
              orderIndex: 1,
              options: [
                { content: "Thanh mẫu + Vận mẫu + Thanh điệu", isCorrect: true, orderIndex: 1 },
                { content: "Chỉ gồm Chữ Hán và Dấu thanh", isCorrect: false, orderIndex: 2 },
                { content: "Chữ cái Latinh và Bộ thủ", isCorrect: false, orderIndex: 3 },
                { content: "Thanh mẫu và Nghĩa Hán Việt", isCorrect: false, orderIndex: 4 },
              ],
            },
            {
              exerciseType: "MULTIPLE_CHOICE",
              prompt: "Từ '你好' (nǐ hǎo) có nghĩa tiếng Việt là gì?",
              explanationVi: "'你好' là lời chào phổ biến nhất trong tiếng Trung, có nghĩa là 'Chào bạn / Xin chào'.",
              orderIndex: 2,
              options: [
                { content: "Tạm biệt", isCorrect: false, orderIndex: 1 },
                { content: "Xin chào / Chào bạn", isCorrect: true, orderIndex: 2 },
                { content: "Cảm ơn", isCorrect: false, orderIndex: 3 },
                { content: "Xin lỗi", isCorrect: false, orderIndex: 4 },
              ],
            },
          ],
        },
      ],
    },
    {
      code: "A0_M2",
      title: "Module A0.2 — Thanh mẫu thực chiến",
      description: "Làm chủ 21 phụ âm đầu tiếng Trung, phân biệt triệt để âm bật hơi và vị trí đặt lưỡi chuẩn xác.",
      orderIndex: 2,
      lessons: [
        {
          code: "L_A0_02",
          title: "Bài 2: Nhóm âm hai môi và đầu lưỡi (b, p, m, f, d, t, n, l)",
          description: "Khẩu hình chuẩn và bài tập phân biệt cặp âm bật hơi kinh điển: b vs p, d vs t.",
          estimatedMinutes: 20,
          orderIndex: 1,
          isUnlockedDefault: false,
          sections: [
            {
              title: "Nhóm âm hai môi: b, p, m, f",
              sectionType: "PRONUNCIATION",
              orderIndex: 1,
              contentJson: JSON.stringify({
                soundGroups: [
                  {
                    symbol: "b",
                    ipa: "[p]",
                    desc: "Âm hai môi, KHÔNG bật hơi. Đọc giống âm 'p' nhẹ trong tiếng Việt (như từ 'ba lô' phát âm dứt khoát). Tuyệt đối không đọc thành 'b' tiếng Việt.",
                    exampleWord: "爸爸 (bàba - bố)",
                  },
                  {
                    symbol: "p",
                    ipa: "[pʰ]",
                    desc: "Âm hai môi, BẬT HƠI MẠNH. Đặt một tờ giấy trước miệng, khi phát âm luồng hơi phải làm tờ giấy lay động mạnh.",
                    exampleWord: "朋友 (péngyou - bạn bè)",
                  },
                  {
                    symbol: "m",
                    ipa: "[m]",
                    desc: "Âm mũi hai môi. Đọc giống âm 'm' trong tiếng Việt.",
                    exampleWord: "妈妈 (māma - mẹ)",
                  },
                  {
                    symbol: "f",
                    ipa: "[f]",
                    desc: "Răng trên chạm nhẹ môi dưới. Đọc giống âm 'ph' trong tiếng Việt.",
                    exampleWord: "风 (fēng - gió)",
                  },
                ],
              }),
            },
            {
              title: "Nhóm âm đầu lưỡi: d, t, n, l",
              sectionType: "PRONUNCIATION",
              orderIndex: 2,
              contentJson: JSON.stringify({
                soundGroups: [
                  {
                    symbol: "d",
                    ipa: "[t]",
                    desc: "Đầu lưỡi chạm chân răng trên, KHÔNG bật hơi. Đọc giống âm 't' trong tiếng Việt. Người Việt hay nhầm đọc thành 'đ'.",
                    exampleWord: "大 (dà - to, lớn)",
                  },
                  {
                    symbol: "t",
                    ipa: "[tʰ]",
                    desc: "Khẩu hình giống 'd' nhưng BẬT HƠI DỨT KHOÁT. Gần giống âm 'th' trong tiếng Việt nhưng bật mạnh hơn.",
                    exampleWord: "他 (tā - anh ấy)",
                  },
                  {
                    symbol: "n",
                    ipa: "[n]",
                    desc: "Đọc giống âm 'n' trong tiếng Việt.",
                    exampleWord: "你 (nǐ - bạn)",
                  },
                  {
                    symbol: "l",
                    ipa: "[l]",
                    desc: "Đọc giống âm 'l' trong tiếng Việt.",
                    exampleWord: "老师 (lǎoshī - giáo viên)",
                  },
                ],
              }),
            },
          ],
          vocabularies: [
            {
              simplified: "爸爸",
              pinyin: "bàba",
              meaningVi: "bố, cha",
              partOfSpeech: "noun",
              hskLevel: "A0",
              examples: [
                {
                  chineseText: "这是我爸爸。",
                  pinyinText: "Zhè shì wǒ bàba.",
                  meaningVi: "Đây là bố của tôi.",
                },
              ],
            },
            {
              simplified: "妈妈",
              pinyin: "māma",
              meaningVi: "mẹ",
              partOfSpeech: "noun",
              hskLevel: "A0",
              examples: [
                {
                  chineseText: "妈妈爱我。",
                  pinyinText: "Māma ài wǒ.",
                  meaningVi: "Mẹ yêu tôi.",
                },
              ],
            },
          ],
          exercises: [
            {
              exerciseType: "MULTIPLE_CHOICE",
              prompt: "Thanh mẫu 'b' trong tiếng Trung phát âm thế nào?",
              explanationVi: "Thanh mẫu 'b' là âm không bật hơi, đọc giống âm 'p' nhẹ tiếng Việt, tuyệt đối không đọc thành âm 'b'.",
              orderIndex: 1,
              options: [
                { content: "Không bật hơi, đọc giống âm 'p' nhẹ", isCorrect: true, orderIndex: 1 },
                { content: "Bật hơi mạnh như âm 'ph'", isCorrect: false, orderIndex: 2 },
                { content: "Đọc giống chữ 'b' tiếng Việt", isCorrect: false, orderIndex: 3 },
                { content: "Đọc giống chữ 'm'", isCorrect: false, orderIndex: 4 },
              ],
            },
            {
              exerciseType: "MULTIPLE_CHOICE",
              prompt: "Cặp thanh mẫu nào sau đây có sự phân biệt giữa 'Không bật hơi' và 'Bật hơi mạnh'?",
              explanationVi: "Trong tiếng Trung, 'd' không bật hơi (đọc như 't'), còn 't' bật hơi mạnh.",
              orderIndex: 2,
              options: [
                { content: "d và t", isCorrect: true, orderIndex: 1 },
                { content: "m và n", isCorrect: false, orderIndex: 2 },
                { content: "f và l", isCorrect: false, orderIndex: 3 },
                { content: "n và l", isCorrect: false, orderIndex: 4 },
              ],
            },
          ],
        },
      ],
    },
    {
      code: "A0_M4",
      title: "Module A0.4 — Thanh điệu & Biến điệu",
      description: "Thấu hiểu thang cao độ 5 bậc của 4 thanh điệu tiếng Trung và các quy tắc biến điệu bắt buộc.",
      orderIndex: 4,
      lessons: [
        {
          code: "L_A0_04",
          title: "Bài 4: Bốn thanh điệu và Quy tắc biến điệu",
          description: "Phân biệt Thanh 1, Thanh 2, Thanh 3, Thanh 4 và biến điệu hai thanh 3 thành thanh 2 + 3.",
          estimatedMinutes: 20,
          orderIndex: 1,
          isUnlockedDefault: false,
          sections: [
            {
              title: "Thang cao độ 4 thanh chính",
              sectionType: "PRONUNCIATION",
              orderIndex: 1,
              contentJson: JSON.stringify({
                tones: [
                  { tone: 1, symbol: "ā", pitch: "55", name: "Thanh 1 (Âm bình)", desc: "Cao bằng, ngân dài, giữ đều giọng ở mức cao nhất 5-5." },
                  { tone: 2, symbol: "á", pitch: "35", name: "Thanh 2 (Dương bình)", desc: "Vút từ mức trung 3 lên mức cao 5, nhẹ hơn dấu sắc tiếng Việt." },
                  { tone: 3, symbol: "ǎ", pitch: "214", name: "Thanh 3 (Thượng thanh)", desc: "Trầm xuống mức 1 rồi hơi lượn nhẹ lên mức 4." },
                  { tone: 4, symbol: "à", pitch: "51", name: "Thanh 4 (Khứ thanh)", desc: "Rơi cực nhanh và dứt khoát từ mức 5 xuống mức 1. Đây là thanh dứt khoát nhất!" },
                ],
              }),
            },
            {
              title: "Quy tắc biến điệu hai thanh 3",
              sectionType: "GRAMMAR",
              orderIndex: 2,
              contentJson: JSON.stringify({
                rule: "Khi hai thanh 3 đi liền nhau (3 + 3), thanh 3 thứ nhất ĐỔI THÀNH THANH 2.",
                example: "nǐ (thanh 3) + hǎo (thanh 3) -> Đọc là 'ní hǎo'. Khi viết Pinyin vẫn giữ nguyên dấu gốc 'nǐ hǎo'.",
                additionalRules: [
                  "Biến điệu của 不 (bù): Đọc thành 'bú' khi đứng trước một từ mang thanh 4 (Ví dụ: bú shì 不是).",
                  "Biến điệu của 一 (yī): Đọc thành 'yí' trước từ mang thanh 4 (yíyàng 一样); đọc thành 'yì' trước từ mang thanh 1, 2, 3 (yìtiān 一天).",
                ],
              }),
            },
          ],
          vocabularies: [
            {
              simplified: "不",
              pinyin: "bù",
              meaningVi: "không, chẳng (phủ định)",
              partOfSpeech: "adv",
              hskLevel: "A0",
              examples: [
                {
                  chineseText: "我不是老师。",
                  pinyinText: "Wǒ bú shì lǎoshī.",
                  meaningVi: "Tôi không phải là giáo viên.",
                },
              ],
            },
            {
              simplified: "一",
              pinyin: "yī",
              meaningVi: "số một (1)",
              partOfSpeech: "num",
              hskLevel: "A0",
              examples: [
                {
                  chineseText: "一个人。",
                  pinyinText: "Yí gè rén.",
                  meaningVi: "Một người.",
                },
              ],
            },
          ],
          exercises: [
            {
              exerciseType: "MULTIPLE_CHOICE",
              prompt: "Khi hai thanh 3 đứng liền nhau (như 'nǐ hǎo'), thanh 3 đầu tiên sẽ đọc thành thanh mấy?",
              explanationVi: "Quy tắc biến điệu hai thanh 3: 3 + 3 đọc thành 2 + 3 (nǐ hǎo đọc là ní hǎo).",
              orderIndex: 1,
              options: [
                { content: "Thanh 2", isCorrect: true, orderIndex: 1 },
                { content: "Thanh 1", isCorrect: false, orderIndex: 2 },
                { content: "Thanh 4", isCorrect: false, orderIndex: 3 },
                { content: "Thanh nhẹ", isCorrect: false, orderIndex: 4 },
              ],
            },
            {
              exerciseType: "MULTIPLE_CHOICE",
              prompt: "Từ '不' (bù) khi đứng trước từ mang thanh 4 (như trong '不是' bú shì) sẽ đổi thành thanh mấy?",
              explanationVi: "Từ '不' đứng trước từ mang thanh 4 thì chuyển đọc thành thanh 2 'bú'.",
              orderIndex: 2,
              options: [
                { content: "Thanh 2 (bú)", isCorrect: true, orderIndex: 1 },
                { content: "Thanh 1 (bū)", isCorrect: false, orderIndex: 2 },
                { content: "Thanh 3 (bǔ)", isCorrect: false, orderIndex: 3 },
                { content: "Giữ nguyên thanh 4", isCorrect: false, orderIndex: 4 },
              ],
            },
          ],
        },
      ],
    },
    {
      code: "A0_M6",
      title: "Module A0.6 — Nhập môn chữ Hán & Bút thuận",
      description: "Học 8 nét chữ Hán cơ bản, 7 quy tắc thứ tự nét (bút thuận) và các bộ thủ thường gặp.",
      orderIndex: 6,
      lessons: [
        {
          code: "L_A0_06",
          title: "Bài 6: Tám nét cơ bản và 7 quy tắc viết chữ Hán",
          description: "Nắm vững quy tắc bút thuận để viết chữ Hán cân đối, chuẩn xác, ghi nhớ bộ thủ dễ dàng.",
          estimatedMinutes: 20,
          orderIndex: 1,
          isUnlockedDefault: false,
          sections: [
            {
              title: "Tám nét cơ bản trong chữ Hán (永字八法)",
              sectionType: "INTRODUCTION",
              orderIndex: 1,
              contentJson: JSON.stringify({
                strokes: [
                  { name: "Nét Chấm (点 - diǎn)", desc: "Một dấu chấm nghiêng từ trên xuống dưới." },
                  { name: "Nét Ngang (横 - héng)", desc: "Vạch thẳng nằm ngang từ trái qua phải." },
                  { name: "Nét Sổ (竖 - shù)", desc: "Vạch thẳng đứng từ trên xuống dưới." },
                  { name: "Nét Hất (提 - tí)", desc: "Nét xiên từ dưới hất chéo lên phải." },
                  { name: "Nét Phẩy (撇 - piě)", desc: "Nét cong từ trên vuốt nghiêng sang trái." },
                  { name: "Nét Mác (捺 - nà)", desc: "Nét nghiêng từ trên vuốt tòe sang phải." },
                  { name: "Nét Gập (折 - zhé)", desc: "Nét có đoạn gập vuông hoặc gập góc." },
                  { name: "Nét Móc (钩 - gōu)", desc: "Đầu nét có nét móc nhọn lên." },
                ],
              }),
            },
            {
              title: "Bảy quy tắc bút thuận viết chữ Hán",
              sectionType: "GRAMMAR",
              orderIndex: 2,
              contentJson: JSON.stringify({
                rules: [
                  "1. Ngang trước sổ sau (ví dụ chữ 十: viết nét ngang 一 trước, nét sổ 丨 sau).",
                  "2. Phẩy trước mác sau (ví dụ chữ 人: nét phẩy 丿 trước, nét mác ㇏ sau).",
                  "3. Trên trước dưới sau (ví dụ chữ 三: viết nét trên cùng xuống).",
                  "4. Trái trước phải sau (ví dụ chữ 你: bộ nhân đứng 亻 trước, phần bên phải 尔 sau).",
                  "5. Ngoài trước trong sau (ví dụ chữ 同: viết khung ngoài trước, nội dung bên trong sau).",
                  "6. Vào trước đóng sau (ví dụ chữ 国: vào nhà xong mới đóng cửa lại).",
                  "7. Giữa trước hai bên sau (ví dụ chữ 小: nét sổ móc ở giữa trước, hai nét chấm hai bên sau).",
                ],
              }),
            },
          ],
          vocabularies: [
            {
              simplified: "人",
              pinyin: "rén",
              meaningVi: "người",
              partOfSpeech: "noun",
              hskLevel: "A0",
              examples: [
                {
                  chineseText: "中国人。",
                  pinyinText: "Zhōngguó rén.",
                  meaningVi: "Người Trung Quốc.",
                },
              ],
            },
            {
              simplified: "大",
              pinyin: "dà",
              meaningVi: "to, lớn",
              partOfSpeech: "adj",
              hskLevel: "A0",
              examples: [
                {
                  chineseText: "大学。",
                  pinyinText: "Dàxué.",
                  meaningVi: "Đại học.",
                },
              ],
            },
          ],
          exercises: [
            {
              exerciseType: "MULTIPLE_CHOICE",
              prompt: "Trong chữ '十' (thập - số 10), nét nào được viết trước?",
              explanationVi: "Theo quy tắc bút thuận số 1: 'Ngang trước sổ sau', nét ngang viết trước, nét sổ đứng viết sau.",
              orderIndex: 1,
              options: [
                { content: "Nét ngang viết trước, nét sổ viết sau", isCorrect: true, orderIndex: 1 },
                { content: "Nét sổ viết trước, nét ngang viết sau", isCorrect: false, orderIndex: 2 },
                { content: "Viết cùng lúc", isCorrect: false, orderIndex: 3 },
                { content: "Nét nào trước cũng được", isCorrect: false, orderIndex: 4 },
              ],
            },
          ],
        },
      ],
    },
  ],
};
