import React, { useMemo, useRef, useState } from 'react';
import { Box, FlaskConical, Search, Sparkles } from 'lucide-react';
import {
  ORGANIC_COMPOUNDS,
  ORGANIC_FAMILY_LABELS,
  type AtomNode,
  type OrganicCompound,
  type OrganicFamily,
} from '../data/organicStructures';
import { ORGANIC_3D_BY_ORGANIC_ID } from '../data/organicMolecules3D';
import { ChemText } from './ChemText';
import { Molecule3DViewer } from './Molecule3DViewer';

// Convert ASCII digits inside formula labels like CH3, NH2, (CH2)4 into Unicode subscripts for crisp SVG typography
const SUB_DIGITS: Record<string, string> = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉',
};

function formatSvgAtomLabel(label: string): string {
  // Keep carbon ring numbering like C1..C6 crisp while subscripting molecular counts
  if (/^C[1-6]$/.test(label)) return label;
  return label.replace(/([A-Za-z)])(\d+)/g, (_, prefix: string, digits: string) => {
    const sub = digits
      .split('')
      .map((d) => SUB_DIGITS[d] ?? d)
      .join('');
    return `${prefix}${sub}`;
  });
}

function getNodeColorClass(accent?: AtomNode['accent']): string {
  switch (accent) {
    case 'functional':
      return 'fill-rose-600 dark:fill-rose-400 font-bold';
    case 'hetero':
      return 'fill-sky-700 dark:fill-cyan-300 font-bold';
    case 'muted':
      return 'fill-slate-500 dark:fill-slate-400 font-medium';
    default:
      return 'fill-slate-900 dark:fill-slate-100 font-bold';
  }
}

export function StructuralFormulaSvg({
  compound,
  large = false,
}: {
  compound: OrganicCompound;
  large?: boolean;
}) {
  const nodeMap = useMemo(() => {
    const map = new Map<string, AtomNode>();
    for (const n of compound.nodes) map.set(n.id, n);
    return map;
  }, [compound.nodes]);

  return (
    <svg
      viewBox={compound.viewBox ?? '0 0 240 150'}
      className={`w-full select-none ${large ? 'max-h-[240px]' : 'h-[126px]'}`}
      role="img"
      aria-label={`Công thức cấu tạo của ${compound.iupacName}`}
    >
      {/* Aromatic rings */}
      {compound.rings?.map((ring, idx) => (
        <circle
          key={`ring-${idx}`}
          cx={ring.cx}
          cy={ring.cy}
          r={ring.r}
          fill="none"
          className="stroke-sky-600/80 dark:stroke-cyan-400/80"
          strokeWidth="2"
          strokeDasharray="4 2.5"
        />
      ))}

      {/* Covalent Bonds */}
      {compound.bonds.map((bond, idx) => {
        const a = nodeMap.get(bond.from);
        const b = nodeMap.get(bond.to);
        if (!a || !b) return null;

        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const ux = dx / len;
        const uy = dy / len;

        // Trim line ends cleanly around labeled atom text boxes
        const trimA = a.label ? Math.min(len * 0.34, 11 + a.label.length * 2.1) : 0;
        const trimB = b.label ? Math.min(len * 0.34, 11 + b.label.length * 2.1) : 0;

        const x1 = a.x + ux * trimA;
        const y1 = a.y + uy * trimA;
        const x2 = b.x - ux * trimB;
        const y2 = b.y - uy * trimB;

        const nx = -uy;
        const ny = ux;

        const strokeCls =
          bond.order >= 2
            ? 'stroke-sky-700 dark:stroke-cyan-400'
            : 'stroke-slate-700 dark:stroke-slate-300';

        if (bond.order === 2) {
          const offset = 3.2;
          return (
            <g key={`b-${idx}`} className={strokeCls} strokeWidth="2.1" strokeLinecap="round">
              <line x1={x1 + nx * offset} y1={y1 + ny * offset} x2={x2 + nx * offset} y2={y2 + ny * offset} />
              <line x1={x1 - nx * offset} y1={y1 - ny * offset} x2={x2 - nx * offset} y2={y2 - ny * offset} />
            </g>
          );
        }

        if (bond.order === 3) {
          const offset = 4.6;
          return (
            <g key={`b-${idx}`} className={strokeCls} strokeWidth="1.9" strokeLinecap="round">
              <line x1={x1} y1={y1} x2={x2} y2={y2} />
              <line x1={x1 + nx * offset} y1={y1 + ny * offset} x2={x2 + nx * offset} y2={y2 + ny * offset} />
              <line x1={x1 - nx * offset} y1={y1 - ny * offset} x2={x2 - nx * offset} y2={y2 - ny * offset} />
            </g>
          );
        }

        return (
          <line
            key={`b-${idx}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            className={strokeCls}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        );
      })}

      {/* Polymer Brackets */}
      {compound.brackets && (
        <g className="stroke-sky-700 dark:stroke-cyan-400" fill="none" strokeWidth="2.2">
          <path
            d={`M ${compound.brackets.x1 + 8} ${compound.brackets.yTop} L ${compound.brackets.x1} ${compound.brackets.yTop} L ${compound.brackets.x1} ${compound.brackets.yBottom} L ${compound.brackets.x1 + 8} ${compound.brackets.yBottom}`}
          />
          <path
            d={`M ${compound.brackets.x2 - 8} ${compound.brackets.yTop} L ${compound.brackets.x2} ${compound.brackets.yTop} L ${compound.brackets.x2} ${compound.brackets.yBottom} L ${compound.brackets.x2 - 8} ${compound.brackets.yBottom}`}
          />
          {compound.brackets.subLabel && (
            <text
              x={compound.brackets.x2 + 6}
              y={compound.brackets.yBottom + 4}
              stroke="none"
              className="fill-sky-700 dark:fill-cyan-300 text-[13px] font-bold italic"
            >
              {compound.brackets.subLabel}
            </text>
          )}
        </g>
      )}

      {/* Atom Labels */}
      {compound.nodes.map((node) => {
        if (!node.label) return null;
        const formatted = formatSvgAtomLabel(node.label);
        const fontSize = formatted.length >= 8 ? 10 : formatted.length >= 5 ? 11.5 : 13;
        return (
          <text
            key={node.id}
            x={node.x}
            y={node.y + 4.5}
            textAnchor="middle"
            fontSize={fontSize}
            className={`font-mono ${getNodeColorClass(node.accent)}`}
          >
            {formatted}
          </text>
        );
      })}
    </svg>
  );
}

export function OrganicStructuresTab() {
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState<'all' | 11 | 12>('all');
  const [familyFilter, setFamilyFilter] = useState<OrganicFamily | 'all'>('all');
  const [selectedId, setSelectedId] = useState<string>(ORGANIC_COMPOUNDS[0].id);
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');
  const inspectorRef = useRef<HTMLElement>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ORGANIC_COMPOUNDS.filter((c) => {
      if (gradeFilter !== 'all' && c.grade !== gradeFilter) return false;
      if (familyFilter !== 'all' && c.family !== familyFilter) return false;
      if (!q) return true;
      return (
        c.iupacName.toLowerCase().includes(q) ||
        (c.commonName ?? '').toLowerCase().includes(q) ||
        c.molecularFormula.toLowerCase().includes(q) ||
        c.condensedFormula.toLowerCase().includes(q) ||
        c.functionalGroup.toLowerCase().includes(q)
      );
    });
  }, [search, gradeFilter, familyFilter]);

  const activeCompound = useMemo(
    () =>
      filtered.find((c) => c.id === selectedId) ||
      ORGANIC_COMPOUNDS.find((c) => c.id === selectedId) ||
      filtered[0] ||
      ORGANIC_COMPOUNDS[0],
    [filtered, selectedId]
  );

  const matched3D = ORGANIC_3D_BY_ORGANIC_ID[activeCompound.id];
  const effectiveMode: '2d' | '3d' = matched3D ? viewMode : '2d';

  const handleSelectCompound = (id: string) => {
    setSelectedId(id);
    if (!ORGANIC_3D_BY_ORGANIC_ID[id]) {
      setViewMode('2d');
    }
    if (window.innerWidth < 1280 && inspectorRef.current) {
      inspectorRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <div className="space-y-5">
      {/* Header + Search & Grade Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-sky-700 dark:text-cyan-400 shrink-0" />
            <span>Công thức cấu tạo Hợp chất Hữu cơ ({ORGANIC_COMPOUNDS.length} hợp chất trọng tâm)</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Trực quan hóa mạch carbon, liên kết bội, vòng thơm và nhóm chức (tô màu nổi bật) bám sát Hóa học 11 & 12 KNTT.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm tên, C6H6, C2H5OH, Gly..."
              className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
            />
          </div>
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-sky-100/75 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 self-start sm:self-auto">
            {(['all', 11, 12] as const).map((g) => (
              <button
                key={String(g)}
                type="button"
                onClick={() => setGradeFilter(g)}
                className={`min-h-[34px] px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  gradeFilter === g
                    ? 'bg-sky-700 text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {g === 'all' ? 'Tất cả' : `Lớp ${g}`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Scrollable Family Filter Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        <button
          type="button"
          onClick={() => setFamilyFilter('all')}
          className={`min-h-[38px] sm:min-h-0 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
            familyFilter === 'all'
              ? 'bg-sky-700 border-sky-700 text-white'
              : 'bg-white dark:bg-slate-900 border-sky-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-sky-400'
          }`}
        >
          Tất cả nhóm ({ORGANIC_COMPOUNDS.length})
        </button>
        {(Object.keys(ORGANIC_FAMILY_LABELS) as OrganicFamily[]).map((fam) => {
          const count = ORGANIC_COMPOUNDS.filter((c) => c.family === fam).length;
          const active = familyFilter === fam;
          return (
            <button
              key={fam}
              type="button"
              onClick={() => setFamilyFilter(fam)}
              className={`min-h-[38px] sm:min-h-0 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-sky-700 border-sky-700 text-white'
                  : 'bg-white dark:bg-slate-900 border-sky-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-sky-400'
              }`}
            >
              {ORGANIC_FAMILY_LABELS[fam]} ({count})
            </button>
          );
        })}
      </div>

      {/* Main Split: Cards Grid (Left) + Detailed Inspector (Right / Sticky Desktop) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Selected Compound Detail Inspector (Shown on top for mobile/tablet? Keep right on desktop and easy to reach) */}
        <aside
          ref={inspectorRef}
          className="xl:col-span-5 xl:order-2 xl:sticky xl:top-20 p-4 sm:p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-sky-700 dark:text-cyan-400">
                Hóa học {activeCompound.grade} · {ORGANIC_FAMILY_LABELS[activeCompound.family]}
              </p>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                {activeCompound.iupacName}
              </h3>
              {activeCompound.commonName && (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Tên thường: {activeCompound.commonName}
                </p>
              )}
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-sky-700 text-white font-mono text-sm font-bold shrink-0">
              <ChemText text={activeCompound.molecularFormula} />
            </div>
          </div>

          {/* 2D / 3D Mode Switcher (when 3D model is available) */}
          {matched3D && (
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-sky-100/80 dark:bg-slate-800 border border-sky-200/80 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setViewMode('2d')}
                  className={`min-h-[34px] px-3 py-1 rounded-md text-xs font-semibold transition-colors ${
                    effectiveMode === '2d'
                      ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-cyan-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Công thức 2D
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('3d')}
                  className={`min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-colors ${
                    effectiveMode === '3d'
                      ? 'bg-sky-700 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Box className="w-3.5 h-3.5" />
                  <span>Mô hình 3D xoay</span>
                </button>
              </div>
              {effectiveMode === '3d' && (
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  Góc: {matched3D.angle}
                </span>
              )}
            </div>
          )}

          {/* Large Structural Formula 2D or Interactive 3D Canvas */}
          {effectiveMode === '3d' && matched3D ? (
            <div className="space-y-2">
              <Molecule3DViewer molecule={matched3D} heightClass="h-64 sm:h-72" compact />
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Hình học không gian: <strong className="text-slate-700 dark:text-slate-200">{matched3D.geometry}</strong>
              </p>
            </div>
          ) : (
            <div className="rounded-xl bg-sky-50/60 dark:bg-slate-950/70 border border-sky-200/80 dark:border-slate-800 p-4 flex items-center justify-center">
              <StructuralFormulaSvg compound={activeCompound} large />
            </div>
          )}

          {/* Condensed Formula & Functional Group */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700">
              <dt className="text-slate-500 dark:text-slate-400 font-medium">Công thức thu gọn</dt>
              <dd className="mt-1 font-mono font-bold text-sky-900 dark:text-cyan-300 break-words">
                <ChemText text={activeCompound.condensedFormula} />
              </dd>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700">
              <dt className="text-slate-500 dark:text-slate-400 font-medium">Đặc điểm cấu tạo / Nhóm chức</dt>
              <dd className="mt-1 font-semibold text-slate-900 dark:text-white">
                <ChemText text={activeCompound.functionalGroup} />
              </dd>
            </div>
          </dl>

          <div className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-200 dark:border-slate-800">
            <p>
              <strong className="text-slate-900 dark:text-white">Tính chất đặc trưng: </strong>
              <ChemText text={activeCompound.properties} />
            </p>
            {activeCompound.isomerNote && (
              <p className="p-2.5 rounded-lg bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/70 text-amber-950 dark:text-amber-200">
                <strong>Lưu ý đồng phân: </strong>
                <ChemText text={activeCompound.isomerNote} />
              </p>
            )}
            <div className="space-y-1.5">
              <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" />
                <span>Phản ứng hóa học tiêu biểu</span>
              </p>
              {activeCompound.reactions.map((rxn, i) => (
                <div
                  key={i}
                  className="px-3 py-2 rounded-lg bg-sky-50/75 dark:bg-slate-800/80 border border-sky-200/75 dark:border-slate-700 chem-eq text-[11.5px] font-semibold text-sky-950 dark:text-cyan-200"
                >
                  <ChemText text={rxn} />
                </div>
              ))}
            </div>
            <p>
              <strong className="text-slate-900 dark:text-white">Ứng dụng thực tiễn: </strong>
              <ChemText text={activeCompound.applications} />
            </p>
          </div>
        </aside>

        {/* Compound Cards Grid */}
        <div className="xl:col-span-7 xl:order-1">
          {filtered.length === 0 ? (
            <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500 dark:text-slate-400">
              Không tìm thấy hợp chất hữu cơ nào phù hợp với từ khóa hiện tại.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {filtered.map((item) => {
                const active = item.id === activeCompound.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectCompound(item.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between gap-2.5 ${
                      active
                        ? 'bg-sky-50/90 dark:bg-sky-950/40 border-sky-600 dark:border-cyan-400 ring-1 ring-sky-600 dark:ring-cyan-400'
                        : 'bg-white/95 dark:bg-slate-900 border-sky-200/80 dark:border-slate-800 hover:border-sky-400 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          Lớp {item.grade} · {ORGANIC_FAMILY_LABELS[item.family]}
                        </p>
                        <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white truncate">
                          {item.iupacName}
                        </h4>
                        {item.commonName && (
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                            {item.commonName}
                          </p>
                        )}
                      </div>
                      <span className="font-mono text-xs font-bold text-sky-700 dark:text-cyan-300 shrink-0">
                        <ChemText text={item.molecularFormula} />
                      </span>
                    </div>

                    <div className="rounded-xl bg-slate-50/90 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 px-2 py-1">
                      <StructuralFormulaSvg compound={item} />
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-mono text-slate-600 dark:text-slate-400 truncate">
                        <ChemText text={item.condensedFormula} />
                      </p>
                      {Boolean(ORGANIC_3D_BY_ORGANIC_ID[item.id]) && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-sky-700 dark:text-cyan-400 shrink-0">
                          <Box className="w-3 h-3" />
                          <span>3D</span>
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
