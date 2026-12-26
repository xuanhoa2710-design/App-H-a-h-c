import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  FileCheck,
  History,
  Play,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CURRICULUM_CHAPTERS } from '../data/curriculum';
import { BUILTIN_QUESTION_BANK } from '../data/questionBank';
import {
  EXAM_MODE_LABELS,
  LEVEL_LABELS,
  QUESTION_TYPE_LABELS,
  type BankQuestion,
  type CognitiveLevel,
  type ExamMode,
  type ExamResultRecord,
  type GradeLevel,
  type QuestionType,
  type UserProfile,
} from '../types';
import { ChemText } from './ChemText';

interface ExamCenterViewProps {
  userProfile: UserProfile | null;
  customQuestions: BankQuestion[];
  examResults: ExamResultRecord[];
  onSubmitExamResult: (result: Omit<ExamResultRecord, 'id' | 'createdAt'>) => Promise<void>;
  onAskAiExplain: (prompt: string, grade: GradeLevel) => void;
}

const DRAFT_KEY = 'chemistry_ai_exam_draft_v1';

export function ExamCenterView({
  userProfile,
  customQuestions,
  examResults,
  onSubmitExamResult,
  onAskAiExplain,
}: ExamCenterViewProps) {
  const [grade, setGrade] = useState<GradeLevel>(userProfile?.grade ?? 10);
  const [chapterId, setChapterId] = useState<string>('all');
  const [levelFilter, setLevelFilter] = useState<CognitiveLevel | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<QuestionType | 'all'>('all');
  const [examMode, setExamMode] = useState<ExamMode>('15min');

  const [activeExam, setActiveExam] = useState<{
    mode: ExamMode;
    title: string;
    grade: GradeLevel;
    questions: BankQuestion[];
    startedAt: number;
    totalSeconds: number;
  } | null>(null);

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [submittedResult, setSubmittedResult] = useState<{
    score: number;
    correctCount: number;
    totalCount: number;
    weakTopics: string[];
    durationSeconds: number;
    details: Array<{ q: BankQuestion; userAnswer: string; isCorrect: boolean }>;
  } | null>(null);
  const [saving, setSaving] = useState(false);

  const allQuestions = useMemo(
    () => [...BUILTIN_QUESTION_BANK, ...customQuestions],
    [customQuestions]
  );

  const chaptersOfGrade = useMemo(
    () => CURRICULUM_CHAPTERS.filter((c) => c.grade === grade),
    [grade]
  );

  const filteredQuestions = useMemo(() => {
    return allQuestions.filter((q) => {
      if (examMode !== 'thpt' && q.grade !== grade) return false;
      if (chapterId !== 'all' && q.chapterId !== chapterId) return false;
      if (levelFilter !== 'all' && q.level !== levelFilter) return false;
      if (typeFilter !== 'all' && q.type !== typeFilter) return false;
      return true;
    });
  }, [allQuestions, grade, chapterId, levelFilter, typeFilter, examMode]);

  // Auto-save answers while taking exam
  useEffect(() => {
    if (activeExam && !submittedResult) {
      try {
        localStorage.setItem(
          DRAFT_KEY,
          JSON.stringify({ title: activeExam.title, answers, savedAt: Date.now() })
        );
      } catch {
        // Ignore quota errors
      }
    }
  }, [answers, activeExam, submittedResult]);

  // Countdown Timer
  useEffect(() => {
    if (!activeExam || submittedResult) return;
    if (secondsLeft <= 0) {
      void handleGradeExam();
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeExam, submittedResult, secondsLeft]);

  const startExam = (modeToRun: ExamMode) => {
    const modeInfo = EXAM_MODE_LABELS[modeToRun];
    let pool =
      modeToRun === 'thpt'
        ? [...allQuestions]
        : filteredQuestions.length > 0
        ? [...filteredQuestions]
        : allQuestions.filter((q) => q.grade === grade);

    if (pool.length === 0) pool = [...allQuestions];
    // Deterministic shuffle
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(modeInfo.count, pool.length));
    const totalSec = modeInfo.minutes * 60;

    setActiveExam({
      mode: modeToRun,
      title:
        modeToRun === 'thpt'
          ? 'Đề ôn thi tốt nghiệp THPT môn Hóa học'
          : `${modeInfo.label} – Hóa học ${grade}`,
      grade: modeToRun === 'thpt' ? 12 : grade,
      questions: shuffled,
      startedAt: Date.now(),
      totalSeconds: totalSec,
    });
    setAnswers({});
    setSecondsLeft(totalSec);
    setSubmittedResult(null);
  };

  const normalizeAnswer = (s: string) =>
    s.trim().toLowerCase().replace(/,/g, '.').replace(/\s+/g, ' ');

  const handleGradeExam = async () => {
    if (!activeExam || submittedResult) return;
    const details = activeExam.questions.map((q) => {
      const userAns = answers[q.id] ?? '';
      let isCorrect = false;
      if (q.type === 'mcq' || q.type === 'true_false') {
        isCorrect = normalizeAnswer(userAns) === normalizeAnswer(q.correctAnswer);
      } else if (q.type === 'short_answer') {
        const uNum = Number(normalizeAnswer(userAns));
        const cNum = Number(normalizeAnswer(q.correctAnswer));
        if (!Number.isNaN(uNum) && !Number.isNaN(cNum)) {
          isCorrect = Math.abs(uNum - cNum) <= 0.05;
        } else {
          isCorrect = normalizeAnswer(userAns) === normalizeAnswer(q.correctAnswer);
        }
      } else {
        // Essay / experimental: check presence of key chemical terms
        const keywords = q.correctAnswer
          .split(/[\s,;()]+/)
          .filter((w) => w.length >= 2)
          .slice(0, 4);
        const hits = keywords.filter((kw) => normalizeAnswer(userAns).includes(normalizeAnswer(kw)));
        isCorrect = userAns.trim().length >= 15 && hits.length >= Math.min(2, keywords.length);
      }
      return { q, userAnswer: userAns, isCorrect };
    });

    const correctCount = details.filter((d) => d.isCorrect).length;
    const totalCount = details.length;
    const score = Number(((correctCount / Math.max(1, totalCount)) * 10).toFixed(2));
    const weakSet = new Set<string>();
    details.forEach((d) => {
      if (!d.isCorrect) weakSet.add(d.q.topic);
    });
    const weakTopics = Array.from(weakSet);
    const durationSeconds = Math.max(1, Math.round((Date.now() - activeExam.startedAt) / 1000));

    setSubmittedResult({
      score,
      correctCount,
      totalCount,
      weakTopics,
      durationSeconds,
      details,
    });

    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      // ignore
    }

    if (userProfile) {
      setSaving(true);
      try {
        await onSubmitExamResult({
          studentId: userProfile.uid,
          studentName: userProfile.displayName,
          grade: activeExam.grade,
          mode: activeExam.mode,
          title: activeExam.title,
          topic: activeExam.questions[0]?.topic ?? `Hóa học ${activeExam.grade}`,
          score,
          correctCount,
          totalCount,
          durationSeconds,
          weakTopics,
          classroomId: '',
          teacherId: '',
          assignmentId: '',
        });
      } finally {
        setSaving(false);
      }
    }
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const historyChartData = examResults
    .slice(0, 10)
    .reverse()
    .map((r, idx) => ({
      name: `Lần ${idx + 1}`,
      'Điểm': r.score,
    }));

  // ACTIVE EXAM RUNNER UI
  if (activeExam) {
    const answeredCount = Object.values(answers).filter((v) => v.trim().length > 0).length;

    return (
      <div className="space-y-6">
        {/* Exam Top Sticky Summary */}
        <div className="p-5 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs text-cyan-300 font-medium">
              {EXAM_MODE_LABELS[activeExam.mode].label} · Tự động lưu câu trả lời
            </p>
            <h1 className="font-display text-xl font-bold mt-0.5">
              <ChemText text={activeExam.title} />
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {!submittedResult ? (
              <>
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/10 font-mono text-sm font-bold tabular-nums">
                  <Clock className="w-4 h-4 text-cyan-300" />
                  <span>{formatTimer(secondsLeft)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => void handleGradeExam()}
                  className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-sm font-bold whitespace-nowrap"
                >
                  Nộp bài ({answeredCount}/{activeExam.questions.length})
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setActiveExam(null);
                  setSubmittedResult(null);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Quay lại Ngân hàng đề</span>
              </button>
            )}
          </div>
        </div>

        {/* Result Summary Banner */}
        {submittedResult && (
          <div className="p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Điểm số</p>
                <p className="text-3xl font-extrabold text-sky-700 dark:text-cyan-400 tabular-nums mt-1">
                  {submittedResult.score.toFixed(2)} / 10
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Số câu đúng</p>
                <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-400 tabular-nums mt-1">
                  {submittedResult.correctCount} / {submittedResult.totalCount}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Thời gian làm</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums mt-1">
                  {formatTimer(submittedResult.durationSeconds)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Trạng thái lưu</p>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-2">
                  {saving
                    ? 'Đang lưu kết quả...'
                    : userProfile
                    ? 'Đã lưu vào hồ sơ học tập'
                    : 'Đăng nhập để lưu lịch sử'}
                </p>
              </div>
            </div>

            {submittedResult.weakTopics.length > 0 && (
              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-sm text-amber-900 dark:text-amber-200">
                <strong>Gợi ý ôn tập kiến thức còn yếu: </strong>
                <ChemText text={submittedResult.weakTopics.join(' · ')} />
              </div>
            )}
          </div>
        )}

        {/* Question List */}
        <div className="space-y-4">
          {activeExam.questions.map((q, idx) => {
            const val = answers[q.id] ?? '';
            const detail = submittedResult?.details[idx];
            return (
              <div
                key={q.id}
                className="p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    Câu {idx + 1} · <ChemText text={q.topic} /> · {LEVEL_LABELS[q.level]} · {QUESTION_TYPE_LABELS[q.type]}
                  </span>
                  {detail && (
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        detail.isCorrect
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      {detail.isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          Đúng
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" />
                          Cần xem lại
                        </>
                      )}
                    </span>
                  )}
                </div>

                <p className="text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
                  <ChemText text={q.prompt} />
                </p>

                {(q.type === 'mcq' || q.type === 'true_false') && q.options && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, oi) => {
                      const chosen = val === opt;
                      const isRight = opt === q.correctAnswer;
                      let cls =
                        'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-sky-500';
                      if (submittedResult) {
                        if (isRight) {
                          cls =
                            'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                        } else if (chosen && !isRight) {
                          cls =
                            'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-200';
                        }
                      } else if (chosen) {
                        cls =
                          'bg-sky-50 dark:bg-sky-950/60 border-sky-600 text-sky-900 dark:text-cyan-200 font-semibold';
                      }

                      return (
                        <button
                          key={oi}
                          type="button"
                          disabled={Boolean(submittedResult)}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                          className={`p-3.5 rounded-xl border text-left text-sm transition-colors ${cls}`}
                        >
                          <span className="font-mono font-bold mr-2">
                            {String.fromCharCode(65 + oi)}.
                          </span>
                          <ChemText text={opt} />
                        </button>
                      );
                    })}
                  </div>
                )}

                {q.type === 'short_answer' && (
                  <input
                    type="text"
                    disabled={Boolean(submittedResult)}
                    value={val}
                    onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                    placeholder="Nhập đáp số ngắn của bạn..."
                    className="w-full max-w-md px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-white"
                  />
                )}

                {q.type === 'essay' && (
                  <textarea
                    rows={3}
                    disabled={Boolean(submittedResult)}
                    value={val}
                    onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                    placeholder="Trình bày hiện tượng, phương trình hóa học và giải thích của bạn..."
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-white"
                  />
                )}

                {submittedResult && (
                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2 text-sm">
                    <p className="text-emerald-800 dark:text-emerald-300 font-semibold">
                      Đáp án chuẩn: <ChemText text={q.correctAnswer} />
                    </p>
                    <p className="text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                      <strong>Giải thích chi tiết: </strong>
                      <ChemText text={q.explanation} />
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        onAskAiExplain(
                          `Giải thích kỹ hơn câu hỏi Hóa học lớp ${q.grade} này cho em: "${q.prompt}"`,
                          q.grade
                        )
                      }
                      className="text-xs font-semibold text-sky-700 dark:text-cyan-400 hover:underline"
                    >
                      Hỏi Chem AI phân tích sâu hơn câu này →
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // EXAM CENTER LANDING
  return (
    <div className="space-y-8">
      <div className="pb-5 border-b border-sky-200/80 dark:border-slate-800">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Ngân hàng câu hỏi & Luyện thi THPT
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Phân loại chuẩn 4 mức độ nhận thức GDPT 2018 (Nhận biết, Thông hiểu, Vận dụng, Vận dụng cao) với chấm điểm tự động và phân tích lỗ hổng.
        </p>
      </div>

      {/* 6 Exam Modes Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {(Object.keys(EXAM_MODE_LABELS) as ExamMode[]).map((m) => {
          const info = EXAM_MODE_LABELS[m];
          const active = examMode === m;
          return (
            <div
              key={m}
              className={`p-5 rounded-2xl border transition-colors flex flex-col justify-between gap-4 ${
                active
                  ? 'bg-sky-100/75 dark:bg-sky-950/40 border-sky-500 shadow-2xs'
                  : 'bg-white/95 dark:bg-slate-900 border-sky-200/80 dark:border-slate-800 shadow-2xs hover:border-sky-400'
              }`}
            >
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {info.minutes} phút · tối đa {info.count} câu hỏi
                </p>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white mt-1">
                  {info.label}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setExamMode(m);
                    startExam(m);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Bắt đầu thi</span>
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Filterable Question Bank Preview */}
      <section className="p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-sky-700 dark:text-cyan-400" />
            <span>Tùy chỉnh bộ lọc ngân hàng câu hỏi ({filteredQuestions.length} câu phù hợp)</span>
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={grade}
              onChange={(e) => {
                setGrade(Number(e.target.value) as GradeLevel);
                setChapterId('all');
              }}
              className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
            >
              <option value={10}>Khối 10</option>
              <option value={11}>Khối 11</option>
              <option value={12}>Khối 12</option>
            </select>

            <select
              value={chapterId}
              onChange={(e) => setChapterId(e.target.value)}
              className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium max-w-[220px]"
            >
              <option value="all">Tất cả các chương</option>
              {chaptersOfGrade.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>

            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value as CognitiveLevel | 'all')}
              className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium"
            >
              <option value="all">Mọi mức độ</option>
              {(Object.keys(LEVEL_LABELS) as CognitiveLevel[]).map((lv) => (
                <option key={lv} value={lv}>
                  {LEVEL_LABELS[lv]}
                </option>
              ))}
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as QuestionType | 'all')}
              className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium"
            >
              <option value="all">Mọi dạng bài</option>
              {(Object.keys(QUESTION_TYPE_LABELS) as QuestionType[]).map((qt) => (
                <option key={qt} value={qt}>
                  {QUESTION_TYPE_LABELS[qt]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {filteredQuestions.slice(0, 6).map((q, idx) => (
            <div key={q.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Lớp {q.grade} · <ChemText text={q.topic} /> · {LEVEL_LABELS[q.level]} · {QUESTION_TYPE_LABELS[q.type]}
                </p>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100 mt-0.5 line-clamp-2">
                  {idx + 1}. <ChemText text={q.prompt} />
                </p>
              </div>
              <button
                type="button"
                onClick={() => startExam('chapter')}
                className="text-xs font-semibold text-sky-700 dark:text-cyan-400 hover:underline whitespace-nowrap shrink-0"
              >
                Luyện bộ này →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Exam History & Score Trend */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
            <History className="w-4 h-4 text-sky-700 dark:text-cyan-400" />
            <span>Lịch sử làm bài kiểm tra</span>
          </h3>
          {examResults.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Bạn chưa hoàn thành bài kiểm tra nào. Hãy chọn một chế độ luyện thi ở trên để bắt đầu!
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                    <th className="py-2.5 pr-4 font-semibold">Đề thi</th>
                    <th className="py-2.5 px-3 font-semibold">Lớp</th>
                    <th className="py-2.5 px-3 font-semibold">Đúng</th>
                    <th className="py-2.5 pl-3 font-semibold text-right">Điểm</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {examResults.slice(0, 8).map((r, i) => (
                    <tr key={r.id ?? i}>
                      <td className="py-2.5 pr-4 font-medium text-slate-900 dark:text-slate-100">
                        {r.title}
                      </td>
                      <td className="py-2.5 px-3 tabular-nums text-slate-600 dark:text-slate-400">
                        {r.grade}
                      </td>
                      <td className="py-2.5 px-3 tabular-nums text-slate-600 dark:text-slate-400">
                        {r.correctCount}/{r.totalCount}
                      </td>
                      <td className="py-2.5 pl-3 text-right font-bold tabular-nums text-sky-700 dark:text-cyan-400">
                        {r.score.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
            <Target className="w-4 h-4 text-sky-700 dark:text-cyan-400" />
            <span>Xu hướng điểm số gần đây</span>
          </h3>
          {historyChartData.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Biểu đồ tiến bộ sẽ hiển thị ngay sau bài kiểm tra đầu tiên.
            </p>
          ) : (
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={historyChartData} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.35} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#64748b" />
                  <YAxis domain={[0, 10]} tick={{ fontSize: 11 }} stroke="#64748b" />
                  <Tooltip />
                  <Line type="monotone" dataKey="Điểm" stroke="#0284c7" strokeWidth={2.5} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
