import React, { useEffect, useState } from 'react';
import * as XLSX from 'xlsx';
import {
  BookPlus,
  CheckCircle2,
  Download,
  Edit3,
  Gamepad2,
  GraduationCap,
  Loader2,
  LogIn,
  Plus,
  ShieldCheck,
  Sliders,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CURRICULUM_CHAPTERS } from '../data/curriculum';
import {
  adminUpdateUserRole,
  createClassroom,
  createClassroomAssignment,
  fetchAllUsersForAdmin,
  fetchClassroomAssignments,
  fetchClassroomMembers,
  fetchMyCustomLessons,
  fetchTeacherClassrooms,
  joinClassroomByCode,
  saveCustomLesson,
  saveCustomQuestion,
  syncLeaderboardEntry,
  updateMemberTeacherNote,
  updateUserProfile,
  type FirestoreCustomLesson,
} from '../lib/firebase';
import {
  EXAM_MODE_LABELS,
  LEVEL_LABELS,
  QUESTION_TYPE_LABELS,
  TEXTBOOK_LABELS,
  type ClassroomAssignmentRecord,
  type ClassroomMemberRecord,
  type ClassroomRecord,
  type CognitiveLevel,
  type ExamMode,
  type ExamResultRecord,
  type GradeLevel,
  type QuestionType,
  type TextbookId,
  type UserProfile,
  type UserRole,
} from '../types';

import { ChemText } from './ChemText';
import type { AppFeatureConfig } from '../data/adminSettings';

interface ManagementViewProps {
  userProfile: UserProfile | null;
  authLoading: boolean;
  featureConfig: AppFeatureConfig;
  onUpdateFeatureConfig: (next: AppFeatureConfig) => void;
  onOpenGameBankEditor: () => void;
  examResults: ExamResultRecord[];
  onSignIn: () => void;
  onProfileUpdated: (next: UserProfile) => void;
  onContentChanged: () => void;
  onJoinedClassroom: (classroomId: string) => void;
}

type ManageTab = 'features' | 'teacher-content' | 'teacher-class' | 'admin' | 'profile';

export function ManagementView({
  userProfile,
  authLoading,
  featureConfig,
  onUpdateFeatureConfig,
  onOpenGameBankEditor,
  examResults,
  onSignIn,
  onProfileUpdated,
  onContentChanged,
  onJoinedClassroom,
}: ManagementViewProps) {
  const isTeacherOrAdmin = userProfile?.role === 'teacher' || userProfile?.role === 'admin';
  const isAdmin = userProfile?.role === 'admin';

  const [tab, setTab] = useState<ManageTab>('features');
  const [announcementDraft, setAnnouncementDraft] = useState(featureConfig.announcement);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Student Profile Form
  const [displayName, setDisplayName] = useState(userProfile?.displayName ?? '');
  const [grade, setGrade] = useState<GradeLevel>(userProfile?.grade ?? 10);
  const [textbook, setTextbook] = useState<TextbookId>(userProfile?.textbook ?? 'kntt');
  const [school, setSchool] = useState(userProfile?.school ?? '');
  const [className, setClassName] = useState(userProfile?.className ?? '');
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  // Teacher Classrooms
  const [classrooms, setClassrooms] = useState<ClassroomRecord[]>([]);
  const [selectedClassId, setSelectedClassId] = useState<string>('');
  const [members, setMembers] = useState<ClassroomMemberRecord[]>([]);
  const [assignments, setAssignments] = useState<ClassroomAssignmentRecord[]>([]);
  const [newClassName, setNewClassName] = useState('');
  const [newClassGrade, setNewClassGrade] = useState<GradeLevel>(10);
  const [newAsgTitle, setNewAsgTitle] = useState('');
  const [newAsgDesc, setNewAsgDesc] = useState('');
  const [newAsgMode, setNewAsgMode] = useState<ExamMode>('15min');
  const [newAsgDue, setNewAsgDue] = useState('2026-12-15');
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  // Teacher Content Authoring & AI Draft Moderation
  const [myLessons, setMyLessons] = useState<FirestoreCustomLesson[]>([]);
  const [lessonGrade, setLessonGrade] = useState<GradeLevel>(10);
  const [lessonChapterId, setLessonChapterId] = useState('g10-c1');
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonTextbook, setLessonTextbook] = useState<TextbookId | 'all'>('kntt');
  const [lessonTheory, setLessonTheory] = useState('');
  const [lessonExamples, setLessonExamples] = useState('');
  const [lessonMindmap, setLessonMindmap] = useState('');
  const [lessonVideoUrl, setLessonVideoUrl] = useState('');
  const [lessonIsAi, setLessonIsAi] = useState(false);
  const [draftLoading, setDraftLoading] = useState(false);

  // Teacher Custom Question Form
  const [qGrade, setQGrade] = useState<GradeLevel>(10);
  const [qChapterId, setQChapterId] = useState('g10-c1');
  const [qTopic, setQTopic] = useState('Cấu tạo nguyên tử');
  const [qLevel, setQLevel] = useState<CognitiveLevel>('thong_hieu');
  const [qType, setQType] = useState<QuestionType>('mcq');
  const [qPrompt, setQPrompt] = useState('');
  const [qOptionsText, setQOptionsText] = useState('Phương án A\nPhương án B\nPhương án C\nPhương án D');
  const [qCorrect, setQCorrect] = useState('');
  const [qExplain, setQExplain] = useState('');

  // Admin Users
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  const [loadingAdmin, setLoadingAdmin] = useState(false);

  useEffect(() => {
    if (userProfile) {
      setDisplayName(userProfile.displayName);
      setGrade(userProfile.grade);
      setTextbook(userProfile.textbook);
      setSchool(userProfile.school);
      setClassName(userProfile.className);
    }
  }, [userProfile]);

  useEffect(() => {
    if (!userProfile || !isTeacherOrAdmin) return;
    void (async () => {
      try {
        const cls = await fetchTeacherClassrooms(userProfile.uid);
        setClassrooms(cls);
        if (cls.length > 0 && !selectedClassId) {
          setSelectedClassId(cls[0].id);
        }
        const mine = await fetchMyCustomLessons(userProfile.uid);
        setMyLessons(mine);
      } catch {
        // Handled cleanly
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userProfile?.uid, isTeacherOrAdmin]);

  useEffect(() => {
    if (!userProfile || !selectedClassId || !isTeacherOrAdmin) return;
    void (async () => {
      try {
        const [mem, asg] = await Promise.all([
          fetchClassroomMembers(selectedClassId, userProfile.uid),
          fetchClassroomAssignments(selectedClassId, false),
        ]);
        setMembers(mem);
        setAssignments(asg);
        const notes: Record<string, string> = {};
        mem.forEach((m) => {
          notes[m.studentId] = m.teacherNote;
        });
        setNoteDrafts(notes);
      } catch {
        // ignore
      }
    })();
  }, [selectedClassId, userProfile, isTeacherOrAdmin]);

  useEffect(() => {
    if (!isAdmin || tab !== 'admin') return;
    setLoadingAdmin(true);
    void fetchAllUsersForAdmin()
      .then((u) => setAllUsers(u))
      .catch(() => setErrorMsg('Không thể tải danh sách tài khoản hệ thống.'))
      .finally(() => setLoadingAdmin(false));
  }, [isAdmin, tab]);

  if (!userProfile || !isAdmin) {
    return (
      <div className="p-6 sm:p-10 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs text-center space-y-4 max-w-xl mx-auto">
        <div className="w-12 h-12 rounded-2xl bg-sky-100 dark:bg-slate-800 text-sky-700 dark:text-cyan-400 flex items-center justify-center mx-auto">
          <ShieldCheck className="w-7 h-7" />
        </div>
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Cổng Quản trị viên (Chỉ dành cho Admin)
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Học sinh có thể sử dụng <strong>toàn bộ bài học, phòng thí nghiệm ảo, thư viện 3D, luyện thi và trò chơi</strong> trực tiếp mà <strong>không cần đăng nhập</strong>. Chỉ tài khoản Quản trị viên (Admin) mới được phép đăng nhập để chỉnh sửa ngân hàng câu hỏi và quản lý các tính năng của ứng dụng.
        </p>
        <button
          type="button"
          disabled={authLoading}
          onClick={onSignIn}
          className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 disabled:opacity-60 text-white text-sm font-semibold"
        >
          <LogIn className="w-4 h-4" />
          <span>{authLoading ? 'Đang xác thực...' : 'Đăng nhập Admin bằng Google'}</span>
        </button>
      </div>
    );
  }

  const avgScore =
    examResults.length > 0
      ? Number((examResults.reduce((s, r) => s + r.score, 0) / examResults.length).toFixed(2))
      : 0;

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setErrorMsg(null);
    setNotice(null);
    try {
      await updateUserProfile(userProfile.uid, {
        displayName,
        grade,
        textbook,
        school,
        className,
      });
      await syncLeaderboardEntry({
        uid: userProfile.uid,
        displayName,
        grade,
        school,
        xp: userProfile.xp,
        avgScore,
        examsCompleted: examResults.length,
        badgesCount: userProfile.badges.length,
        isPublic: true,
      });
      onProfileUpdated({
        ...userProfile,
        displayName,
        grade,
        textbook,
        school,
        className,
      });
      setNotice('Đã lưu cập nhật hồ sơ học tập thành công!');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Lỗi cập nhật hồ sơ.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleRequestTeacher = async () => {
    setErrorMsg(null);
    try {
      await updateUserProfile(userProfile.uid, { requestedRole: 'teacher' });
      onProfileUpdated({ ...userProfile, requestedRole: 'teacher' });
      setNotice('Đã gửi yêu cầu cấp quyền Giáo viên tới Quản trị viên hệ thống.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không thể gửi yêu cầu.');
    }
  };

  const handleJoinClass = async () => {
    setErrorMsg(null);
    setNotice(null);
    try {
      const cls = await joinClassroomByCode(joinCodeInput, {
        uid: userProfile.uid,
        displayName: userProfile.displayName,
        grade: userProfile.grade,
        avgScore,
        completedCount: examResults.length,
      });
      setJoinCodeInput('');
      onJoinedClassroom(cls.id);
      setNotice(`Đã tham gia lớp "${cls.name}" (GV: ${cls.teacherName}) thành công!`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không thể tham gia lớp học.');
    }
  };

  const handleCreateClassroom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClassName.trim()) return;
    setErrorMsg(null);
    try {
      const created = await createClassroom({
        teacherId: userProfile.uid,
        teacherName: userProfile.displayName,
        name: newClassName.trim(),
        grade: newClassGrade,
        school: userProfile.school || 'Trường THPT',
      });
      setClassrooms((prev) => [created, ...prev]);
      setSelectedClassId(created.id);
      setNewClassName('');
      setNotice(`Đã tạo lớp "${created.name}" với mã tham gia: ${created.joinCode}`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không thể tạo lớp học.');
    }
  };

  const handleCreateAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClassId || !newAsgTitle.trim()) return;
    const activeCls = classrooms.find((c) => c.id === selectedClassId);
    try {
      const asg = await createClassroomAssignment(selectedClassId, {
        teacherId: userProfile.uid,
        title: newAsgTitle.trim(),
        description: newAsgDesc.trim() || 'Hoàn thành bài kiểm tra đúng hạn để hệ thống tổng hợp điểm.',
        grade: activeCls?.grade ?? 10,
        chapterId: 'all',
        mode: newAsgMode,
        dueDate: newAsgDue,
        status: 'active',
      });
      setAssignments((prev) => [asg, ...prev]);
      setNewAsgTitle('');
      setNewAsgDesc('');
      setNotice(`Đã giao bài "${asg.title}" tới lớp ${activeCls?.name ?? selectedClassId}.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không thể giao bài tập.');
    }
  };

  const handleExportExcel = () => {
    const activeCls = classrooms.find((c) => c.id === selectedClassId);
    const rows = members.map((m, idx) => ({
      STT: idx + 1,
      'Họ và tên học sinh': m.studentName,
      'Khối lớp': m.grade,
      'Số bài đã làm': m.completedCount,
      'Điểm trung bình': m.avgScore,
      'Nhận xét của giáo viên': m.teacherNote || '',
    }));

    const ws = XLSX.utils.json_to_sheet(
      rows.length > 0
        ? rows
        : [
            {
              STT: 1,
              'Họ và tên học sinh': 'Chưa có học sinh tham gia lớp',
              'Khối lớp': activeCls?.grade ?? 10,
              'Số bài đã làm': 0,
              'Điểm trung bình': 0,
              'Nhận xét của giáo viên': '',
            },
          ]
    );
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'BangDiemHoaHoc');
    XLSX.writeFile(wb, `BaoCao_ChemistryAI_${activeCls?.joinCode || 'LopHoc'}.xlsx`);
    setNotice('Đã xuất tệp báo cáo bảng điểm Excel (.xlsx) thành công!');
  };

  const handleGenerateAiDraft = async () => {
    if (!lessonTitle.trim()) {
      setErrorMsg('Vui lòng nhập tên bài học trước khi nhờ AI soạn bản nháp.');
      return;
    }
    setDraftLoading(true);
    setErrorMsg(null);
    try {
      const chapTitle =
        CURRICULUM_CHAPTERS.find((c) => c.id === lessonChapterId)?.title ?? '';
      const res = await fetch('/api/gemini/lesson-draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grade: lessonGrade,
          chapterTitle: chapTitle,
          lessonTitle,
          textbook: lessonTextbook === 'all' ? 'kntt' : lessonTextbook,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Lỗi soạn nháp AI.');
      setLessonTheory(data.theory || '');
      setLessonExamples(data.examples || '');
      setLessonMindmap(data.mindmapSummary || '');
      setLessonIsAi(true);
      setNotice(
        'AI đã tạo bản nháp! Lưu ý: Nội dung này đang ở trạng thái nháp chờ giáo viên kiểm duyệt, chỉnh sửa và nhấn "Phê duyệt công bố" mới hiển thị cho học sinh.'
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Lỗi kết nối AI soạn bài.');
    } finally {
      setDraftLoading(false);
    }
  };

  const handleSaveLesson = async (status: 'draft' | 'approved') => {
    if (!lessonTitle.trim() || !lessonTheory.trim()) {
      setErrorMsg('Vui lòng nhập đầy đủ tên bài học và nội dung lý thuyết.');
      return;
    }
    setErrorMsg(null);
    try {
      await saveCustomLesson({
        grade: lessonGrade,
        chapterId: lessonChapterId,
        title: lessonTitle.trim(),
        textbook: lessonTextbook,
        objectives: ['Nắm vững bản chất hóa học và vận dụng giải bài tập thực tế.'],
        keyPoints: lessonMindmap
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 6),
        theory: lessonTheory.trim(),
        examples: lessonExamples.trim(),
        mindmapSummary: lessonMindmap.trim(),
        videoUrl: lessonVideoUrl.trim(),
        status,
        isAiGenerated: lessonIsAi,
        authorId: userProfile.uid,
        authorName: userProfile.displayName,
      });
      const updated = await fetchMyCustomLessons(userProfile.uid);
      setMyLessons(updated);
      setLessonTitle('');
      setLessonTheory('');
      setLessonExamples('');
      setLessonMindmap('');
      setLessonVideoUrl('');
      setLessonIsAi(false);
      onContentChanged();
      setNotice(
        status === 'approved'
          ? 'Đã phê duyệt và công bố bài học vào thư viện chính thức!'
          : 'Đã lưu bài học ở trạng thái bản nháp (chưa công bố cho học sinh).'
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không thể lưu bài học.');
    }
  };

  const handleSaveQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!qPrompt.trim() || !qCorrect.trim() || !qExplain.trim()) {
      setErrorMsg('Vui lòng nhập đủ nội dung câu hỏi, đáp án đúng và giải thích.');
      return;
    }
    try {
      await saveCustomQuestion({
        grade: qGrade,
        chapterId: qChapterId,
        topic: qTopic.trim() || 'Hóa học THPT',
        level: qLevel,
        type: qType,
        prompt: qPrompt.trim(),
        options:
          qType === 'mcq'
            ? qOptionsText
                .split('\n')
                .map((s) => s.trim())
                .filter(Boolean)
            : qType === 'true_false'
            ? ['Đúng', 'Sai']
            : [],
        correctAnswer: qCorrect.trim(),
        explanation: qExplain.trim(),
        status: 'approved',
        authorId: userProfile.uid,
      });
      setQPrompt('');
      setQCorrect('');
      setQExplain('');
      onContentChanged();
      setNotice('Đã thêm câu hỏi mới vào Ngân hàng đề chính thức!');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không thể lưu câu hỏi.');
    }
  };

  const chaptersForLessonGrade = CURRICULUM_CHAPTERS.filter((c) => c.grade === lessonGrade);
  const chaptersForQGrade = CURRICULUM_CHAPTERS.filter((c) => c.grade === qGrade);

  const memberChartData = members.map((m) => ({
    name: m.studentName.split(' ').slice(-2).join(' '),
    'Điểm TB': m.avgScore,
  }));

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-sky-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Bảng điều khiển Quản trị viên (Admin)
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Quản trị viên: <strong>{userProfile.displayName}</strong> ({userProfile.email}) · Toàn quyền chỉnh sửa câu hỏi &amp; tính năng
          </p>
        </div>

        {/* Admin Tabs */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-sky-100/70 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 overflow-x-auto no-scrollbar max-w-full">
          <button
            type="button"
            onClick={() => setTab('features')}
            className={`min-h-[40px] sm:min-h-0 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 ${
              tab === 'features'
                ? 'bg-white dark:bg-slate-800 text-sky-700 dark:text-cyan-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Tính năng &amp; Ngân hàng câu hỏi
          </button>
          <button
            type="button"
            onClick={() => setTab('teacher-content')}
            className={`min-h-[40px] sm:min-h-0 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 ${
              tab === 'teacher-content'
                ? 'bg-white dark:bg-slate-800 text-sky-700 dark:text-cyan-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Soạn đề &amp; Bài giảng
          </button>
          <button
            type="button"
            onClick={() => setTab('teacher-class')}
            className={`min-h-[40px] sm:min-h-0 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 ${
              tab === 'teacher-class'
                ? 'bg-white dark:bg-slate-800 text-sky-700 dark:text-cyan-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Lớp học &amp; Giao bài
          </button>
          <button
            type="button"
            onClick={() => setTab('admin')}
            className={`min-h-[40px] sm:min-h-0 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 ${
              tab === 'admin'
                ? 'bg-white dark:bg-slate-800 text-sky-700 dark:text-cyan-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Phân quyền Admin
          </button>
          <button
            type="button"
            onClick={() => setTab('profile')}
            className={`min-h-[40px] sm:min-h-0 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 ${
              tab === 'profile'
                ? 'bg-white dark:bg-slate-800 text-sky-700 dark:text-cyan-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Hồ sơ
          </button>
        </div>
      </div>

      {notice && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-sm text-emerald-900 dark:text-emerald-200 flex items-center justify-between gap-2">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice(null)} className="text-xs font-semibold underline">
            Đóng
          </button>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-sm text-rose-900 dark:text-rose-200 flex items-center justify-between gap-2">
          <span>{errorMsg}</span>
          <button type="button" onClick={() => setErrorMsg(null)} className="text-xs font-semibold underline">
            Đóng
          </button>
        </div>
      )}

      {/* TAB 0: ADMIN FEATURE TOGGLES & QUICK QUESTION EDITORS */}
      {tab === 'features' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-5">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sliders className="w-5 h-5 text-sky-700 dark:text-cyan-400" />
                <span>Bật / Tắt các tính năng học tập</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Kiểm soát những chuyên mục hiển thị cho học sinh trên toàn ứng dụng.
              </p>
            </div>

            <div className="space-y-2.5">
              {(
                [
                  { key: 'enableCurriculum', label: 'Bài học & Lý thuyết 10–11–12 KNTT', desc: 'Chương trình học, tóm tắt trọng tâm và sơ đồ tư duy.' },
                  { key: 'enableVirtualLab', label: 'Phòng thí nghiệm ảo (66 mô phỏng)', desc: 'Các thí nghiệm mô phỏng động lớp 10, 11, 12.' },
                  { key: 'enableExams', label: 'Ngân hàng đề & Luyện thi THPT', desc: 'Kiểm tra 15 phút, giữa kỳ, cuối kỳ và đề thi thử.' },
                  { key: 'enableLibrary', label: 'Thư viện trực quan & Mô hình 3D', desc: 'Bảng tuần hoàn, CTCT hữu cơ, chu trình động & 34 phân tử 3D.' },
                  { key: 'enableGames', label: 'Trò chơi Hóa học (7 trò chơi)', desc: 'Bao gồm Triệu phú, Ghép phương trình, Xác định số oxi hóa...' },
                ] as const
              ).map((item) => {
                const enabled = featureConfig[item.key];
                return (
                  <div
                    key={item.key}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{item.label}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const next = { ...featureConfig, [item.key]: !enabled };
                        onUpdateFeatureConfig(next);
                        setNotice(`Đã ${!enabled ? 'bật' : 'tắt'} tính năng "${item.label}".`);
                      }}
                      className={`min-w-[74px] min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold transition-colors shrink-0 ${
                        enabled
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                          : 'bg-slate-300 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {enabled ? 'Đang bật' : 'Đang tắt'}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Announcement Banner Control */}
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
              <label className="block text-xs font-bold text-slate-900 dark:text-white">
                Thông báo nhanh hiển thị trên Trang chủ (tùy chọn)
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={announcementDraft}
                  onChange={(e) => setAnnouncementDraft(e.target.value)}
                  placeholder="Ví dụ: Tuần này ôn tập chương Phản ứng Oxi hóa – Khử & làm đề 15 phút!"
                  className="flex-1 h-10 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => {
                    onUpdateFeatureConfig({
                      ...featureConfig,
                      announcement: announcementDraft.trim(),
                    });
                    setNotice('Đã cập nhật thông báo trang chủ.');
                  }}
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold shrink-0"
                >
                  Lưu thông báo
                </button>
              </div>
            </div>
          </div>

          {/* Right Quick Question Bank Management Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 sm:p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-3">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Gamepad2 className="w-5 h-5 text-sky-700 dark:text-cyan-400" />
                <span>Chỉnh sửa Ngân hàng Câu hỏi Trò chơi</span>
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Thêm, sửa, xóa câu hỏi cho toàn bộ 7 trò chơi Hóa học (Triệu phú, Ghép phương trình, Xác định số oxi hóa, Nguyên tố bí ẩn, Đuổi hình bắt chữ, Phản ứng nhanh, Ô chữ).
              </p>
              <button
                type="button"
                onClick={onOpenGameBankEditor}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-xs font-bold"
              >
                <Edit3 className="w-4 h-4" />
                <span>Mở trình chỉnh sửa Ngân hàng Trò chơi</span>
              </button>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-3">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BookPlus className="w-5 h-5 text-sky-700 dark:text-cyan-400" />
                <span>Ngân hàng Đề thi &amp; Bài giảng</span>
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Thêm câu hỏi trắc nghiệm, đúng/sai, trả lời ngắn mới vào Ngân hàng đề chính thức và soạn bài giảng bổ sung cho học sinh.
              </p>
              <button
                type="button"
                onClick={() => setTab('teacher-content')}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-sky-300 dark:border-slate-700 bg-sky-50/70 dark:bg-slate-800 text-sky-900 dark:text-cyan-300 hover:border-sky-500 text-xs font-bold"
              >
                <Plus className="w-4 h-4" />
                <span>Soạn câu hỏi đề thi &amp; bài giảng</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 1: STUDENT / PERSONAL PROFILE */}
      {tab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSaveProfile}
            className="lg:col-span-7 p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-4"
          >
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Thông tin hồ sơ học sinh / giáo viên
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Họ và tên
                </label>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Email tài khoản
                </label>
                <input
                  type="text"
                  disabled
                  value={userProfile.email}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/50 text-sm text-slate-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Khối lớp đang học / giảng dạy
                </label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(Number(e.target.value) as GradeLevel)}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                >
                  <option value={10}>Lớp 10</option>
                  <option value={11}>Lớp 11</option>
                  <option value={12}>Lớp 12</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Bộ sách giáo khoa
                </label>
                <input
                  type="text"
                  disabled
                  value={TEXTBOOK_LABELS.kntt}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/50 text-sm text-slate-600 dark:text-slate-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Trường THPT
                </label>
                <input
                  type="text"
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  placeholder="Ví dụ: THPT Chu Văn An"
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Tên lớp
                </label>
                <input
                  type="text"
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  placeholder="Ví dụ: 11A2"
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={savingProfile}
              className="px-5 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 disabled:opacity-50 text-white text-sm font-semibold"
            >
              {savingProfile ? 'Đang lưu...' : 'Lưu thay đổi hồ sơ'}
            </button>
          </form>

          {/* Right Column: Join Class + Role Request + Weak Topics */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-3">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-sky-700 dark:text-cyan-400" />
                <span>Tham gia lớp học bằng mã lớp</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Nhập mã lớp do giáo viên cung cấp (ví dụ H10AB2) để nhận bài tập và đồng bộ bảng điểm.
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={joinCodeInput}
                  onChange={(e) => setJoinCodeInput(e.target.value.toUpperCase())}
                  placeholder="Nhập mã lớp..."
                  className="flex-1 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono text-sm uppercase"
                />
                <button
                  type="button"
                  onClick={() => void handleJoinClass()}
                  className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-sky-700 text-white text-xs font-semibold whitespace-nowrap"
                >
                  Tham gia
                </button>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-3">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Phân tích năng lực cá nhân
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                Đã hoàn thành <strong>{userProfile.completedLessonIds.length}</strong> bài học ·{' '}
                <strong>{examResults.length}</strong> bài kiểm tra · Điểm TB:{' '}
                <strong className="text-sky-700 dark:text-cyan-400">{avgScore.toFixed(2)}</strong>
              </p>
              <div>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Chủ đề cần ôn thêm:</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {userProfile.weakTopics.length > 0
                    ? <ChemText text={userProfile.weakTopics.join(' · ')} />
                    : 'Chưa ghi nhận lỗ hổng kiến thức. Hãy làm đề kiểm tra để hệ thống đánh giá.'}
                </p>
              </div>
            </div>

            {userProfile.role === 'student' && (
              <div className="p-6 rounded-2xl bg-sky-50/70 dark:bg-slate-900 border border-sky-200 dark:border-slate-800 space-y-3">
                <h3 className="font-display text-sm font-bold text-sky-900 dark:text-cyan-300">
                  Bạn là Giáo viên Hóa học?
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Để đảm bảo bảo mật phân quyền, tài khoản mới mặc định là Học sinh. Bạn có thể gửi yêu cầu nâng cấp quyền Giáo viên để Quản trị viên phê duyệt.
                </p>
                {userProfile.requestedRole === 'teacher' ? (
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    Đang chờ Quản trị viên xét duyệt quyền Giáo viên.
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={() => void handleRequestTeacher()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold"
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Gửi yêu cầu quyền Giáo viên</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: TEACHER CLASSROOM & GRADEBOOK */}
      {tab === 'teacher-class' && isTeacherOrAdmin && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Create Classroom + Classroom List */}
            <div className="lg:col-span-4 space-y-4">
              <form
                onSubmit={handleCreateClassroom}
                className="p-5 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-3"
              >
                <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Plus className="w-4 h-4 text-sky-700 dark:text-cyan-400" />
                  <span>Tạo lớp học mới</span>
                </h2>
                <input
                  type="text"
                  required
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                  placeholder="Tên lớp (ví dụ: Hóa 11A1 - Nâng cao)"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                />
                <select
                  value={newClassGrade}
                  onChange={(e) => setNewClassGrade(Number(e.target.value) as GradeLevel)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                >
                  <option value={10}>Khối 10</option>
                  <option value={11}>Khối 11</option>
                  <option value={12}>Khối 12</option>
                </select>
                <button
                  type="submit"
                  className="w-full px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold"
                >
                  Tạo lớp & Sinh mã tham gia
                </button>
              </form>

              <div className="p-5 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-2.5">
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  Danh sách lớp đang phụ trách ({classrooms.length})
                </h3>
                {classrooms.length === 0 ? (
                  <p className="text-xs text-slate-500">Chưa có lớp học nào. Hãy tạo lớp đầu tiên ở trên.</p>
                ) : (
                  classrooms.map((cls) => (
                    <button
                      key={cls.id}
                      type="button"
                      onClick={() => setSelectedClassId(cls.id)}
                      className={`w-full p-3.5 rounded-xl border text-left transition-colors ${
                        selectedClassId === cls.id
                          ? 'bg-sky-50 dark:bg-sky-950/50 border-sky-500'
                          : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{cls.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono">
                        Khối {cls.grade} · Mã lớp: <strong className="text-sky-700 dark:text-cyan-400">{cls.joinCode}</strong>
                      </p>
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Selected Classroom Members, Gradebook, Excel Export & Assignments */}
            <div className="lg:col-span-8 space-y-6">
              {selectedClassId ? (
                <>
                  <div className="p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                          Bảng điểm & Nhận xét học sinh ({members.length} học sinh)
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Chia sẻ mã lớp <strong className="font-mono text-sky-700 dark:text-cyan-400">{selectedClassId}</strong> để học sinh tự tham gia.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleExportExcel}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Xuất báo cáo Excel (.xlsx)</span>
                      </button>
                    </div>

                    {members.length === 0 ? (
                      <p className="text-sm text-slate-500 dark:text-slate-400 py-4">
                        Chưa có học sinh nào tham gia lớp học này.
                      </p>
                    ) : (
                      <div className="space-y-4">
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead>
                              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                                <th className="py-2 pr-3">Học sinh</th>
                                <th className="py-2 px-3">Số bài</th>
                                <th className="py-2 px-3">Điểm TB</th>
                                <th className="py-2 pl-3">Nhận xét giáo viên</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                              {members.map((m) => (
                                <tr key={m.studentId}>
                                  <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-white">
                                    {m.studentName}
                                  </td>
                                  <td className="py-2.5 px-3 tabular-nums">{m.completedCount}</td>
                                  <td className="py-2.5 px-3 font-bold tabular-nums text-sky-700 dark:text-cyan-400">
                                    {m.avgScore.toFixed(2)}
                                  </td>
                                  <td className="py-2.5 pl-3">
                                    <div className="flex gap-1.5">
                                      <input
                                        type="text"
                                        value={noteDrafts[m.studentId] ?? ''}
                                        onChange={(e) =>
                                          setNoteDrafts((prev) => ({
                                            ...prev,
                                            [m.studentId]: e.target.value,
                                          }))
                                        }
                                        placeholder="Ghi nhận xét..."
                                        className="flex-1 min-w-[160px] px-2.5 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                                      />
                                      <button
                                        type="button"
                                        onClick={() =>
                                          void updateMemberTeacherNote(
                                            selectedClassId,
                                            m.studentId,
                                            noteDrafts[m.studentId] ?? ''
                                          ).then(() => setNotice(`Đã lưu nhận xét cho ${m.studentName}.`))
                                        }
                                        className="px-2.5 py-1 rounded bg-slate-900 dark:bg-sky-700 text-white text-[11px] font-semibold"
                                      >
                                        Lưu
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        {memberChartData.length > 0 && (
                          <div className="h-44 w-full pt-2">
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={memberChartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.3} />
                                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                                <YAxis domain={[0, 10]} tick={{ fontSize: 11 }} />
                                <Tooltip />
                                <Bar dataKey="Điểm TB" fill="#0284c7" radius={[6, 6, 0, 0]} />
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Assign Homework / Exam */}
                  <form
                    onSubmit={handleCreateAssignment}
                    className="p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-4"
                  >
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      Giao bài tập & Đề kiểm tra cho lớp {selectedClassId}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={newAsgTitle}
                        onChange={(e) => setNewAsgTitle(e.target.value)}
                        placeholder="Tiêu đề bài tập / đề kiểm tra..."
                        className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                      />
                      <select
                        value={newAsgMode}
                        onChange={(e) => setNewAsgMode(e.target.value as ExamMode)}
                        className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                      >
                        {(Object.keys(EXAM_MODE_LABELS) as ExamMode[]).map((m) => (
                          <option key={m} value={m}>
                            {EXAM_MODE_LABELS[m].label}
                          </option>
                        ))}
                      </select>
                      <input
                        type="date"
                        value={newAsgDue}
                        onChange={(e) => setNewAsgDue(e.target.value)}
                        className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                      />
                      <input
                        type="text"
                        value={newAsgDesc}
                        onChange={(e) => setNewAsgDesc(e.target.value)}
                        placeholder="Ghi chú hướng dẫn học sinh..."
                        className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold"
                    >
                      Giao bài ngay
                    </button>

                    {assignments.length > 0 && (
                      <div className="pt-3 border-t border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
                        {assignments.map((a) => (
                          <div key={a.id} className="py-2.5 flex items-center justify-between text-xs">
                            <div>
                              <p className="font-semibold text-slate-900 dark:text-white"><ChemText text={a.title} /></p>
                              <p className="text-slate-500">{EXAM_MODE_LABELS[a.mode].label} · Hạn: {a.dueDate}</p>
                            </div>
                            <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                              {a.status === 'active' ? 'Đang mở' : 'Đã đóng'}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </form>
                </>
              ) : (
                <div className="p-8 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs text-sm text-slate-500">
                  Hãy tạo hoặc chọn một lớp học bên trái để xem bảng điểm, xuất báo cáo Excel và giao bài tập.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: TEACHER CONTENT AUTHORING & EDITORIAL MODERATION */}
      {tab === 'teacher-content' && isTeacherOrAdmin && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Author / AI-Assist Lesson */}
          <div className="lg:col-span-7 p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BookPlus className="w-5 h-5 text-sky-700 dark:text-cyan-400" />
                <span>Biên soạn & Kiểm duyệt bài giảng</span>
              </h2>
              <button
                type="button"
                disabled={draftLoading}
                onClick={() => void handleGenerateAiDraft()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 dark:bg-sky-700 text-white text-xs font-semibold"
              >
                {draftLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                <span>Gợi ý bản nháp bằng AI</span>
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Quy tắc kiểm duyệt: Nội dung do AI gợi ý KHÔNG tự động công bố. Giáo viên kiểm tra độ chính xác khoa học, chỉnh sửa theo bộ sách rồi mới phê duyệt.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select
                value={lessonGrade}
                onChange={(e) => {
                  const g = Number(e.target.value) as GradeLevel;
                  setLessonGrade(g);
                  const first = CURRICULUM_CHAPTERS.find((c) => c.grade === g)?.id;
                  if (first) setLessonChapterId(first);
                }}
                className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
              >
                <option value={10}>Hóa học 10</option>
                <option value={11}>Hóa học 11</option>
                <option value={12}>Hóa học 12</option>
              </select>

              <select
                value={lessonChapterId}
                onChange={(e) => setLessonChapterId(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
              >
                {chaptersForLessonGrade.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>

              <select
                value={lessonTextbook}
                onChange={(e) => setLessonTextbook(e.target.value as TextbookId | 'all')}
                className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
              >
                <option value="kntt">{TEXTBOOK_LABELS.kntt}</option>
              </select>
            </div>

            <input
              type="text"
              value={lessonTitle}
              onChange={(e) => setLessonTitle(e.target.value)}
              placeholder="Tên bài giảng chuyên đề (ví dụ: Chuyên đề bài toán bảo toàn electron)..."
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
            />

            <textarea
              rows={5}
              value={lessonTheory}
              onChange={(e) => setLessonTheory(e.target.value)}
              placeholder="Nội dung lý thuyết chi tiết..."
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
            />

            <textarea
              rows={3}
              value={lessonExamples}
              onChange={(e) => setLessonExamples(e.target.value)}
              placeholder="Ví dụ minh họa & bài tập vận dụng..."
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <textarea
                rows={2}
                value={lessonMindmap}
                onChange={(e) => setLessonMindmap(e.target.value)}
                placeholder="Các ý chính sơ đồ tư duy (mỗi dòng 1 ý)..."
                className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
              />
              <input
                type="url"
                value={lessonVideoUrl}
                onChange={(e) => setLessonVideoUrl(e.target.value)}
                placeholder="Link video bài giảng YouTube/Drive (tùy chọn)..."
                className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => void handleSaveLesson('draft')}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                Lưu bản nháp (chưa công bố)
              </button>
              <button
                type="button"
                onClick={() => void handleSaveLesson('approved')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Phê duyệt & Công bố lên thư viện</span>
              </button>
            </div>

            {myLessons.length > 0 && (
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
                <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Bài giảng bạn đã biên soạn ({myLessons.length})
                </h3>
                {myLessons.map((ml) => (
                  <div
                    key={ml.id}
                    className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900 dark:text-white truncate"><ChemText text={ml.title} /></p>
                      <p className="text-slate-500">
                        Lớp {ml.grade} · {ml.status === 'approved' ? 'Đã phê duyệt công bố' : 'Bản nháp chờ duyệt'}
                      </p>
                    </div>
                    {ml.status !== 'approved' && (
                      <button
                        type="button"
                        onClick={async () => {
                          await saveCustomLesson({ ...ml, status: 'approved' }, ml.id);
                          setMyLessons(await fetchMyCustomLessons(userProfile.uid));
                          onContentChanged();
                          setNotice(`Đã phê duyệt bài "${ml.title}".`);
                        }}
                        className="px-3 py-1.5 rounded bg-emerald-700 text-white text-[11px] font-semibold whitespace-nowrap"
                      >
                        Duyệt công bố
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Add Custom Question to Question Bank */}
          <form
            onSubmit={handleSaveQuestion}
            className="lg:col-span-5 p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-3"
          >
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Thêm câu hỏi vào Ngân hàng đề
            </h2>

            <div className="grid grid-cols-2 gap-2">
              <select
                value={qGrade}
                onChange={(e) => {
                  const g = Number(e.target.value) as GradeLevel;
                  setQGrade(g);
                  const first = CURRICULUM_CHAPTERS.find((c) => c.grade === g)?.id;
                  if (first) setQChapterId(first);
                }}
                className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
              >
                <option value={10}>Khối 10</option>
                <option value={11}>Khối 11</option>
                <option value={12}>Khối 12</option>
              </select>

              <select
                value={qChapterId}
                onChange={(e) => setQChapterId(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
              >
                {chaptersForQGrade.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>

              <select
                value={qLevel}
                onChange={(e) => setQLevel(e.target.value as CognitiveLevel)}
                className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
              >
                {(Object.keys(LEVEL_LABELS) as CognitiveLevel[]).map((l) => (
                  <option key={l} value={l}>
                    {LEVEL_LABELS[l]}
                  </option>
                ))}
              </select>

              <select
                value={qType}
                onChange={(e) => setQType(e.target.value as QuestionType)}
                className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
              >
                {(Object.keys(QUESTION_TYPE_LABELS) as QuestionType[]).map((t) => (
                  <option key={t} value={t}>
                    {QUESTION_TYPE_LABELS[t]}
                  </option>
                ))}
              </select>
            </div>

            <input
              type="text"
              value={qTopic}
              onChange={(e) => setQTopic(e.target.value)}
              placeholder="Chủ đề kiến thức..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
            />

            <textarea
              rows={3}
              required
              value={qPrompt}
              onChange={(e) => setQPrompt(e.target.value)}
              placeholder="Nội dung câu hỏi Hóa học..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
            />

            {qType === 'mcq' && (
              <textarea
                rows={4}
                value={qOptionsText}
                onChange={(e) => setQOptionsText(e.target.value)}
                placeholder="4 phương án trả lời (mỗi dòng 1 phương án)..."
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
              />
            )}

            <input
              type="text"
              required
              value={qCorrect}
              onChange={(e) => setQCorrect(e.target.value)}
              placeholder="Đáp án đúng (nhập trùng khớp nội dung phương án đúng)..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
            />

            <textarea
              rows={2}
              required
              value={qExplain}
              onChange={(e) => setQExplain(e.target.value)}
              placeholder="Lời giải chi tiết..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
            />

            <button
              type="submit"
              className="w-full px-4 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold"
            >
              Lưu câu hỏi vào Ngân hàng đề
            </button>
          </form>
        </div>
      )}

      {/* TAB 4: ADMIN CONSOLE */}
      {tab === 'admin' && isAdmin && (
        <div className="p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-sky-700 dark:text-cyan-400" />
                <span>Quản trị tài khoản & Phân quyền hệ thống</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Phê duyệt yêu cầu nâng cấp Giáo viên hoặc thay đổi vai trò tài khoản trực tiếp trên Firestore.
              </p>
            </div>
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              {allUsers.length} tài khoản
            </span>
          </div>

          {loadingAdmin ? (
            <div className="py-8 flex items-center justify-center gap-2 text-xs text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Đang tải danh sách tài khoản...</span>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                    <th className="py-2.5 pr-3">Người dùng</th>
                    <th className="py-2.5 px-3">Lớp / Trường</th>
                    <th className="py-2.5 px-3">XP</th>
                    <th className="py-2.5 px-3">Yêu cầu</th>
                    <th className="py-2.5 pl-3">Phân quyền</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {allUsers.map((u) => (
                    <tr key={u.uid}>
                      <td className="py-2.5 pr-3">
                        <p className="font-semibold text-slate-900 dark:text-white">{u.displayName}</p>
                        <p className="text-[11px] text-slate-500">{u.email}</p>
                      </td>
                      <td className="py-2.5 px-3 text-slate-600 dark:text-slate-400">
                        Lớp {u.grade} · {u.school || 'THPT'}
                      </td>
                      <td className="py-2.5 px-3 font-mono font-bold tabular-nums">{u.xp}</td>
                      <td className="py-2.5 px-3">
                        {u.requestedRole === 'teacher' ? (
                          <span className="font-semibold text-amber-700 dark:text-amber-400">
                            Xin quyền Giáo viên
                          </span>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>
                      <td className="py-2.5 pl-3">
                        <select
                          value={u.role}
                          onChange={async (e) => {
                            const nextRole = e.target.value as UserRole;
                            await adminUpdateUserRole(u.uid, nextRole, u.email);
                            setAllUsers((prev) =>
                              prev.map((x) =>
                                x.uid === u.uid ? { ...x, role: nextRole, requestedRole: 'none' } : x
                              )
                            );
                            setNotice(`Đã cập nhật quyền của ${u.displayName} thành ${nextRole}.`);
                          }}
                          className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-semibold"
                        >
                          <option value="student">Học sinh</option>
                          <option value="teacher">Giáo viên</option>
                          <option value="admin">Quản trị viên</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
