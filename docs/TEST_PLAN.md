# COMPREHENSIVE TEST PLAN & ACCEPTANCE CRITERIA
## DỰ ÁN: HANZIPATH — KẾ HOẠCH KIỂM THỬ VÀ BỘ TIÊU CHÍ NGHIỆM THU

---

### 1. CHIẾN LƯỢC KIỂM THỬ 5 TẦNG (5-TIER TESTING PYRAMID)

Nhằm đảm bảo HANZIPATH là sản phẩm hoạt động tin cậy, không phát sinh lỗi âm thầm và dữ liệu học tập của người dùng được bảo vệ tuyệt đối, dự án thiết lập mô hình kiểm thử tự động khép kín 5 tầng:

```mermaid
flowchart TD
    Tier5["Tier 5: E2E Tests (Playwright) - Luồng học tập thực tế trên trình duyệt"]
    Tier4["Tier 4: Service & Integration Tests - Tiến trình bài học, SRS Queue, Chấm thi"]
    Tier3["Tier 3: Component & Hook Tests - Giao diện Flashcard, Audio Player, Canvas nét chữ"]
    Tier2["Tier 2: Database & Data Integrity Tests - Seed Idempotent, Cascade, Backup Roundtrip"]
    Tier1["Tier 1: Unit & Algorithm Tests (Vitest) - Thuật toán SM-2, Múi giờ, Tính Streak, Pinyin Regex"]

    Tier1 --> Tier2 --> Tier3 --> Tier4 --> Tier5
```

---

### 2. CHI TIẾT TỪNG TẦNG KIỂM THỬ

#### TẦNG 1: UNIT & ALGORITHM TESTS (VITEST)
*Mục tiêu: Đảm bảo độ chính xác toán học và logic thuần túy.*

1. **Thuật toán Spaced Repetition (SM-2)**:
   - Đánh giá `Rating = 1 (Chưa nhớ)`: `repetitionCount` reset về 0, `intervalDays` về 1 ngày, `easeFactor` giảm hợp lý (tối thiểu 1.3).
   - Đánh giá `Rating = 4 (Rất dễ)`: `repetitionCount` tăng, `intervalDays` nhân với `easeFactor`, `easeFactor` tăng nhẹ.
   - Thử nghiệm chuỗi ôn tập 10 lần liên tiếp với các kịch bản khác nhau, kiểm tra công thức tính chính xác không lệch ngày.
2. **Thuật toán tính chuỗi ngày học liên tục (Streak Engine)**:
   - Xử lý mốc thời gian chuyển ngày lúc 00:00:00 theo đúng múi giờ `Asia/Ho_Chi_Minh` (UTC+7).
   - Kiểm tra điều kiện: Người dùng học hôm nay và hôm qua → Streak tăng 1.
   - Bỏ lỡ 1 ngày không học → Streak reset về 1 (khi học bài hôm nay).
   - Mở app nhưng không hoàn thành bài học hoặc thẻ ôn → Không tăng streak.
3. **Bộ chuyển đổi & Xác thực Pinyin**:
   - Kiểm tra hàm chuẩn hóa thanh điệu (chuyển đổi số thanh điệu `ni3 hao3` thành `nǐ hǎo`).
   - Kiểm tra các nguyên tắc đặt dấu thanh quốc tế (`a, o, e` luôn nhận dấu trước).
4. **Zod Validation Schemas**:
   - Kiểm tra schema payload đầu vào của các Server Actions (tạo bài học, nộp bài tập, lưu profile).

---

#### TẦNG 2: DATABASE & DATA INTEGRITY TESTS
*Mục tiêu: Bảo vệ dữ liệu người học và đảm bảo tính nhất quán của SQLite.*

1. **Kiểm tra tính Idempotent của Seed**:
   - Chạy lệnh `npm.cmd run db:seed` lần 1: Database nạp đủ dữ liệu mẫu A0 và HSK 1.
   - Chạy lệnh `npm.cmd run db:seed` lần 2: Không tạo thêm bản ghi trùng lặp, không báo lỗi khóa unique.
   - Bản ghi tiến độ của người học (`LessonProgress`, `FlashcardReview`) không bị mất hoặc reset sau khi seed lại giáo trình.
2. **Kiểm tra ràng buộc khóa ngoại & Cascade**:
   - Khi xóa một bài học (`Lesson`), các `LessonSection` và `Exercise` liên quan phải được xóa theo (Cascade).
   - Xóa `LearnerProfile` phải dọn dẹp sạch sẽ toàn bộ dữ liệu con liên quan.
3. **Kiểm thử chu trình Backup & Restore (Roundtrip Test)**:
   - Tạo dữ liệu học thử nghiệm (3 bài hoàn thành, 10 flashcard đang ôn).
   - Xuất dữ liệu ra chuỗi JSON.
   - Xóa trắng dữ liệu tiến độ trong database.
   - Nạp lại file JSON qua hàm Restore.
   - Đối chiếu: Toàn bộ tiến độ và ngày ôn SRS phục hồi chính xác 100%.

---

#### TẦNG 3: COMPONENT & HOOK TESTS (REACT TESTING LIBRARY)
*Mục tiêu: Đảm bảo giao diện người dùng phản hồi chính xác với tương tác.*

1. **Flashcard View**:
   - Ban đầu chỉ thấy mặt trước (Chữ Hán).
   - Nhấn phím Space hoặc click vào thẻ: Thẻ lật 180 độ, hiển thị Pinyin và nghĩa tiếng Việt.
   - Hiển thị 4 nút đánh giá tương ứng với 4 mức nhớ.
2. **Audio Controller Component**:
   - Khi có file audio tĩnh: thẻ `<audio>` kích hoạt phát âm thanh.
   - Khi không có audio tĩnh: tự động gọi fallback sang Web SpeechSynthesis `zh-CN`.
   - Bắt sự kiện lỗi âm thanh và hiển thị icon cảnh báo nhẹ nhàng, không làm crash component.
3. **Hanzi Canvas Component**:
   - Bắt chính xác sự kiện chuột (`mousedown, mousemove, mouseup`) và sự kiện cảm ứng (`touchstart, touchmove, touchend`).
   - Nút "Xóa nét" xóa sạch canvas và reset trạng thái nét hiện tại.

---

#### TẦNG 4: SERVICE LAYER & INTEGRATION TESTS
*Mục tiêu: Kiểm tra luồng dữ liệu giữa Controller, Service và Database.*

1. **Quy trình mở khóa bài học (Lesson Progression Service)**:
   - Bài học 1 ở trạng thái `AVAILABLE`. Bài học 2 ở trạng thái `LOCKED`.
   - Người học hoàn thành bài học 1 với điểm số đạt ngưỡng: Trạng thái bài 1 chuyển thành `COMPLETED`, bài học 2 tự động chuyển thành `AVAILABLE`.
2. **Chấm điểm thi thử HSK (Exam Engine Service)**:
   - Mô phỏng nộp danh sách đáp án của bài thi gồm 40 câu hỏi.
   - Chấm điểm từng phần Nghe, Đọc, Viết.
   - Tổng điểm được tính đúng thang 200 điểm. Xác định đạt/không đạt dựa trên điểm chuẩn 120.
3. **Queue lấy thẻ ôn tập hôm nay (SRS Service)**:
   - Thẻ có `nextReviewDate <= now()` phải xuất hiện trong hàng đợi ôn tập.
   - Thẻ có `nextReviewDate > now()` tuyệt đối không xuất hiện trong danh sách ôn hôm nay.

---

#### TẦNG 5: PLAYWRIGHT END-TO-END (E2E) TESTS
*Mục tiêu: Mô phỏng hành vi của người học thực tế trên trình duyệt Chromium/Firefox/WebKit.*

```typescript
// tests/e2e/learner-flow.spec.ts
test('Luồng người học mới từ mở trang đến hoàn thành bài học đầu tiên', async ({ page }) => {
  // 1. Mở trang chủ lần đầu
  await page.goto('http://localhost:3000');
  
  // 2. Kiểm tra Dashboard ban đầu: Streak = 0, Từ vựng = 0
  await expect(page.locator('[data-testid="user-streak"]')).toHaveText('0');
  await expect(page.locator('[data-testid="learned-words"]')).toHaveText('0');
  
  // 3. Bấm "Bắt đầu học ngay" -> Chuyển đến bài A0.1
  await page.click('[data-testid="start-learning-btn"]');
  await expect(page).toHaveURL(/.*\/lessons\/L_A0_01/);
  
  // 4. Học qua các bước nội dung
  await page.click('[data-testid="next-section-btn"]');
  
  // 5. Trả lời bài tập trắc nghiệm đúng
  await page.click('[data-testid="option-correct"]');
  await page.click('[data-testid="submit-exercise-btn"]');
  await expect(page.locator('[data-testid="exercise-feedback"]')).toContainText('Chính xác');
  
  // 6. Hoàn thành bài học
  await page.click('[data-testid="finish-lesson-btn"]');
  
  // 7. Quay lại Dashboard: Streak cập nhật thành 1, Từ vựng tăng lên
  await page.goto('http://localhost:3000');
  await expect(page.locator('[data-testid="user-streak"]')).toHaveText('1');
});
```

---

### 3. BỘ TIÊU CHÍ NGHIỆM THU (ACCEPTANCE CRITERIA)

Dự án chỉ được coi là hoàn thành một Phase khi đáp ứng 100% các tiêu chí sau:

| Tiêu chí | Mô tả nghiệm thu | Bắt buộc |
| :--- | :--- | :--- |
| **Zero Compilation Error** | `npm.cmd run typecheck` (`tsc --noEmit`) thoát với mã lỗi 0, không có cảnh báo nghiêm trọng. | Có |
| **Linting Cleanliness** | `npm.cmd run lint` không có lỗi vi phạm cú pháp hoặc biến thừa. | Có |
| **Unit Test Pass Rate** | 100% test cases trong thư mục `tests/unit/` chạy thành công. | Có |
| **Zero Dead UI Elements** | Mọi nút bấm, link điều hướng, thanh kéo đều có logic phản hồi thực tế. | Có |
| **No Fake Progress** | Không có dữ liệu tiến độ giả lập khi tạo mới tài khoản. | Có |
| **Graceful Audio & Mic** | Trình duyệt không hỗ trợ micro hoặc người dùng từ chối quyền: Có thông báo hướng dẫn, không văng ứng dụng. | Có |
| **Responsive Validation** | Giao diện hiển thị đúng trên Desktop (1920x1080) và Mobile view (iPhone 14 / Pixel 7). | Có |
| **Production Build Success** | Lệnh `npm.cmd run build` tạo ra bản build Next.js thành công. | Có |
