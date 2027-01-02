import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Edit3,
  Flame,
  Gamepad2,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Shuffle,
  Trophy,
  Zap,
} from 'lucide-react';
import { ChemText } from './ChemText';
import {
  ChemGameBankData,
  GameId,
  getTotalBankCount,
  loadGameBank,
  resetGameBank,
  saveGameBank,
} from '../data/chemGamesBank';
import { GameBankEditor } from './GameBankEditor';

interface ChemGamesViewProps {
  onAwardXp: (xp: number, badge?: string) => void;
  isAdmin?: boolean;
  openEditorToken?: number;
}

function normalizeAnswer(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'D')
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase();
}

export const ChemGamesView: React.FC<ChemGamesViewProps> = ({
  onAwardXp,
  isAdmin = false,
  openEditorToken = 0,
}) => {
  const [bank, setBank] = useState<ChemGameBankData>(() => loadGameBank());
  const [viewMode, setViewMode] = useState<'play' | 'editor'>('play');
  const [activeGame, setActiveGame] = useState<GameId>('oxidation');
  const [gradeFilter, setGradeFilter] = useState<'all' | 10 | 11 | 12>('all');
  const [sessionXp, setSessionXp] = useState(0);

  // Enforce Admin-only access to the editor
  useEffect(() => {
    if (!isAdmin && viewMode === 'editor') {
      setViewMode('play');
    }
  }, [isAdmin, viewMode]);

  useEffect(() => {
    if (isAdmin && openEditorToken > 0) {
      setViewMode('editor');
    }
  }, [isAdmin, openEditorToken]);

  const handleUpdateBank = (next: ChemGameBankData) => {
    setBank(next);
    saveGameBank(next);
  };

  const handleResetAllBank = () => {
    const fresh = resetGameBank();
    setBank(fresh);
  };

  // Filtered lists per active grade (fallback to full list if grade filter has 0 items)
  const millionaireList = useMemo(() => {
    if (gradeFilter === 'all') return bank.millionaire;
    const matched = bank.millionaire.filter((q) => q.grade === gradeFilter);
    return matched.length > 0 ? matched : bank.millionaire;
  }, [bank.millionaire, gradeFilter]);

  const balanceList = useMemo(() => {
    if (gradeFilter === 'all') return bank.balance;
    const matched = bank.balance.filter((q) => q.grade === gradeFilter);
    return matched.length > 0 ? matched : bank.balance;
  }, [bank.balance, gradeFilter]);

  const mysteryList = useMemo(() => {
    if (gradeFilter === 'all') return bank.mystery;
    const matched = bank.mystery.filter((q) => q.grade === gradeFilter);
    return matched.length > 0 ? matched : bank.mystery;
  }, [bank.mystery, gradeFilter]);

  const rebusList = useMemo(() => {
    if (gradeFilter === 'all') return bank.rebus;
    const matched = bank.rebus.filter((q) => q.grade === gradeFilter);
    return matched.length > 0 ? matched : bank.rebus;
  }, [bank.rebus, gradeFilter]);

  const sprintList = useMemo(() => {
    if (gradeFilter === 'all') return bank.sprint;
    const matched = bank.sprint.filter((q) => q.grade === gradeFilter);
    return matched.length > 0 ? matched : bank.sprint;
  }, [bank.sprint, gradeFilter]);

  const crosswordList = useMemo(() => {
    if (gradeFilter === 'all') return bank.crossword;
    const matched = bank.crossword.filter((q) => q.grade === gradeFilter);
    return matched.length > 0 ? matched : bank.crossword;
  }, [bank.crossword, gradeFilter]);

  const oxidationList = useMemo(() => {
    if (gradeFilter === 'all') return bank.oxidation;
    const matched = bank.oxidation.filter((q) => q.grade === gradeFilter);
    return matched.length > 0 ? matched : bank.oxidation;
  }, [bank.oxidation, gradeFilter]);

  // 1. Millionaire state
  const [mIdx, setMIdx] = useState(0);
  const [mSelected, setMSelected] = useState<number | null>(null);
  const [mScore, setMScore] = useState(0);
  const [mUsed5050, setMUsed5050] = useState(false);
  const [mEliminated, setMEliminated] = useState<number[]>([]);
  const [mHintVisible, setMHintVisible] = useState(false);
  const [mFinished, setMFinished] = useState(false);

  // 2. Balance state
  const [bIdx, setBIdx] = useState(0);
  const [bInputs, setBInputs] = useState<string[]>(() =>
    bank.balance[0].template.map(() => '1')
  );
  const [bResult, setBResult] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // 3. Mystery Element state
  const [myIdx, setMyIdx] = useState(0);
  const [myCluesShown, setMyCluesShown] = useState(1);
  const [myGuess, setMyGuess] = useState('');
  const [myStatus, setMyStatus] = useState<'playing' | 'won' | 'wrong'>('playing');

  // 4. Rebus state
  const [rIdx, setRIdx] = useState(0);
  const [rInput, setRInput] = useState('');
  const [rStatus, setRStatus] = useState<'playing' | 'won' | 'wrong'>('playing');

  // 5. Sprint state (60s)
  const [sprintRunning, setSprintRunning] = useState(false);
  const [sprintTime, setSprintTime] = useState(60);
  const [sprintIdx, setSprintIdx] = useState(0);
  const [sprintScore, setSprintScore] = useState(0);
  const [sprintDone, setSprintDone] = useState(false);

  // 6. Crossword state
  const [cwInputs, setCwInputs] = useState<Record<string, string>>({});
  const [cwChecked, setCwChecked] = useState(false);

  // 7. Oxidation Number Quick ID state
  const [oxMode, setOxMode] = useState<'practice' | 'speed'>('practice');
  const [oxIdx, setOxIdx] = useState(0);
  const [oxSelected, setOxSelected] = useState<number | null>(null);
  const [oxScore, setOxScore] = useState(0);
  const [oxStreak, setOxStreak] = useState(0);
  const [oxBestStreak, setOxBestStreak] = useState(0);
  const [oxSpeedRunning, setOxSpeedRunning] = useState(false);
  const [oxSpeedTime, setOxSpeedTime] = useState(60);
  const [oxSpeedDone, setOxSpeedDone] = useState(false);
  const [oxLastFeedback, setOxLastFeedback] = useState<'correct' | 'wrong' | null>(null);

  // Keep indices safely within bounds whenever bank or gradeFilter changes
  useEffect(() => {
    setMIdx((prev) => Math.min(prev, Math.max(0, millionaireList.length - 1)));
    setMSelected(null);
    setMEliminated([]);
    setMHintVisible(false);
  }, [millionaireList]);

  useEffect(() => {
    const safeIdx = Math.min(bIdx, Math.max(0, balanceList.length - 1));
    setBIdx(safeIdx);
    const challenge = balanceList[safeIdx];
    if (challenge) {
      setBInputs(challenge.template.map(() => '1'));
    }
    setBResult('idle');
  }, [balanceList]);

  useEffect(() => {
    setMyIdx((prev) => Math.min(prev, Math.max(0, mysteryList.length - 1)));
    setMyCluesShown(1);
    setMyGuess('');
    setMyStatus('playing');
  }, [mysteryList]);

  useEffect(() => {
    setRIdx((prev) => Math.min(prev, Math.max(0, rebusList.length - 1)));
    setRInput('');
    setRStatus('playing');
  }, [rebusList]);

  useEffect(() => {
    setSprintIdx((prev) => (sprintList.length > 0 ? prev % sprintList.length : 0));
  }, [sprintList]);

  useEffect(() => {
    setOxIdx((prev) => Math.min(prev, Math.max(0, oxidationList.length - 1)));
    setOxSelected(null);
    setOxLastFeedback(null);
  }, [oxidationList]);

  useEffect(() => {
    if (!sprintRunning) return;
    if (sprintTime <= 0) {
      setSprintRunning(false);
      setSprintDone(true);
      if (sprintScore > 0) {
        const earned = sprintScore * 12;
        setSessionXp((x) => x + earned);
        onAwardXp(earned, sprintScore >= 6 ? 'Tốc độ Phản ứng Hóa học' : undefined);
      }
      return;
    }
    const timer = window.setInterval(() => setSprintTime((t) => t - 1), 1000);
    return () => window.clearInterval(timer);
  }, [sprintRunning, sprintTime, sprintScore, onAwardXp]);

  useEffect(() => {
    if (!oxSpeedRunning) return;
    if (oxSpeedTime <= 0) {
      setOxSpeedRunning(false);
      setOxSpeedDone(true);
      if (oxScore > 0) {
        const earned = oxScore * 15 + oxBestStreak * 5;
        setSessionXp((x) => x + earned);
        onAwardXp(earned, oxScore >= 8 ? 'Cao thủ Số oxi hóa' : undefined);
      }
      return;
    }
    const timer = window.setInterval(() => setOxSpeedTime((t) => t - 1), 1000);
    return () => window.clearInterval(timer);
  }, [oxSpeedRunning, oxSpeedTime, oxScore, oxBestStreak, onAwardXp]);

  const award = (xp: number, badge?: string) => {
    setSessionXp((x) => x + xp);
    onAwardXp(xp, badge);
  };

  // --- Millionaire handlers ---
  const safeMIdx = Math.min(mIdx, Math.max(0, millionaireList.length - 1));
  const currentMil = millionaireList[safeMIdx];

  const handleMilAnswer = (optionIndex: number) => {
    if (mSelected !== null || !currentMil) return;
    setMSelected(optionIndex);
    if (optionIndex === currentMil.ans) {
      setMScore((s) => s + 1);
      award(20);
    }
  };

  const handleMilNext = () => {
    if (safeMIdx + 1 >= millionaireList.length) {
      setMFinished(true);
      if (mScore >= Math.ceil(millionaireList.length * 0.6)) {
        award(40, 'Triệu phú Hóa học');
      }
    } else {
      setMIdx(safeMIdx + 1);
      setMSelected(null);
      setMEliminated([]);
      setMHintVisible(false);
    }
  };

  const handleMil5050 = () => {
    if (mUsed5050 || mSelected !== null || !currentMil) return;
    const wrongIndices = [0, 1, 2, 3].filter((i) => i !== currentMil.ans);
    setMEliminated(wrongIndices.slice(0, 2));
    setMUsed5050(true);
  };

  const resetMillionaire = () => {
    setMIdx(0);
    setMSelected(null);
    setMScore(0);
    setMUsed5050(false);
    setMEliminated([]);
    setMHintVisible(false);
    setMFinished(false);
  };

  const handleMilRandom = () => {
    if (millionaireList.length <= 1) return;
    const rand = Math.floor(Math.random() * millionaireList.length);
    setMIdx(rand);
    setMSelected(null);
    setMEliminated([]);
    setMHintVisible(false);
    setMFinished(false);
  };

  // --- Balance handlers ---
  const safeBIdx = Math.min(bIdx, Math.max(0, balanceList.length - 1));
  const currentBal = balanceList[safeBIdx];

  const loadBalance = (idx: number) => {
    const safe = ((idx % balanceList.length) + balanceList.length) % balanceList.length;
    setBIdx(safe);
    setBInputs(balanceList[safe].template.map(() => '1'));
    setBResult('idle');
  };

  const checkBalance = () => {
    if (!currentBal) return;
    const nums = bInputs.map((v) => Number(v.trim()));
    if (nums.some((n) => !Number.isInteger(n) || n <= 0)) {
      setBResult('wrong');
      return;
    }
    const ratios = nums.map((n, i) => n / currentBal.expected[i]);
    const isProportional = ratios.every((r) => Math.abs(r - ratios[0]) < 1e-6);
    if (isProportional && ratios[0] === 1) {
      setBResult('correct');
      award(25, 'Bậc thầy Cân bằng Phương trình');
    } else {
      setBResult('wrong');
    }
  };

  // --- Mystery element handlers ---
  const safeMyIdx = Math.min(myIdx, Math.max(0, mysteryList.length - 1));
  const currentMy = mysteryList[safeMyIdx];

  const checkMystery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentMy) return;
    const cleaned = myGuess.trim().toLowerCase();
    const matchSymbol = cleaned === currentMy.symbol.toLowerCase();
    const matchName =
      cleaned.length >= 2 &&
      (currentMy.name.toLowerCase().includes(cleaned) ||
        normalizeAnswer(currentMy.name).includes(normalizeAnswer(cleaned)));
    if (matchSymbol || matchName) {
      setMyStatus('won');
      award(35 - myCluesShown * 5, 'Thám tử Nguyên tố');
    } else {
      setMyStatus('wrong');
    }
  };

  const nextMystery = (targetIdx?: number) => {
    const next =
      typeof targetIdx === 'number'
        ? ((targetIdx % mysteryList.length) + mysteryList.length) % mysteryList.length
        : (safeMyIdx + 1) % mysteryList.length;
    setMyIdx(next);
    setMyCluesShown(1);
    setMyGuess('');
    setMyStatus('playing');
  };

  // --- Rebus handlers ---
  const safeRIdx = Math.min(rIdx, Math.max(0, rebusList.length - 1));
  const currentRebus = rebusList[safeRIdx];

  const checkRebus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentRebus) return;
    const normalized = normalizeAnswer(rInput);
    if (normalized === currentRebus.answer) {
      setRStatus('won');
      award(25);
    } else {
      setRStatus('wrong');
    }
  };

  const nextRebus = (targetIdx?: number) => {
    const next =
      typeof targetIdx === 'number'
        ? ((targetIdx % rebusList.length) + rebusList.length) % rebusList.length
        : (safeRIdx + 1) % rebusList.length;
    setRIdx(next);
    setRInput('');
    setRStatus('playing');
  };

  // --- Sprint handlers ---
  const startSprint = () => {
    setSprintTime(60);
    setSprintScore(0);
    setSprintIdx(0);
    setSprintDone(false);
    setSprintRunning(true);
  };

  const answerSprint = (optIndex: number) => {
    if (!sprintRunning || sprintList.length === 0) return;
    const item = sprintList[sprintIdx % sprintList.length];
    if (optIndex === item.ans) {
      setSprintScore((s) => s + 1);
    }
    setSprintIdx((i) => (i + 1) % sprintList.length);
  };

  // --- Crossword handler ---
  const checkCrossword = () => {
    setCwChecked(true);
    const correctCount = crosswordList.filter(
      (c) => normalizeAnswer(cwInputs[c.id] || '') === c.answer
    ).length;
    if (correctCount > 0) {
      award(
        correctCount * 12,
        correctCount === crosswordList.length ? 'Chinh phục Ô chữ Hóa học' : undefined
      );
    }
  };

  // --- Oxidation Number Quick ID handlers ---
  const safeOxIdx = Math.min(oxIdx, Math.max(0, oxidationList.length - 1));
  const currentOx = oxidationList[safeOxIdx];

  const handleOxAnswer = (optionIdx: number) => {
    if (!currentOx) return;
    if (oxMode === 'practice') {
      if (oxSelected !== null) return;
      setOxSelected(optionIdx);
      if (optionIdx === currentOx.ans) {
        const nextStreak = oxStreak + 1;
        setOxScore((s) => s + 1);
        setOxStreak(nextStreak);
        setOxBestStreak((b) => Math.max(b, nextStreak));
        award(15, nextStreak >= 5 ? 'Cao thủ Số oxi hóa' : undefined);
      } else {
        setOxStreak(0);
      }
      return;
    }

    // Speed 60s mode: immediate advance with streak tracking
    if (!oxSpeedRunning) return;
    if (optionIdx === currentOx.ans) {
      const nextStreak = oxStreak + 1;
      setOxScore((s) => s + 1);
      setOxStreak(nextStreak);
      setOxBestStreak((b) => Math.max(b, nextStreak));
      setOxLastFeedback('correct');
    } else {
      setOxStreak(0);
      setOxLastFeedback('wrong');
    }
    setOxIdx((prev) => (prev + 1) % oxidationList.length);
  };

  const startOxSpeed = () => {
    setOxMode('speed');
    setOxSpeedTime(60);
    setOxScore(0);
    setOxStreak(0);
    setOxBestStreak(0);
    setOxSpeedDone(false);
    setOxLastFeedback(null);
    setOxIdx(Math.floor(Math.random() * Math.max(1, oxidationList.length)));
    setOxSpeedRunning(true);
  };

  const switchOxMode = (mode: 'practice' | 'speed') => {
    setOxMode(mode);
    setOxSpeedRunning(false);
    setOxSpeedDone(false);
    setOxSelected(null);
    setOxLastFeedback(null);
    setOxScore(0);
    setOxStreak(0);
  };

  const nextOxPractice = (random = false) => {
    if (oxidationList.length === 0) return;
    const next = random
      ? Math.floor(Math.random() * oxidationList.length)
      : (safeOxIdx + 1) % oxidationList.length;
    setOxIdx(next);
    setOxSelected(null);
  };

  const gamesMeta: { id: GameId; name: string; desc: string; count: number; isNew?: boolean }[] = [
    { id: 'oxidation', name: 'Xác định số oxi hóa', desc: 'Tính nhanh & đua 60s', count: bank.oxidation.length, isNew: true },
    { id: 'millionaire', name: 'Triệu phú Hóa học', desc: 'Trắc nghiệm leo mốc điểm', count: bank.millionaire.length },
    { id: 'balance', name: 'Ghép phương trình', desc: 'Cân bằng hệ số phản ứng', count: bank.balance.length },
    { id: 'mystery', name: 'Nguyên tố bí ẩn', desc: 'Đoán nguyên tố qua 3 gợi ý', count: bank.mystery.length },
    { id: 'rebus', name: 'Đuổi hình bắt chữ', desc: 'Giải mã thuật ngữ hóa học', count: bank.rebus.length },
    { id: 'sprint', name: 'Phản ứng nhanh', desc: 'Thử thách tốc độ 60 giây', count: bank.sprint.length },
    { id: 'crossword', name: 'Ô chữ Hóa học', desc: 'Giải hàng ngang từ khóa', count: bank.crossword.length },
  ];

  const totalQuestions = getTotalBankCount(bank);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              <Gamepad2 className="w-4 h-4" />
              <span>Học hóa qua trò chơi • KNTT 10–11–12</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Đấu trường Trò chơi Hóa học
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Ngân hàng hiện có <strong className="text-slate-900 dark:text-white">{totalQuestions} câu hỏi</strong> trải đều 7 trò chơi tương tác, chơi tự do không cần đăng nhập.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
            {isAdmin && (
              <div className="grid grid-cols-2 sm:inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 p-1">
                <button
                  onClick={() => setViewMode('play')}
                  className={`min-h-[42px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 rounded-lg px-3 sm:px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    viewMode === 'play'
                      ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Gamepad2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Chơi trò chơi</span>
                </button>
                <button
                  onClick={() => setViewMode('editor')}
                  className={`min-h-[42px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 rounded-lg px-3 sm:px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    viewMode === 'editor'
                      ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Edit3 className="w-3.5 h-3.5 shrink-0" />
                  <span>Admin sửa ({totalQuestions})</span>
                </button>
              </div>
            )}

            {viewMode === 'play' && (
              <div className="flex items-center justify-center sm:justify-start gap-2 rounded-xl border border-amber-200 dark:border-amber-800/60 bg-amber-50 dark:bg-amber-950/30 px-3.5 py-2">
                <Trophy className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <div className="text-xs">
                  <span className="text-slate-500 dark:text-slate-400">XP phiên này: </span>
                  <strong className="text-amber-700 dark:text-amber-300 tabular-nums">+{sessionXp}</strong>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* EDITOR MODE (ADMIN ONLY) */}
      {isAdmin && viewMode === 'editor' ? (
        <GameBankEditor
          bank={bank}
          activeGame={activeGame}
          onSelectGame={setActiveGame}
          onUpdateBank={handleUpdateBank}
          onResetAll={handleResetAllBank}
        />
      ) : (
        <>
          {/* Game Selector Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-2.5">
            {gamesMeta.map((g) => {
              const active = activeGame === g.id;
              return (
                <button
                  key={g.id}
                  onClick={() => setActiveGame(g.id)}
                  className={`rounded-xl p-3.5 text-left border transition-colors ${
                    active
                      ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40 dark:border-blue-500'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className={`font-semibold text-sm leading-snug ${active ? 'text-blue-700 dark:text-blue-300' : 'text-slate-900 dark:text-white'}`}>
                      {g.name}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{g.desc}</div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 tabular-nums">
                      {g.count} câu hỏi
                    </span>
                    {g.isNew && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                        Mới
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Grade Filter Bar for Play Mode */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 sm:px-4 py-2.5">
            <div className="flex items-center gap-1.5 sm:gap-2 text-xs overflow-x-auto no-scrollbar">
              <span className="font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap shrink-0">Khối:</span>
              {(['all', 10, 11, 12] as const).map((g) => (
                <button
                  key={String(g)}
                  onClick={() => setGradeFilter(g)}
                  className={`min-h-[36px] sm:min-h-0 rounded-md px-2.5 py-1 font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    gradeFilter === g
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {g === 'all' ? 'Tất cả (10–11–12)' : `Hóa học ${g}`}
                </button>
              ))}
            </div>
            {isAdmin && (
              <button
                onClick={() => setViewMode('editor')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline self-start sm:self-auto whitespace-nowrap"
              >
                <Edit3 className="w-3.5 h-3.5" />
                Admin: Sửa câu hỏi trò chơi này
              </button>
            )}
          </div>

          {/* GAME 7: OXIDATION NUMBER QUICK ID */}
          {activeGame === 'oxidation' && currentOx && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
              {/* Top Mode Switch & Stats */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    Xác định nhanh số oxi hóa • {oxidationList.length} chất & ion chuẩn KNTT
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                    Tính nhanh số oxi hóa của nguyên tố trong hợp chất và ion
                  </h3>
                </div>
                <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 p-1 self-start sm:self-auto">
                  <button
                    onClick={() => switchOxMode('practice')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      oxMode === 'practice'
                        ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-300 shadow-sm'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Luyện tập (có giải thích)
                  </button>
                  <button
                    onClick={() => switchOxMode('speed')}
                    className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      oxMode === 'speed'
                        ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-300 shadow-sm'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5" /> Đua tốc độ 60s
                  </button>
                </div>
              </div>

              {oxMode === 'speed' && !oxSpeedRunning && !oxSpeedDone ? (
                <div className="text-center py-8 space-y-4">
                  <Zap className="w-12 h-12 mx-auto text-blue-600 dark:text-blue-400" />
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                    Thử thách Số oxi hóa 60 giây
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                    Trả lời liên tiếp số oxi hóa của nguyên tố mục tiêu trong 60 giây. Chuỗi đúng liên tiếp (Combo) cộng thêm XP thưởng!
                  </p>
                  <button
                    onClick={startOxSpeed}
                    className="rounded-xl bg-blue-600 hover:bg-blue-700 px-6 py-3 text-sm font-semibold text-white"
                  >
                    Bắt đầu đua tốc độ 60s
                  </button>
                </div>
              ) : oxMode === 'speed' && oxSpeedDone ? (
                <div className="text-center py-8 space-y-4">
                  <Trophy className="w-12 h-12 mx-auto text-amber-500" />
                  <h4 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Hết giờ! Bạn xác định đúng {oxScore} chất
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Chuỗi đúng cao nhất: <strong className="text-orange-600 dark:text-orange-400">{oxBestStreak} liên tiếp</strong> • Thưởng:{' '}
                    <strong className="text-amber-600 dark:text-amber-400">+{oxScore * 15 + oxBestStreak * 5} XP</strong>
                  </p>
                  <div className="flex items-center justify-center gap-2.5">
                    <button
                      onClick={startOxSpeed}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white"
                    >
                      <RotateCcw className="w-4 h-4" /> Chơi lại 60s
                    </button>
                    <button
                      onClick={() => switchOxMode('practice')}
                      className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      Về chế độ Luyện tập
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Status Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                      {oxMode === 'speed' ? (
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 px-3 py-1.5 text-sm font-bold text-rose-700 dark:text-rose-300 tabular-nums">
                          <Clock className="w-4 h-4" /> {oxSpeedTime}s
                        </span>
                      ) : (
                        <span className="uppercase tracking-wider text-blue-600 dark:text-blue-400">
                          Câu {safeOxIdx + 1} / {oxidationList.length} • Hóa học {currentOx.grade}
                        </span>
                      )}
                      <span className="text-slate-600 dark:text-slate-300 tabular-nums">
                        Đúng: <strong className="text-emerald-600 dark:text-emerald-400">{oxScore}</strong>
                      </span>
                      {oxStreak > 0 && (
                        <span className="inline-flex items-center gap-1 text-orange-600 dark:text-orange-400 tabular-nums">
                          <Flame className="w-3.5 h-3.5" /> Combo x{oxStreak}
                        </span>
                      )}
                    </div>

                    {oxMode === 'practice' && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => nextOxPractice(true)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                        >
                          <Shuffle className="w-3.5 h-3.5" /> Ngẫu nhiên
                        </button>
                        <button
                          onClick={() => nextOxPractice(false)}
                          className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                        >
                          Chất tiếp →
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Formula Display Card */}
                  <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-6 sm:p-8 text-center space-y-3">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Xác định số oxi hóa của nguyên tố
                    </div>
                    <div className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                      <ChemText text={currentOx.formula} />
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/40 px-4 py-1.5 text-sm font-bold text-blue-700 dark:text-blue-300">
                      Nguyên tố mục tiêu: <ChemText text={currentOx.targetElement} />
                    </div>
                    {oxMode === 'speed' && oxLastFeedback && (
                      <div
                        className={`text-xs font-bold ${
                          oxLastFeedback === 'correct'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {oxLastFeedback === 'correct' ? '✓ Chuẩn xác! Tiếp tục nào!' : '✗ Chưa đúng — tập trung câu mới!'}
                      </div>
                    )}
                  </div>

                  {/* 4 Oxidation Number Options */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {currentOx.options.map((opt, idx) => {
                      const isCorrect = idx === currentOx.ans;
                      const isPicked = oxSelected === idx;
                      let cls =
                        'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-blue-500 hover:bg-blue-50/40 dark:hover:bg-blue-950/30 text-slate-900 dark:text-white';
                      if (oxMode === 'practice' && oxSelected !== null) {
                        if (isCorrect) {
                          cls =
                            'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200';
                        } else if (isPicked) {
                          cls =
                            'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200';
                        }
                      }
                      return (
                        <button
                          key={idx}
                          disabled={oxMode === 'practice' && oxSelected !== null}
                          onClick={() => handleOxAnswer(idx)}
                          className={`min-h-[60px] rounded-xl border p-4 text-center font-mono text-xl font-extrabold transition-colors ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {/* Algebraic Explanation in Practice Mode */}
                  {oxMode === 'practice' && oxSelected !== null && (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4">
                      <div className="space-y-1 text-sm">
                        <div className="font-bold">
                          {oxSelected === currentOx.ans ? (
                            <span className="text-emerald-600 dark:text-emerald-400">
                              Chính xác! Số oxi hóa là {currentOx.options[currentOx.ans]} (+15 XP)
                            </span>
                          ) : (
                            <span className="text-rose-600 dark:text-rose-400">
                              Chưa đúng — Đáp án đúng là {currentOx.options[currentOx.ans]}
                            </span>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                          <strong>Cách tính:</strong> <ChemText text={currentOx.explanation} />
                        </p>
                      </div>
                      <button
                        onClick={() => nextOxPractice(false)}
                        className="shrink-0 rounded-xl bg-blue-600 hover:bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white"
                      >
                        Chất tiếp theo →
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* GAME 1: MILLIONAIRE */}
          {activeGame === 'millionaire' && currentMil && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
              {mFinished ? (
                <div className="text-center py-8 space-y-4">
                  <Award className="w-12 h-12 mx-auto text-amber-500" />
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Hoàn thành Triệu phú Hóa học!
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    Bạn trả lời đúng <strong className="text-blue-600 dark:text-blue-400">{mScore}/{millionaireList.length}</strong> câu hỏi.
                  </p>
                  <button
                    onClick={resetMillionaire}
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    <RotateCcw className="w-4 h-4" /> Chơi lại từ đầu
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      Câu {safeMIdx + 1} / {millionaireList.length}
                      {currentMil.grade ? ` • Hóa học ${currentMil.grade}` : ''} • Điểm: {mScore}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={handleMilRandom}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                      >
                        <Shuffle className="w-3.5 h-3.5" /> Câu ngẫu nhiên
                      </button>
                      <button
                        onClick={handleMil5050}
                        disabled={mUsed5050 || mSelected !== null}
                        className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800"
                      >
                        Trợ giúp 50:50
                      </button>
                      <button
                        onClick={() => setMHintVisible(true)}
                        disabled={mHintVisible}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800"
                      >
                        <HelpCircle className="w-3.5 h-3.5" /> Gợi ý
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-5 text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
                    <ChemText text={currentMil.q} />
                  </div>

                  {mHintVisible && (
                    <div className="flex items-start gap-2 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 p-3.5 text-xs text-amber-800 dark:text-amber-200">
                      <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        <ChemText text={currentMil.hint} />
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {currentMil.options.map((opt, idx) => {
                      if (mEliminated.includes(idx)) {
                        return (
                          <div
                            key={idx}
                            className="rounded-xl border border-dashed border-slate-200 dark:border-slate-800 p-4 text-sm text-slate-400 dark:text-slate-600"
                          >
                            (Đã loại bởi 50:50)
                          </div>
                        );
                      }
                      const isCorrect = idx === currentMil.ans;
                      const isPicked = mSelected === idx;
                      let cls =
                        'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-blue-500 text-slate-800 dark:text-slate-200';
                      if (mSelected !== null) {
                        if (isCorrect) {
                          cls =
                            'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                        } else if (isPicked) {
                          cls =
                            'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                        }
                      }
                      return (
                        <button
                          key={idx}
                          disabled={mSelected !== null}
                          onClick={() => handleMilAnswer(idx)}
                          className={`rounded-xl border p-4 text-left text-sm font-medium transition-colors ${cls}`}
                        >
                          <span className="font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>
                          <ChemText text={opt} />
                        </button>
                      );
                    })}
                  </div>

                  {mSelected !== null && (
                    <div className="flex items-center justify-between pt-2">
                      <div className="text-sm font-medium">
                        {mSelected === currentMil.ans ? (
                          <span className="text-emerald-600 dark:text-emerald-400">
                            Chính xác! +20 XP
                          </span>
                        ) : (
                          <span className="text-rose-600 dark:text-rose-400">
                            Chưa đúng — Đáp án đúng là {String.fromCharCode(65 + currentMil.ans)}.{' '}
                            <ChemText text={currentMil.options[currentMil.ans]} />
                          </span>
                        )}
                      </div>
                      <button
                        onClick={handleMilNext}
                        className="rounded-xl bg-blue-600 hover:bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white"
                      >
                        {safeMIdx + 1 >= millionaireList.length ? 'Xem tổng kết' : 'Câu tiếp theo →'}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* GAME 2: BALANCE EQUATIONS */}
          {activeGame === 'balance' && currentBal && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    Phương trình {safeBIdx + 1} / {balanceList.length}
                    {currentBal.grade ? ` • Hóa học ${currentBal.grade}` : ''}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                    <ChemText text={currentBal.prompt} />
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => loadBalance(safeBIdx - 1)}
                    className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    ← Trước
                  </button>
                  <button
                    onClick={() => loadBalance(safeBIdx + 1)}
                    className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    Đổi phương trình →
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-6">
                {currentBal.template.map((formula, idx) => (
                  <React.Fragment key={`${currentBal.id}-${idx}`}>
                    {idx === currentBal.sides.left && (
                      <span className="px-2 text-2xl font-bold text-blue-600 dark:text-blue-400">→</span>
                    )}
                    {idx > 0 && idx !== currentBal.sides.left && (
                      <span className="text-xl font-bold text-slate-400">+</span>
                    )}
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number"
                        min={1}
                        max={20}
                        value={bInputs[idx] ?? '1'}
                        onChange={(e) => {
                          const next = [...bInputs];
                          next[idx] = e.target.value;
                          setBInputs(next);
                          setBResult('idle');
                        }}
                        className="w-14 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 py-2 text-center font-mono text-base font-bold text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                      />
                      <span className="text-lg font-bold text-slate-900 dark:text-white">
                        <ChemText text={formula} />
                      </span>
                    </div>
                  </React.Fragment>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-sm font-medium">
                  {bResult === 'correct' && (
                    <span className="text-emerald-600 dark:text-emerald-400">
                      Cân bằng hoàn hảo! <ChemText text={currentBal.equation} /> (+25 XP)
                    </span>
                  )}
                  {bResult === 'wrong' && (
                    <span className="text-rose-600 dark:text-rose-400">
                      Hệ số chưa tối giản hoặc chưa bảo toàn nguyên tử. Hãy thử lại!
                    </span>
                  )}
                </div>
                <button
                  onClick={checkBalance}
                  className="rounded-xl bg-blue-600 hover:bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Kiểm tra hệ số
                </button>
              </div>
            </div>
          )}

          {/* GAME 3: MYSTERY ELEMENT */}
          {activeGame === 'mystery' && currentMy && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    Nguyên tố {safeMyIdx + 1} / {mysteryList.length}
                    {currentMy.grade ? ` • Hóa học ${currentMy.grade}` : ''}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Tôi là nguyên tố hóa học nào?
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => nextMystery(safeMyIdx - 1)}
                    className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    ← Trước
                  </button>
                  <button
                    onClick={() => nextMystery()}
                    className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    Nguyên tố khác →
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                {currentMy.clues.slice(0, myCluesShown).map((clue, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-3.5 text-sm text-slate-700 dark:text-slate-200"
                  >
                    <strong className="text-blue-600 dark:text-blue-400 mr-1.5">Gợi ý {idx + 1}:</strong>
                    <ChemText text={clue} />
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {myCluesShown < currentMy.clues.length && myStatus !== 'won' && (
                  <button
                    onClick={() => setMyCluesShown((c) => c + 1)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/30 px-4 py-2 text-xs font-semibold text-amber-800 dark:text-amber-300"
                  >
                    <Lightbulb className="w-4 h-4" /> Mở thêm gợi ý ({myCluesShown}/{currentMy.clues.length})
                  </button>
                )}
              </div>

              <form onSubmit={checkMystery} className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  value={myGuess}
                  onChange={(e) => {
                    setMyGuess(e.target.value);
                    if (myStatus === 'wrong') setMyStatus('playing');
                  }}
                  placeholder="Nhập ký hiệu (VD: Fe, Cl, Na) hoặc tên nguyên tố..."
                  className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 hover:bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Đoán nguyên tố
                </button>
              </form>

              {myStatus === 'won' && (
                <div className="flex items-center justify-between rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/30 p-4 text-sm text-emerald-800 dark:text-emerald-200">
                  <span className="font-semibold">
                    Chính xác! Đó là {currentMy.name} ({currentMy.symbol}).
                  </span>
                  <button
                    onClick={() => nextMystery()}
                    className="rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white"
                  >
                    Câu tiếp →
                  </button>
                </div>
              )}
              {myStatus === 'wrong' && (
                <div className="text-sm font-medium text-rose-600 dark:text-rose-400">
                  Chưa chính xác! Hãy thử lại hoặc mở thêm gợi ý.
                </div>
              )}
            </div>
          )}

          {/* GAME 4: REBUS */}
          {activeGame === 'rebus' && currentRebus && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Đuổi hình bắt chữ • Câu {safeRIdx + 1} / {rebusList.length}
                  {currentRebus.grade ? ` • Hóa học ${currentRebus.grade}` : ''}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => nextRebus(safeRIdx - 1)}
                    className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    ← Trước
                  </button>
                  <button
                    onClick={() => nextRebus()}
                    className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    Đổi hình →
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-8 text-center space-y-3">
                <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  <ChemText text={currentRebus.visual} />
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
                  Gợi ý: <ChemText text={currentRebus.clue} />
                </p>
              </div>

              <form onSubmit={checkRebus} className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  value={rInput}
                  onChange={(e) => {
                    setRInput(e.target.value);
                    if (rStatus === 'wrong') setRStatus('playing');
                  }}
                  placeholder="Nhập từ khóa hóa học (có dấu hoặc không dấu đều được)..."
                  className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 hover:bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Kiểm tra
                </button>
              </form>

              {rStatus === 'won' && (
                <div className="flex items-center justify-between rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/30 p-4 text-sm text-emerald-800 dark:text-emerald-200">
                  <span className="font-semibold">
                    Xuất sắc! Đáp án là: {currentRebus.displayAnswer} (+25 XP)
                  </span>
                  <button
                    onClick={() => nextRebus()}
                    className="rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white"
                  >
                    Câu tiếp →
                  </button>
                </div>
              )}
              {rStatus === 'wrong' && (
                <div className="text-sm font-medium text-rose-600 dark:text-rose-400">
                  Chưa đúng từ khóa. Hãy đọc kỹ gợi ý và thử lại!
                </div>
              )}
            </div>
          )}

          {/* GAME 5: 60s SPRINT */}
          {activeGame === 'sprint' && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
              {!sprintRunning && !sprintDone ? (
                <div className="text-center py-8 space-y-4">
                  <Zap className="w-12 h-12 mx-auto text-blue-600 dark:text-blue-400" />
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Thử thách Phản ứng nhanh 60 giây
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                    Trả lời liên tiếp từ ngân hàng {sprintList.length} câu hỏi tốc độ cao trong 60 giây. Mỗi câu đúng cộng 12 XP!
                  </p>
                  <button
                    onClick={startSprint}
                    className="rounded-xl bg-blue-600 hover:bg-blue-700 px-6 py-3 text-sm font-semibold text-white"
                  >
                    Bắt đầu đếm ngược 60s
                  </button>
                </div>
              ) : sprintDone ? (
                <div className="text-center py-8 space-y-4">
                  <Trophy className="w-12 h-12 mx-auto text-amber-500" />
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Hết giờ! Bạn đạt {sprintScore} câu đúng
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Tổng thưởng: <strong className="text-amber-600 dark:text-amber-400">+{sprintScore * 12} XP</strong>
                  </p>
                  <button
                    onClick={startSprint}
                    className="rounded-xl bg-blue-600 hover:bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    Thử lại lượt mới
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 px-3 py-1.5 text-sm font-bold text-rose-700 dark:text-rose-300 tabular-nums">
                      <Clock className="w-4 h-4" /> {sprintTime}s
                    </div>
                    <div className="text-sm font-bold text-blue-600 dark:text-blue-400 tabular-nums">
                      Đúng: {sprintScore} câu
                    </div>
                  </div>
                  {sprintList.length > 0 && (
                    <>
                      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-6 text-center text-lg font-bold text-slate-900 dark:text-white">
                        <ChemText text={sprintList[sprintIdx % sprintList.length].q} />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {sprintList[sprintIdx % sprintList.length].opts.map((opt, idx) => (
                          <button
                            key={idx}
                            onClick={() => answerSprint(idx)}
                            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-blue-500 hover:bg-blue-50/50 dark:hover:bg-blue-950/30 transition-colors"
                          >
                            <ChemText text={opt} />
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          )}

          {/* GAME 6: CROSSWORD */}
          {activeGame === 'crossword' && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    Ô chữ Hóa học ({crosswordList.length} hàng ngang)
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Điền từ khóa tiếng Anh / thuật ngữ chuẩn IUPAC
                  </h3>
                </div>
                <button
                  onClick={() => {
                    setCwInputs({});
                    setCwChecked(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Làm lại
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
                {crosswordList.map((row) => {
                  const val = cwInputs[row.id] || '';
                  const ok = normalizeAnswer(val) === row.answer;
                  return (
                    <div
                      key={row.id}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-4 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2 text-sm">
                        <div className="font-medium text-slate-900 dark:text-white">
                          <span className="font-bold text-blue-600 dark:text-blue-400 mr-1.5">
                            Hàng {row.number}:
                          </span>
                          <ChemText text={row.clue} />
                        </div>
                        <span className="shrink-0 font-mono text-xs text-slate-500 dark:text-slate-400">
                          {row.hint}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={val}
                          onChange={(e) => {
                            setCwInputs((prev) => ({ ...prev, [row.id]: e.target.value }));
                            if (cwChecked) setCwChecked(false);
                          }}
                          placeholder={`Nhập ${row.answer.length} chữ cái...`}
                          className={`flex-1 rounded-lg border px-3 py-2 font-mono text-sm uppercase tracking-wider focus:outline-none ${
                            cwChecked
                              ? ok
                                ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200'
                                : 'border-rose-400 bg-rose-50 dark:bg-rose-950/30 text-rose-800 dark:text-rose-200'
                              : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:border-blue-500'
                          }`}
                        />
                        {cwChecked && ok && <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  {cwChecked && (
                    <>
                      Đúng{' '}
                      <strong className="text-blue-600 dark:text-blue-400">
                        {crosswordList.filter((r) => normalizeAnswer(cwInputs[r.id] || '') === r.answer).length}/
                        {crosswordList.length}
                      </strong>{' '}
                      hàng ngang.
                    </>
                  )}
                </div>
                <button
                  onClick={checkCrossword}
                  className="rounded-xl bg-blue-600 hover:bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Kiểm tra toàn bộ ô chữ
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
