import type { ExamResultRecord, GradeLevel } from '../types';

export interface AppFeatureConfig {
  enableCurriculum: boolean;
  enableVirtualLab: boolean;
  enableExams: boolean;
  enableLibrary: boolean;
  enableGames: boolean;
  announcement: string;
}

export const DEFAULT_FEATURE_CONFIG: AppFeatureConfig = {
  enableCurriculum: true,
  enableVirtualLab: true,
  enableExams: true,
  enableLibrary: true,
  enableGames: true,
  announcement: '',
};

const FEATURE_STORAGE_KEY = 'chemistry_kntt_admin_features_v1';
const LOCAL_PROGRESS_KEY = 'chemistry_kntt_local_progress_v1';

export interface LocalLearnerProgress {
  grade: GradeLevel;
  xp: number;
  completedLessonIds: string[];
  badges: string[];
  weakTopics: string[];
  examResults: ExamResultRecord[];
}

export const DEFAULT_LOCAL_PROGRESS: LocalLearnerProgress = {
  grade: 10,
  xp: 0,
  completedLessonIds: [],
  badges: ['Người mở đầu'],
  weakTopics: [],
  examResults: [],
};

export function loadFeatureConfig(): AppFeatureConfig {
  try {
    const raw = localStorage.getItem(FEATURE_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_FEATURE_CONFIG };
    const parsed = JSON.parse(raw) as Partial<AppFeatureConfig>;
    return {
      enableCurriculum: parsed.enableCurriculum ?? true,
      enableVirtualLab: parsed.enableVirtualLab ?? true,
      enableExams: parsed.enableExams ?? true,
      enableLibrary: parsed.enableLibrary ?? true,
      enableGames: parsed.enableGames ?? true,
      announcement: typeof parsed.announcement === 'string' ? parsed.announcement.slice(0, 300) : '',
    };
  } catch {
    return { ...DEFAULT_FEATURE_CONFIG };
  }
}

export function saveFeatureConfig(config: AppFeatureConfig): void {
  try {
    localStorage.setItem(FEATURE_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // ignore storage quota errors
  }
}

export function loadLocalProgress(): LocalLearnerProgress {
  try {
    const raw = localStorage.getItem(LOCAL_PROGRESS_KEY);
    if (!raw) return { ...DEFAULT_LOCAL_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<LocalLearnerProgress>;
    return {
      grade: parsed.grade === 11 || parsed.grade === 12 ? parsed.grade : 10,
      xp: typeof parsed.xp === 'number' && parsed.xp >= 0 ? parsed.xp : 0,
      completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [],
      badges: Array.isArray(parsed.badges) && parsed.badges.length > 0 ? parsed.badges : ['Người mở đầu'],
      weakTopics: Array.isArray(parsed.weakTopics) ? parsed.weakTopics : [],
      examResults: Array.isArray(parsed.examResults) ? parsed.examResults.slice(0, 50) : [],
    };
  } catch {
    return { ...DEFAULT_LOCAL_PROGRESS };
  }
}

export function saveLocalProgress(progress: LocalLearnerProgress): void {
  try {
    localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota errors
  }
}
