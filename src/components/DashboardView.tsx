import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  FlaskConical,
  Gamepad2,
  Library,
  Sparkles,
  Trophy,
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
import { CURRICULUM_CHAPTERS, getAllBuiltInLessons } from '../data/curriculum';
import { DAILY_CHEM_FACTS } from '../data/chemistryLibrary';
import {
  type AppSection,
  type ClassroomAssignmentRecord,
  type ExamResultRecord,
  type GradeLevel,
  type LeaderboardEntry,
  type UserProfile,
} from '../types';
import { ChemText } from './ChemText';

interface DashboardViewProps {
  userProfile: UserProfile | null;
  localProgress: {
    grade: GradeLevel;
    xp: number;
    completedLessonIds: string[];
    badges: string[];
  };
  announcement?: string;
  examResults: ExamResultRecord[];
  leaderboard: LeaderboardEntry[];
  assignments: ClassroomAssignmentRecord[];
  onNavigate: (section: AppSection) => void;
  onSelectGrade: (grade: GradeLevel) => void;
  onOpenLesson: (grade: GradeLevel, lessonId: string) => void;
}

const GRADE_CARDS: Array<{
  grade: GradeLevel;
  title: string;
  subtitle: string;
  image: string;
  chaptersCount: number;
  highlights: string;
}> = [
  {
    grade: 10,
    title: 'Hóa học 10',
    subtitle: 'Nền tảng cấu trúc nguyên tử & phản ứng',
    image: '/src/assets/images/banner_grade10_atomic_1795674091145.jpg',
    chaptersCount: 7,
    highlights: 'Cấu tạo nguyên tử · Bảng tuần hoàn · Liên kết · Oxi hóa – khử · Enthalpy · Tốc độ · Halogen',
  },
  {
    grade: 11,
    title: 'Hóa học 11',
    subtitle: 'Cân bằng hóa học & Hóa học hữu cơ',
    image: '/src/assets/images/banner_grade11_organic_1795674091464.jpg',
    chaptersCount: 7,
    highlights: 'Cân bằng · Nitrogen – Sulfur · Đại cương hữu cơ · Hydrocarbon · Dẫn xuất halogen · Alcohol – Phenol · Carbonyl – Acid',
  },
  {
    grade: 12,
    title: 'Hóa học 12',
    subtitle: 'Hữu cơ nâng cao, Điện hóa & Kim loại',
    image: '/src/assets/images/banner_grade12_electrochem_1795674091716.jpg',
    chaptersCount: 8,
    highlights: 'Ester – Lipid · Carbohydrate · Amine – Amino acid · Polymer · Pin & Điện phân · Kim loại · Nhóm IA/IIA · Phức chất',
  },
];

export function DashboardView({
  userProfile,
  localProgress,
  announcement,
  examResults,
  leaderboard,
  assignments,
  onNavigate,
  onSelectGrade,
  onOpenLesson,
}: DashboardViewProps) {
  const allLessons = getAllBuiltInLessons();
  const completedIds = userProfile?.completedLessonIds ?? localProgress.completedLessonIds;
  const activeGrade: GradeLevel = userProfile?.grade ?? localProgress.grade;
  const currentXp = userProfile?.xp ?? localProgress.xp;
  const currentBadges = userProfile?.badges ?? localProgress.badges;
  const gradeLessons = allLessons.filter((l) => l.grade === activeGrade);
  const currentLesson =
    gradeLessons.find((l) => !completedIds.includes(l.id)) || gradeLessons[0] || allLessons[0];

  const completedInGrade = gradeLessons.filter((l) => completedIds.includes(l.id)).length;
  const progressPct = gradeLessons.length ? Math.round((completedInGrade / gradeLessons.length) * 100) : 0;

  const avgScore =
    examResults.length > 0
      ? Number((examResults.reduce((acc, r) => acc + r.score, 0) / examResults.length).toFixed(2))
      : 0;

  const dayIndex = new Date().getDate() % DAILY_CHEM_FACTS.length;
  const todayFact = DAILY_CHEM_FACTS[dayIndex];

  const chartData = [10, 11, 12].map((g) => {
    const lessonsOfG = allLessons.filter((l) => l.grade === g);
    const doneOfG = lessonsOfG.filter((l) => completedIds.includes(l.id)).length;
    const examsOfG = examResults.filter((e) => e.grade === g);
    const scoreOfG =
      examsOfG.length > 0
        ? Number((examsOfG.reduce((s, x) => s + x.score, 0) / examsOfG.length).toFixed(1))
        : 0;
    return {
      name: `Khối ${g}`,
      'Hoàn thành (%)': lessonsOfG.length ? Math.round((doneOfG / lessonsOfG.length) * 100) : 0,
      'Điểm TB (×10)': Math.round(scoreOfG * 10),
    };
  });

  return (
    <div className="space-y-7 sm:space-y-10">
      {announcement && announcement.trim().length > 0 && (
        <div className="px-4 py-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 text-xs sm:text-sm text-amber-950 dark:text-amber-200 flex items-center gap-2.5">
          <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
          <span className="font-medium">{announcement}</span>
        </div>
      )}

      {/* Hero Banner — Balanced 2-Column Split with Focal Anchor */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-sky-900 via-sky-950 to-slate-900 text-white border border-sky-700/50 shadow-md">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-5 sm:p-8 lg:p-12 flex flex-col justify-between gap-5 sm:gap-6 z-10">
            <div className="space-y-3 sm:space-y-4">
              <p className="text-[11px] sm:text-xs font-semibold text-cyan-300 tracking-wide">
                Chương trình GDPT 2018 · Bộ sách Kết nối tri thức với cuộc sống
              </p>

              <div className="space-y-1.5">
                <h1 className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-extrabold leading-tight text-white max-w-2xl">
                  CHEMISTRY AI – Học Hóa Thông Minh 10–11–12
                </h1>
                <p className="text-xs sm:text-sm font-medium text-cyan-200/95">
                  created by Trương Xuân Hòa
                </p>
              </div>

              <p className="text-sm sm:text-lg text-sky-100/90 leading-relaxed max-w-xl">
                Khám phá thế giới hóa học – Hiểu bản chất – Làm chủ tri thức. Kết hợp bài giảng chuẩn hóa, phòng thí nghiệm ảo mô phỏng động, ngân hàng trò chơi tương tác và luyện thi THPT.
              </p>

              {userProfile?.role === 'admin' && (
                <p className="text-xs text-emerald-300 font-semibold">
                  Đang bật chế độ Quản trị viên ({userProfile.displayName}) · Toàn quyền chỉnh sửa câu hỏi &amp; tính năng
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('virtual-lab')}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-sm font-bold transition-colors whitespace-nowrap shrink-0 shadow-sm"
              >
                <FlaskConical className="w-4 h-4" />
                <span>Mở Phòng thí nghiệm ảo</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectGrade(activeGrade)}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold border border-white/25 transition-colors whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-4 h-4" />
                <span>Vào học lớp {activeGrade}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('games')}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-cyan-300 hover:text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Chơi Trò chơi Hóa học</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-full bg-sky-950">
            <img
              src="/src/assets/images/hero_chemistry_lab_1795674089604.jpg"
              alt="Phòng thí nghiệm Hóa học hiện đại với bình định mức và mô hình phân tử"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-sky-950 via-sky-950/35 to-transparent" />
          </div>
        </div>
      </section>

      {/* Full-Width KPI Strip Below Hero */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs">
          <p className="text-xs font-semibold text-sky-800/75 dark:text-slate-400">Tiến độ lớp {activeGrade}</p>
          <p className="mt-1.5 sm:mt-2 text-xl sm:text-2xl font-extrabold text-sky-950 dark:text-white tabular-nums">{progressPct}%</p>
          <p className="mt-1 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {completedInGrade} / {gradeLessons.length} bài trọng tâm
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs">
          <p className="text-xs font-semibold text-sky-800/75 dark:text-slate-400">Điểm trung bình</p>
          <p className="mt-1.5 sm:mt-2 text-xl sm:text-2xl font-extrabold text-sky-700 dark:text-cyan-400 tabular-nums">
            {examResults.length > 0 ? avgScore.toFixed(2) : '—'}
          </p>
          <p className="mt-1 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {examResults.length} bài kiểm tra đã nộp
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs">
          <p className="text-xs font-semibold text-sky-800/75 dark:text-slate-400">Điểm tích lũy XP</p>
          <p className="mt-1.5 sm:mt-2 text-xl sm:text-2xl font-extrabold text-sky-950 dark:text-white tabular-nums">
            {currentXp.toLocaleString('vi-VN')} XP
          </p>
          <p className="mt-1 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {currentBadges.length} huy hiệu đạt được
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs">
          <p className="text-xs font-semibold text-sky-800/75 dark:text-slate-400">Hệ thống kiến thức</p>
          <p className="mt-1.5 sm:mt-2 text-xl sm:text-2xl font-extrabold text-sky-950 dark:text-white tabular-nums">
            {CURRICULUM_CHAPTERS.length} chương
          </p>
          <p className="mt-1 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
            Chuẩn KNTT lớp 10 · 11 · 12
          </p>
        </div>
      </section>

      {/* Three Grade Pillars: Hóa học 10 - 11 - 12 */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Hệ thống kiến thức Hóa học 10 – 11 – 12
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Chọn đúng khối lớp để học lý thuyết, sơ đồ tư duy, ví dụ minh họa và làm bài củng cố theo GDPT 2018.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('curriculum')}
            className="text-sm font-semibold text-sky-700 dark:text-cyan-400 hover:underline inline-flex items-center gap-1 whitespace-nowrap"
          >
            <span>Xem toàn bộ chương trình</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GRADE_CARDS.map((card) => (
            <button
              key={card.grade}
              type="button"
              onClick={() => onSelectGrade(card.grade)}
              className="group text-left rounded-2xl overflow-hidden bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 hover:border-sky-500 dark:hover:border-cyan-500 shadow-2xs hover:shadow-md transition-all flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                <img
                  src={card.image}
                  alt={card.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <p className="text-xs text-cyan-300 font-medium">
                    {card.chaptersCount} chương chuẩn GDPT 2018
                  </p>
                  <h3 className="font-display text-xl font-bold mt-0.5">{card.title}</h3>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {card.subtitle}
                  </p>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {card.highlights}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-cyan-400">
                  <span>Khám phá chương trình lớp {card.grade}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Learning Workspace: Current Lesson, Assignments, Daily Knowledge */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 cols: Current Lesson + Analytics */}
        <div className="lg:col-span-7 space-y-6">
          {/* Current Lesson */}
          <div className="p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs">
            <div className="flex items-center justify-between gap-4 mb-3">
              <p className="text-xs font-semibold text-sky-700 dark:text-cyan-400">
                Bài học đang học · Lớp {currentLesson.grade} · {currentLesson.durationMinutes} phút
              </p>
              {completedIds.includes(currentLesson.id) && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Đã hoàn thành
                </span>
              )}
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              <ChemText text={currentLesson.title} />
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              <ChemText text={currentLesson.keyPoints[0]} />
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenLesson(currentLesson.grade, currentLesson.id)}
                className="px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                Tiếp tục học bài này
              </button>
              <button
                type="button"
                onClick={() => onNavigate('exams')}
                className="px-4 py-2 rounded-lg border border-sky-200 dark:border-slate-700 bg-sky-50/60 dark:bg-slate-800 text-sky-900 dark:text-slate-200 hover:border-sky-500 text-xs font-semibold transition-colors whitespace-nowrap"
              >
                Làm đề luyện tập
              </button>
            </div>
          </div>

          {/* Progress Analytics Chart */}
          <div className="p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Biểu đồ tiến độ & năng lực theo khối lớp
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Tỉ lệ hoàn thành bài học (%) và điểm kiểm tra quy đổi thang 100
                </p>
              </div>
            </div>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#bae6fd" opacity={0.6} />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#64748b" />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} stroke="#64748b" />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '10px',
                      border: '1px solid #bae6fd',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="Hoàn thành (%)" fill="#0284c7" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="Điểm TB (×10)" fill="#06b6d4" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Interactive Modules Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => onNavigate('virtual-lab')}
              className="p-4 sm:p-5 text-left rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 hover:border-sky-500 shadow-2xs transition-colors"
            >
              <FlaskConical className="w-5 h-5 text-sky-700 dark:text-cyan-400 mb-2.5 sm:mb-3" />
              <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Phòng thí nghiệm ảo
              </h4>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                66 thí nghiệm mô phỏng động bám sát SGK KNTT 10–11–12
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('library')}
              className="p-4 sm:p-5 text-left rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 hover:border-sky-500 shadow-2xs transition-colors"
            >
              <Library className="w-5 h-5 text-sky-700 dark:text-cyan-400 mb-2.5 sm:mb-3" />
              <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Thư viện trực quan
              </h4>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Bảng tuần hoàn, công thức cấu tạo hữu cơ, chu trình động &amp; 34 mô hình 3D
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('games')}
              className="p-4 sm:p-5 text-left rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 hover:border-sky-500 shadow-2xs transition-colors"
            >
              <Gamepad2 className="w-5 h-5 text-sky-700 dark:text-cyan-400 mb-2.5 sm:mb-3" />
              <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Trò chơi Hóa học
              </h4>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                120+ câu hỏi qua 7 trò chơi tương tác, gồm Xác định nhanh số oxi hóa
              </p>
            </button>
          </div>
        </div>

        {/* Right 5 cols: Assignments + Daily Chem Fact + Leaderboard */}
        <div className="lg:col-span-5 space-y-6">
          {/* Daily Chemistry Knowledge */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-sky-100/90 to-cyan-50/90 dark:from-slate-900 dark:to-slate-900 border border-sky-300/80 dark:border-slate-800 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-800 dark:text-cyan-400 mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Góc kiến thức Hóa học mỗi ngày · {todayFact.gradeTag}</span>
            </div>
            <h3 className="font-display text-base font-bold text-sky-950 dark:text-white">
              <ChemText text={todayFact.title} />
            </h3>
            <p className="mt-2 text-sm text-sky-900/90 dark:text-slate-300 leading-relaxed">
              <ChemText text={todayFact.summary} />
            </p>
          </div>

          {/* Assignments to Complete */}
          <div className="p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-sky-700 dark:text-cyan-400" />
                <span>Bài tập cần hoàn thành</span>
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('management')}
                className="text-xs font-semibold text-sky-700 dark:text-cyan-400 hover:underline whitespace-nowrap"
              >
                Lớp học của tôi
              </button>
            </div>
            {assignments.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Chưa có bài tập giáo viên giao. Bạn có thể tham gia lớp học bằng mã lớp trong mục Quản lý hoặc tự luyện tập tại Ngân hàng đề.
              </p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {assignments.slice(0, 4).map((asg) => (
                  <div key={asg.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                        <ChemText text={asg.title} />
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Lớp {asg.grade} · Hạn nộp: {asg.dueDate || 'Không giới hạn'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('exams')}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-sky-700 hover:text-white text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0"
                    >
                      Làm bài
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Live Leaderboard */}
          <div className="p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-500" />
                <span>Bảng xếp hạng học tập</span>
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">Cập nhật trực tiếp</span>
            </div>

            {leaderboard.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Đăng nhập và hoàn thành bài học hoặc đề thi đầu tiên để xuất hiện trên bảng xếp hạng học tập!
              </p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {leaderboard.slice(0, 6).map((entry, idx) => (
                  <div key={entry.uid} className="py-2.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-6 h-6 rounded-md text-xs font-bold flex items-center justify-center shrink-0 tabular-nums ${
                          idx === 0
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
                            : idx === 1
                            ? 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200'
                            : idx === 2
                            ? 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                          {entry.displayName}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          Lớp {entry.grade} · {entry.school || 'THPT'}
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-bold text-sky-700 dark:text-cyan-400 tabular-nums">
                        {entry.xp.toLocaleString('vi-VN')} XP
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        TB {entry.avgScore.toFixed(1)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {userProfile && userProfile.badges.length > 0 && (
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1.5 mb-1.5">
                  <Award className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" />
                  <span>Huy hiệu của bạn</span>
                </p>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  {userProfile.badges.join(' · ')}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
