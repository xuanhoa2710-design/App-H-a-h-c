export type UserRole = 'student' | 'teacher' | 'admin';
export type GradeLevel = 10 | 11 | 12;
export type TextbookId = 'kntt';
export type CognitiveLevel = 'nhan_biet' | 'thong_hieu' | 'van_dung' | 'van_dung_cao';
export type QuestionType = 'mcq' | 'true_false' | 'short_answer' | 'essay';
export type ExamMode = 'lesson' | 'chapter' | '15min' | 'midterm' | 'final' | 'thpt';
export type AiTutorMode = 'qa' | 'solve' | 'image' | 'tutor' | 'practice';

export type AppSection =
  | 'dashboard'
  | 'curriculum'
  | 'ai-tutor'
  | 'exams'
  | 'virtual-lab'
  | 'library'
  | 'games'
  | 'management';

export const TEXTBOOK_LABELS: Record<TextbookId, string> = {
  kntt: 'Kết nối tri thức với cuộc sống',
};

export const LEVEL_LABELS: Record<CognitiveLevel, string> = {
  nhan_biet: 'Nhận biết',
  thong_hieu: 'Thông hiểu',
  van_dung: 'Vận dụng',
  van_dung_cao: 'Vận dụng cao',
};

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  mcq: 'Trắc nghiệm 4 lựa chọn',
  true_false: 'Đúng / Sai',
  short_answer: 'Trả lời ngắn',
  essay: 'Tự luận / Thực nghiệm',
};

export const EXAM_MODE_LABELS: Record<ExamMode, { label: string; minutes: number; count: number }> = {
  lesson: { label: 'Luyện tập theo bài', minutes: 10, count: 6 },
  chapter: { label: 'Luyện tập theo chương', minutes: 15, count: 10 },
  '15min': { label: 'Kiểm tra 15 phút', minutes: 15, count: 10 },
  midterm: { label: 'Kiểm tra giữa kỳ', minutes: 45, count: 16 },
  final: { label: 'Kiểm tra cuối kỳ', minutes: 45, count: 20 },
  thpt: { label: 'Đề ôn thi tốt nghiệp THPT', minutes: 50, count: 24 },
};

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  role: UserRole;
  requestedRole: 'none' | 'teacher';
  grade: GradeLevel;
  textbook: TextbookId;
  school: string;
  className: string;
  xp: number;
  completedLessonIds: string[];
  weakTopics: string[];
  badges: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface LeaderboardEntry {
  uid: string;
  displayName: string;
  grade: GradeLevel;
  school: string;
  xp: number;
  avgScore: number;
  examsCompleted: number;
  badgesCount: number;
  isPublic: boolean;
  updatedAt?: unknown;
}

export interface LessonQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonExample {
  title: string;
  problem: string;
  solution: string;
}

export interface LessonMindmapNode {
  branch: string;
  items: string[];
}

export interface CurriculumLesson {
  id: string;
  grade: GradeLevel;
  chapterId: string;
  title: string;
  textbook: TextbookId | 'all';
  durationMinutes: number;
  objectives: string[];
  keyPoints: string[];
  theory: string[];
  keyEquations: string[];
  mindmap: LessonMindmapNode[];
  videoSummary: string;
  videoUrl?: string;
  examples: LessonExample[];
  practiceExercises: string[];
  quiz: LessonQuizQuestion[];
  isCustom?: boolean;
  isAiGenerated?: boolean;
  status?: 'draft' | 'pending_review' | 'approved';
  authorName?: string;
  authorId?: string;
}

export interface CurriculumChapter {
  id: string;
  grade: GradeLevel;
  order: number;
  title: string;
  summary: string;
  lessons: CurriculumLesson[];
}

export interface BankQuestion {
  id: string;
  grade: GradeLevel;
  chapterId: string;
  topic: string;
  level: CognitiveLevel;
  type: QuestionType;
  prompt: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  isCustom?: boolean;
  status?: 'draft' | 'approved';
  authorId?: string;
}

export interface ExamResultRecord {
  id?: string;
  studentId: string;
  studentName: string;
  grade: GradeLevel;
  mode: ExamMode;
  title: string;
  topic: string;
  score: number;
  correctCount: number;
  totalCount: number;
  durationSeconds: number;
  weakTopics: string[];
  classroomId: string;
  teacherId: string;
  assignmentId: string;
  createdAt?: unknown;
}

export interface ClassroomRecord {
  id: string;
  teacherId: string;
  teacherName: string;
  name: string;
  grade: GradeLevel;
  school: string;
  joinCode: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ClassroomMemberRecord {
  classroomId: string;
  teacherId: string;
  studentId: string;
  studentName: string;
  grade: GradeLevel;
  avgScore: number;
  completedCount: number;
  teacherNote: string;
  joinedAt?: unknown;
  updatedAt?: unknown;
}

export interface ClassroomAssignmentRecord {
  id: string;
  classroomId: string;
  teacherId: string;
  title: string;
  description: string;
  grade: GradeLevel;
  chapterId: string;
  mode: ExamMode;
  dueDate: string;
  status: 'active' | 'closed';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AiSessionRecord {
  id: string;
  userId: string;
  mode: AiTutorMode;
  grade: GradeLevel;
  title: string;
  messagesCount: number;
  lastMessagePreview: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}
