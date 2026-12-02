import type { SeedModuleInput } from "./factory-electronics-data";

/**
 * Giáo trình mở rộng chi tiết theo từng ngày (Không dồn cục)
 * Bổ sung đầy đủ Giao tiếp đời sống HSK 1-3 + Chuyên sâu Công xưởng Điện tử
 */

export const DAILY_HSK1_EXPANSION: SeedModuleInput[] = [
  {
    code: "DAILY_HSK1_M3",
    title: "Module Đời sống 1 — Số đếm, Giờ giấc & Ăn uống hằng ngày (Ngày 14–17)",
    description: "Tách nhỏ từng chủ đề sinh hoạt thực tế: mua đồ, hỏi giờ, đặt cơm căng tin.",
    orderIndex: 5,
    lessons: [
      {
        code: "L_DAY_14",
        title: "Ngày 14: Số đếm, Tiền tệ & Mua đồ (多少钱、买、块)",
        description: "Hỏi giá tiền, đếm số lượng hàng và mua đồ tại căng tin hoặc siêu thị.",
        estimatedMinutes: 15,
        orderIndex: 1,
        isUnlockedDefault: false,
        sections: [
          {
            title: "Từ vựng Tiền tệ & Mua bán",
            sectionType: "VOCABULARY",
            orderIndex: 1,
            contentJson: JSON.stringify({
              vocabList: [
                { hanzi: "买", pinyin: "mǎi", meaning: "mua", note: "Thanh 3 (mǎi) ≠ 卖 (mài - bán, thanh 4)" },
                { hanzi: "多少钱", pinyin: "duōshao qián", meaning: "bao nhiêu tiền?", note: "Câu hỏi giá thông dụng nhất" },
                { hanzi: "块", pinyin: "kuài", meaning: "tệ / đồng (văn nói) / miếng, tấm", note: "十块钱 (10 tệ), 一块板子 (1 tấm mạch)" },
                { hanzi: "一共", pinyin: "yígòng", meaning: "tổng cộng", note: "一共五十块 (Tổng cộng 50 tệ)" },
                { hanzi: "便宜", pinyin: "piányi", meaning: "rẻ", note: "Chú ý đọc là piányi, không đọc biànyí" },
                { hanzi: "贵", pinyin: "guì", meaning: "đắt", note: "太贵了 (Đắt quá!)" },
              ],
            }),
          },
          {
            title: "Hội thoại: Mua đồ sau giờ tan ca",
            sectionType: "DIALOGUE",
            orderIndex: 2,
            contentJson: JSON.stringify({
              lines: [
                { speaker: "Bạn", hanzi: "老板，这瓶水多少钱？", pinyin: "Lǎobǎn, zhè píng shuǐ duōshao qián?", meaning: "Chủ quán ơi, chai nước này bao nhiêu tiền ạ?" },
                { speaker: "Chủ quán", hanzi: "三块钱。你还要买什么？", pinyin: "Sān kuài qián. Nǐ hái yào mǎi shénme?", meaning: "3 tệ. Bạn còn muốn mua gì nữa không?" },
                { speaker: "Bạn", hanzi: "再买两个面包，一共多少钱？", pinyin: "Zài mǎi liǎng gè miànbāo, yígòng duōshao qián?", meaning: "Mua thêm 2 cái bánh mì nữa, tổng cộng bao nhiêu tiền ạ?" },
                { speaker: "Chủ quán", hanzi: "一共十一块钱。", pinyin: "Yígòng shíyī kuài qián.", meaning: "Tổng cộng 11 tệ." },
              ],
            }),
          },
        ],
        vocabularies: [
          {
            simplified: "买", pinyin: "mǎi", meaningVi: "mua", partOfSpeech: "verb", hskLevel: "HSK1",
            examples: [{ chineseText: "我想买一瓶水。", pinyinText: "Wǒ xiǎng mǎi yì píng shuǐ.", meaningVi: "Tôi muốn mua một chai nước." }],
          },
          {
            simplified: "多少钱", pinyin: "duōshao qián", meaningVi: "bao nhiêu tiền", partOfSpeech: "pron", hskLevel: "HSK1",
            examples: [{ chineseText: "这个多少钱？", pinyinText: "Zhège duōshao qián?", meaningVi: "Cái này bao nhiêu tiền?" }],
          },
          {
            simplified: "一共", pinyin: "yígòng", meaningVi: "tổng cộng", partOfSpeech: "adv", hskLevel: "HSK1",
            examples: [{ chineseText: "一共二十块。", pinyinText: "Yígòng èrshí kuài.", meaningVi: "Tổng cộng 20 tệ." }],
          },
          {
            simplified: "便宜", pinyin: "piányi", meaningVi: "rẻ", partOfSpeech: "adj", hskLevel: "HSK1",
            examples: [{ chineseText: "这个很便宜。", pinyinText: "Zhège hěn piányi.", meaningVi: "Cái này rất rẻ." }],
          },
          {
            simplified: "贵", pinyin: "guì", meaningVi: "đắt", partOfSpeech: "adj", hskLevel: "HSK1",
            examples: [{ chineseText: "太贵了，便宜一点吧。", pinyinText: "Tài guì le, piányi yìdiǎn ba.", meaningVi: "Đắt quá, bớt chút đi." }],
          },
        ],
        exercises: [
          {
            exerciseType: "LISTENING_CHOICE",
            prompt: "Nghe câu sau và chọn nghĩa đúng: 「一共十一块钱。」",
            explanationVi: "一共 (tổng cộng) + 十一块钱 (11 tệ).",
            orderIndex: 1,
            options: [
              { content: "Tổng cộng 11 tệ.", isCorrect: true, orderIndex: 1 },
              { content: "Tổng cộng 10 tệ.", isCorrect: false, orderIndex: 2 },
              { content: "Cái này đắt quá.", isCorrect: false, orderIndex: 3 },
              { content: "Tôi muốn mua nước.", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "CLOZE",
            prompt: "Điền từ: 老板，这瓶水 _____？(Chủ quán ơi, chai nước này bao nhiêu tiền?)",
            explanationVi: "多少钱 (duōshao qián) dùng để hỏi giá.",
            orderIndex: 2,
            options: [
              { content: "多少钱", isCorrect: true, orderIndex: 1 },
              { content: "怎么样", isCorrect: false, orderIndex: 2 },
              { content: "在哪里", isCorrect: false, orderIndex: 3 },
              { content: "几个人", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "MULTIPLE_CHOICE",
            prompt: "Chữ '便宜' đọc Pinyin thế nào cho chuẩn?",
            explanationVi: "便宜 đọc là piányi (không đọc biànyí).",
            orderIndex: 3,
            options: [
              { content: "piányi", isCorrect: true, orderIndex: 1 },
              { content: "biànyí", isCorrect: false, orderIndex: 2 },
              { content: "piànyí", isCorrect: false, orderIndex: 3 },
              { content: "biányi", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "SENTENCE_ORDER",
            prompt: "Sắp xếp câu: 「Tôi muốn mua một chai nước」",
            explanationVi: "我 + 想 + 买 + 一瓶水。",
            orderIndex: 4,
            options: [
              { content: "我 | 想 | 买 | 一瓶水", isCorrect: true, orderIndex: 1 },
              { content: "想 | 我 | 一瓶水 | 买", isCorrect: false, orderIndex: 2 },
              { content: "买 | 我 | 想 | 一瓶水", isCorrect: false, orderIndex: 3 },
              { content: "一瓶水 | 买 | 我 | 想", isCorrect: false, orderIndex: 4 },
            ],
          },
        ],
      },
      {
        code: "L_DAY_16",
        title: "Ngày 16: Ăn uống tại Căng tin (米饭、面条、辣)",
        description: "Gọi món ăn, nói khẩu vị (ít cay, không cay) và giao tiếp giờ nghỉ trưa.",
        estimatedMinutes: 15,
        orderIndex: 2,
        isUnlockedDefault: false,
        sections: [
          {
            title: "Từ vựng Món ăn & Khẩu vị",
            sectionType: "VOCABULARY",
            orderIndex: 1,
            contentJson: JSON.stringify({
              vocabList: [
                { hanzi: "米饭", pinyin: "mǐfàn", meaning: "cơm trắng", note: "吃米饭 (ăn cơm)" },
                { hanzi: "面条", pinyin: "miàntiáo", meaning: "mì sợi", note: "一碗面条 (một bát mì)" },
                { hanzi: "菜", pinyin: "cài", meaning: "món ăn / rau", note: "炒菜 (món xào)" },
                { hanzi: "辣", pinyin: "là", meaning: "cay", note: "不要太辣 (đừng cay quá)" },
                { hanzi: "水", pinyin: "shuǐ", meaning: "nước", note: "喝水 (uống nước)" },
                { hanzi: "饱", pinyin: "bǎo", meaning: "no", note: "我吃饱了 (Tôi ăn no rồi)" },
              ],
            }),
          },
          {
            title: "Hội thoại: Gọi cơm ở căng tin nhà máy",
            sectionType: "DIALOGUE",
            orderIndex: 2,
            contentJson: JSON.stringify({
              lines: [
                { speaker: "Nhân viên căng tin", hanzi: "今天有米饭和面条，你想吃什么？", pinyin: "Jīntiān yǒu mǐfàn hé miàntiáo, nǐ xiǎng chī shénme?", meaning: "Hôm nay có cơm và mì, bạn muốn ăn gì?" },
                { speaker: "Bạn", hanzi: "我要一份米饭和两个菜。不要放辣椒，我不吃辣。", pinyin: "Wǒ yào yí fèn mǐfàn hé liǎng gè cài. Búyào fàng làjiāo, wǒ bù chī là.", meaning: "Cho tôi một suất cơm và hai món. Đừng bỏ ớt, tôi không ăn cay." },
                { speaker: "Nhân viên căng tin", hanzi: "好的，给你，请慢用！", pinyin: "Hǎo de, gěi nǐ, qǐng mànyòng!", meaning: "Được rồi, của bạn đây, chúc ngon miệng!" },
              ],
            }),
          },
        ],
        vocabularies: [
          {
            simplified: "米饭", pinyin: "mǐfàn", meaningVi: "cơm trắng", partOfSpeech: "noun", hskLevel: "HSK1",
            examples: [{ chineseText: "中午我在食堂吃米饭。", pinyinText: "Zhōngwǔ wǒ zài shítáng chī mǐfàn.", meaningVi: "Buổi trưa tôi ăn cơm ở căng tin." }],
          },
          {
            simplified: "面条", pinyin: "miàntiáo", meaningVi: "mì sợi", partOfSpeech: "noun", hskLevel: "HSK1",
            examples: [{ chineseText: "早上我喜欢吃面条。", pinyinText: "Zǎoshang wǒ xǐhuan chī miàntiáo.", meaningVi: "Buổi sáng tôi thích ăn mì." }],
          },
          {
            simplified: "辣", pinyin: "là", meaningVi: "cay", partOfSpeech: "adj", hskLevel: "HSK1",
            examples: [{ chineseText: "这个菜太辣了。", pinyinText: "Zhège cài tài là le.", meaningVi: "Món này cay quá." }],
          },
          {
            simplified: "饱", pinyin: "bǎo", meaningVi: "no", partOfSpeech: "adj", hskLevel: "HSK1",
            examples: [{ chineseText: "谢谢，我吃饱了。", pinyinText: "Xièxie, wǒ chī bǎo le.", meaningVi: "Cảm ơn, tôi ăn no rồi." }],
          },
        ],
        exercises: [
          {
            exerciseType: "MULTIPLE_CHOICE",
            prompt: "Khi muốn nói 'Tôi không ăn cay', bạn nói thế nào?",
            explanationVi: "我不吃辣 (Wǒ bù chī là).",
            orderIndex: 1,
            options: [
              { content: "我不吃辣。", isCorrect: true, orderIndex: 1 },
              { content: "我吃饱了。", isCorrect: false, orderIndex: 2 },
              { content: "我要喝水。", isCorrect: false, orderIndex: 3 },
              { content: "今天很热。", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "LISTENING_CHOICE",
            prompt: "Nghe câu sau: 「中午我在食堂吃米饭。」",
            explanationVi: "中午 (buổi trưa) + 在食堂 (ở căng tin) + 吃米饭 (ăn cơm).",
            orderIndex: 2,
            options: [
              { content: "Buổi trưa tôi ăn cơm ở căng tin.", isCorrect: true, orderIndex: 1 },
              { content: "Buổi tối tôi tăng ca ở phân xưởng.", isCorrect: false, orderIndex: 2 },
              { content: "Buổi sáng tôi đi siêu thị mua nước.", isCorrect: false, orderIndex: 3 },
              { content: "Tôi thích ăn mì hơn ăn cơm.", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "CLOZE",
            prompt: "Điền từ: 谢谢，我已经吃 _____ 了，吃不下了。(Cảm ơn, tôi ăn no rồi, không ăn nổi nữa.)",
            explanationVi: "饱 (bǎo) là no.",
            orderIndex: 3,
            options: [
              { content: "饱", isCorrect: true, orderIndex: 1 },
              { content: "贵", isCorrect: false, orderIndex: 2 },
              { content: "辣", isCorrect: false, orderIndex: 3 },
              { content: "买", isCorrect: false, orderIndex: 4 },
            ],
          },
        ],
      },
    ],
  },
];

export const DAILY_HSK2_EXPANSION: SeedModuleInput[] = [
  {
    code: "DAILY_HSK2_M4",
    title: "Module Đời sống & Đo kiểm 2 — Đi lại, Thiết bị đo & Lỗi ngoại quan (Ngày 24–38)",
    description: "Tách nhỏ kiến thức: hỏi đường đi lại hằng ngày, đồng hồ đo điện tử và các lỗi ngoại quan khi kiểm hàng.",
    orderIndex: 5,
    lessons: [
      {
        code: "L_DAY_24",
        title: "Ngày 24: Hỏi đường & Phương tiện đi làm (怎么走、左边、右边)",
        description: "Chỉ đường, hỏi hướng trái/phải và đi xe buýt, tàu điện, xe đưa đón công nhân.",
        estimatedMinutes: 15,
        orderIndex: 1,
        isUnlockedDefault: false,
        sections: [
          {
            title: "Từ vựng Phương hướng & Đi lại",
            sectionType: "VOCABULARY",
            orderIndex: 1,
            contentJson: JSON.stringify({
              vocabList: [
                { hanzi: "怎么走", pinyin: "zěnme zǒu", meaning: "đi đường nào / đi như thế nào?", note: "去仓库怎么走？" },
                { hanzi: "左边", pinyin: "zuǒbiān", meaning: "bên trái", note: "往左拐 (rẽ trái)" },
                { hanzi: "右边", pinyin: "yòubiān", meaning: "bên phải", note: "往右拐 (rẽ phải)" },
                { hanzi: "直走", pinyin: "zhízǒu", meaning: "đi thẳng", note: "一直往前走" },
                { hanzi: "班车", pinyin: "bānchē", meaning: "xe đưa đón công nhân", note: "坐班车上班 (đi xe đưa đón đi làm)" },
                { hanzi: "远", pinyin: "yuǎn", meaning: "xa", note: "Ngược nghĩa: 近 (jìn - gần)" },
              ],
            }),
          },
          {
            title: "Hội thoại: Hỏi đường tới trạm xe đưa đón",
            sectionType: "DIALOGUE",
            orderIndex: 2,
            contentJson: JSON.stringify({
              lines: [
                { speaker: "Bạn", hanzi: "请问，公司的班车站怎么走？", pinyin: "Qǐngwèn, gōngsī de bānchēzhàn zěnme zǒu?", meaning: "Xin hỏi, trạm xe đưa đón của công ty đi đường nào ạ?" },
                { speaker: "Bảo vệ", hanzi: "你先直走，然后往右边拐就看到了，不远。", pinyin: "Nǐ xiān zhízǒu, ránhòu wǎng yòubiān guǎi jiù kàndào le, bù yuǎn.", meaning: "Bạn cứ đi thẳng trước, sau đó rẽ sang bên phải là thấy ngay, không xa đâu." },
              ],
            }),
          },
        ],
        vocabularies: [
          {
            simplified: "怎么走", pinyin: "zěnme zǒu", meaningVi: "đi đường nào", partOfSpeech: "phrase", hskLevel: "HSK2",
            examples: [{ chineseText: "请问去二号门怎么走？", pinyinText: "Qǐngwèn qù èr hào mén zěnme zǒu?", meaningVi: "Xin hỏi đi cổng số 2 đi đường nào?" }],
          },
          {
            simplified: "左边", pinyin: "zuǒbiān", meaningVi: "bên trái", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "仓库在左边。", pinyinText: "Cāngkù zài zuǒbiān.", meaningVi: "Kho hàng ở bên trái." }],
          },
          {
            simplified: "右边", pinyin: "yòubiān", meaningVi: "bên phải", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "办公室在右边。", pinyinText: "Bàngōngshì zài yòubiān.", meaningVi: "Văn phòng ở bên phải." }],
          },
          {
            simplified: "班车", pinyin: "bānchē", meaningVi: "xe đưa đón nhân viên", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "我每天早上七点坐班车。", pinyinText: "Wǒ měitiān zǎoshang qī diǎn zuò bānchē.", meaningVi: "Mỗi sáng 7 giờ tôi đi xe đưa đón công ty." }],
          },
        ],
        exercises: [
          {
            exerciseType: "MULTIPLE_CHOICE",
            prompt: "Khi muốn hỏi 'Đi cổng số 2 đi đường nào?', bạn nói:",
            explanationVi: "去...怎么走？ là mẫu câu hỏi đường chuẩn.",
            orderIndex: 1,
            options: [
              { content: "去二号门怎么走？", isCorrect: true, orderIndex: 1 },
              { content: "二号门多少钱？", isCorrect: false, orderIndex: 2 },
              { content: "二号门有米饭吗？", isCorrect: false, orderIndex: 3 },
              { content: "二号门缺料了吗？", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "CLOZE",
            prompt: "Điền từ: 我每天坐公司的 _____ 上下班。(Mỗi ngày tôi đi xe đưa đón của công ty đi làm.)",
            explanationVi: "班车 (bānchē) là xe đưa đón nhân viên.",
            orderIndex: 2,
            options: [
              { content: "班车", isCorrect: true, orderIndex: 1 },
              { content: "料盘", isCorrect: false, orderIndex: 2 },
              { content: "电批", isCorrect: false, orderIndex: 3 },
              { content: "烙铁", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "LISTENING_CHOICE",
            prompt: "Nghe câu sau: 「你先直走，然后往右边拐。」",
            explanationVi: "直走 (đi thẳng) + 往右边拐 (rẽ phải).",
            orderIndex: 3,
            options: [
              { content: "Bạn đi thẳng trước, sau đó rẽ sang bên phải.", isCorrect: true, orderIndex: 1 },
              { content: "Bạn rẽ trái trước, sau đó quay lại.", isCorrect: false, orderIndex: 2 },
              { content: "Bạn đi xe buýt đến cổng số 1.", isCorrect: false, orderIndex: 3 },
              { content: "Nhà ăn ở ngay tầng 2 bên trái.", isCorrect: false, orderIndex: 4 },
            ],
          },
        ],
      },
      {
        code: "L_FAC_10",
        title: "Ngày 33: Thiết bị đo kiểm Điện tử (万用表、电压、电流)",
        description: "Từ vựng chuyên ngành đo kiểm mạch điện: đồng hồ vạn năng, điện áp, dòng điện, công tắc nguồn.",
        estimatedMinutes: 20,
        orderIndex: 2,
        isUnlockedDefault: false,
        sections: [
          {
            title: "Từ vựng Đo kiểm & Điện học cơ bản",
            sectionType: "VOCABULARY",
            orderIndex: 1,
            contentJson: JSON.stringify({
              vocabList: [
                { hanzi: "万用表", pinyin: "wànyòngbiǎo", meaning: "đồng hồ vạn năng (Multimeter)", note: "Dụng cụ đo áp, dòng, trở" },
                { hanzi: "电压", pinyin: "diànyā", meaning: "điện áp (Volt)", note: "电压太高/太低 (Áp quá cao/thấp)" },
                { hanzi: "电流", pinyin: "diànliú", meaning: "dòng điện (Ampere)", note: "电流过大 (Quá dòng)" },
                { hanzi: "电源", pinyin: "diànyuán", meaning: "nguồn điện", note: "打开电源 (Bật nguồn) / 关掉电源 (Tắt nguồn)" },
                { hanzi: "开关", pinyin: "kāiguān", meaning: "công tắc", note: "电源开关 (Công tắc nguồn)" },
                { hanzi: "测试", pinyin: "cèshì", meaning: "đo kiểm / test chức năng", note: "功能测试 (Test chức năng)" },
              ],
            }),
          },
          {
            title: "Hội thoại: Đo kiểm điện áp bo mạch",
            sectionType: "DIALOGUE",
            orderIndex: 2,
            contentJson: JSON.stringify({
              lines: [
                { speaker: "Kỹ thuật viên", hanzi: "请用万用表测试一下这块电路板的电压。", pinyin: "Qǐng yòng wànyòngbiǎo cèshì yíxià zhè kuài diànlùbǎn de diànyā.", meaning: "Hãy dùng đồng hồ vạn năng đo thử điện áp của tấm bo mạch này." },
                { speaker: "Nhân viên test", hanzi: "我测过了，电压正常，但是电流有一点高。", pinyin: "Wǒ cè guò le, diànyā zhèngcháng, dànshì diànliú yǒu yìdiǎn gāo.", meaning: "Tôi đo rồi ạ, điện áp bình thường, nhưng dòng điện hơi cao một chút." },
                { speaker: "Kỹ thuật viên", hanzi: "先关掉电源，检查一下有没有短路。", pinyin: "Xiān guāndiào diànyuán, jiǎnchá yíxià yǒu méiyǒu duǎnlù.", meaning: "Tắt nguồn trước đi, kiểm tra xem có bị đoản mạch không." },
              ],
            }),
          },
        ],
        vocabularies: [
          {
            simplified: "万用表", pinyin: "wànyòngbiǎo", meaningVi: "đồng hồ vạn năng", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "用万用表量一下电压。", pinyinText: "Yòng wànyòngbiǎo liáng yíxià diànyā.", meaningVi: "Dùng đồng hồ vạn năng đo thử điện áp." }],
          },
          {
            simplified: "电压", pinyin: "diànyā", meaningVi: "điện áp", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "输出电压不稳定。", pinyinText: "Shūchū diànyā bù wěndìng.", meaningVi: "Điện áp đầu ra không ổn định." }],
          },
          {
            simplified: "电流", pinyin: "diànliú", meaningVi: "dòng điện", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "电流正常吗？", pinyinText: "Diànliú zhèngcháng ma?", meaningVi: "Dòng điện có bình thường không?" }],
          },
          {
            simplified: "测试", pinyin: "cèshì", meaningVi: "đo kiểm, test", partOfSpeech: "verb", hskLevel: "HSK2",
            examples: [{ chineseText: "每块板子都要测试。", pinyinText: "Měi kuài bǎnzi dōu yào cèshì.", meaningVi: "Mỗi tấm mạch đều phải test." }],
          },
        ],
        exercises: [
          {
            exerciseType: "MULTIPLE_CHOICE",
            prompt: "Dụng cụ '万用表 (wànyòngbiǎo)' là gì?",
            explanationVi: "万用表 là đồng hồ vạn năng dùng đo điện áp, dòng điện, điện trở.",
            orderIndex: 1,
            options: [
              { content: "Đồng hồ vạn năng", isCorrect: true, orderIndex: 1 },
              { content: "Mỏ hàn điện", isCorrect: false, orderIndex: 2 },
              { content: "Vòng tay tĩnh điện", isCorrect: false, orderIndex: 3 },
              { content: "Máy dán linh kiện", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "CLOZE",
            prompt: "Điền từ: 修机器前一定要先关掉 _____。(Trước khi sửa máy nhất định phải tắt nguồn điện trước.)",
            explanationVi: "电源 (diànyuán) là nguồn điện.",
            orderIndex: 2,
            options: [
              { content: "电源", isCorrect: true, orderIndex: 1 },
              { content: "标签", isCorrect: false, orderIndex: 2 },
              { content: "早会", isCorrect: false, orderIndex: 3 },
              { content: "米饭", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "LISTENING_CHOICE",
            prompt: "Nghe câu sau: 「电压正常，但是电流有一点高。」",
            explanationVi: "电压正常 (điện áp bình thường) + 电流高 (dòng điện cao).",
            orderIndex: 3,
            options: [
              { content: "Điện áp bình thường, nhưng dòng điện hơi cao.", isCorrect: true, orderIndex: 1 },
              { content: "Nhiệt độ lò hàn bình thường, nhưng thiếu linh kiện.", isCorrect: false, orderIndex: 2 },
              { content: "Đơn hàng đã đủ số lượng, chuẩn bị xuất kho.", isCorrect: false, orderIndex: 3 },
              { content: "Vỏ ngoài bị trầy xước, cần dán lại tem.", isCorrect: false, orderIndex: 4 },
            ],
          },
        ],
      },
    ],
  },
];

export const DAILY_HSK3_EXPANSION: SeedModuleInput[] = [
  {
    code: "DAILY_HSK3_M2",
    title: "Module Công xưởng & Đời sống 3 — Bảo trì máy, Giao hàng & Sinh hoạt (Ngày 48–56)",
    description: "Hội thoại thực tế khi gọi sửa máy, theo dõi đơn hàng giao khách và các tình huống thuê nhà, khám bệnh HSK 3.",
    orderIndex: 3,
    lessons: [
      {
        code: "L_FAC_12",
        title: "Ngày 48: Báo hỏng máy & Bảo trì thiết bị (故障、维修、参数)",
        description: "Mô tả sự cố máy móc cho kỹ thuật viên, điều chỉnh thông số và bảo dưỡng định kỳ.",
        estimatedMinutes: 20,
        orderIndex: 1,
        isUnlockedDefault: false,
        sections: [
          {
            title: "Từ vựng Bảo trì & Thông số kỹ thuật",
            sectionType: "VOCABULARY",
            orderIndex: 1,
            contentJson: JSON.stringify({
              vocabList: [
                { hanzi: "故障", pinyin: "gùzhàng", meaning: "sự cố / hỏng hóc", note: "机器故障 (Máy gặp sự cố)" },
                { hanzi: "维修", pinyin: "wéixiū", meaning: "sửa chữa", note: "维修员 (Thợ sửa chữa)" },
                { hanzi: "保养", pinyin: "bǎoyǎng", meaning: "bảo dưỡng định kỳ", note: "定期保养 (Bảo dưỡng định kỳ)" },
                { hanzi: "参数", pinyin: "cānshù", meaning: "thông số kỹ thuật", note: "调整参数 (Điều chỉnh thông số)" },
                { hanzi: "报警", pinyin: "bàojǐng", meaning: "báo động / báo lỗi đỏ trên máy", note: "机器一直报警" },
                { hanzi: "恢复", pinyin: "huīfù", meaning: "khôi phục / hoạt động lại bình thường", note: "恢复生产 (Khôi phục sản xuất)" },
              ],
            }),
          },
          {
            title: "Hội thoại: Gọi kỹ sư xuống sửa máy báo lỗi",
            sectionType: "DIALOGUE",
            orderIndex: 2,
            contentJson: JSON.stringify({
              lines: [
                { speaker: "Tổ trưởng", hanzi: "陈工，三号印刷机突然报警了，麻烦你过来维修一下。", pinyin: "Chén gōng, sān hào yìnshuājī tūrán bàojǐng le, máfan nǐ guòlái wéixiū yíxià.", meaning: "Kỹ sư Trần ơi, máy in kem hàn số 3 tự dưng báo lỗi rồi, phiền anh qua sửa giúp một chút." },
                { speaker: "Kỹ sư Trần", hanzi: "是什么故障？有没有人改过参数？", pinyin: "Shì shénme gùzhàng? Yǒu méiyǒu rén gǎi guò cānshù?", meaning: "Lỗi gì thế? Có ai chỉnh sửa thông số máy không?" },
                { speaker: "Tổ trưởng", hanzi: "没有人改参数，可能是传感器脏了，需要保养清理一下。", pinyin: "Méiyǒu rén gǎi cānshù, kěnéng shì chuángǎnqì zāng le, xūyào bǎoyǎng qīnglǐ yíxià.", meaning: "Không ai sửa thông số cả, chắc là cảm biến bị bẩn, cần bảo dưỡng vệ sinh lại." },
              ],
            }),
          },
        ],
        vocabularies: [
          {
            simplified: "故障", pinyin: "gùzhàng", meaningVi: "sự cố, hỏng hóc", partOfSpeech: "noun", hskLevel: "HSK3",
            examples: [{ chineseText: "机器出现故障，请暂停使用。", pinyinText: "Jīqì chūxiàn gùzhàng, qǐng zàntíng shǐyòng.", meaningVi: "Máy xuất hiện sự cố, vui lòng tạm ngừng sử dụng." }],
          },
          {
            simplified: "维修", pinyin: "wéixiū", meaningVi: "sửa chữa", partOfSpeech: "verb", hskLevel: "HSK3",
            examples: [{ chineseText: "设备正在维修中。", pinyinText: "Shèbèi zhèngzài wéixiū zhōng.", meaningVi: "Thiết bị đang trong quá trình sửa chữa." }],
          },
          {
            simplified: "保养", pinyin: "bǎoyǎng", meaningVi: "bảo dưỡng", partOfSpeech: "verb", hskLevel: "HSK3",
            examples: [{ chineseText: "每周五下午做设备保养。", pinyinText: "Měi zhōu wǔ xiàwǔ zuò shèbèi bǎoyǎng.", meaningVi: "Chiều thứ 6 hàng tuần làm bảo dưỡng thiết bị." }],
          },
          {
            simplified: "参数", pinyin: "cānshù", meaningVi: "thông số kỹ thuật", partOfSpeech: "noun", hskLevel: "HSK3",
            examples: [{ chineseText: "不要随便修改机器参数。", pinyinText: "Búyào suíbiàn xiūgǎi jīqì cānshù.", meaningVi: "Đừng tùy tiện sửa đổi thông số máy." }],
          },
        ],
        exercises: [
          {
            exerciseType: "MULTIPLE_CHOICE",
            prompt: "Câu '不要随便修改机器参数。' có nghĩa là gì?",
            explanationVi: "修改 (sửa đổi) + 机器参数 (thông số máy).",
            orderIndex: 1,
            options: [
              { content: "Không được tùy tiện sửa đổi thông số máy.", isCorrect: true, orderIndex: 1 },
              { content: "Không được tùy tiện vào khu vực kho hàng.", isCorrect: false, orderIndex: 2 },
              { content: "Không được quên chấm công trước khi vào ca.", isCorrect: false, orderIndex: 3 },
              { content: "Không được chạm tay trần vào bo mạch.", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "CLOZE",
            prompt: "Điền từ: 这台贴片机出了 _____，需要找工程师来看一下。(Máy dán linh kiện này bị sự cố rồi, cần gọi kỹ sư qua xem.)",
            explanationVi: "故障 (gùzhàng) là sự cố/hỏng hóc.",
            orderIndex: 2,
            options: [
              { content: "故障", isCorrect: true, orderIndex: 1 },
              { content: "样品", isCorrect: false, orderIndex: 2 },
              { content: "早会", isCorrect: false, orderIndex: 3 },
              { content: "班车", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "LISTENING_CHOICE",
            prompt: "Nghe câu sau: 「设备正在维修中，马上就可以恢复生产。」",
            explanationVi: "正在维修中 (đang sửa chữa) + 恢复生产 (khôi phục sản xuất).",
            orderIndex: 3,
            options: [
              { content: "Thiết bị đang được sửa chữa, sắp có thể khôi phục sản xuất.", isCorrect: true, orderIndex: 1 },
              { content: "Thiết bị đã hỏng hoàn toàn, cần mua máy mới.", isCorrect: false, orderIndex: 2 },
              { content: "Chiều nay cả xưởng nghỉ để kiểm kê kho.", isCorrect: false, orderIndex: 3 },
              { content: "Khách hàng yêu cầu làm lại toàn bộ lô hàng.", isCorrect: false, orderIndex: 4 },
            ],
          },
        ],
      },
      {
        code: "L_DAY_55",
        title: "Ngày 55: Đi khám bệnh & Xin nghỉ ốm (生病、发烧、医院)",
        description: "Từ vựng HSK 3 giao tiếp đời sống: mô tả triệu chứng ốm, đi bệnh viện, mua thuốc và xin nghỉ ốm.",
        estimatedMinutes: 20,
        orderIndex: 2,
        isUnlockedDefault: false,
        sections: [
          {
            title: "Từ vựng Sức khỏe & Khám bệnh",
            sectionType: "VOCABULARY",
            orderIndex: 1,
            contentJson: JSON.stringify({
              vocabList: [
                { hanzi: "生病", pinyin: "shēngbìng", meaning: "bị ốm, bị bệnh", note: "我生病了 (Tôi bị ốm rồi)" },
                { hanzi: "发烧", pinyin: "fāshāo", meaning: "bị sốt", note: "有点发烧 (Hơi bị sốt)" },
                { hanzi: "头疼", pinyin: "tóuténg", meaning: "đau đầu", note: "头 (đầu) + 疼 (đau)" },
                { hanzi: "医院", pinyin: "yīyuàn", meaning: "bệnh viện", note: "去医院看病 (Đi viện khám bệnh)" },
                { hanzi: "吃药", pinyin: "chīyào", meaning: "uống thuốc", note: "Tiếng Trung dùng 吃 (ăn) với thuốc" },
                { hanzi: "休息", pinyin: "xiūxi", meaning: "nghỉ ngơi", note: "好好休息 (Nghỉ ngơi cho khỏe)" },
              ],
            }),
          },
          {
            title: "Hội thoại: Xin tổ trưởng nghỉ ốm đi khám",
            sectionType: "DIALOGUE",
            orderIndex: 2,
            contentJson: JSON.stringify({
              lines: [
                { speaker: "Bạn", hanzi: "组长，我今天有点发烧，头很疼，想去医院看看。", pinyin: "Zǔzhǎng, wǒ jīntiān yǒudiǎn fāshāo, tóu hěn téng, xiǎng qù yīyuàn kànkan.", meaning: "Tổ trưởng ơi, hôm nay tôi hơi sốt, đau đầu quá, muốn xin đi bệnh viện khám một chút." },
                { speaker: "Tổ trưởng", hanzi: "那你赶紧去医院吧，记得按时吃药，好好休息。", pinyin: "Nà nǐ gǎnjǐn qù yīyuàn ba, jìde ànshí chīyào, hǎohāo xiūxi.", meaning: "Vậy bạn mau đi bệnh viện đi, nhớ uống thuốc đúng giờ và nghỉ ngơi cho khỏe nhé." },
              ],
            }),
          },
        ],
        vocabularies: [
          {
            simplified: "生病", pinyin: "shēngbìng", meaningVi: "bị ốm", partOfSpeech: "verb", hskLevel: "HSK3",
            examples: [{ chineseText: "他生病了，今天不能来上班。", pinyinText: "Tā shēngbìng le, jīntiān bù néng lái shàngbān.", meaningVi: "Anh ấy bị ốm rồi, hôm nay không thể đi làm." }],
          },
          {
            simplified: "发烧", pinyin: "fāshāo", meaningVi: "bị sốt", partOfSpeech: "verb", hskLevel: "HSK3",
            examples: [{ chineseText: "如果发烧了，一定要去医院。", pinyinText: "Rúguǒ fāshāo le, yídìng yào qù yīyuàn.", meaningVi: "Nếu bị sốt rồi thì nhất định phải đi bệnh viện." }],
          },
          {
            simplified: "吃药", pinyin: "chīyào", meaningVi: "uống thuốc", partOfSpeech: "verb", hskLevel: "HSK3",
            examples: [{ chineseText: "饭后吃药，一天三次。", pinyinText: "Fànhòu chīyào, yì tiān sān cì.", meaningVi: "Uống thuốc sau khi ăn, ngày 3 lần." }],
          },
          {
            simplified: "休息", pinyin: "xiūxi", meaningVi: "nghỉ ngơi", partOfSpeech: "verb", hskLevel: "HSK3",
            examples: [{ chineseText: "你太累了，休息一会儿吧。", pinyinText: "Nǐ tài lèi le, xiūxi yíhuìr ba.", meaningVi: "Bạn mệt quá rồi, nghỉ ngơi một lát đi." }],
          },
        ],
        exercises: [
          {
            exerciseType: "MULTIPLE_CHOICE",
            prompt: "Trong tiếng Trung, 'Uống thuốc' nói là gì?",
            explanationVi: "Tiếng Trung dùng động từ 吃 (chī) cho thuốc: 吃药 (chīyào).",
            orderIndex: 1,
            options: [
              { content: "吃药 (chīyào)", isCorrect: true, orderIndex: 1 },
              { content: "喝药 (hēyào)", isCorrect: false, orderIndex: 2 },
              { content: "买药 (mǎiyào)", isCorrect: false, orderIndex: 3 },
              { content: "看药 (kànyào)", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "CLOZE",
            prompt: "Điền từ: 他昨天 _____ 了，所以今天请假去医院。(Hôm qua anh ấy bị sốt nên hôm nay xin nghỉ đi bệnh viện.)",
            explanationVi: "发烧 (fāshāo) là bị sốt.",
            orderIndex: 2,
            options: [
              { content: "发烧", isCorrect: true, orderIndex: 1 },
              { content: "加班", isCorrect: false, orderIndex: 2 },
              { content: "盘点", isCorrect: false, orderIndex: 3 },
              { content: "返工", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "SENTENCE_ORDER",
            prompt: "Sắp xếp câu: 「Anh ấy bị ốm rồi, hôm nay không thể đi làm」",
            explanationVi: "他生病了 + 今天 + 不能 + 来上班。",
            orderIndex: 3,
            options: [
              { content: "他生病了 | 今天 | 不能 | 来上班", isCorrect: true, orderIndex: 1 },
              { content: "今天 | 不能 | 他生病了 | 来上班", isCorrect: false, orderIndex: 2 },
              { content: "来上班 | 他生病了 | 不能 | 今天", isCorrect: false, orderIndex: 3 },
              { content: "不能 | 今天 | 来上班 | 他生病了", isCorrect: false, orderIndex: 4 },
            ],
          },
        ],
      },
    ],
  },
];
