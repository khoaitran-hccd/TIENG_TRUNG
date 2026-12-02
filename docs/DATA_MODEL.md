# DATA MODEL & DATABASE SPECIFICATION
## DỰ ÁN: HANZIPATH — THIẾT KẾ CƠ SỞ DỮ LIỆU VÀ PRISMA SCHEMA

---

### 1. TỔNG QUAN THIẾT KẾ DỮ LIỆU

HANZIPATH sử dụng **SQLite** làm cơ sở dữ liệu lưu trữ cục bộ, quản lý bởi **Prisma ORM**.
Do SQLite không hỗ trợ kiểu `enum` nguyên bản như PostgreSQL, toàn bộ các trạng thái và phân loại được lưu dưới dạng `String` với ràng buộc xác thực thông qua Zod schema ở tầng ứng dụng.

Cơ sở dữ liệu được thiết kế theo chuẩn dạng chuẩn 3NF, đảm bảo tính toàn vẹn quan hệ (foreign keys), các chỉ mục (indexes) tối ưu tốc độ tra cứu, và không tạo các bảng trùng lặp chức năng.

---

### 2. SƠ ĐỒ THỰC THỂ QUAN HỆ (ERD TỔNG THỂ)

```mermaid
erDiagram
    LearnerProfile ||--o{ UserSettings : has
    LearnerProfile ||--o{ DailyGoal : tracks
    LearnerProfile ||--o{ LessonProgress : completes
    LearnerProfile ||--o{ FlashcardReview : logs
    LearnerProfile ||--o{ StudySession : records
    LearnerProfile ||--o{ DailyActivity : tallies
    LearnerProfile ||--o{ ExamAttempt : takes
    LearnerProfile ||--o{ ConversationSession : holds

    Curriculum ||--o{ CourseLevel : contains
    CourseLevel ||--o{ Module : groups
    Module ||--o{ Lesson : sequences
    Lesson ||--o{ LessonSection : structures
    Lesson ||--o{ Exercise : provides
    Lesson ||--o{ LessonProgress : tracks

    Vocabulary ||--o{ VocabularyExample : demonstrates
    Vocabulary ||--o{ Flashcard : creates
    HanziCharacter ||--o{ StrokeDataReference : guides
    GrammarPoint ||--o{ Lesson : links

    Exercise ||--o{ ExerciseOption : choices
    Exercise ||--o{ ExerciseAttempt : attempts

    Flashcard ||--one SpacedRepetitionState : maintains
    Flashcard ||--o{ FlashcardReview : history

    Exam ||--o{ ExamQuestion : questions
    ExamQuestion ||--o{ ExamOption : choices
    Exam ||--o{ ExamAttempt : submissions
    ExamAttempt ||--o{ ExamAnswer : records
```

---

### 3. ĐỊNH NGHĨA PRISMA SCHEMA CHI TIẾT

```prisma
datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

// ==========================================
// 1. CẤU HÌNH CÁ NHÂN & NGƯỜI HỌC
// ==========================================

model LearnerProfile {
  id              String                @id @default(cuid())
  displayName     String                @default("Người học")
  avatarUrl       String?
  targetLevel     String                @default("HSK1") // A0, HSK1, HSK2, HSK3
  createdAt       DateTime              @default(now())
  updatedAt       DateTime              @updatedAt

  settings        UserSettings?
  dailyGoal       DailyGoal?
  lessonProgress  LessonProgress[]
  flashcards      Flashcard[]
  studySessions   StudySession[]
  dailyActivities DailyActivity[]
  examAttempts    ExamAttempt[]
  conversations   ConversationSession[]
  exerciseAttempts ExerciseAttempt[]
  milestones      LearningMilestone[]
}

model UserSettings {
  id                String         @id @default(cuid())
  learnerProfileId  String         @unique
  learnerProfile    LearnerProfile @relation(fields: [learnerProfileId], references: [id], onDelete: Cascade)
  
  theme             String         @default("system") // light, dark, system
  chineseFontSize   String         @default("normal") // normal, large
  showPinyinDefault Boolean        @default(true)
  showMeaningDefault Boolean       @default(true)
  autoPlayAudio     Boolean        @default(true)
  audioPlaybackRate Float          @default(1.0) // 0.75, 1.0, 1.25
  preferredVoice    String         @default("zh-CN")
  createdAt         DateTime       @default(now())
  updatedAt         DateTime       @updatedAt
}

model DailyGoal {
  id                String         @id @default(cuid())
  learnerProfileId  String         @unique
  learnerProfile    LearnerProfile @relation(fields: [learnerProfileId], references: [id], onDelete: Cascade)
  
  targetMinutes     Int            @default(15) // Mục tiêu phút học mỗi ngày
  targetCardsReview Int            @default(20) // Mục tiêu số thẻ ôn
  targetLessons     Int            @default(1)  // Mục tiêu số bài hoàn thành
  createdAt         DateTime       @default(now())
  updatedAt         DateTime       @updatedAt
}

// ==========================================
// 2. GIÁO TRÌNH & BÀI HỌC
// ==========================================

model Curriculum {
  id                String        @id @default(cuid())
  code              String        @unique // e.g. "HANZIPATH_A0_HSK3"
  title             String
  description       String?
  version           String        @default("HSK3.0") // "HSK3.0", "HSK2.0"
  isActive          Boolean       @default(true)
  levels            CourseLevel[]
  createdAt         DateTime      @default(now())
  updatedAt         DateTime      @updatedAt
}

model CourseLevel {
  id            String     @id @default(cuid())
  curriculumId  String
  curriculum    Curriculum @relation(fields: [curriculumId], references: [id], onDelete: Cascade)
  code          String     @unique // "A0", "HSK1", "HSK2", "HSK3"
  title         String
  description   String?
  orderIndex    Int
  modules       Module[]
  createdAt     DateTime   @default(now())
  updatedAt     DateTime   @updatedAt

  @@index([curriculumId, orderIndex])
}

model Module {
  id            String      @id @default(cuid())
  courseLevelId String
  courseLevel   CourseLevel @relation(fields: [courseLevelId], references: [id], onDelete: Cascade)
  code          String      @unique // "A0_M1", "HSK1_M1"
  title         String
  description   String?
  orderIndex    Int
  lessons       Lesson[]
  createdAt     DateTime    @default(now())
  updatedAt     DateTime    @updatedAt

  @@index([courseLevelId, orderIndex])
}

model Lesson {
  id             String          @id @default(cuid())
  moduleId       String
  module         Module          @relation(fields: [moduleId], references: [id], onDelete: Cascade)
  code           String          @unique // "L_A0_01"
  title          String
  description    String?
  estimatedMinutes Int           @default(15)
  orderIndex     Int
  isUnlockedDefault Boolean      @default(false)
  
  sections       LessonSection[]
  exercises      Exercise[]
  progress       LessonProgress[]
  grammarPoints  GrammarPoint[]
  vocabularies   Vocabulary[]
  createdAt      DateTime        @default(now())
  updatedAt      DateTime        @updatedAt

  @@index([moduleId, orderIndex])
}

model LessonSection {
  id          String   @id @default(cuid())
  lessonId    String
  lesson      Lesson   @relation(fields: [lessonId], references: [id], onDelete: Cascade)
  title       String
  sectionType String   // "INTRODUCTION", "PRONUNCIATION", "VOCABULARY", "GRAMMAR", "DIALOGUE", "PRACTICE", "SUMMARY"
  contentJson String   // Cấu trúc JSON chi tiết của bước học (slide, text, audioUrl,...)
  orderIndex  Int
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([lessonId, orderIndex])
}

model LessonProgress {
  id               String         @id @default(cuid())
  learnerProfileId String
  learnerProfile   LearnerProfile @relation(fields: [learnerProfileId], references: [id], onDelete: Cascade)
  lessonId         String
  lesson           Lesson         @relation(fields: [lessonId], references: [id], onDelete: Cascade)
  
  status           String         @default("LOCKED") // "LOCKED", "AVAILABLE", "IN_PROGRESS", "COMPLETED"
  completedSections Int           @default(0)
  totalSections    Int            @default(0)
  scorePercent     Float?
  lastStudiedAt    DateTime?
  completedAt      DateTime?
  createdAt        DateTime       @default(now())
  updatedAt        DateTime       @updatedAt

  @@unique([learnerProfileId, lessonId])
  @@index([learnerProfileId, status])
}

// ==========================================
// 3. THỰC THỂ NGÔN NGỮ (TỪ VỰNG, NGỮ PHÁP, CHỮ HÁN)
// ==========================================

model Vocabulary {
  id              String              @id @default(cuid())
  lessonId        String?
  lesson          Lesson?             @relation(fields: [lessonId], references: [id], onDelete: SetNull)
  simplified      String              // e.g. "你好"
  traditional     String?             // e.g. "你好"
  pinyin          String              // e.g. "nǐ hǎo"
  meaningVi       String              // e.g. "xin chào"
  partOfSpeech    String?             // "noun", "verb", "adjective",...
  hskLevel        String              @default("A0") // "A0", "HSK1", "HSK2", "HSK3"
  curriculumVersion String            @default("HSK3.0")
  audioUrl        String?
  notes           String?
  examples        VocabularyExample[]
  flashcards      Flashcard[]
  createdAt       DateTime            @default(now())
  updatedAt       DateTime            @updatedAt

  @@index([simplified])
  @@index([hskLevel])
}

model VocabularyExample {
  id           String     @id @default(cuid())
  vocabularyId String
  vocabulary   Vocabulary @relation(fields: [vocabularyId], references: [id], onDelete: Cascade)
  chineseText  String     // e.g. "老师，你好！"
  pinyinText   String     // e.g. "Lǎoshī, nǐ hǎo!"
  meaningVi    String     // e.g. "Thầy ơi, em chào thầy!"
  audioUrl     String?
  createdAt    DateTime   @default(now())
  updatedAt    DateTime   @updatedAt

  @@index([vocabularyId])
}

model GrammarPoint {
  id           String   @id @default(cuid())
  lessonId     String?
  lesson       Lesson?  @relation(fields: [lessonId], references: [id], onDelete: SetNull)
  code         String   @unique
  title        String   // Tên cấu trúc: Câu chữ 是, Trợ từ trợ khí 吗,...
  formula      String   // Công thức: "A + 是 + B"
  hskLevel     String   @default("A0")
  explanationVi String  // Giải thích cặn kẽ cho người Việt
  examplesJson String   // Mảng JSON các câu ví dụ song ngữ
  commonMistakes String? // Lỗi sai người Việt hay mắc
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  @@index([hskLevel])
}

model HanziCharacter {
  id              String                @id @default(cuid())
  character       String                @unique // Ký tự Hán: "你"
  pinyin          String                // "nǐ"
  strokeCount     Int                   // Số nét
  radical         String?               // Bộ thủ: "亻" (Nhân đứng)
  meaningVi       String                // Nghĩa Hán Việt / Tiếng Việt: "Bạn, anh, chị"
  strokeData      StrokeDataReference?
  createdAt       DateTime              @default(now())
  updatedAt       DateTime              @updatedAt

  @@index([character])
}

model StrokeDataReference {
  id               String         @id @default(cuid())
  hanziCharacterId String         @unique
  hanziCharacter   HanziCharacter @relation(fields: [hanziCharacterId], references: [id], onDelete: Cascade)
  mediansJson      String         // Dữ liệu vector đường tâm của nét (HanziWriter format)
  strokesJson      String         // Mảng vector SVG path của từng nét
  strokeOrderList  String         // Tên các nét theo thứ tự bút thuận
  createdAt        DateTime       @default(now())
  updatedAt        DateTime       @updatedAt
}

// ==========================================
// 4. BÀI TẬP VÀ ĐÁNH GIÁ (EXERCISES)
// ==========================================

model Exercise {
  id            String            @id @default(cuid())
  lessonId      String
  lesson        Lesson            @relation(fields: [lessonId], references: [id], onDelete: Cascade)
  exerciseType  String            // "MULTIPLE_CHOICE", "AUDIO_CHOICE", "FILL_IN_BLANK", "SENTENCE_ORDER"
  prompt        String            // Đề bài
  promptAudio   String?           // Audio nếu là bài nghe
  explanationVi String?           // Giải thích khi chọn xong
  orderIndex    Int
  options       ExerciseOption[]
  attempts      ExerciseAttempt[]
  createdAt     DateTime          @default(now())
  updatedAt     DateTime          @updatedAt

  @@index([lessonId, orderIndex])
}

model ExerciseOption {
  id          String   @id @default(cuid())
  exerciseId  String
  exercise    Exercise @relation(fields: [exerciseId], references: [id], onDelete: Cascade)
  content     String   // Nội dung lựa chọn
  pinyin      String?
  audioUrl    String?
  isCorrect   Boolean  @default(false)
  orderIndex  Int
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([exerciseId])
}

model ExerciseAttempt {
  id               String         @id @default(cuid())
  learnerProfileId String
  learnerProfile   LearnerProfile @relation(fields: [learnerProfileId], references: [id], onDelete: Cascade)
  exerciseId       String
  exercise         Exercise       @relation(fields: [exerciseId], references: [id], onDelete: Cascade)
  selectedOptionId String?
  userAnswerText   String?
  isCorrect        Boolean
  createdAt        DateTime       @default(now())

  @@index([learnerProfileId, exerciseId])
}

// ==========================================
// 5. FLASHCARD & SPACED REPETITION (SM-2)
// ==========================================

model Flashcard {
  id               String                @id @default(cuid())
  learnerProfileId String
  learnerProfile   LearnerProfile        @relation(fields: [learnerProfileId], references: [id], onDelete: Cascade)
  vocabularyId     String
  vocabulary       Vocabulary            @relation(fields: [vocabularyId], references: [id], onDelete: Cascade)
  
  srsState         SpacedRepetitionState?
  reviews          FlashcardReview[]
  createdAt        DateTime              @default(now())
  updatedAt        DateTime              @updatedAt

  @@unique([learnerProfileId, vocabularyId])
}

model SpacedRepetitionState {
  id              String    @id @default(cuid())
  flashcardId     String    @unique
  flashcard       Flashcard @relation(fields: [flashcardId], references: [id], onDelete: Cascade)
  
  easeFactor      Float     @default(2.5) // Hệ số độ dễ (SM-2 mặc định 2.5)
  intervalDays    Int       @default(0)   // Khoảng cách ngày đến lần ôn tiếp theo
  repetitionCount Int       @default(0)   // Số lần ôn liên tục thành công
  state           String    @default("NEW") // "NEW", "LEARNING", "REVIEW", "GRADUATED"
  nextReviewDate  DateTime  @default(now()) // Ngày đến hạn ôn tiếp theo
  lastReviewedAt  DateTime?
  lastRating      Int?      // 1 (Again), 2 (Hard), 3 (Good), 4 (Easy)
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt

  @@index([nextReviewDate, state])
}

model FlashcardReview {
  id               String         @id @default(cuid())
  learnerProfileId String
  learnerProfile   LearnerProfile @relation(fields: [learnerProfileId], references: [id], onDelete: Cascade)
  flashcardId      String
  flashcard        Flashcard      @relation(fields: [flashcardId], references: [id], onDelete: Cascade)
  
  rating           Int            // 1, 2, 3, 4
  intervalDays     Int
  easeFactor       Float
  responseTimeMs   Int?
  reviewedAt       DateTime       @default(now())

  @@index([learnerProfileId, reviewedAt])
}

// ==========================================
// 6. THI THỬ HSK (MOCK EXAMS)
// ==========================================

model Exam {
  id             String         @id @default(cuid())
  code           String         @unique // "MOCK_HSK1_01"
  title          String
  hskLevel       String         // "HSK1", "HSK2", "HSK3"
  curriculumVer  String         @default("HSK3.0")
  totalTimeMinutes Int          @default(35)
  totalQuestions Int            @default(40)
  passingScore   Float          @default(120.0) // Thang 200 điểm
  questions      ExamQuestion[]
  attempts       ExamAttempt[]
  createdAt      DateTime       @default(now())
  updatedAt      DateTime       @updatedAt

  @@index([hskLevel])
}

model ExamQuestion {
  id          String       @id @default(cuid())
  examId      String
  exam        Exam         @relation(fields: [examId], references: [id], onDelete: Cascade)
  section     String       // "LISTENING", "READING", "WRITING"
  questionNum Int
  promptText  String?
  promptAudio String?
  imageUrl    String?
  points      Float        @default(2.5)
  options     ExamOption[]
  answers     ExamAnswer[]
  createdAt   DateTime     @default(now())
  updatedAt   DateTime     @updatedAt

  @@index([examId, section, questionNum])
}

model ExamOption {
  id             String       @id @default(cuid())
  examQuestionId String
  examQuestion   ExamQuestion @relation(fields: [examQuestionId], references: [id], onDelete: Cascade)
  optionLabel    String       // "A", "B", "C", "D"
  content        String
  isCorrect      Boolean      @default(false)
  createdAt      DateTime     @default(now())
  updatedAt      DateTime     @updatedAt

  @@index([examQuestionId])
}

model ExamAttempt {
  id               String         @id @default(cuid())
  learnerProfileId String
  learnerProfile   LearnerProfile @relation(fields: [learnerProfileId], references: [id], onDelete: Cascade)
  examId           String
  exam             Exam           @relation(fields: [examId], references: [id], onDelete: Cascade)
  
  mode             String         @default("PRACTICE") // "PRACTICE", "TIMED_EXAM"
  listeningScore   Float          @default(0)
  readingScore     Float          @default(0)
  writingScore     Float          @default(0)
  totalScore       Float          @default(0)
  isPassed         Boolean        @default(false)
  durationSeconds  Int            @default(0)
  submittedAt      DateTime       @default(now())
  answers          ExamAnswer[]
  createdAt        DateTime       @default(now())

  @@index([learnerProfileId, examId])
}

model ExamAnswer {
  id             String       @id @default(cuid())
  examAttemptId  String
  examAttempt    ExamAttempt  @relation(fields: [examAttemptId], references: [id], onDelete: Cascade)
  examQuestionId String
  examQuestion   ExamQuestion @relation(fields: [examQuestionId], references: [id], onDelete: Cascade)
  selectedOptionId String?
  userAnswerText String?
  isCorrect      Boolean      @default(false)
  createdAt      DateTime     @default(now())

  @@index([examAttemptId])
}

// ==========================================
// 7. HỘI THOẠI AI (ROLEPLAY SESSIONS)
// ==========================================

model ConversationSession {
  id               String                @id @default(cuid())
  learnerProfileId String
  learnerProfile   LearnerProfile        @relation(fields: [learnerProfileId], references: [id], onDelete: Cascade)
  scenarioCode     String                // "COFFEE_SHOP", "ASKING_DIRECTIONS", "CLASSROOM"
  title            String
  targetHskLevel   String                @default("A0")
  messages         ConversationMessage[]
  createdAt        DateTime              @default(now())
  updatedAt        DateTime              @updatedAt

  @@index([learnerProfileId])
}

model ConversationMessage {
  id                    String              @id @default(cuid())
  conversationSessionId String
  conversationSession   ConversationSession @relation(fields: [conversationSessionId], references: [id], onDelete: Cascade)
  senderRole            String              // "user", "assistant"
  chineseContent        String              // Văn bản chữ Hán
  pinyinContent         String?             // Pinyin phiên âm
  meaningVi             String?             // Bản dịch tiếng Việt
  feedbackVi            String?             // Góp ý sửa lỗi ngữ pháp/từ vựng của AI
  audioUrl              String?
  createdAt             DateTime            @default(now())

  @@index([conversationSessionId, createdAt])
}

// ==========================================
// 8. TIẾN ĐỘ & THỐNG KÊ (ANALYTICS & SESSIONS)
// ==========================================

model StudySession {
  id               String         @id @default(cuid())
  learnerProfileId String
  learnerProfile   LearnerProfile @relation(fields: [learnerProfileId], references: [id], onDelete: Cascade)
  activityType     String         // "LESSON", "FLASHCARD", "LISTENING", "SPEAKING", "WRITING", "EXAM"
  durationMinutes  Float
  itemsCompleted   Int            @default(0)
  recordedAt       DateTime       @default(now())

  @@index([learnerProfileId, recordedAt])
}

model DailyActivity {
  id               String         @id @default(cuid())
  learnerProfileId String
  learnerProfile   LearnerProfile @relation(fields: [learnerProfileId], references: [id], onDelete: Cascade)
  dateString       String         // Format: "YYYY-MM-DD" tính theo múi giờ Asia/Ho_Chi_Minh
  totalMinutes     Int            @default(0)
  lessonsFinished  Int            @default(0)
  cardsReviewed    Int            @default(0)
  isStreakQualified Boolean       @default(false) // Chỉ True khi đạt ngưỡng bài học / thẻ ôn trong ngày
  createdAt        DateTime       @default(now())
  updatedAt        DateTime       @updatedAt

  @@unique([learnerProfileId, dateString])
  @@index([learnerProfileId, dateString])
}

model LearningMilestone {
  id               String         @id @default(cuid())
  learnerProfileId String
  learnerProfile   LearnerProfile @relation(fields: [learnerProfileId], references: [id], onDelete: Cascade)
  milestoneCode    String         // "FIRST_LESSON_DONE", "STREAK_7_DAYS", "HSK1_VOCAB_MASTERED"
  title            String
  description      String?
  achievedAt       DateTime       @default(now())

  @@unique([learnerProfileId, milestoneCode])
}
```

---

### 4. CHIẾN LƯỢC SEED IDEMPOTENT

- Dữ liệu giáo trình (Curriculum, CourseLevels, Modules, Lessons, Sections, Vocabulary, Grammar, Hanzi) được quản lý trong thư mục `prisma/seed/data/`.
- Khi chạy script `npm.cmd run db:seed`:
  - Sử dụng phương thức `upsert` của Prisma dựa trên trường `code` (unique) của từng thực thể.
  - Đảm bảo việc chạy lại lệnh seed nhiều lần **không làm nhân bản dữ liệu**, không làm hỏng khóa ngoại, và **tuyệt đối không xóa bảng `LessonProgress` hay `SpacedRepetitionState` của người học**.

---

### 5. ĐỊNH DẠNG HỢP ĐỒNG DỮ LIỆU BACKUP & RESTORE (JSON SCHEMA)

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "HanziPathBackupData",
  "type": "object",
  "required": ["version", "exportedAt", "profile", "progress", "flashcards", "activities"],
  "properties": {
    "version": { "type": "string", "enum": ["1.0"] },
    "exportedAt": { "type": "string", "format": "date-time" },
    "profile": {
      "type": "object",
      "required": ["displayName", "targetLevel", "settings", "dailyGoal"],
      "properties": {
        "displayName": { "type": "string" },
        "targetLevel": { "type": "string" },
        "settings": { "type": "object" },
        "dailyGoal": { "type": "object" }
      }
    },
    "progress": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["lessonCode", "status", "completedSections", "scorePercent"]
      }
    },
    "flashcards": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["vocabularySimplified", "easeFactor", "intervalDays", "repetitionCount", "state", "nextReviewDate"]
      }
    },
    "activities": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["dateString", "totalMinutes", "lessonsFinished", "cardsReviewed", "isStreakQualified"]
      }
    }
  }
}
```
Mọi file JSON tải lên qua chức năng "Khôi phục dữ liệu" đều được kiểm tra qua Zod theo schema trên trước khi thực hiện ghi dữ liệu.
