import React, { useMemo, useState } from 'react';
import {
  Atom,
  BookMarked,
  Box,
  Calculator,
  ChevronLeft,
  ChevronRight,
  Factory,
  Grid3x3,
  Hexagon,
  Search,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  ELECTROCHEMICAL_SERIES,
  FAMILY_LABELS,
  LIFE_APPLICATIONS_MEDIA,
  PERIODIC_ELEMENTS,
  QUICK_FORMULAS,
  SOLUBILITY_ANIONS,
  SOLUBILITY_ROWS,
  type PeriodicElement,
} from '../data/chemistryLibrary';
import {
  ALL_MOLECULES_3D,
  MOLECULE_3D_CATEGORY_LABELS,
  type Molecule3DCategory,
} from '../data/organicMolecules3D';
import { ChemText } from './ChemText';
import { IndustrialProcessesTab } from './IndustrialProcessesTab';
import { Molecule3DViewer } from './Molecule3DViewer';
import { OrganicStructuresTab } from './OrganicStructuresTab';

type LibraryTab =
  | 'periodic'
  | 'organic'
  | 'processes'
  | 'solubility'
  | 'electrochem'
  | 'formulas'
  | 'molecules'
  | 'life';

export function ChemistryLibraryView() {
  const [tab, setTab] = useState<LibraryTab>('periodic');
  const [searchQuery, setSearchQuery] = useState('');
  const [familyFilter, setFamilyFilter] = useState<PeriodicElement['family'] | 'all'>('all');
  const [selectedEl, setSelectedEl] = useState<PeriodicElement>(PERIODIC_ELEMENTS[5]); // Carbon
  const [selectedMolId, setSelectedMolId] = useState<string>('c6h6'); // Benzene
  const [molCategory, setMolCategory] = useState<Molecule3DCategory | 'all'>('all');
  const [molSearch, setMolSearch] = useState('');

  const filteredElements = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PERIODIC_ELEMENTS.filter((el) => {
      if (familyFilter !== 'all' && el.family !== familyFilter) return false;
      if (!q) return true;
      return (
        el.symbol.toLowerCase().includes(q) ||
        el.name.toLowerCase().includes(q) ||
        String(el.z) === q
      );
    });
  }, [searchQuery, familyFilter]);

  const elementByGrid = useMemo(() => {
    const map = new Map<string, PeriodicElement>();
    for (const el of PERIODIC_ELEMENTS) {
      map.set(`${el.period}-${el.group}`, el);
    }
    return map;
  }, []);

  const filteredMolecules = useMemo(() => {
    const q = molSearch.trim().toLowerCase();
    return ALL_MOLECULES_3D.filter((m) => {
      if (molCategory !== 'all' && m.category !== molCategory) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.formula.toLowerCase().includes(q) ||
        m.geometry.toLowerCase().includes(q)
      );
    });
  }, [molCategory, molSearch]);

  const activeMolecule = useMemo(
    () =>
      filteredMolecules.find((m) => m.id === selectedMolId) ||
      filteredMolecules[0] ||
      ALL_MOLECULES_3D[0],
    [filteredMolecules, selectedMolId]
  );

  const activeMolIdx = filteredMolecules.findIndex((m) => m.id === activeMolecule.id);
  const stepMolecule = (delta: number) => {
    if (filteredMolecules.length <= 1) return;
    const next =
      filteredMolecules[(activeMolIdx + delta + filteredMolecules.length) % filteredMolecules.length];
    if (next) setSelectedMolId(next.id);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="pb-5 border-b border-sky-200/80 dark:border-slate-800">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Thư viện Hóa học trực quan
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Tra cứu bảng tuần hoàn tương tác, công thức cấu tạo hợp chất hữu cơ, chu trình sản xuất công nghiệp, bảng tính tan, dãy điện hóa chuẩn và mô hình 3D.
        </p>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex items-center gap-1 p-1 rounded-xl bg-sky-100/75 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 overflow-x-auto no-scrollbar">
        {(
          [
            { id: 'periodic', label: 'Bảng tuần hoàn', icon: Atom },
            { id: 'organic', label: 'Công thức cấu tạo hữu cơ', icon: Hexagon },
            { id: 'processes', label: 'Chu trình sản xuất', icon: Factory },
            { id: 'solubility', label: 'Bảng tính tan', icon: Grid3x3 },
            { id: 'electrochem', label: 'Dãy điện hóa E°', icon: Zap },
            { id: 'formulas', label: 'Công thức nhanh', icon: Calculator },
            { id: 'molecules', label: 'Mô hình 3D', icon: Box },
            { id: 'life', label: 'Ứng dụng đời sống', icon: BookMarked },
          ] as Array<{ id: LibraryTab; label: string; icon: React.ComponentType<{ className?: string }> }>
        ).map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`min-h-[40px] sm:min-h-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-white dark:bg-slate-800 text-sky-700 dark:text-cyan-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: INTERACTIVE PERIODIC TABLE */}
      {tab === 'periodic' && (
        <div className="space-y-6">
          {/* Search + Family Filter */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm theo ký hiệu (Fe, Cl), tên hoặc số hiệu Z..."
                className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
              />
            </div>

            <select
              value={familyFilter}
              onChange={(e) => setFamilyFilter(e.target.value as PeriodicElement['family'] | 'all')}
              className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-800 dark:text-slate-200"
            >
              <option value="all">Tất cả họ nguyên tố</option>
              {(Object.keys(FAMILY_LABELS) as PeriodicElement['family'][]).map((f) => (
                <option key={f} value={f}>
                  {FAMILY_LABELS[f].label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 lg:gap-6 items-start">
            {/* 18-Column Grid */}
            <div className="xl:col-span-8 p-3 sm:p-4 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs overflow-x-auto">
              <p className="md:hidden mb-2 text-[11px] font-medium text-sky-700 dark:text-cyan-400">
                Vuốt ngang để xem đầy đủ 18 nhóm nguyên tố →
              </p>
              <div className="min-w-[740px] space-y-1.5">
                <div className="grid grid-cols-18 gap-1 text-center text-[10px] font-mono text-slate-400 pb-1">
                  {Array.from({ length: 18 }, (_, i) => (
                    <div key={i}>{i + 1}</div>
                  ))}
                </div>
                {[1, 2, 3, 4, 5, 6].map((period) => (
                  <div key={period} className="grid grid-cols-18 gap-1">
                    {Array.from({ length: 18 }, (_, gi) => {
                      const group = gi + 1;
                      const el = elementByGrid.get(`${period}-${group}`);
                      if (!el) {
                        return <div key={group} className="h-12" />;
                      }
                      const matched = filteredElements.some((fe) => fe.z === el.z);
                      const isSelected = selectedEl.z === el.z;
                      const famStyle = FAMILY_LABELS[el.family].color;
                      return (
                        <button
                          key={el.z}
                          type="button"
                          onClick={() => setSelectedEl(el)}
                          className={`h-12 rounded-md border px-0.5 py-0.5 flex flex-col items-center justify-center transition-all ${famStyle} ${
                            isSelected ? 'ring-2 ring-sky-600 dark:ring-cyan-400 scale-105 z-10' : ''
                          } ${matched ? 'opacity-100' : 'opacity-25'}`}
                          title={`${el.name} (Z=${el.z})`}
                        >
                          <span className="text-[9px] font-mono leading-none tabular-nums opacity-80">
                            {el.z}
                          </span>
                          <span className="text-xs font-bold leading-tight">{el.symbol}</span>
                          <span className="text-[8px] font-mono leading-none tabular-nums opacity-75">
                            {Math.round(el.mass)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
                Bấm vào từng ô nguyên tố để xem đầy đủ cấu hình electron, nguyên tử khối, độ âm điện, tính chất và ứng dụng thực tiễn.
              </p>
            </div>

            {/* Selected Element Inspector */}
            <aside className="xl:col-span-4 xl:sticky xl:top-20 p-4 sm:p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {FAMILY_LABELS[selectedEl.family].label}
                  </p>
                  <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                    {selectedEl.name} ({selectedEl.symbol})
                  </h2>
                </div>
                <div className="w-14 h-14 rounded-xl bg-slate-900 dark:bg-sky-700 text-white flex flex-col items-center justify-center shrink-0">
                  <span className="text-[10px] font-mono text-cyan-300 tabular-nums">Z = {selectedEl.z}</span>
                  <span className="font-display text-xl font-extrabold leading-none">{selectedEl.symbol}</span>
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <dt className="text-slate-500 dark:text-slate-400">Nguyên tử khối</dt>
                  <dd className="font-mono font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                    {selectedEl.mass} amu
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500 dark:text-slate-400">Độ âm điện (Pauling)</dt>
                  <dd className="font-mono font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                    {selectedEl.electronegativity ?? 'Không xác định'}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500 dark:text-slate-400">Vị trí bảng tuần hoàn</dt>
                  <dd className="font-semibold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                    Chu kì {selectedEl.period} · Cột {selectedEl.group}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500 dark:text-slate-400">Cấu hình electron</dt>
                  <dd className="font-mono font-semibold text-sky-700 dark:text-cyan-400 mt-0.5">
                    <ChemText text={selectedEl.config} />
                  </dd>
                </div>
              </dl>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong className="text-slate-900 dark:text-white">Tính chất cơ bản: </strong>
                  <ChemText text={selectedEl.properties} />
                </p>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong className="text-slate-900 dark:text-white">Ứng dụng thực tiễn: </strong>
                  <ChemText text={selectedEl.applications} />
                </p>
              </div>
            </aside>
          </div>
        </div>
      )}

      {/* TAB 2: SOLUBILITY TABLE */}
      {tab === 'solubility' && (
        <div className="p-4 sm:p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-4 overflow-x-auto">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Bảng tính tan của acid, base và muối trong nước (25°C)
            </h2>
            <span>
              <strong className="text-emerald-700 dark:text-emerald-400">T</strong>: Tan tốt ·{' '}
              <strong className="text-amber-700 dark:text-amber-400">I</strong>: Ít tan ·{' '}
              <strong className="text-rose-700 dark:text-rose-400">K</strong>: Không tan (kết tủa) ·{' '}
              <strong>–</strong>: Không tồn tại / bị thủy phân
            </span>
          </div>
          <p className="md:hidden text-[11px] font-medium text-sky-700 dark:text-cyan-400">
            Vuốt ngang bảng để tra cứu đầy đủ các gốc acid →
          </p>

          <table className="w-full min-w-[600px] text-center text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700">
                <th className="sticky left-0 z-10 bg-slate-50 dark:bg-slate-800 p-2.5 text-left font-bold text-slate-700 dark:text-slate-200">
                  Cation \ Anion
                </th>
                {SOLUBILITY_ANIONS.map((an) => (
                  <th key={an} className="p-2.5 font-mono font-bold text-sky-800 dark:text-cyan-300">
                    <ChemText text={an} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {SOLUBILITY_ROWS.map((row) => (
                <tr key={row.cation} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="sticky left-0 z-10 bg-white dark:bg-slate-900 p-2.5 text-left font-mono font-bold text-slate-900 dark:text-white border-r border-slate-100 dark:border-slate-800">
                    <ChemText text={row.cation} />
                  </td>
                  {row.values.map((val, idx) => (
                    <td
                      key={idx}
                      className={`p-2.5 font-mono font-bold ${
                        val === 'T'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : val === 'I'
                          ? 'text-amber-700 dark:text-amber-400'
                          : val === 'K'
                          ? 'text-rose-700 dark:text-rose-400 bg-rose-50/50 dark:bg-rose-950/30'
                          : 'text-slate-400'
                      }`}
                    >
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 3: ELECTROCHEMICAL SERIES */}
      {tab === 'electrochem' && (
        <div className="p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-4">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Dãy thế điện cực chuẩn của kim loại (E° ở 25°C, 1M)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              <ChemText text="Từ trên xuống dưới: tính oxi hóa của ion kim loại M^n+ tăng dần, tính khử của kim loại M giảm dần. Kim loại đứng trước đẩy được ion kim loại đứng sau ra khỏi dung dịch muối (trừ kim loại phản ứng mạnh với nước)." />
            </p>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {ELECTROCHEMICAL_SERIES.map((item) => {
              const barPct = Math.min(100, Math.round(((item.e0 + 3.1) / 4.7) * 100));
              return (
                <div key={item.pair} className="py-2.5 grid grid-cols-12 items-center gap-3 text-xs">
                  <div className="col-span-3 sm:col-span-2 font-mono font-bold text-slate-900 dark:text-white">
                    <ChemText text={item.pair} />
                  </div>
                  <div className="col-span-3 sm:col-span-2 font-mono font-bold tabular-nums text-sky-700 dark:text-cyan-400">
                    {item.e0 > 0 ? `+${item.e0.toFixed(2)}` : item.e0.toFixed(2)} V
                  </div>
                  <div className="col-span-6 sm:col-span-4">
                    <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${item.e0 >= 0 ? 'bg-sky-600 dark:bg-cyan-400' : 'bg-amber-500'}`}
                        style={{ width: `${barPct}%` }}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 sm:col-span-4 text-slate-600 dark:text-slate-400">
                    <ChemText text={item.note} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: QUICK FORMULAS */}
      {tab === 'formulas' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {QUICK_FORMULAS.map((grp) => (
            <div
              key={grp.group}
              className="p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-4"
            >
              <h2 className="font-display text-sm font-bold text-sky-800 dark:text-cyan-300">
                {grp.group}
              </h2>
              <div className="space-y-3">
                {grp.items.map((it) => (
                  <div
                    key={it.name}
                    className="p-3.5 rounded-xl bg-sky-50/70 dark:bg-slate-800/70 border border-sky-200/75 dark:border-slate-700"
                  >
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      <ChemText text={it.name} />
                    </p>
                    <p className="mt-1.5 chem-eq text-xs font-bold text-sky-950 dark:text-cyan-200">
                      <ChemText text={it.formula} />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 5: INTERACTIVE 3D MOLECULES */}
      {tab === 'molecules' && (
        <div className="space-y-4">
          {/* Header + Search */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Box className="w-5 h-5 text-sky-700 dark:text-cyan-400 shrink-0" />
                <span>Thư viện Mô hình Phân tử 3D ({ALL_MOLECULES_3D.length} phân tử hữu cơ &amp; vô cơ)</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                Tương tác xoay 360°, phóng to thu nhỏ để quan sát hình học không gian, góc liên kết và các liên kết đơn – đôi – ba.
              </p>
            </div>
            <div className="relative sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={molSearch}
                onChange={(e) => setMolSearch(e.target.value)}
                placeholder="Tìm Glucose, C2H4, Glycine..."
                className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {/* Scrollable Category Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            <button
              type="button"
              onClick={() => setMolCategory('all')}
              className={`min-h-[38px] sm:min-h-0 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                molCategory === 'all'
                  ? 'bg-sky-700 border-sky-700 text-white'
                  : 'bg-white dark:bg-slate-900 border-sky-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-sky-400'
              }`}
            >
              Tất cả ({ALL_MOLECULES_3D.length})
            </button>
            {(Object.keys(MOLECULE_3D_CATEGORY_LABELS) as Molecule3DCategory[]).map((cat) => {
              const cnt = ALL_MOLECULES_3D.filter((m) => m.category === cat).length;
              const active = molCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setMolCategory(cat)}
                  className={`min-h-[38px] sm:min-h-0 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-white dark:bg-slate-900 border-sky-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-sky-400'
                  }`}
                >
                  {MOLECULE_3D_CATEGORY_LABELS[cat]} ({cnt})
                </button>
              );
            })}
          </div>

          {/* Mobile Compact Molecule Selector */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              type="button"
              aria-label="Phân tử trước"
              onClick={() => stepMolecule(-1)}
              className="w-11 h-11 shrink-0 rounded-xl border border-sky-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-700 dark:text-slate-200"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <select
              aria-label="Chọn mô hình 3D"
              value={activeMolecule.id}
              onChange={(e) => setSelectedMolId(e.target.value)}
              className="flex-1 min-w-0 h-11 rounded-xl border border-sky-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-xs font-semibold text-slate-900 dark:text-white"
            >
              {filteredMolecules.map((m, i) => (
                <option key={m.id} value={m.id}>
                  {i + 1}. {m.name} ({m.formula})
                </option>
              ))}
            </select>
            <button
              type="button"
              aria-label="Phân tử tiếp theo"
              onClick={() => stepMolecule(1)}
              className="w-11 h-11 shrink-0 rounded-xl border border-sky-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-700 dark:text-slate-200"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Desktop Scrollable Molecule Picker */}
            <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-20 space-y-2 max-h-[calc(100vh-6rem)] overflow-y-auto pr-1">
              {filteredMolecules.length === 0 ? (
                <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-500 text-center">
                  Không tìm thấy mô hình phù hợp.
                </div>
              ) : (
                filteredMolecules.map((mol) => {
                  const active = mol.id === activeMolecule.id;
                  return (
                    <button
                      key={mol.id}
                      type="button"
                      onClick={() => setSelectedMolId(mol.id)}
                      className={`w-full p-3.5 rounded-xl border text-left transition-colors ${
                        active
                          ? 'bg-sky-700 text-white border-sky-700 shadow-xs'
                          : 'bg-white/95 dark:bg-slate-900 border-sky-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500 shadow-2xs'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className={`text-[11px] font-mono font-bold ${active ? 'text-cyan-200' : 'text-sky-700 dark:text-cyan-400'}`}>
                          <ChemText text={mol.formula} />
                        </p>
                        <span className={`text-[10px] ${active ? 'text-sky-100' : 'text-slate-400'}`}>
                          Lớp {mol.grade}
                        </span>
                      </div>
                      <p className="font-display text-sm font-bold mt-0.5">{mol.name}</p>
                      <p className={`text-[11px] mt-0.5 truncate ${active ? 'text-sky-100' : 'text-slate-500 dark:text-slate-400'}`}>
                        {mol.geometry}
                      </p>
                    </button>
                  );
                })
              )}
            </aside>

            {/* Right Interactive 3D Stage */}
            <div className="lg:col-span-8 p-4 sm:p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-sky-700 dark:text-cyan-400">
                    Hóa học lớp {activeMolecule.grade} · {MOLECULE_3D_CATEGORY_LABELS[activeMolecule.category]}
                  </p>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                    {activeMolecule.name} (<ChemText text={activeMolecule.formula} />)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Hình học không gian: <strong className="text-slate-700 dark:text-slate-200">{activeMolecule.geometry}</strong> · Góc liên kết: <strong className="text-slate-700 dark:text-slate-200">{activeMolecule.angle}</strong>
                  </p>
                </div>
              </div>

              <Molecule3DViewer molecule={activeMolecule} heightClass="h-72 sm:h-96" />

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <ChemText text={activeMolecule.description} />
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: LIFE APPLICATIONS & EXPERIMENT MEDIA */}
      {tab === 'life' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LIFE_APPLICATIONS_MEDIA.map((item) => (
            <div
              key={item.title}
              className="p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-3"
            >
              <p className="text-xs font-semibold text-sky-700 dark:text-cyan-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Hóa học lớp {item.grade} · {item.category}</span>
              </p>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                <ChemText text={item.title} />
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                <ChemText text={item.summary} />
              </p>
              <div className="px-4 py-3 rounded-xl bg-sky-50/75 dark:bg-slate-800 border border-sky-200/75 dark:border-slate-700 chem-eq text-xs text-sky-950 dark:text-cyan-200 overflow-x-auto">
                <ChemText text={item.keyEquation} />
              </div>
            </div>
          ))}
        </div>
      )}
      {/* TAB: ORGANIC STRUCTURAL FORMULAS */}
      {tab === 'organic' && <OrganicStructuresTab />}

      {/* TAB: INDUSTRIAL PRODUCTION CYCLES */}
      {tab === 'processes' && <IndustrialProcessesTab />}
    </div>
  );
}
