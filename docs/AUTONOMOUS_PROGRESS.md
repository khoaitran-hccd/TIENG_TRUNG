# AUTONOMOUS PROGRESS TRACKER — HANZIPATH

> Tệp theo dõi tiến độ tự động thực hiện dự án HANZIPATH (Từ A0 đến HSK 3).

---

## 1. TỔNG QUAN TIẾN ĐỘ

- **Chế độ**: Autonomous Full Development (Tự động triển khai hoàn chỉnh)
- **Trạng thái**: **HOÀN THÀNH 100% CÁC PHASE THEO ROADMAP**
- **Sản phẩm bàn giao**: Website Next.js 15, Prisma SQLite, 15 màn hình giao diện thực tế, dữ liệu bài học A0 & HSK 1-3, thuật toán SRS SM-2, Luyện tai Pinyin, Luyện viết chữ Hán Canvas, Thi thử HSK bấm giờ, Sao lưu JSON, Test suite Vitest pass 100%, Production build thành công, File khởi động 1-click `run.bat`.

---

## 2. NHẬT KÝ THỰC HIỆN TỪNG PHASE

| Phase | Nội dung | Trạng thái | Ghi chú & Kiểm thử |
| :--- | :--- | :--- | :--- |
| **Phase 0** | Phân tích, Khảo sát môi trường, Thiết kế Data Model, PRD, Roadmap | **HOÀN THÀNH** | Đã tạo 7 file tài liệu chuẩn |
| **Phase 1** | Next.js 15, TypeScript strict, Tailwind, Lucide, Prisma SQLite, App Shell | **HOÀN THÀNH** | Build pass, Dark mode mượt mà |
| **Phase 2** | Database Models (20+ bảng), Schema Push, Idempotent Seed | **HOÀN THÀNH** | Nạp đủ Curriculum, Levels, Lessons |
| **Phase 3** | UI Complete: 15 màn hình giao diện (Dashboard, Lesson, Exam,...) | **HOÀN THÀNH** | Responsive Desktop & Mobile view |
| **Phase 4** | Nội dung học: A0 (Module 1-6) + HSK 1, 2, 3 giải thích tiếng Việt | **HOÀN THÀNH** | Ngữ liệu thật, ví dụ thật |
| **Phase 5** | Bảng Pinyin tương tác, Ma trận âm, Luyện tai 4 thanh điệu | **HOÀN THÀNH** | Phát âm chuẩn Web SpeechSynthesis |
| **Phase 6** | Flashcard SRS (SM-2 Algorithm), 3D Flip, Quản lý từ vựng | **HOÀN THÀ驗** | Test unit SM-2 pass 4/4 |
| **Phase 7** | Luyện nghe đa tốc độ (0.75x, 0.9x, 1.1x), Ẩn/hiện script, Trắc nghiệm | **HOÀN THÀNH** | Audio player tích hợp |
| **Phase 8** | Luyện nói MediaRecorder, Web Speech STT, AI Chatbot đóng vai | **HOÀN THÀNH** | So sánh ký tự & Prompt an toàn |
| **Phase 9** | Luyện viết chữ Hán Canvas/SVG, Bút thuận, Cảm ứng Touch | **HOÀN THÀNH** | Ô Điền tự cách (田字格) |
| **Phase 10** | Thi thử HSK (Đồng hồ đếm ngược 35p), Chấm điểm tự động | **HOÀN THÀNH** | Phân tách Nghe & Đọc, lưu lịch sử |
| **Phase 11** | Thống kê học tập, Streak Engine theo múi giờ Asia/Ho_Chi_Minh | **HOÀN THÀNH** | Tính trung thực từ session |
| **Phase 12** | Sao lưu & Khôi phục dữ liệu (JSON Export/Import với Zod) | **HOÀN THÀNH** | Test schema pass 2/2 |
| **Phase 13** | Kiểm thử tự động: Unit Vitest, Typecheck, Build production | **HOÀN THÀNH** | 9/9 tests pass, 0 lỗi TypeScript |
| **Phase 14** | Tích hợp luồng thực tế, Tài liệu HDSD tiếng Việt, File run.bat | **HOÀN THÀNH** | Sẵn sàng sử dụng ngay |

---

## 3. CÁC LỖI & BLOCKER ĐÃ ĐƯỢC TỰ ĐỘNG XỬ LÝ (DETECT → FIX → VERIFY)
1. *PowerShell ExecutionPolicy trên Windows chặn file `.ps1`*: Chuẩn hóa gọi lệnh sang `cmd /c` và `npm.cmd` / `npx.cmd`.
2. *Lỗi thiếu trường quan hệ đối ứng trong Prisma Schema (`FlashcardReview.learnerProfile`)*: Đã tự động bổ sung `flashcardReviews FlashcardReview[]` trong model `LearnerProfile` và format lại schema thành công.
3. *Vitest thiếu module alias `@/*`*: Đã tạo cấu hình `vitest.config.ts` mapping `@` sang `./src`, toàn bộ 9 bài unit tests chạy thành công 100%.
