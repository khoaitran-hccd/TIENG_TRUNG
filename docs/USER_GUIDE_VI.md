# HƯỚNG DẪN SỬ DỤNG HANZIPATH DÀNH CHO NGƯỜI HỌC
## NỀN TẢNG HỌC TIẾNG TRUNG TỪ CON SỐ 0 (A0 ĐẾN HSK 3)

> Tài liệu này được biên soạn bằng tiếng Việt chi tiết, thân thiện, dễ hiểu, dành cho người tự học tiếng Trung hoàn toàn không có kiến thức kỹ thuật lập trình.

---

### 1. CÁCH MỞ PROJECT VÀ KHỞI ĐỘNG WEBSITE (1-CLICK RUN)

Bạn có hai cách đơn giản để chạy website:

#### CÁCH 1: Chạy bằng file `run.bat` (Đơn giản nhất, không cần gõ lệnh)
1. Mở thư mục `D:\phan_mem\HSK_LEARN` trên máy tính của bạn (trong File Explorer của Windows).
2. Nhấp đúp chuột trái vào file **`run.bat`**.
3. Cửa sổ màu đen sẽ tự động kiểm tra cơ sở dữ liệu và hiển thị thông báo:
   ```
   Hệ thống đang chạy trên cổng: http://localhost:3000
   ```
4. Mở trình duyệt web bất kỳ (Google Chrome, Microsoft Edge, Firefox, Cốc Cốc) và truy cập vào địa chỉ: **`http://localhost:3000`**.

#### CÁCH 2: Khởi động qua Terminal trong Cursor / VS Code
1. Mở phần mềm Cursor hoặc VS Code.
2. Mở thư mục dự án: `File` -> `Open Folder...` -> chọn `D:\phan_mem\HSK_LEARN`.
3. Mở Terminal bằng phím tắt ``Ctrl + ` `` (hoặc menu `Terminal` -> `New Terminal`).
4. Gõ lệnh sau rồi nhấn Enter:
   ```bash
   npm.cmd run dev
   ```
5. Khi thấy dòng chữ `Ready in ... on http://localhost:3000`, giữ phím `Ctrl` và click chuột vào liên kết đó, hoặc gõ `http://localhost:3000` vào trình duyệt.

---

### 2. HƯỚNG DẪN CÁC TÍNH NĂNG HỌC TẬP CỐT LÕI

#### A. Trang Tổng quan (Dashboard)
- Khi bạn mới mở website lần đầu, chuỗi ngày học (`Streak`), số từ vựng và số bài học sẽ hiển thị bằng **0** trung thực.
- Thẻ **"Bài học tiếp theo"** sẽ tự động gợi ý bài `L_A0_01` (Bức tranh toàn cảnh tiếng Trung).
- Nhấn vào nút **"Bắt đầu học ngay"** để vào bài học đầu tiên.

#### B. Cách học trong Trình phát bài học (Lesson Player)
- Mỗi bài học được chia thành các bước nhỏ:
  - Xem lý thuyết, quy tắc phát âm khẩu hình và câu ví dụ.
  - Bấm vào biểu tượng chiếc loa **🔊** cạnh bất kỳ từ nào để nghe giọng phát âm chuẩn tiếng Trung phổ thông.
  - Sử dụng 2 nút công tắc góc trên bên phải: **[Pinyin]** và **[Nghĩa]** để chủ động ẩn/hiện phiên âm và dịch nghĩa, giúp mắt bạn quen dần với mặt chữ Hán.
  - Trả lời các câu hỏi bài tập trắc nghiệm củng cố. Hệ thống sẽ báo xanh ngay nếu bạn chọn đúng và giải thích cặn kẽ nếu bạn chọn sai.
  - Khi hoàn thành bài học, bấm **"Hoàn thành bài học"**: Hệ thống sẽ tự động cộng điểm, mở khóa bài học kế tiếp trong lộ trình và nạp toàn bộ từ mới vào ngăn Flashcard!

#### C. Cách ôn tập với Flashcard SRS (Spaced Repetition)
- Truy cập mục **"Flashcards SRS"** trên thanh menu bên trái.
- Mỗi thẻ gồm 2 mặt:
  - *Mặt trước*: Chữ Hán to rõ và nút nghe phát âm.
  - *Mặt sau*: Phiên âm Pinyin chuẩn, nghĩa tiếng Việt và câu ví dụ ngữ cảnh.
- Thao tác: Nhấn phím **Space (Dấu cách)** hoặc nhấp chuột vào thẻ để lật thẻ.
- Đánh giá độ nhớ của bạn bằng cách bấm hoặc gõ phím **1, 2, 3, 4**:
  - Phím **1 (Chưa nhớ)**: Hệ thống sẽ đưa thẻ quay lại ôn ngay trong phiên học.
  - Phím **2 (Khó)**: Lịch ôn giãn nhẹ (1 ngày).
  - Phím **3 (Nhớ được)**: Giãn cách theo chu kỳ chuẩn SM-2 (1 ngày -> 4 ngày -> 10 ngày).
  - Phím **4 (Rất dễ)**: Giãn cách dài ngay lập tức.

#### D. Bảng Pinyin tương tác & Chế độ Luyện tai
- Truy cập mục **"Học Pinyin"**.
- Bấm vào bất kỳ thanh mẫu nào (như `b, p, m, d, t, zh, ch, j, q...`) để xem toàn bộ các âm tiết ghép vần hợp lệ.
- Nhấp vào một âm tiết để mở bảng 4 thanh điệu (`ā, á, ǎ, à`).
- Nhấn **"Bật Chế độ Luyện tai"**: Hệ thống sẽ phát ngẫu nhiên một âm thanh, bạn lắng nghe và bấm chọn đáp án đúng để rèn luyện đôi tai phân biệt âm sắc.

#### E. Luyện nói và Ghi âm đối chiếu
- Truy cập mục **"Luyện nói & AI"**.
- **Chế độ 1 (Shadowing)**: Nghe câu mẫu tiếng Trung -> Nhấn nút **Micro màu đỏ** để ghi âm -> Đọc câu theo mẫu -> Nhấn lại nút Mic để kết thúc. Trình duyệt sẽ so sánh từng ký tự bạn phát âm với câu mẫu (ký tự xanh là chuẩn xác, ký tự đỏ là còn thiếu).
- **Chế độ 2 (Hội thoại AI)**: Trò chuyện nhập vai cùng trợ lý giáo viên tiếng Trung (sẽ trả lời bằng tiếng Trung có Pinyin và giải thích tiếng Việt).

#### F. Luyện viết chữ Hán trên ô chữ Điền (田字格)
- Truy cập mục **"Luyện viết chữ Hán"**.
- Chọn chữ muốn luyện (`你, 好, 我, 大, 人, 十, 一, 不`).
- Bảng hiển thị số nét, bộ thủ và danh sách tên nét theo thứ tự bút thuận.
- Bạn dùng chuột máy tính hoặc dùng ngón tay / bút cảm ứng (nếu màn hình có cảm ứng) để vẽ từng nét vào khung ô chữ điền màu đỏ.
- Có nút **"Xóa viết lại"** và nút ẩn/hiện nét mờ để bạn tự thử sức.

#### G. Thi thử HSK có bấm giờ
- Truy cập mục **"Thi thử HSK"**.
- Bấm **"Bắt đầu làm đề"**: Đồng hồ sẽ tự động đếm ngược 35 phút.
- Trả lời các câu hỏi phần Nghe hiểu (có nút bấm nghe âm thanh) và Đọc hiểu.
- Bấm **"Nộp bài thi"**: Hệ thống chấm điểm tự động trên thang 200 điểm (120 điểm đạt). Toàn bộ kết quả được lưu vào mục **"Lịch sử bài thi"**.

---

### 3. CÁCH SAO LƯU DỰ PHÒNG & KHÔI PHỤC DỮ LIỆU (BACKUP & RESTORE)

Dữ liệu học của bạn được lưu an toàn trên máy tính của bạn trong file `dev.db`. Để đề phòng trường hợp cài lại máy:
1. Vào mục **"Cài đặt & Sao lưu"**.
2. Nhấn nút **"Xuất bản sao lưu (JSON)"**: Trình duyệt sẽ tải về một file dạng `hanzipath_backup_YYYY-MM-DD.json`. Hãy cất giữ file này vào Google Drive hoặc USB.
3. Khi cần khôi phục lại tiến độ, chỉ cần nhấn nút **"Khôi phục từ file JSON"** và chọn file backup trên. Toàn bộ chuỗi ngày học, điểm thi và ngày ôn Flashcard sẽ được phục hồi 100%.

---

### 4. CÁCH TẮT VÀ MỞ LẠI HỆ THỐNG

- **Cách tắt**: Đóng cửa sổ terminal đang chạy hoặc bấm tổ hợp phím `Ctrl + C` tại cửa sổ đó.
- **Cách mở lại**: Bấm đúp vào file `run.bat` (hoặc chạy `npm.cmd run dev` trong terminal). Toàn bộ tiến độ học tập của bạn vẫn giữ nguyên vẹn 100%!

---

### 5. XỬ LÝ CÁC VẤN ĐỀ THƯỜNG GẶP

| Hiện tượng | Nguyên nhân | Cách khắc phục |
| :--- | :--- | :--- |
| **Không nghe thấy tiếng phát âm** | Trình duyệt bị tắt âm thanh hoặc loa máy tính chưa bật. | Kiểm tra loa máy tính. Nhấn vào icon chiếc loa trên thanh bài học để nghe lại. Nếu dùng Chrome/Edge, phát âm tiếng Trung đã tích hợp sẵn 100%. |
| **Không ghi âm được ở mục Luyện nói** | Trình duyệt chưa được cấp quyền Microphone. | Nhìn lên thanh địa chỉ trang web (cạnh chữ `localhost:3000`), bấm vào biểu tượng chiếc ổ khóa / micro -> Chọn **"Cho phép" (Allow)** -> Tải lại trang (F5). |
| **Báo lỗi khi chạy lệnh npm trong PowerShell** | Do chính sách chặn file `.ps1` của Windows PowerShell. | Luôn gõ lệnh dạng **`npm.cmd run dev`** hoặc đơn giản nhất là click đúp vào file **`run.bat`**. |
| **Muốn trò chuyện AI sâu hơn** | Chưa điền API Key cá nhân. | Vào file `.env` mở bằng Notepad, điền mã key của Google Gemini vào dòng `AI_API_KEY="..."`. Xem hướng dẫn chi tiết tại mục Cài đặt. |
