import React, { useEffect, useRef, useState } from 'react';
import {
  Bot,
  Camera,
  CheckCircle2,
  Compass,
  FileSearch,
  HelpCircle,
  Loader2,
  Send,
  Sparkles,
  Trash2,
  Upload,
  XCircle,
} from 'lucide-react';
import { getChaptersByGrade } from '../data/curriculum';
import { saveAiSessionSummary } from '../lib/firebase';
import {
  TEXTBOOK_LABELS,
  type AiTutorMode,
  type ExamResultRecord,
  type GradeLevel,
  type TextbookId,
  type UserProfile,
} from '../types';
import { ChemMarkdown, ChemText, cleanLatexPlainText } from './ChemText';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  imagePreview?: string;
}

interface PracticeQuestionData {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  conceptTag: string;
}

interface ChemAiTutorViewProps {
  userProfile: UserProfile | null;
  examResults: ExamResultRecord[];
  initialPrompt: string | null;
  initialGrade?: GradeLevel;
  onClearInitialPrompt: () => void;
  onAwardXp: (xp: number, badge?: string) => void;
}

const MODE_TABS: Array<{
  id: AiTutorMode;
  label: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'qa', label: 'Hỏi đáp bản chất', desc: 'Giải thích dễ hiểu theo 3 mức độ + ví dụ thực tế', icon: HelpCircle },
  { id: 'solve', label: 'Giải bài tập 7 bước', desc: 'Tóm tắt, phân tích, PTHH, tính toán từng bước', icon: FileSearch },
  { id: 'image', label: 'Nhận diện ảnh đề bài', desc: 'Tải ảnh đề chụp từ vở/sách để AI phân tích & giải', icon: Camera },
  { id: 'tutor', label: 'Gia sư cá nhân', desc: 'Phân tích lỗ hổng kiến thức & lộ trình 7 ngày', icon: Compass },
  { id: 'practice', label: 'Luyện tập với AI', desc: 'Sinh câu hỏi thích ứng độ khó theo năng lực', icon: Sparkles },
];

const QUICK_PROMPTS: Record<GradeLevel, string[]> = {
  10: [
    'Giải thích vì sao nhiệt độ sôi của H2O cao hơn H2S rất nhiều?',
    'Hướng dẫn cân bằng phản ứng: Fe + HNO3(loãng) -> Fe(NO3)3 + NO + H2O',
    'Tính biến thiên enthalpy chuẩn khi đốt cháy 1 mol CH4 biết nhiệt tạo thành chuẩn.',
  ],
  11: [
    'Áp dụng nguyên lí Le Chatelier giải thích điều kiện sản xuất NH3 trong công nghiệp.',
    'So sánh tính chất hóa học của ethanol và phenol kèm phương trình minh họa.',
    'Cho 4,4 gam CH3CHO tác dụng hoàn toàn với lượng dư thuốc thử Tollens. Tính khối lượng Ag.',
  ],
  12: [
    'Phân biệt glucose, fructose, saccharose và tinh bột bằng phương pháp hóa học.',
    'Hướng dẫn tính sức điện động chuẩn E° của pin Galvani Zn – Cu và viết bán phản ứng ở 2 cực.',
    'Giải thích sự di chuyển của hỗn hợp Glycine, Lysine và Glutamic acid trong điện trường ở pH = 6.',
  ],
};

export function ChemAiTutorView({
  userProfile,
  examResults,
  initialPrompt,
  initialGrade,
  onClearInitialPrompt,
  onAwardXp,
}: ChemAiTutorViewProps) {
  const [mode, setMode] = useState<AiTutorMode>('qa');
  const [grade, setGrade] = useState<GradeLevel>(initialGrade ?? userProfile?.grade ?? 10);
  const [level, setLevel] = useState<'basic' | 'medium' | 'advanced'>('medium');
  const textbook: TextbookId = userProfile?.textbook ?? 'kntt';

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Chào bạn! Tôi là **CHEM AI TUTOR** – gia sư Hóa học THPT 10–11–12 theo chương trình GDPT 2018.\n\nBạn có thể hỏi bất kỳ khái niệm nào để hiểu rõ bản chất, gửi đề bài tập để nhận hướng dẫn giải **7 bước chi tiết**, hoặc tải ảnh đề bài lên để tôi phân tích.',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [uploadedImage, setUploadedImage] = useState<{ dataUrl: string; mimeType: string; name: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Adaptive Practice state
  const gradeChapters = getChaptersByGrade(grade);
  const [practiceTopic, setPracticeTopic] = useState(gradeChapters[0]?.title ?? 'Cấu tạo nguyên tử');
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [practiceQuestion, setPracticeQuestion] = useState<PracticeQuestionData | null>(null);
  const [selectedPracticeOption, setSelectedPracticeOption] = useState<number | null>(null);
  const [practiceStats, setPracticeStats] = useState({ total: 0, correct: 0, streak: 0 });
  const [practiceLoading, setPracticeLoading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const firstChapter = getChaptersByGrade(grade)[0]?.title;
    if (firstChapter) setPracticeTopic(firstChapter);
  }, [grade]);

  useEffect(() => {
    if (initialPrompt) {
      setInputText(initialPrompt);
      if (initialGrade) setGrade(initialGrade);
      setMode('solve');
      onClearInitialPrompt();
    }
  }, [initialPrompt, initialGrade, onClearInitialPrompt]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Vui lòng chọn tệp hình ảnh (JPG, PNG, WebP).');
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      setErrorMsg('Kích thước ảnh tối đa là 6 MB. Vui lòng chọn ảnh nhẹ hơn.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setUploadedImage({
        dataUrl: String(reader.result || ''),
        mimeType: file.type,
        name: file.name,
      });
      setMode('image');
      setErrorMsg(null);
    };
    reader.readAsDataURL(file);
  };

  const sendMessage = async (customText?: string, customMode?: AiTutorMode) => {
    const textToSend = (customText ?? inputText).trim();
    const effectiveMode = customMode ?? mode;
    if (!textToSend && !uploadedImage) return;

    setErrorMsg(null);
    setLoading(true);

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: textToSend || 'Nhận diện và hướng dẫn giải chi tiết đề bài Hóa học trong ảnh.',
      imagePreview: uploadedImage?.dataUrl,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInputText('');

    const imagePayload = uploadedImage;
    setUploadedImage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';

    try {
      const response = await fetch('/api/gemini/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: effectiveMode,
          grade,
          level,
          textbook,
          message: userMsg.text,
          history: nextMessages.slice(-6).map((m) => ({ role: m.role, text: m.text })),
          imageBase64: imagePayload?.dataUrl,
          imageMimeType: imagePayload?.mimeType,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Không thể kết nối máy chủ Chem AI.');
      }

      const botMsg: ChatMessage = {
        id: `m-${Date.now()}`,
        role: 'model',
        text: data.reply,
      };
      setMessages((prev) => [...prev, botMsg]);
      onAwardXp(10);

      if (userProfile) {
        void saveAiSessionSummary({
          userId: userProfile.uid,
          mode: effectiveMode,
          grade,
          title: cleanLatexPlainText(userMsg.text).slice(0, 120),
          messagesCount: nextMessages.length + 1,
          lastMessagePreview: cleanLatexPlainText(String(data.reply)).slice(0, 350),
        }).catch(() => {});
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Lỗi kết nối đến Gemini AI.');
    } finally {
      setLoading(false);
    }
  };

  const handleGeneratePersonalRoadmap = () => {
    const weakList = userProfile?.weakTopics ?? [];
    const recentSummary =
      examResults.length > 0
        ? examResults
            .slice(0, 5)
            .map((r) => `${r.title} (${r.score}/10, chủ đề: ${r.topic})`)
            .join('; ')
        : 'Chưa có bài kiểm tra gần đây';

    const prompt = `Hãy phân tích năng lực Hóa học lớp ${grade} của tôi và lập lộ trình cá nhân hóa 7 ngày:
- Bộ sách đang học: ${TEXTBOOK_LABELS[textbook]}
- Lịch sử kiểm tra gần nhất: ${recentSummary}
- Chủ đề cần củng cố: ${weakList.length > 0 ? weakList.join(', ') : 'Cần rà soát tổng thể kiến thức trọng tâm lớp ' + grade}.`;

    setMode('tutor');
    void sendMessage(prompt, 'tutor');
  };

  const fetchPracticeQuestion = async (nextDiff = difficulty, prevSummary = '') => {
    setPracticeLoading(true);
    setErrorMsg(null);
    setSelectedPracticeOption(null);
    try {
      const res = await fetch('/api/gemini/practice-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grade,
          topic: practiceTopic,
          difficulty: nextDiff,
          previousSummary: prevSummary,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Không thể sinh câu hỏi luyện tập.');
      setPracticeQuestion(data);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Lỗi tạo câu hỏi từ AI.');
    } finally {
      setPracticeLoading(false);
    }
  };

  const handleAnswerPractice = (idx: number) => {
    if (!practiceQuestion || selectedPracticeOption !== null) return;
    setSelectedPracticeOption(idx);
    const isCorrect = idx === practiceQuestion.correctIndex;
    const nextStreak = isCorrect ? practiceStats.streak + 1 : 0;
    setPracticeStats((prev) => ({
      total: prev.total + 1,
      correct: prev.correct + (isCorrect ? 1 : 0),
      streak: nextStreak,
    }));

    if (isCorrect) {
      onAwardXp(15, nextStreak >= 3 ? 'Chuỗi thông thạo AI' : undefined);
      if (nextStreak >= 2 && difficulty === 'easy') setDifficulty('medium');
      else if (nextStreak >= 2 && difficulty === 'medium') setDifficulty('hard');
    } else {
      if (difficulty === 'hard') setDifficulty('medium');
      else if (difficulty === 'medium') setDifficulty('easy');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-sky-200/80 dark:border-slate-800">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Trợ lý AI Hóa học – Chem AI Tutor
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Gia sư Hóa học THPT 2018 giải thích bản chất, hướng dẫn giải bài tập 7 bước, đọc ảnh đề bài và luyện tập thích ứng.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Chọn khối lớp"
            value={grade}
            onChange={(e) => setGrade(Number(e.target.value) as GradeLevel)}
            className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200"
          >
            <option value={10}>Hóa học lớp 10</option>
            <option value={11}>Hóa học lớp 11</option>
            <option value={12}>Hóa học lớp 12</option>
          </select>

          <select
            aria-label="Mức độ giải thích"
            value={level}
            onChange={(e) => setLevel(e.target.value as 'basic' | 'medium' | 'advanced')}
            className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200"
          >
            <option value="basic">Mức độ: Cơ bản</option>
            <option value="medium">Mức độ: Trung bình</option>
            <option value="advanced">Mức độ: Nâng cao</option>
          </select>
        </div>
      </div>

      {/* 5 Mode Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        {MODE_TABS.map((t) => {
          const Icon = t.icon;
          const active = mode === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setMode(t.id)}
              className={`p-3.5 rounded-xl text-left border transition-colors ${
                active
                  ? 'bg-sky-700 text-white border-sky-700 shadow-xs'
                  : 'bg-white/95 dark:bg-slate-900 border-sky-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500 shadow-2xs'
              }`}
            >
              <Icon className={`w-4 h-4 mb-2 ${active ? 'text-cyan-200' : 'text-sky-700 dark:text-cyan-400'}`} />
              <p className="text-xs font-bold leading-snug">{t.label}</p>
              <p className={`text-[11px] mt-1 line-clamp-2 ${active ? 'text-sky-100' : 'text-slate-500 dark:text-slate-400'}`}>
                {t.desc}
              </p>
            </button>
          );
        })}
      </div>

      {errorMsg && (
        <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-sm text-rose-800 dark:text-rose-200 flex items-center justify-between gap-3">
          <span>{errorMsg}</span>
          <button type="button" onClick={() => setErrorMsg(null)} className="text-xs font-semibold underline">
            Đóng
          </button>
        </div>
      )}

      {/* Mode E: Adaptive Practice with AI */}
      {mode === 'practice' ? (
        <div className="p-6 sm:p-8 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="space-y-1">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Luyện tập thích ứng từng câu với Chem AI
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Độ khó hiện tại:{' '}
                <strong className="text-sky-700 dark:text-cyan-400">
                  {difficulty === 'easy' ? 'Nhận biết – Cơ bản' : difficulty === 'hard' ? 'Vận dụng – Nâng cao' : 'Thông hiểu – Trung bình'}
                </strong>{' '}
                · Đúng {practiceStats.correct}/{practiceStats.total} câu · Chuỗi đúng: {practiceStats.streak}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={practiceTopic}
                onChange={(e) => setPracticeTopic(e.target.value)}
                className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 max-w-[260px]"
              >
                {gradeChapters.map((ch) => (
                  <option key={ch.id} value={ch.title}>
                    {ch.title}
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={practiceLoading}
                onClick={() => fetchPracticeQuestion()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 disabled:opacity-60 text-white text-xs font-semibold whitespace-nowrap"
              >
                {practiceLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                <span>{practiceQuestion ? 'Tạo câu tiếp theo' : 'Bắt đầu luyện tập'}</span>
              </button>
            </div>
          </div>

          {!practiceQuestion && !practiceLoading && (
            <div className="py-10 text-center space-y-3">
              <Bot className="w-10 h-10 text-sky-700 dark:text-cyan-400 mx-auto" />
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                Chọn chương lớp {grade} và bấm <strong>Bắt đầu luyện tập</strong>. AI sẽ sinh câu hỏi mới, giải thích rõ đúng/sai và tự động tăng giảm độ khó theo chuỗi trả lời của bạn.
              </p>
            </div>
          )}

          {practiceLoading && (
            <div className="py-12 flex flex-col items-center gap-3 text-slate-500">
              <Loader2 className="w-6 h-6 animate-spin text-sky-700 dark:text-cyan-400" />
              <p className="text-sm">Chem AI đang biên soạn và kiểm tra độ chính xác câu hỏi...</p>
            </div>
          )}

          {practiceQuestion && !practiceLoading && (
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold text-sky-700 dark:text-cyan-400 mb-1">
                  Đơn vị kiến thức: <ChemText text={practiceQuestion.conceptTag} />
                </p>
                <p className="text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
                  <ChemText text={practiceQuestion.question} />
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {practiceQuestion.options.map((opt, idx) => {
                  const answered = selectedPracticeOption !== null;
                  const isChosen = selectedPracticeOption === idx;
                  const isRight = idx === practiceQuestion.correctIndex;
                  let cls =
                    'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-sky-500';
                  if (answered) {
                    if (isRight) {
                      cls = 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                    } else if (isChosen) {
                      cls = 'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-200';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => handleAnswerPractice(idx)}
                      className={`p-4 rounded-xl border text-left text-sm transition-colors ${cls}`}
                    >
                      <span className="font-mono font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>
                      <ChemText text={opt} />
                    </button>
                  );
                })}
              </div>

              {selectedPracticeOption !== null && (
                <div className="p-5 rounded-xl bg-sky-50/70 dark:bg-slate-800/80 border border-sky-200 dark:border-slate-700 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold">
                    {selectedPracticeOption === practiceQuestion.correctIndex ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-emerald-800 dark:text-emerald-300">Chính xác! +15 XP</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                        <span className="text-rose-800 dark:text-rose-300">
                          Chưa chính xác. Đáp án đúng là {String.fromCharCode(65 + practiceQuestion.correctIndex)}.
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                    <ChemText text={practiceQuestion.explanation} />
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      fetchPracticeQuestion(
                        difficulty,
                        `Câu trước về "${practiceQuestion.conceptTag}": học sinh trả lời ${
                          selectedPracticeOption === practiceQuestion.correctIndex ? 'đúng' : 'sai'
                        }.`
                      )
                    }
                    className="px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold"
                  >
                    Câu tiếp theo (đã điều chỉnh độ khó)
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        /* Modes A, B, C, D: Conversational + Image Multimodal Tutor */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Chat Main Panel */}
          <div className="lg:col-span-8 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs flex flex-col h-[640px]">
            <div className="px-5 py-3.5 border-b border-sky-200/70 dark:border-slate-800 bg-sky-50/50 dark:bg-slate-900 rounded-t-2xl flex items-center justify-between gap-2">
              <div className="text-xs text-slate-600 dark:text-slate-400">
                Chế độ:{' '}
                <strong className="text-slate-900 dark:text-white">
                  {MODE_TABS.find((m) => m.id === mode)?.label}
                </strong>{' '}
                · Lớp {grade} · {TEXTBOOK_LABELS[textbook]}
              </div>
              <button
                type="button"
                onClick={() =>
                  setMessages([
                    {
                      id: 'reset',
                      role: 'model',
                      text: 'Cuộc trò chuyện đã được làm mới. Bạn muốn tìm hiểu kiến thức hay giải bài tập Hóa học nào hôm nay?',
                    },
                  ])
                }
                className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-rose-600 transition-colors whitespace-nowrap"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Làm mới</span>
              </button>
            </div>

            {/* Messages Scroll */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-3.5 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-sky-700 text-white shadow-2xs'
                        : 'bg-sky-50/70 dark:bg-slate-800/85 border border-sky-200/80 dark:border-slate-700 text-slate-800 dark:text-slate-100'
                    }`}
                  >
                    {msg.imagePreview && (
                      <img
                        src={msg.imagePreview}
                        alt="Ảnh đề bài tải lên"
                        className="mb-3 max-h-56 rounded-lg border border-white/20 object-contain"
                      />
                    )}
                    {msg.role === 'user' ? (
                      <p className="whitespace-pre-line">
                        <ChemText text={msg.text} />
                      </p>
                    ) : (
                      <div className="prose prose-sm dark:prose-invert max-w-none prose-p:my-2 prose-li:my-1 prose-headings:font-display prose-strong:text-sky-950 dark:prose-strong:text-white leading-relaxed">
                        <ChemMarkdown content={msg.text} />
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                    <Loader2 className="w-4 h-4 animate-spin text-sky-700 dark:text-cyan-400" />
                    <span>Chem AI đang kiểm tra hóa trị, cân bằng phương trình và soạn lời giải...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Composer */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
              {uploadedImage && (
                <div className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <img
                      src={uploadedImage.dataUrl}
                      alt="Xem trước ảnh đề bài"
                      className="w-10 h-10 rounded object-cover shrink-0"
                    />
                    <span className="truncate text-sky-900 dark:text-cyan-200 font-medium">
                      {uploadedImage.name}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setUploadedImage(null)}
                    className="text-rose-600 font-semibold whitespace-nowrap"
                  >
                    Gỡ ảnh
                  </button>
                </div>
              )}

              <div className="flex items-end gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  title="Tải ảnh đề bài Hóa học"
                  className="h-11 px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-sky-500 text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 text-xs font-semibold shrink-0"
                >
                  <Upload className="w-4 h-4" />
                  <span className="hidden sm:inline">Ảnh đề bài</span>
                </button>

                <textarea
                  rows={2}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      void sendMessage();
                    }
                  }}
                  placeholder={
                    mode === 'image'
                      ? 'Tải ảnh đề bài hoặc ghi thêm ghi chú (ví dụ: giải giúp em câu 2 trong ảnh)...'
                      : 'Nhập câu hỏi lý thuyết, phương trình hóa học hoặc đề bài tập cần hướng dẫn...'
                  }
                  className="flex-1 resize-none rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-600"
                />

                <button
                  type="button"
                  disabled={loading || (!inputText.trim() && !uploadedImage)}
                  onClick={() => void sendMessage()}
                  className="h-11 px-4 rounded-lg bg-sky-700 hover:bg-sky-800 disabled:opacity-50 text-white text-sm font-semibold inline-flex items-center gap-1.5 shrink-0"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">Gửi</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Helper Sidebar */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="p-5 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-3">
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Gợi ý câu hỏi nhanh lớp {grade}
              </h3>
              <div className="space-y-2">
                {QUICK_PROMPTS[grade].map((q, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => void sendMessage(q)}
                    className="w-full p-3 rounded-xl text-left text-xs text-slate-700 dark:text-slate-300 bg-sky-50/55 dark:bg-slate-800/60 hover:bg-sky-100/80 dark:hover:bg-sky-950/50 border border-sky-200/75 dark:border-slate-700 transition-colors leading-relaxed"
                  >
                    <ChemText text={q} />
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-gradient-to-br from-sky-100/85 to-cyan-50/85 dark:from-slate-900 dark:to-slate-900 border border-sky-300/80 dark:border-slate-800 shadow-2xs space-y-3">
              <h3 className="font-display text-sm font-bold text-sky-900 dark:text-cyan-300">
                Lộ trình Gia sư Cá nhân hóa
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                Chem AI đọc lịch sử điểm kiểm tra và các chủ đề bạn còn yếu để lập kế hoạch ôn tập 7 ngày sát năng lực thực tế.
              </p>
              <button
                type="button"
                disabled={loading}
                onClick={handleGeneratePersonalRoadmap}
                className="w-full px-4 py-2.5 rounded-lg bg-slate-900 dark:bg-sky-700 hover:bg-slate-800 dark:hover:bg-sky-600 text-white text-xs font-semibold transition-colors"
              >
                Phân tích lỗ hổng & Lập lộ trình ngay
              </button>
            </div>

            <div className="p-5 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-2">
              <h3 className="font-display text-xs font-bold text-slate-900 dark:text-white">
                Cam kết chuẩn mực khoa học
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Chem AI kiểm tra cân bằng phương trình, hóa trị, đơn vị đo và yêu cầu xác nhận lại nếu hình ảnh đề bài bị mờ. Kết quả tham khảo học tập, không tự nhận là nguyên văn sách giáo khoa.
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
