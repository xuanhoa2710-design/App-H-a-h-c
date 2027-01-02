import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FlaskConical,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  Sliders,
} from 'lucide-react';
import {
  GRADE_LAB_HEADERS,
  VIRTUAL_LAB_EXPERIMENTS,
  type SimKnowledgeCard,
} from '../data/virtualLabData';
import type { GradeLevel } from '../types';
import { ChemText } from './ChemText';
import { Grade10SimulationStage, type Grade10SimParams } from './lab/Grade10Simulations';
import {
  Grade11SimulationStage,
  calcTitrationPh,
  type Grade11SimParams,
} from './lab/Grade11Simulations';
import { Grade12SimulationStage, type Grade12SimParams } from './lab/Grade12Simulations';
import { ExtraLabSimStage, type ExtraLabSimParams } from './lab/ExtraTextbookSims';
import { ExpandedLabSimStage, type ExpandedLabSimParams } from './lab/ExpandedTextbookSims';

const EXTRA_SIM_IDS = new Set([
  'g10-hcl-metals',
  'g10-rate-surface-pressure',
  'g10-iodine-sublimation',
  'g11-hno3-copper',
  'g11-ester-extraction',
  'g11-alkane-combustion',
  'g12-aminoacid-amphoteric',
  'g12-cell-battery-compare',
  'g12-na2co3-nahco3-thermal',
]);

const EXPANDED_SIM_IDS = new Set([
  'g10-flame-quantum',
  'g10-periodic-radius',
  'g10-hydrogen-bond',
  'g10-redox-cu-agno3',
  'g10-calorimeter',
  'g10-halogen-fe',
  'g11-lechatelier-fe',
  'g11-nh4cl-thermal',
  'g11-acid-rain',
  'g11-alkane-halogen',
  'g11-alcohol-na',
  'g11-fehling-aldehyde',
  'g12-ester-hydrolysis',
  'g12-cellulose-schweitzer',
  'g12-amine-hcl-fecl3',
  'g12-polymer-vulcanization',
  'g12-cr-color-shift',
  'g12-ligand-exchange',
]);

const DEFAULT_EXTRA: ExtraLabSimParams = {
  hclSample: 'Mg',
  vantHoffTemp: 30,
  vantHoffCompressed: false,
  iodineMode: 'sublimation',
  hno3Conc: 'conc',
  sepMode: 'extraction',
  galvaniPair: 'Mg-Cu',
  thermalSalt: 'NaHCO3',
};

const DEFAULT_EXPANDED: ExpandedLabSimParams = {
  quantumElement: 'H',
  periodicAxis: 'period3',
  waterState: 'ice0',
  calorimeterReaction: 'neutralize',
  ironOxidizer: 'cl2',
  feScnShift: 'addScn',
  ammoniumSalt: 'NH4Cl',
  acidRainPollutant: 'SO2',
  alkaneUvOn: true,
  naMedium: 'ethanol',
  carbonylSample: 'aldehyde',
  celluloseReagent: 'schweitzer',
  amineTest: 'hclSmoke',
  rubberMode: 'vulcanized',
  crPhMode: 'acid',
  ligandMetal: 'Cu',
};

interface VirtualLabViewProps {
  onAwardXp: (xp: number, badge?: string) => void;
}

const DEFAULT_G10: Grade10SimParams = {
  atomElement: 'Na',
  bondMode: 'nacl',
  hclConc: 1.0,
  znPowder: false,
  rateTemp: 25,
  enthalpyMode: 'exo',
  halogenSalt: 'NaBr',
  alkaliMetal: 'K',
  halideReduceSalt: 'NaBr',
  conductivitySample: 'nacl-aq',
  bleachMode: 'wet-litmus',
};

const DEFAULT_G11: Grade11SimParams = {
  eqTemp: 25,
  eqCompressed: false,
  titrationVol: 0,
  nh3DryLitmus: false,
  alkeneGas: 'C2H4',
  h2so4Target: 'sugar',
  alkyneGas: 'C2H2',
  alcoholPhenolMode: 'glycerol',
  acidTestMode: 'caco3',
  saltHydrolysis: 'Na2CO3',
  so2Reagent: 'br2',
  areneTemp: 80,
  carbonylTestMode: 'cuo-ethanol',
};

const DEFAULT_G12: Grade12SimParams = {
  electrolysisSol: 'CuSO4',
  refiningOrPlating: 'plate-au',
  organicMode: 'ester',
  sapStarchMode: 'saponification',
  amineBiuretMode: 'biuret',
  corrosionMode: 'fe-cu',
  complexMode: 'cu-nh3',
  hydrolysisSubstrate: 'starch',
  proteinAgent: 'hno3',
  metalMode: 'fe-cuso4',
  iaIiaMode: 'flame',
  flameMetal: 'Na',
  hardWaterMethod: 'soda',
};

const CARD_TONE_CLASSES: Record<
  SimKnowledgeCard['tone'],
  { box: string; title: string; highlight: string }
> = {
  red: {
    box: 'bg-rose-50/85 dark:bg-rose-950/35 border-rose-200/90 dark:border-rose-900/80',
    title: 'text-rose-700 dark:text-rose-300',
    highlight: 'text-rose-800 dark:text-rose-200',
  },
  blue: {
    box: 'bg-sky-50/85 dark:bg-sky-950/35 border-sky-200/90 dark:border-sky-900/80',
    title: 'text-sky-700 dark:text-cyan-300',
    highlight: 'text-sky-900 dark:text-cyan-200',
  },
  emerald: {
    box: 'bg-emerald-50/85 dark:bg-emerald-950/35 border-emerald-200/90 dark:border-emerald-900/80',
    title: 'text-emerald-700 dark:text-emerald-300',
    highlight: 'text-emerald-900 dark:text-emerald-200',
  },
  amber: {
    box: 'bg-amber-50/85 dark:bg-amber-950/35 border-amber-200/90 dark:border-amber-900/80',
    title: 'text-amber-800 dark:text-amber-300',
    highlight: 'text-amber-900 dark:text-amber-200',
  },
};

export function VirtualLabView({ onAwardXp }: VirtualLabViewProps) {
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(12);
  const [selectedId, setSelectedId] = useState<string>('g12-galvani-zncu');

  // Dynamic simulation state
  const [isActive, setIsActive] = useState<boolean>(true);
  const [speed, setSpeed] = useState<number>(1.0);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [phase, setPhase] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);

  // Per-grade simulation parameters
  const [g10Params, setG10Params] = useState<Grade10SimParams>(DEFAULT_G10);
  const [g11Params, setG11Params] = useState<Grade11SimParams>(DEFAULT_G11);
  const [g12Params, setG12Params] = useState<Grade12SimParams>(DEFAULT_G12);
  const [extraParams, setExtraParams] = useState<ExtraLabSimParams>(DEFAULT_EXTRA);
  const [expandedParams, setExpandedParams] = useState<ExpandedLabSimParams>(DEFAULT_EXPANDED);

  // Post-lab interactive practice
  const [equationInput, setEquationInput] = useState('');
  const [equationFeedback, setEquationFeedback] = useState<'idle' | 'ok' | 'hint'>('idle');
  const [postAnswer, setPostAnswer] = useState<number | null>(null);

  const gradeExperiments = useMemo(
    () => VIRTUAL_LAB_EXPERIMENTS.filter((e) => e.grade === selectedGrade),
    [selectedGrade]
  );

  const exp = useMemo(
    () =>
      VIRTUAL_LAB_EXPERIMENTS.find((e) => e.id === selectedId) ||
      gradeExperiments[0] ||
      VIRTUAL_LAB_EXPERIMENTS[0],
    [selectedId, gradeExperiments]
  );

  const lastTickRef = useRef<number | null>(null);

  // Smooth requestAnimationFrame loop for live particle/electron/ion motion
  useEffect(() => {
    if (!isActive) {
      lastTickRef.current = null;
      return;
    }

    let rafId = 0;
    const tick = (now: number) => {
      if (lastTickRef.current === null) {
        lastTickRef.current = now;
      }
      const dt = Math.min(0.05, (now - lastTickRef.current) / 1000);
      lastTickRef.current = now;

      setPhase((prev) => prev + dt * speed);
      setProgress((prev) => Math.min(1, prev + dt * 0.14 * speed));

      if (exp.id === 'g11-titration') {
        setG11Params((prev) => {
          if (prev.titrationVol >= 20) return prev;
          const nextVol = Math.min(20, Number((prev.titrationVol + dt * 1.4 * speed).toFixed(2)));
          return { ...prev, titrationVol: nextVol };
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isActive, speed, exp.id]);

  const handleSelectGrade = (grade: GradeLevel) => {
    setSelectedGrade(grade);
    const first = VIRTUAL_LAB_EXPERIMENTS.find((e) => e.grade === grade);
    if (first) {
      handleSelectExperiment(first.id, first.defaultActive);
    }
  };

  const handleSelectExperiment = (id: string, defaultActiveState?: boolean) => {
    const found = VIRTUAL_LAB_EXPERIMENTS.find((e) => e.id === id);
    setSelectedId(id);
    setIsActive(defaultActiveState ?? found?.defaultActive ?? true);
    setPhase(0);
    setProgress(0);
    setEquationInput('');
    setEquationFeedback('idle');
    setPostAnswer(null);
  };

  const handleReset = () => {
    setPhase(0);
    setProgress(0);
    setSpeed(1.0);
    setIsActive(exp.defaultActive);
    if (exp.id === 'g11-titration') {
      setG11Params((prev) => ({ ...prev, titrationVol: 0 }));
    }
    if (exp.id === 'g11-equilibrium') {
      setG11Params((prev) => ({ ...prev, eqTemp: 25, eqCompressed: false }));
    }
    if (exp.id === 'g10-reaction-rate') {
      setG10Params((prev) => ({ ...prev, hclConc: 1.0, znPowder: false, rateTemp: 25 }));
    }
  };

  const verifyEquation = () => {
    const clean = equationInput.replace(/\s+/g, '').toLowerCase();
    const matched = exp.expectedEquationKeywords.every((kw) => clean.includes(kw.toLowerCase()));
    if (matched) {
      setEquationFeedback('ok');
      onAwardXp(20, 'Nhà thực nghiệm ảo');
    } else {
      setEquationFeedback('hint');
    }
  };

  const handlePostLabAnswer = (idx: number) => {
    if (postAnswer !== null) return;
    setPostAnswer(idx);
    if (idx === exp.postLabQuestion.correctIndex) {
      onAwardXp(25);
    }
  };

  const headerInfo = GRADE_LAB_HEADERS[selectedGrade];
  const currentExpIdx = Math.max(
    0,
    gradeExperiments.findIndex((item) => item.id === exp.id)
  );

  const handleStepExperiment = (delta: number) => {
    if (gradeExperiments.length <= 1) return;
    const nextIdx = (currentExpIdx + delta + gradeExperiments.length) % gradeExperiments.length;
    const target = gradeExperiments[nextIdx];
    if (target) {
      handleSelectExperiment(target.id, target.defaultActive);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Top Interactive Simulation Lab Banner (Responsive for Mobile + Desktop) */}
      <section className="rounded-2xl bg-slate-900 dark:bg-slate-950 border border-slate-800 p-4 sm:p-6 text-white shadow-sm space-y-3.5 sm:space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-cyan-300 text-[11px] sm:text-xs font-semibold">
              <FlaskConical className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>{headerInfo.programNote}</span>
              <span aria-hidden="true">·</span>
              <span>{VIRTUAL_LAB_EXPERIMENTS.length} thí nghiệm mô phỏng</span>
            </div>
            <h1 className="font-display text-lg sm:text-2xl font-bold text-white tracking-tight">
              {headerInfo.heading}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl">
              <ChemText text={headerInfo.subtitle} />
            </p>
          </div>

          {/* Grade Segmented Switcher */}
          <div className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 rounded-xl bg-slate-800/90 border border-slate-700 w-full sm:w-auto lg:self-center shrink-0">
            {([10, 11, 12] as GradeLevel[]).map((g) => {
              const active = selectedGrade === g;
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => handleSelectGrade(g)}
                  className={`min-h-[40px] sm:min-h-0 px-3 sm:px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'text-slate-300 hover:text-white hover:bg-slate-700/70'
                  }`}
                >
                  Hóa học {g}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Compact Experiment Picker (keeps simulation stage above the fold on phones) */}
        <div className="md:hidden space-y-2 pt-1">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>Chọn thí nghiệm lớp {selectedGrade}:</span>
            <span className="font-mono text-cyan-300 tabular-nums">
              {currentExpIdx + 1} / {gradeExperiments.length}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Thí nghiệm trước"
              onClick={() => handleStepExperiment(-1)}
              className="w-11 h-11 shrink-0 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-200 active:scale-95"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <select
              aria-label="Danh sách thí nghiệm mô phỏng"
              value={exp.id}
              onChange={(e) => {
                const picked = gradeExperiments.find((item) => item.id === e.target.value);
                if (picked) handleSelectExperiment(picked.id, picked.defaultActive);
              }}
              className="flex-1 min-w-0 h-11 rounded-xl bg-slate-800 border border-slate-600 px-3 text-xs font-semibold text-white focus:border-cyan-400"
            >
              {gradeExperiments.map((item) => (
                <option key={item.id} value={item.id} className="bg-slate-900 text-white">
                  {item.tabLabel}
                </option>
              ))}
            </select>
            <button
              type="button"
              aria-label="Thí nghiệm tiếp theo"
              onClick={() => handleStepExperiment(1)}
              className="w-11 h-11 shrink-0 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-200 active:scale-95"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Desktop & Tablet Full Numbered Simulation Tabs */}
        <div className="hidden md:flex flex-wrap items-center gap-2 pt-1">
          {gradeExperiments.map((item) => {
            const active = item.id === exp.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectExperiment(item.id, item.defaultActive)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-blue-600 border-blue-500 text-white shadow-xs'
                    : 'bg-slate-800/80 border-slate-700 text-slate-200 hover:bg-slate-700 hover:border-slate-500'
                }`}
              >
                <ChemText text={item.tabLabel} />
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Two-Zone Educational Sandbox Layout (Stage 65% + Control & Knowledge Deck 35%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
        {/* LEFT STAGE: Interactive Animated Diagram Canvas (Sticky on desktop) */}
        <div className="lg:col-span-8 lg:sticky lg:top-20 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs overflow-hidden">
          <div className="px-4 sm:px-5 py-3 sm:py-3.5 border-b border-sky-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <h2 className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                <ChemText text={exp.diagramTitle} />
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {exp.chapterLabel}
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold shrink-0">
              {isActive ? (
                <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Đang hoạt động</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400">
                  <Pause className="w-3.5 h-3.5" />
                  <span>Đang tạm dừng</span>
                </span>
              )}
            </div>
          </div>

          {/* Interactive SVG Stage */}
          <div className="p-2.5 sm:p-6 bg-white dark:bg-slate-950/60 flex items-center justify-center min-h-[250px] sm:min-h-[380px] lg:min-h-[430px]">
            <div className="w-full max-w-[660px]">
              {EXPANDED_SIM_IDS.has(exp.id) ? (
                <ExpandedLabSimStage
                  simId={exp.id}
                  phase={phase}
                  progress={progress}
                  isActive={isActive}
                  showLabels={showLabels}
                  params={expandedParams}
                />
              ) : EXTRA_SIM_IDS.has(exp.id) ? (
                <ExtraLabSimStage
                  simId={exp.id}
                  phase={phase}
                  progress={progress}
                  isActive={isActive}
                  showLabels={showLabels}
                  params={extraParams}
                />
              ) : (
                <>
                  {exp.grade === 10 && (
                    <Grade10SimulationStage
                      simId={exp.id}
                      phase={phase}
                      progress={progress}
                      isActive={isActive}
                      showLabels={showLabels}
                      params={g10Params}
                    />
                  )}
                  {exp.grade === 11 && (
                    <Grade11SimulationStage
                      simId={exp.id}
                      phase={phase}
                      progress={progress}
                      isActive={isActive}
                      showLabels={showLabels}
                      params={g11Params}
                    />
                  )}
                  {exp.grade === 12 && (
                    <Grade12SimulationStage
                      simId={exp.id}
                      phase={phase}
                      progress={progress}
                      isActive={isActive}
                      showLabels={showLabels}
                      params={g12Params}
                    />
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT DECK: Bảng điều khiển & Kiến thức */}
        <aside className="lg:col-span-4 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-sky-100 dark:border-slate-800">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Bảng điều khiển & Kiến thức
            </h2>
            <Sliders className="w-4 h-4 text-sky-700 dark:text-cyan-400" />
          </div>

          {/* Primary Action + Reset Row */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setIsActive((prev) => !prev)}
              className={`min-h-[44px] sm:min-h-[40px] px-3 sm:px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors truncate ${
                isActive
                  ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-2xs'
                  : 'bg-sky-700 hover:bg-sky-800 text-white shadow-2xs'
              }`}
            >
              {isActive ? exp.primaryActionActiveLabel : exp.primaryActionPausedLabel}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[44px] sm:min-h-[40px] inline-flex items-center justify-center gap-1.5 px-3 sm:px-3.5 py-2.5 rounded-xl border border-sky-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Đặt lại</span>
            </button>
          </div>

          {/* Speed Slider */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="sim-speed" className="font-semibold text-slate-700 dark:text-slate-300">
                Tốc độ mô phỏng:
              </label>
              <span className="font-mono font-bold text-sky-700 dark:text-cyan-400 tabular-nums">
                {speed.toFixed(1)}x
              </span>
            </div>
            <input
              id="sim-speed"
              type="range"
              min={0.2}
              max={2.5}
              step={0.1}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>

          {/* Experiment-Specific Interactive Parameter Controls */}
          {exp.id === 'g10-atom-model' && (
            <div className="space-y-2 pt-1">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Chọn nguyên tố hóa học:
              </p>
              <div className="grid grid-cols-6 gap-1.5">
                {(['Li', 'C', 'O', 'Na', 'Cl', 'Ca'] as const).map((el) => (
                  <button
                    key={el}
                    type="button"
                    onClick={() => setG10Params((p) => ({ ...p, atomElement: el }))}
                    className={`py-2 rounded-lg text-xs font-mono font-bold border transition-colors ${
                      g10Params.atomElement === el
                        ? 'bg-sky-700 border-sky-700 text-white'
                        : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-sky-500'
                    }`}
                  >
                    {el}
                  </button>
                ))}
              </div>
            </div>
          )}

          {exp.id === 'g10-chemical-bond' && (
            <div className="space-y-2 pt-1">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Chọn loại liên kết mô phỏng:
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    { id: 'nacl', label: 'Ion (NaCl)' },
                    { id: 'h2o', label: 'Có cực (H2O)' },
                    { id: 'cl2', label: 'Không cực (Cl2)' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setG10Params((p) => ({ ...p, bondMode: m.id }));
                      setProgress(0);
                      setIsActive(true);
                    }}
                    className={`px-2 py-2 rounded-lg text-[11px] font-semibold border transition-colors ${
                      g10Params.bondMode === m.id
                        ? 'bg-sky-700 border-sky-700 text-white'
                        : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <ChemText text={m.label} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {exp.id === 'g10-reaction-rate' && (
            <div className="space-y-3 pt-1 p-3 rounded-xl bg-sky-50/60 dark:bg-slate-800/60 border border-sky-200/70 dark:border-slate-700">
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <label htmlFor="hcl-conc" className="font-semibold text-slate-700 dark:text-slate-300">
                    Nồng độ HCl:
                  </label>
                  <span className="font-mono font-bold tabular-nums text-sky-700 dark:text-cyan-300">
                    {g10Params.hclConc.toFixed(1)} M
                  </span>
                </div>
                <input
                  id="hcl-conc"
                  type="range"
                  min={0.5}
                  max={2.0}
                  step={0.5}
                  value={g10Params.hclConc}
                  onChange={(e) => {
                    setG10Params((p) => ({ ...p, hclConc: Number(e.target.value) }));
                    setProgress(0);
                  }}
                  className="w-full accent-sky-600"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <label htmlFor="rate-temp" className="font-semibold text-slate-700 dark:text-slate-300">
                    Nhiệt độ dung dịch:
                  </label>
                  <span className="font-mono font-bold tabular-nums text-sky-700 dark:text-cyan-300">
                    {g10Params.rateTemp} °C
                  </span>
                </div>
                <input
                  id="rate-temp"
                  type="range"
                  min={25}
                  max={60}
                  step={5}
                  value={g10Params.rateTemp}
                  onChange={(e) => {
                    setG10Params((p) => ({ ...p, rateTemp: Number(e.target.value) }));
                    setProgress(0);
                  }}
                  className="w-full accent-sky-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setG10Params((p) => ({ ...p, znPowder: false }));
                    setProgress(0);
                  }}
                  className={`py-1.5 rounded-lg text-xs font-semibold border ${
                    !g10Params.znPowder
                      ? 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-white dark:bg-slate-900 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  Viên Zn nguyên
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setG10Params((p) => ({ ...p, znPowder: true }));
                    setProgress(0);
                  }}
                  className={`py-1.5 rounded-lg text-xs font-semibold border ${
                    g10Params.znPowder
                      ? 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-white dark:bg-slate-900 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  Bột Zn mịn
                </button>
              </div>
            </div>
          )}

          {exp.id === 'g10-enthalpy' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setG10Params((p) => ({ ...p, enthalpyMode: 'exo' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 px-2 rounded-lg text-xs font-semibold border ${
                  g10Params.enthalpyMode === 'exo'
                    ? 'bg-rose-600 border-rose-600 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Tỏa nhiệt (CaO + H₂O)
              </button>
              <button
                type="button"
                onClick={() => {
                  setG10Params((p) => ({ ...p, enthalpyMode: 'endo' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 px-2 rounded-lg text-xs font-semibold border ${
                  g10Params.enthalpyMode === 'endo'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Thu nhiệt (NH₄Cl)
              </button>
            </div>
          )}

          {exp.id === 'g10-halogen' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              {(['NaBr', 'NaI'] as const).map((salt) => (
                <button
                  key={salt}
                  type="button"
                  onClick={() => {
                    setG10Params((p) => ({ ...p, halogenSalt: salt }));
                    setProgress(0);
                    setIsActive(true);
                  }}
                  className={`py-2 rounded-lg text-xs font-semibold border ${
                    g10Params.halogenSalt === salt
                      ? 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {salt === 'NaBr' ? 'Dd NaBr (sinh Br₂)' : 'Dd NaI + Hồ tinh bột'}
                </button>
              ))}
            </div>
          )}

          {exp.id === 'g11-equilibrium' && (
            <div className="space-y-2.5 pt-1 p-3 rounded-xl bg-sky-50/60 dark:bg-slate-800/60 border border-sky-200/70 dark:border-slate-700">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Thay đổi nhiệt độ bể ngâm:
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {([0, 25, 80] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setG11Params((p) => ({ ...p, eqTemp: t }))}
                    className={`py-1.5 rounded-lg text-xs font-bold border ${
                      g11Params.eqTemp === t
                        ? t === 80
                          ? 'bg-rose-600 border-rose-600 text-white'
                          : 'bg-sky-700 border-sky-700 text-white'
                        : 'bg-white dark:bg-slate-900 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {t} °C
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setG11Params((p) => ({ ...p, eqCompressed: !p.eqCompressed }))}
                className={`w-full py-2 rounded-lg text-xs font-semibold border transition-colors ${
                  g11Params.eqCompressed
                    ? 'bg-indigo-700 border-indigo-700 text-white'
                    : 'bg-white dark:bg-slate-900 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                {g11Params.eqCompressed ? 'Đang nén piston (Áp suất P↑) — Nhấn để thả' : 'Nén piston (Tăng áp suất P↑)'}
              </button>
            </div>
          )}

          {exp.id === 'g11-titration' && (
            <div className="space-y-2.5 pt-1 p-3 rounded-xl bg-sky-50/60 dark:bg-slate-800/60 border border-sky-200/70 dark:border-slate-700">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="vol-naoh" className="font-semibold text-slate-700 dark:text-slate-300">
                  Thể tích NaOH 0,10 M:
                </label>
                <span className="font-mono font-bold tabular-nums text-sky-700 dark:text-cyan-300">
                  {g11Params.titrationVol.toFixed(1)} mL · pH = {calcTitrationPh(g11Params.titrationVol).toFixed(2)}
                </span>
              </div>
              <input
                id="vol-naoh"
                type="range"
                min={0}
                max={20}
                step={0.2}
                value={g11Params.titrationVol}
                onChange={(e) =>
                  setG11Params((p) => ({ ...p, titrationVol: Number(e.target.value) }))
                }
                className="w-full accent-pink-500"
              />
              <button
                type="button"
                onClick={() => {
                  setIsActive(false);
                  setG11Params((p) => ({ ...p, titrationVol: 10.2 }));
                }}
                className="w-full py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-sky-200 dark:border-slate-700 text-xs font-semibold text-sky-800 dark:text-cyan-300 hover:border-sky-500"
              >
                Nhảy nhanh tới điểm tương đương (10,2 mL)
              </button>
            </div>
          )}

          {exp.id === 'g11-ammonia' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => setG11Params((p) => ({ ...p, nh3DryLitmus: false }))}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  !g11Params.nh3DryLitmus
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Giấy quỳ tím ẨM
              </button>
              <button
                type="button"
                onClick={() => setG11Params((p) => ({ ...p, nh3DryLitmus: true }))}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  g11Params.nh3DryLitmus
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Giấy quỳ tím KHÔ
              </button>
            </div>
          )}

          {exp.id === 'g11-ethylene-br2' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setG11Params((p) => ({ ...p, alkeneGas: 'C2H4' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  g11Params.alkeneGas === 'C2H4'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Khí C₂H₄ (Alkene)
              </button>
              <button
                type="button"
                onClick={() => {
                  setG11Params((p) => ({ ...p, alkeneGas: 'CH4' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  g11Params.alkeneGas === 'CH4'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Khí CH₄ (Alkane)
              </button>
            </div>
          )}

          {exp.id === 'g12-electrolysis-sol' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setG12Params((p) => ({ ...p, electrolysisSol: 'CuSO4' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  g12Params.electrolysisSol === 'CuSO4'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Dd CuSO₄ (cực trơ)
              </button>
              <button
                type="button"
                onClick={() => {
                  setG12Params((p) => ({ ...p, electrolysisSol: 'NaCl' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  g12Params.electrolysisSol === 'NaCl'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Dd NaCl (màng ngăn)
              </button>
            </div>
          )}

          {exp.id === 'g12-refining-plating' && (
            <div className="space-y-1.5 pt-1">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Chọn chế độ Tinh chế / Mạ 3 Huy chương:
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    { id: 'refine-cu', label: 'Tinh chế Đồng (Cu)' },
                    { id: 'plate-au', label: 'Mạ Huy chương Vàng' },
                    { id: 'plate-ag', label: 'Mạ Huy chương Bạc' },
                    { id: 'plate-cu', label: 'Mạ Huy chương Đồng' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setG12Params((p) => ({ ...p, refiningOrPlating: item.id }));
                      setProgress(0);
                      setIsActive(true);
                    }}
                    className={`py-2 px-2 rounded-lg text-[11px] font-semibold border ${
                      g12Params.refiningOrPlating === item.id
                        ? 'bg-sky-700 border-sky-700 text-white'
                        : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {exp.id === 'g12-ester-glucose' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setG12Params((p) => ({ ...p, organicMode: 'ester' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  g12Params.organicMode === 'ester'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Ester hóa (Ethyl acetate)
              </button>
              <button
                type="button"
                onClick={() => {
                  setG12Params((p) => ({ ...p, organicMode: 'glucose' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  g12Params.organicMode === 'glucose'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Glucose + Cu(OH)₂
              </button>
            </div>
          )}

          {exp.id === 'g10-alkali-water' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              {(['Na', 'K'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setG10Params((p) => ({ ...p, alkaliMetal: m }));
                    setProgress(0);
                    setIsActive(true);
                  }}
                  className={`py-2 rounded-lg text-xs font-semibold border ${
                    g10Params.alkaliMetal === m
                      ? m === 'K'
                        ? 'bg-purple-700 border-purple-700 text-white'
                        : 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {m === 'Na' ? 'Sodium (Na + H₂O)' : 'Potassium (K + H₂O)'}
                </button>
              ))}
            </div>
          )}

          {exp.id === 'g10-halide-h2so4' && (
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              {(['NaCl', 'NaBr', 'NaI'] as const).map((salt) => (
                <button
                  key={salt}
                  type="button"
                  onClick={() => {
                    setG10Params((p) => ({ ...p, halideReduceSalt: salt }));
                    setProgress(0);
                    setIsActive(true);
                  }}
                  className={`py-2 rounded-lg text-xs font-semibold border ${
                    g10Params.halideReduceSalt === salt
                      ? 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {salt} rắn
                </button>
              ))}
            </div>
          )}

          {exp.id === 'g11-h2so4-conc' && (
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              {(
                [
                  { id: 'sugar', label: 'Đường mía' },
                  { id: 'cu-conc', label: 'Cu + đặc, t°' },
                  { id: 'cu-dilute', label: 'Cu + loãng' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setG11Params((p) => ({ ...p, h2so4Target: item.id }));
                    setProgress(0);
                    setIsActive(true);
                  }}
                  className={`py-2 px-1.5 rounded-lg text-[11px] font-semibold border ${
                    g11Params.h2so4Target === item.id
                      ? 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {exp.id === 'g11-alkyne-agno3' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setG11Params((p) => ({ ...p, alkyneGas: 'C2H2' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  g11Params.alkyneGas === 'C2H2'
                    ? 'bg-amber-600 border-amber-600 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Khí C₂H₂ (Alk-1-yne)
              </button>
              <button
                type="button"
                onClick={() => {
                  setG11Params((p) => ({ ...p, alkyneGas: 'C2H4' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  g11Params.alkyneGas === 'C2H4'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Khí C₂H₄ (Alkene)
              </button>
            </div>
          )}

          {exp.id === 'g11-alcohol-phenol' && (
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              {(
                [
                  { id: 'glycerol', label: 'Glycerol' },
                  { id: 'ethanol', label: 'Ethanol' },
                  { id: 'phenol', label: 'Phenol + Br₂' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setG11Params((p) => ({ ...p, alcoholPhenolMode: item.id }));
                    setProgress(0);
                    setIsActive(true);
                  }}
                  className={`py-2 px-1.5 rounded-lg text-[11px] font-semibold border ${
                    g11Params.alcoholPhenolMode === item.id
                      ? 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {exp.id === 'g11-carboxylic-acid' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setG11Params((p) => ({ ...p, acidTestMode: 'caco3' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  g11Params.acidTestMode === 'caco3'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Tác dụng CaCO₃
              </button>
              <button
                type="button"
                onClick={() => {
                  setG11Params((p) => ({ ...p, acidTestMode: 'litmus-zn' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  g11Params.acidTestMode === 'litmus-zn'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Quỳ tím & Kẽm (Zn)
              </button>
            </div>
          )}

          {exp.id === 'g12-saponification-starch' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setG12Params((p) => ({ ...p, sapStarchMode: 'saponification' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  g12Params.sapStarchMode === 'saponification'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Xà phòng hóa Chất béo
              </button>
              <button
                type="button"
                onClick={() => {
                  setG12Params((p) => ({ ...p, sapStarchMode: 'starch-i2' }));
                  setProgress(0);
                  setIsActive(false);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  g12Params.sapStarchMode === 'starch-i2'
                    ? 'bg-indigo-700 border-indigo-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Hồ tinh bột + I₂ (t°)
              </button>
            </div>
          )}

          {exp.id === 'g12-amine-biuret' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setG12Params((p) => ({ ...p, amineBiuretMode: 'aniline-br2' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  g12Params.amineBiuretMode === 'aniline-br2'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Aniline + Nước Br₂
              </button>
              <button
                type="button"
                onClick={() => {
                  setG12Params((p) => ({ ...p, amineBiuretMode: 'biuret' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  g12Params.amineBiuretMode === 'biuret'
                    ? 'bg-purple-700 border-purple-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Màu Biuret (Protein)
              </button>
            </div>
          )}

          {exp.id === 'g12-corrosion-protection' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setG12Params((p) => ({ ...p, corrosionMode: 'fe-cu' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  g12Params.corrosionMode === 'fe-cu'
                    ? 'bg-rose-600 border-rose-600 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Ăn mòn Fe – Cu
              </button>
              <button
                type="button"
                onClick={() => {
                  setG12Params((p) => ({ ...p, corrosionMode: 'zn-ship' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  g12Params.corrosionMode === 'zn-ship'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Bảo vệ vỏ tàu (Zn–Fe)
              </button>
            </div>
          )}

          {exp.id === 'g12-complex-ions' && (
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              {(
                [
                  { id: 'cu-nh3', label: 'Cu²⁺ + NH₃' },
                  { id: 'cu-hcl', label: 'Cu²⁺ + HCl' },
                  { id: 'fe-ions', label: 'Fe²⁺ / Fe³⁺' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setG12Params((p) => ({ ...p, complexMode: item.id }));
                    setProgress(0);
                    setIsActive(true);
                  }}
                  className={`py-2 px-1.5 rounded-lg text-[11px] font-semibold border ${
                    g12Params.complexMode === item.id
                      ? 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {exp.id === 'g10-ionic-conductivity' && (
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              {(
                [
                  { id: 'nacl-aq', label: 'Dd NaCl' },
                  { id: 'nacl-solid', label: 'NaCl rắn' },
                  { id: 'sugar-aq', label: 'Dd Đường' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setG10Params((p) => ({ ...p, conductivitySample: item.id }));
                    setProgress(0);
                    setIsActive(true);
                  }}
                  className={`py-2 px-1.5 rounded-lg text-[11px] font-semibold border ${
                    g10Params.conductivitySample === item.id
                      ? 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {exp.id === 'g10-bleaching-cl2' && (
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              {(
                [
                  { id: 'wet-litmus', label: 'Quỳ tím ẩm' },
                  { id: 'wet-color', label: 'Giấy màu ẩm' },
                  { id: 'dry-color', label: 'Giấy màu khô' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setG10Params((p) => ({ ...p, bleachMode: item.id }));
                    setProgress(0);
                    setIsActive(true);
                  }}
                  className={`py-2 px-1.5 rounded-lg text-[11px] font-semibold border ${
                    g10Params.bleachMode === item.id
                      ? 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {exp.id === 'g11-hydrolysis-salt' && (
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              {(
                [
                  { id: 'Na2CO3', label: 'Na₂CO₃ (Base)' },
                  { id: 'AlCl3', label: 'AlCl₃ (Acid)' },
                  { id: 'NaCl', label: 'NaCl (pH 7)' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setG11Params((p) => ({ ...p, saltHydrolysis: item.id }));
                    setIsActive(true);
                  }}
                  className={`py-2 px-1.5 rounded-lg text-[11px] font-semibold border ${
                    g11Params.saltHydrolysis === item.id
                      ? 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {exp.id === 'g11-so2-properties' && (
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              {(
                [
                  { id: 'br2', label: 'Nước Br₂' },
                  { id: 'kmno4', label: 'Dd KMnO₄' },
                  { id: 'caoh2', label: 'Ca(OH)₂' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setG11Params((p) => ({ ...p, so2Reagent: item.id }));
                    setProgress(0);
                    setIsActive(true);
                  }}
                  className={`py-2 px-1.5 rounded-lg text-[11px] font-semibold border ${
                    g11Params.so2Reagent === item.id
                      ? 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {exp.id === 'g11-arenes-toluene' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              {([25, 80] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setG11Params((p) => ({ ...p, areneTemp: t }));
                    setProgress(0);
                    setIsActive(true);
                  }}
                  className={`py-2 rounded-lg text-xs font-semibold border ${
                    g11Params.areneTemp === t
                      ? t === 80
                        ? 'bg-rose-600 border-rose-600 text-white'
                        : 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {t === 25 ? 'Nhiệt độ thường (25 °C)' : 'Đun cách thủy (80 °C)'}
                </button>
              ))}
            </div>
          )}

          {exp.id === 'g11-iodoform-test' && (
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              {(
                [
                  { id: 'cuo-ethanol', label: 'C₂H₅OH + CuO' },
                  { id: 'iodoform-acetone', label: 'Acetone + I₂' },
                  { id: 'iodoform-propanal', label: 'Propanal + I₂' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setG11Params((p) => ({ ...p, carbonylTestMode: item.id }));
                    setProgress(0);
                    setIsActive(true);
                  }}
                  className={`py-2 px-1.5 rounded-lg text-[11px] font-semibold border ${
                    g11Params.carbonylTestMode === item.id
                      ? 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {exp.id === 'g12-starch-cellulose-hydrolysis' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              {(
                [
                  { id: 'starch', label: 'Hồ tinh bột' },
                  { id: 'saccharose', label: 'Saccharose' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setG12Params((p) => ({ ...p, hydrolysisSubstrate: item.id }));
                    setProgress(0);
                    setIsActive(true);
                  }}
                  className={`py-2 rounded-lg text-xs font-semibold border ${
                    g12Params.hydrolysisSubstrate === item.id
                      ? 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {exp.id === 'g12-protein-coagulation' && (
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              {(
                [
                  { id: 'heat', label: 'Đun nóng (t°)' },
                  { id: 'ethanol', label: 'Ethanol' },
                  { id: 'hno3', label: 'HNO₃ đặc' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setG12Params((p) => ({ ...p, proteinAgent: item.id }));
                    setProgress(0);
                    setIsActive(true);
                  }}
                  className={`py-2 px-1.5 rounded-lg text-[11px] font-semibold border ${
                    g12Params.proteinAgent === item.id
                      ? item.id === 'hno3'
                        ? 'bg-amber-600 border-amber-600 text-white'
                        : 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {exp.id === 'g12-metal-reactivity' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setG12Params((p) => ({ ...p, metalMode: 'fe-cuso4' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  g12Params.metalMode === 'fe-cuso4'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Đinh Fe + CuSO₄
              </button>
              <button
                type="button"
                onClick={() => {
                  setG12Params((p) => ({ ...p, metalMode: 'thermite' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  g12Params.metalMode === 'thermite'
                    ? 'bg-rose-600 border-rose-600 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Nhiệt nhôm (Al + Fe₂O₃)
              </button>
            </div>
          )}

          {exp.id === 'g12-alkali-flame-hardwater' && (
            <div className="space-y-2 pt-1">
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setG12Params((p) => ({ ...p, iaIiaMode: 'flame' }));
                    setProgress(0);
                    setIsActive(true);
                  }}
                  className={`py-2 rounded-lg text-xs font-semibold border ${
                    g12Params.iaIiaMode === 'flame'
                      ? 'bg-amber-600 border-amber-600 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  Thử màu ngọn lửa
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setG12Params((p) => ({ ...p, iaIiaMode: 'hardwater' }));
                    setProgress(0);
                    setIsActive(true);
                  }}
                  className={`py-2 rounded-lg text-xs font-semibold border ${
                    g12Params.iaIiaMode === 'hardwater'
                      ? 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  Làm mềm nước cứng
                </button>
              </div>
              {g12Params.iaIiaMode === 'flame' ? (
                <div className="grid grid-cols-5 gap-1">
                  {(['Li', 'Na', 'K', 'Ca', 'Ba'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setG12Params((p) => ({ ...p, flameMetal: m }))}
                      className={`py-1.5 rounded-lg text-xs font-mono font-bold border ${
                        g12Params.flameMetal === m
                          ? 'bg-slate-900 dark:bg-cyan-600 border-slate-900 text-white'
                          : 'bg-white dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setG12Params((p) => ({ ...p, hardWaterMethod: 'boil' }));
                      setProgress(0);
                      setIsActive(true);
                    }}
                    className={`py-1.5 rounded-lg text-xs font-semibold border ${
                      g12Params.hardWaterMethod === 'boil'
                        ? 'bg-sky-700 border-sky-700 text-white'
                        : 'bg-white dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    Đun sôi (Tạm thời)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setG12Params((p) => ({ ...p, hardWaterMethod: 'soda' }));
                      setProgress(0);
                      setIsActive(true);
                    }}
                    className={`py-1.5 rounded-lg text-xs font-semibold border ${
                      g12Params.hardWaterMethod === 'soda'
                        ? 'bg-sky-700 border-sky-700 text-white'
                        : 'bg-white dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    Thêm Na₂CO₃ (Toàn phần)
                  </button>
                </div>
              )}
            </div>
          )}

          {exp.id === 'g10-hcl-metals' && (
            <div className="grid grid-cols-4 gap-1.5 pt-1">
              {(['Mg', 'Fe', 'Cu', 'CaCO3'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setExtraParams((p) => ({ ...p, hclSample: m }));
                    setProgress(0);
                    setIsActive(true);
                  }}
                  className={`py-2 rounded-lg text-xs font-bold border ${
                    extraParams.hclSample === m
                      ? 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <ChemText text={m} />
                </button>
              ))}
            </div>
          )}

          {exp.id === 'g10-rate-surface-pressure' && (
            <div className="space-y-2 pt-1">
              <div className="grid grid-cols-4 gap-1.5">
                {([20, 30, 40, 50] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setExtraParams((p) => ({ ...p, vantHoffTemp: t }))}
                    className={`py-1.5 rounded-lg text-xs font-bold border ${
                      extraParams.vantHoffTemp === t
                        ? t >= 40
                          ? 'bg-rose-600 border-rose-600 text-white'
                          : 'bg-sky-700 border-sky-700 text-white'
                        : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {t} °C
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setExtraParams((p) => ({ ...p, vantHoffCompressed: !p.vantHoffCompressed }))}
                className={`w-full py-2 rounded-lg text-xs font-semibold border ${
                  extraParams.vantHoffCompressed
                    ? 'bg-indigo-700 border-indigo-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                {extraParams.vantHoffCompressed ? 'Đang nén 2,0 atm — Nhấn để thả piston' : 'Nén piston (Tăng áp suất 2,0 atm)'}
              </button>
            </div>
          )}

          {exp.id === 'g10-iodine-sublimation' && (
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              {(
                [
                  { id: 'sublimation', label: 'Thăng hoa I₂' },
                  { id: 'extract-br2', label: 'Chiết Br₂' },
                  { id: 'extract-i2', label: 'Chiết I₂' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setExtraParams((p) => ({ ...p, iodineMode: item.id }));
                    setProgress(0);
                    setIsActive(true);
                  }}
                  className={`py-2 px-1.5 rounded-lg text-[11px] font-semibold border ${
                    extraParams.iodineMode === item.id
                      ? 'bg-purple-700 border-purple-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {exp.id === 'g11-hno3-copper' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setExtraParams((p) => ({ ...p, hno3Conc: 'conc' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  extraParams.hno3Conc === 'conc'
                    ? 'bg-amber-700 border-amber-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                HNO₃ đặc (Khí NO₂)
              </button>
              <button
                type="button"
                onClick={() => {
                  setExtraParams((p) => ({ ...p, hno3Conc: 'dilute' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  extraParams.hno3Conc === 'dilute'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                HNO₃ loãng (Khí NO)
              </button>
            </div>
          )}

          {exp.id === 'g11-ester-extraction' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setExtraParams((p) => ({ ...p, sepMode: 'extraction' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  extraParams.sepMode === 'extraction'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Phễu chiết lỏng – lỏng
              </button>
              <button
                type="button"
                onClick={() => {
                  setExtraParams((p) => ({ ...p, sepMode: 'distillation' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  extraParams.sepMode === 'distillation'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Chưng cất Ethanol
              </button>
            </div>
          )}

          {exp.id === 'g12-cell-battery-compare' && (
            <div className="grid grid-cols-4 gap-1.5 pt-1">
              {(['Mg-Cu', 'Zn-Cu', 'Fe-Cu', 'Cu-Ag'] as const).map((pair) => (
                <button
                  key={pair}
                  type="button"
                  onClick={() => setExtraParams((p) => ({ ...p, galvaniPair: pair }))}
                  className={`py-2 rounded-lg text-xs font-mono font-bold border ${
                    extraParams.galvaniPair === pair
                      ? 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {pair}
                </button>
              ))}
            </div>
          )}

          {exp.id === 'g12-na2co3-nahco3-thermal' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              {(['NaHCO3', 'Na2CO3'] as const).map((salt) => (
                <button
                  key={salt}
                  type="button"
                  onClick={() => {
                    setExtraParams((p) => ({ ...p, thermalSalt: salt }));
                    setProgress(0);
                    setIsActive(true);
                  }}
                  className={`py-2 rounded-lg text-xs font-semibold border ${
                    extraParams.thermalSalt === salt
                      ? salt === 'NaHCO3'
                        ? 'bg-rose-600 border-rose-600 text-white'
                        : 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <ChemText text={salt === 'NaHCO3' ? 'NaHCO3 (Kém bền)' : 'Na2CO3 (Bền nhiệt)'} />
                </button>
              ))}
            </div>
          )}

          {/* Controls for 18 Expanded Textbook Simulations */}
          {exp.id === 'g10-flame-quantum' && (
            <div className="grid grid-cols-4 gap-1.5 pt-1">
              {(['H', 'Li', 'Na', 'K'] as const).map((el) => (
                <button
                  key={el}
                  type="button"
                  onClick={() => setExpandedParams((p) => ({ ...p, quantumElement: el }))}
                  className={`py-2 rounded-lg text-xs font-mono font-bold border ${
                    expandedParams.quantumElement === el
                      ? 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {el}
                </button>
              ))}
            </div>
          )}

          {exp.id === 'g10-periodic-radius' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => setExpandedParams((p) => ({ ...p, periodicAxis: 'period3' }))}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  expandedParams.periodicAxis === 'period3'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Chu kỳ 3 (Na → Cl)
              </button>
              <button
                type="button"
                onClick={() => setExpandedParams((p) => ({ ...p, periodicAxis: 'group1A' }))}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  expandedParams.periodicAxis === 'group1A'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Nhóm IA (Li → Cs)
              </button>
            </div>
          )}

          {exp.id === 'g10-hydrogen-bond' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => setExpandedParams((p) => ({ ...p, waterState: 'ice0' }))}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  expandedParams.waterState === 'ice0'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Nước đá (0 °C)
              </button>
              <button
                type="button"
                onClick={() => setExpandedParams((p) => ({ ...p, waterState: 'liquid4' }))}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  expandedParams.waterState === 'liquid4'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Nước lỏng (4 °C)
              </button>
            </div>
          )}

          {exp.id === 'g10-calorimeter' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setExpandedParams((p) => ({ ...p, calorimeterReaction: 'neutralize' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  expandedParams.calorimeterReaction === 'neutralize'
                    ? 'bg-rose-600 border-rose-600 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                HCl + NaOH (Tỏa nhiệt)
              </button>
              <button
                type="button"
                onClick={() => {
                  setExpandedParams((p) => ({ ...p, calorimeterReaction: 'endothermic' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  expandedParams.calorimeterReaction === 'endothermic'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                NH₄NO₃ + H₂O (Thu nhiệt)
              </button>
            </div>
          )}

          {exp.id === 'g10-halogen-fe' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setExpandedParams((p) => ({ ...p, ironOxidizer: 'cl2' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  expandedParams.ironOxidizer === 'cl2'
                    ? 'bg-amber-700 border-amber-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Fe + khí Cl₂ (FeCl₃)
              </button>
              <button
                type="button"
                onClick={() => {
                  setExpandedParams((p) => ({ ...p, ironOxidizer: 'hcl' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  expandedParams.ironOxidizer === 'hcl'
                    ? 'bg-emerald-700 border-emerald-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Fe + dd HCl (FeCl₂)
              </button>
            </div>
          )}

          {exp.id === 'g11-lechatelier-fe' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              {(
                [
                  { id: 'equilibrium', label: 'Ban đầu' },
                  { id: 'addFe', label: '+ Thêm FeCl₃' },
                  { id: 'addScn', label: '+ Thêm KSCN' },
                  { id: 'addNaF', label: '+ Thêm NaF (khử Fe³⁺)' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setExpandedParams((p) => ({ ...p, feScnShift: item.id }));
                    setProgress(0);
                    setIsActive(true);
                  }}
                  className={`py-2 px-2 rounded-lg text-[11px] font-semibold border ${
                    expandedParams.feScnShift === item.id
                      ? 'bg-rose-700 border-rose-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {exp.id === 'g11-nh4cl-thermal' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              {(['NH4Cl', 'NH4HCO3'] as const).map((salt) => (
                <button
                  key={salt}
                  type="button"
                  onClick={() => {
                    setExpandedParams((p) => ({ ...p, ammoniumSalt: salt }));
                    setProgress(0);
                    setIsActive(true);
                  }}
                  className={`py-2 rounded-lg text-xs font-semibold border ${
                    expandedParams.ammoniumSalt === salt
                      ? 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <ChemText text={salt === 'NH4Cl' ? 'NH4Cl (Thăng hoa)' : 'NH4HCO3 (Bột nở)'} />
                </button>
              ))}
            </div>
          )}

          {exp.id === 'g11-acid-rain' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              {(['SO2', 'NO2'] as const).map((gas) => (
                <button
                  key={gas}
                  type="button"
                  onClick={() => {
                    setExpandedParams((p) => ({ ...p, acidRainPollutant: gas }));
                    setProgress(0);
                    setIsActive(true);
                  }}
                  className={`py-2 rounded-lg text-xs font-semibold border ${
                    expandedParams.acidRainPollutant === gas
                      ? 'bg-amber-700 border-amber-700 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <ChemText text={gas === 'SO2' ? 'Khí thải SO2 (H2SO4)' : 'Khí thải NO2 (HNO3)'} />
                </button>
              ))}
            </div>
          )}

          {exp.id === 'g11-alkane-halogen' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setExpandedParams((p) => ({ ...p, alkaneUvOn: true }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  expandedParams.alkaneUvOn
                    ? 'bg-purple-700 border-purple-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Chiếu tia UV (Có phản ứng)
              </button>
              <button
                type="button"
                onClick={() => {
                  setExpandedParams((p) => ({ ...p, alkaneUvOn: false }));
                  setProgress(0);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  !expandedParams.alkaneUvOn
                    ? 'bg-slate-800 border-slate-800 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Trong bóng tối (Không PƯ)
              </button>
            </div>
          )}

          {exp.id === 'g11-alcohol-na' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setExpandedParams((p) => ({ ...p, naMedium: 'ethanol' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  expandedParams.naMedium === 'ethanol'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Ethanol khan (Na chìm)
              </button>
              <button
                type="button"
                onClick={() => {
                  setExpandedParams((p) => ({ ...p, naMedium: 'water' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  expandedParams.naMedium === 'water'
                    ? 'bg-pink-600 border-pink-600 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Nước cất (Đối chiếu)
              </button>
            </div>
          )}

          {exp.id === 'g11-fehling-aldehyde' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setExpandedParams((p) => ({ ...p, carbonylSample: 'aldehyde' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  expandedParams.carbonylSample === 'aldehyde'
                    ? 'bg-rose-700 border-rose-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                CH₃CHO (Aldehyde)
              </button>
              <button
                type="button"
                onClick={() => {
                  setExpandedParams((p) => ({ ...p, carbonylSample: 'ketone' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  expandedParams.carbonylSample === 'ketone'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                CH₃COCH₃ (Ketone)
              </button>
            </div>
          )}

          {exp.id === 'g12-cellulose-schweitzer' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setExpandedParams((p) => ({ ...p, celluloseReagent: 'schweitzer' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  expandedParams.celluloseReagent === 'schweitzer'
                    ? 'bg-blue-700 border-blue-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Nước Schweizer
              </button>
              <button
                type="button"
                onClick={() => {
                  setExpandedParams((p) => ({ ...p, celluloseReagent: 'hno3' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  expandedParams.celluloseReagent === 'hno3'
                    ? 'bg-amber-700 border-amber-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                HNO₃ / H₂SO₄ đặc
              </button>
            </div>
          )}

          {exp.id === 'g12-amine-hcl-fecl3' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setExpandedParams((p) => ({ ...p, amineTest: 'hclSmoke' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  expandedParams.amineTest === 'hclSmoke'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                + HCl đặc (Khói trắng)
              </button>
              <button
                type="button"
                onClick={() => {
                  setExpandedParams((p) => ({ ...p, amineTest: 'fecl3' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  expandedParams.amineTest === 'fecl3'
                    ? 'bg-amber-800 border-amber-800 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                + FeCl₃ (Kết tủa nâu đỏ)
              </button>
            </div>
          )}

          {exp.id === 'g12-polymer-vulcanization' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setExpandedParams((p) => ({ ...p, rubberMode: 'raw' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  expandedParams.rubberMode === 'raw'
                    ? 'bg-amber-600 border-amber-600 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Cao su thô (Mạch thẳng)
              </button>
              <button
                type="button"
                onClick={() => {
                  setExpandedParams((p) => ({ ...p, rubberMode: 'vulcanized' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  expandedParams.rubberMode === 'vulcanized'
                    ? 'bg-emerald-700 border-emerald-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Lưu hóa (Cầu –S–S–)
              </button>
            </div>
          )}

          {exp.id === 'g12-cr-color-shift' && (
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              {(
                [
                  { id: 'neutral', label: 'Ban đầu' },
                  { id: 'acid', label: '+ H₂SO₄ (Da cam)' },
                  { id: 'base', label: '+ NaOH (Vàng)' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setExpandedParams((p) => ({ ...p, crPhMode: item.id }));
                    setProgress(0);
                    setIsActive(true);
                  }}
                  className={`py-2 px-1.5 rounded-lg text-[11px] font-semibold border ${
                    expandedParams.crPhMode === item.id
                      ? item.id === 'acid'
                        ? 'bg-orange-600 border-orange-600 text-white'
                        : 'bg-amber-500 border-amber-500 text-white'
                      : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {exp.id === 'g12-ligand-exchange' && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setExpandedParams((p) => ({ ...p, ligandMetal: 'Cu' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  expandedParams.ligandMetal === 'Cu'
                    ? 'bg-sky-700 border-sky-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Phức Cu²⁺ (Lam → Lục)
              </button>
              <button
                type="button"
                onClick={() => {
                  setExpandedParams((p) => ({ ...p, ligandMetal: 'Co' }));
                  setProgress(0);
                  setIsActive(true);
                }}
                className={`py-2 rounded-lg text-xs font-semibold border ${
                  expandedParams.ligandMetal === 'Co'
                    ? 'bg-indigo-700 border-indigo-700 text-white'
                    : 'bg-sky-50/70 dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                Phức Co²⁺ (Hồng → Xanh)
              </button>
            </div>
          )}

          {/* Toggle Labels Button */}
          <button
            type="button"
            onClick={() => setShowLabels((prev) => !prev)}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3.5 rounded-xl border border-sky-200/90 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
          >
            {showLabels ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{showLabels ? 'Ẩn nhãn chú thích' : 'Hiện nhãn chú thích'}</span>
          </button>

          {/* Structured Knowledge Cards (clean all-around hairline border, soft semantic tint) */}
          <div className="space-y-2.5 pt-1">
            {exp.knowledgeCards.map((card, i) => {
              const tone = CARD_TONE_CLASSES[card.tone];
              return (
                <div key={i} className={`p-3.5 rounded-xl border space-y-1.5 ${tone.box}`}>
                  <p className={`text-xs font-bold tracking-tight ${tone.title}`}>
                    <ChemText text={card.title} />
                  </p>
                  {card.lines.map((line, lIdx) => (
                    <p
                      key={lIdx}
                      className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed"
                    >
                      <ChemText text={line} />
                    </p>
                  ))}
                  {card.highlight && (
                    <p className={`text-xs font-bold pt-0.5 leading-relaxed ${tone.highlight}`}>
                      <ChemText text={card.highlight} />
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </aside>
      </div>

      {/* Bottom Row: Safety + Equation Verification + Post-Lab Concept Check */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-6 space-y-4">
          {/* Safety Notice */}
          <div
            className={`p-4 rounded-2xl border flex items-start gap-3 text-xs leading-relaxed ${
              exp.safetyLevel === 'high'
                ? 'bg-rose-50/90 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900 text-rose-900 dark:text-rose-200'
                : 'bg-amber-50/90 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200'
            }`}
          >
            {exp.safetyLevel === 'high' ? (
              <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
            ) : (
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
            )}
            <div>
              <p className="font-bold">
                An toàn phòng thí nghiệm ({exp.safetyLevel === 'high' ? 'Cảnh báo mức cao' : 'Lưu ý thực hành'}):
              </p>
              <p className="mt-1">
                <ChemText text={exp.safetyWarning} />
              </p>
            </div>
          </div>

          {/* Equation Verification */}
          <div className="p-5 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-3">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Thực hành viết Phương trình hóa học (+20 XP)
            </h3>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={equationInput}
                onChange={(e) => setEquationInput(e.target.value)}
                placeholder="Nhập phương trình chính của thí nghiệm..."
                className="flex-1 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-xs text-slate-900 dark:text-white"
              />
              <button
                type="button"
                onClick={verifyEquation}
                className="px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold whitespace-nowrap"
              >
                Kiểm tra PTHH
              </button>
            </div>
            {equationFeedback === 'ok' && (
              <div className="chem-eq text-xs text-emerald-800 dark:text-emerald-300 font-semibold">
                Chính xác! Phương trình chuẩn: <ChemText text={exp.balancedEquation} /> (+20 XP)
              </div>
            )}
            {equationFeedback === 'hint' && (
              <div className="chem-eq text-xs text-amber-800 dark:text-amber-300">
                Gợi ý phương trình chuẩn: <ChemText text={exp.balancedEquation} />
              </div>
            )}
          </div>
        </div>

        {/* Post-Lab Multiple Choice Question */}
        <div className="lg:col-span-6 p-5 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-3">
          <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
            Câu hỏi củng cố sau thí nghiệm (+25 XP)
          </h3>
          <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
            <ChemText text={exp.postLabQuestion.question} />
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {exp.postLabQuestion.options.map((opt, idx) => {
              const chosen = postAnswer === idx;
              const right = idx === exp.postLabQuestion.correctIndex;
              let cls =
                'bg-sky-50/50 dark:bg-slate-800/60 border-sky-200/80 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-sky-500';
              if (postAnswer !== null) {
                if (right) {
                  cls =
                    'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                } else if (chosen) {
                  cls =
                    'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-200';
                }
              }
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={postAnswer !== null}
                  onClick={() => handlePostLabAnswer(idx)}
                  className={`p-3 rounded-xl border text-left text-xs transition-colors ${cls}`}
                >
                  <span className="font-mono font-bold mr-1.5">{String.fromCharCode(65 + idx)}.</span>
                  <ChemText text={opt} />
                </button>
              );
            })}
          </div>
          {postAnswer !== null && (
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
              <strong>Giải thích: </strong>
              <ChemText text={exp.postLabQuestion.explanation} />
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
