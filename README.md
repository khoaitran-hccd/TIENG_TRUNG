# HANZIPATH — Học tiếng Trung từ con số 0 (A0 đến HSK 3)

> **Website học tiếng Trung cá nhân hoàn chỉnh, chuẩn sư phạm, dữ liệu thực, chạy trực tiếp trên Windows.**  
> Thiết kế riêng cho người Việt Nam tự học tiếng Trung, tận dụng ưu thế từ Hán - Việt, làm chủ phát âm Pinyin và chữ Hán từ con số 0.

---

## 🌟 TÍNH NĂNG NỔI BẬT

1. **Lộ trình học toàn diện A0 → HSK 3**:
   - Giai đoạn **A0 (Nền tảng tuyệt đối)**: 6 Module làm chủ 21 thanh mẫu, 36 vận mẫu, 4 thanh điệu, quy tắc biến điệu và 8 nét cơ bản.
   - Giai đoạn **HSK 1, 2, 3**: Hệ thống bài học theo chủ đề giao tiếp sinh hoạt và ngữ pháp chuẩn đề cương HSK 3.0.
2. **Trình phát bài học tương tác (Lesson Player)**:
   - Chuyển bước Stepper mượt mà, hiển thị chữ Hán to rõ, Pinyin có dấu, nghĩa tiếng Việt và phát âm audio.
   - Công tắc linh hoạt ẩn/hiện Pinyin và nghĩa dịch.
   - Bài tập trắc nghiệm củng cố với phản hồi tức thì và giải thích sư phạm chi tiết.
   - Tự động mở khóa bài học kế tiếp khi hoàn thành.
3. **Bảng Pinyin tương tác & Thử thách luyện tai**:
   - Bảng ma trận các tổ hợp âm tiết hợp lệ theo 21 thanh mẫu.
   - Thử nghiệm phát âm 4 thanh điệu với thang cao độ 5 bậc chuẩn mực.
   - Chế độ Luyện tai (Ear Training) ngẫu nhiên rèn luyện phản xạ phân biệt cặp âm bật hơi / không bật hơi.
4. **Flashcard Spaced Repetition (SRS SM-2)**:
   - Thẻ lật 3D hai mặt (Hán tự ↔ Pinyin + Nghĩa + Câu ví dụ có âm thanh).
   - Đánh giá 4 mức độ nhớ (Chưa nhớ, Khó, Nhớ được, Rất dễ) với phím tắt `Space` và `1, 2, 3, 4`.
   - Lập lịch ôn tập tự động theo thuật toán SM-2, lưu trực tiếp vào SQLite.
5. **Luyện nghe chuyên sâu**:
   - Trình phát âm thanh Mandarin với tùy chỉnh tốc độ (0.75x, 0.9x, 1.1x).
   - Bài tập nghe hiểu trắc nghiệm và ẩn/hiện lời thoại (script).
6. **Luyện nói & AI Hội thoại**:
   - Thu âm giọng nói bằng `MediaRecorder` và nghe lại giọng của chính mình.
   - So sánh chuỗi ký tự nhận dạng với câu mẫu qua Web Speech API (minh bạch, không bịa điểm thanh điệu giả).
   - Hội thoại đóng vai cùng AI (Thầy giáo bản xứ, nhân viên quán trà sữa) với rào chắn từ vựng phù hợp cấp độ và sửa lỗi bằng tiếng Việt.
7. **Luyện viết chữ Hán trên Ô chữ Điền (田字格)**:
   - Khung vẽ Canvas hỗ trợ cả chuột máy tính lẫn màn hình cảm ứng / bút stylus.
   - Hướng dẫn thứ tự nét bút thuận (永字八法), số nét, bộ thủ và nghĩa Hán Việt.
8. **Thư viện ngữ pháp đối chiếu Việt - Trung**:
   - Phân tích cặn kẽ các cấu trúc nền tảng (câu chữ 是, trợ từ 吗, trạng ngữ thời gian/nơi chốn, câu so sánh chữ 比).
   - Cảnh báo các lỗi dịch ngược thường gặp của người Việt.
9. **Thi thử HSK & Chấm điểm tự động**:
   - Ngân hàng đề thi mô phỏng định dạng chuẩn có đồng hồ đếm ngược 35 phút.
   - Chấm điểm thành phần Nghe hiểu, Đọc hiểu và tổng điểm chuẩn (thang 200 điểm).
   - Lưu trữ lịch sử bài thi chi tiết.
10. **Báo cáo Thống kê & Chuỗi ngày học (Streak)**:
    - Tính streak trung thực theo múi giờ Việt Nam (`Asia/Ho_Chi_Minh`), chỉ tăng khi đạt hoạt động học thực tế.
    - Biểu đồ phân bổ ghi nhớ từ vựng và lịch sử hoạt động 7 ngày.
11. **Bảo mật & Sao lưu dự phòng (Backup & Restore)**:
    - Hoạt động 100% offline không phụ thuộc cloud (SQLite cục bộ).
    - Xuất/nhập file JSON toàn bộ tiến độ có xác thực cấu trúc nghiêm ngặt qua Zod.

---

## 🚀 HƯỚNG DẪN KHỞI ĐỘNG (DÀNH CHO WINDOWS)

### Cách 1: Chạy nhanh bằng 1-Click (Khuyên dùng)
Nhấp đúp chuột trái vào file **`run.bat`** tại thư mục dự án. Website sẽ tự động kiểm tra database và khởi chạy tại:
👉 **`http://localhost:3000`**

### Cách 2: Khởi động qua Terminal
```bash
# Di chuyển vào thư mục dự án
cd D:\phan_mem\HSK_LEARN

# Khởi động máy chủ phát triển
npm.cmd run dev
```

---

## 🛠️ KIẾN TRÚC KỸ THUẬT

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript (Strict Mode), Tailwind CSS, Lucide Icons, next-themes (Dark Mode).
- **Backend**: Next.js Server Actions, Zod Validation, Domain Services (`CurriculumService`, `SrsService`, `ExamService`, `AnalyticsService`, `AiService`).
- **Cơ sở dữ liệu**: SQLite (`prisma/dev.db`) quản lý bởi Prisma ORM v6.
- **Kiểm thử**: Vitest (Unit tests), Playwright (E2E flows).
- **Âm thanh**: Web Audio API, Web SpeechSynthesis Mandarin (`zh-CN`), MediaRecorder.

---

## 📖 HƯỚNG DẪN CHI TIẾT
Xem thêm tại file [**`docs/USER_GUIDE_VI.md`**](file:///d:/phan_mem/HSK_LEARN/docs/USER_GUIDE_VI.md) để biết cách học từng tính năng cụ thể.
