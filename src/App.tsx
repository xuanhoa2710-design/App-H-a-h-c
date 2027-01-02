import React, { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  ensureUserProfile,
  fetchApprovedCustomLessons,
  fetchApprovedCustomQuestions,
  fetchClassroomAssignments,
  fetchLeaderboard,
  fetchStudentExamResults,
  saveExamResult,
  signInWithGoogle,
  signOutUser,
  syncLeaderboardEntry,
  updateUserProfile,
  type FirestoreCustomLesson,
} from './lib/firebase';
import {
  loadFeatureConfig,
  loadLocalProgress,
  saveFeatureConfig,
  saveLocalProgress,
  type AppFeatureConfig,
  type LocalLearnerProgress,
} from './data/adminSettings';
import type {
  AppSection,
  BankQuestion,
  ClassroomAssignmentRecord,
  ExamResultRecord,
  GradeLevel,
  LeaderboardEntry,
  TextbookId,
  UserProfile,
} from './types';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { CurriculumView } from './components/CurriculumView';
import { ExamCenterView } from './components/ExamCenterView';
import { VirtualLabView } from './components/VirtualLabView';
import { ChemistryLibraryView } from './components/ChemistryLibraryView';
import { ChemGamesView } from './components/ChemGamesView';
import { ManagementView } from './components/ManagementView';

const JOINED_CLASSES_STORAGE = 'chemistry_ai_joined_classes_v1';

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('dashboard');
  const [openGameEditorToken, setOpenGameEditorToken] = useState<number>(0);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('chemistry_ai_theme') === 'dark';
    } catch {
      return false;
    }
  });

  // Admin-only auth state
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [authError, setAuthError] = useState<string | null>(null);

  // Admin-controlled feature switches & Guest learner local progress (no login required)
  const [featureConfig, setFeatureConfig] = useState<AppFeatureConfig>(() => loadFeatureConfig());
  const [localProgress, setLocalProgress] = useState<LocalLearnerProgress>(() => loadLocalProgress());

  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(() => loadLocalProgress().grade);
  const [selectedTextbook, setSelectedTextbook] = useState<TextbookId>('kntt');
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);

  const [examResults, setExamResults] = useState<ExamResultRecord[]>(() => loadLocalProgress().examResults);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [approvedLessons, setApprovedLessons] = useState<FirestoreCustomLesson[]>([]);
  const [customQuestions, setCustomQuestions] = useState<BankQuestion[]>([]);
  const [assignments, setAssignments] = useState<ClassroomAssignmentRecord[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  const isAdmin = userProfile?.role === 'admin';

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem('chemistry_ai_theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [darkMode]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3600);
  }, []);

  const updateLocalProgress = useCallback((updater: (prev: LocalLearnerProgress) => LocalLearnerProgress) => {
    setLocalProgress((prev) => {
      const next = updater(prev);
      saveLocalProgress(next);
      return next;
    });
  }, []);

  const handleUpdateFeatureConfig = useCallback((next: AppFeatureConfig) => {
    setFeatureConfig(next);
    saveFeatureConfig(next);
  }, []);

  const loadAdminData = useCallback(async (profile: UserProfile) => {
    try {
      const [results, board, lessons, questions] = await Promise.all([
        fetchStudentExamResults(profile.uid).catch(() => [] as ExamResultRecord[]),
        fetchLeaderboard().catch(() => [] as LeaderboardEntry[]),
        fetchApprovedCustomLessons().catch(() => [] as FirestoreCustomLesson[]),
        fetchApprovedCustomQuestions().catch(() => [] as BankQuestion[]),
      ]);
      if (results.length > 0) setExamResults(results);
      setLeaderboard(board);
      setApprovedLessons(lessons);
      setCustomQuestions(questions);
    } catch (err) {
      console.error('Error loading admin workspace data:', err);
    }
  }, []);

  // Strict Admin-Only Firebase Auth Listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      setAuthLoading(true);
      setAuthError(null);
      if (!fbUser) {
        setUserProfile(null);
        setAuthLoading(false);
        return;
      }
      try {
        const isBootstrapAdmin =
          Boolean(fbUser.emailVerified) &&
          fbUser.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase();

        const profile = await ensureUserProfile(fbUser);
        if (!isBootstrapAdmin && profile.role !== 'admin') {
          await signOutUser();
          setUserProfile(null);
          setAuthError(
            'Chỉ tài khoản Quản trị viên (Admin) mới có quyền đăng nhập để chỉnh sửa câu hỏi và tính năng. Học sinh có thể học trực tiếp mà không cần đăng nhập.'
          );
          setAuthLoading(false);
          return;
        }

        const adminProfile: UserProfile = { ...profile, role: 'admin', textbook: 'kntt' };
        setUserProfile(adminProfile);
        setSelectedGrade(adminProfile.grade);
        await loadAdminData(adminProfile);
      } catch (err) {
        console.error('Admin auth init error:', err);
        setAuthError('Không thể xác thực quyền Quản trị viên. Vui lòng thử lại.');
      } finally {
        setAuthLoading(false);
      }
    });
    return () => unsub();
  }, [loadAdminData]);

  const handleAdminSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Đăng nhập bị hủy hoặc gặp lỗi.';
      if (!msg.includes('popup-closed-by-user')) {
        setAuthError(`Đăng nhập Quản trị viên chưa thành công: ${msg}`);
      }
    }
  };

  const handleSignOut = async () => {
    await signOutUser();
    setUserProfile(null);
    showToast('Đã thoát chế độ Quản trị viên.');
  };

  const handleAwardXp = useCallback(
    async (xpDelta: number, newBadge?: string) => {
      // Always update local progress so students earn XP & badges without logging in
      updateLocalProgress((prev) => ({
        ...prev,
        xp: prev.xp + xpDelta,
        badges:
          newBadge && !prev.badges.includes(newBadge) ? [...prev.badges, newBadge] : prev.badges,
      }));

      if (!userProfile) return;
      const nextXp = userProfile.xp + xpDelta;
      const nextBadges =
        newBadge && !userProfile.badges.includes(newBadge)
          ? [...userProfile.badges, newBadge]
          : userProfile.badges;

      setUserProfile({ ...userProfile, xp: nextXp, badges: nextBadges });

      const avg =
        examResults.length > 0
          ? examResults.reduce((s, r) => s + r.score, 0) / examResults.length
          : 0;

      try {
        await updateUserProfile(userProfile.uid, { xp: nextXp, badges: nextBadges });
        await syncLeaderboardEntry({
          uid: userProfile.uid,
          displayName: userProfile.displayName,
          grade: userProfile.grade,
          school: userProfile.school,
          xp: nextXp,
          avgScore: avg,
          examsCompleted: examResults.length,
          badgesCount: nextBadges.length,
          isPublic: true,
        });
      } catch {
        // non-blocking
      }
    },
    [userProfile, examResults, updateLocalProgress]
  );

  const handleCompleteLesson = async (lessonId: string, xpReward: number) => {
    const existingCompleted = userProfile?.completedLessonIds ?? localProgress.completedLessonIds;
    if (existingCompleted.includes(lessonId)) {
      showToast('Bài học này đã được ghi nhận hoàn thành.');
      return;
    }

    const nextCompleted = [...existingCompleted, lessonId];
    const nextBadgesBase = userProfile?.badges ?? localProgress.badges;
    const nextBadges =
      nextCompleted.length >= 3 && !nextBadgesBase.includes('Chăm chỉ GDPT 2018')
        ? [...nextBadgesBase, 'Chăm chỉ GDPT 2018']
        : nextBadgesBase;

    updateLocalProgress((prev) => ({
      ...prev,
      completedLessonIds: Array.from(new Set([...prev.completedLessonIds, lessonId])),
      xp: prev.xp + xpReward,
      badges: nextBadges,
    }));
    showToast(`Hoàn thành bài học! +${xpReward} XP`);

    if (!userProfile) return;
    const nextXp = userProfile.xp + xpReward;
    setUserProfile({
      ...userProfile,
      completedLessonIds: nextCompleted,
      xp: nextXp,
      badges: nextBadges,
    });

    try {
      await updateUserProfile(userProfile.uid, {
        completedLessonIds: nextCompleted,
        xp: nextXp,
        badges: nextBadges,
      });
    } catch {
      // handled
    }
  };

  const handleSubmitExamResult = async (record: Omit<ExamResultRecord, 'id' | 'createdAt'>) => {
    const localId = `local_exam_${Date.now()}`;
    const earnedXp = Math.max(20, Math.round(record.score * 10));

    if (!userProfile) {
      const createdLocal: ExamResultRecord = {
        ...record,
        id: localId,
        createdAt: new Date().toISOString(),
      };
      const nextResults = [createdLocal, ...examResults].slice(0, 50);
      setExamResults(nextResults);
      updateLocalProgress((prev) => ({
        ...prev,
        xp: prev.xp + earnedXp,
        weakTopics: Array.from(new Set([...record.weakTopics, ...prev.weakTopics])).slice(0, 15),
        badges:
          record.score >= 8.5 && !prev.badges.includes('Học sinh Giỏi Hóa')
            ? [...prev.badges, 'Học sinh Giỏi Hóa']
            : prev.badges,
        examResults: nextResults,
      }));
      showToast(`Đã lưu kết quả thi (${record.score.toFixed(2)}/10) · +${earnedXp} XP`);
      return;
    }

    const id = await saveExamResult(record);
    const created: ExamResultRecord = { ...record, id };
    const nextResults = [created, ...examResults];
    setExamResults(nextResults);

    const mergedWeak = Array.from(new Set([...record.weakTopics, ...userProfile.weakTopics])).slice(0, 15);
    const nextXp = userProfile.xp + earnedXp;
    const nextBadges =
      record.score >= 8.5 && !userProfile.badges.includes('Học sinh Giỏi Hóa')
        ? [...userProfile.badges, 'Học sinh Giỏi Hóa']
        : userProfile.badges;

    setUserProfile({
      ...userProfile,
      xp: nextXp,
      weakTopics: mergedWeak,
      badges: nextBadges,
    });

    const avg = nextResults.reduce((s, r) => s + r.score, 0) / nextResults.length;
    await updateUserProfile(userProfile.uid, {
      xp: nextXp,
      weakTopics: mergedWeak,
      badges: nextBadges,
    });
    await syncLeaderboardEntry({
      uid: userProfile.uid,
      displayName: userProfile.displayName,
      grade: userProfile.grade,
      school: userProfile.school,
      xp: nextXp,
      avgScore: avg,
      examsCompleted: nextResults.length,
      badgesCount: nextBadges.length,
      isPublic: true,
    });
    const board = await fetchLeaderboard().catch(() => leaderboard);
    setLeaderboard(board);
    showToast(`Đã lưu kết quả thi (${record.score.toFixed(2)}/10) · +${earnedXp} XP`);
  };

  const handleJoinedClassroom = async (classroomId: string) => {
    try {
      const existing: string[] = JSON.parse(localStorage.getItem(JOINED_CLASSES_STORAGE) || '[]');
      const next = Array.from(new Set([classroomId, ...existing])).slice(0, 10);
      localStorage.setItem(JOINED_CLASSES_STORAGE, JSON.stringify(next));
      const newAsgs = await fetchClassroomAssignments(classroomId, true).catch(() => []);
      setAssignments((prev) => {
        const ids = new Set(prev.map((a) => a.id));
        return [...newAsgs.filter((a) => !ids.has(a.id)), ...prev];
      });
    } catch {
      // ignore
    }
  };

  const handleGradeChange = (g: GradeLevel) => {
    setSelectedGrade(g);
    updateLocalProgress((prev) => ({ ...prev, grade: g }));
  };

  // Guard disabled sections for non-admin visitors
  const isSectionDisabled =
    !isAdmin &&
    ((activeSection === 'curriculum' && !featureConfig.enableCurriculum) ||
      (activeSection === 'virtual-lab' && !featureConfig.enableVirtualLab) ||
      (activeSection === 'exams' && !featureConfig.enableExams) ||
      (activeSection === 'library' && !featureConfig.enableLibrary) ||
      (activeSection === 'games' && !featureConfig.enableGames));

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-transparent text-slate-900 dark:text-slate-100 transition-colors">
        <Navbar
          activeSection={activeSection}
          onNavigate={setActiveSection}
          userProfile={userProfile}
          isAdmin={isAdmin}
          featureConfig={featureConfig}
          onSignOut={() => void handleSignOut()}
          darkMode={darkMode}
          onToggleDark={() => setDarkMode((d) => !d)}
        />

        {authError && (
          <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4">
            <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900 text-xs text-rose-800 dark:text-rose-200 flex items-center justify-between gap-2">
              <span>{authError}</span>
              <button type="button" onClick={() => setAuthError(null)} className="font-semibold underline shrink-0">
                Đóng
              </button>
            </div>
          </div>
        )}

        <main className="flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-7 lg:py-8">
          {isSectionDisabled ? (
            <div className="p-8 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 text-center space-y-3 max-w-lg mx-auto">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Tính năng đang được Quản trị viên tạm ẩn
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Chuyên mục này hiện đang được bảo trì hoặc tạm khóa bởi Admin. Bạn có thể quay về Trang chủ để học các chuyên mục khác.
              </p>
              <button
                type="button"
                onClick={() => setActiveSection('dashboard')}
                className="px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold"
              >
                Quay về Trang chủ
              </button>
            </div>
          ) : (
            <>
              {activeSection === 'dashboard' && (
                <DashboardView
                  userProfile={userProfile}
                  localProgress={localProgress}
                  announcement={featureConfig.announcement}
                  examResults={examResults}
                  leaderboard={leaderboard}
                  assignments={assignments}
                  onNavigate={setActiveSection}
                  onSelectGrade={(g) => {
                    handleGradeChange(g);
                    setSelectedLessonId(null);
                    setActiveSection('curriculum');
                  }}
                  onOpenLesson={(g, lessonId) => {
                    handleGradeChange(g);
                    setSelectedLessonId(lessonId);
                    setActiveSection('curriculum');
                  }}
                />
              )}

              {activeSection === 'curriculum' && (
                <CurriculumView
                  selectedGrade={selectedGrade}
                  onSelectGrade={handleGradeChange}
                  selectedTextbook={selectedTextbook}
                  onSelectTextbook={setSelectedTextbook}
                  initialLessonId={selectedLessonId}
                  completedLessonIds={userProfile?.completedLessonIds ?? localProgress.completedLessonIds}
                  approvedCustomLessons={approvedLessons}
                  onCompleteLesson={(id, xp) => void handleCompleteLesson(id, xp)}
                />
              )}

              {activeSection === 'exams' && (
                <ExamCenterView
                  userProfile={userProfile}
                  customQuestions={customQuestions}
                  examResults={examResults}
                  onSubmitExamResult={handleSubmitExamResult}
                />
              )}

              {activeSection === 'virtual-lab' && (
                <VirtualLabView onAwardXp={(xp, badge) => void handleAwardXp(xp, badge)} />
              )}

              {activeSection === 'library' && <ChemistryLibraryView />}

              {activeSection === 'games' && (
                <ChemGamesView
                  isAdmin={isAdmin}
                  openEditorToken={openGameEditorToken}
                  onAwardXp={(xp, badge) => void handleAwardXp(xp, badge)}
                />
              )}

              {activeSection === 'management' && (
                <ManagementView
                  userProfile={userProfile}
                  authLoading={authLoading}
                  featureConfig={featureConfig}
                  onUpdateFeatureConfig={handleUpdateFeatureConfig}
                  onOpenGameBankEditor={() => {
                    setOpenGameEditorToken((t) => t + 1);
                    setActiveSection('games');
                  }}
                  examResults={examResults}
                  onSignIn={() => void handleAdminSignIn()}
                  onProfileUpdated={(next) => {
                    setUserProfile(next);
                    setSelectedGrade(next.grade);
                    setSelectedTextbook(next.textbook);
                  }}
                  onContentChanged={() => {
                    if (userProfile) void loadAdminData(userProfile);
                  }}
                  onJoinedClassroom={(cid) => void handleJoinedClassroom(cid)}
                />
              )}
            </>
          )}
        </main>

        {/* Clean Quiet Footer */}
        <footer className="border-t border-sky-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-950/90 backdrop-blur-md mt-8 sm:mt-12 pb-20 md:pb-0">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3 text-center sm:text-left text-xs text-slate-600 dark:text-slate-400">
            <p className="font-semibold text-sky-950 dark:text-slate-200">
              CHEMISTRY AI – Học Hóa Thông Minh 10–11–12 · created by Trương Xuân Hòa
            </p>
            <p>Khám phá thế giới hóa học – Hiểu bản chất – Làm chủ tri thức</p>
          </div>
        </footer>

        {/* Subtle Non-Intrusive Toast Notification */}
        {toast && (
          <div className="fixed bottom-20 md:bottom-5 left-3 right-3 sm:left-auto sm:right-5 z-50 sm:max-w-sm px-4 py-3 rounded-xl bg-slate-900 dark:bg-sky-700 text-white text-xs font-semibold shadow-lg border border-slate-700 dark:border-sky-500">
            {toast}
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}
