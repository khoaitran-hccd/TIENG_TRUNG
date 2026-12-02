# ARCHITECTURE DESIGN DOCUMENT
## DỰ ÁN: HANZIPATH — KIẾN TRÚC KỸ THUẬT HỆ THỐNG

---

### 1. TỔNG QUAN KIẾN TRÚC

HANZIPATH được xây dựng theo mô hình **Local-first Modern Full-stack Application** tối ưu cho người dùng cá nhân trên môi trường máy tính Windows, đồng thời sẵn sàng triển khai trên Cloud (Vercel/Node.js Server) trong tương lai.

```mermaid
flowchart TD
    subgraph Client ["Client Tier (Browser / Mobile / Desktop Browser)"]
        UI["React Server / Client Components (Next.js App Router)"]
        Canvas["Hanzi Stroke Canvas (SVG / Touch Events)"]
        AudioEngine["Web Audio API & MediaRecorder & SpeechSynthesis"]
        LocalCache["Client Local State & Audio Cache"]
    end

    subgraph Server ["Next.js Server Runtime (Node.js)"]
        Router["App Router (Pages & Route Handlers)"]
        Actions["Server Actions (Zod Validation Gateway)"]
        
        subgraph Services ["Domain Service Layer"]
            CurriculumSvc["Curriculum & Lesson Service"]
            SrsSvc["Spaced Repetition (SM-2) Service"]
            ExamSvc["HSK Exam & Grading Service"]
            AnalyticsSvc["Analytics & Streak Service"]
            AiSvc["AI Gateway Service (Rate Limiter & Safe Proxy)"]
        end
        
        PrismaRepo["Prisma ORM (Data Access Layer)"]
    end

    subgraph Storage ["Persistent Storage & External Services"]
        SQLite[("Local SQLite Database (dev.db)")]
        ExternalAI["External AI Provider (Google Gemini / OpenAI compatible)"]
        PublicAssets["Static Audio & Hanzi Vector Assets"]
    end

    UI --> Actions
    UI --> Router
    Actions --> Services
    Router --> Services
    Services --> PrismaRepo
    PrismaRepo --> SQLite
    AiSvc --> ExternalAI
    UI --> AudioEngine
    UI --> Canvas
    PublicAssets --> UI
```

---

### 2. BỘ CÔNG NGHỆ CHỌN LỰA (TECH STACK)

| Thành phần | Công nghệ | Lý do lựa chọn |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router) | Khả năng kết hợp mượt mà giữa Server Components (tải dữ liệu bài học nhanh, SEO tốt) và Client Components (tương tác âm thanh, canvas, flashcard). |
| **Ngôn ngữ** | TypeScript (Strict Mode) | Đảm bảo tính an toàn kiểu dữ liệu, loại bỏ lỗi runtime ở các thuật toán chấm điểm và SRS. |
| **Giao diện & Styling** | Tailwind CSS + shadcn/ui + Lucide Icons | Tối giản, thanh lịch, khả năng tùy biến cao, hỗ trợ Dark Mode và chuẩn Accessibility (a11y) tốt nhất. |
| **Cơ sở dữ liệu** | SQLite (qua Prisma ORM) | Zero-configuration cho người dùng cá nhân trên Windows, không cần cài server MySQL/Postgres cồng kềnh, dễ dàng backup file `.db`. |
| **Xác thực dữ liệu** | Zod | Chia sẻ schema validate giữa Client forms, Server Actions và Backup/Restore import. |
| **Kiểm thử logic** | Vitest | Chạy siêu nhanh, tương thích TypeScript, hỗ trợ kiểm thử thuật toán SRS, tính streak, chấm thi HSK. |
| **Kiểm thử luồng E2E** | Playwright | Đảm bảo các luồng người dùng cốt lõi (học bài, lật thẻ, nộp bài thi) chạy ổn định trên trình duyệt thực. |
| **Âm thanh** | Web Audio API + HTML5 Audio + SpeechSynthesis | Phát âm tiếng Trung chuẩn Mandarin mà không cần phụ thuộc đường truyền mạng liên tục. |
| **Nét chữ Hán** | HanziWriter / SVG Vector Paths | Hiển thị thứ tự nét, hoạt ảnh và bắt sự kiện vẽ theo vector chuẩn xác. |

---

### 3. PHÂN TẦNG ỨNG DỤNG (SEPARATION OF CONCERNS)

#### Tầng 1: Presentation (UI Layer)
- **Server Components (RSC)**: Mặc định cho các trang danh mục bài học, tra cứu ngữ pháp, dashboard tổng quan. Tải dữ liệu trực tiếp từ Server/Database trước khi render HTML, giảm bundle size phía client.
- **Client Components (`"use client"`)**: Chỉ sử dụng tại những nơi có tương tác cao:
  - `LessonStepper`: Quản lý bước học, bấm nút phát âm, nhập đáp án trắc nghiệm.
  - `FlashcardDeck`: Hiệu ứng lật 3D thẻ, phím tắt bàn phím.
  - `HanziCanvas`: Bắt cử chỉ vẽ chuột/cảm ứng, so sánh tọa độ nét.
  - `AudioRecorder`: Gọi `navigator.mediaDevices.getUserMedia` để thu âm và hiển thị sóng âm.

#### Tầng 2: Action & Validation Gateway
- Mọi thao tác ghi dữ liệu (hoàn thành bài học, đánh giá flashcard, nộp bài thi, lưu cài đặt) được xử lý thông qua **Next.js Server Actions**.
- **Zod Schema Validation**: Mọi payload gửi từ Client đều phải vượt qua schema kiểm tra kiểu dữ liệu và giá trị hợp lệ trước khi chạm tới Service Layer.

#### Tầng 3: Domain Service Layer
Toàn bộ logic nghiệp vụ được đóng gói trong các module độc lập:
1. `CurriculumService`: Quản lý cấu trúc bài học, kiểm tra điều kiện mở khóa bài tiếp theo.
2. `SpacedRepetitionService`: Cài đặt thuật toán SM-2 cập nhật `easeFactor`, `interval`, `repetitionCount` và ngày ôn tiếp theo.
3. `ExamService`: Bốc đề thi từ ngân hàng câu hỏi, chấm điểm phần nghe/đọc/viết, tính tổng điểm và phân tích điểm yếu.
4. `AnalyticsService`: Tính toán streak theo múi giờ `Asia/Ho_Chi_Minh`, tổng hợp thời gian học và thống kê từ vựng.
5. `AiService`: Cổng kết nối LLM an toàn, kiểm soát số token, bọc prompt đóng vai phù hợp cấp độ, xử lý fallback khi không có API key.

#### Tầng 4: Data Access Layer (Prisma ORM)
- Sử dụng Prisma Client duy nhất dạng singleton trong file `src/lib/db/prisma.ts`.
- Không gọi trực tiếp Prisma từ Client Components.

---

### 4. KIẾN TRÚC ÂM THANH & AI

```mermaid
flowchart LR
    subgraph AudioPipeline ["Xử lý âm thanh tiếng Trung"]
        SrcCheck{Có file audio tĩnh?}
        SrcCheck -- Có --> PlayStatic[Phát file Audio MP3/WebM]
        SrcCheck -- Không --> TTS[Web SpeechSynthesis Mandarin zh-CN]
    end

    subgraph SpeechPipeline ["Xử lý ghi âm & Luyện nói"]
        Mic[Microphone Input] --> Rec[MediaRecorder]
        Rec --> AudioBlob[WAV/WebM Blob]
        AudioBlob --> AudioPlayer[Nghe lại giọng bản thân]
        AudioBlob --> WebSpeech[Web Speech API zh-CN]
        WebSpeech --> MatchEngine[So sánh chuỗi ký tự nhận diện với câu mẫu]
        MatchEngine --> DiffView[Hiển thị từ đúng / thiếu / sai]
    end

    subgraph AiChatPipeline ["Hội thoại AI an toàn"]
        UserMsg[Tin nhắn của người học] --> ServerAction[Next.js Server Action]
        ServerAction --> EnvCheck{API Key tồn tại?}
        EnvCheck -- Không --> FriendlyErr[Thông báo: 'Chưa cấu hình API Key trong .env']
        EnvCheck -- Có --> PromptSanitize[Kẹp Prompt kiểm soát từ vựng HSK & Roleplay]
        PromptSanitize --> AIProvider[Google Gemini / OpenAI Provider]
        AIProvider --> ParseResponse[Format Pinyin + Nghĩa tiếng Việt + Gợi ý sửa câu]
        ParseResponse --> ChatUI[Giao diện Chat]
    end
```

#### Xử lý an toàn và chi phí cho AI:
1. **Zero Client Exposure**: Biến môi trường `AI_API_KEY` chỉ đọc được trên Node.js runtime của server, không bao giờ tiền tố `NEXT_PUBLIC_`.
2. **Rate Limiting & Token Cap**: Mỗi phiên hội thoại giới hạn tối đa 10 lượt trao đổi liên tiếp, phản hồi của AI bị giới hạn `max_tokens: 250` để đảm bảo câu trả lời ngắn gọn, phù hợp người mới học.
3. **Graceful Fallback**: Nếu người dùng không cấu hình API Key, toàn bộ 90% website (Học bài, Pinyin, Flashcard, Nghe, Viết chữ Hán, Ngữ pháp, Thi thử, Thống kê) vẫn hoạt động 100% trơn tru offline.

---

### 5. CẤU TRÚC THƯ MỤC CHUẨN HÓA

```
hanzi-path/
├── AGENTS.md                  # Quy chuẩn làm việc bắt buộc cho AI
├── package.json               # Cấu hình dependency & npm scripts
├── tsconfig.json              # TypeScript strict configuration
├── tailwind.config.ts         # Tailwind CSS styling & custom colors
├── prisma/
│   ├── schema.prisma          # Database schema hoàn chỉnh
│   └── seed/
│       ├── index.ts           # Script chạy seed dữ liệu học tập
│       └── data/              # Dữ liệu mẫu A0, HSK1 chuẩn
├── src/
│   ├── app/                   # Next.js App Router (Pages, Layouts)
│   │   ├── (auth)/            # Routing nhóm nếu mở rộng đa người dùng
│   │   ├── layout.tsx         # Root layout (Theme provider, Sidebar, Header)
│   │   ├── page.tsx           # Dashboard chính
│   │   ├── pinyin/            # Trang Bảng Pinyin tương tác
│   │   ├── lessons/           # Trang danh sách bài học & Lesson Player
│   │   ├── flashcards/        # Trang Flashcard & Ôn tập SRS
│   │   ├── listening/         # Trang Luyện nghe
│   │   ├── speaking/          # Trang Luyện nói & AI Chat
│   │   ├── writing/           # Trang Luyện viết chữ Hán
│   │   ├── grammar/           # Thư viện tra cứu ngữ pháp
│   │   ├── exams/             # Thi thử HSK
│   │   ├── analytics/         # Thống kê học tập chi tiết
│   │   └── settings/          # Cài đặt, Cấu hình AI, Backup/Restore
│   ├── components/            # Reusable UI Components
│   │   ├── ui/                # Nguyên tử UI (Button, Card, Dialog, Badge,...)
│   │   ├── layout/            # Sidebar, Header, MobileNav, BottomNav
│   │   ├── learning/          # LessonStepper, ExerciseCard, AudioButton
│   │   ├── pinyin/            # PinyinMatrix, ToneCard, AcousticDiff
│   │   ├── flashcards/        # FlashcardView, SrsReviewDeck
│   │   ├── writing/           # HanziStrokeCanvas, StrokeOrderGuide
│   │   └── exams/             # ExamRunner, ExamResultView
│   ├── lib/                   # Utility libraries & Core engines
│   │   ├── db/                # Prisma singleton client
│   │   ├── srs/               # Thuật toán SM-2 chuẩn hóa
│   │   ├── audio/             # Web Audio & Speech helper
│   │   ├── ai/                # AI Provider interface & client wrapper
│   │   └── validation/        # Zod validation schemas
│   ├── server/                # Backend business logic
│   │   ├── actions/           # Next.js Server Actions
│   │   └── services/          # Domain services (Curriculum, SRS, Exam,...)
│   └── types/                 # Shared TypeScript interfaces & types
├── docs/                      # Tài liệu kỹ thuật dự án
│   ├── PRODUCT_REQUIREMENTS.md
│   ├── ARCHITECTURE.md
│   ├── ROADMAP.md
│   ├── DATA_MODEL.md
│   ├── TEST_PLAN.md
│   └── CONTENT_STANDARDS.md
└── tests/                     # Kiểm thử tự động
    ├── unit/                  # Vitest: SM-2, Streak, Grading logic
    ├── integration/           # Database seed & Service queries
    └── e2e/                   # Playwright: End-to-end user flows
```
