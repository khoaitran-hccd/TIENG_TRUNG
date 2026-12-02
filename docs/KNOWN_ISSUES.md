# KNOWN ISSUES & LIMITATIONS — HANZIPATH

> Danh sách theo dõi các vấn đề kỹ thuật, giới hạn môi trường và biện pháp khắc phục.

---

### 1. VẤN ĐỀ ĐÃ PHÁT HIỆN & ĐÃ XỬ LÝ TRIỆT ĐỂ

| STT | Vấn đề | Tác động | Giải pháp đã áp dụng |
| :--- | :--- | :--- | :--- |
| 1 | PowerShell ExecutionPolicy chặn chạy script `.ps1` | `npm` hoặc `npx` bị báo lỗi permission khi gọi trực tiếp trong PowerShell. | Luôn sử dụng lệnh `npm.cmd` và `npx.cmd` trên Windows. Đã tạo sẵn script `run.bat` tự động. |
| 2 | React Hydration Mismatch trong `SettingsClient` | Console báo lỗi mismatch `className` tại nút chọn Theme do `useTheme()` trên server chưa đọc được `localStorage`. | Bổ sung cờ `mounted` qua `useEffect` trong `SettingsClient`, chỉ kích hoạt trạng thái `isSelected` sau khi client đã mount thành công, loại bỏ hoàn toàn cảnh báo mismatch. |
| 3 | Khởi tạo thời gian `Date.now()` trong `FlashcardDeck` | Nguy cơ lệch timestamp giữa SSR và Client. | Khởi tạo state `startTime` mặc định bằng `0`, chỉ cập nhật `Date.now()` trong `useEffect` và khi chuyển thẻ. |
| 4 | Next.js 15 Invariant `_not-found` khi build production | Khi gọi `notFound()` động mà thiếu file `not-found.tsx` chuẩn. | Bổ sung file giao diện `src/app/not-found.tsx` chuẩn Next.js App Router. Build production pass 100%. |

---

### 2. GIỚI HẠN DỊCH VỤ & PHƯƠNG ÁN XỬ LÝ (FALLBACK)

1. **AI Speech-to-Text & Hội thoại LLM**:
   - *Giới hạn*: Người dùng tự học cá nhân ban đầu có thể chưa có API Key của Google Gemini hoặc OpenAI.
   - *Phương án xử lý*: Ứng dụng tích hợp sẵn Web Speech API tiếng Trung (`zh-CN`) chạy trực tiếp trên trình duyệt Chrome/Edge/Firefox. Hệ thống luôn kiểm tra biến môi trường `AI_API_KEY`: nếu chưa có, ứng dụng vẫn hoạt động 100% các tính năng học bài, Pinyin, Flashcard, Nghe, Viết chữ Hán, Thi thử, và hiển thị giao diện hướng dẫn cấu hình AI thân thiện mà không gây crash trang.

2. **Chấm thanh điệu trong luyện nói**:
   - *Giới hạn*: Công nghệ Web Speech API chỉ nhận diện chuỗi ký tự văn bản, không phân tích âm học 4 thanh điệu.
   - *Biện pháp minh bạch*: Hiển thị rõ "Độ tương đồng văn bản nhận dạng", không bao giờ tạo điểm giả về thanh điệu.
