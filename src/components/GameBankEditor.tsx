import React, { useMemo, useState } from 'react';
import {
  Check,
  Edit3,
  Plus,
  RotateCcw,
  Save,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  BalanceChallenge,
  ChemGameBankData,
  CrosswordClue,
  DEFAULT_GAME_BANK,
  GameId,
  MillionaireQuestion,
  MysteryElement,
  OxidationQuestion,
  RebusPuzzle,
  SprintItem,
} from '../data/chemGamesBank';
import { ChemText } from './ChemText';

interface GameBankEditorProps {
  bank: ChemGameBankData;
  activeGame: GameId;
  onSelectGame: (game: GameId) => void;
  onUpdateBank: (next: ChemGameBankData) => void;
  onResetAll: () => void;
}

const GAME_LABELS: { id: GameId; name: string }[] = [
  { id: 'millionaire', name: 'Triệu phú Hóa học' },
  { id: 'balance', name: 'Ghép phương trình' },
  { id: 'oxidation', name: 'Xác định số oxi hóa' },
  { id: 'mystery', name: 'Nguyên tố bí ẩn' },
  { id: 'rebus', name: 'Đuổi hình bắt chữ' },
  { id: 'sprint', name: 'Phản ứng nhanh' },
  { id: 'crossword', name: 'Ô chữ Hóa học' },
];

const GRADE_OPTIONS: (10 | 11 | 12)[] = [10, 11, 12];

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function normalizeAnswerKey(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'D')
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase();
}

export const GameBankEditor: React.FC<GameBankEditorProps> = ({
  bank,
  activeGame,
  onSelectGame,
  onUpdateBank,
  onResetAll,
}) => {
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState<'all' | 10 | 11 | 12>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmResetMode, setConfirmResetMode] = useState<'none' | 'game' | 'all'>('none');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  // Form states per game mode
  const [milForm, setMilForm] = useState<Omit<MillionaireQuestion, 'id'>>({
    grade: 10,
    q: '',
    options: ['', '', '', ''],
    ans: 0,
    hint: '',
  });

  const [balForm, setBalForm] = useState<{
    grade: 10 | 11 | 12;
    prompt: string;
    leftStr: string;
    rightStr: string;
    expectedStr: string;
    equation: string;
  }>({
    grade: 10,
    prompt: '',
    leftStr: 'Fe, O2',
    rightStr: 'Fe3O4',
    expectedStr: '3, 2, 1',
    equation: '3Fe + 2O2 → Fe3O4',
  });

  const [mysForm, setMysForm] = useState<Omit<MysteryElement, 'id'>>({
    grade: 10,
    symbol: '',
    name: '',
    clues: ['', '', ''],
  });

  const [rebForm, setRebForm] = useState<Omit<RebusPuzzle, 'id'>>({
    grade: 12,
    visual: '',
    clue: '',
    answer: '',
    displayAnswer: '',
  });

  const [sprForm, setSprForm] = useState<Omit<SprintItem, 'id'>>({
    grade: 10,
    q: '',
    opts: ['', '', ''],
    ans: 0,
  });

  const [cwForm, setCwForm] = useState<Omit<CrosswordClue, 'id' | 'number'>>({
    grade: 10,
    clue: '',
    answer: '',
    hint: '',
  });

  const [oxForm, setOxForm] = useState<Omit<OxidationQuestion, 'id'>>({
    grade: 10,
    formula: '',
    targetElement: '',
    options: ['+1', '+3', '+5', '+7'],
    ans: 0,
    explanation: '',
  });

  const notify = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const closeEditor = () => {
    setEditingId(null);
    setIsAdding(false);
    setFormError(null);
  };

  const handleSwitchGame = (game: GameId) => {
    onSelectGame(game);
    closeEditor();
    setConfirmDeleteId(null);
    setConfirmResetMode('none');
    setSearch('');
  };

  const startAdd = () => {
    setFormError(null);
    setEditingId(null);
    setIsAdding(true);
    if (activeGame === 'millionaire') {
      setMilForm({ grade: 10, q: '', options: ['', '', '', ''], ans: 0, hint: '' });
    } else if (activeGame === 'balance') {
      setBalForm({
        grade: 10,
        prompt: '',
        leftStr: 'Zn, HCl',
        rightStr: 'ZnCl2, H2',
        expectedStr: '1, 2, 1, 1',
        equation: 'Zn + 2HCl → ZnCl2 + H2↑',
      });
    } else if (activeGame === 'mystery') {
      setMysForm({ grade: 10, symbol: '', name: '', clues: ['', '', ''] });
    } else if (activeGame === 'rebus') {
      setRebForm({ grade: 12, visual: '', clue: '', answer: '', displayAnswer: '' });
    } else if (activeGame === 'sprint') {
      setSprForm({ grade: 10, q: '', opts: ['', '', ''], ans: 0 });
    } else if (activeGame === 'crossword') {
      setCwForm({ grade: 10, clue: '', answer: '', hint: '' });
    } else if (activeGame === 'oxidation') {
      setOxForm({
        grade: 10,
        formula: 'KMnO4',
        targetElement: 'Mn',
        options: ['+2', '+4', '+6', '+7'],
        ans: 3,
        explanation: '',
      });
    }
  };

  const startEditOxidation = (item: OxidationQuestion) => {
    setFormError(null);
    setIsAdding(false);
    setEditingId(item.id);
    setOxForm({
      grade: item.grade ?? 10,
      formula: item.formula,
      targetElement: item.targetElement,
      options: [...item.options] as [string, string, string, string],
      ans: item.ans,
      explanation: item.explanation,
    });
  };

  const startEditMillionaire = (item: MillionaireQuestion) => {
    setFormError(null);
    setIsAdding(false);
    setEditingId(item.id);
    setMilForm({
      grade: item.grade ?? 10,
      q: item.q,
      options: [...item.options] as [string, string, string, string],
      ans: item.ans,
      hint: item.hint,
    });
  };

  const startEditBalance = (item: BalanceChallenge) => {
    setFormError(null);
    setIsAdding(false);
    setEditingId(item.id);
    const leftItems = item.template.slice(0, item.sides.left);
    const rightItems = item.template.slice(item.sides.left);
    setBalForm({
      grade: item.grade ?? 10,
      prompt: item.prompt,
      leftStr: leftItems.join(', '),
      rightStr: rightItems.join(', '),
      expectedStr: item.expected.join(', '),
      equation: item.equation,
    });
  };

  const startEditMystery = (item: MysteryElement) => {
    setFormError(null);
    setIsAdding(false);
    setEditingId(item.id);
    setMysForm({
      grade: item.grade ?? 10,
      symbol: item.symbol,
      name: item.name,
      clues: [...item.clues] as [string, string, string],
    });
  };

  const startEditRebus = (item: RebusPuzzle) => {
    setFormError(null);
    setIsAdding(false);
    setEditingId(item.id);
    setRebForm({
      grade: item.grade ?? 12,
      visual: item.visual,
      clue: item.clue,
      answer: item.answer,
      displayAnswer: item.displayAnswer,
    });
  };

  const startEditSprint = (item: SprintItem) => {
    setFormError(null);
    setIsAdding(false);
    setEditingId(item.id);
    setSprForm({
      grade: item.grade ?? 10,
      q: item.q,
      opts: [...item.opts] as [string, string, string],
      ans: item.ans,
    });
  };

  const startEditCrossword = (item: CrosswordClue) => {
    setFormError(null);
    setIsAdding(false);
    setEditingId(item.id);
    setCwForm({
      grade: item.grade ?? 10,
      clue: item.clue,
      answer: item.answer,
      hint: item.hint,
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (activeGame === 'millionaire') {
      if (!milForm.q.trim() || milForm.options.some((o) => !o.trim())) {
        setFormError('Vui lòng nhập đầy đủ nội dung câu hỏi và cả 4 phương án A, B, C, D.');
        return;
      }
      const record: MillionaireQuestion = {
        id: editingId ?? makeId('mil'),
        grade: milForm.grade,
        q: milForm.q.trim(),
        options: milForm.options.map((o) => o.trim()) as [string, string, string, string],
        ans: milForm.ans,
        hint: milForm.hint.trim() || 'Hãy nhớ lại kiến thức SGK Hóa học KNTT.',
      };
      const list = editingId
        ? bank.millionaire.map((it) => (it.id === editingId ? record : it))
        : [record, ...bank.millionaire];
      onUpdateBank({ ...bank, millionaire: list });
      notify(editingId ? 'Đã cập nhật câu hỏi Triệu phú Hóa học.' : 'Đã thêm câu hỏi mới vào Triệu phú Hóa học.');
      closeEditor();
      return;
    }

    if (activeGame === 'balance') {
      const left = balForm.leftStr
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const right = balForm.rightStr
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const expected = balForm.expectedStr
        .split(',')
        .map((s) => Number(s.trim()))
        .filter((n) => Number.isInteger(n) && n > 0);
      if (!balForm.prompt.trim() || left.length === 0 || right.length === 0) {
        setFormError('Vui lòng nhập yêu cầu và công thức các chất tham gia, sản phẩm (cách nhau bằng dấu phẩy).');
        return;
      }
      const template = [...left, ...right];
      if (expected.length !== template.length) {
        setFormError(`Số lượng hệ số (${expected.length}) phải khớp tổng số chất trong phương trình (${template.length}).`);
        return;
      }
      const autoEq = `${left.map((f, i) => `${expected[i] > 1 ? expected[i] : ''}${f}`).join(' + ')} → ${right
        .map((f, i) => `${expected[left.length + i] > 1 ? expected[left.length + i] : ''}${f}`)
        .join(' + ')}`;
      const record: BalanceChallenge = {
        id: editingId ?? makeId('bal'),
        grade: balForm.grade,
        prompt: balForm.prompt.trim(),
        template,
        sides: { left: left.length, right: right.length },
        expected,
        equation: balForm.equation.trim() || autoEq,
      };
      const list = editingId
        ? bank.balance.map((it) => (it.id === editingId ? record : it))
        : [record, ...bank.balance];
      onUpdateBank({ ...bank, balance: list });
      notify(editingId ? 'Đã cập nhật phương trình hóa học.' : 'Đã thêm phương trình mới vào ngân hàng.');
      closeEditor();
      return;
    }

    if (activeGame === 'mystery') {
      if (!mysForm.symbol.trim() || !mysForm.name.trim() || mysForm.clues.some((c) => !c.trim())) {
        setFormError('Vui lòng nhập ký hiệu hóa học, tên nguyên tố và đủ 3 gợi ý.');
        return;
      }
      const record: MysteryElement = {
        id: editingId ?? makeId('mys'),
        grade: mysForm.grade,
        symbol: mysForm.symbol.trim(),
        name: mysForm.name.trim(),
        clues: mysForm.clues.map((c) => c.trim()) as [string, string, string],
      };
      const list = editingId
        ? bank.mystery.map((it) => (it.id === editingId ? record : it))
        : [record, ...bank.mystery];
      onUpdateBank({ ...bank, mystery: list });
      notify(editingId ? 'Đã cập nhật nguyên tố bí ẩn.' : 'Đã thêm nguyên tố mới vào ngân hàng.');
      closeEditor();
      return;
    }

    if (activeGame === 'rebus') {
      if (!rebForm.visual.trim() || !rebForm.clue.trim() || !rebForm.displayAnswer.trim()) {
        setFormError('Vui lòng nhập biểu tượng hình ảnh, gợi ý và đáp án hiển thị.');
        return;
      }
      const normalized = normalizeAnswerKey(rebForm.answer.trim() || rebForm.displayAnswer);
      if (!normalized) {
        setFormError('Đáp án phải chứa ít nhất một chữ cái hoặc chữ số.');
        return;
      }
      const record: RebusPuzzle = {
        id: editingId ?? makeId('reb'),
        grade: rebForm.grade,
        visual: rebForm.visual.trim(),
        clue: rebForm.clue.trim(),
        displayAnswer: rebForm.displayAnswer.trim(),
        answer: normalized,
      };
      const list = editingId
        ? bank.rebus.map((it) => (it.id === editingId ? record : it))
        : [record, ...bank.rebus];
      onUpdateBank({ ...bank, rebus: list });
      notify(editingId ? 'Đã cập nhật câu Đuổi hình bắt chữ.' : 'Đã thêm câu Đuổi hình bắt chữ mới.');
      closeEditor();
      return;
    }

    if (activeGame === 'sprint') {
      if (!sprForm.q.trim() || sprForm.opts.some((o) => !o.trim())) {
        setFormError('Vui lòng nhập câu hỏi nhanh và đủ 3 phương án.');
        return;
      }
      const record: SprintItem = {
        id: editingId ?? makeId('spr'),
        grade: sprForm.grade,
        q: sprForm.q.trim(),
        opts: sprForm.opts.map((o) => o.trim()) as [string, string, string],
        ans: sprForm.ans,
      };
      const list = editingId
        ? bank.sprint.map((it) => (it.id === editingId ? record : it))
        : [record, ...bank.sprint];
      onUpdateBank({ ...bank, sprint: list });
      notify(editingId ? 'Đã cập nhật câu hỏi Phản ứng nhanh.' : 'Đã thêm câu hỏi Phản ứng nhanh mới.');
      closeEditor();
      return;
    }

    if (activeGame === 'crossword') {
      const normalized = normalizeAnswerKey(cwForm.answer);
      if (!cwForm.clue.trim() || !normalized) {
        setFormError('Vui lòng nhập gợi ý hàng ngang và từ khóa đáp án (không dấu).');
        return;
      }
      const autoHint = normalized
        .split('')
        .map((ch, idx) => (idx % 2 === 0 ? ch : '_'))
        .join(' ');
      if (editingId) {
        const list = bank.crossword.map((it) =>
          it.id === editingId
            ? {
                ...it,
                grade: cwForm.grade,
                clue: cwForm.clue.trim(),
                answer: normalized,
                hint: cwForm.hint.trim() || autoHint,
              }
            : it
        );
        onUpdateBank({ ...bank, crossword: list });
        notify('Đã cập nhật hàng ngang ô chữ.');
      } else {
        const nextNum = bank.crossword.length + 1;
        const record: CrosswordClue = {
          id: makeId('cw'),
          number: nextNum,
          grade: cwForm.grade,
          clue: cwForm.clue.trim(),
          answer: normalized,
          hint: cwForm.hint.trim() || autoHint,
        };
        onUpdateBank({ ...bank, crossword: [...bank.crossword, record] });
        notify('Đã thêm hàng ngang mới vào Ô chữ Hóa học.');
      }
      closeEditor();
      return;
    }

    if (activeGame === 'oxidation') {
      if (!oxForm.formula.trim() || !oxForm.targetElement.trim() || oxForm.options.some((o) => !o.trim())) {
        setFormError('Vui lòng nhập công thức chất, nguyên tố cần tìm và đủ 4 đáp án số oxi hóa.');
        return;
      }
      const record: OxidationQuestion = {
        id: editingId ?? makeId('ox'),
        grade: oxForm.grade,
        formula: oxForm.formula.trim(),
        targetElement: oxForm.targetElement.trim(),
        options: oxForm.options.map((o) => o.trim()) as [string, string, string, string],
        ans: oxForm.ans,
        explanation: oxForm.explanation.trim() || 'Áp dụng quy tắc tổng số oxi hóa trong phân tử bằng 0.',
      };
      const list = editingId
        ? bank.oxidation.map((it) => (it.id === editingId ? record : it))
        : [record, ...bank.oxidation];
      onUpdateBank({ ...bank, oxidation: list });
      notify(editingId ? 'Đã cập nhật câu hỏi Số oxi hóa.' : 'Đã thêm câu hỏi mới vào Xác định số oxi hóa.');
      closeEditor();
    }
  };

  const handleDelete = (id: string) => {
    const currentList = bank[activeGame];
    if (currentList.length <= 1) {
      setFormError('Mỗi trò chơi cần giữ lại ít nhất 1 câu hỏi.');
      setConfirmDeleteId(null);
      return;
    }
    if (activeGame === 'crossword') {
      const filtered = bank.crossword
        .filter((it) => it.id !== id)
        .map((it, idx) => ({ ...it, number: idx + 1 }));
      onUpdateBank({ ...bank, crossword: filtered });
    } else {
      const filtered = (bank[activeGame] as { id: string }[]).filter((it) => it.id !== id);
      onUpdateBank({ ...bank, [activeGame]: filtered });
    }
    if (editingId === id) closeEditor();
    setConfirmDeleteId(null);
    notify('Đã xóa câu hỏi khỏi ngân hàng.');
  };

  const handleResetActiveGame = () => {
    const freshList = JSON.parse(JSON.stringify(DEFAULT_GAME_BANK[activeGame]));
    onUpdateBank({ ...bank, [activeGame]: freshList });
    setConfirmResetMode('none');
    closeEditor();
    notify('Đã khôi phục ngân hàng mặc định cho trò chơi này.');
  };

  const handleResetAllGames = () => {
    onResetAll();
    setConfirmResetMode('none');
    closeEditor();
    notify('Đã khôi phục toàn bộ 100 câu hỏi mặc định của 6 trò chơi.');
  };

  const qLower = search.trim().toLowerCase();

  const filteredMillionaire = useMemo(
    () =>
      bank.millionaire.filter(
        (it) =>
          (gradeFilter === 'all' || it.grade === gradeFilter) &&
          (!qLower ||
            it.q.toLowerCase().includes(qLower) ||
            it.options.some((o) => o.toLowerCase().includes(qLower)))
      ),
    [bank.millionaire, gradeFilter, qLower]
  );

  const filteredBalance = useMemo(
    () =>
      bank.balance.filter(
        (it) =>
          (gradeFilter === 'all' || it.grade === gradeFilter) &&
          (!qLower ||
            it.prompt.toLowerCase().includes(qLower) ||
            it.equation.toLowerCase().includes(qLower))
      ),
    [bank.balance, gradeFilter, qLower]
  );

  const filteredMystery = useMemo(
    () =>
      bank.mystery.filter(
        (it) =>
          (gradeFilter === 'all' || it.grade === gradeFilter) &&
          (!qLower ||
            it.symbol.toLowerCase().includes(qLower) ||
            it.name.toLowerCase().includes(qLower) ||
            it.clues.some((c) => c.toLowerCase().includes(qLower)))
      ),
    [bank.mystery, gradeFilter, qLower]
  );

  const filteredRebus = useMemo(
    () =>
      bank.rebus.filter(
        (it) =>
          (gradeFilter === 'all' || it.grade === gradeFilter) &&
          (!qLower ||
            it.clue.toLowerCase().includes(qLower) ||
            it.displayAnswer.toLowerCase().includes(qLower))
      ),
    [bank.rebus, gradeFilter, qLower]
  );

  const filteredSprint = useMemo(
    () =>
      bank.sprint.filter(
        (it) =>
          (gradeFilter === 'all' || it.grade === gradeFilter) &&
          (!qLower ||
            it.q.toLowerCase().includes(qLower) ||
            it.opts.some((o) => o.toLowerCase().includes(qLower)))
      ),
    [bank.sprint, gradeFilter, qLower]
  );

  const filteredCrossword = useMemo(
    () =>
      bank.crossword.filter(
        (it) =>
          (gradeFilter === 'all' || it.grade === gradeFilter) &&
          (!qLower ||
            it.clue.toLowerCase().includes(qLower) ||
            it.answer.toLowerCase().includes(qLower))
      ),
    [bank.crossword, gradeFilter, qLower]
  );

  const filteredOxidation = useMemo(
    () =>
      bank.oxidation.filter(
        (it) =>
          (gradeFilter === 'all' || it.grade === gradeFilter) &&
          (!qLower ||
            it.formula.toLowerCase().includes(qLower) ||
            it.targetElement.toLowerCase().includes(qLower) ||
            it.explanation.toLowerCase().includes(qLower))
      ),
    [bank.oxidation, gradeFilter, qLower]
  );

  const activeGameName = GAME_LABELS.find((g) => g.id === activeGame)?.name ?? '';

  return (
    <div className="space-y-5">
      {/* Game selector strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-2.5">
        {GAME_LABELS.map((g) => {
          const count = bank[g.id].length;
          const active = activeGame === g.id;
          return (
            <button
              key={g.id}
              onClick={() => handleSwitchGame(g.id)}
              className={`rounded-xl px-3.5 py-3 text-left border transition-colors ${
                active
                  ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40 dark:border-blue-500'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className={`text-sm font-semibold ${active ? 'text-blue-700 dark:text-blue-300' : 'text-slate-900 dark:text-white'}`}>
                {g.name}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                {count} câu hỏi
              </div>
            </button>
          );
        })}
      </div>

      {/* Toolbar: Search, Grade Filter, Add & Reset */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-1 flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={`Tìm câu hỏi trong ${activeGameName}...`}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 pl-9 pr-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-1">
              {(['all', 10, 11, 12] as const).map((g) => (
                <button
                  key={String(g)}
                  onClick={() => setGradeFilter(g)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                    gradeFilter === g
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                  }`}
                >
                  {g === 'all' ? 'Tất cả lớp' : `Lớp ${g}`}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={startAdd}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 px-3.5 py-2 text-sm font-semibold text-white transition-colors"
            >
              <Plus className="w-4 h-4" />
              Thêm câu hỏi
            </button>

            {confirmResetMode === 'none' ? (
              <>
                <button
                  onClick={() => setConfirmResetMode('game')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Đặt lại trò này
                </button>
                <button
                  onClick={() => setConfirmResetMode('all')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 dark:border-amber-700/70 px-3 py-2 text-xs font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/30"
                >
                  Khôi phục toàn bộ
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/30 px-3 py-1.5 text-xs">
                <span className="font-medium text-amber-900 dark:text-amber-200">
                  {confirmResetMode === 'all'
                    ? 'Khôi phục toàn bộ 100 câu gốc?'
                    : `Khôi phục câu gốc của ${activeGameName}?`}
                </span>
                <button
                  onClick={confirmResetMode === 'all' ? handleResetAllGames : handleResetActiveGame}
                  className="rounded bg-amber-600 px-2 py-1 font-semibold text-white hover:bg-amber-700"
                >
                  Xác nhận
                </button>
                <button
                  onClick={() => setConfirmResetMode('none')}
                  className="rounded border border-slate-300 dark:border-slate-600 px-2 py-1 font-medium text-slate-700 dark:text-slate-200"
                >
                  Hủy
                </button>
              </div>
            )}
          </div>
        </div>

        {statusMessage && (
          <div className="flex items-center gap-2 rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/30 px-3.5 py-2 text-xs font-medium text-emerald-800 dark:text-emerald-200">
            <Check className="w-4 h-4 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}
      </div>

      {/* Add / Edit Form Panel */}
      {(isAdding || editingId) && (
        <form
          onSubmit={handleSave}
          className="rounded-2xl border border-blue-300 dark:border-blue-800 bg-white dark:bg-slate-900 p-5 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {editingId ? `Chỉnh sửa câu hỏi — ${activeGameName}` : `Thêm câu hỏi mới — ${activeGameName}`}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Hỗ trợ nhập công thức hóa học dạng chuẩn như H2SO4, Cu^2+, NO3-, ΔrH°298 (tự động hiển thị chỉ số dưới/trên).
              </p>
            </div>
            <button
              type="button"
              onClick={closeEditor}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Đóng biểu mẫu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {formError && (
            <div className="rounded-lg border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 px-3.5 py-2 text-xs font-medium text-rose-700 dark:text-rose-300">
              {formError}
            </div>
          )}

          {/* MILLIONAIRE FORM */}
          {activeGame === 'millionaire' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Khối lớp:</label>
                {GRADE_OPTIONS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setMilForm((prev) => ({ ...prev, grade: g }))}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold border ${
                      milForm.grade === g
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Lớp {g}
                  </button>
                ))}
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                  Nội dung câu hỏi
                </label>
                <textarea
                  rows={2}
                  value={milForm.q}
                  onChange={(e) => setMilForm((prev) => ({ ...prev, q: e.target.value }))}
                  placeholder="Ví dụ: Dung dịch nào sau đây làm quỳ tím hóa xanh?"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {milForm.options.map((opt, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                        Phương án {String.fromCharCode(65 + idx)}
                      </label>
                      <label className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 cursor-pointer">
                        <input
                          type="radio"
                          name="mil-ans"
                          checked={milForm.ans === idx}
                          onChange={() => setMilForm((prev) => ({ ...prev, ans: idx }))}
                        />
                        Đáp án đúng
                      </label>
                    </div>
                    <input
                      type="text"
                      value={opt}
                      onChange={(e) =>
                        setMilForm((prev) => {
                          const next = [...prev.options] as [string, string, string, string];
                          next[idx] = e.target.value;
                          return { ...prev, options: next };
                        })
                      }
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                    />
                  </div>
                ))}
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                  Gợi ý trợ giúp (tùy chọn)
                </label>
                <input
                  type="text"
                  value={milForm.hint}
                  onChange={(e) => setMilForm((prev) => ({ ...prev, hint: e.target.value }))}
                  placeholder="Gợi ý ngắn giúp học sinh suy luận..."
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>
              {milForm.q.trim() && (
                <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs text-slate-600 dark:text-slate-300">
                  <span className="font-semibold text-slate-500 mr-1.5">Xem trước công thức:</span>
                  <ChemText text={milForm.q} />
                </div>
              )}
            </div>
          )}

          {/* BALANCE FORM */}
          {activeGame === 'balance' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Khối lớp:</label>
                {GRADE_OPTIONS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setBalForm((prev) => ({ ...prev, grade: g }))}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold border ${
                      balForm.grade === g
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Lớp {g}
                  </button>
                ))}
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                  Mô tả phản ứng
                </label>
                <input
                  type="text"
                  value={balForm.prompt}
                  onChange={(e) => setBalForm((prev) => ({ ...prev, prompt: e.target.value }))}
                  placeholder="Ví dụ: Cân bằng phản ứng kẽm tác dụng với acid HCl:"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Chất tham gia (cách nhau dấu phẩy)
                  </label>
                  <input
                    type="text"
                    value={balForm.leftStr}
                    onChange={(e) => setBalForm((prev) => ({ ...prev, leftStr: e.target.value }))}
                    placeholder="Zn, HCl"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Sản phẩm (cách nhau dấu phẩy)
                  </label>
                  <input
                    type="text"
                    value={balForm.rightStr}
                    onChange={(e) => setBalForm((prev) => ({ ...prev, rightStr: e.target.value }))}
                    placeholder="ZnCl2, H2"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Hệ số đúng (cách nhau dấu phẩy)
                  </label>
                  <input
                    type="text"
                    value={balForm.expectedStr}
                    onChange={(e) => setBalForm((prev) => ({ ...prev, expectedStr: e.target.value }))}
                    placeholder="1, 2, 1, 1"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                  Phương trình chuẩn hiển thị đáp án (tùy chọn)
                </label>
                <input
                  type="text"
                  value={balForm.equation}
                  onChange={(e) => setBalForm((prev) => ({ ...prev, equation: e.target.value }))}
                  placeholder="Zn + 2HCl → ZnCl2 + H2↑"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>
            </div>
          )}

          {/* MYSTERY ELEMENT FORM */}
          {activeGame === 'mystery' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Khối lớp:</label>
                {GRADE_OPTIONS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setMysForm((prev) => ({ ...prev, grade: g }))}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold border ${
                      mysForm.grade === g
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Lớp {g}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Ký hiệu hóa học (đáp án)
                  </label>
                  <input
                    type="text"
                    value={mysForm.symbol}
                    onChange={(e) => setMysForm((prev) => ({ ...prev, symbol: e.target.value }))}
                    placeholder="Ví dụ: Mg"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Tên nguyên tố hiển thị
                  </label>
                  <input
                    type="text"
                    value={mysForm.name}
                    onChange={(e) => setMysForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Ví dụ: Magnesium (Magie)"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                  />
                </div>
              </div>
              {[0, 1, 2].map((idx) => (
                <div key={idx}>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Gợi ý {idx + 1}
                  </label>
                  <input
                    type="text"
                    value={mysForm.clues[idx]}
                    onChange={(e) =>
                      setMysForm((prev) => {
                        const clues = [...prev.clues] as [string, string, string];
                        clues[idx] = e.target.value;
                        return { ...prev, clues };
                      })
                    }
                    placeholder={`Nhập gợi ý số ${idx + 1} về tính chất/ứng dụng...`}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                  />
                </div>
              ))}
            </div>
          )}

          {/* REBUS FORM */}
          {activeGame === 'rebus' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Khối lớp:</label>
                {GRADE_OPTIONS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setRebForm((prev) => ({ ...prev, grade: g }))}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold border ${
                      rebForm.grade === g
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Lớp {g}
                  </button>
                ))}
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                  Chuỗi biểu tượng / hình gợi ý
                </label>
                <input
                  type="text"
                  value={rebForm.visual}
                  onChange={(e) => setRebForm((prev) => ({ ...prev, visual: e.target.value }))}
                  placeholder="Ví dụ: 🧪 Acid + Base → Muối + 💧"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                  Câu gợi ý hóa học
                </label>
                <input
                  type="text"
                  value={rebForm.clue}
                  onChange={(e) => setRebForm((prev) => ({ ...prev, clue: e.target.value }))}
                  placeholder="Mô tả khái niệm hoặc phản ứng cần đoán..."
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Đáp án hiển thị (có dấu)
                  </label>
                  <input
                    type="text"
                    value={rebForm.displayAnswer}
                    onChange={(e) =>
                      setRebForm((prev) => ({
                        ...prev,
                        displayAnswer: e.target.value,
                        answer: normalizeAnswerKey(e.target.value),
                      }))
                    }
                    placeholder="Ví dụ: Trung hòa"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Từ khóa chấm điểm (tự động viết liền không dấu)
                  </label>
                  <input
                    type="text"
                    value={rebForm.answer}
                    onChange={(e) => setRebForm((prev) => ({ ...prev, answer: normalizeAnswerKey(e.target.value) }))}
                    placeholder="TRUNGHOA"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm font-mono uppercase text-slate-900 dark:text-white"
                  />
                </div>
              </div>
            </div>
          )}

          {/* SPRINT FORM */}
          {activeGame === 'sprint' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Khối lớp:</label>
                {GRADE_OPTIONS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setSprForm((prev) => ({ ...prev, grade: g }))}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold border ${
                      sprForm.grade === g
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Lớp {g}
                  </button>
                ))}
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                  Câu hỏi phản xạ nhanh
                </label>
                <input
                  type="text"
                  value={sprForm.q}
                  onChange={(e) => setSprForm((prev) => ({ ...prev, q: e.target.value }))}
                  placeholder="Ví dụ: Công thức phân tử của ethanol là?"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {sprForm.opts.map((opt, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                        Lựa chọn {idx + 1}
                      </label>
                      <label className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-300 cursor-pointer">
                        <input
                          type="radio"
                          name="spr-ans"
                          checked={sprForm.ans === idx}
                          onChange={() => setSprForm((prev) => ({ ...prev, ans: idx }))}
                        />
                        Đúng
                      </label>
                    </div>
                    <input
                      type="text"
                      value={opt}
                      onChange={(e) =>
                        setSprForm((prev) => {
                          const opts = [...prev.opts] as [string, string, string];
                          opts[idx] = e.target.value;
                          return { ...prev, opts };
                        })
                      }
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CROSSWORD FORM */}
          {activeGame === 'crossword' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Khối lớp:</label>
                {GRADE_OPTIONS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setCwForm((prev) => ({ ...prev, grade: g }))}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold border ${
                      cwForm.grade === g
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Lớp {g}
                  </button>
                ))}
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                  Gợi ý hàng ngang
                </label>
                <input
                  type="text"
                  value={cwForm.clue}
                  onChange={(e) => setCwForm((prev) => ({ ...prev, clue: e.target.value }))}
                  placeholder="Ví dụ: Kim loại nhẹ nhất nhóm IA (7 chữ cái)"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Từ khóa đáp án (chữ in hoa không dấu)
                  </label>
                  <input
                    type="text"
                    value={cwForm.answer}
                    onChange={(e) => setCwForm((prev) => ({ ...prev, answer: normalizeAnswerKey(e.target.value) }))}
                    placeholder="LITHIUM"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm font-mono uppercase text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Khuôn chữ gợi ý (để trống để tự sinh)
                  </label>
                  <input
                    type="text"
                    value={cwForm.hint}
                    onChange={(e) => setCwForm((prev) => ({ ...prev, hint: e.target.value }))}
                    placeholder="L _ T _ I _ M"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm font-mono text-slate-900 dark:text-white"
                  />
                </div>
              </div>
            </div>
          )}

          {activeGame === 'oxidation' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Khối lớp:</label>
                {GRADE_OPTIONS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setOxForm((prev) => ({ ...prev, grade: g }))}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold border ${
                      oxForm.grade === g
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Lớp {g}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Công thức chất hoặc ion
                  </label>
                  <input
                    type="text"
                    value={oxForm.formula}
                    onChange={(e) => setOxForm((prev) => ({ ...prev, formula: e.target.value }))}
                    placeholder="Ví dụ: KMnO4, Cr2O7^2-, NH4NO3"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm font-mono text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Nguyên tố cần xác định số oxi hóa
                  </label>
                  <input
                    type="text"
                    value={oxForm.targetElement}
                    onChange={(e) => setOxForm((prev) => ({ ...prev, targetElement: e.target.value }))}
                    placeholder="Ví dụ: Mn, Cr, S, N trong NH4+"
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {oxForm.options.map((opt, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Lựa chọn {String.fromCharCode(65 + idx)}
                      </span>
                      <button
                        type="button"
                        onClick={() => setOxForm((prev) => ({ ...prev, ans: idx }))}
                        className={`text-[11px] font-semibold px-1.5 py-0.5 rounded ${
                          oxForm.ans === idx
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                        }`}
                      >
                        {oxForm.ans === idx ? '✓ Đúng' : 'Đặt đúng'}
                      </button>
                    </div>
                    <input
                      type="text"
                      value={opt}
                      onChange={(e) => {
                        const next = [...oxForm.options] as [string, string, string, string];
                        next[idx] = e.target.value;
                        setOxForm((prev) => ({ ...prev, options: next }));
                      }}
                      placeholder="+7"
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 text-sm font-mono font-bold text-slate-900 dark:text-white"
                    />
                  </div>
                ))}
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                  Giải thích quy tắc tính
                </label>
                <input
                  type="text"
                  value={oxForm.explanation}
                  onChange={(e) => setOxForm((prev) => ({ ...prev, explanation: e.target.value }))}
                  placeholder="Ví dụ: K (+1), O (-2) → (+1) + x + 4(-2) = 0 ⇒ x = +7."
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={closeEditor}
              className="rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors"
            >
              <Save className="w-4 h-4" />
              {editingId ? 'Lưu thay đổi' : 'Thêm vào ngân hàng'}
            </button>
          </div>
        </form>
      )}

      {/* List of Questions for Active Game */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-slate-950/40">
          <div className="text-sm font-bold text-slate-900 dark:text-white">
            Danh sách câu hỏi — {activeGameName}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Mọi chỉnh sửa được lưu tự động trên trình duyệt và áp dụng ngay khi chơi
          </div>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {/* Millionaire List */}
          {activeGame === 'millionaire' &&
            filteredMillionaire.map((item, idx) => (
              <div key={item.id} className="p-4 flex flex-col md:flex-row md:items-start justify-between gap-4 hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">#{idx + 1}</span>
                    {item.grade && <span>• Hóa học {item.grade}</span>}
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    <ChemText text={item.q} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1 text-xs">
                    {item.options.map((o, oi) => (
                      <div
                        key={oi}
                        className={`rounded-md px-2.5 py-1 border ${
                          oi === item.ans
                            ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200 font-semibold'
                            : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {String.fromCharCode(65 + oi)}. <ChemText text={o} />
                      </div>
                    ))}
                  </div>
                </div>
                <RowActions
                  id={item.id}
                  confirmDeleteId={confirmDeleteId}
                  onEdit={() => startEditMillionaire(item)}
                  onAskDelete={() => setConfirmDeleteId(item.id)}
                  onConfirmDelete={() => handleDelete(item.id)}
                  onCancelDelete={() => setConfirmDeleteId(null)}
                />
              </div>
            ))}

          {/* Balance List */}
          {activeGame === 'balance' &&
            filteredBalance.map((item, idx) => (
              <div key={item.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                <div className="space-y-1 flex-1">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">#{idx + 1}</span>
                    {item.grade && <span> • Hóa học {item.grade}</span>}
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    <ChemText text={item.prompt} />
                  </div>
                  <div className="text-sm font-mono text-blue-700 dark:text-blue-300">
                    <ChemText text={item.equation} />
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Hệ số đúng: {item.expected.join(' – ')}
                  </div>
                </div>
                <RowActions
                  id={item.id}
                  confirmDeleteId={confirmDeleteId}
                  onEdit={() => startEditBalance(item)}
                  onAskDelete={() => setConfirmDeleteId(item.id)}
                  onConfirmDelete={() => handleDelete(item.id)}
                  onCancelDelete={() => setConfirmDeleteId(null)}
                />
              </div>
            ))}

          {/* Mystery List */}
          {activeGame === 'mystery' &&
            filteredMystery.map((item, idx) => (
              <div key={item.id} className="p-4 flex flex-col md:flex-row md:items-start justify-between gap-4 hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center rounded-md bg-blue-600 px-2 py-0.5 text-xs font-bold text-white">
                      {item.symbol}
                    </span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{item.name}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      (#{idx + 1}{item.grade ? ` • Lớp ${item.grade}` : ''})
                    </span>
                  </div>
                  <ul className="space-y-0.5 text-xs text-slate-600 dark:text-slate-300 pl-4 list-disc">
                    {item.clues.map((c, ci) => (
                      <li key={ci}>
                        <ChemText text={c} />
                      </li>
                    ))}
                  </ul>
                </div>
                <RowActions
                  id={item.id}
                  confirmDeleteId={confirmDeleteId}
                  onEdit={() => startEditMystery(item)}
                  onAskDelete={() => setConfirmDeleteId(item.id)}
                  onConfirmDelete={() => handleDelete(item.id)}
                  onCancelDelete={() => setConfirmDeleteId(null)}
                />
              </div>
            ))}

          {/* Rebus List */}
          {activeGame === 'rebus' &&
            filteredRebus.map((item, idx) => (
              <div key={item.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                <div className="space-y-1 flex-1">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">#{idx + 1}</span>
                    {item.grade && <span> • Hóa học {item.grade}</span>}
                  </div>
                  <div className="text-base font-medium text-slate-900 dark:text-white">
                    <ChemText text={item.visual} />
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    <ChemText text={item.clue} />
                  </div>
                  <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    Đáp án: {item.displayAnswer} ({item.answer})
                  </div>
                </div>
                <RowActions
                  id={item.id}
                  confirmDeleteId={confirmDeleteId}
                  onEdit={() => startEditRebus(item)}
                  onAskDelete={() => setConfirmDeleteId(item.id)}
                  onConfirmDelete={() => handleDelete(item.id)}
                  onCancelDelete={() => setConfirmDeleteId(null)}
                />
              </div>
            ))}

          {/* Sprint List */}
          {activeGame === 'sprint' &&
            filteredSprint.map((item, idx) => (
              <div key={item.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                <div className="space-y-1.5 flex-1">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">#{idx + 1}</span>
                    {item.grade && <span> • Hóa học {item.grade}</span>}
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    <ChemText text={item.q} />
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs">
                    {item.opts.map((o, oi) => (
                      <span
                        key={oi}
                        className={`rounded-md px-2 py-0.5 border ${
                          oi === item.ans
                            ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200 font-semibold'
                            : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        <ChemText text={o} />
                      </span>
                    ))}
                  </div>
                </div>
                <RowActions
                  id={item.id}
                  confirmDeleteId={confirmDeleteId}
                  onEdit={() => startEditSprint(item)}
                  onAskDelete={() => setConfirmDeleteId(item.id)}
                  onConfirmDelete={() => handleDelete(item.id)}
                  onCancelDelete={() => setConfirmDeleteId(null)}
                />
              </div>
            ))}

          {/* Crossword List */}
          {activeGame === 'crossword' &&
            filteredCrossword.map((item) => (
              <div key={item.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                <div className="space-y-1 flex-1">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Hàng ngang {item.number}</span>
                    {item.grade && <span> • Hóa học {item.grade}</span>}
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    <ChemText text={item.clue} />
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 font-mono">
                    Đáp án: <strong className="text-blue-700 dark:text-blue-300">{item.answer}</strong> • Gợi ý: {item.hint}
                  </div>
                </div>
                <RowActions
                  id={item.id}
                  confirmDeleteId={confirmDeleteId}
                  onEdit={() => startEditCrossword(item)}
                  onAskDelete={() => setConfirmDeleteId(item.id)}
                  onConfirmDelete={() => handleDelete(item.id)}
                  onCancelDelete={() => setConfirmDeleteId(null)}
                />
              </div>
            ))}

          {/* Oxidation List */}
          {activeGame === 'oxidation' &&
            filteredOxidation.map((item, idx) => (
              <div key={item.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                <div className="space-y-1 flex-1">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">#{idx + 1}</span>
                    {item.grade && <span> • Hóa học {item.grade}</span>}
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    Số oxi hóa của <strong className="text-sky-700 dark:text-cyan-400">{item.targetElement}</strong> trong{' '}
                    <span className="font-mono"><ChemText text={item.formula} /></span>
                    {' → '}
                    <strong className="text-emerald-700 dark:text-emerald-400">{item.options[item.ans]}</strong>
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    <ChemText text={item.explanation} />
                  </div>
                </div>
                <RowActions
                  id={item.id}
                  confirmDeleteId={confirmDeleteId}
                  onEdit={() => startEditOxidation(item)}
                  onAskDelete={() => setConfirmDeleteId(item.id)}
                  onConfirmDelete={() => handleDelete(item.id)}
                  onCancelDelete={() => setConfirmDeleteId(null)}
                />
              </div>
            ))}

          {/* Empty Search State */}
          {((activeGame === 'millionaire' && filteredMillionaire.length === 0) ||
            (activeGame === 'balance' && filteredBalance.length === 0) ||
            (activeGame === 'oxidation' && filteredOxidation.length === 0) ||
            (activeGame === 'mystery' && filteredMystery.length === 0) ||
            (activeGame === 'rebus' && filteredRebus.length === 0) ||
            (activeGame === 'sprint' && filteredSprint.length === 0) ||
            (activeGame === 'crossword' && filteredCrossword.length === 0)) && (
            <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              Không tìm thấy câu hỏi phù hợp với bộ lọc hiện tại.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface RowActionsProps {
  id: string;
  confirmDeleteId: string | null;
  onEdit: () => void;
  onAskDelete: () => void;
  onConfirmDelete: () => void;
  onCancelDelete: () => void;
}

const RowActions: React.FC<RowActionsProps> = ({
  id,
  confirmDeleteId,
  onEdit,
  onAskDelete,
  onConfirmDelete,
  onCancelDelete,
}) => {
  if (confirmDeleteId === id) {
    return (
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          onClick={onConfirmDelete}
          className="rounded-md bg-rose-600 hover:bg-rose-700 px-2.5 py-1.5 text-xs font-semibold text-white"
        >
          Xóa ngay
        </button>
        <button
          onClick={onCancelDelete}
          className="rounded-md border border-slate-300 dark:border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300"
        >
          Hủy
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1.5 shrink-0">
      <button
        onClick={onEdit}
        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-300"
      >
        <Edit3 className="w-3.5 h-3.5" />
        Sửa
      </button>
      <button
        onClick={onAskDelete}
        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-800 px-2.5 py-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30"
      >
        <Trash2 className="w-3.5 h-3.5" />
        Xóa
      </button>
    </div>
  );
};
