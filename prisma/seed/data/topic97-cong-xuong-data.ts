import type { SeedModuleInput } from "./factory-electronics-data";

/**
 * Tích hợp lộ trình Giao tiếp Công xưởng (97) từ dự án D:\Tai_Lieu\Tieng_Trung
 * Chỉ bổ sung các bài học & nội dung mới, không trùng lặp với bài đã có.
 */

export const TOPIC97_HSK1_MODULES: SeedModuleInput[] = [
  {
    code: "T97_HSK1_M1",
    title: "Module Công xưởng (97) — Khẩu lệnh trên chuyền & Điểm danh nhân sự",
    description: "Tích hợp từ Buổi 1–3 giáo trình Công xưởng (97): khẩu lệnh phản ứng nhanh và từ vựng nhân sự ca kíp.",
    orderIndex: 6,
    lessons: [
      {
        code: "L_97_01",
        title: "Công xưởng (97) — Khẩu lệnh phản ứng nhanh trên chuyền",
        description: "Nắm chắc 11 khẩu lệnh thao tác và phản hồi tức thì khi làm việc cùng tổ trưởng và kỹ thuật.",
        estimatedMinutes: 15,
        orderIndex: 1,
        isUnlockedDefault: false,
        sections: [
          {
            title: "Khẩu lệnh & Phản hồi nhanh trên chuyền",
            sectionType: "VOCABULARY",
            orderIndex: 1,
            contentJson: JSON.stringify({
              vocabList: [
                { hanzi: "快一点", pinyin: "kuài yìdiǎn", meaning: "nhanh lên một chút" },
                { hanzi: "慢一点", pinyin: "màn yìdiǎn", meaning: "chậm lại một chút" },
                { hanzi: "等一下", pinyin: "děng yíxià", meaning: "đợi một chút" },
                { hanzi: "过来一下", pinyin: "guòlái yíxià", meaning: "qua đây một chút" },
                { hanzi: "马上处理", pinyin: "mǎshàng chǔlǐ", meaning: "xử lý ngay lập tức" },
                { hanzi: "没问题", pinyin: "méi wèntí", meaning: "không vấn đề gì" },
                { hanzi: "明白了吗", pinyin: "míngbai le ma", meaning: "đã hiểu chưa?" },
              ],
            }),
          },
          {
            title: "Hội thoại: Khẩu lệnh điều phối chuyền",
            sectionType: "DIALOGUE",
            orderIndex: 2,
            contentJson: JSON.stringify({
              lines: [
                { speaker: "Leader", hanzi: "大家快一点，这批货很急！", pinyin: "Dàjiā kuài yìdiǎn, zhè pī huò hěn jí!", meaning: "Mọi người nhanh lên chút nhé, lô hàng này rất gấp!" },
                { speaker: "OP", hanzi: "请再说一次，刚才机器太吵了。", pinyin: "Qǐng zài shuō yí cì, gāngcái jīqì tài chǎo le.", meaning: "Làm ơn nói lại lần nữa ạ, vừa nãy máy ồn quá." },
                { speaker: "Leader", hanzi: "听我安排，先不要动，等一下再开机。", pinyin: "Tīng wǒ ānpái, xiān búyào dòng, děng yíxià zài kāijī.", meaning: "Nghe theo sắp xếp của tôi, khoan hãy đụng vào, đợi chút nữa rồi mới bật máy." },
                { speaker: "OP", hanzi: "知道了！没问题！我马上处理。", pinyin: "Zhīdào le! Méi wèntí! Wǒ mǎshàng chǔlǐ.", meaning: "Biết rồi ạ! Không vấn đề gì! Tôi xử lý ngay." },
              ],
            }),
          },
        ],
        vocabularies: [],
        exercises: [
          {
            exerciseType: "LISTENING_CHOICE",
            prompt: "Nghe khẩu lệnh sau: 「听我安排，先不要动！」",
            explanationVi: "听我安排 (nghe theo sự sắp xếp của tôi) + 先不要动 (tạm thời đừng di chuyển/đụng vào).",
            orderIndex: 1,
            options: [
              { content: "Nghe theo sắp xếp của tôi, khoan hãy đụng vào!", isCorrect: true, orderIndex: 1 },
              { content: "Mau đi lấy liệu ở kho số 2!", isCorrect: false, orderIndex: 2 },
              { content: "Hôm nay tăng ca đến 8 giờ tối!", isCorrect: false, orderIndex: 3 },
              { content: "Đóng gói hàng đạt vào thùng carton!", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "CLOZE",
            prompt: "Điền từ: 没听清楚时，你可以说：「请 _____。」(Khi nghe chưa rõ, bạn nói: Làm ơn nói lại một lần nữa.)",
            explanationVi: "请再说一次 (Qǐng zài shuō yí cì) = Xin hãy nói lại lần nữa.",
            orderIndex: 2,
            options: [
              { content: "再说一次", isCorrect: true, orderIndex: 1 },
              { content: "快一点", isCorrect: false, orderIndex: 2 },
              { content: "等一下", isCorrect: false, orderIndex: 3 },
              { content: "先不要动", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "MULTIPLE_CHOICE",
            prompt: "Câu '我马上处理。' dùng để đáp lại khi nào?",
            explanationVi: "我马上处理 = Tôi xử lý ngay (dùng khi nhận lệnh từ cấp trên).",
            orderIndex: 3,
            options: [
              { content: "Khi nhận được yêu cầu xử lý sự cố/công việc gấp", isCorrect: true, orderIndex: 1 },
              { content: "Khi muốn xin nghỉ phép về quê", isCorrect: false, orderIndex: 2 },
              { content: "Khi hỏi giá cơm ở căng tin", isCorrect: false, orderIndex: 3 },
              { content: "Khi điểm danh cuối giờ", isCorrect: false, orderIndex: 4 },
            ],
          },
        ],
      },
      {
        code: "L_97_02",
        title: "Công xưởng (97) — Điểm danh, Nhân sự & Chi viện chuyền",
        description: "Từ vựng nhân sự nhà máy: chuyên cần, đi muộn, công nhân đa năng (Multi), chi viện chuyền.",
        estimatedMinutes: 20,
        orderIndex: 2,
        isUnlockedDefault: false,
        sections: [
          {
            title: "Từ vựng Điểm danh & Điều phối Nhân lực",
            sectionType: "VOCABULARY",
            orderIndex: 1,
            contentJson: JSON.stringify({
              vocabList: [
                { hanzi: "点名", pinyin: "diǎnmíng", meaning: "điểm danh" },
                { hanzi: "出勤", pinyin: "chūqín", meaning: "đi làm / chuyên cần" },
                { hanzi: "迟到", pinyin: "chídào", meaning: "đi muộn" },
                { hanzi: "旷工", pinyin: "kuànggōng", meaning: "tự ý nghỉ việc (trốn làm)" },
                { hanzi: "人力", pinyin: "rénlì", meaning: "nhân lực" },
                { hanzi: "支援", pinyin: "zhīyuán", meaning: "hỗ trợ / chi viện" },
                { hanzi: "多能工", pinyin: "duōnénggōng", meaning: "công nhân đa năng (Multi)" },
                { hanzi: "离岗", pinyin: "lígǎng", meaning: "rời vị trí làm việc" },
              ],
            }),
          },
          {
            title: "Hội thoại: Báo cáo quân số & Xin chi viện",
            sectionType: "DIALOGUE",
            orderIndex: 2,
            contentJson: JSON.stringify({
              lines: [
                { speaker: "Tổ trưởng", hanzi: "大家集合开早会，现在开始点名。", pinyin: "Dàjiā jíhé kāi zǎohuì, xiànzài kāishǐ diǎnmíng.", meaning: "Mọi người tập hợp họp đầu giờ, bây giờ bắt đầu điểm danh." },
                { speaker: "Leader", hanzi: "今天出勤三十人，两人请假，一人迟到。", pinyin: "Jīntiān chūqín sānshí rén, liǎng rén qǐngjià, yì rén chídào.", meaning: "Hôm nay đi làm 30 người, 2 người xin nghỉ phép, 1 người đi muộn." },
                { speaker: "Leader", hanzi: "我们线人力不够，请派两个多能工来支援。", pinyin: "Wǒmen xiàn rénlì búgòu, qǐng pài liǎng gè duōnénggōng lái zhīyuán.", meaning: "Chuyền chúng tôi không đủ nhân lực, xin cử 2 công nhân đa năng sang chi viện." },
              ],
            }),
          },
        ],
        vocabularies: [],
        exercises: [
          {
            exerciseType: "MULTIPLE_CHOICE",
            prompt: "Trong nhà máy, '多能工 (duōnénggōng)' chỉ ai?",
            explanationVi: "多能工 là công nhân đa năng (Multi), biết nhiều công đoạn để hỗ trợ khi thiếu người.",
            orderIndex: 1,
            options: [
              { content: "Công nhân đa năng (Multi)", isCorrect: true, orderIndex: 1 },
              { content: "Công nhân thời vụ", isCorrect: false, orderIndex: 2 },
              { content: "Thực tập sinh", isCorrect: false, orderIndex: 3 },
              { content: "Bảo vệ cổng", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "CLOZE",
            prompt: "Điền từ: 我们线 _____ 不够，请派两个人来支援。(Chuyền chúng tôi không đủ nhân lực, xin cử 2 người sang hỗ trợ.)",
            explanationVi: "人力 (rénlì) là nhân lực.",
            orderIndex: 2,
            options: [
              { content: "人力", isCorrect: true, orderIndex: 1 },
              { content: "料号", isCorrect: false, orderIndex: 2 },
              { content: "电批", isCorrect: false, orderIndex: 3 },
              { content: "标签", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "LISTENING_CHOICE",
            prompt: "Nghe câu sau: 「今天出勤三十人，两人请假，一人迟到。」",
            explanationVi: "出勤 (đi làm) + 请假 (nghỉ phép) + 迟到 (đi muộn).",
            orderIndex: 3,
            options: [
              { content: "Hôm nay đi làm 30 người, 2 người nghỉ phép, 1 người đi muộn.", isCorrect: true, orderIndex: 1 },
              { content: "Hôm nay tăng ca 30 người, 2 người về sớm.", isCorrect: false, orderIndex: 2 },
              { content: "Hôm qua có 30 sản phẩm lỗi cần làm lại.", isCorrect: false, orderIndex: 3 },
              { content: "Chiều nay 3 giờ họp đầu ca ở xưởng 2.", isCorrect: false, orderIndex: 4 },
            ],
          },
        ],
      },
    ],
  },
];

export const TOPIC97_HSK2_MODULES: SeedModuleInput[] = [
  {
    code: "T97_HSK2_M1",
    title: "Module Công xưởng (97) — Quản lý Vật tư SMT chuyên sâu (Buổi 4)",
    description: "Thuật ngữ SMT thực chiến: BOM单, 料卷, 接料, 抛料, 飞达 Feeder, 防潮袋, WIP在制品, 换单, 清线, 追溯.",
    orderIndex: 6,
    lessons: [
      {
        code: "L_97_03",
        title: "Công xưởng (97) — Nối liệu, Sai liệu, WIP & Đổi đơn SMT",
        description: "Làm chủ các tình huống xử lý vật tư trên chuyền SMT: nối cuộn, phòng chống nhầm liệu, túi chống ẩm và dọn chuyền.",
        estimatedMinutes: 25,
        orderIndex: 1,
        isUnlockedDefault: false,
        sections: [
          {
            title: "Từ vựng Vật tư & Thuật ngữ SMT nâng cao",
            sectionType: "VOCABULARY",
            orderIndex: 1,
            contentJson: JSON.stringify({
              vocabList: [
                { hanzi: "料卷", pinyin: "liàojuǎn", meaning: "cuộn liệu SMT" },
                { hanzi: "接料", pinyin: "jiēliào", meaning: "nối liệu (nối cuộn)" },
                { hanzi: "抛料", pinyin: "pāoliào", meaning: "bắn liệu / rơi liệu (SMT)" },
                { hanzi: "错料", pinyin: "cuòliào", meaning: "sai liệu / nhầm liệu" },
                { hanzi: "混料", pinyin: "hùnliào", meaning: "lẫn liệu" },
                { hanzi: "防潮袋", pinyin: "fángcháodài", meaning: "túi chống ẩm" },
                { hanzi: "在制品", pinyin: "zàizhìpǐn", meaning: "hàng đang sản xuất (WIP)" },
                { hanzi: "清线", pinyin: "qīngxiàn", meaning: "dọn sạch chuyền khi đổi đơn" },
                { hanzi: "追溯", pinyin: "zhuīsù", meaning: "truy xuất nguồn gốc" },
              ],
            }),
          },
          {
            title: "Hội thoại: Xử lý sai liệu & Bắn liệu trên chuyền SMT",
            sectionType: "DIALOGUE",
            orderIndex: 2,
            contentJson: JSON.stringify({
              lines: [
                { speaker: "OP", hanzi: "这盘料快用完了，准备接料。", pinyin: "Zhè pán liào kuài yòng wán le, zhǔnbèi jiēliào.", meaning: "Cuộn liệu này sắp hết rồi, chuẩn bị nối liệu." },
                { speaker: "Leader", hanzi: "换料后一定要让 IPQC 确认，不能混料。", pinyin: "Huànliào hòu yīdìng yào ràng IPQC quèrèn, bùnéng hùnliào.", meaning: "Sau khi đổi liệu nhất định phải để IPQC xác nhận, không được để lẫn liệu." },
                { speaker: "OP", hanzi: "5 号机抛料率太高了，叫 ME 来检查飞达 (Feeder)。", pinyin: "Wǔ hào jī pāoliào lǜ tài gāo le, jiào ME lái jiǎnchá Feeder.", meaning: "Máy số 5 tỷ lệ bắn liệu cao quá, gọi ME qua kiểm tra Feeder." },
                { speaker: "Leader", hanzi: "另外换单前必须清线，IC 必须放回防潮袋里。", pinyin: "Lìngwài huàndān qián bìxū qīngxiàn, IC bìxū fànghuí fángcháodài lǐ.", meaning: "Ngoài ra trước khi đổi đơn bắt buộc phải dọn sạch chuyền, chip IC phải cất lại vào túi chống ẩm." },
              ],
            }),
          },
        ],
        vocabularies: [],
        exercises: [
          {
            exerciseType: "MULTIPLE_CHOICE",
            prompt: "Thuật ngữ '抛料 (pāoliào)' trên máy dán SMT nghĩa là gì?",
            explanationVi: "抛料 là hiện tượng máy hút linh kiện bị rơi/bắn ra ngoài không dán lên mạch.",
            orderIndex: 1,
            options: [
              { content: "Bắn liệu / Rơi linh kiện (SMT)", isCorrect: true, orderIndex: 1 },
              { content: "Nhập hàng vào kho", isCorrect: false, orderIndex: 2 },
              { content: "Đóng thùng xuất khẩu", isCorrect: false, orderIndex: 3 },
              { content: "Đo điện áp bo mạch", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "CLOZE",
            prompt: "Điền từ: 换单前必须 _____，不能留上一单的料。(Trước khi đổi đơn bắt buộc phải dọn sạch chuyền.)",
            explanationVi: "清线 (qīngxiàn) là dọn sạch chuyền trước khi chuyển đơn mới.",
            orderIndex: 2,
            options: [
              { content: "清线", isCorrect: true, orderIndex: 1 },
              { content: "迟到", isCorrect: false, orderIndex: 2 },
              { content: "发烧", isCorrect: false, orderIndex: 3 },
              { content: "点名", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "LISTENING_CHOICE",
            prompt: "Nghe câu sau: 「IC 必须放在防潮袋里。」",
            explanationVi: "IC phải đặt trong 防潮袋 (túi chống ẩm).",
            orderIndex: 3,
            options: [
              { content: "Chip IC bắt buộc phải để trong túi chống ẩm.", isCorrect: true, orderIndex: 1 },
              { content: "Chip IC phải dán tem mã vạch màu đỏ.", isCorrect: false, orderIndex: 2 },
              { content: "Chip IC đã bị trầy xước và phải bỏ đi.", isCorrect: false, orderIndex: 3 },
              { content: "Chip IC đang thiếu 2 cuộn ở chuyền B.", isCorrect: false, orderIndex: 4 },
            ],
          },
        ],
      },
    ],
  },
];

export const TOPIC97_HSK3_MODULES: SeedModuleInput[] = [
  {
    code: "T97_HSK3_M1",
    title: "Module Công xưởng (97) — Quy trình QC 4 cấp & Báo cáo Chủ quản (Buổi 5–6)",
    description: "Giao tiếp cấp Leader/Quản lý: IQC/IPQC/抽检/全检, quy trình 4 bước xử lý lỗi và báo cáo bàn giao cuối ca.",
    orderIndex: 4,
    lessons: [
      {
        code: "L_97_04",
        title: "Công xưởng (97) — Kiểm soát QC 4 cấp & Báo cáo Lỗi với Chủ quản",
        description: "Phân biệt 4 cấp kiểm tra chất lượng và thực hành đối thoại báo cáo lỗi 4 bước cho Chủ quản.",
        estimatedMinutes: 20,
        orderIndex: 1,
        isUnlockedDefault: false,
        sections: [
          {
            title: "Quy trình Kiểm tra 4 cấp & Từ vựng Báo cáo",
            sectionType: "VOCABULARY",
            orderIndex: 1,
            contentJson: JSON.stringify({
              vocabList: [
                { hanzi: "来料检验", pinyin: "láiliào jiǎnyàn", meaning: "kiểm tra đầu vào (IQC)" },
                { hanzi: "巡检", pinyin: "xúnjiǎn", meaning: "kiểm tra tuần tra chuyền (IPQC)" },
                { hanzi: "异常", pinyin: "yìcháng", meaning: "bất thường" },
                { hanzi: "查找原因", pinyin: "cházhǎo yuányīn", meaning: "tìm kiếm nguyên nhân" },
                { hanzi: "复查", pinyin: "fùchá", meaning: "kiểm tra lại" },
                { hanzi: "交接", pinyin: "jiāojiē", meaning: "bàn giao ca" },
                { hanzi: "执行", pinyin: "zhíxíng", meaning: "thực hiện / chấp hành" },
              ],
            }),
          },
          {
            title: "Hội thoại: Chủ quản & Leader báo cáo cuối ca",
            sectionType: "DIALOGUE",
            orderIndex: 2,
            contentJson: JSON.stringify({
              lines: [
                { speaker: "Chủ quản", hanzi: "今天生产线有什么异常吗？", pinyin: "Jīntiān shēngchǎnxiàn yǒu shénme yìcháng ma?", meaning: "Hôm nay dây chuyền có bất thường gì không?" },
                { speaker: "Leader", hanzi: "主管，今天的生产任务已经完成了。", pinyin: "Zhǔguǎn, jīntiān de shēngchǎn rènwu yǐjīng wánchéng le.", meaning: "Chủ quản, nhiệm vụ sản xuất hôm nay đã hoàn thành rồi ạ." },
                { speaker: "Leader", hanzi: "刚才发现五十个 NG，我们已经立即隔离并查找原因。", pinyin: "Gāngcái fāxiàn wǔshí gè NG, wǒmen yǐjīng lìjí gélí bìng cházhǎo yuányīn.", meaning: "Vừa nãy phát hiện 50 hàng NG, chúng tôi đã cách ly ngay và đang tìm nguyên nhân." },
                { speaker: "Leader", hanzi: "所有数据已经记录好，准备跟下一班交接。", pinyin: "Suǒyǒu shùjù yǐjīng jìlù hǎo, zhǔnbèi gēn xià yī bān jiāojiē.", meaning: "Mọi số liệu đã ghi chép xong, sẵn sàng bàn giao cho ca sau ạ." },
              ],
            }),
          },
        ],
        vocabularies: [],
        exercises: [
          {
            exerciseType: "MULTIPLE_CHOICE",
            prompt: "Hoạt động kiểm tra tuần tra trên chuyền sản xuất (IPQC) gọi là gì?",
            explanationVi: "巡检 (xúnjiǎn) là kiểm tra tuần tra trên chuyền.",
            orderIndex: 1,
            options: [
              { content: "巡检 (xúnjiǎn)", isCorrect: true, orderIndex: 1 },
              { content: "来料检验 (láiliào jiǎnyàn)", isCorrect: false, orderIndex: 2 },
              { content: "盘点 (pándiǎn)", isCorrect: false, orderIndex: 3 },
              { content: "接料 (jiēliào)", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "CLOZE",
            prompt: "Điền từ: 所有数据已经记录好，准备跟下一班 _____。(Mọi số liệu đã ghi xong, chuẩn bị bàn giao cho ca sau.)",
            explanationVi: "交接 (jiāojiē) là bàn giao ca.",
            orderIndex: 2,
            options: [
              { content: "交接", isCorrect: true, orderIndex: 1 },
              { content: "旷工", isCorrect: false, orderIndex: 2 },
              { content: "报废", isCorrect: false, orderIndex: 3 },
              { content: "抛料", isCorrect: false, orderIndex: 4 },
            ],
          },
          {
            exerciseType: "LISTENING_CHOICE",
            prompt: "Nghe câu sau: 「异常问题已经立即处理并隔离了。」",
            explanationVi: "异常问题 (vấn đề bất thường) + 立即处理并隔离 (đã xử lý và cách ly ngay).",
            orderIndex: 3,
            options: [
              { content: "Vấn đề bất thường đã được xử lý và cách ly ngay lập tức.", isCorrect: true, orderIndex: 1 },
              { content: "Nhân viên mới đang tập huấn an toàn lao động.", isCorrect: false, orderIndex: 2 },
              { content: "Đơn hàng mới sẽ đổi chuyền vào sáng ngày mai.", isCorrect: false, orderIndex: 3 },
              { content: "Cả tổ đã chấm công và xuống căng tin ăn cơm.", isCorrect: false, orderIndex: 4 },
            ],
          },
        ],
      },
    ],
  },
];
