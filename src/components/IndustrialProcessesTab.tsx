import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Factory,
  Gauge,
  Leaf,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
} from 'lucide-react';
import {
  INDUSTRIAL_PROCESSES,
  type IndustrialProcess,
  type ProcessStep,
} from '../data/industrialProcesses';
import { ChemText } from './ChemText';

// Unicode subscript converter for SVG chemical labels
const SUB_MAP: Record<string, string> = {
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

function fmtSvgChem(str: string): string {
  return str.replace(/([A-Za-z)])(\d+)/g, (_, p: string, d: string) => {
    return (
      p +
      d
        .split('')
        .map((ch) => SUB_MAP[ch] ?? ch)
        .join('')
    );
  });
}

type VesselVisualKind = 'furnace' | 'compressor' | 'electrolysis' | 'liquid' | 'condenser';

function detectVesselKind(step: ProcessStep): VesselVisualKind {
  const hay = `${step.title} ${step.equipment} ${step.conditions}`.toLowerCase();
  if (hay.includes('điện phân') || hay.includes('cực dương') || hay.includes('anode')) {
    return 'electrolysis';
  }
  if (hay.includes('nén') || hay.includes('lọc') || hay.includes('làm sạch') || hay.includes('tách khí')) {
    return 'compressor';
  }
  if (hay.includes('làm lạnh') || hay.includes('ngưng tụ') || hay.includes('tách') || hay.includes('chưng cất') || hay.includes('pha loãng')) {
    return 'condenser';
  }
  if (hay.includes('hấp thụ') || hay.includes('lên men') || hay.includes('xà phòng') || hay.includes('dung dịch') || hay.includes('kết tủa') || hay.includes('thủy phân')) {
    return 'liquid';
  }
  return 'furnace';
}

function getFeedTag(process: IndustrialProcess): string {
  switch (process.id) {
    case 'haber-bosch':
      return 'N2 + 3H2';
    case 'contact-h2so4':
      return 'S / FeS2 + O2';
    case 'ostwald-hno3':
      return 'NH3 + O2';
    case 'solvay-na2co3':
      return 'NaCl + CaCO3';
    case 'hall-heroult-al':
      return 'Al2O3 + Cryolite';
    case 'blast-furnace-fe':
      return 'Fe2O3 + C + CaCO3';
    case 'chlor-alkali':
      return 'NaCl(aq) + H2O';
    case 'petroleum-refining':
      return 'Dầu thô (CnHm)';
    case 'bio-ethanol':
      return 'Tinh bột + H2O';
    case 'industrial-saponification':
      return 'Chất béo + NaOH';
    default:
      return 'Nguyên liệu';
  }
}

/**
 * Evaluates a point (x, y) at normalized progress t ∈ [0, 1] along a polyline.
 */
function samplePolyline(points: Array<[number, number]>, t: number): [number, number] {
  const clamped = ((t % 1) + 1) % 1;
  const segLens: number[] = [];
  let total = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const l = Math.hypot(points[i + 1][0] - points[i][0], points[i + 1][1] - points[i][1]);
    segLens.push(l);
    total += l;
  }
  let target = clamped * total;
  for (let i = 0; i < segLens.length; i++) {
    if (target <= segLens[i] || i === segLens.length - 1) {
      const frac = segLens[i] > 0 ? target / segLens[i] : 0;
      return [
        points[i][0] + (points[i + 1][0] - points[i][0]) * frac,
        points[i][1] + (points[i + 1][1] - points[i][1]) * frac,
      ];
    }
    target -= segLens[i];
  }
  return points[0];
}

function DynamicProcessDiagram({
  process,
  activeStepIdx,
  onSelectStep,
  phase,
}: {
  process: IndustrialProcess;
  activeStepIdx: number;
  onSelectStep: (idx: number) => void;
  phase: number;
}) {
  const hasRecycle = process.steps.some((s) => s.isRecycleSource);
  const recycleStepIdx = process.steps.findIndex((s) => s.isRecycleSource);

  // Layout geometry inside viewBox 0 0 840 286 (or 236 without recycle)
  const boxW = 144;
  const boxH = 122;
  const startX = 96;
  const gap = 30;
  const topY = 44;
  const pipeY = topY + 60;
  const svgH = hasRecycle ? 276 : 216;

  // Progressive pipe particle colors across the 4 stages
  const pipeColors = ['#38bdf8', '#f59e0b', '#fb7185', '#34d399'];

  // Recycle polyline points (if present)
  const recyclePoints = useMemo<Array<[number, number]>>(() => {
    if (!hasRecycle || recycleStepIdx < 0) return [];
    const fromX = startX + recycleStepIdx * (boxW + gap) + boxW / 2;
    const toIdx = recycleStepIdx > 1 ? 1 : 0;
    const toX = startX + toIdx * (boxW + gap) + boxW / 2;
    const bottomY = topY + boxH + 64;
    return [
      [fromX, topY + boxH + 2],
      [fromX, bottomY],
      [toX, bottomY],
      [toX, topY + boxH + 6],
    ];
  }, [hasRecycle, recycleStepIdx]);

  const feedLabel = fmtSvgChem(getFeedTag(process));
  const productLabel = fmtSvgChem(process.productFormula);

  return (
    <div className="w-full overflow-x-auto no-scrollbar rounded-xl border border-slate-800 bg-slate-950">
      <svg
        viewBox={`0 0 840 ${svgH}`}
        className="w-full min-w-[660px] h-auto select-none block"
        role="img"
        aria-label={`Mô hình động ${process.name}`}
      >
        <defs>
          {/* Subtle technical blueprint grid */}
          <pattern id="plant-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148,163,184,0.08)" strokeWidth="1" />
          </pattern>
          <linearGradient id="hot-glow" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#f97316" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#f59e0b" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="liq-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#0369a1" stopOpacity="0.78" />
          </linearGradient>
          <filter id="particle-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background */}
        <rect x="0" y="0" width="840" height={svgH} fill="#020617" />
        <rect x="0" y="0" width="840" height={svgH} fill="url(#plant-grid)" />

        {/* === LEFT FEEDSTOCK INLET PIPE === */}
        <g>
          <rect x="8" y={pipeY - 26} width="72" height="52" rx="10" fill="#0f172a" stroke="#0284c7" strokeWidth="1.5" />
          <text x="44" y={pipeY - 7} textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">
            ĐẦU VÀO
          </text>
          <text x="44" y={pipeY + 10} textAnchor="middle" fill="#f8fafc" fontSize="9.5" fontWeight="700" fontFamily="monospace">
            {feedLabel.length > 12 ? `${feedLabel.slice(0, 11)}…` : feedLabel}
          </text>

          {/* Pipe casing */}
          <line x1="80" y1={pipeY} x2={startX} y2={pipeY} stroke="#1e293b" strokeWidth="10" strokeLinecap="round" />
          <line x1="80" y1={pipeY} x2={startX} y2={pipeY} stroke="#0284c7" strokeWidth="2.5" strokeOpacity="0.7" />
          {/* Moving inlet particles */}
          {[0, 0.5].map((off) => {
            const p = (phase * 0.9 + off) % 1;
            const cx = 82 + p * (startX - 84);
            return (
              <circle key={`in-${off}`} cx={cx} cy={pipeY} r="3.4" fill="#38bdf8" filter="url(#particle-glow)" />
            );
          })}
        </g>

        {/* === INTER-STAGE ANIMATED PIPES === */}
        {process.steps.slice(0, -1).map((_, idx) => {
          const x1 = startX + idx * (boxW + gap) + boxW;
          const x2 = x1 + gap;
          const color = pipeColors[idx] || '#38bdf8';
          return (
            <g key={`pipe-${idx}`}>
              <line x1={x1} y1={pipeY} x2={x2} y2={pipeY} stroke="#1e293b" strokeWidth="10" />
              <line x1={x1} y1={pipeY} x2={x2} y2={pipeY} stroke={color} strokeWidth="2.4" strokeOpacity="0.55" />
              {/* Arrow head chevron */}
              <polygon
                points={`${x2 - 8},${pipeY - 4.5} ${x2 - 1},${pipeY} ${x2 - 8},${pipeY + 4.5}`}
                fill={color}
                opacity="0.85"
              />
              {/* Flowing droplets */}
              {[0, 0.33, 0.66].map((off) => {
                const t = (phase * 0.85 + off + idx * 0.15) % 1;
                const cx = x1 + 3 + t * (gap - 8);
                return (
                  <circle
                    key={`p-${idx}-${off}`}
                    cx={cx}
                    cy={pipeY}
                    r="3.2"
                    fill={color}
                    filter="url(#particle-glow)"
                  />
                );
              })}
            </g>
          );
        })}

        {/* === RIGHT PRODUCT OUTLET PIPE & STORAGE DRUM === */}
        {(() => {
          const lastRight = startX + (process.steps.length - 1) * (boxW + gap) + boxW;
          const tankX = lastRight + 26;
          return (
            <g>
              <line x1={lastRight} y1={pipeY} x2={tankX} y2={pipeY} stroke="#1e293b" strokeWidth="10" />
              <line x1={lastRight} y1={pipeY} x2={tankX} y2={pipeY} stroke="#10b981" strokeWidth="2.5" strokeOpacity="0.7" />
              {[0, 0.5].map((off) => {
                const p = (phase * 0.9 + off) % 1;
                const cx = lastRight + 2 + p * (tankX - lastRight - 4);
                return (
                  <circle key={`out-${off}`} cx={cx} cy={pipeY} r="3.4" fill="#34d399" filter="url(#particle-glow)" />
                );
              })}

              {/* Product Tank */}
              <rect
                x={tankX}
                y={pipeY - 30}
                width="62"
                height="60"
                rx="12"
                fill="#064e3b"
                fillOpacity="0.6"
                stroke="#10b981"
                strokeWidth="1.8"
              />
              {/* Animated tank liquid level */}
              <rect
                x={tankX + 4}
                y={pipeY + 4 - Math.sin(phase * Math.PI * 2) * 3}
                width="54"
                height={22 + Math.sin(phase * Math.PI * 2) * 3}
                rx="6"
                fill="#10b981"
                fillOpacity="0.32"
              />
              <text x={tankX + 31} y={pipeY - 10} textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontWeight="700">
                SẢN PHẨM
              </text>
              <text
                x={tankX + 31}
                y={pipeY + 9}
                textAnchor="middle"
                fill="#ffffff"
                fontSize={productLabel.length > 7 ? '9' : '11.5'}
                fontWeight="800"
                fontFamily="monospace"
              >
                {productLabel}
              </text>
            </g>
          );
        })()}

        {/* === ANIMATED CLOSED-LOOP RECYCLE PIPE === */}
        {hasRecycle && recyclePoints.length === 4 && (
          <g>
            {/* Outer pipe casing */}
            <path
              d={`M ${recyclePoints[0][0]} ${recyclePoints[0][1]} L ${recyclePoints[1][0]} ${recyclePoints[1][1]} L ${recyclePoints[2][0]} ${recyclePoints[2][1]} L ${recyclePoints[3][0]} ${recyclePoints[3][1]}`}
              fill="none"
              stroke="#064e3b"
              strokeWidth="9"
              strokeLinejoin="round"
            />
            <path
              d={`M ${recyclePoints[0][0]} ${recyclePoints[0][1]} L ${recyclePoints[1][0]} ${recyclePoints[1][1]} L ${recyclePoints[2][0]} ${recyclePoints[2][1]} L ${recyclePoints[3][0]} ${recyclePoints[3][1]}`}
              fill="none"
              stroke="#10b981"
              strokeWidth="2.2"
              strokeDasharray="7 5"
              strokeDashoffset={-phase * 48}
              strokeLinejoin="round"
            />
            {/* Arrow into target reactor */}
            <polygon
              points={`${recyclePoints[3][0] - 5},${recyclePoints[3][1] + 7} ${recyclePoints[3][0]},${recyclePoints[3][1] - 2} ${recyclePoints[3][0] + 5},${recyclePoints[3][1] + 7}`}
              fill="#34d399"
            />

            {/* Continuously moving green recycle particles */}
            {[0, 0.2, 0.4, 0.6, 0.8].map((off) => {
              const [rx, ry] = samplePolyline(recyclePoints, phase * 0.45 + off);
              return (
                <circle
                  key={`rec-${off}`}
                  cx={rx}
                  cy={ry}
                  r="3.5"
                  fill="#34d399"
                  filter="url(#particle-glow)"
                />
              );
            })}

            {/* Recycle pump & label badge */}
            {(() => {
              const midX = (recyclePoints[1][0] + recyclePoints[2][0]) / 2;
              const midY = recyclePoints[1][1];
              const rotDeg = (phase * 360) % 360;
              return (
                <g>
                  <rect
                    x={midX - 122}
                    y={midY - 14}
                    width="244"
                    height="28"
                    rx="8"
                    fill="#022c22"
                    stroke="#10b981"
                    strokeWidth="1.4"
                  />
                  {/* Spinning impeller wheel */}
                  <g transform={`translate(${midX - 103}, ${midY}) rotate(${rotDeg})`}>
                    <circle r="7" fill="none" stroke="#34d399" strokeWidth="1.3" />
                    <line x1="-5" y1="0" x2="5" y2="0" stroke="#6ee7b7" strokeWidth="1.5" />
                    <line x1="0" y1="-5" x2="0" y2="5" stroke="#6ee7b7" strokeWidth="1.5" />
                  </g>
                  <text
                    x={midX + 8}
                    y={midY + 4}
                    textAnchor="middle"
                    fill="#a7f3d0"
                    fontSize="10.5"
                    fontWeight="700"
                  >
                    {fmtSvgChem(process.steps[recycleStepIdx]?.recycleLabel || 'Tuần hoàn nguyên liệu dư')}
                  </text>
                </g>
              );
            })()}
          </g>
        )}

        {/* === 4 INTERACTIVE ANIMATED REACTOR STAGES === */}
        {process.steps.map((step, idx) => {
          const x = startX + idx * (boxW + gap);
          const active = idx === activeStepIdx;
          const kind = detectVesselKind(step);
          const cleanTitle = step.title.replace(/^\d+\.\s*/, '');
          const shortTitle = cleanTitle.length > 20 ? `${cleanTitle.slice(0, 19)}…` : cleanTitle;
          const shortEquip = step.equipment.length > 21 ? `${step.equipment.slice(0, 20)}…` : step.equipment;

          // Inner live chamber area inside each card
          const chX = x + 12;
          const chY = topY + 42;
          const chW = boxW - 24;
          const chH = 54;

          return (
            <g
              key={step.id}
              onClick={() => onSelectStep(idx)}
              className="cursor-pointer"
            >
              {/* Active subtle halo */}
              {active && (
                <rect
                  x={x - 3}
                  y={topY - 3}
                  width={boxW + 6}
                  height={boxH + 6}
                  rx="15"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  strokeOpacity={0.55 + Math.sin(phase * Math.PI * 2) * 0.3}
                />
              )}

              {/* Reactor Unit Card */}
              <rect
                x={x}
                y={topY}
                width={boxW}
                height={boxH}
                rx="12"
                fill={active ? '#0c2744' : '#0f172a'}
                stroke={active ? '#38bdf8' : '#334155'}
                strokeWidth={active ? '2.2' : '1.4'}
              />

              {/* Step Number Tag */}
              <rect
                x={x + 10}
                y={topY - 12}
                width="62"
                height="20"
                rx="6"
                fill={active ? '#38bdf8' : '#1e293b'}
                stroke={active ? '#7dd3fc' : '#475569'}
                strokeWidth="1"
              />
              <text
                x={x + 41}
                y={topY + 1.5}
                textAnchor="middle"
                fill={active ? '#020617' : '#cbd5e1'}
                fontSize="9.5"
                fontWeight="800"
              >
                Giai đoạn {idx + 1}
              </text>

              {/* Stage Title */}
              <text
                x={x + boxW / 2}
                y={topY + 28}
                textAnchor="middle"
                fill="#f8fafc"
                fontSize="10.8"
                fontWeight="700"
              >
                {shortTitle}
              </text>

              {/* === LIVE ANIMATED REACTOR CHAMBER === */}
              <g>
                <rect
                  x={chX}
                  y={chY}
                  width={chW}
                  height={chH}
                  rx="8"
                  fill="#020617"
                  stroke={active ? '#0284c7' : '#1e293b'}
                  strokeWidth="1.2"
                />

                {/* Visual 1: Thermal Furnace / Catalytic Tower */}
                {kind === 'furnace' && (
                  <g>
                    <rect x={chX + 2} y={chY + 4} width={chW - 4} height={chH - 6} rx="6" fill="url(#hot-glow)" />
                    {/* Catalyst bed trays */}
                    <line x1={chX + 12} y1={chY + 18} x2={chX + chW - 12} y2={chY + 18} stroke="#fbbf24" strokeWidth="2" strokeDasharray="4 3" opacity="0.7" />
                    <line x1={chX + 12} y1={chY + 32} x2={chX + chW - 12} y2={chY + 32} stroke="#f97316" strokeWidth="2" strokeDasharray="4 3" opacity="0.7" />
                    {/* Flickering flame / glowing reaction sparks */}
                    {[0, 1, 2, 3].map((k) => {
                      const rise = (phase * 1.1 + k * 0.25) % 1;
                      const px = chX + 20 + k * 26 + Math.sin((phase + k) * 6) * 4;
                      const py = chY + chH - 8 - rise * (chH - 16);
                      return (
                        <circle
                          key={k}
                          cx={px}
                          cy={py}
                          r={3.2 - rise * 1.6}
                          fill={rise < 0.5 ? '#fb923c' : '#fde047'}
                          opacity={1 - rise * 0.75}
                        />
                      );
                    })}
                    {/* Bottom burner glow */}
                    <ellipse
                      cx={chX + chW / 2}
                      cy={chY + chH - 5}
                      rx={30 + Math.sin(phase * Math.PI * 4) * 5}
                      ry="4.5"
                      fill="#f97316"
                      opacity="0.75"
                    />
                  </g>
                )}

                {/* Visual 2: Compressor / Gas Purifier Turbine */}
                {kind === 'compressor' && (
                  <g>
                    {/* Dual spinning impellers */}
                    {[chX + 36, chX + chW - 36].map((cx, ci) => {
                      const deg = ((phase * 280) * (ci === 0 ? 1 : -1)) % 360;
                      return (
                        <g key={ci} transform={`translate(${cx}, ${chY + chH / 2}) rotate(${deg})`}>
                          <circle r="15" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeOpacity="0.65" />
                          <line x1="-12" y1="0" x2="12" y2="0" stroke="#7dd3fc" strokeWidth="2.2" strokeLinecap="round" />
                          <line x1="0" y1="-12" x2="0" y2="12" stroke="#7dd3fc" strokeWidth="2.2" strokeLinecap="round" />
                          <circle r="3.5" fill="#0284c7" />
                        </g>
                      );
                    })}
                    {/* High-pressure stream streaks */}
                    {[0, 0.5].map((off) => {
                      const sx = chX + 10 + ((phase * 1.4 + off) % 1) * (chW - 24);
                      return (
                        <line
                          key={off}
                          x1={sx}
                          y1={chY + 12}
                          x2={sx + 10}
                          y2={chY + 12}
                          stroke="#38bdf8"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          opacity="0.75"
                        />
                      );
                    })}
                  </g>
                )}

                {/* Visual 3: Electrolysis Cell (Hall-Heroult / Chlor-Alkali) */}
                {kind === 'electrolysis' && (
                  <g>
                    {/* Electrolyte solution */}
                    <rect x={chX + 2} y={chY + 16} width={chW - 4} height={chH - 18} rx="6" fill="url(#liq-fill)" />
                    {/* Cathode (-) and Anode (+) electrodes */}
                    <rect x={chX + 24} y={chY + 6} width="10" height="36" rx="2" fill="#94a3b8" />
                    <rect x={chX + chW - 34} y={chY + 6} width="10" height="36" rx="2" fill="#f59e0b" />
                    <text x={chX + 29} y={chY + 15} textAnchor="middle" fill="#020617" fontSize="9" fontWeight="900">−</text>
                    <text x={chX + chW - 29} y={chY + 15} textAnchor="middle" fill="#020617" fontSize="9" fontWeight="900">+</text>
                    {/* Membrane divider */}
                    <line x1={chX + chW / 2} y1={chY + 16} x2={chX + chW / 2} y2={chY + chH - 3} stroke="#e2e8f0" strokeWidth="1.4" strokeDasharray="3 2" opacity="0.6" />
                    {/* Rising electrode gas bubbles */}
                    {[0, 0.35, 0.7].map((off) => {
                      const rise = (phase * 1.2 + off) % 1;
                      const by = chY + chH - 8 - rise * 30;
                      return (
                        <g key={off}>
                          <circle cx={chX + 22 + off * 14} cy={by} r="2.3" fill="#e0f2fe" opacity={1 - rise * 0.7} />
                          <circle cx={chX + chW - 36 + off * 14} cy={by} r="2.3" fill="#bbf7d0" opacity={1 - rise * 0.7} />
                        </g>
                      );
                    })}
                  </g>
                )}

                {/* Visual 4: Liquid Absorption / Fermentation / Saponification Tank */}
                {kind === 'liquid' && (
                  <g>
                    {/* Animated wavy liquid fill */}
                    {(() => {
                      const wave = Math.sin(phase * Math.PI * 2) * 3;
                      const ly = chY + 20;
                      return (
                        <path
                          d={`M ${chX + 2} ${ly} Q ${chX + chW * 0.35} ${ly - wave} ${chX + chW * 0.55} ${ly} T ${chX + chW - 2} ${ly} L ${chX + chW - 2} ${chY + chH - 2} L ${chX + 2} ${chY + chH - 2} Z`}
                          fill="url(#liq-fill)"
                        />
                      );
                    })()}
                    {/* Rising absorption / fermentation bubbles */}
                    {[0, 0.25, 0.5, 0.75].map((off, bi) => {
                      const rise = (phase * 0.95 + off) % 1;
                      const bx = chX + 22 + bi * 24 + Math.sin((phase + off) * 7) * 3;
                      const by = chY + chH - 6 - rise * 30;
                      return (
                        <circle
                          key={off}
                          cx={bx}
                          cy={by}
                          r={2.5}
                          fill="#bae6fd"
                          opacity={0.95 - rise * 0.7}
                        />
                      );
                    })}
                  </g>
                )}

                {/* Visual 5: Condenser / Cooling Coil / Distillation Column */}
                {kind === 'condenser' && (
                  <g>
                    {/* Cooling serpentine coil */}
                    <path
                      d={`M ${chX + 16} ${chY + 12} L ${chX + chW - 16} ${chY + 12} L ${chX + 16} ${chY + 22} L ${chX + chW - 16} ${chY + 22}`}
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity="0.8"
                    />
                    {/* Falling condensed droplets */}
                    {[0, 0.33, 0.66].map((off, di) => {
                      const fall = (phase * 1.15 + off) % 1;
                      const dx = chX + 30 + di * 30;
                      const dy = chY + 24 + fall * 22;
                      return (
                        <circle
                          key={off}
                          cx={dx}
                          cy={dy}
                          r="2.6"
                          fill="#34d399"
                          opacity={1 - fall * 0.6}
                        />
                      );
                    })}
                    {/* Liquid collection pool at bottom */}
                    <rect
                      x={chX + 3}
                      y={chY + chH - 12}
                      width={chW - 6}
                      height="10"
                      rx="4"
                      fill="#10b981"
                      fillOpacity="0.45"
                    />
                  </g>
                )}
              </g>

              {/* Equipment Subtitle */}
              <text
                x={x + boxW / 2}
                y={topY + 112}
                textAnchor="middle"
                fill={active ? '#7dd3fc' : '#94a3b8'}
                fontSize="9.3"
                fontWeight="600"
              >
                {shortEquip}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function IndustrialProcessesTab() {
  const [gradeFilter, setGradeFilter] = useState<'all' | 11 | 12>('all');
  const [selectedId, setSelectedId] = useState<string>(INDUSTRIAL_PROCESSES[0].id);
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  // Dynamic simulation state
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [speed, setSpeed] = useState<0.5 | 1 | 2>(1);
  const [autoCycleSteps, setAutoCycleSteps] = useState<boolean>(false);
  const [phase, setPhase] = useState<number>(0);
  const lastStepSwitchRef = useRef<number>(0);

  const filtered = useMemo(
    () =>
      gradeFilter === 'all'
        ? INDUSTRIAL_PROCESSES
        : INDUSTRIAL_PROCESSES.filter((p) => p.grade === gradeFilter),
    [gradeFilter]
  );

  const activeProcess = useMemo(
    () => filtered.find((p) => p.id === selectedId) || filtered[0] || INDUSTRIAL_PROCESSES[0],
    [filtered, selectedId]
  );

  const safeStepIdx = Math.min(activeStepIdx, Math.max(0, activeProcess.steps.length - 1));
  const currentStep = activeProcess.steps[safeStepIdx];

  // Smooth continuous rAF animation loop for flow particles, flames, bubbles, impellers & recycle stream
  useEffect(() => {
    if (!isRunning) return;
    let rafId = 0;
    let lastTs = performance.now();
    lastStepSwitchRef.current = lastTs;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setPhase((prev) => (prev + dt * 0.42 * speed) % 1000);

      if (autoCycleSteps && now - lastStepSwitchRef.current >= 3200 / speed) {
        lastStepSwitchRef.current = now;
        setActiveStepIdx((prev) => (prev + 1) % activeProcess.steps.length);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isRunning, speed, autoCycleSteps, activeProcess.steps.length]);

  const handleSelectProcess = (id: string) => {
    setSelectedId(id);
    setActiveStepIdx(0);
    setPhase(0);
  };

  const currentIdx = filtered.findIndex((p) => p.id === activeProcess.id);
  const stepProcess = (delta: number) => {
    if (filtered.length <= 1) return;
    const next = filtered[(currentIdx + delta + filtered.length) % filtered.length];
    if (next) handleSelectProcess(next.id);
  };

  return (
    <div className="space-y-5">
      {/* Header & Grade Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Factory className="w-5 h-5 text-sky-700 dark:text-cyan-400 shrink-0" />
            <span>Mô hình động Chu trình sản xuất Công nghiệp ({INDUSTRIAL_PROCESSES.length} quy trình)</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Quan sát trực quan dòng nguyên liệu, thiết bị phản ứng, vòng tuần hoàn hoạt động liên tục và bấm vào từng giai đoạn để xem chi tiết.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-sky-100/75 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 self-start sm:self-auto shrink-0">
          {(['all', 11, 12] as const).map((g) => (
            <button
              key={String(g)}
              type="button"
              onClick={() => {
                setGradeFilter(g);
                setActiveStepIdx(0);
              }}
              className={`min-h-[38px] sm:min-h-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                gradeFilter === g
                  ? 'bg-sky-700 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {g === 'all' ? 'Tất cả' : `Hóa học ${g}`}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Compact Process Selector */}
      <div className="lg:hidden flex items-center gap-2">
        <button
          type="button"
          aria-label="Quy trình trước"
          onClick={() => stepProcess(-1)}
          className="w-11 h-11 shrink-0 rounded-xl border border-sky-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-700 dark:text-slate-200"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <select
          aria-label="Chọn chu trình sản xuất"
          value={activeProcess.id}
          onChange={(e) => handleSelectProcess(e.target.value)}
          className="flex-1 min-w-0 h-11 rounded-xl border border-sky-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-xs font-semibold text-slate-900 dark:text-white"
        >
          {filtered.map((p, i) => (
            <option key={p.id} value={p.id}>
              {i + 1}. {p.shortName} (Lớp {p.grade})
            </option>
          ))}
        </select>
        <button
          type="button"
          aria-label="Quy trình tiếp theo"
          onClick={() => stepProcess(1)}
          className="w-11 h-11 shrink-0 rounded-xl border border-sky-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-700 dark:text-slate-200"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Main Responsive Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-20 space-y-2 max-h-[calc(100vh-6rem)] overflow-y-auto pr-1">
          {filtered.map((proc, idx) => {
            const active = proc.id === activeProcess.id;
            return (
              <button
                key={proc.id}
                type="button"
                onClick={() => handleSelectProcess(proc.id)}
                className={`w-full p-3.5 rounded-xl border text-left transition-colors ${
                  active
                    ? 'bg-sky-700 text-white border-sky-700 shadow-xs'
                    : 'bg-white/95 dark:bg-slate-900 border-sky-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500'
                }`}
              >
                <div className={`text-[11px] font-medium ${active ? 'text-cyan-200' : 'text-slate-500 dark:text-slate-400'}`}>
                  {idx + 1}. Hóa học {proc.grade} · {proc.sector}
                </div>
                <div className="font-display text-sm font-bold mt-0.5">
                  <ChemText text={proc.shortName} />
                </div>
                <div className={`text-[11px] font-mono mt-1 ${active ? 'text-sky-100' : 'text-sky-700 dark:text-cyan-400'}`}>
                  Sản phẩm: <ChemText text={proc.productFormula} />
                </div>
              </button>
            );
          })}
        </aside>

        {/* Right Animated Simulator + Stage Inspector */}
        <div className="lg:col-span-8 space-y-4">
          <div className="p-4 sm:p-6 rounded-2xl bg-white/95 dark:bg-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-2xs space-y-4">
            {/* Process Title & Overview */}
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-sky-700 dark:text-cyan-400">
                Hóa học lớp {activeProcess.grade} · {activeProcess.sector}
              </p>
              <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                <ChemText text={activeProcess.name} />
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                <ChemText text={activeProcess.overview} />
              </p>
            </div>

            {/* Overall Equation */}
            <div className="px-4 py-3 rounded-xl bg-sky-50/80 dark:bg-slate-800/80 border border-sky-200/80 dark:border-slate-700 chem-eq text-xs sm:text-sm font-bold text-sky-950 dark:text-cyan-200">
              <span className="font-sans text-[11px] font-semibold text-sky-700 dark:text-cyan-400 mr-2">
                Sơ đồ tổng quát:
              </span>
              <ChemText text={activeProcess.overallEquation} />
            </div>

            {/* Dynamic Simulation Controls + Animated Diagram */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIsRunning((r) => !r)}
                    className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      isRunning
                        ? 'bg-sky-700 hover:bg-sky-800 text-white'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    }`}
                  >
                    {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{isRunning ? 'Tạm dừng' : 'Chạy mô hình'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAutoCycleSteps((v) => !v)}
                    className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                      autoCycleSteps
                        ? 'bg-cyan-50 dark:bg-cyan-950/60 border-cyan-500 text-cyan-800 dark:text-cyan-300'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-sky-400'
                    }`}
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${autoCycleSteps && isRunning ? 'animate-spin' : ''}`} />
                    <span>{autoCycleSteps ? 'Đang tự chuyển bước' : 'Tự chuyển bước'}</span>
                  </button>

                  <button
                    type="button"
                    aria-label="Đặt lại mô phỏng"
                    onClick={() => {
                      setActiveStepIdx(0);
                      setPhase(0);
                      setIsRunning(true);
                    }}
                    className="min-h-[38px] px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1 text-xs font-semibold"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Đặt lại</span>
                  </button>
                </div>

                {/* Speed Selector */}
                <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px]">
                  <Gauge className="w-3.5 h-3.5 text-slate-500 ml-1.5 mr-0.5" />
                  {([0.5, 1, 2] as const).map((spd) => (
                    <button
                      key={spd}
                      type="button"
                      onClick={() => setSpeed(spd)}
                      className={`px-2 py-1 rounded-md font-mono font-bold transition-colors ${
                        speed === spd
                          ? 'bg-sky-700 text-white'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {spd}×
                    </button>
                  ))}
                </div>
              </div>

              <DynamicProcessDiagram
                process={activeProcess}
                activeStepIdx={safeStepIdx}
                onSelectStep={(idx) => {
                  setActiveStepIdx(idx);
                  setAutoCycleSteps(false);
                }}
                phase={phase}
              />

              <p className="md:hidden text-[11px] text-sky-700 dark:text-cyan-400 text-right">
                Vuốt ngang sơ đồ để xem toàn bộ dây chuyền →
              </p>
            </div>

            {/* Selected Stage Detail Card */}
            {currentStep && (
              <div className="rounded-xl bg-sky-50/60 dark:bg-slate-800/60 border border-sky-200 dark:border-slate-700 p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-semibold text-sky-700 dark:text-cyan-400">
                      Chi tiết giai đoạn {safeStepIdx + 1} / {activeProcess.steps.length} · Thiết bị: {currentStep.equipment}
                    </p>
                    <h4 className="font-display text-base font-bold text-slate-900 dark:text-white mt-0.5">
                      <ChemText text={currentStep.title} />
                    </h4>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={safeStepIdx === 0}
                      onClick={() => {
                        setAutoCycleSteps(false);
                        setActiveStepIdx((i) => Math.max(0, i - 1));
                      }}
                      className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40"
                    >
                      ← Trước
                    </button>
                    <button
                      type="button"
                      disabled={safeStepIdx >= activeProcess.steps.length - 1}
                      onClick={() => {
                        setAutoCycleSteps(false);
                        setActiveStepIdx((i) => Math.min(activeProcess.steps.length - 1, i + 1));
                      }}
                      className="min-h-[38px] px-3 py-1.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-xs font-semibold text-white disabled:opacity-40"
                    >
                      Bước tiếp →
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-700 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-white">Điều kiện vận hành: </strong>
                  <ChemText text={currentStep.conditions} />
                </p>

                <div className="px-3.5 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-sky-200/80 dark:border-slate-700 chem-eq text-xs font-bold text-sky-900 dark:text-cyan-300">
                  <ChemText text={currentStep.equation} />
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <ChemText text={currentStep.detail} />
                </p>
              </div>
            )}

            {/* Inputs / Outputs + Recycle / Sustainability Notes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <p className="text-xs font-bold text-slate-900 dark:text-white">Nguyên liệu đầu vào</p>
                <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
                  {activeProcess.rawMaterials.map((m) => (
                    <li key={m}>
                      <ChemText text={m} />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <p className="text-xs font-bold text-slate-900 dark:text-white">Sản phẩm thu được</p>
                <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
                  {activeProcess.finalProducts.map((p) => (
                    <li key={p}>
                      <ChemText text={p} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {activeProcess.recycleNote && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-50/75 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200">
                <RefreshCw className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong>Vòng tuần hoàn nguyên liệu: </strong>
                  <ChemText text={activeProcess.recycleNote} />
                </div>
              </div>
            )}

            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/70 text-xs text-amber-950 dark:text-amber-200">
              <Leaf className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong>Tối ưu hiệu suất & Môi trường: </strong>
                <ChemText text={activeProcess.envAndEfficiency} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
