# PRODUCT REQUIREMENTS DOCUMENT (PRD)
## DỰ ÁN: HANZIPATH — NỀN TẢNG HỌC TIẾNG TRUNG CÁ NHÂN (A0 ĐẾN HSK 3)

---

### 1. TỔNG QUAN SẢN PHẨM

- **Tên sản phẩm**: HANZIPATH (Học tiếng Trung từ con số 0)
- **Tầm nhìn**: Xây dựng một nền tảng tự học tiếng Trung cá nhân hoàn chỉnh, khoa học, chính xác và có thể sử dụng lâu dài, giúp người Việt Nam từ mức hoàn toàn chưa biết gì (A0) đạt trình độ giao tiếp thực tế tương đương HSK 3.
- **Đối tượng người dùng**: 
  - Một người Việt Nam tự học tiếng Trung trên máy tính cá nhân (Windows) và thiết bị di động (qua trình duyệt).
  - Không có nền tảng tiếng Trung trước đó.
  - Không có kiến thức kỹ thuật lập trình.
- **Ngôn ngữ sử dụng**:
  - Ngôn ngữ học tập: Tiếng Trung phổ thông (Mandarin / 普通话), chữ Hán giản thể (Simplified Chinese), Hanyu Pinyin chuẩn quốc tế.
  - Ngôn ngữ giảng dạy & giải thích: Tiếng Việt tự nhiên, phù hợp với tư duy ngữ pháp và thói quen phát âm của người Việt.

---

### 2. VẤN ĐỀ CỦA NGƯỜI TỰ HỌC & GIẢI PHÁP HANZIPATH

| Vấn đề của người tự học Việt Nam | Giải pháp của HANZIPATH |
| :--- | :--- |
| **Phát âm Pinyin sai lệch do áp đặt ngữ âm tiếng Việt** (ví dụ: nhầm âm bật hơi `p, t, k, q, ch, c`, đọc thanh 4 thành dấu huyền/nặng, thanh 1 thành thanh ngang quá thấp). | Hệ thống **Interactive Pinyin Matrix** có so sánh ngữ âm đối chiếu với tiếng Việt; hướng dẫn chi tiết vị trí môi/lưỡi/hơi; bài tập nghe - phân biệt cặp âm tương đồng. |
| **Học vẹt chữ Hán, sợ viết chữ Hán** vì chỉ nhìn flashcard mà không hiểu quy tắc cấu tạo chữ và thứ tự nét. | Bảng **Luyện viết chữ Hán Canvas/SVG** tương tác; hướng dẫn 8 nét cơ bản, 7 quy tắc bút thuận; bộ thủ gợi ý ý nghĩa; hoạt ảnh mô phỏng từng nét. |
| **Học trước quên sau** do thiếu chu trình ôn tập định kỳ khoa học. | Tích hợp thuật toán **Spaced Repetition System (SRS SM-2)** tự động tính toán khoảng cách ngày ôn; phân loại thẻ từ mới, đang học, cần ôn và đã ghi nhớ. |
| **Thiếu môi trường luyện nghe - nói phản xạ**. | Module **Luyện nghe đa cấp độ** (chỉnh tốc độ, bật/tắt pinyin/nghĩa) và module **Luyện nói AI** (lặp lại câu mẫu kèm phân tích ký tự nhận dạng, hội thoại theo ngữ cảnh tình huống). |
| **Bối rối trước các thay đổi đề cương HSK** (HSK 2.0 150 từ vs HSK 3.0 500 từ). | Dữ liệu chuẩn hóa theo đề cương mới nhất (HSK 3.0) kèm nhãn tương thích HSK 2.0; ngân hàng đề thi mô phỏng định dạng chuẩn, chấm điểm minh bạch. |

---

### 3. CÁC TÍNH NĂNG VÀ MODULE CHI TIẾT

#### Module 1: Dashboard & Tổng quan cá nhân
- **Mục tiêu**: Cung cấp bức tranh toàn cảnh về tiến trình học, duy trì động lực mỗi ngày.
- **Yêu cầu chức năng**:
  - Lời chào cá nhân hóa theo thời gian trong ngày (sáng, trưa, tối).
  - Thẻ "Bài học hiện tại" kèm nút bấm trực tiếp "Tiếp tục học".
  - Thanh tiến độ lộ trình tổng thể (Tỷ lệ % hoàn thành A0, HSK 1, HSK 2, HSK 3).
  - Mục tiêu học hôm nay (ví dụ: hoàn thành 1 bài học, ôn 15 flashcard, học 10 phút).
  - Chỉ số thống kê thời gian thực: Số từ vựng đã học, số flashcard đến hạn ôn hôm nay, chuỗi ngày học liên tục (streak - tính theo múi giờ `Asia/Ho_Chi_Minh`), tổng thời gian học tích lũy.
  - Biểu đồ hoạt động 7 ngày gần nhất (số phút học hoặc số bài hoàn thành mỗi ngày).
  - Kết quả bài đánh giá / thi thử gần nhất.
- **Trạng thái khởi tạo**: Với tài khoản người học mới, toàn bộ chỉ số là 0; hiển thị banner hướng dẫn bắt đầu bài học nhập môn A0.

#### Module 2: Lộ trình học tập phân cấp (Curriculum & Lesson Player)
- **Cấu trúc thứ bậc**:
  - `Curriculum` -> `CourseLevel` (A0, HSK1, HSK2, HSK3) -> `Module` -> `Lesson` -> `LessonSection`.
- **Giai đoạn A0 (Nền tảng tuyệt đối)**:
  - *Module A0.1*: Làm quen tiếng Trung (Khái niệm phổ thông, chữ Hán, Pinyin, thanh điệu, phương pháp học).
  - *Module A0.2*: Thanh mẫu (21 thanh mẫu chia theo nhóm vị trí phát âm: môi, đầu lưỡi, cuống lưỡi, mặt lưỡi, âm uốn lưỡi, âm đầu lưỡi trước).
  - *Module A0.3*: Vận mẫu (Vận mẫu đơn, vận mẫu kép, vận mẫu mũi, vận mẫu đặc biệt `er`).
  - *Module A0.4*: Thanh điệu & Biến điệu (4 thanh chính, khinh thanh, biến điệu 2 thanh 3, biến điệu của `一` và `不`).
  - *Module A0.5*: Pinyin thực hành & Ghép âm (Ghép thanh mẫu + vận mẫu + thanh điệu, bài tập nghe nhận biết âm tiết).
  - *Module A0.6*: Nhập môn chữ Hán (Nét cơ bản, 7 quy tắc bút thuận, các bộ thủ thông dụng nhất, luyện viết chữ đơn giản).
- **Giai đoạn HSK 1, HSK 2, HSK 3**:
  - Xây dựng theo chủ đề giao tiếp thực tế (Chào hỏi, Mua sắm, Ăn uống, Thời gian, Gia đình, Giao thông, Công việc, v.v.).
- **Giao diện học bài (Lesson Player)**:
  - Thanh tiến độ từng bước (Stepper).
  - Thẻ kiến thức mới: chữ Hán to rõ, Pinyin có dấu, âm thanh chuẩn, nghĩa tiếng Việt, phân tích ngữ pháp ngắn gọn.
  - Công tắc bật/tắt (Toggle): [Hiện Pinyin], [Hiện bản dịch], [Tự động phát âm thanh khi chuyển bước].
  - Bài tập tương tác xen kẽ: trắc nghiệm chọn nghĩa, trắc nghiệm nghe chọn từ, ghép cặp từ - nghĩa, sắp xếp trật tự từ tạo thành câu hoàn chỉnh.
  - Phản hồi tức thì khi trả lời (xanh lá cây nếu đúng kèm âm báo nhẹ; đỏ nếu sai kèm giải thích tại sao sai).
  - Màn hình tổng kết cuối bài: Điểm số bài tập, danh sách từ mới thu nạp, nút chuyển sang bài tiếp theo (mở khóa tuần tự).

#### Module 3: Bảng Pinyin tương tác (Interactive Pinyin Matrix)
- **Yêu cầu chức năng**:
  - Ma trận hiển thị đầy đủ các tổ hợp âm tiết hợp lệ trong tiếng Trung (khoảng hơn 400 âm tiết cơ bản).
  - Lọc theo Thanh mẫu (Initials) hoặc Vận mẫu (Finals).
  - Bấm vào một âm tiết: Hiển thị 4 thanh điệu (`mā, má, mǎ, mà`), phát âm thanh mẫu tương ứng khi người dùng click vào từng thanh.
  - Ghi chú đối chiếu phát âm cho người Việt (ví dụ: cách phát âm `q` khác `ch`, cách tròn môi khi đọc `ü`).
  - Chế độ "Luyện tai": Hệ thống phát một âm ngẫu nhiên, người học chọn âm hoặc thanh điệu đúng từ ma trận.

#### Module 4: Hệ thống Flashcard & Spaced Repetition (SRS)
- **Yêu cầu chức năng**:
  - Thẻ 2 mặt tương tác mượt mà:
    - *Mặt trước*: Chữ Hán to rõ, nút nghe phát âm, gợi ý loại từ.
    - *Mặt sau*: Pinyin chuẩn, nghĩa tiếng Việt chi tiết, câu ví dụ có Pinyin và dịch nghĩa, bộ thủ/ngữ cảnh ghi nhớ.
  - 4 chế độ lật thẻ: (1) Chữ Hán → Nghĩa; (2) Nghĩa → Chữ Hán; (3) Nghe âm → Chọn chữ Hán; (4) Pinyin → Chữ Hán.
  - Thuật toán SRS SM-2 cải tiến:
    - 4 mức đánh giá sau khi xem mặt sau: [1: Chưa nhớ / Lặp lại ngay], [2: Khó], [3: Nhớ được], [4: Rất dễ].
    - Cập nhật các trường: `repetitionCount`, `easeFactor` (mặc định 2.5), `intervalDays`, `nextReviewDate`, `lastReviewedAt`.
    - Lên lịch chính xác theo ngày, lưu trực tiếp vào SQLite.
  - Danh mục quản lý thẻ: Thẻ mới (chưa học), Thẻ đang học (interval < 21 ngày), Thẻ ghi nhớ sâu (interval >= 21 ngày), Thẻ đến hạn ôn hôm nay.

#### Module 5: Luyện nghe chuyên sâu (Listening Studio)
- **Yêu cầu chức năng**:
  - Bộ phát audio chuyên dụng: Play/Pause, tua lại 5 giây, thanh trượt thời gian, điều chỉnh tốc độ đọc (0.75x, 1.0x, 1.25x).
  - Chế độ hiển thị linh hoạt: Ẩn Pinyin, ẩn nghĩa tiếng Việt, làm mờ chữ Hán để ép tai nghe trước.
  - Bài tập luyện nghe:
    - Nghe câu ngắn và chọn hình ảnh/nghĩa tương ứng.
    - Nghe đoạn hội thoại và trả lời câu hỏi trắc nghiệm kiểm tra độ hiểu ý.
    - Nghe và điền từ khuyết (Dictation / Cloze test).
    - Nghe và sắp xếp các cụm từ xáo trộn thành câu đúng trật tự.
  - Âm thanh khớp 100% với văn bản hiển thị.

#### Module 6: Luyện nói & Phân tích phát âm (Speech & AI Conversation)
- **Chế độ 1: Lặp lại theo mẫu (Shadowing / Repeat Mode)**:
  - Người học nghe câu mẫu → Bấm nút Micro để ghi âm → Trình duyệt xin quyền `navigator.mediaDevices.getUserMedia`.
  - Hiển thị thanh sóng âm hoặc trạng thái ghi âm trực quan.
  - Kết thúc ghi âm: Cho phép nghe lại giọng nói của chính mình để tự đánh giá.
  - Nhận diện giọng nói: Sử dụng Web Speech API tiếng Trung (`zh-CN`) hoặc server STT service.
  - Phân tích: So sánh xâu ký tự nhận dạng với câu mẫu, bôi đậm từ phát âm đúng, gạch chân từ phát âm sai hoặc thiếu.
  - Minh bạch: Ghi rõ "Độ tương đồng nội dung nhận dạng", không bịa đặt số điểm thanh điệu nếu STT không có thông số âm học.
- **Chế độ 2: Hội thoại với AI (Roleplay Chatbot)**:
  - Đóng vai theo kịch bản: Thầy giáo bản xứ kiên nhẫn, nhân viên quán trà sữa, người đi đường, bạn học cùng lớp.
  - Giao diện chat dạng tin nhắn. Mỗi tin nhắn của AI đều có: Chữ Hán, nút bấm phát âm, nút mở rộng xem Pinyin và dịch tiếng Việt.
  - Bộ giới hạn thông minh: Nhắc AI chỉ sử dụng từ vựng trong phạm vi cấp độ đang học (A0, HSK1, HSK2 hoặc HSK3); luôn sửa lỗi câu của người học một cách lịch sự bằng tiếng Việt.
  - Nút "Gợi ý câu trả lời" khi người học bị "tắc ý".
  - Nút "Xóa lịch sử hội thoại" để bảo vệ quyền riêng tư cá nhân.

#### Module 7: Luyện viết chữ Hán tương tác (Hanzi Stroke Canvas)
- **Yêu cầu chức năng**:
  - Tích hợp dữ liệu vector nét chữ Hán chuẩn (Make Me a Hanzi / HanziWriter).
  - Thông tin chữ: Tổng số nét, bộ thủ chính, nghĩa Hán Việt, Pinyin, âm thanh.
  - Chế độ "Mẫu & Hoạt ảnh": Hiển thị khung lưới ô vuông chữ điền (田字格) hoặc ô chữ mễ (米字格), chạy hoạt ảnh từng nét vẽ theo thứ tự bút thuận.
  - Chế độ "Luyện viết tự do":
    - Hỗ trợ chuột máy tính và cảm ứng chạm (Touch / Stylus trên tablet, màn hình cảm ứng Windows).
    - Viết theo gợi ý nét mờ hoặc viết không có gợi ý.
    - Các nút chức năng: [Viết lại / Xóa], [Hiện gợi ý nét kế tiếp], [Xem lại hoạt ảnh].
  - Kiểm tra thứ tự nét dựa trên vector bounding box: Báo hiệu khi viết sai thứ tự nét hoặc vẽ ngược chiều nét.

#### Module 8: Thư viện ngữ pháp (Grammar Reference & Practice)
- **Yêu cầu chức năng**:
  - Danh mục ngữ pháp tra cứu theo cấp độ (A0, HSK 1, HSK 2, HSK 3).
  - Cấu trúc mỗi điểm ngữ pháp:
    - Tên điểm ngữ pháp.
    - Công thức cấu trúc (ví dụ: `Chủ ngữ + Trạng ngữ thời gian + Động từ + Tân ngữ`).
    - Giải thích nguyên lý bằng tiếng Việt ngắn gọn, dễ hiểu.
    - So sánh với cấu trúc tiếng Việt (chỉ ra những chỗ người Việt dễ dịch sai từ-sang-từ).
    - Ít nhất 3 ví dụ minh họa song ngữ (Hán tự, Pinyin, Tiếng Việt) có âm thanh.
    - Các lỗi sai kinh điển người Việt hay mắc phải.
    - Bài tập trắc nghiệm củng cố ngay tại trang ngữ pháp.

#### Module 9: Thi thử HSK (HSK Mock Exam Engine)
- **Yêu cầu chức năng**:
  - Đề cương thi: Phân định rõ cấp độ HSK 1, HSK 2, HSK 3.
  - 2 chế độ:
    - *Chế độ Luyện tập*: Không giới hạn thời gian, có nút gợi ý và xem giải thích đáp án ngay sau mỗi câu.
    - *Chế độ Thi thử (Mock Exam)*: Có đồng hồ đếm ngược thời gian chuẩn, giao diện tập trung toàn màn hình, không hiển thị đáp án trong lúc làm, tự động thu bài khi hết giờ.
  - Phân chia phần thi chuẩn:
    - Phần Nghe (Listening): Có file audio chạy theo luồng bài thi.
    - Phần Đọc hiểu (Reading): Nối tranh, điền từ, đọc đoạn văn chọn đúng/sai.
    - Phần Viết (Writing - cho HSK 3): Sắp xếp từ thành câu hoàn chỉnh.
  - Chấm điểm & Báo cáo kết quả:
    - Tính tổng điểm thực tế trên thang điểm chuẩn (ví dụ HSK 1: 200 điểm tối đa, 120 điểm đạt).
    - Phân tích chi tiết tỷ lệ đúng theo từng phần (Nghe / Đọc).
    - Bảng thống kê các câu làm sai kèm lời giải chi tiết và liên kết học lại kiến thức liên quan.

#### Module 10: Thống kê học tập (Learning Analytics & Insights)
- **Yêu cầu chức năng**:
  - Tính toán trung thực từ bảng `StudySession`, `ExerciseAttempt`, `FlashcardReview`.
  - Tính chuỗi ngày học (Streak): Chỉ tính khi người dùng đạt tối thiểu 1 hoạt động học tập có lưu kết quả trong ngày (ví dụ: hoàn thành 1 bài học hoặc ôn tối thiểu 5 thẻ).
  - Biểu đồ thời gian học tích lũy theo tuần và tháng.
  - Biểu đồ phân bổ từ vựng theo trạng thái nhớ (Mới / Đang ôn / Thuần thục).
  - Đề xuất thông minh: "Các bài học cần xem lại", "Từ vựng bạn hay nhầm nhất".

#### Module 11: Cài đặt, Bảo mật & Sao lưu (Settings & Data Backup)
- **Yêu cầu chức năng**:
  - Cấu hình cá nhân: Tên hiển thị, mục tiêu học tập hàng ngày (thời gian, số từ vựng).
  - Cấu hình hiển thị: Bật/tắt chế độ tối (Dark Mode), kích thước chữ Hán (Vừa / Lớn), kiểu ô lưới luyện viết.
  - Cấu hình âm thanh: Giọng đọc mặc định, tốc độ phát âm mặc định.
  - Cấu hình AI: Hướng dẫn cấu hình API Key an toàn trong file `.env`, kiểm tra trạng thái kết nối server.
  - Sao lưu & Khôi phục dữ liệu:
    - Nút "Xuất dữ liệu học tập (JSON)": Tải về file backup đầy đủ toàn bộ tiến độ, flashcard SRS, lịch sử thi và cài đặt.
    - Nút "Khôi phục dữ liệu (JSON)": Tải file backup lên, hệ thống chạy schema validation qua Zod trước khi ghi đè vào database để đảm bảo an toàn tuyệt đối.

---

### 4. YÊU CẦU PHI CHỨC NĂNG (NON-FUNCTIONAL REQUIREMENTS)

1. **Hiệu năng & Tốc độ**:
   - Thời gian phản hồi trang dưới 1.5 giây trên môi trường local.
   - Các thao tác lật thẻ Flashcard, gõ phím, vẽ nét chữ trên canvas phải phản hồi tức thì (60fps, không giật lag).
2. **Khả năng hoạt động Offline / Độc lập Cloud**:
   - Toàn bộ tính năng học bài, bảng Pinyin, Flashcard SRS, thư viện ngữ pháp, luyện viết chữ Hán, thi thử và lưu tiến độ phải hoạt động trơn tru không cần kết nối Internet (sử dụng SQLite nội bộ và browser speech synthesis).
   - Chỉ các tính năng nâng cao gọi AI (như hội thoại AI đóng vai) mới yêu cầu Internet và API key.
3. **Tính tương thích & Responsive**:
   - Tối ưu hoàn hảo cho màn hình máy tính Windows (1920x1080, 1366x768) và thiết bị di động / máy tính bảng (iPhone, iPad, Android qua trình duyệt).
   - Thiết kế Mobile-first với Bottom Navigation tiện lợi trên màn hình nhỏ.
4. **Khả năng tiếp cận (Accessibility)**:
   - Hỗ trợ phím tắt điều hướng nhanh trong flashcard (Phím Space: lật thẻ; Phím 1, 2, 3, 4: chọn mức nhớ).
   - Hỗ trợ thuộc tính ARIA cho các nút bấm và nhãn thanh âm thanh.
   - Tôn trọng thiết lập `prefers-reduced-motion` của hệ điều hành.
