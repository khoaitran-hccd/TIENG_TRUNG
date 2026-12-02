/**
 * Giáo trình thực chiến Tiếng Trung Công xưởng Linh kiện & Đồ điện tử (A0 → HSK 3)
 * Tích hợp song song Giao tiếp hằng ngày + Chuyên ngành Sản xuất Điện tử (SMT, PCB, QC, Kho & ESD)
 */

export interface SeedLessonInput {
  code: string;
  title: string;
  description: string;
  estimatedMinutes: number;
  orderIndex: number;
  isUnlockedDefault: boolean;
  sections: Array<{
    title: string;
    sectionType: string;
    orderIndex: number;
    contentJson: string;
  }>;
  vocabularies: Array<{
    simplified: string;
    pinyin: string;
    meaningVi: string;
    partOfSpeech: string;
    hskLevel: string;
    notes?: string;
    examples: Array<{
      chineseText: string;
      pinyinText: string;
      meaningVi: string;
    }>;
  }>;
  exercises: Array<{
    exerciseType: string;
    prompt: string;
    explanationVi: string;
    orderIndex: number;
    options: Array<{
      content: string;
      isCorrect: boolean;
      orderIndex: number;
    }>;
  }>;
}

export interface SeedModuleInput {
  code: string;
  title: string;
  description: string;
  orderIndex: number;
  lessons: SeedLessonInput[];
}

export const FACTORY_HSK1_MODULES: SeedModuleInput[] = [
  {
    code: "FAC_HSK1_M1",
    title: "Module Công xưởng 1 — Ca làm, Chấm công & Không gian nhà máy (Ngày 8–13)",
    description: "Từ vựng và hội thoại thiết yếu khi mới vào xưởng: ca ngày/ca đêm, tăng ca, chấm công, các khu vực trong nhà máy.",
    orderIndex: 3,
    lessons: [
      {
        code: "L_FAC_01",
        title: "Ngày 8–10: Ca làm việc, Chấm công & Tăng ca (上班、打卡、加班)",
        description: "Nắm vững cách hỏi giờ vào ca, tan ca, chấm công và trao đổi về lịch tăng ca với tổ trưởng.",
        estimatedMinutes: 20,
        orderIndex: 1,
        isUnlockedDefault: false,
        sections: [
          {
            title: "Từ vựng cốt lõi về Ca làm & Chấm công",
            sectionType: "VOCABULARY",
            orderIndex: 1,
            contentJson: JSON.stringify({
              vocabList: [
                { hanzi: "上班", pinyin: "shàngbān", meaning: "vào ca / đi làm", note: "Ngược nghĩa: 下班 (xiàbān - tan ca)" },
                { hanzi: "白班", pinyin: "báibān", meaning: "ca ngày", note: "白 (trắng/ban ngày) + 班 (ca)" },
                { hanzi: "夜班", pinyin: "yèbān", meaning: "ca đêm", note: "夜 (đêm) + 班 (ca)" },
                { hanzi: "打卡", pinyin: "dǎkǎ", meaning: "chấm công / quẹt thẻ", note: "Thao tác bắt buộc đầu và cuối ca" },
                { hanzi: "加班", pinyin: "jiābān", meaning: "tăng ca / làm thêm giờ", note: "加 (thêm) + 班 (ca)" },
                { hanzi: "请假", pinyin: "qǐngjià", meaning: "xin nghỉ phép", note: "请 (xin) + 假 (nghỉ phép)" },
                { hanzi: "组长", pinyin: "zǔzhǎng", meaning: "tổ trưởng / chuyền trưởng", note: "Chức danh quản lý trực tiếp" },
                { hanzi: "工牌", pinyin: "gōngpái", meaning: "thẻ nhân viên", note: "Đeo trước ngực khi vào xưởng" },
              ],
            }),
          },
          {
            title: "Hội thoại thực tế: Hỏi lịch tăng ca đầu giờ",
            sectionType: "DIALOGUE",
            orderIndex: 2,
            contentJson: JSON.stringify({
              lines: [
                { speaker: "Nhân viên", hanzi: "组长好！今天我们上白班还是夜班？", pinyin: "Zǔzhǎng hǎo! Jīntiān wǒmen shàng báibān háishì yèbān?", meaning: "Chào tổ trưởng! Hôm nay chúng ta làm ca ngày hay ca đêm ạ?" },
                { speaker: "Tổ trưởng", hanzi: "这周上白班，八点上班，别忘了打卡。", pinyin: "Zhè zhōu shàng báibān, bā diǎn shàngbān, bié wàng le dǎkǎ.", meaning: "Tuần này làm ca ngày, 8 giờ vào ca, đừng quên chấm công nhé." },
                { speaker: "Nhân viên", hanzi: "好的。请问今天晚上要加班吗？", pinyin: "Hǎo de. Qǐngwèn jīntiān wǎnshang yào jiābān ma?", meaning: "Vâng ạ. Xin hỏi tối nay có phải tăng ca không ạ?" },
                { speaker: "Tổ trưởng", hanzi: "要加班两个小时，到晚上八点下班。", pinyin: "Yào jiābān liǎng gè xiǎoshí, dào wǎnshang bā diǎn xiàbān.", meaning: "Có tăng ca 2 tiếng, đến 8 giờ tối tan ca." },
              ],
            }),
          },
        ],
        vocabularies: [
          {
            simplified: "上班", pinyin: "shàngbān", meaningVi: "vào ca, đi làm", partOfSpeech: "verb", hskLevel: "HSK1",
            examples: [{ chineseText: "我每天早上八点上班。", pinyinText: "Wǒ měitiān zǎoshang bā diǎn shàngbān.", meaningVi: "Mỗi ngày tôi vào ca lúc 8 giờ sáng." }],
          },
          {
            simplified: "下班", pinyin: "xiàbān", meaningVi: "tan ca, hết giờ làm", partOfSpeech: "verb", hskLevel: "HSK1",
            examples: [{ chineseText: "今天几点下班？", pinyinText: "Jīntiān jǐ diǎn xiàbān?", meaningVi: "Hôm nay mấy giờ tan ca?" }],
          },
          {
            simplified: "打卡", pinyin: "dǎkǎ", meaningVi: "chấm công, quẹt thẻ", partOfSpeech: "verb", hskLevel: "HSK1",
            examples: [{ chineseText: "上班前要先打卡。", pinyinText: "Shàngbān qián yào xiān dǎkǎ.", meaningVi: "Trước khi vào ca phải chấm công trước." }],
          },
          {
            simplified: "加班", pinyin: "jiābān", meaningVi: "tăng ca, làm thêm giờ", partOfSpeech: "verb", hskLevel: "HSK1",
            examples: [{ chineseText: "今天生产线很忙，要加班。", pinyinText: "Jīntiān shēngchǎnxiàn hěn máng, yào jiābān.", meaningVi: "Hôm nay dây chuyền rất bận, phải tăng ca." }],
          },
          {
            simplified: "白班", pinyin: "báibān", meaningVi: "ca ngày", partOfSpeech: "noun", hskLevel: "HSK1",
            examples: [{ chineseText: "这周我上白班。", pinyinText: "Zhè zhōu wǒ shàng báibān.", meaningVi: "Tuần này tôi làm ca ngày." }],
          },
          {
            simplified: "夜班", pinyin: "yèbān", meaningVi: "ca đêm", partOfSpeech: "noun", hskLevel: "HSK1",
            examples: [{ chineseText: "上夜班要注意休息。", pinyinText: "Shàng yèbān yào zhùyì xiūxi.", meaningVi: "Làm ca đêm phải chú ý nghỉ ngơi." }],
          },
          {
            simplified: "组长", pinyin: "zǔzhǎng", meaningVi: "tổ trưởng, chuyền trưởng", partOfSpeech: "noun", hskLevel: "HSK1",
            examples: [{ chineseText: "有问题请找组长。", pinyinText: "Yǒu wèntí qǐng zhǎo zǔzhǎng.", meaningVi: "Có vấn đề xin hãy tìm tổ trưởng." }],
          },
          {
            simplified: "请假", pinyin: "qǐngjià", meaningVi: "xin nghỉ phép", partOfSpeech: "verb", hskLevel: "HSK1",
            examples: [{ chineseText: "明天我有事，想请假一天。", pinyinText: "Míngtiān wǒ yǒu shì, xiǎng qǐngjià yì tiān.", meaningVi: "Ngày mai tôi có việc, muốn xin nghỉ phép 1 ngày." }],
          },
        ],
        exercises: [
          {
            exerciseType: "LISTENING_CHOICE",
            prompt: "Nghe câu sau và chọn nghĩa đúng: 「上班前别忘了打卡。」",
            explanationVi: "上班前 (trước khi vào ca) + 别忘了 (đừng quên) + 打卡 (chấm công).",
            orderIndex: 1,
            options: [
              { content: "Trước khi vào ca đừng quên chấm công.", isCorrect: true, orderIndex: 1 },
              { content: "Sau khi tan ca phải đi ăn cơm.", isCorrect: false, orderIndex: 2 },
              { content: "Hôm nay làm ca đêm không cần đeo thẻ.", isCorrect: false, orderIndex: 3 },
              { content: "Tổ trưởng bảo hôm nay nghỉ phép.", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "CLOZE",
            prompt: "Điền từ thích hợp: 今天订单很多，晚上要 _____ 两个小时。(Hôm nay đơn hàng nhiều, tối phải tăng ca 2 tiếng.)",
            explanationVi: "加班 (jiābān) nghĩa là tăng ca, làm thêm giờ.",
            orderIndex: 2,
            options: [
              { content: "加班", isCorrect: true, orderIndex: 1 },
              { content: "请假", isCorrect: false, orderIndex: 2 },
              { content: "打卡", isCorrect: false, orderIndex: 3 },
              { content: "白班", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "SENTENCE_ORDER",
            prompt: "Sắp xếp thành câu hoàn chỉnh: 「Tôi muốn xin nghỉ phép một ngày」",
            explanationVi: "Trật tự chuẩn: 我 (Tôi) + 想 (muốn) + 请假 (xin nghỉ phép) + 一天 (một ngày).",
            orderIndex: 3,
            options: [
              { content: "我 | 想 | 请假 | 一天", isCorrect: true, orderIndex: 1 },
              { content: "想 | 我 | 一天 | 请假", isCorrect: false, orderIndex: 2 },
              { content: "请假 | 我 | 想 | 一天", isCorrect: false, orderIndex: 3 },
              { content: "一天 | 想 | 我 | 请假", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "MULTIPLE_CHOICE",
            prompt: "Khi muốn gọi 'Tổ trưởng', bạn nói thế nào?",
            explanationVi: "组长 (zǔzhǎng) là tổ trưởng / chuyền trưởng.",
            orderIndex: 4,
            options: [
              { content: "组长 (zǔzhǎng)", isCorrect: true, orderIndex: 1 },
              { content: "工牌 (gōngpái)", isCorrect: false, orderIndex: 2 },
              { content: "夜班 (yèbān)", isCorrect: false, orderIndex: 3 },
              { content: "下班 (xiàbān)", isCorrect: false, orderIndex: 4 },
            ],
          },
        ],
      },
      {
        code: "L_FAC_02",
        title: "Ngày 11–13: Khu vực Xưởng, Kho & Căn tin (车间、仓库、食堂)",
        description: "Nhận biết tên các phòng ban, phân xưởng, kho linh kiện và cách hỏi đường trong khu công nghiệp.",
        estimatedMinutes: 20,
        orderIndex: 2,
        isUnlockedDefault: false,
        sections: [
          {
            title: "Từ vựng các khu vực trong nhà máy",
            sectionType: "VOCABULARY",
            orderIndex: 1,
            contentJson: JSON.stringify({
              vocabList: [
                { hanzi: "车间", pinyin: "chējiān", meaning: "phân xưởng sản xuất", note: "VD: 一号车间 (Xưởng số 1)" },
                { hanzi: "仓库", pinyin: "cāngkù", meaning: "kho hàng / kho linh kiện", note: "原料仓库 (Kho nguyên liệu)" },
                { hanzi: "办公室", pinyin: "bàngōngshì", meaning: "văn phòng", note: "Nơi làm việc của quản lý/kỹ sư" },
                { hanzi: "食堂", pinyin: "shítáng", meaning: "nhà ăn / căng tin", note: "去食堂吃饭 (Đi căng tin ăn cơm)" },
                { hanzi: "洗手间", pinyin: "xǐshǒujiān", meaning: "nhà vệ sinh", note: "Cách nói lịch sự (hoặc 厕所)" },
                { hanzi: "产线", pinyin: "chǎnxiàn", meaning: "dây chuyền sản xuất", note: "Gọi tắt của 生产线" },
                { hanzi: "工位", pinyin: "gōngwèi", meaning: "vị trí làm việc / trạm thao tác", note: "Mỗi công nhân đứng 1 工位" },
              ],
            }),
          },
          {
            title: "Hội thoại: Hỏi vị trí kho và dây chuyền",
            sectionType: "DIALOGUE",
            orderIndex: 2,
            contentJson: JSON.stringify({
              lines: [
                { speaker: "Nhân viên mới", hanzi: "请问，二号车间在哪里？", pinyin: "Qǐngwèn, èr hào chējiān zài nǎlǐ?", meaning: "Xin hỏi, phân xưởng số 2 ở đâu vậy ạ?" },
                { speaker: "Đồng nghiệp", hanzi: "在二楼，仓库旁边就是二号车间。", pinyin: "Zài èr lóu, cāngkù pángbiān jiùshì èr hào chējiān.", meaning: "Ở tầng 2, ngay bên cạnh kho là phân xưởng số 2." },
                { speaker: "Nhân viên mới", hanzi: "谢谢！我的工位在A线吗？", pinyin: "Xièxie! Wǒ de gōngwèi zài A xiàn ma?", meaning: "Cảm ơn! Vị trí làm việc của tôi ở chuyền A phải không?" },
                { speaker: "Đồng nghiệp", hanzi: "对，跟我来，我带你去。", pinyin: "Duì, gēn wǒ lái, wǒ dài nǐ qù.", meaning: "Đúng rồi, đi theo tôi, tôi dẫn bạn qua." },
              ],
            }),
          },
        ],
        vocabularies: [
          {
            simplified: "车间", pinyin: "chējiān", meaningVi: "phân xưởng sản xuất", partOfSpeech: "noun", hskLevel: "HSK1",
            examples: [{ chineseText: "我在一号车间工作。", pinyinText: "Wǒ zài yī hào chējiān gōngzuò.", meaningVi: "Tôi làm việc ở phân xưởng số 1." }],
          },
          {
            simplified: "仓库", pinyin: "cāngkù", meaningVi: "kho hàng, kho vật tư", partOfSpeech: "noun", hskLevel: "HSK1",
            examples: [{ chineseText: "去仓库拿一点材料。", pinyinText: "Qù cāngkù ná yìdiǎn cáiliào.", meaningVi: "Ra kho lấy một ít vật tư." }],
          },
          {
            simplified: "产线", pinyin: "chǎnxiàn", meaningVi: "dây chuyền sản xuất", partOfSpeech: "noun", hskLevel: "HSK1",
            examples: [{ chineseText: "这条产线生产电路板。", pinyinText: "Zhè tiáo chǎnxiàn shēngchǎn diànlùbǎn.", meaningVi: "Dây chuyền này sản xuất bo mạch." }],
          },
          {
            simplified: "工位", pinyin: "gōngwèi", meaningVi: "vị trí làm việc, trạm thao tác", partOfSpeech: "noun", hskLevel: "HSK1",
            examples: [{ chineseText: "请回到你的工位。", pinyinText: "Qǐng huídào nǐ de gōngwèi.", meaningVi: "Vui lòng quay lại vị trí làm việc của bạn." }],
          },
          {
            simplified: "食堂", pinyin: "shítáng", meaningVi: "nhà ăn, căng tin", partOfSpeech: "noun", hskLevel: "HSK1",
            examples: [{ chineseText: "十二点去食堂吃午饭。", pinyinText: "Shí'èr diǎn qù shítáng chī wǔfàn.", meaningVi: "12 giờ đi căng tin ăn cơm trưa." }],
          },
          {
            simplified: "办公室", pinyin: "bàngōngshì", meaningVi: "văn phòng", partOfSpeech: "noun", hskLevel: "HSK1",
            examples: [{ chineseText: "工程师在办公室里。", pinyinText: "Gōngchéngshī zài bàngōngshì lǐ.", meaningVi: "Kỹ sư đang ở trong văn phòng." }],
          },
        ],
        exercises: [
          {
            exerciseType: "MULTIPLE_CHOICE",
            prompt: "Từ nào có nghĩa là 'Kho vật tư / Kho hàng'?",
            explanationVi: "仓库 (cāngkù) nghĩa là kho hàng / kho linh kiện.",
            orderIndex: 1,
            options: [
              { content: "仓库 (cāngkù)", isCorrect: true, orderIndex: 1 },
              { content: "食堂 (shítáng)", isCorrect: false, orderIndex: 2 },
              { content: "工位 (gōngwèi)", isCorrect: false, orderIndex: 3 },
              { content: "洗手间 (xǐshǒujiān)", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "LISTENING_CHOICE",
            prompt: "Nghe câu sau và chọn nghĩa đúng: 「请大家回到自己的工位。」",
            explanationVi: "回到 (quay lại) + 自己的工位 (vị trí làm việc của mình).",
            orderIndex: 2,
            options: [
              { content: "Mời mọi người quay lại vị trí làm việc của mình.", isCorrect: true, orderIndex: 1 },
              { content: "Mời mọi người xuống căng tin ăn cơm.", isCorrect: false, orderIndex: 2 },
              { content: "Mời mọi người ra kho kiểm kê hàng.", isCorrect: false, orderIndex: 3 },
              { content: "Mời mọi người lên văn phòng họp.", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "CLOZE",
            prompt: "Điền từ: 我在二号 _____ 的 A 产线工作。(Tôi làm ở dây chuyền A của phân xưởng số 2.)",
            explanationVi: "车间 (chējiān) là phân xưởng.",
            orderIndex: 3,
            options: [
              { content: "车间", isCorrect: true, orderIndex: 1 },
              { content: "食堂", isCorrect: false, orderIndex: 2 },
              { content: "工牌", isCorrect: false, orderIndex: 3 },
              { content: "请假", isCorrect: false, orderIndex: 4 },
            ],
          },
        ],
      },
    ],
  },
  {
    code: "FAC_HSK1_M2",
    title: "Module Công xưởng 2 — Công cụ cầm tay & Thao tác cơ bản (Ngày 18–25)",
    description: "Gọi tên các dụng cụ sản xuất điện tử (tua-vít, nhíp, mỏ hàn, khay đựng) và các động từ thao tác trên chuyền.",
    orderIndex: 4,
    lessons: [
      {
        code: "L_FAC_03",
        title: "Ngày 18–21: Dụng cụ thao tác & Khay đựng (螺丝刀、镊子、烙铁)",
        description: "Nhận biết dụng cụ cầm tay hằng ngày trên bàn thao tác lắp ráp linh kiện.",
        estimatedMinutes: 20,
        orderIndex: 1,
        isUnlockedDefault: false,
        sections: [
          {
            title: "Từ vựng Dụng cụ & Đồ dùng trên bàn thao tác",
            sectionType: "VOCABULARY",
            orderIndex: 1,
            contentJson: JSON.stringify({
              vocabList: [
                { hanzi: "螺丝刀", pinyin: "luósīdāo", meaning: "tua-vít", note: "螺丝 (ốc vít) + 刀 (dao/dụng cụ)" },
                { hanzi: "电批", pinyin: "diànpī", meaning: "súng bắn vít điện", note: "Dùng cực nhiều trên chuyền lắp ráp" },
                { hanzi: "镊子", pinyin: "nièzi", meaning: "nhíp gắp linh kiện", note: "Dùng gắp IC, điện trở nhỏ" },
                { hanzi: "烙铁", pinyin: "làotiě", meaning: "mỏ hàn", note: "电烙铁 (mỏ hàn điện)" },
                { hanzi: "钳子", pinyin: "qiánzi", meaning: "kìm", note: "斜口钳 (kìm cắt chân linh kiện)" },
                { hanzi: "胶带", pinyin: "jiāodài", meaning: "băng dính / băng keo", note: "高温胶带 (băng dính chịu nhiệt)" },
                { hanzi: "料盘", pinyin: "liàopán", meaning: "khay đựng linh kiện", note: "料 (vật liệu) + 盘 (khay/đĩa)" },
                { hanzi: "周转箱", pinyin: "zhōuzhuǎnxiāng", meaning: "thùng nhựa luân chuyển hàng", note: "Thùng đựng bán thành phẩm giữa các công đoạn" },
              ],
            }),
          },
          {
            title: "Hội thoại: Mượn dụng cụ và lấy khay linh kiện",
            sectionType: "DIALOGUE",
            orderIndex: 2,
            contentJson: JSON.stringify({
              lines: [
                { speaker: "Công nhân A", hanzi: "请把那个镊子和电批递给我一下。", pinyin: "Qǐng bǎ nàge nièzi hé diànpī dì gěi wǒ yíxià.", meaning: "Làm ơn đưa giúp tôi cái nhíp và súng bắn vít điện kia với." },
                { speaker: "Công nhân B", hanzi: "给你。这个料盘已经空了，需要换新的吗？", pinyin: "Gěi nǐ. Zhège liàopán yǐjīng kōng le, xūyào huàn xīn de ma?", meaning: "Đây nhé. Khay linh kiện này hết rồi, có cần đổi khay mới không?" },
                { speaker: "Công nhân A", hanzi: "要，帮我拿一盘新的电阻过来。", pinyin: "Yào, bāng wǒ ná yì pán xīn de diànzǔ guòlái.", meaning: "Có, lấy giúp tôi một khay điện trở mới qua đây nhé." },
              ],
            }),
          },
        ],
        vocabularies: [
          {
            simplified: "螺丝刀", pinyin: "luósīdāo", meaningVi: "tua-vít", partOfSpeech: "noun", hskLevel: "HSK1",
            examples: [{ chineseText: "用螺丝刀把外壳拧紧。", pinyinText: "Yòng luósīdāo bǎ wàiké níngjǐn.", meaningVi: "Dùng tua-vít vặn chặt vỏ ngoài lại." }],
          },
          {
            simplified: "电批", pinyin: "diànpī", meaningVi: "súng bắn vít điện", partOfSpeech: "noun", hskLevel: "HSK1",
            examples: [{ chineseText: "这个电批的扭力太小了。", pinyinText: "Zhège diànpī de niǔlì tài xiǎo le.", meaningVi: "Lực siết của súng bắn vít điện này nhỏ quá." }],
          },
          {
            simplified: "镊子", pinyin: "nièzi", meaningVi: "nhíp gắp linh kiện", partOfSpeech: "noun", hskLevel: "HSK1",
            examples: [{ chineseText: "用防静电镊子夹芯片。", pinyinText: "Yòng fáng jìngdiàn nièzi jiā xīnpiàn.", meaningVi: "Dùng nhíp chống tĩnh điện gắp chip." }],
          },
          {
            simplified: "烙铁", pinyin: "làotiě", meaningVi: "mỏ hàn", partOfSpeech: "noun", hskLevel: "HSK1",
            examples: [{ chineseText: "下班前记得关掉烙铁电源。", pinyinText: "Xiàbān qián jìde guāndiào làotiě diànyuán.", meaningVi: "Trước khi tan ca nhớ tắt nguồn mỏ hàn." }],
          },
          {
            simplified: "胶带", pinyin: "jiāodài", meaningVi: "băng dính, băng keo", partOfSpeech: "noun", hskLevel: "HSK1",
            examples: [{ chineseText: "用胶带封好箱子。", pinyinText: "Yòng jiāodài fēnghǎo xiāngzi.", meaningVi: "Dùng băng dính dán kín thùng lại." }],
          },
          {
            simplified: "料盘", pinyin: "liàopán", meaningVi: "khay đựng linh kiện", partOfSpeech: "noun", hskLevel: "HSK1",
            examples: [{ chineseText: "料盘里的零件不多了。", pinyinText: "Liàopán lǐ de língjiàn bù duō le.", meaningVi: "Linh kiện trong khay không còn nhiều nữa." }],
          },
        ],
        exercises: [
          {
            exerciseType: "MULTIPLE_CHOICE",
            prompt: "Dụng cụ nào dùng để gắp linh kiện nhỏ trên bo mạch?",
            explanationVi: "镊子 (nièzi) là cái nhíp.",
            orderIndex: 1,
            options: [
              { content: "镊子 (nièzi)", isCorrect: true, orderIndex: 1 },
              { content: "胶带 (jiāodài)", isCorrect: false, orderIndex: 2 },
              { content: "周转箱 (zhōuzhuǎnxiāng)", isCorrect: false, orderIndex: 3 },
              { content: "工牌 (gōngpái)", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "LISTENING_CHOICE",
            prompt: "Nghe câu sau và chọn nghĩa đúng: 「下班前记得关掉烙铁。」",
            explanationVi: "关掉 (tắt) + 烙铁 (mỏ hàn).",
            orderIndex: 2,
            options: [
              { content: "Trước khi tan ca nhớ tắt mỏ hàn.", isCorrect: true, orderIndex: 1 },
              { content: "Trước khi vào ca nhớ lau bàn thao tác.", isCorrect: false, orderIndex: 2 },
              { content: "Khi tăng ca nhớ thay khay linh kiện.", isCorrect: false, orderIndex: 3 },
              { content: "Đừng quên mang băng dính ra kho.", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "CLOZE",
            prompt: "Điền từ: 请给我一把 _____，我要拧螺丝。(Đưa cho tôi một cái tua-vít, tôi cần vặn ốc.)",
            explanationVi: "螺丝刀 (luósīdāo) là tua-vít.",
            orderIndex: 3,
            options: [
              { content: "螺丝刀", isCorrect: true, orderIndex: 1 },
              { content: "料盘", isCorrect: false, orderIndex: 2 },
              { content: "食堂", isCorrect: false, orderIndex: 3 },
              { content: "夜班", isCorrect: false, orderIndex: 4 },
            ],
          },
        ],
      },
    ],
  },
];

export const FACTORY_HSK2_MODULES: SeedModuleInput[] = [
  {
    code: "FAC_HSK2_M1",
    title: "Module Công xưởng 3 — Linh kiện Điện tử & Vật tư (Ngày 26–30)",
    description: "Từ vựng chuyên ngành linh kiện điện tử: điện trở, tụ điện, IC/chip, bo mạch PCB, đầu nối, dây cáp và đơn vị đếm vật tư.",
    orderIndex: 2,
    lessons: [
      {
        code: "L_FAC_04",
        title: "Ngày 26–30: Linh kiện điện tử cốt lõi (电阻、电容、芯片、电路板)",
        description: "Nắm chắc tên gọi 10 loại linh kiện phổ biến nhất trong nhà máy điện tử và cách gọi số lượng lô hàng.",
        estimatedMinutes: 25,
        orderIndex: 1,
        isUnlockedDefault: false,
        sections: [
          {
            title: "Bảng từ vựng Linh kiện Điện tử (电子元器件)",
            sectionType: "VOCABULARY",
            orderIndex: 1,
            contentJson: JSON.stringify({
              vocabList: [
                { hanzi: "电子元器件", pinyin: "diànzǐ yuánqìjiàn", meaning: "linh kiện điện tử", note: "Tên gọi chung cho toàn bộ linh kiện" },
                { hanzi: "电路板", pinyin: "diànlùbǎn", meaning: "bo mạch điện tử (PCB)", note: "Thường gọi tắt là PCB板 hoặc 板子" },
                { hanzi: "芯片", pinyin: "xīnpiàn", meaning: "chip / vi mạch IC", note: "Hoặc gọi là IC" },
                { hanzi: "电阻", pinyin: "diànzǔ", meaning: "điện trở", note: "贴片电阻 (điện trở dán SMD)" },
                { hanzi: "电容", pinyin: "diànróng", meaning: "tụ điện", note: "贴片电容 (tụ dán)" },
                { hanzi: "连接器", pinyin: "liánjiēqì", meaning: "đầu nối / connector", note: "Cổng kết nối trên bo mạch" },
                { hanzi: "排线", pinyin: "páixiàn", meaning: "dây cáp dẹt / cáp tín hiệu", note: "Cắm kết nối màn hình, bo mạch" },
                { hanzi: "外壳", pinyin: "wàiké", meaning: "vỏ ngoài (nhựa / kim loại)", note: "外 (ngoài) + 壳 (vỏ)" },
                { hanzi: "电池", pinyin: "diànchí", meaning: "pin / ắc quy", note: "锂电池 (pin lithium)" },
                { hanzi: "螺丝", pinyin: "luósī", meaning: "ốc vít", note: "Lượng từ: 颗 (kē - con/cái)" },
              ],
            }),
          },
          {
            title: "Hội thoại thực chiến: Kiểm tra vật tư trước khi chạy chuyền",
            sectionType: "DIALOGUE",
            orderIndex: 2,
            contentJson: JSON.stringify({
              lines: [
                { speaker: "Kỹ thuật viên", hanzi: "这批电路板的芯片和电阻都准备好了吗？", pinyin: "Zhè pī diànlùbǎn de xīnpiàn hé diànzǔ dōu zhǔnbèi hǎo le ma?", meaning: "Chip và điện trở của lô bo mạch này đã chuẩn bị xong hết chưa?" },
                { speaker: "Tổ trưởng", hanzi: "芯片够了，但是这种电容还差两卷。", pinyin: "Xīnpiàn gòu le, dànshì zhè zhǒng diànróng hái chà liǎng juǎn.", meaning: "Chip đủ rồi, nhưng loại tụ điện này còn thiếu 2 cuộn." },
                { speaker: "Kỹ thuật viên", hanzi: "那你赶紧开领料单去仓库领，别影响开机。", pinyin: "Nà nǐ gǎnjǐn kāi lǐngliàodān qù cāngkù lǐng, bié yǐngxiǎng kāijī.", meaning: "Vậy anh mau viết phiếu lĩnh liệu ra kho lĩnh đi, đừng để ảnh hưởng việc bật máy chạy chuyền." },
              ],
            }),
          },
        ],
        vocabularies: [
          {
            simplified: "电路板", pinyin: "diànlùbǎn", meaningVi: "bo mạch điện tử (PCB)", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "这块电路板有点变形。", pinyinText: "Zhè kuài diànlùbǎn yǒudiǎn biànxíng.", meaningVi: "Tấm bo mạch này hơi bị cong vênh." }],
          },
          {
            simplified: "芯片", pinyin: "xīnpiàn", meaningVi: "chip, vi mạch IC", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "安装芯片时要注意方向。", pinyinText: "Ānzhuāng xīnpiàn shí yào zhùyì fāngxiàng.", meaningVi: "Khi lắp chip phải chú ý hướng cực." }],
          },
          {
            simplified: "电阻", pinyin: "diànzǔ", meaningVi: "điện trở", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "这卷电阻的阻值是多少？", pinyinText: "Zhè juǎn diànzǔ de zǔzhí shì duōshao?", meaningVi: "Giá trị điện trở của cuộn này là bao nhiêu?" }],
          },
          {
            simplified: "电容", pinyin: "diànróng", meaningVi: "tụ điện", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "这里漏焊了一颗电容。", pinyinText: "Zhèlǐ lòuhàn le yì kē diànróng.", meaningVi: "Chỗ này bị thiếu hàn một con tụ điện." }],
          },
          {
            simplified: "连接器", pinyin: "liánjiēqì", meaningVi: "đầu nối, giắc cắm (connector)", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "连接器的针脚不能歪。", pinyinText: "Liánjiēqì de zhēnjiǎo bù néng wāi.", meaningVi: "Chân của đầu nối không được bị cong." }],
          },
          {
            simplified: "排线", pinyin: "páixiàn", meaningVi: "cáp dẹt, dây cáp tín hiệu", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "请把排线插紧。", pinyinText: "Qǐng bǎ páixiàn chājǐn.", meaningVi: "Vui lòng cắm chặt dây cáp dẹt vào." }],
          },
          {
            simplified: "外壳", pinyin: "wàiké", meaningVi: "vỏ ngoài", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "外壳表面有划伤。", pinyinText: "Wàiké biǎomiàn yǒu huáshāng.", meaningVi: "Bề mặt vỏ ngoài có vết trầy xước." }],
          },
          {
            simplified: "螺丝", pinyin: "luósī", meaningVi: "ốc vít", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "每台机器需要四颗螺丝。", pinyinText: "Měi tái jīqì xūyào sì kē luósī.", meaningVi: "Mỗi máy cần 4 con ốc vít." }],
          },
        ],
        exercises: [
          {
            exerciseType: "MULTIPLE_CHOICE",
            prompt: "Trong nhà máy điện tử, 'Bo mạch (PCB)' tiếng Trung là gì?",
            explanationVi: "电路板 (diànlùbǎn) là bo mạch điện tử.",
            orderIndex: 1,
            options: [
              { content: "电路板 (diànlùbǎn)", isCorrect: true, orderIndex: 1 },
              { content: "连接器 (liánjiēqì)", isCorrect: false, orderIndex: 2 },
              { content: "外壳 (wàiké)", isCorrect: false, orderIndex: 3 },
              { content: "排线 (páixiàn)", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "CLOZE",
            prompt: "Điền từ: 这块板子上少了一颗 _____。(Trên bo mạch này bị thiếu một con tụ điện.)",
            explanationVi: "电容 (diànróng) là tụ điện.",
            orderIndex: 2,
            options: [
              { content: "电容", isCorrect: true, orderIndex: 1 },
              { content: "食堂", isCorrect: false, orderIndex: 2 },
              { content: "加班", isCorrect: false, orderIndex: 3 },
              { content: "工牌", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "LISTENING_CHOICE",
            prompt: "Nghe và chọn nghĩa đúng: 「安装芯片时要注意方向。」",
            explanationVi: "安装 (lắp đặt) + 芯片 (chip) + 注意方向 (chú ý chiều/hướng).",
            orderIndex: 3,
            options: [
              { content: "Khi lắp chip phải chú ý hướng cực.", isCorrect: true, orderIndex: 1 },
              { content: "Khi đóng gói phải dán tem mã vạch.", isCorrect: false, orderIndex: 2 },
              { content: "Khi cắm cáp phải kiểm tra điện áp.", isCorrect: false, orderIndex: 3 },
              { content: "Khi vặn ốc phải dùng súng bắn vít.", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "SENTENCE_ORDER",
            prompt: "Sắp xếp câu: 「Vui lòng cắm chặt dây cáp dẹt」",
            explanationVi: "Cấu trúc câu chữ 把: 请 + 把 + 排线 + 插紧。",
            orderIndex: 4,
            options: [
              { content: "请 | 把 | 排线 | 插紧", isCorrect: true, orderIndex: 1 },
              { content: "把 | 请 | 插紧 | 排线", isCorrect: false, orderIndex: 2 },
              { content: "排线 | 请 | 把 | 插紧", isCorrect: false, orderIndex: 3 },
              { content: "请 | 插紧 | 把 | 排线", isCorrect: false, orderIndex: 4 },
            ],
          },
        ],
      },
    ],
  },
  {
    code: "FAC_HSK2_M2",
    title: "Module Công xưởng 4 — Dây chuyền SMT, Lắp ráp & QC Kiểm hàng (Ngày 31–40)",
    description: "Vận hành máy SMT, báo thiếu liệu, dừng chuyền và nhận diện toàn bộ các lỗi chất lượng (OK/NG, hàn giả, đoản mạch, lệch linh kiện).",
    orderIndex: 3,
    lessons: [
      {
        code: "L_FAC_05",
        title: "Ngày 31–35: Dây chuyền SMT & Vận hành máy (贴片机、缺料、停线)",
        description: "Giao tiếp khi máy gặp sự cố, báo thiếu vật tư lên chuyền, đổi mã hàng và đọc hướng dẫn công việc SOP.",
        estimatedMinutes: 25,
        orderIndex: 1,
        isUnlockedDefault: false,
        sections: [
          {
            title: "Từ vựng Vận hành Dây chuyền & Máy SMT",
            sectionType: "VOCABULARY",
            orderIndex: 1,
            contentJson: JSON.stringify({
              vocabList: [
                { hanzi: "贴片机", pinyin: "tiēpiànjī", meaning: "máy dán linh kiện SMT", note: "贴片 (dán linh kiện bề mặt) + 机 (máy)" },
                { hanzi: "回流焊", pinyin: "huíliúhàn", meaning: "lò hàn nhiệt (Reflow)", note: "Công đoạn nung chảy kem hàn" },
                { hanzi: "作业指导书", pinyin: "zuòyè zhǐdǎoshū", meaning: "bảng hướng dẫn thao tác (SOP)", note: "Treo ngay trước mỗi vị trí làm việc" },
                { hanzi: "开机", pinyin: "kāijī", meaning: "mở máy / khởi động máy", note: "Ngược: 关机 (tắt máy)" },
                { hanzi: "停线", pinyin: "tíngxiàn", meaning: "dừng chuyền", note: "Sự cố nghiêm trọng mới dừng chuyền" },
                { hanzi: "换线", pinyin: "huànxiàn", meaning: "chuyển đổi mã hàng trên chuyền", note: "换 (đổi) + 线 (chuyền)" },
                { hanzi: "缺料", pinyin: "quēliào", meaning: "thiếu liệu / hết linh kiện", note: "Báo ngay cho tiếp liệu (备料员)" },
                { hanzi: "上料", pinyin: "shàngliào", meaning: "cấp liệu / nạp linh kiện vào máy", note: "Gắn cuộn linh kiện vào feeder" },
                { hanzi: "工序", pinyin: "gōngxù", meaning: "công đoạn sản xuất", note: "上一道工序 (công đoạn trước)" },
              ],
            }),
          },
          {
            title: "Hội thoại: Báo thiếu liệu và máy báo lỗi",
            sectionType: "DIALOGUE",
            orderIndex: 2,
            contentJson: JSON.stringify({
              lines: [
                { speaker: "Công nhân", hanzi: "组长，二号贴片机报警了，好像是缺料！", pinyin: "Zǔzhǎng, èr hào tiēpiànjī bàojǐng le, hǎoxiàng shì quēliào!", meaning: "Tổ trưởng ơi, máy dán linh kiện số 2 báo lỗi rồi, hình như là hết liệu!" },
                { speaker: "Tổ trưởng", hanzi: "哪一种料？我马上叫备料员来上料。", pinyin: "Nǎ yì zhǒng liào? Wǒ mǎshàng jiào bèiliàoyuán lái shàngliào.", meaning: "Loại liệu nào thế? Tôi gọi nhân viên tiếp liệu qua nạp liệu ngay." },
                { speaker: "Công nhân", hanzi: "10K 的电阻用完了，如果不马上补，就要停线了。", pinyin: "10K de diànzǔ yòngwán le, rúguǒ bù mǎshàng bǔ, jiù yào tíngxiàn le.", meaning: "Điện trở 10K dùng hết rồi, nếu không bù ngay là phải dừng chuyền đấy ạ." },
              ],
            }),
          },
        ],
        vocabularies: [
          {
            simplified: "贴片机", pinyin: "tiēpiànjī", meaningVi: "máy dán linh kiện SMT", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "贴片机卡料了，请技术员来看一下。", pinyinText: "Tiēpiànjī kǎliào le, qǐng jìshùyuán lái kàn yíxià.", meaningVi: "Máy dán linh kiện bị kẹt liệu rồi, nhờ kỹ thuật viên qua xem giúp." }],
          },
          {
            simplified: "缺料", pinyin: "quēliào", meaningVi: "thiếu liệu, hết vật tư", partOfSpeech: "verb", hskLevel: "HSK2",
            examples: [{ chineseText: "A线现在缺料，快去补料。", pinyinText: "A xiàn xiànzài quēliào, kuài qù bǔliào.", meaningVi: "Chuyền A đang thiếu liệu, mau đi bù liệu." }],
          },
          {
            simplified: "上料", pinyin: "shàngliào", meaningVi: "nạp liệu, cấp liệu vào máy", partOfSpeech: "verb", hskLevel: "HSK2",
            examples: [{ chineseText: "上料前必须核对料号。", pinyinText: "Shàngliào qián bìxū héduì liàohào.", meaningVi: "Trước khi nạp liệu bắt buộc phải đối chiếu mã liệu." }],
          },
          {
            simplified: "停线", pinyin: "tíngxiàn", meaningVi: "dừng chuyền sản xuất", partOfSpeech: "verb", hskLevel: "HSK2",
            examples: [{ chineseText: "品质异常，先停线检查。", pinyinText: "Pǐnzhì yìcháng, xiān tíngxiàn jiǎnchá.", meaningVi: "Chất lượng bất thường, tạm dừng chuyền kiểm tra trước." }],
          },
          {
            simplified: "换线", pinyin: "huànxiàn", meaningVi: "đổi mã hàng / chuyển chuyền", partOfSpeech: "verb", hskLevel: "HSK2",
            examples: [{ chineseText: "下午两点我们要换线做新产品。", pinyinText: "Xiàwǔ liǎng diǎn wǒmen yào huànxiàn zuò xīn chǎnpǐn.", meaningVi: "2 giờ chiều chúng ta phải đổi chuyền làm sản phẩm mới." }],
          },
          {
            simplified: "作业指导书", pinyin: "zuòyè zhǐdǎoshū", meaningVi: "bảng hướng dẫn thao tác (SOP)", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "请严格按照作业指导书操作。", pinyinText: "Qǐng yángé ànzhào zuòyè zhǐdǎoshū cāozuò.", meaningVi: "Vui lòng thao tác nghiêm ngặt theo bảng hướng dẫn SOP." }],
          },
        ],
        exercises: [
          {
            exerciseType: "CLOZE",
            prompt: "Điền từ: 上料前必须核对 _____，不能上错料。(Trước khi nạp liệu phải đối chiếu mã liệu.)",
            explanationVi: "料号 (liàohào) là mã vật tư/linh kiện, kết hợp với 缺料/上料.",
            orderIndex: 1,
            options: [
              { content: "料号", isCorrect: true, orderIndex: 1 },
              { content: "食堂", isCorrect: false, orderIndex: 2 },
              { content: "请假", isCorrect: false, orderIndex: 3 },
              { content: "白班", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "MULTIPLE_CHOICE",
            prompt: "Từ '停线 (tíngxiàn)' có nghĩa là gì?",
            explanationVi: "停 (dừng) + 线 (dây chuyền) = dừng chuyền.",
            orderIndex: 2,
            options: [
              { content: "Dừng dây chuyền sản xuất", isCorrect: true, orderIndex: 1 },
              { content: "Chuyển đổi mã hàng", isCorrect: false, orderIndex: 2 },
              { content: "Nạp thêm nguyên liệu", isCorrect: false, orderIndex: 3 },
              { content: "Bật máy khởi động", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "LISTENING_CHOICE",
            prompt: "Nghe câu sau và chọn nghĩa đúng: 「请严格按照作业指导书操作。」",
            explanationVi: "严格按照 (tuân thủ nghiêm ngặt theo) + 作业指导书 (SOP) + 操作 (thao tác).",
            orderIndex: 3,
            options: [
              { content: "Vui lòng thao tác nghiêm ngặt theo bảng hướng dẫn SOP.", isCorrect: true, orderIndex: 1 },
              { content: "Vui lòng mang máy dán linh kiện đi bảo trì.", isCorrect: false, orderIndex: 2 },
              { content: "Vui lòng kiểm tra lại nhiệt độ lò hàn.", isCorrect: false, orderIndex: 3 },
              { content: "Vui lòng ghi chép số lượng hàng hỏng vào sổ.", isCorrect: false, orderIndex: 4 },
            ],
          },
        ],
      },
      {
        code: "L_FAC_06",
        title: "Ngày 36–40: Kiểm tra chất lượng QC & Lỗi điện tử (良品、不良品、虚焊)",
        description: "Phân biệt hàng OK/NG, báo cáo các lỗi hàn, lỗi linh kiện và xử lý hàng làm lại (rework).",
        estimatedMinutes: 25,
        orderIndex: 2,
        isUnlockedDefault: false,
        sections: [
          {
            title: "Từ vựng QC & Các lỗi thường gặp trong Điện tử",
            sectionType: "VOCABULARY",
            orderIndex: 1,
            contentJson: JSON.stringify({
              vocabList: [
                { hanzi: "良品", pinyin: "liángpǐn", meaning: "hàng đạt chuẩn (OK)", note: "放进绿色周转箱 (Cho vào thùng xanh)" },
                { hanzi: "不良品", pinyin: "bùliángpǐn", meaning: "hàng lỗi (NG)", note: "放进红色不良品盒 (Cho vào hộp đỏ)" },
                { hanzi: "返工", pinyin: "fǎngōng", meaning: "làm lại / sửa lại (Rework)", note: "Sửa hàng lỗi thành hàng đạt" },
                { hanzi: "报废", pinyin: "bàofèi", meaning: "bỏ đi / phế phẩm (Scrap)", note: "Không thể sửa chữa được nữa" },
                { hanzi: "虚焊", pinyin: "xūhàn", meaning: "hàn giả / hở mối hàn", note: "Lỗi cực hay gặp ở chân IC, tụ" },
                { hanzi: "短路", pinyin: "duǎnlù", meaning: "đoản mạch / chập mạch (hoặc 连锡 dính thiếc)", note: "Chân linh kiện bị chạm nhau" },
                { hanzi: "偏移", pinyin: "piānyí", meaning: "lệch vị trí linh kiện", note: "Linh kiện dán không đúng tâm pad" },
                { hanzi: "漏件", pinyin: "lòujiàn", meaning: "thiếu linh kiện", note: "漏 (sót/thiếu) + 件 (linh kiện)" },
                { hanzi: "划伤", pinyin: "huáshāng", meaning: "trầy xước bề mặt", note: "Thường kiểm tra trên vỏ, màn hình" },
                { hanzi: "标签", pinyin: "biāoqiān", meaning: "tem nhãn / mã vạch (条形码)", note: "贴标签 (dán tem)" },
              ],
            }),
          },
          {
            title: "Hội thoại QC: Xác nhận lỗi NG trên bo mạch",
            sectionType: "DIALOGUE",
            orderIndex: 2,
            contentJson: JSON.stringify({
              lines: [
                { speaker: "QC", hanzi: "这几块板子是不良品，不能流到下一道工序。", pinyin: "Zhè jǐ kuài bǎnzi shì bùliángpǐn, bù néng liú dào xià yí dào gōngxù.", meaning: "Mấy tấm mạch này là hàng NG, không thể cho chảy sang công đoạn tiếp theo." },
                { speaker: "Tổ trưởng", hanzi: "主要是什么不良现象？", pinyin: "Zhǔyào shì shénme bùliáng xiànxiàng?", meaning: "Chủ yếu là hiện tượng lỗi gì thế?" },
                { speaker: "QC", hanzi: "有两块芯片虚焊，还有一块漏件和连锡。", pinyin: "Yǒu liǎng kuài xīnpiàn xūhàn, hái yǒu yí kuài lòujiàn hé liánxī.", meaning: "Có 2 tấm bị hở chân chip, còn 1 tấm bị thiếu linh kiện và dính thiếc." },
                { speaker: "Tổ trưởng", hanzi: "明白，我马上安排维修员返工，不要报废。", pinyin: "Míngbai, wǒ mǎshàng ānpái wéixiūyuán fǎngōng, búyào bàofèi.", meaning: "Rõ rồi, tôi sắp xếp thợ sửa chữa làm lại ngay, đừng bỏ phế phẩm." },
              ],
            }),
          },
        ],
        vocabularies: [
          {
            simplified: "良品", pinyin: "liángpǐn", meaningVi: "hàng đạt chuẩn (OK)", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "全检后把良品装进箱子里。", pinyinText: "Quánjiǎn hòu bǎ liángpǐn zhuāngjìn xiāngzi lǐ.", meaningVi: "Sau khi kiểm tra 100%, đóng hàng OK vào thùng." }],
          },
          {
            simplified: "不良品", pinyin: "bùliángpǐn", meaningVi: "hàng lỗi (NG)", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "不良品要做好标识并隔离。", pinyinText: "Bùliángpǐn yào zuòhǎo biāozhì bìng gélí.", meaningVi: "Hàng lỗi phải đánh dấu rõ ràng và cách ly." }],
          },
          {
            simplified: "返工", pinyin: "fǎngōng", meaningVi: "làm lại, sửa chữa lại (rework)", partOfSpeech: "verb", hskLevel: "HSK2",
            examples: [{ chineseText: "这批货需要全部返工。", pinyinText: "Zhè pī huò xūyào quánbù fǎngōng.", meaningVi: "Lô hàng này cần làm lại toàn bộ." }],
          },
          {
            simplified: "虚焊", pinyin: "xūhàn", meaningVi: "hàn giả, hở chân hàn", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "这里明显有虚焊现象。", pinyinText: "Zhèlǐ míngxiǎn yǒu xūhàn xiànxiàng.", meaningVi: "Chỗ này rõ ràng có hiện tượng hở mối hàn." }],
          },
          {
            simplified: "短路", pinyin: "duǎnlù", meaningVi: "đoản mạch, chập mạch", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "连锡会导致电路板短路。", pinyinText: "Liánxī huì dǎozhì diànlùbǎn duǎnlù.", meaningVi: "Dính thiếc sẽ dẫn đến chập mạch bo mạch." }],
          },
          {
            simplified: "漏件", pinyin: "lòujiàn", meaningVi: "thiếu linh kiện, sót linh kiện", partOfSpeech: "verb", hskLevel: "HSK2",
            examples: [{ chineseText: "AOI检测发现有漏件。", pinyinText: "AOI jiǎncè fāxiàn yǒu lòujiàn.", meaningVi: "Máy kiểm tra AOI phát hiện bị thiếu linh kiện." }],
          },
          {
            simplified: "划伤", pinyin: "huáshāng", meaningVi: "trầy xước", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "拿取产品时小心别划伤表面。", pinyinText: "Náqǔ chǎnpǐn shí xiǎoxīn bié huáshāng biǎomiàn.", meaningVi: "Khi cầm sản phẩm cẩn thận đừng làm trầy bề mặt." }],
          },
          {
            simplified: "标签", pinyin: "biāoqiān", meaningVi: "tem nhãn", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "标签不能贴歪了。", pinyinText: "Biāoqiān bù néng tiēwāi le.", meaningVi: "Tem nhãn không được dán lệch." }],
          },
        ],
        exercises: [
          {
            exerciseType: "MULTIPLE_CHOICE",
            prompt: "Lỗi 'Hàn giả / Hở mối hàn' tiếng Trung gọi là gì?",
            explanationVi: "虚焊 (xūhàn) là lỗi mối hàn tiếp xúc kém / hở chân.",
            orderIndex: 1,
            options: [
              { content: "虚焊 (xūhàn)", isCorrect: true, orderIndex: 1 },
              { content: "划伤 (huáshāng)", isCorrect: false, orderIndex: 2 },
              { content: "标签 (biāoqiān)", isCorrect: false, orderIndex: 3 },
              { content: "良品 (liángpǐn)", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "CLOZE",
            prompt: "Điền từ: 这批产品有错误，需要安排 _____。(Lô hàng này có lỗi, cần sắp xếp làm lại.)",
            explanationVi: "返工 (fǎngōng) nghĩa là làm lại / sửa lại hàng lỗi.",
            orderIndex: 2,
            options: [
              { content: "返工", isCorrect: true, orderIndex: 1 },
              { content: "打卡", isCorrect: false, orderIndex: 2 },
              { content: "请假", isCorrect: false, orderIndex: 3 },
              { content: "上料", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "LISTENING_CHOICE",
            prompt: "Nghe và chọn nghĩa đúng: 「不良品要做好标识并隔离。」",
            explanationVi: "不良品 (hàng lỗi NG) + 做好标识 (đánh dấu rõ) + 隔离 (cách ly).",
            orderIndex: 3,
            options: [
              { content: "Hàng lỗi phải đánh dấu rõ ràng và cách ly riêng.", isCorrect: true, orderIndex: 1 },
              { content: "Hàng đạt chuẩn phải đóng thùng xuất kho ngay.", isCorrect: false, orderIndex: 2 },
              { content: "Tem nhãn bị mờ phải in lại ngay lập tức.", isCorrect: false, orderIndex: 3 },
              { content: "Trước khi vặn ốc phải kiểm tra lực siết.", isCorrect: false, orderIndex: 4 },
            ],
          },
        ],
      },
    ],
  },
  {
    code: "FAC_HSK2_M3",
    title: "Module Công xưởng 5 — Kho bãi, An toàn ESD & 5S (Ngày 41–45)",
    description: "Quy định chống tĩnh điện phòng sạch (ESD), xuất nhập kho, kiểm kê và 5S tại nơi làm việc.",
    orderIndex: 4,
    lessons: [
      {
        code: "L_FAC_07",
        title: "Ngày 41–45: An toàn ESD, Kho & 5S (静电手环、入库、盘点)",
        description: "Nắm chắc quy định bắt buộc về vòng đeo tay tĩnh điện, trang phục phòng sạch và quy trình nhập xuất kho.",
        estimatedMinutes: 20,
        orderIndex: 1,
        isUnlockedDefault: false,
        sections: [
          {
            title: "Từ vựng An toàn Tĩnh điện (ESD) & Kho vận",
            sectionType: "VOCABULARY",
            orderIndex: 1,
            contentJson: JSON.stringify({
              vocabList: [
                { hanzi: "防静电", pinyin: "fáng jìngdiàn", meaning: "chống tĩnh điện (ESD)", note: "Rất quan trọng khi chạm vào PCB/IC" },
                { hanzi: "静电手环", pinyin: "jìngdiàn shǒuhuán", meaning: "vòng đeo tay chống tĩnh điện", note: "Phải đeo sát cổ tay khi làm việc" },
                { hanzi: "无尘服", pinyin: "wúchénfú", meaning: "quần áo phòng sạch", note: "无尘 (không bụi) + 服 (quần áo)" },
                { hanzi: "入库", pinyin: "rùkù", meaning: "nhập kho", note: "Thành phẩm kiểm OK xong sẽ 入库" },
                { hanzi: "出库", pinyin: "chūkù", meaning: "xuất kho", note: "Xuất hàng đi giao khách" },
                { hanzi: "盘点", pinyin: "pándiǎn", meaning: "kiểm kê kho / kiểm đếm số lượng", note: "Cuối tháng thường 盘点" },
                { hanzi: "合格证", pinyin: "hégézhèng", meaning: "tem / giấy chứng nhận đạt chuẩn", note: "Dán lên thùng thành phẩm" },
                { hanzi: "清理", pinyin: "qīnglǐ", meaning: "dọn dẹp / làm sạch (5S)", note: "Dọn gọn bàn thao tác trước khi tan ca" },
              ],
            }),
          },
          {
            title: "Hội thoại: Nhắc nhở ESD & Kiểm kê cuối ca",
            sectionType: "DIALOGUE",
            orderIndex: 2,
            contentJson: JSON.stringify({
              lines: [
                { speaker: "IPQC", hanzi: "进入车间前请穿好无尘服，并测试静电手环。", pinyin: "Jìnrù chējiān qián qǐng chuānhǎo wúchénfú, bìng cèshì jìngdiàn shǒuhuán.", meaning: "Trước khi vào xưởng hãy mặc chỉnh tề đồ phòng sạch và test vòng tay tĩnh điện." },
                { speaker: "Nhân viên", hanzi: "好的，我已经测试过了，绿灯亮了。", pinyin: "Hǎo de, wǒ yǐjīng cèshì guò le, lǜdēng liàng le.", meaning: "Vâng, tôi đã test rồi, đèn xanh sáng rồi ạ." },
                { speaker: "IPQC", hanzi: "很好。今天下班前还要盘点一下成品数量再入库。", pinyin: "Hěn hǎo. Jīntiān xiàbān qián hái yào pándiǎn yíxià chéngpǐn shùliàng zài rùkù.", meaning: "Rất tốt. Hôm nay trước khi tan ca còn phải kiểm kê lại số lượng thành phẩm rồi mới nhập kho nhé." },
              ],
            }),
          },
        ],
        vocabularies: [
          {
            simplified: "静电手环", pinyin: "jìngdiàn shǒuhuán", meaningVi: "vòng đeo tay chống tĩnh điện", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "拿电路板必须戴静电手环。", pinyinText: "Ná diànlùbǎn bìxū dài jìngdiàn shǒuhuán.", meaningVi: "Cầm bo mạch bắt buộc phải đeo vòng chống tĩnh điện." }],
          },
          {
            simplified: "无尘服", pinyin: "wúchénfú", meaningVi: "áo/đồ phòng sạch", partOfSpeech: "noun", hskLevel: "HSK2",
            examples: [{ chineseText: "进无尘室要穿无尘服。", pinyinText: "Jìn wúchénshì yào chuān wúchénfú.", meaningVi: "Vào phòng sạch phải mặc đồ phòng sạch." }],
          },
          {
            simplified: "入库", pinyin: "rùkù", meaningVi: "nhập kho", partOfSpeech: "verb", hskLevel: "HSK2",
            examples: [{ chineseText: "检验合格后才能入库。", pinyinText: "Jiǎnyàn hégé hòu cái néng rùkù.", meaningVi: "Kiểm tra đạt chuẩn xong mới được nhập kho." }],
          },
          {
            simplified: "出库", pinyin: "chūkù", meaningVi: "xuất kho", partOfSpeech: "verb", hskLevel: "HSK2",
            examples: [{ chineseText: "这批货明天早上出库。", pinyinText: "Zhè pī huò míngtiān zǎoshang chūkù.", meaningVi: "Lô hàng này sáng mai xuất kho." }],
          },
          {
            simplified: "盘点", pinyin: "pándiǎn", meaningVi: "kiểm kê kho, kiểm đếm", partOfSpeech: "verb", hskLevel: "HSK2",
            examples: [{ chineseText: "月底仓库要盘点物料。", pinyinText: "Yuèdǐ cāngkù yào pándiǎn wùliào.", meaningVi: "Cuối tháng kho phải kiểm kê vật tư." }],
          },
        ],
        exercises: [
          {
            exerciseType: "MULTIPLE_CHOICE",
            prompt: "Khi cầm vào bo mạch PCB để tránh hỏng chip do tĩnh điện, phải đeo gì?",
            explanationVi: "静电手环 (jìngdiàn shǒuhuán) là vòng đeo tay chống tĩnh điện.",
            orderIndex: 1,
            options: [
              { content: "静电手环 (jìngdiàn shǒuhuán)", isCorrect: true, orderIndex: 1 },
              { content: "合格证 (hégézhèng)", isCorrect: false, orderIndex: 2 },
              { content: "螺丝刀 (luósīdāo)", isCorrect: false, orderIndex: 3 },
              { content: "周转箱 (zhōuzhuǎnxiāng)", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "CLOZE",
            prompt: "Điền từ: 成品检验合格后，贴上合格证就可以 _____ 了。(Thành phẩm kiểm tra đạt chuẩn xong, dán tem đạt rồi là có thể nhập kho.)",
            explanationVi: "入库 (rùkù) nghĩa là nhập kho.",
            orderIndex: 2,
            options: [
              { content: "入库", isCorrect: true, orderIndex: 1 },
              { content: "停线", isCorrect: false, orderIndex: 2 },
              { content: "虚焊", isCorrect: false, orderIndex: 3 },
              { content: "请假", isCorrect: false, orderIndex: 4 },
            ],
          },
        ],
      },
    ],
  },
];

export const FACTORY_HSK3_MODULES: SeedModuleInput[] = [
  {
    code: "FAC_HSK3_M1",
    title: "Module Công xưởng 6 — Họp giao ban, Báo cáo sản lượng & Xử lý sự cố (Ngày 46–55)",
    description: "Giao tiếp cấp độ HSK 3 trong môi trường nhà máy: họp đầu ca (早会), báo cáo tỷ lệ đạt mục tiêu, phân tích nguyên nhân lỗi và đối sách cải thiện.",
    orderIndex: 1,
    lessons: [
      {
        code: "L_FAC_08",
        title: "Ngày 46–50: Họp đầu ca & Báo cáo sản lượng (早会、目标产量、达成率)",
        description: "Tự tin báo cáo số lượng đầu ra, tỷ lệ lỗi và lắng nghe chỉ đạo trong cuộc họp giao ban đầu ca.",
        estimatedMinutes: 25,
        orderIndex: 1,
        isUnlockedDefault: false,
        sections: [
          {
            title: "Từ vựng Họp giao ban & Báo cáo sản xuất",
            sectionType: "VOCABULARY",
            orderIndex: 1,
            contentJson: JSON.stringify({
              vocabList: [
                { hanzi: "早会", pinyin: "zǎohuì", meaning: "họp giao ban đầu ca sáng", note: "开早会 (họp đầu ca)" },
                { hanzi: "目标产量", pinyin: "mùbiāo chǎnliàng", meaning: "sản lượng mục tiêu", note: "Chỉ tiêu cần đạt trong ca" },
                { hanzi: "达成率", pinyin: "dáchénglǜ", meaning: "tỷ lệ hoàn thành mục tiêu", note: "达成 (đạt được) + 率 (tỷ lệ)" },
                { hanzi: "直通率", pinyin: "zhítōnglǜ", meaning: "tỷ lệ đạt ngay lần đầu (FPY)", note: "Chỉ số chất lượng cực quan trọng" },
                { hanzi: "确认样品", pinyin: "quèrèn yàngpǐn", meaning: "xác nhận mẫu chuẩn (Golden Sample)", note: "So sánh với hàng sản xuất hàng loạt" },
                { hanzi: "原因分析", pinyin: "yuányīn fēnxī", meaning: "phân tích nguyên nhân", note: "Dùng khi báo cáo sự cố" },
                { hanzi: "改善对策", pinyin: "gǎishàn duìcè", meaning: "biện pháp / đối sách cải thiện", note: "Cách khắc phục triệt để lỗi" },
                { hanzi: "交期", pinyin: "jiāoqī", meaning: "thời hạn giao hàng", note: "赶交期 (chạy kịp tiến độ giao hàng)" },
              ],
            }),
          },
          {
            title: "Hội thoại cấp quản lý: Họp đầu ca & Báo cáo",
            sectionType: "DIALOGUE",
            orderIndex: 2,
            contentJson: JSON.stringify({
              lines: [
                { speaker: "Chủ quản", hanzi: "开早会了！昨天A线的目标产量是一千台，达成率怎么样？", pinyin: "Kāi zǎohuì le! Zuótiān A xiàn de mùbiāo chǎnliàng shì yìqiān tái, dáchénglǜ zěnmeyàng?", meaning: "Họp đầu ca nào! Hôm qua sản lượng mục tiêu của chuyền A là 1000 máy, tỷ lệ đạt thế nào?" },
                { speaker: "Tổ trưởng", hanzi: "昨天实际完成了九百五十台，达成率百分之九十五。", pinyin: "Zuótiān shíjì wánchéng le jiǔbǎi wǔshí tái, dáchénglǜ bǎifēnzhī jiǔshíwǔ.", meaning: "Hôm qua thực tế hoàn thành 950 máy, tỷ lệ đạt 95% ạ." },
                { speaker: "Chủ quản", hanzi: "另外，不良率有没有下降？原因分析出来了吗？", pinyin: "Lìngwài, bùliánglǜ yǒu méiyǒu xiàjiàng? Yuányīn fēnxī chūlái le ma?", meaning: "Ngoài ra, tỷ lệ lỗi có giảm không? Đã phân tích ra nguyên nhân chưa?" },
                { speaker: "Tổ trưởng", hanzi: "已经查清楚了，是回流焊温度不稳定。我们已经采取了改善对策。", pinyin: "Yǐjīng cháchūlái le, shì huíliúhàn wēndù bù wěndìng. Wǒmen yǐjīng cǎiqǔ le gǎishàn duìcè.", meaning: "Đã kiểm tra rõ rồi ạ, là do nhiệt độ lò hàn không ổn định. Chúng tôi đã áp dụng biện pháp khắc phục rồi." },
              ],
            }),
          },
        ],
        vocabularies: [
          {
            simplified: "早会", pinyin: "zǎohuì", meaningVi: "họp đầu ca sáng", partOfSpeech: "noun", hskLevel: "HSK3",
            examples: [{ chineseText: "每天早上七点五十开早会。", pinyinText: "Měitiān zǎoshang qī diǎn wǔshí kāi zǎohuì.", meaningVi: "Mỗi sáng 7 giờ 50 họp đầu ca." }],
          },
          {
            simplified: "目标产量", pinyin: "mùbiāo chǎnliàng", meaningVi: "sản lượng mục tiêu", partOfSpeech: "noun", hskLevel: "HSK3",
            examples: [{ chineseText: "今天的目标产量是一千二百个。", pinyinText: "Jīntiān de mùbiāo chǎnliàng shì yìqiān èrbǎi gè.", meaningVi: "Sản lượng mục tiêu hôm nay là 1200 cái." }],
          },
          {
            simplified: "达成率", pinyin: "dáchénglǜ", meaningVi: "tỷ lệ hoàn thành mục tiêu", partOfSpeech: "noun", hskLevel: "HSK3",
            examples: [{ chineseText: "这个月我们的达成率很高。", pinyinText: "Zhège yuè wǒmen de dáchénglǜ hěn gāo.", meaningVi: "Tháng này tỷ lệ hoàn thành của chúng ta rất cao." }],
          },
          {
            simplified: "原因分析", pinyin: "yuányīn fēnxī", meaningVi: "phân tích nguyên nhân", partOfSpeech: "noun", hskLevel: "HSK3",
            examples: [{ chineseText: "请你写一份不良原因分析报告。", pinyinText: "Qǐng nǐ xiě yí fèn bùliáng yuányīn fēnxī bàogào.", meaningVi: "Phiền bạn viết một bản báo cáo phân tích nguyên nhân lỗi." }],
          },
          {
            simplified: "改善对策", pinyin: "gǎishàn duìcè", meaningVi: "biện pháp cải thiện, đối sách khắc phục", partOfSpeech: "noun", hskLevel: "HSK3",
            examples: [{ chineseText: "我们需要有效的改善对策。", pinyinText: "Wǒmen xūyào yǒuxiào de gǎishàn duìcè.", meaningVi: "Chúng ta cần đối sách cải thiện hiệu quả." }],
          },
          {
            simplified: "确认样品", pinyin: "quèrèn yàngpǐn", meaningVi: "xác nhận mẫu chuẩn", partOfSpeech: "verb", hskLevel: "HSK3",
            examples: [{ chineseText: "开机前要先找QC确认样品。", pinyinText: "Kāijī qián yào xiān zhǎo QC quèrèn yàngpǐn.", meaningVi: "Trước khi chạy máy phải tìm QC xác nhận mẫu chuẩn trước." }],
          },
        ],
        exercises: [
          {
            exerciseType: "MULTIPLE_CHOICE",
            prompt: "Cụm từ '达成率百分之九十五' có nghĩa là gì?",
            explanationVi: "达成率 (tỷ lệ đạt mục tiêu) + 百分之九十五 (95%).",
            orderIndex: 1,
            options: [
              { content: "Tỷ lệ hoàn thành mục tiêu đạt 95%", isCorrect: true, orderIndex: 1 },
              { content: "Tỷ lệ hàng lỗi lên tới 95%", isCorrect: false, orderIndex: 2 },
              { content: "Cần làm thêm 95 sản phẩm nữa", isCorrect: false, orderIndex: 3 },
              { content: "Có 95% nhân viên đi làm đúng giờ", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "CLOZE",
            prompt: "Điền từ: 开机生产前，必须先找工程和 QC _____。(Trước khi chạy máy sản xuất, bắt buộc phải tìm kỹ thuật và QC xác nhận mẫu chuẩn.)",
            explanationVi: "确认样品 (quèrèn yàngpǐn) là xác nhận mẫu chuẩn.",
            orderIndex: 2,
            options: [
              { content: "确认样品", isCorrect: true, orderIndex: 1 },
              { content: "开早会", isCorrect: false, orderIndex: 2 },
              { content: "盘点", isCorrect: false, orderIndex: 3 },
              { content: "打卡", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "LISTENING_CHOICE",
            prompt: "Nghe và chọn nghĩa đúng: 「已经查清楚了，是回流焊温度不稳定。」",
            explanationVi: "查清楚 (kiểm tra rõ) + 回流焊温度不稳定 (nhiệt độ lò hàn không ổn định).",
            orderIndex: 3,
            options: [
              { content: "Đã kiểm tra rõ rồi, là do nhiệt độ lò hàn không ổn định.", isCorrect: true, orderIndex: 1 },
              { content: "Đã kiểm kê xong rồi, trong kho không còn tụ điện nữa.", isCorrect: false, orderIndex: 2 },
              { content: "Đã báo tổ trưởng rồi, chiều nay sẽ đổi sang mã hàng mới.", isCorrect: false, orderIndex: 3 },
              { content: "Đã sửa xong máy rồi, bây giờ mọi người có thể tan ca.", isCorrect: false, orderIndex: 4 },
            ],
          },
        ],
      },
    ],
  },
];

export const FACTORY_HANZI_LIST = [
  { character: "电", pinyin: "diàn", strokeCount: 5, radical: "田", meaningVi: "điện (điện tử, điện trở, bo mạch)", strokes: "Sổ, Ngang gập, Ngang, Ngang, Sổ cong móc" },
  { character: "机", pinyin: "jī", strokeCount: 6, radical: "木", meaningVi: "máy móc (máy dán, khởi động máy)", strokes: "Ngang, Sổ, Phẩy, Chấm, Phẩy, Ngang gập cong móc" },
  { character: "线", pinyin: "xiàn", strokeCount: 8, radical: "纟", meaningVi: "dây chuyền, cáp (产线, 排线)", strokes: "Phẩy gập, Phẩy gập, Hất, Ngang, Ngang, Tà câu, Phẩy, Chấm" },
  { character: "板", pinyin: "bǎn", strokeCount: 8, radical: "木", meaningVi: "tấm, bảng, bo mạch (电路板)", strokes: "Ngang, Sổ, Phẩy, Chấm, Phẩy, Phẩy, Ngang phẩy, Mác" },
  { character: "工", pinyin: "gōng", strokeCount: 3, radical: "工", meaningVi: "công việc, công nhân (工位, 返工)", strokes: "Ngang, Sổ, Ngang" },
  { character: "班", pinyin: "bān", strokeCount: 10, radical: "王", meaningVi: "ca làm việc (上班, 加班, 夜班)", strokes: "Ngang, Ngang, Sổ, Hất, Chấm, Phẩy, Ngang, Ngang, Sổ, Ngang" },
  { character: "料", pinyin: "liào", strokeCount: 10, radical: "斗", meaningVi: "vật liệu, linh kiện (缺料, 上料)", strokes: "Chấm, Phẩy, Ngang, Sổ, Phẩy, Chấm, Chấm, Chấm, Ngang, Sổ" },
  { character: "品", pinyin: "pǐn", strokeCount: 9, radical: "口", meaningVi: "sản phẩm, phẩm chất (良品, 不良品)", strokes: "Sổ, Ngang gập, Ngang, Sổ, Ngang gập, Ngang, Sổ, Ngang gập, Ngang" },
  { character: "良", pinyin: "liáng", strokeCount: 7, radical: "艮", meaningVi: "tốt, đạt chuẩn (良品, 不良)", strokes: "Chấm, Ngang gập, Ngang, Ngang, Sổ hất, Phẩy, Mác" },
  { character: "产", pinyin: "chǎn", strokeCount: 6, radical: "立", meaningVi: "sản xuất, sản lượng (产量, 产线)", strokes: "Chấm, Ngang, Chấm, Phẩy, Ngang, Phẩy" },
  { character: "查", pinyin: "chá", strokeCount: 9, radical: "木", meaningVi: "kiểm tra, tra soát (检查)", strokes: "Ngang, Sổ, Phẩy, Chấm, Sổ, Ngang gập, Ngang, Ngang, Ngang" },
  { character: "检", pinyin: "jiǎn", strokeCount: 11, radical: "木", meaningVi: "kiểm nghiệm, kiểm hàng (检验, 全检)", strokes: "Ngang, Sổ, Phẩy, Chấm, Phẩy, Mác, Ngang, Chấm, Chấm, Phẩy, Ngang" },
  { character: "修", pinyin: "xiū", strokeCount: 9, radical: "亻", meaningVi: "sửa chữa, bảo trì (维修)", strokes: "Phẩy, Sổ, Sổ, Phẩy, Ngang phẩy, Mác, Phẩy, Phẩy, Phẩy" },
  { character: "错", pinyin: "cuò", strokeCount: 13, radical: "钅", meaningVi: "sai, lỗi (不错, 做错)", strokes: "Phẩy, Ngang, Ngang, Ngang, Sổ hất, Ngang, Sổ, Sổ, Ngang, Sổ, Ngang gập, Ngang, Ngang" },
  { character: "停", pinyin: "tíng", strokeCount: 11, radical: "亻", meaningVi: "dừng lại (停机, 停线)", strokes: "Phẩy, Sổ, Chấm, Ngang, Sổ, Ngang gập, Ngang, Chấm, Ngang móc, Ngang, Sổ móc" },
  { character: "货", pinyin: "huò", strokeCount: 8, radical: "贝", meaningVi: "hàng hóa (出货, 退货)", strokes: "Phẩy, Sổ, Phẩy, Sổ cong móc, Sổ, Ngang gập, Phẩy, Chấm" },
];
