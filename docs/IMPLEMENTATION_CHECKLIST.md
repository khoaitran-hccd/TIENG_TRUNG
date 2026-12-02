# IMPLEMENTATION CHECKLIST — HANZIPATH

> Bản kiểm kê chi tiết từng hạng mục kỹ thuật và giao diện theo thời gian thực.

- [x] **Phase 0: Chuẩn bị & Kiến trúc**
  - [x] Khảo sát môi trường Windows (Node v24, npm 11, Git 2.55)
  - [x] Tài liệu PRD (`docs/PRODUCT_REQUIREMENTS.md`)
  - [x] Tài liệu Kiến trúc hệ thống (`docs/ARCHITECTURE.md`)
  - [x] Thiết kế Schema SQLite 20+ Models (`docs/DATA_MODEL.md`)
  - [x] Quy chuẩn Sư phạm Pinyin & HSK 3.0 (`docs/CONTENT_STANDARDS.md`)
  - [x] Kế hoạch kiểm thử 5 tầng (`docs/TEST_PLAN.md`)
  - [x] Roadmap 11 Phases (`docs/ROADMAP.md`)
  - [x] Bản tuyên ngôn AI (`AGENTS.md`)

- [x] **Phase 1: Project Foundation & App Shell**
  - [x] `package.json` với Next.js 15, React 19, TypeScript strict, Tailwind, Lucide, Prisma v6
  - [x] `tsconfig.json` cấu hình strict mode
  - [x] `tailwind.config.ts` & `src/app/globals.css`
  - [x] Khung layout chính (`RootLayout`, `Sidebar`, `Header`, `BottomNav`, `ThemeProvider`)
  - [x] Trang Dashboard ban đầu (`src/app/page.tsx`) với zero state
  - [x] Kiểm thử typecheck và build

- [x] **Phase 2: Database Models & Prisma SQLite**
  - [x] File `prisma/schema.prisma` đầy đủ các quan hệ
  - [x] Chạy migration khởi tạo SQLite cục bộ (`prisma/dev.db`)
  - [x] Client singleton `src/lib/db/prisma.ts`
  - [x] Seed script idempotent `prisma/seed/index.ts`
  - [x] Nạp dữ liệu A0, HSK 1, 2, 3 thực tế

- [x] **Phase 3: 15 Giao diện cốt lõi**
  - [x] Dashboard (`/`)
  - [x] Lộ trình học tổng quan (`/curriculum`)
  - [x] Chi tiết bài học & Stepper (`/lessons/[code]`)
  - [x] Bảng Pinyin tương tác (`/pinyin`)
  - [x] Flashcard & SRS Review (`/flashcards`)
  - [x] Luyện nghe chuyên sâu (`/listening`)
  - [x] Luyện nói & AI Chatbot (`/speaking`)
  - [x] Luyện viết chữ Hán (`/writing`)
  - [x] Thư viện ngữ pháp (`/grammar`)
  - [x] Từ điển cá nhân (`/dictionary`)
  - [x] Thi thử HSK (`/exams`)
  - [x] Lịch sử thi (`/exams/history`)
  - [x] Thống kê học tập (`/analytics`)
  - [x] Cài đặt người dùng (`/settings`)
  - [x] Sao lưu & Khôi phục (`/settings` Backup section)

- [x] **Phase 4 đến Phase 14: Tính năng chuyên sâu & Kiểm thử**
  - [x] Module bài học A0.1 - A0.6 hoàn chỉnh
  - [x] Engine Spaced Repetition SM-2
  - [x] Hanzi Writer Canvas trên ô chữ điền (田字格)
  - [x] Streak calculation Asia/Ho_Chi_Minh
  - [x] Vitest unit tests (9/9 pass) & Production build (11.1s)
  - [x] Script khởi động 1-click `run.bat` & Tài liệu HDSD tiếng Việt (`docs/USER_GUIDE_VI.md`)
