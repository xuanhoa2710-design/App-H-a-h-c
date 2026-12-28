import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  GitBranch,
  Lightbulb,
  List,
  PlayCircle,
  Target,
} from 'lucide-react';
import { getChaptersByGrade } from '../data/curriculum';
import type { FirestoreCustomLesson } from '../lib/firebase';
import {
  TEXTBOOK_LABELS,
  type CurriculumLesson,
  type GradeLevel,
  type TextbookId,
} from '../types';
import { ChemText } from './ChemText';

interface CurriculumViewProps {
  selectedGrade: GradeLevel;
  onSelectGrade: (grade: GradeLevel) => void;
  selectedTextbook: TextbookId;
  onSelectTextbook: (tb: TextbookId) => void;
  initialLessonId: string | null;
  completedLessonIds: string[];
  approvedCustomLessons: FirestoreCustomLesson[];
  onCompleteLesson: (lessonId: string, xpReward: number) => void;
}

type LessonTab = 'theory' | 'mindmap' | 'video' | 'examples' | 'quiz';

export function CurriculumView({
  selectedGrade,
  onSelectGrade,
  selectedTextbook,
  onSelectTextbook,
  initialLessonId,
  completedLessonIds,
  approvedCustomLessons,
  onCompleteLesson,
}: CurriculumViewProps) {
  const chapters = useMemo(() => {
    const baseChapters = getChaptersByGrade(selectedGrade);
    return baseChapters.map((chap) => {
      const customForChapter: CurriculumLesson[] = approvedCustomLessons
        .filter(
          (cl) =>
            cl.grade === selectedGrade &&
            cl.chapterId === chap.id &&
            (cl.textbook === 'all' || cl.textbook === selectedTextbook)
        )
        .map((cl) => ({
          id: cl.id,
          grade: cl.grade,
          chapterId: cl.chapterId,
          title: cl.title,
          textbook: cl.textbook,
          durationMinutes: 25,
          objectives: cl.objectives,
          keyPoints: cl.keyPoints,
          theory: cl.theory.split('\n').filter((p) => p.trim().length > 0),
          keyEquations: [],
          mindmap: [
            {
              branch: 'Tóm tắt sơ đồ tư duy',
              items: cl.mindmapSummary.split('\n').filter((s) => s.trim().length > 0),
            },
          ],
          videoSummary: 'Tài liệu bổ sung đã được giáo viên kiểm duyệt và phê duyệt đưa vào thư viện chính thức.',
          videoUrl: cl.videoUrl || undefined,
          examples: cl.examples
            ? [{ title: 'Ví dụ minh họa do giáo viên biên soạn', problem: cl.examples, solution: 'Xem phần phân tích chi tiết và trao đổi thêm cùng giáo viên bộ môn.' }]
            : [],
          practiceExercises: ['Ôn tập kiến thức trọng tâm và làm đề luyện tập chương tương ứng.'],
          quiz: [],
          isCustom: true,
          isAiGenerated: cl.isAiGenerated,
          status: cl.status,
          authorName: cl.authorName,
        }));

      return {
        ...chap,
        lessons: [...chap.lessons, ...customForChapter],
      };
    });
  }, [selectedGrade, selectedTextbook, approvedCustomLessons]);

  const allGradeLessons = useMemo(() => chapters.flatMap((c) => c.lessons), [chapters]);

  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    initialLessonId && allGradeLessons.some((l) => l.id === initialLessonId)
      ? initialLessonId
      : allGradeLessons[0]?.id ?? ''
  );
  const [activeTab, setActiveTab] = useState<LessonTab>('theory');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [mobileOutlineOpen, setMobileOutlineOpen] = useState(false);

  const activeLesson =
    allGradeLessons.find((l) => l.id === selectedLessonId) || allGradeLessons[0];

  const handleGradeChange = (grade: GradeLevel) => {
    onSelectGrade(grade);
    const nextChapters = getChaptersByGrade(grade);
    const firstId = nextChapters[0]?.lessons[0]?.id ?? '';
    setSelectedLessonId(firstId);
    setActiveTab('theory');
    setQuizAnswers({});
    setQuizSubmitted(false);
    setMobileOutlineOpen(false);
  };

  const handleSelectLesson = (lessonId: string) => {
    setSelectedLessonId(lessonId);
    setActiveTab('theory');
    setQuizAnswers({});
    setQuizSubmitted(false);
    setMobileOutlineOpen(false);
  };

  const isCompleted = activeLesson ? completedLessonIds.includes(activeLesson.id) : false;

  const handleCheckQuiz = () => {
    setQuizSubmitted(true);
    if (activeLesson) {
      const correct = activeLesson.quiz.filter((q) => quizAnswers[q.id] === q.correctIndex).length;
      if (correct >= Math.ceil(activeLesson.quiz.length / 2) || activeLesson.quiz.length === 0) {
        onCompleteLesson(activeLesson.id, 35);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Control Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-sky-200/80 dark:border-slate-800">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Hệ thống kiến thức Hóa học lớp {selectedGrade}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Nội dung bám sát Chương trình GDPT 2018, phân tách rõ từng khối lớp, không trộn lẫn kiến thức.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3">
          {/* Grade Selector */}
          <div className="grid grid-cols-3 sm:inline-flex items-center p-1 rounded-lg bg-sky-100/70 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 w-full sm:w-auto">
            {([10, 11, 12] as GradeLevel[]).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => handleGradeChange(g)}
                className={`min-h-[40px] sm:min-h-0 px-3 sm:px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedGrade === g
                    ? 'bg-sky-700 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Hóa học {g}
              </button>
            ))}
          </div>

          {/* Textbook Metadata (KNTT only) */}
          <span className="text-xs font-semibold text-sky-800 dark:text-cyan-300">
            Bộ sách: {TEXTBOOK_LABELS[selectedTextbook] ?? TEXTBOOK_LABELS.kntt}
          </span>
        </div>
      </div>

      {/* Mobile Collapsible Lesson Picker (prevents scrolling past 7 chapters on phones) */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOutlineOpen((v) => !v)}
          className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs flex items-center justify-between gap-3 text-left"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <List className="w-4 h-4 text-sky-700 dark:text-cyan-400 shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-sky-700 dark:text-cyan-400">
                Mục lục Hóa học {selectedGrade} ({allGradeLessons.length} bài)
              </p>
              <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                {activeLesson ? <ChemText text={activeLesson.title} /> : 'Chọn bài học'}
              </p>
            </div>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
              mobileOutlineOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {/* Main Split: Left Chapter & Lesson Tree / Right Lesson Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        {/* Left Navigation Sidebar (Collapsible on mobile, Sticky scrollable on desktop) */}
        <aside
          className={`${
            mobileOutlineOpen ? 'block' : 'hidden'
          } lg:block lg:col-span-4 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto space-y-3 lg:pr-1`}
        >
          {chapters.map((chapter) => (
            <div
              key={chapter.id}
              className="rounded-xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs overflow-hidden"
            >
              <div className="px-4 py-3 bg-sky-50/75 dark:bg-slate-800/60 border-b border-sky-200/70 dark:border-slate-800">
                <h2 className="font-display text-sm font-bold text-sky-950 dark:text-white">
                  <ChemText text={chapter.title} />
                </h2>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                  <ChemText text={chapter.summary} />
                </p>
              </div>
              <div className="divide-y divide-sky-100 dark:divide-slate-800">
                {chapter.lessons.map((lesson) => {
                  const active = activeLesson?.id === lesson.id;
                  const done = completedLessonIds.includes(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => handleSelectLesson(lesson.id)}
                      className={`w-full min-h-[48px] px-4 py-3 text-left flex items-start justify-between gap-2 transition-colors ${
                        active
                          ? 'bg-sky-50 dark:bg-sky-950/50 text-sky-900 dark:text-cyan-300'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/40 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className={`text-xs leading-snug ${active ? 'font-bold' : 'font-medium'}`}>
                          <ChemText text={lesson.title} />
                        </p>
                        <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                          {lesson.durationMinutes} phút
                          {lesson.isCustom ? ` · Giáo viên biên soạn (${lesson.authorName})` : ''}
                        </p>
                      </div>
                      <div className="shrink-0 mt-0.5">
                        {done ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-slate-400" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </aside>

        {/* Right Lesson Detail Workspace */}
        {activeLesson && (
          <div className="lg:col-span-8 space-y-6">
            <div className="p-4 sm:p-6 lg:p-8 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-5 sm:space-y-6">
              {/* Lesson Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Hóa học {activeLesson.grade} · {TEXTBOOK_LABELS[selectedTextbook]} · {activeLesson.durationMinutes} phút
                    {activeLesson.isAiGenerated ? ' · Đã được giáo viên kiểm duyệt' : ''}
                  </p>
                  <h2 className="font-display text-lg sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
                    <ChemText text={activeLesson.title} />
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onCompleteLesson(activeLesson.id, 30)}
                    className={`min-h-[42px] sm:min-h-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                      isCompleted
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-500'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isCompleted ? 'Đã hoàn thành bài' : 'Đánh dấu hoàn thành'}</span>
                  </button>
                </div>
              </div>

              {/* Lesson Tabs */}
              <div className="flex items-center gap-1 p-1 rounded-lg bg-sky-100/70 dark:bg-slate-800/80 overflow-x-auto no-scrollbar">
                {(
                  [
                    { id: 'theory', label: 'Mục tiêu & Lý thuyết', icon: BookOpen },
                    { id: 'mindmap', label: 'Sơ đồ tư duy', icon: GitBranch },
                    { id: 'video', label: 'Video & Trực quan', icon: PlayCircle },
                    { id: 'examples', label: 'Ví dụ & Vận dụng', icon: Lightbulb },
                    { id: 'quiz', label: 'Củng cố cuối bài', icon: Target },
                  ] as Array<{ id: LessonTab; label: string; icon: React.ComponentType<{ className?: string }> }>
                ).map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setActiveTab(t.id)}
                      className={`min-h-[40px] sm:min-h-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        activeTab === t.id
                          ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-cyan-300 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab 1: Objectives + Key Points + Theory */}
              {activeTab === 'theory' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white mb-2">
                      1. Mục tiêu bài học
                    </h3>
                    <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                      {activeLesson.objectives.map((obj, i) => (
                        <li key={i}>
                          <ChemText text={obj} />
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-5 rounded-xl bg-sky-50/70 dark:bg-slate-800/70 border border-sky-200 dark:border-slate-700">
                    <h3 className="font-display text-sm font-bold text-sky-900 dark:text-cyan-300 mb-2">
                      2. Kiến thức trọng tâm cần nắm bản chất
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-800 dark:text-slate-200">
                      {activeLesson.keyPoints.map((kp, i) => (
                        <li key={i} className="leading-relaxed">
                          • <ChemText text={kp} />
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      3. Nội dung lý thuyết chi tiết
                    </h3>
                    {activeLesson.theory.map((para, i) => (
                      <p key={i} className="text-[15px] text-slate-700 dark:text-slate-300 leading-7">
                        <ChemText text={para} />
                      </p>
                    ))}
                  </div>

                  {activeLesson.keyEquations.length > 0 && (
                    <div className="space-y-2">
                      <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        4. Công thức & Phương trình hóa học tiêu biểu
                      </h3>
                      <div className="space-y-2">
                        {activeLesson.keyEquations.map((eq, i) => (
                          <div
                            key={i}
                            className="px-4 py-3.5 rounded-xl bg-sky-50/75 dark:bg-slate-800/80 border border-sky-200/80 dark:border-slate-700 chem-eq text-sm text-sky-950 dark:text-cyan-200 overflow-x-auto"
                          >
                            <ChemText text={eq} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Visual Mindmap */}
              {activeTab === 'mindmap' && (
                <div className="space-y-5">
                  <div className="text-center p-4 rounded-xl bg-sky-950 text-white">
                    <p className="text-xs text-cyan-300">Chủ đề trung tâm</p>
                    <p className="font-display text-base font-bold mt-1">
                      <ChemText text={activeLesson.title} />
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeLesson.mindmap.map((node, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
                      >
                        <h4 className="font-display text-sm font-bold text-sky-800 dark:text-cyan-300 mb-3">
                          Nhánh {idx + 1}: {node.branch}
                        </h4>
                        <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                          {node.items.map((item, j) => (
                            <li key={j} className="leading-relaxed">
                              — <ChemText text={item} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 3: Video & Visual Summary */}
              {activeTab === 'video' && (
                <div className="space-y-4">
                  <div className="p-6 rounded-xl bg-slate-900 text-white space-y-4">
                    <div className="flex items-center gap-2 text-cyan-300 text-xs font-semibold">
                      <PlayCircle className="w-4 h-4" />
                      <span>Tóm tắt bài giảng trực quan & thí nghiệm minh họa</span>
                    </div>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      <ChemText text={activeLesson.videoSummary} />
                    </p>
                    {activeLesson.videoUrl ? (
                      <div className="pt-2">
                        <p className="text-xs text-slate-400 mb-1">Liên kết video bài giảng do giáo viên cung cấp:</p>
                        <a
                          href={activeLesson.videoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm font-semibold text-cyan-300 underline break-all"
                        >
                          {activeLesson.videoUrl}
                        </a>
                      </div>
                    ) : (
                      <p className="text-xs text-slate-400">
                        Giáo viên có thể gắn thêm đường dẫn video bài giảng YouTube/Google Drive riêng cho lớp trong mục Quản lý nội dung.
                      </p>
                    )}
                  </div>

                  {/* Interactive Concept Flashcards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {activeLesson.keyPoints.map((kp, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
                      >
                        <p className="text-xs font-semibold text-sky-700 dark:text-cyan-400 mb-1">
                          Thẻ ghi nhớ #{i + 1}
                        </p>
                        <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                          <ChemText text={kp} />
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 4: Solved Examples & Applied Exercises */}
              {activeTab === 'examples' && (
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      Ví dụ minh họa có lời giải chi tiết
                    </h3>
                    {activeLesson.examples.map((ex, i) => (
                      <div
                        key={i}
                        className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3"
                      >
                        <h4 className="font-display text-sm font-bold text-sky-800 dark:text-cyan-300">
                          <ChemText text={ex.title} />
                        </h4>
                        <p className="text-sm text-slate-800 dark:text-slate-200">
                          <strong>Đề bài: </strong>
                          <ChemText text={ex.problem} />
                        </p>
                        <div className="pt-3 border-t border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                          <strong className="text-emerald-700 dark:text-emerald-400">Hướng dẫn giải:</strong>
                          {'\n'}
                          <ChemText text={ex.solution} />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      Bài tập tự luyện vận dụng
                    </h3>
                    {activeLesson.practiceExercises.map((prob, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                      >
                        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                          <strong className="text-slate-900 dark:text-white">Bài {i + 1}: </strong>
                          <ChemText text={prob} />
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 5: End-of-Lesson Mastery Quiz */}
              {activeTab === 'quiz' && (
                <div className="space-y-5">
                  {activeLesson.quiz.length === 0 ? (
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Bài học bổ sung này chưa đính kèm câu hỏi trắc nghiệm riêng. Hãy đánh dấu hoàn thành hoặc luyện tập trong mục Ngân hàng đề.
                    </p>
                  ) : (
                    <>
                      {activeLesson.quiz.map((q, idx) => {
                        const selected = quizAnswers[q.id];
                        return (
                          <div
                            key={q.id}
                            className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3"
                          >
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                              Câu {idx + 1}: <ChemText text={q.question} />
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {q.options.map((opt, oi) => {
                                const isChosen = selected === oi;
                                const isRight = oi === q.correctIndex;
                                let style =
                                  'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-500';
                                if (quizSubmitted) {
                                  if (isRight) {
                                    style =
                                      'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                                  } else if (isChosen && !isRight) {
                                    style =
                                      'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-200';
                                  }
                                } else if (isChosen) {
                                  style =
                                    'bg-sky-50 dark:bg-sky-950/60 border-sky-600 text-sky-900 dark:text-cyan-200 font-semibold';
                                }

                                return (
                                  <button
                                    key={oi}
                                    type="button"
                                    disabled={quizSubmitted}
                                    onClick={() =>
                                      setQuizAnswers((prev) => ({ ...prev, [q.id]: oi }))
                                    }
                                    className={`p-3 rounded-lg border text-left text-sm transition-colors ${style}`}
                                  >
                                    <span className="font-mono font-semibold mr-2">
                                      {String.fromCharCode(65 + oi)}.
                                    </span>
                                    <ChemText text={opt} />
                                  </button>
                                );
                              })}
                            </div>
                            {quizSubmitted && (
                              <p className="text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-200 dark:border-slate-700">
                                <strong>Giải thích: </strong>
                                <ChemText text={q.explanation} />
                              </p>
                            )}
                          </div>
                        );
                      })}

                      <div className="flex flex-wrap items-center gap-3">
                        {!quizSubmitted ? (
                          <button
                            type="button"
                            onClick={handleCheckQuiz}
                            className="px-5 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold transition-colors"
                          >
                            Kiểm tra đáp án & Nhận +35 XP
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setQuizAnswers({});
                              setQuizSubmitted(false);
                            }}
                            className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200"
                          >
                            Làm lại câu hỏi củng cố
                          </button>
                        )}
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
