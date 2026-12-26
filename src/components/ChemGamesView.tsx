import React, { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Gamepad2,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Trophy,
  Zap,
} from 'lucide-react';
import { ChemText } from './ChemText';

interface ChemGamesViewProps {
  onAwardXp: (xp: number, badge?: string) => void;
}

type GameMode = 'millionaire' | 'balance' | 'mystery' | 'rebus' | 'sprint' | 'crossword';

const MILLIONAIRE_QUESTIONS = [
  {
    q: 'Khí nào chiếm khoảng 78% thể tích không khí khô?',
    options: ['Oxygen (O2)', 'Nitrogen (N2)', 'Carbon dioxide (CO2)', 'Argon (Ar)'],
    ans: 1,
    hint: 'Khí này có liên kết ba rất bền vững ở nhiệt độ thường.',
  },
  {
    q: 'Kim loại duy nhất tồn tại ở thể lỏng ở nhiệt độ phòng (25°C) là:',
    options: ['Gallium (Ga)', 'Cesium (Cs)', 'Mercury (Hg)', 'Sodium (Na)'],
    ans: 2,
    hint: 'Kim loại này từng được dùng phổ biến trong nhiệt kế y tế.',
  },
  {
    q: 'Ester isoamyl acetate có mùi thơm đặc trưng của loại quả nào?',
    options: ['Táo xanh', 'Dứa chín', 'Chuối chín', 'Hoa nhài'],
    ans: 2,
    hint: 'Đây là mùi quen thuộc trong kẹo hương chuối.',
  },
  {
    q: 'Để nhận biết ion Cl- trong dung dịch muối ăn, ta dùng dung dịch thuốc thử nào?',
    options: ['BaCl2', 'AgNO3', 'NaOH', 'Quỳ tím'],
    ans: 1,
    hint: 'Tạo kết tủa trắng AgCl không tan trong acid mạnh.',
  },
  {
    q: 'Chất nào sau đây làm mất màu nước bromine nhưng KHÔNG làm mất màu ở fructose?',
    options: ['Saccharose', 'Tinh bột', 'Glucose', 'Cellulose'],
    ans: 2,
    hint: 'Monosaccharide mạch hở có nhóm chức aldehyde -CHO.',
  },
  {
    q: 'Trong pin Galvani Zn – Cu ở điều kiện chuẩn, sức điện động E°_pin đo được là:',
    options: ['0,34 V', '0,76 V', '1,10 V', '1,50 V'],
    ans: 2,
    hint: 'E°_pin = +0,34 - (-0,76).',
  },
];

const BALANCE_CHALLENGES = [
  {
    prompt: 'Cân bằng phản ứng tổng hợp Ammonia (Haber-Bosch):',
    template: ['N2', 'H2', 'NH3'],
    sides: { left: 2, right: 1 },
    expected: [1, 3, 2],
    equation: '1 N2 + 3 H2 ⇌ 2 NH3',
  },
  {
    prompt: 'Cân bằng phản ứng sắt cháy trong khí Chlorine:',
    template: ['Fe', 'Cl2', 'FeCl3'],
    sides: { left: 2, right: 1 },
    expected: [2, 3, 2],
    equation: '2 Fe + 3 Cl2 → 2 FeCl3',
  },
  {
    prompt: 'Cân bằng phản ứng nhôm tác dụng dung dịch HCl:',
    template: ['Al', 'HCl', 'AlCl3', 'H2'],
    sides: { left: 2, right: 2 },
    expected: [2, 6, 2, 3],
    equation: '2 Al + 6 HCl → 2 AlCl3 + 3 H2↑',
  },
  {
    prompt: 'Cân bằng phản ứng đốt cháy khí Methane:',
    template: ['CH4', 'O2', 'CO2', 'H2O'],
    sides: { left: 2, right: 2 },
    expected: [1, 2, 1, 2],
    equation: '1 CH4 + 2 O2 → 1 CO2 + 2 H2O',
  },
];

const MYSTERY_ELEMENTS = [
  {
    symbol: 'Fe',
    name: 'Iron (Sắt)',
    clues: [
      'Gợi ý 1: Là kim loại chuyển tiếp thuộc chu kì 4, nhóm VIIIB (Z = 26).',
      'Gợi ý 2: Có hai số oxi hóa phổ biến trong hợp chất là +2 và +3; bị thụ động trong H2SO4 đặc nguội.',
      'Gợi ý 3: Là thành phần chính của gang, thép và nhân heme trong hồng cầu máu.',
    ],
  },
  {
    symbol: 'Cl',
    name: 'Chlorine (Clo)',
    clues: [
      'Gợi ý 1: Là phi kim thuộc nhóm VIIA (Halogen), chu kì 3 (Z = 17).',
      'Gợi ý 2: Ở điều kiện thường là chất khí màu vàng lục, mùi xốc, rất độc.',
      'Gợi ý 3: Phản ứng với NaOH tạo nước Javel và dùng khử trùng nước sinh hoạt.',
    ],
  },
  {
    symbol: 'Cu',
    name: 'Copper (Đồng)',
    clues: [
      'Gợi ý 1: Kim loại chuyển tiếp có màu đỏ đặc trưng, dẫn điện đứng thứ hai chỉ sau bạc.',
      'Gợi ý 2: Không tan trong dung dịch HCl loãng nhưng tan trong HNO3 và H2SO4 đặc nóng.',
      'Gợi ý 3: Ion của nó trong dung dịch nước tạo phức aqua màu xanh lam đặc trưng.',
    ],
  },
];

const REBUS_PUZZLES = [
  {
    visual: '🍌 + R-COO-R\'',
    clue: 'Hợp chất hữu cơ tạo mùi thơm hoa quả, được điều chế từ carboxylic acid và alcohol.',
    answer: 'ESTER',
    displayAnswer: 'Ester',
  },
  {
    visual: '⚡ + CuSO4(dd) → Cu + O2↑',
    clue: 'Quá trình dùng dòng điện một chiều để gây ra phản ứng oxi hóa – khử trên bề mặt các điện cực.',
    answer: 'DIEN PHAN',
    displayAnswer: 'Điện phân',
  },
  {
    visual: 'H-O-H ··· O-H2',
    clue: 'Loại liên kết yếu giúp nước có nhiệt độ sôi 100°C và nước đá nổi trên mặt nước.',
    answer: 'HYDROGEN',
    displayAnswer: 'Liên kết Hydrogen',
  },
];

const SPRINT_ITEMS = [
  { q: 'Công thức của Sodium hydroxide?', opts: ['NaOH', 'Na2CO3', 'NaCl'], ans: 0 },
  { q: 'pH của dung dịch trung tính ở 25°C?', opts: ['1', '7', '14'], ans: 1 },
  { q: 'Hồ tinh bột gặp I2 chuyển màu gì?', opts: ['Đỏ gạch', 'Xanh tím', 'Vàng chanh'], ans: 1 },
  { q: 'Số hiệu nguyên tử của Carbon (C)?', opts: ['6', '12', '8'], ans: 0 },
  { q: 'Aniline tác dụng nước Br2 tạo kết tủa màu?', opts: ['Trắng', 'Đen', 'Xanh lam'], ans: 0 },
  { q: 'Monomer trùng hợp tạo PVC là?', opts: ['Ethylene', 'Vinyl chloride', 'Styrene'], ans: 1 },
  { q: 'Kim loại cứng nhất trong bảng tuần hoàn?', opts: ['Fe', 'Cr', 'W'], ans: 1 },
  { q: 'Khí gây mưa acid chủ yếu là?', opts: ['SO2 và NOx', 'H2 và He', 'N2 và O2'], ans: 0 },
];

const CROSSWORD_CLUES = [
  { id: 1, clue: 'Phản ứng tạo kết tủa bạc sáng bóng đặc trưng của aldehyde và glucose (8 chữ cái, không dấu):', answer: 'TRANGBAC', hint: 'T _ _ _ _ B _ C' },
  { id: 2, clue: 'Tên tiếng Anh chuẩn IUPAC của nguyên tố có Z = 11, ngọn lửa màu vàng (6 chữ cái):', answer: 'SODIUM', hint: 'S _ _ _ _ M' },
  { id: 3, clue: 'Vật liệu đại phân tử gồm nhiều mắt xích lặp lại như PE, PVC, Nylon-6,6 (7 chữ cái):', answer: 'POLYMER', hint: 'P _ _ _ _ _ R' },
  { id: 4, clue: 'Tên nhóm các nguyên tố phi kim nhóm VIIA: F, Cl, Br, I (7 chữ cái):', answer: 'HALOGEN', hint: 'H _ _ _ _ _ N' },
];

export function ChemGamesView({ onAwardXp }: ChemGamesViewProps) {
  const [game, setGame] = useState<GameMode>('millionaire');

  // 1. Millionaire state
  const [mIdx, setMIdx] = useState(0);
  const [mStatus, setMStatus] = useState<'playing' | 'won' | 'lost'>('playing');
  const [used5050, setUsed5050] = useState(false);
  const [hiddenOpts, setHiddenOpts] = useState<number[]>([]);
  const [showHint, setShowHint] = useState(false);

  // 2. Balance Equation state
  const [bIdx, setBIdx] = useState(0);
  const [coeffs, setCoeffs] = useState<number[]>([1, 1, 1, 1]);
  const [bResult, setBResult] = useState<'idle' | 'ok' | 'wrong'>('idle');

  // 3. Mystery Element state
  const [myIdx, setMyIdx] = useState(0);
  const [clueLevel, setClueLevel] = useState(1);
  const [myGuess, setMyGuess] = useState('');
  const [myFeedback, setMyFeedback] = useState<string | null>(null);

  // 4. Rebus state
  const [rIdx, setRIdx] = useState(0);
  const [rInput, setRInput] = useState('');
  const [rStatus, setRStatus] = useState<'idle' | 'ok' | 'wrong'>('idle');

  // 5. Sprint 60s state
  const [sprintActive, setSprintActive] = useState(false);
  const [sprintTime, setSprintTime] = useState(45);
  const [sprintIdx, setSprintIdx] = useState(0);
  const [sprintScore, setSprintScore] = useState(0);

  // 6. Crossword state
  const [cwAnswers, setCwAnswers] = useState<Record<number, string>>({});
  const [cwChecked, setCwChecked] = useState(false);

  useEffect(() => {
    if (!sprintActive) return;
    if (sprintTime <= 0) {
      setSprintActive(false);
      if (sprintScore > 0) onAwardXp(sprintScore * 10, sprintScore >= 5 ? 'Phản xạ Hóa học' : undefined);
      return;
    }
    const t = window.setInterval(() => setSprintTime((v) => v - 1), 1000);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sprintActive, sprintTime]);

  const currentM = MILLIONAIRE_QUESTIONS[mIdx];
  const currentB = BALANCE_CHALLENGES[bIdx];
  const currentMy = MYSTERY_ELEMENTS[myIdx];
  const currentRebus = REBUS_PUZZLES[rIdx];

  const handleMillionaireAnswer = (optIdx: number) => {
    if (mStatus !== 'playing') return;
    if (optIdx === currentM.ans) {
      if (mIdx + 1 >= MILLIONAIRE_QUESTIONS.length) {
        setMStatus('won');
        onAwardXp(100, 'Triệu phú Hóa học');
      } else {
        setMIdx((v) => v + 1);
        setHiddenOpts([]);
        setShowHint(false);
        onAwardXp(15);
      }
    } else {
      setMStatus('lost');
    }
  };

  const trigger5050 = () => {
    if (used5050) return;
    setUsed5050(true);
    const wrongIndices = [0, 1, 2, 3].filter((i) => i !== currentM.ans);
    setHiddenOpts(wrongIndices.slice(0, 2));
  };

  const checkBalance = () => {
    const ok = currentB.expected.every((val, i) => Number(coeffs[i]) === val);
    if (ok) {
      setBResult('ok');
      onAwardXp(25, 'Bậc thầy cân bằng PTHH');
    } else {
      setBResult('wrong');
    }
  };

  const checkMystery = () => {
    const clean = myGuess.trim().toLowerCase();
    if (clean === currentMy.symbol.toLowerCase() || currentMy.name.toLowerCase().includes(clean) && clean.length >= 2) {
      setMyFeedback(`Chính xác! Nguyên tố bí ẩn là ${currentMy.name} (${currentMy.symbol}). +30 XP!`);
      onAwardXp(30, 'Thám tử nguyên tố');
    } else {
      setMyFeedback('Chưa chính xác. Bạn có thể mở thêm gợi ý hoặc thử ký hiệu khác!');
    }
  };

  const normalizeNoDiacritics = (s: string) =>
    s
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/gi, 'd')
      .toUpperCase()
      .replace(/\s+/g, ' ')
      .trim();

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-sky-200/80 dark:border-slate-800">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Góc học tập & Trò chơi Hóa học
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Vừa chơi vừa ghi nhớ bản chất hóa học, tích lũy điểm thưởng XP và mở khóa huy hiệu trên bảng xếp hạng.
        </p>
      </div>

      {/* 6 Game Selectors */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {(
          [
            { id: 'millionaire', label: 'Triệu phú Hóa học', icon: Trophy },
            { id: 'balance', label: 'Ghép phương trình', icon: Zap },
            { id: 'mystery', label: 'Nguyên tố bí ẩn', icon: HelpCircle },
            { id: 'rebus', label: 'Đuổi hình bắt chữ', icon: Lightbulb },
            { id: 'sprint', label: 'Phản ứng nhanh', icon: Clock },
            { id: 'crossword', label: 'Ô chữ Hóa học', icon: Gamepad2 },
          ] as Array<{ id: GameMode; label: string; icon: React.ComponentType<{ className?: string }> }>
        ).map((g) => {
          const Icon = g.icon;
          const active = game === g.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => setGame(g.id)}
              className={`p-3.5 rounded-xl border text-left transition-colors ${
                active
                  ? 'bg-sky-700 text-white border-sky-700 shadow-xs'
                  : 'bg-white/95 dark:bg-slate-900 border-sky-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500 shadow-2xs'
              }`}
            >
              <Icon className={`w-4 h-4 mb-1.5 ${active ? 'text-cyan-200' : 'text-sky-700 dark:text-cyan-400'}`} />
              <p className="text-xs font-bold">{g.label}</p>
            </button>
          );
        })}
      </div>

      {/* GAME 1: MILLIONAIRE */}
      {game === 'millionaire' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 text-white border border-slate-800 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-cyan-300 font-semibold tabular-nums">
                Câu {mIdx + 1} / {MILLIONAIRE_QUESTIONS.length} · Thưởng chinh phục +100 XP
              </p>
              <h2 className="font-display text-xl font-bold mt-1">Ai là triệu phú Hóa học</h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={used5050 || mStatus !== 'playing'}
                onClick={trigger5050}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 text-xs font-semibold"
              >
                Trợ giúp 50:50
              </button>
              <button
                type="button"
                disabled={mStatus !== 'playing'}
                onClick={() => setShowHint(true)}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 text-xs font-semibold"
              >
                Gợi ý bản chất
              </button>
            </div>
          </div>

          {mStatus === 'playing' && (
            <>
              <div className="p-5 rounded-xl bg-slate-950/70 border border-slate-800">
                <p className="text-base sm:text-lg font-semibold leading-relaxed">
                  <ChemText text={currentM.q} />
                </p>
                {showHint && (
                  <p className="mt-3 text-xs text-cyan-300">
                    Gợi ý: <ChemText text={currentM.hint} />
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentM.options.map((opt, idx) => {
                  if (hiddenOpts.includes(idx)) {
                    return (
                      <div key={idx} className="p-4 rounded-xl border border-slate-800 bg-slate-950/30 text-slate-600 text-sm">
                        (Đã loại bởi 50:50)
                      </div>
                    );
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleMillionaireAnswer(idx)}
                      className="p-4 rounded-xl border border-slate-700 bg-slate-800/70 hover:bg-sky-700 hover:border-cyan-400 text-left text-sm font-medium transition-colors"
                    >
                      <span className="font-mono font-bold text-cyan-300 mr-2">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <ChemText text={opt} />
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {mStatus === 'won' && (
            <div className="py-8 text-center space-y-4">
              <Award className="w-12 h-12 text-amber-400 mx-auto" />
              <h3 className="font-display text-2xl font-bold text-cyan-300">
                Xuất sắc! Bạn đã chinh phục danh hiệu Triệu phú Hóa học!
              </h3>
              <button
                type="button"
                onClick={() => {
                  setMIdx(0);
                  setMStatus('playing');
                  setUsed5050(false);
                  setHiddenOpts([]);
                  setShowHint(false);
                }}
                className="px-5 py-2.5 rounded-lg bg-cyan-500 text-slate-950 text-sm font-bold"
              >
                Chơi lượt mới
              </button>
            </div>
          )}

          {mStatus === 'lost' && (
            <div className="py-8 text-center space-y-4">
              <h3 className="font-display text-xl font-bold text-rose-300">
                Rất tiếc! Đáp án đúng là: <ChemText text={currentM.options[currentM.ans]} />
              </h3>
              <p className="text-sm text-slate-300">
                <ChemText text={currentM.hint} />
              </p>
              <button
                type="button"
                onClick={() => {
                  setMIdx(0);
                  setMStatus('playing');
                  setUsed5050(false);
                  setHiddenOpts([]);
                  setShowHint(false);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 text-white text-sm font-bold"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Thử lại từ câu 1</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* GAME 2: BALANCE EQUATIONS */}
      {game === 'balance' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-sky-700 dark:text-cyan-400 font-semibold">
                Phương trình {bIdx + 1} / {BALANCE_CHALLENGES.length}
              </p>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                <ChemText text={currentB.prompt} />
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                const next = (bIdx + 1) % BALANCE_CHALLENGES.length;
                setBIdx(next);
                setCoeffs([1, 1, 1, 1]);
                setBResult('idle');
              }}
              className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold"
            >
              Đổi phương trình khác
            </button>
          </div>

          <div className="p-6 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-center gap-3 text-lg font-mono">
            {currentB.template.map((chem, idx) => (
              <React.Fragment key={chem}>
                {idx === currentB.sides.left && (
                  <span className="font-bold text-sky-700 dark:text-cyan-400 px-2">→</span>
                )}
                {idx > 0 && idx !== currentB.sides.left && (
                  <span className="text-slate-400 font-bold">+</span>
                )}
                <div className="inline-flex items-center gap-1.5">
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={coeffs[idx] ?? 1}
                    onChange={(e) => {
                      const next = [...coeffs];
                      next[idx] = Math.max(1, Number(e.target.value) || 1);
                      setCoeffs(next);
                      setBResult('idle');
                    }}
                    className="w-14 px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-center font-bold text-slate-900 dark:text-white tabular-nums"
                  />
                  <span className="font-bold text-slate-900 dark:text-white">
                    <ChemText text={chem} />
                  </span>
                </div>
              </React.Fragment>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={checkBalance}
              className="px-5 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold"
            >
              Kiểm tra cân bằng
            </button>
            {bResult === 'ok' && (
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                Chính xác! <ChemText text={currentB.equation} /> (+25 XP)
              </span>
            )}
            {bResult === 'wrong' && (
              <span className="text-sm font-medium text-rose-700 dark:text-rose-400">
                Số nguyên tử hai vế chưa bằng nhau (hãy chọn hệ số nguyên tối giản).
              </span>
            )}
          </div>
        </div>
      )}

      {/* GAME 3: MYSTERY ELEMENT */}
      {game === 'mystery' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Tìm nguyên tố bí ẩn #{myIdx + 1}
            </h2>
            <button
              type="button"
              onClick={() => {
                setMyIdx((v) => (v + 1) % MYSTERY_ELEMENTS.length);
                setClueLevel(1);
                setMyGuess('');
                setMyFeedback(null);
              }}
              className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold"
            >
              Nguyên tố tiếp theo
            </button>
          </div>

          <div className="space-y-2.5">
            {currentMy.clues.slice(0, clueLevel).map((clue, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-sky-50/70 dark:bg-slate-800/70 border border-sky-200 dark:border-slate-700 text-sm text-slate-800 dark:text-slate-200"
              >
                <ChemText text={clue} />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              type="text"
              value={myGuess}
              onChange={(e) => setMyGuess(e.target.value)}
              placeholder="Nhập ký hiệu hóa học (ví dụ: Fe, Cl, Cu)..."
              className="flex-1 min-w-[220px] px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
            />
            <button
              type="button"
              onClick={checkMystery}
              className="px-5 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold"
            >
              Đoán nguyên tố
            </button>
            {clueLevel < currentMy.clues.length && (
              <button
                type="button"
                onClick={() => setClueLevel((c) => c + 1)}
                className="px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold"
              >
                Mở thêm gợi ý ({clueLevel}/{currentMy.clues.length})
              </button>
            )}
          </div>

          {myFeedback && (
            <p className="text-sm font-semibold text-sky-800 dark:text-cyan-300">{myFeedback}</p>
          )}
        </div>
      )}

      {/* GAME 4: REBUS */}
      {game === 'rebus' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Đuổi hình bắt chữ Hóa học ({rIdx + 1}/{REBUS_PUZZLES.length})
            </h2>
            <button
              type="button"
              onClick={() => {
                setRIdx((v) => (v + 1) % REBUS_PUZZLES.length);
                setRInput('');
                setRStatus('idle');
              }}
              className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold"
            >
              Câu tiếp theo
            </button>
          </div>

          <div className="p-8 rounded-2xl bg-slate-900 text-center space-y-3">
            <p className="text-3xl sm:text-4xl font-mono font-bold text-cyan-300">
              <ChemText text={currentRebus.visual} />
            </p>
            <p className="text-sm text-slate-300 max-w-lg mx-auto">
              <ChemText text={currentRebus.clue} />
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <input
              type="text"
              value={rInput}
              onChange={(e) => setRInput(e.target.value)}
              placeholder="Nhập từ khóa Hóa học..."
              className="flex-1 min-w-[220px] px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
            />
            <button
              type="button"
              onClick={() => {
                if (normalizeNoDiacritics(rInput).includes(currentRebus.answer)) {
                  setRStatus('ok');
                  onAwardXp(20);
                } else {
                  setRStatus('wrong');
                }
              }}
              className="px-5 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold"
            >
              Giải mã
            </button>
          </div>

          {rStatus === 'ok' && (
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              Chính xác! Đáp án: {currentRebus.displayAnswer} (+20 XP)
            </p>
          )}
          {rStatus === 'wrong' && (
            <p className="text-sm text-rose-700 dark:text-rose-400">
              Chưa khớp, hãy thử lại (nhập tiếng Việt không dấu hoặc tên IUPAC).
            </p>
          )}
        </div>
      )}

      {/* GAME 5: RAPID SPRINT */}
      {game === 'sprint' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Thử thách phản ứng nhanh (45 giây)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Trả lời thật nhanh các câu hỏi công thức và hiện tượng chuẩn GDPT 2018.
              </p>
            </div>
            <div className="font-mono text-lg font-extrabold text-sky-700 dark:text-cyan-400 tabular-nums">
              {sprintTime}s · {sprintScore} điểm
            </div>
          </div>

          {!sprintActive ? (
            <div className="py-8 text-center space-y-4">
              {sprintTime === 0 && (
                <p className="text-base font-bold text-emerald-700 dark:text-emerald-400">
                  Hết giờ! Bạn ghi được {sprintScore} câu đúng (+{sprintScore * 10} XP).
                </p>
              )}
              <button
                type="button"
                onClick={() => {
                  setSprintActive(true);
                  setSprintTime(45);
                  setSprintIdx(0);
                  setSprintScore(0);
                }}
                className="px-6 py-3 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-bold"
              >
                Bắt đầu thử thách 45 giây
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-lg font-bold text-slate-900 dark:text-white">
                <ChemText text={SPRINT_ITEMS[sprintIdx % SPRINT_ITEMS.length].q} />
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {SPRINT_ITEMS[sprintIdx % SPRINT_ITEMS.length].opts.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      if (idx === SPRINT_ITEMS[sprintIdx % SPRINT_ITEMS.length].ans) {
                        setSprintScore((s) => s + 1);
                      }
                      setSprintIdx((i) => i + 1);
                    }}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-sky-500 hover:bg-sky-50 dark:hover:bg-sky-950/50 text-sm font-bold"
                  >
                    <ChemText text={opt} />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* GAME 6: CROSSWORD */}
      {game === 'crossword' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-5">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Giải mã ô chữ Hóa học
          </h2>
          <div className="space-y-4">
            {CROSSWORD_CLUES.map((row) => {
              const userVal = normalizeNoDiacritics(cwAnswers[row.id] ?? '').replace(/\s+/g, '');
              const isOk = cwChecked && userVal === row.answer;
              return (
                <div
                  key={row.id}
                  className="p-4 rounded-xl bg-sky-50/60 dark:bg-slate-800/60 border border-sky-200/75 dark:border-slate-700 space-y-2"
                >
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    Hàng ngang {row.id}: <ChemText text={row.clue} />
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      type="text"
                      value={cwAnswers[row.id] ?? ''}
                      onChange={(e) => {
                        setCwAnswers((prev) => ({ ...prev, [row.id]: e.target.value }));
                        setCwChecked(false);
                      }}
                      placeholder={`Gợi ý: ${row.hint}`}
                      className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono text-sm uppercase tracking-wider"
                    />
                    {cwChecked && (
                      <span
                        className={`text-xs font-bold ${
                          isOk ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {isOk ? 'Chính xác!' : `Đáp án: ${row.answer}`}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => {
              setCwChecked(true);
              const hits = CROSSWORD_CLUES.filter(
                (r) =>
                  normalizeNoDiacritics(cwAnswers[r.id] ?? '').replace(/\s+/g, '') === r.answer
              ).length;
              if (hits > 0) onAwardXp(hits * 15);
            }}
            className="px-5 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold"
          >
            Kiểm tra toàn bộ ô chữ
          </button>
        </div>
      )}
    </div>
  );
}
