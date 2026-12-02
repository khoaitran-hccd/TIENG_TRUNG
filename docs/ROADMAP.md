# PROJECT ROADMAP & IMPLEMENTATION PHASES
## DỰ ÁN: HANZIPATH — LỘ TRÌNH PHÁT TRIỂN 11 GIAI ĐOẠN

---

### 1. BẢN ĐỒ TIẾN ĐỘ TỔNG THỂ

```mermaid
gantt
    title HANZIPATH — Lộ trình phát triển hệ thống
    dateFormat  YYYY-MM-DD
    section Khởi động
    Phase 0 - Phân tích, Thiết kế & Chuẩn bị        :done, p0, 2026-11-04, 1d
    section Nền tảng & Bài học
    Phase 1 - Khung dự án, Prisma SQLite, Shell UI  :active, p1, after p0, 2d
    Phase 2 - Hệ thống Bài học & Module A0 đầu tiên :p2, after p1, 3d
    section Kỹ năng cốt lõi
    Phase 3 - Bảng Pinyin tương tác & Luyện tai    :p3, after p2, 2d
    Phase 4 - Flashcard & Thuật toán SRS (SM-2)    :p4, after p3, 2d
    Phase 5 - Luyện Nghe, Ghi âm & AI Hội thoại    :p5, after p4, 3d
    Phase 6 - Luyện viết chữ Hán Canvas/SVG        :p6, after p5, 3d
    section Đánh giá & Thống kê
    Phase 7 - Thi thử HSK & Chấm điểm tự động      :p7, after p6, 3d
    Phase 8 - Thống kê, Chuỗi Streak & Báo cáo     :p8, after p7, 2d
    section Dữ liệu & Tối ưu
    Phase 9 - Ngân hàng nội dung HSK 1-3 thực tế   :p9, after p8, 4d
    Phase 10 - E2E Testing, Backup/Restore & Release:p10, after p9, 3d
```

---

### 2. CHI TIẾT TỪNG GIAI ĐOẠN (PHASES)

---

#### PHASE 0: PHÂN TÍCH, THIẾT KẾ & TÀI LIỆU HỆ THỐNG
- **Trạng thái**: ĐANG THỰC HIỆN (HOÀN THÀNH).
- **Mục tiêu**: Khảo sát môi trường Windows, xác minh phiên bản Node/npm, thiết kế kiến trúc kỹ thuật, schema dữ liệu, tiêu chuẩn sư phạm HSK và quy chuẩn làm việc cho AI.
- **Sản phẩm bàn giao**:
  - `AGENTS.md`
  - `docs/PRODUCT_REQUIREMENTS.md`
  - `docs/ARCHITECTURE.md`
  - `docs/DATA_MODEL.md`
  - `docs/CONTENT_STANDARDS.md`
  - `docs/TEST_PLAN.md`
  - `docs/ROADMAP.md`
- **Tiêu chí nghiệm thu Phase 0**:
  - Toàn bộ tài liệu được phê duyệt, không có mâu thuẫn kỹ thuật hay kiến trúc.
  - Môi trường Windows sẵn sàng cho Phase 1.

---

#### PHASE 1: NỀN TẢNG HỆ THỐNG & GIAO DIỆN KHUNG (APP SHELL & FOUNDATION)
- **Mục tiêu**: Thiết lập dự án Next.js App Router với TypeScript strict, Tailwind CSS, Prisma SQLite, cấu trúc layout đầy đủ và Dashboard người dùng ban đầu.
- **Công việc cụ thể**:
  1. Khởi tạo dự án Next.js (App Router, TypeScript strict mode, Tailwind CSS).
  2. Cấu hình Prisma ORM với SQLite file cục bộ (`prisma/schema.prisma`).
  3. Cài đặt hệ thống Theme (Light/Dark mode) và bộ component nguyên tử (Button, Card, Badge, Dialog, Tooltip,...).
  4. Xây dựng giao diện Khung ứng dụng (App Shell):
     - Desktop: Sidebar điều hướng đầy đủ 11 mục.
     - Mobile: Bottom Navigation cho các mục chính + Sheet Menu cho các mục còn lại.
  5. Xây dựng trang Dashboard ban đầu: Lời chào, các thẻ trạng thái rỗng bằng 0 cho người dùng mới, nút "Bắt đầu học ngay".
  6. Xây dựng trang Cài đặt cá nhân cơ bản (lưu cài đặt vào SQLite).
- **Kiểm thử nghiệm thu Phase 1**:
  - Ứng dụng chạy thành công trên Windows qua `npm.cmd run dev` tại `http://localhost:3000`.
  - Kết nối và đọc ghi SQLite qua Prisma thành công.
  - Chuyển đổi Dark/Light mode hoạt động mượt mà.
  - Build sản xuất `npm.cmd run build` không phát sinh bất kỳ lỗi nào.

---

#### PHASE 2: HỆ THỐNG BÀI HỌC CỐT LÕI (CURRICULUM & LESSON PLAYER)
- **Mục tiêu**: Xây dựng trải nghiệm học bài theo lộ trình từng bước (Stepper), hỗ trợ học kiến thức mới, giải thích tiếng Việt, làm bài tập trắc nghiệm và lưu kết quả mở khóa bài.
- **Công việc cụ thể**:
  1. Xây dựng giao diện Lộ trình học (Curriculum Roadmap): Hiển thị các chặng A0, HSK 1, 2, 3 và danh sách các bài học với trạng thái (Đã hoàn thành, Có thể học, Khóa).
  2. Xây dựng trình phát bài học (`LessonPlayer`):
     - Chuyển bước mượt mà (Stepper).
     - Hiển thị chữ Hán, Pinyin, nghĩa tiếng Việt và audio.
     - Nút toggle ẩn/hiện Pinyin và bản dịch.
  3. Xây dựng bộ máy bài tập tương tác (Exercise Engine):
     - Trắc nghiệm chọn đáp án đúng.
     - Ghép thẻ từ - nghĩa.
     - Sắp xếp trật tự từ trong câu.
  4. Logic nghiệp vụ mở khóa bài: Hoàn thành bài trước điểm >= 80% sẽ tự động mở khóa bài kế tiếp.
  5. Nạp dữ liệu Module A0.1 và A0.2 hoàn chỉnh (Nhập môn tiếng Trung & Thanh mẫu) bằng dữ liệu thật 100%.
- **Kiểm thử nghiệm thu Phase 2**:
  - Người dùng có thể hoàn thành bài học từ đầu đến cuối.
  - Điểm số được tính đúng từ đáp án trong database.
  - F5 tải lại trang không làm mất trạng thái bài học đã hoàn thành.

---

#### PHASE 3: BẢNG PINYIN TƯƠNG TÁC (INTERACTIVE PINYIN MATRIX)
- **Mục tiêu**: Xây dựng công cụ tra cứu và luyện tai Pinyin trực quan dành riêng cho người mới học tiếng Trung.
- **Công việc cụ thể**:
  1. Xây dựng bảng ma trận âm tiết kết hợp giữa Thanh mẫu (Initials) và Vận mẫu (Finals).
  2. Bấm vào âm tiết: Hiển thị popup 4 thanh điệu kèm nút phát âm từng thanh.
  3. Tích hợp phần ghi chú so sánh khẩu hình phát âm với tiếng Việt (chú thích âm bật hơi, âm uốn lưỡi, âm mặt lưỡi).
  4. Chế độ "Luyện tai": Phát ngẫu nhiên âm thanh, người học chọn đúng âm tiết hoặc thanh điệu tương ứng.
- **Kiểm thử nghiệm thu Phase 3**:
  - Toàn bộ âm tiết hợp lệ phát âm chính xác qua Web SpeechSynthesis / Audio assets.
  - Bài tập luyện tai tính điểm chính xác.

---

#### PHASE 4: FLASHCARD & THUẬT TOÁN SPACED REPETITION (SRS SM-2)
- **Mục tiêu**: Hệ thống ghi nhớ từ vựng khoa học theo chu kỳ lặp lại ngắt quãng, tự động tính toán thời điểm cần ôn tập.
- **Công việc cụ thể**:
  1. Cài đặt thuật toán SM-2 trong `src/lib/srs/sm2.ts` (xử lý `easeFactor`, `intervalDays`, `repetitionCount`).
  2. Giao diện lật thẻ 3D: Mặt trước chữ Hán, mặt sau Pinyin + Nghĩa + Ví dụ + Audio.
  3. 4 chế độ hiển thị thẻ: Hán tự → Nghĩa, Nghĩa → Hán tự, Nghe → Chọn, Pinyin → Hán tự.
  4. Hệ thống phân loại từ: Thẻ mới, Thẻ đang ôn, Thẻ ghi nhớ sâu.
  5. Hàng đợi ôn tập hàng ngày: Lọc các từ có `nextReviewDate <= now()`.
  6. Bàn phím phím tắt (Space để lật, 1-2-3-4 để đánh giá).
- **Kiểm thử nghiệm thu Phase 4**:
  - Unit test cho thuật toán SM-2 bao phủ toàn bộ 4 mức đánh giá.
  - Lịch ôn tập được lưu bền vững vào SQLite và hiển thị đúng số thẻ cần ôn trên Dashboard.

---

#### PHASE 5: LUYỆN NGHE, GHI ÂM VÀ HỘI THOẠI AI
- **Mục tiêu**: Rèn luyện phản xạ nghe hiểu và kỹ năng nói có kiểm soát.
- **Công việc cụ thể**:
  1. Trình phát audio chuyên dụng: Tua, lặp lại câu, chỉnh tốc độ (0.75x, 1.0x, 1.25x).
  2. Bộ bài tập nghe: Nghe chọn tranh, nghe điền từ khuyết.
  3. Module ghi âm: Tích hợp `MediaRecorder`, hiển thị trạng thái ghi âm, phát lại giọng nói của người học.
  4. So sánh giọng nói: Sử dụng Web Speech API để nhận diện ký tự và đối chiếu với câu mẫu (hiển thị từ đúng/sai rõ ràng, trung thực).
  5. Module Hội thoại AI: Đóng vai giáo viên/nhân viên, kẹp prompt giới hạn từ vựng theo trình độ, xử lý an toàn API key phía server.
- **Kiểm thử nghiệm thu Phase 5**:
  - Không bị crash khi trình duyệt từ chối quyền microphone.
  - Hội thoại AI hoạt động khi có API key và hiển thị thông báo thân thiện khi chưa cấu hình.

---

#### PHASE 6: LUYỆN VIẾT CHỮ HÁN TƯƠNG TÁC (HANZI STROKE CANVAS)
- **Mục tiêu**: Giúp người học làm quen với các nét chữ Hán, quy tắc bút thuận và luyện viết trực tiếp trên màn hình.
- **Công việc cụ thể**:
  1. Tích hợp thư viện hiển thị nét chữ HanziWriter / SVG vector.
  2. Khung lưới ô vuông chữ điền (田字格) và ô chữ mễ (米字格).
  3. Chế độ xem mẫu: Hoạt ảnh mô phỏng thứ tự viết từng nét.
  4. Chế độ luyện viết tự do: Hỗ trợ chuột và cảm ứng màn hình, kiểm tra sai thứ tự nét.
  5. Thông tin chi tiết: Số nét, bộ thủ, nghĩa Hán Việt, âm Pinyin.
- **Kiểm thử nghiệm thu Phase 6**:
  - Luyện viết hoạt động tốt cả trên chuột máy tính lẫn màn hình cảm ứng/touchpad.
  - Hoạt ảnh vẽ nét hiển thị mượt mà không giật khung hình.

---

#### PHASE 7: HỆ THỐNG THI THỬ HSK (MOCK EXAM ENGINE)
- **Mục tiêu**: Đánh giá năng lực thực tế của người học qua các đề thi mô phỏng định dạng HSK.
- **Công việc cụ thể**:
  1. Xây dựng ngân hàng đề thi mô phỏng HSK 1, HSK 2, HSK 3.
  2. Chế độ Luyện tập (có giải thích ngay sau mỗi câu).
  3. Chế độ Thi thử (có đồng hồ đếm ngược, khóa xem đáp án, tự nộp bài khi hết giờ).
  4. Bộ máy chấm điểm: Phân chia điểm thành phần Nghe, Đọc, Viết.
  5. Báo cáo kết quả: Tổng điểm, tỷ lệ đạt, danh sách câu sai kèm lời giải chi tiết.
- **Kiểm thử nghiệm thu Phase 7**:
  - Đồng hồ đếm ngược hoạt động chính xác.
  - Kết quả thi được lưu vào lịch sử `ExamAttempt`.

---

#### PHASE 8: THỐNG KÊ HỌC TẬP & ĐỘNG LỰC HỌC (ANALYTICS & STREAK)
- **Mục tiêu**: Trực quan hóa dữ liệu học tập và duy trì thói quen học hàng ngày.
- **Công việc cụ thể**:
  1. Tính toán chuỗi ngày học (Streak) dựa trên hoạt động thực tế theo múi giờ `Asia/Ho_Chi_Minh`.
  2. Biểu đồ thời gian học trong tuần (Bar chart).
  3. Biểu đồ tiến độ từ vựng (Pie / Donut chart theo trạng thái nhớ).
  4. Đề xuất ôn tập thông minh trên Dashboard.
- **Kiểm thử nghiệm thu Phase 8**:
  - Không tăng streak khi chỉ mở trang mà không học.
  - Streak reset chuẩn xác khi người dùng ngắt quãng ngày học.

---

#### PHASE 9: NGÂN HÀNG NỘI DUNG HSK 1, 2, 3 THỰC TẾ
- **Mục tiêu**: Mở rộng kho ngữ liệu bài học, từ vựng, ngữ pháp theo chuẩn HSK 3.0 với chất lượng cao nhất.
- **Công việc cụ thể**:
  1. Hoàn thiện toàn bộ các Module của giai đoạn A0.
  2. Nạp dữ liệu giáo trình HSK 1 (chủ đề chào hỏi, ăn uống, gia đình, mua sắm, thời gian,...).
  3. Xây dựng thư viện ngữ pháp đối chiếu tiếng Việt.
  4. Chạy script kiểm duyệt tự động `scripts/validate-content.ts` đảm bảo 0 lỗi dữ liệu.
- **Kiểm thử nghiệm thu Phase 9**:
  - Script kiểm duyệt nội dung chạy pass 100%. Không có bản ghi placeholder.

---

#### PHASE 10: HOÀN THIỆN, E2E TESTING, SAO LƯU & PHÁT HÀNH
- **Mục tiêu**: Kiểm thử toàn diện, tối ưu trải nghiệm, hoàn thiện chức năng Backup/Restore và đóng gói tài liệu sử dụng cho người dùng Windows.
- **Công việc cụ thể**:
  1. Hoàn thiện tính năng Xuất/Nhập dữ liệu dự phòng (JSON Backup/Restore).
  2. Viết và chạy bộ kiểm thử Playwright E2E mô phỏng toàn bộ hành trình người học.
  3. Tối ưu hiệu năng, kiểm tra tính responsive trên mọi kích thước màn hình.
  4. Viết file `README.md` hướng dẫn chi tiết từng bước cho người không biết lập trình trên Windows.
- **Kiểm thử nghiệm thu Phase 10**:
  - Toàn bộ test suite (Unit, Integration, E2E) vượt qua 100%.
  - Chu trình Backup/Restore chạy trơn tru không lỗi.
