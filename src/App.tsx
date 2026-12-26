import React, { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import {
  auth,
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
import { ChemAiTutorView } from './components/ChemAiTutorView';
import { ExamCenterView } from './components/ExamCenterView';
import { VirtualLabView } from './components/VirtualLabView';
import { ChemistryLibraryView } from './components/ChemistryLibraryView';
import { ChemGamesView } from './components/ChemGamesView';
import { ManagementView } from './components/ManagementView';

const JOINED_CLASSES_STORAGE = 'chemistry_ai_joined_classes_v1';

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('dashboard');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('chemistry_ai_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [authError, setAuthError] = useState<string | null>(null);

  // Domain state synced with Firestore
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(10);
  const [selectedTextbook, setSelectedTextbook] = useState<TextbookId>('kntt');
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [aiInitialPrompt, setAiInitialPrompt] = useState<string | null>(null);
  const [aiInitialGrade, setAiInitialGrade] = useState<GradeLevel | undefined>(undefined);

  const [examResults, setExamResults] = useState<ExamResultRecord[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [approvedLessons, setApprovedLessons] = useState<FirestoreCustomLesson[]>([]);
  const [customQuestions, setCustomQuestions] = useState<BankQuestion[]>([]);
  const [assignments, setAssignments] = useState<ClassroomAssignmentRecord[]>([]);
  const [toast, setToast] = useState<string | null>(null);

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

  const loadAuthenticatedData = useCallback(async (profile: UserProfile) => {
    try {
      const [results, board, lessons, questions] = await Promise.all([
        fetchStudentExamResults(profile.uid).catch(() => [] as ExamResultRecord[]),
        fetchLeaderboard().catch(() => [] as LeaderboardEntry[]),
        fetchApprovedCustomLessons().catch(() => [] as FirestoreCustomLesson[]),
        fetchApprovedCustomQuestions().catch(() => [] as BankQuestion[]),
      ]);
      setExamResults(results);
      setLeaderboard(board);
      setApprovedLessons(lessons);
      setCustomQuestions(questions);

      // Load assignments from any classrooms the student has joined
      try {
        const stored = JSON.parse(localStorage.getItem(JOINED_CLASSES_STORAGE) || '[]');
        if (Array.isArray(stored) && stored.length > 0) {
          const asgLists = await Promise.all(
            stored.slice(0, 5).map((cid: string) => fetchClassroomAssignments(cid, true).catch(() => []))
          );
          setAssignments(asgLists.flat());
        }
      } catch {
        // ignore
      }
    } catch (err) {
      console.error('Error loading user workspace data:', err);
    }
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      setAuthLoading(true);
      setAuthError(null);
      if (!fbUser) {
        setUserProfile(null);
        setExamResults([]);
        setLeaderboard([]);
        setAssignments([]);
        setAuthLoading(false);
        return;
      }
      try {
        const profile = await ensureUserProfile(fbUser);
        setUserProfile(profile);
        setSelectedGrade(profile.grade);
        setSelectedTextbook(profile.textbook);
        await loadAuthenticatedData(profile);
      } catch (err) {
        console.error('Auth profile init error:', err);
        setAuthError('Không thể đồng bộ hồ sơ tài khoản Firebase. Vui lòng thử đăng nhập lại.');
      } finally {
        setAuthLoading(false);
      }
    });
    return () => unsub();
  }, [loadAuthenticatedData]);

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Đăng nhập bị hủy hoặc gặp lỗi.';
      if (!msg.includes('popup-closed-by-user')) {
        setAuthError(`Đăng nhập Google chưa thành công: ${msg}`);
      }
    }
  };

  const handleSignOut = async () => {
    await signOutUser();
    showToast('Đã đăng xuất khỏi hệ thống.');
  };

  const handleAwardXp = useCallback(
    async (xpDelta: number, newBadge?: string) => {
      if (!userProfile) return;
      const nextXp = userProfile.xp + xpDelta;
      const nextBadges =
        newBadge && !userProfile.badges.includes(newBadge)
          ? [...userProfile.badges, newBadge]
          : userProfile.badges;

      const updated: UserProfile = {
        ...userProfile,
        xp: nextXp,
        badges: nextBadges,
      };
      setUserProfile(updated);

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
        const board = await fetchLeaderboard().catch(() => leaderboard);
        setLeaderboard(board);
      } catch {
        // non-blocking
      }
    },
    [userProfile, examResults, leaderboard]
  );

  const handleCompleteLesson = async (lessonId: string, xpReward: number) => {
    if (!userProfile) {
      showToast('Hãy đăng nhập để lưu tiến độ hoàn thành bài học và tích lũy XP!');
      return;
    }
    if (userProfile.completedLessonIds.includes(lessonId)) {
      showToast('Bài học này đã được ghi nhận hoàn thành.');
      return;
    }
    const nextCompleted = [...userProfile.completedLessonIds, lessonId];
    const nextXp = userProfile.xp + xpReward;
    const nextBadges =
      nextCompleted.length >= 3 && !userProfile.badges.includes('Chăm chỉ GDPT 2018')
        ? [...userProfile.badges, 'Chăm chỉ GDPT 2018']
        : userProfile.badges;

    const updated: UserProfile = {
      ...userProfile,
      completedLessonIds: nextCompleted,
      xp: nextXp,
      badges: nextBadges,
    };
    setUserProfile(updated);
    showToast(`Hoàn thành bài học! +${xpReward} XP`);

    try {
      await updateUserProfile(userProfile.uid, {
        completedLessonIds: nextCompleted,
        xp: nextXp,
        badges: nextBadges,
      });
      const avg =
        examResults.length > 0
          ? examResults.reduce((s, r) => s + r.score, 0) / examResults.length
          : 0;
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
      // handled
    }
  };

  const handleSubmitExamResult = async (record: Omit<ExamResultRecord, 'id' | 'createdAt'>) => {
    const id = await saveExamResult(record);
    const created: ExamResultRecord = { ...record, id };
    const nextResults = [created, ...examResults];
    setExamResults(nextResults);

    if (userProfile) {
      const mergedWeak = Array.from(new Set([...record.weakTopics, ...userProfile.weakTopics])).slice(0, 15);
      const earnedXp = Math.max(20, Math.round(record.score * 10));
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
    }
  };

  const handleAskAi = (prompt: string, grade: GradeLevel) => {
    setAiInitialPrompt(prompt);
    setAiInitialGrade(grade);
    setActiveSection('ai-tutor');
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

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-transparent text-slate-900 dark:text-slate-100 transition-colors">
        <Navbar
          activeSection={activeSection}
          onNavigate={setActiveSection}
          userProfile={userProfile}
          authLoading={authLoading}
          onSignIn={() => void handleSignIn()}
          onSignOut={() => void handleSignOut()}
          darkMode={darkMode}
          onToggleDark={() => setDarkMode((d) => !d)}
        />

        {authError && (
          <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4">
            <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900 text-xs text-rose-800 dark:text-rose-200 flex items-center justify-between gap-2">
              <span>{authError}</span>
              <button type="button" onClick={() => setAuthError(null)} className="font-semibold underline">
                Đóng
              </button>
            </div>
          </div>
        )}

        <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {activeSection === 'dashboard' && (
            <DashboardView
              userProfile={userProfile}
              examResults={examResults}
              leaderboard={leaderboard}
              assignments={assignments}
              onNavigate={setActiveSection}
              onSelectGrade={(g) => {
                setSelectedGrade(g);
                setSelectedLessonId(null);
                setActiveSection('curriculum');
              }}
              onOpenLesson={(g, lessonId) => {
                setSelectedGrade(g);
                setSelectedLessonId(lessonId);
                setActiveSection('curriculum');
              }}
              onSignIn={() => void handleSignIn()}
            />
          )}

          {activeSection === 'curriculum' && (
            <CurriculumView
              selectedGrade={selectedGrade}
              onSelectGrade={setSelectedGrade}
              selectedTextbook={selectedTextbook}
              onSelectTextbook={setSelectedTextbook}
              initialLessonId={selectedLessonId}
              completedLessonIds={userProfile?.completedLessonIds ?? []}
              approvedCustomLessons={approvedLessons}
              onCompleteLesson={(id, xp) => void handleCompleteLesson(id, xp)}
              onAskAiAboutLesson={handleAskAi}
            />
          )}

          {activeSection === 'ai-tutor' && (
            <ChemAiTutorView
              userProfile={userProfile}
              examResults={examResults}
              initialPrompt={aiInitialPrompt}
              initialGrade={aiInitialGrade}
              onClearInitialPrompt={() => setAiInitialPrompt(null)}
              onAwardXp={(xp, badge) => void handleAwardXp(xp, badge)}
            />
          )}

          {activeSection === 'exams' && (
            <ExamCenterView
              userProfile={userProfile}
              customQuestions={customQuestions}
              examResults={examResults}
              onSubmitExamResult={handleSubmitExamResult}
              onAskAiExplain={handleAskAi}
            />
          )}

          {activeSection === 'virtual-lab' && (
            <VirtualLabView onAwardXp={(xp, badge) => void handleAwardXp(xp, badge)} />
          )}

          {activeSection === 'library' && <ChemistryLibraryView />}

          {activeSection === 'games' && (
            <ChemGamesView onAwardXp={(xp, badge) => void handleAwardXp(xp, badge)} />
          )}

          {activeSection === 'management' && (
            <ManagementView
              userProfile={userProfile}
              examResults={examResults}
              onSignIn={() => void handleSignIn()}
              onProfileUpdated={(next) => {
                setUserProfile(next);
                setSelectedGrade(next.grade);
                setSelectedTextbook(next.textbook);
              }}
              onContentChanged={() => {
                if (userProfile) void loadAuthenticatedData(userProfile);
              }}
              onJoinedClassroom={(cid) => void handleJoinedClassroom(cid)}
            />
          )}
        </main>

        {/* Clean Quiet Footer */}
        <footer className="border-t border-sky-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-950/90 backdrop-blur-md mt-12">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
            <p className="font-semibold text-sky-950 dark:text-slate-200">
              CHEMISTRY AI – Học Hóa Thông Minh 10–11–12 · Chương trình GDPT 2018
            </p>
            <p>Khám phá thế giới hóa học – Hiểu bản chất – Làm chủ tri thức</p>
          </div>
        </footer>

        {/* Subtle Non-Intrusive Toast Notification */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 max-w-sm px-4 py-3 rounded-xl bg-slate-900 dark:bg-sky-700 text-white text-xs font-semibold shadow-lg border border-slate-700 dark:border-sky-500">
            {toast}
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}
