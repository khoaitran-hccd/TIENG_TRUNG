# AGENTS.md — NGUYÊN TẮC VÀ QUY CHUẨN HOẠT ĐỘNG CHO AI AGENTS TRÊN DỰ ÁN HANZIPATH

> **Dự án**: HANZIPATH — Học tiếng Trung từ con số 0 (A0 đến HSK 3)  
> **Người học mục tiêu**: Người Việt Nam tự học tiếng Trung, chưa từng tiếp xúc ngôn ngữ này.  
> **Nguyên tắc tối thượng**: Xây dựng hệ thống học tập thực tế, dữ liệu thực, code chạy được, sư phạm chuẩn xác, không dùng fake data/mock API để che giấu tiến độ.

---

## 1. NGUYÊN TẮC KỸ THUẬT CỐT LÕI

1. **Code thực tế & Hoạt động 100%**: Mọi file tạo ra phải có cú pháp hợp lệ, có thể biên dịch, chạy và kiểm thử được. Tuyệt đối không tạo nút "chết" (nút không gắn handler hoặc chỉ `console.log`), không tạo link rỗng.
2. **Không Fake API / Fake Database**: Khi một tính năng được tuyên bố hoàn thành, nó phải được lưu trữ và truy vấn từ cơ sở dữ liệu thật (SQLite qua Prisma ORM). Không dùng `setTimeout` giả vờ loading rồi trả về mảng cứng dữ liệu trong component.
3. **Không tạo tiến độ giả**: Người học mới mở website phải thấy toàn bộ chỉ số bằng `0`. Không tạo sẵn chuỗi streak ảo, từ vựng ảo đã học nếu người dùng chưa hoàn thành bài.
4. **Không Hardcode kết quả**: Chấm điểm trắc nghiệm, thi thử, SRS flashcard phải dựa trên thuật toán và đáp án thật trong database.
5. **Trung thực về AI và Nhận diện giọng nói**:
   - Chỉ kích hoạt AI hội thoại khi server kết nối được API provider thật (đã cấu hình qua biến môi trường).
   - Nếu dùng Speech-to-Text (STT) trình duyệt, chỉ hiển thị độ trùng khớp ký tự/phiên âm, **không bao giờ tuyên bố đã chấm chuẩn 4 thanh điệu** trừ khi có mô hình âm học chuyên biệt.
   - Luôn có fallback khi micro bị từ chối quyền, offline hoặc thiếu API key.
6. **Bảo toàn dữ liệu & Di trú an toàn**:
   - Sử dụng Prisma migration có kiểm soát. Không chạy lệnh xóa schema làm mất tiến độ học.
   - Cung cấp cơ chế Backup (Xuất JSON) và Restore (Nhập JSON) kèm xác thực cấu trúc (Zod validation).
7. **Bảo mật API Key**:
   - Tuyệt đối không đưa API key vào client-side code hoặc Git repository.
   - Mọi cuộc gọi AI hoặc dịch vụ bên ngoài phải thông qua Next.js Server Actions hoặc Route Handlers.
8. **TypeScript Strict Mode**:
   - Cấu hình `"strict": true` trong `tsconfig.json`.
   - Hạn chế tối đa kiểu `any`. Sử dụng Zod để infer kiểu và validate dữ liệu ở ranh giới I/O.
9. **Tách biệt tầng kiến trúc (Clean Separation of Concerns)**:
   - *UI Components*: Chỉ quản lý giao diện, tương tác và trạng thái hiển thị.
   - *Server Actions / Route Handlers*: Tiếp nhận request, xác thực dữ liệu qua Zod, kiểm soát lỗi.
   - *Services*: Chứa toàn bộ nghiệp vụ (tính toán SRS SM-2, tính streak, chấm điểm bài thi).
   - *Prisma Repositories*: Đọc và ghi dữ liệu SQLite.
10. **Bản quyền & Tài nguyên học tập**:
    - Không sao chép lậu giáo trình có bản quyền. Tự biên soạn nội dung giáo dục theo chuẩn đề cương HSK công khai.
    - Dữ liệu nét chữ Hán (SVG vector) sử dụng nguồn mở có giấy phép phù hợp (Make Me a Hanzi / HanziWriter).
    - Audio tiếng Trung ưu tiên tài nguyên công cộng hoặc Web Speech API / Mandarin TTS chuẩn.

---

## 2. QUY CHUẨN ĐẶC THÙ CHO HỆ ĐIỀU HÀNH WINDOWS

Môi trường phát triển của dự án đang chạy trên **Windows** với **PowerShell**:
1. **Lệnh npm / npx**: Chính sách bảo mật PowerShell (`ExecutionPolicy`) có thể chặn các file `.ps1` (ví dụ `npm.ps1`). Do đó:
   - Luôn sử dụng lệnh dạng: `npm.cmd <command>` hoặc `npx.cmd <command>`.
   - Hoặc chạy thông qua `cmd /c "npm <command>"`.
2. **Đường dẫn thư mục**:
   - Trong code TypeScript/JavaScript, luôn dùng dấu gạch chéo xuôi `/` cho import và URL.
   - Khi tạo link file trong markdown hoặc artifacts, dùng định dạng `file:///d:/phan_mem/HSK_LEARN/...`.
3. **Múi giờ**:
   - Toàn bộ tính toán ngày tháng, chuỗi ngày học liên tiếp (streak), và lịch ôn Flashcard SRS phải quy về múi giờ Việt Nam: `Asia/Ho_Chi_Minh` (UTC+7).

---

## 3. NGUYÊN TẮC GIÁO DỤC CHO NGƯỜI VIỆT HỌC TIẾNG TRUNG (A0 → HSK 3)

1. **Chuẩn phiên âm & Thanh điệu**:
   - Bắt buộc dùng Hanyu Pinyin chuẩn quốc tế có dấu thanh: `ā, á, ǎ, à` và khinh thanh (không dấu).
   - Phân biệt rõ các lỗi phát âm kinh điển của người Việt:
     - Nhầm âm bật hơi (`p`, `t`, `k`, `q`, `ch`, `c`) với không bật hơi (`b`, `d`, `g`, `j`, `zh`, `z`).
     - Thanh 4 (`à` - từ 5 rơi xuống 1, dứt khoát) bị đọc thành dấu huyền hoặc dấu nặng tiếng Việt.
     - Thanh 1 (`ā` - cao bằng 5-5) bị đọc thành thanh ngang tiếng Việt (3-3, quá trầm).
     - Quy tắc biến điệu: hai thanh 3 đi liền nhau (thanh 3 đầu đọc thành thanh 2), biến điệu của `一 (yī)` và `不 (bù)`.
2. **Chữ Hán giản thể (Simplified Chinese)**:
   - Hệ thống tập trung vào chữ Hán giản thể chuẩn hóa.
   - Dạy chữ Hán dựa trên cấu trúc nét và bộ thủ, không bắt người mới học vẽ hình một cách vô thức.
3. **Chuẩn HSK (HSK 2.0 vs HSK 3.0)**:
   - Lưu trữ rõ ràng metadata `curriculumVersion` ("HSK3.0" hoặc "HSK2.0") trong cơ sở dữ liệu.
   - Danh mục từ vựng cốt lõi theo đề cương tiêu chuẩn HSK 3.0 (GF0025-2021) của Bộ Giáo dục Trung Quốc, đồng thời đánh dấu tương đương cấp độ HSK 2.0 để người học dễ thi theo cả hai hệ thống.

---

## 4. QUY TRÌNH PHÁT TRIỂN TỪNG PHASE

Mỗi giai đoạn (Phase) phải được thực hiện theo đúng trình tự sau:

```mermaid
flowchart TD
    A[1. Đọc yêu cầu & Kiểm tra tài liệu] --> B[2. Xác định phạm vi Phase hiện tại]
    B --> C[3. Liệt kê file cần tạo / chỉnh sửa]
    C --> D[4. Viết code & Schema migration nếu có]
    D --> E[5. Viết Unit / Integration / E2E Tests]
    E --> F[6. Chạy Test thực tế trên môi trường]
    F --> G{Test Pass 100%?}
    G -- Không --> H[7. Sửa lỗi triệt để, không che lỗi]
    H --> F
    G -- Có --> I[8. Cập nhật tài liệu & Trạng thái]
    I --> J[9. Xuất Báo cáo PHASE COMPLETION REPORT]
```

### Mẫu Báo cáo bắt buộc sau mỗi Phase:

```markdown
### PHASE COMPLETION REPORT: [TÊN PHASE]

- **Phase**: [Số thứ tự và tên Phase]
- **Chức năng đã hoàn thành**: [Danh sách tính năng thực sự chạy được]
- **File được tạo hoặc sửa**: [Danh sách đường dẫn file]
- **Database changes**: [Schema migration, model mới, seed data]
- **Cách chạy và kiểm tra**: [Lệnh terminal cụ thể dành cho Windows]
- **Kiểm thử đã thực hiện**: [Unit tests, Component tests, Playwright E2E]
- **Kết quả kiểm thử**: [Số lượng test pass, thời gian chạy, log output]
- **Giới hạn còn tồn tại**: [Các trường hợp biên chưa tối ưu]
- **Chức năng chưa triển khai**: [Tính năng chủ động dời sang phase sau]
- **Rủi ro kỹ thuật**: [Điểm cần lưu ý cho phase kế tiếp]
- **Phase tiếp theo**: [Mục tiêu của phase liền kề]
```

---

## 5. HƯỚNG DẪN TƯƠNG TÁC VỚI NGƯỜI DÙNG

1. Mọi hướng dẫn vận hành phải viết bằng **tiếng Việt**, rõ ràng, dễ hiểu cho người không có kiến thức kỹ thuật lập trình.
2. Cung cấp sẵn lệnh terminal có thể sao chép ngay (Copy-paste friendly).
3. Luôn chỉ rõ:
   - Mở cửa sổ nào (VS Code, Cursor, hoặc Windows PowerShell/CMD).
   - Thư mục hiện hành (`cd D:\phan_mem\HSK_LEARN`).
   - Lệnh chính xác cần chạy.
   - Dấu hiệu nhận biết lệnh đã chạy thành công (ví dụ: `Ready in 2.5s on http://localhost:3000`).
4. Nếu gặp lỗi, hướng dẫn người dùng kiểm tra thông báo lỗi cụ thể, không phỏng đoán mơ hồ.
