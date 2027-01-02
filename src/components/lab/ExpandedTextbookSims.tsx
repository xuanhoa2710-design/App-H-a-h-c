import React from 'react';

export interface ExpandedLabSimParams {
  // Grade 10
  quantumElement: 'H' | 'Li' | 'Na' | 'K';
  periodicAxis: 'period3' | 'group1A';
  waterState: 'ice0' | 'liquid4';
  calorimeterReaction: 'neutralize' | 'endothermic';
  ironOxidizer: 'cl2' | 'hcl';
  // Grade 11
  feScnShift: 'equilibrium' | 'addFe' | 'addScn' | 'addNaF';
  ammoniumSalt: 'NH4Cl' | 'NH4HCO3';
  acidRainPollutant: 'SO2' | 'NO2';
  alkaneUvOn: boolean;
  naMedium: 'ethanol' | 'water';
  carbonylSample: 'aldehyde' | 'ketone';
  // Grade 12
  celluloseReagent: 'schweitzer' | 'hno3';
  amineTest: 'hclSmoke' | 'fecl3';
  rubberMode: 'raw' | 'vulcanized';
  crPhMode: 'neutral' | 'acid' | 'base';
  ligandMetal: 'Cu' | 'Co';
}

interface Props {
  simId: string;
  phase: number;
  progress: number;
  isActive: boolean;
  showLabels: boolean;
  params: ExpandedLabSimParams;
}

const QUANTUM_ELEMENTS: Record<
  ExpandedLabSimParams['quantumElement'],
  { name: string; color: string; lines: { x: number; c: string; nm: string }[]; jumpText: string }
> = {
  H: {
    name: 'Hydrogen (Z=1)',
    color: '#ef4444',
    lines: [
      { x: 430, c: '#7c3aed', nm: '410' },
      { x: 465, c: '#3b82f6', nm: '434' },
      { x: 505, c: '#06b6d4', nm: '486' },
      { x: 575, c: '#ef4444', nm: '656 nm' },
    ],
    jumpText: 'Dãy Balmer: n=3 → n=2 phát vạch đỏ 656 nm',
  },
  Li: {
    name: 'Lithium (Z=3)',
    color: '#e11d48',
    lines: [
      { x: 482, c: '#38bdf8', nm: '460' },
      { x: 550, c: '#f97316', nm: '610' },
      { x: 585, c: '#e11d48', nm: '671 nm' },
    ],
    jumpText: 'Phát xạ đỏ son đặc trưng λ = 671 nm',
  },
  Na: {
    name: 'Sodium (Z=11)',
    color: '#f59e0b',
    lines: [
      { x: 540, c: '#eab308', nm: '589,0' },
      { x: 548, c: '#f59e0b', nm: '589,6 nm' },
    ],
    jumpText: 'Vạch kép vàng rực λ = 589 nm (đèn đường Na)',
  },
  K: {
    name: 'Potassium (Z=19)',
    color: '#a855f7',
    lines: [
      { x: 424, c: '#9333ea', nm: '404' },
      { x: 598, c: '#be123c', nm: '766 nm' },
    ],
    jumpText: 'Vạch tím 404 nm & đỏ thẫm 766 nm',
  },
};

export function ExpandedLabSimStage({ simId, phase, progress, isActive, showLabels, params }: Props) {
  const prog = isActive ? Math.min(1, progress * 1.15) : 0;

  // =========================================================================
  // 16 (G10): Quang phổ vạch & Bước nhảy Bohr
  // =========================================================================
  if (simId === 'g10-flame-quantum') {
    const el = QUANTUM_ELEMENTS[params.quantumElement];
    const t = isActive ? (phase * 0.55) % 1 : 0;
    const falling = t > 0.45;
    const eRadius = falling ? 94 - ((t - 0.45) / 0.55) * 38 : 56 + (t / 0.45) * 38;
    const angle = phase * 2.2;
    const ex = 165 + Math.cos(angle) * eRadius;
    const ey = 185 + Math.sin(angle) * eRadius;
    const photonX = 255 + (falling ? ((t - 0.45) / 0.55) * 120 : 0);

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Bohr Orbits */}
        <circle cx="165" cy="185" r="24" fill="#ef4444" fillOpacity="0.16" stroke="#ef4444" strokeWidth="2" />
        <text x="165" y="190" textAnchor="middle" fontSize="13" fontWeight="800" fill="#dc2626">
          +{params.quantumElement}
        </text>
        {[40, 56, 75, 94].map((r, i) => (
          <g key={r}>
            <circle cx="165" cy="185" r={r} fill="none" stroke="#94a3b8" strokeDasharray={i === 3 ? '5 4' : undefined} strokeWidth="1.4" />
            {showLabels && (
              <text x={165 + r + 3} y="180" fontSize="9.5" fill="#64748b" fontWeight="700">
                n={i + 1}
              </text>
            )}
          </g>
        ))}

        {/* Electron */}
        <circle cx={ex} cy={ey} r="7" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
        <text x={ex} y={ey + 3} textAnchor="middle" fontSize="9" fontWeight="800" fill="#ffffff">
          e⁻
        </text>

        {/* Emitted Photon Wave */}
        {isActive && falling && (
          <g>
            <path
              d={`M ${photonX} 185 Q ${photonX + 10} 171 ${photonX + 20} 185 T ${photonX + 40} 185 T ${photonX + 60} 185`}
              fill="none"
              stroke={el.color}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <polygon points={`${photonX + 66},185 ${photonX + 56},179 ${photonX + 56},191`} fill={el.color} />
            <text x={photonX + 30} y="165" textAnchor="middle" fontSize="11" fontWeight="800" fill={el.color}>
              hν = ΔE
            </text>
          </g>
        )}

        {/* Emission Spectrum Bar */}
        <rect x="405" y="108" width="210" height="92" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="2" />
        <text x="510" y="96" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          Quang phổ vạch {el.name}
        </text>
        {el.lines.map((ln) => (
          <g key={ln.nm}>
            <line x1={ln.x} y1="116" x2={ln.x} y2="192" stroke={ln.c} strokeWidth="4" opacity={isActive ? 0.95 : 0.45} />
            <text x={ln.x} y="216" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={ln.c}>
              {ln.nm}
            </text>
          </g>
        ))}

        {/* Bottom Caption */}
        <rect x="24" y="314" width="592" height="38" rx="10" className="fill-slate-100 dark:fill-slate-800" />
        <text x="320" y="338" textAnchor="middle" fontSize="12.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {el.jumpText}
        </text>
      </svg>
    );
  }

  // =========================================================================
  // 17 (G10): Bán kính nguyên tử & Độ âm điện
  // =========================================================================
  if (simId === 'g10-periodic-radius') {
    const isPeriod = params.periodicAxis === 'period3';
    const items = isPeriod
      ? [
          { sym: 'Na', z: 11, pm: 186, en: 0.93, r: 34, c: '#3b82f6' },
          { sym: 'Mg', z: 12, pm: 160, en: 1.31, r: 30, c: '#6366f1' },
          { sym: 'Al', z: 13, pm: 143, en: 1.61, r: 27, c: '#8b5cf6' },
          { sym: 'Si', z: 14, pm: 117, en: 1.9, r: 23, c: '#a855f7' },
          { sym: 'P', z: 15, pm: 110, en: 2.19, r: 21, c: '#ec4899' },
          { sym: 'S', z: 16, pm: 104, en: 2.58, r: 19, c: '#f97316' },
          { sym: 'Cl', z: 17, pm: 99, en: 3.16, r: 17, c: '#10b981' },
        ]
      : [
          { sym: 'Li', z: 3, pm: 152, en: 0.98, r: 20, c: '#06b6d4' },
          { sym: 'Na', z: 11, pm: 186, en: 0.93, r: 26, c: '#3b82f6' },
          { sym: 'K', z: 19, pm: 227, en: 0.82, r: 33, c: '#6366f1' },
          { sym: 'Rb', z: 37, pm: 248, en: 0.82, r: 38, c: '#8b5cf6' },
          { sym: 'Cs', z: 55, pm: 265, en: 0.79, r: 43, c: '#ec4899' },
        ];
    const activeIdx = isActive ? Math.floor(phase * 1.4) % items.length : -1;

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        <text x="320" y="34" textAnchor="middle" fontSize="14" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
          {isPeriod ? 'Chu kỳ 3 (Trái → Phải): Bán kính GIẢM, Độ âm điện TĂNG' : 'Nhóm IA (Trên → Dưới): Số lớp tăng → Bán kính TĂNG, Độ âm điện GIẢM'}
        </text>

        {/* Trend Arrow */}
        <line x1="65" y1="60" x2="575" y2="60" stroke="#2563eb" strokeWidth="2.5" />
        <polygon points="582,60 570,54 570,66" fill="#2563eb" />
        <text x="320" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#2563eb">
          {isPeriod ? 'Z tăng (+11 → +17), giữ nguyên 3 lớp e⁻' : 'Số lớp e⁻ tăng (2 → 6 lớp)'}
        </text>

        {items.map((el, i) => {
          const spacing = isPeriod ? 82 : 114;
          const cx = (isPeriod ? 74 : 92) + i * spacing;
          const highlight = activeIdx === i;
          return (
            <g key={el.sym}>
              <circle
                cx={cx}
                cy="150"
                r={el.r + (highlight ? 3 : 0)}
                fill={el.c}
                fillOpacity={highlight ? 0.35 : 0.2}
                stroke={el.c}
                strokeWidth={highlight ? 3 : 2}
              />
              <text x={cx} y="155" textAnchor="middle" fontSize="14" fontWeight="800" className="fill-slate-900 dark:fill-white">
                {el.sym}
              </text>
              <text x={cx} y="212" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-700 dark:fill-slate-300">
                {el.pm} pm
              </text>
              {/* Electronegativity Bar */}
              <rect
                x={cx - 14}
                y={292 - el.en * 20}
                width="28"
                height={el.en * 20}
                rx="4"
                fill={el.c}
                fillOpacity={highlight ? 0.95 : 0.65}
              />
              <text x={cx} y={286 - el.en * 20} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={el.c}>
                χ={el.en}
              </text>
              <text x={cx} y="308" textAnchor="middle" fontSize="10" className="fill-slate-500 dark:fill-slate-400">
                Z={el.z}
              </text>
            </g>
          );
        })}

        <rect x="24" y="324" width="592" height="32" rx="8" className="fill-slate-100 dark:fill-slate-800" />
        <text x="320" y="345" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isPeriod
            ? 'Tính kim loại giảm dần (Na → Al), tính phi kim tăng mạnh (P → S → Cl)'
            : 'Tính kim loại tăng mạnh từ Li → Cs (Cs là kim loại kiềm hoạt động mạnh nhất)'}
        </text>
      </svg>
    );
  }

  // =========================================================================
  // 18 (G10): Liên kết Hydrogen & Nước đá nổi trên nước lỏng
  // =========================================================================
  if (simId === 'g10-hydrogen-bond') {
    const isIce = params.waterState === 'ice0';
    // Hexagonal open lattice for ice vs packed molecules for liquid 4°C
    const molecules = isIce
      ? [
          { x: 165, y: 112 },
          { x: 255, y: 112 },
          { x: 300, y: 185 },
          { x: 255, y: 258 },
          { x: 165, y: 258 },
          { x: 120, y: 185 },
        ]
      : [
          { x: 160, y: 132 },
          { x: 218, y: 146 },
          { x: 274, y: 138 },
          { x: 188, y: 196 },
          { x: 248, y: 204 },
          { x: 208, y: 248 },
        ];
    const jitter = (i: number) => (isActive ? Math.sin(phase * (isIce ? 2.5 : 5.5) + i * 1.3) * (isIce ? 2 : 7) : 0);

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Left: Molecular Lattice */}
        <rect x="40" y="54" width="320" height="248" rx="16" fill={isIce ? '#e0f2fe' : '#dbeafe'} fillOpacity="0.45" stroke="#0284c7" strokeWidth="2" />
        <text x="200" y="78" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0369a1">
          {isIce ? 'Nước đá (0 °C) — Mạng lục giác RỖNG' : 'Nước lỏng (4 °C) — Phân tử chen khít hơn'}
        </text>

        {/* Hydrogen bond dashed lines */}
        {isIce &&
          molecules.map((m, i) => {
            const nxt = molecules[(i + 1) % molecules.length];
            return (
              <line
                key={i}
                x1={m.x + jitter(i)}
                y1={m.y + jitter(i + 2)}
                x2={nxt.x + jitter((i + 1) % 6)}
                y2={nxt.y + jitter(((i + 1) % 6) + 2)}
                stroke="#0284c7"
                strokeWidth="2.4"
                strokeDasharray="5 5"
              />
            );
          })}
        {!isIce &&
          [
            [0, 1],
            [1, 3],
            [3, 4],
            [2, 4],
          ].map(([a, b], idx) => (
            <line
              key={idx}
              x1={molecules[a].x + jitter(a)}
              y1={molecules[a].y + jitter(a + 2)}
              x2={molecules[b].x + jitter(b)}
              y2={molecules[b].y + jitter(b + 2)}
              stroke="#0284c7"
              strokeWidth="2"
              strokeDasharray="4 5"
              opacity="0.7"
            />
          ))}

        {isIce && showLabels && (
          <text x="210" y="190" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0369a1">
            Khoảng trống lớn
          </text>
        )}

        {/* Water Molecules */}
        {molecules.map((m, i) => {
          const cx = m.x + jitter(i);
          const cy = m.y + jitter(i + 2);
          return (
            <g key={i}>
              <circle cx={cx} cy={cy} r="12" fill="#ef4444" stroke="#ffffff" strokeWidth="1.8" />
              <text x={cx} y={cy + 4} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">
                O
              </text>
              <circle cx={cx - 12} cy={cy + 10} r="6.5" fill="#f8fafc" stroke="#475569" strokeWidth="1.3" />
              <circle cx={cx + 12} cy={cy + 10} r="6.5" fill="#f8fafc" stroke="#475569" strokeWidth="1.3" />
            </g>
          );
        })}

        {/* Right: Floating Ice Beaker */}
        <rect x="424" y="96" width="166" height="196" rx="14" fill="#ffffff" fillOpacity="0.45" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.5" />
        <rect x="427" y="164" width="160" height="125" rx="10" fill="#38bdf8" fillOpacity="0.35" />
        {/* Floating Ice Cube */}
        <rect
          x="474"
          y={144 + Math.sin(phase * 2.5) * 3}
          width="66"
          height="52"
          rx="8"
          fill="#e0f2fe"
          stroke="#0284c7"
          strokeWidth="2.2"
        />
        <text x="507" y={175 + Math.sin(phase * 2.5) * 3} textAnchor="middle" fontSize="11" fontWeight="800" fill="#0369a1">
          Nước đá
        </text>
        <text x="507" y="78" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          D(đá) = 0,917 &lt; D(lỏng) = 1,00 g/cm³
        </text>

        <rect x="24" y="318" width="592" height="36" rx="10" className="fill-slate-100 dark:fill-slate-800" />
        <text x="320" y="341" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isIce
            ? 'Ở 0 °C: Mỗi H₂O tạo 4 liên kết H bền vững → Mạng rỗng, thể tích tăng ~9% ⇒ Nổi trên nước'
            : 'Ở 4 °C: Một phần liên kết H bị đứt → Phân tử xếp khít hơn ⇒ Khối lượng riêng cực đại 1,000 g/cm³'}
        </text>
      </svg>
    );
  }

  // =========================================================================
  // 19 (G10): Dây Cu + AgNO3 mọc tinh thể Ag
  // =========================================================================
  if (simId === 'g10-redox-cu-agno3') {
    const blueAlpha = 0.08 + prog * 0.52;
    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Beaker */}
        <rect x="112" y="76" width="186" height="224" rx="16" fill="#ffffff" fillOpacity="0.45" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        <rect x="115" y="138" width="180" height="159" rx="12" fill={`rgba(37, 99, 235, ${blueAlpha})`} />

        {/* Spiral Copper Wire */}
        <path
          d="M 205 56 L 205 148 Q 180 165 205 182 Q 230 199 205 216 Q 180 233 205 250 Q 225 264 205 276"
          fill="none"
          stroke="#c2410c"
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* Growing Silver Dendrite Crystals */}
        {prog > 0.05 &&
          Array.from({ length: 14 }).map((_, i) => {
            const cy = 152 + i * 9;
            const side = i % 2 === 0 ? -1 : 1;
            const len = (8 + ((i * 7) % 14)) * prog;
            return (
              <g key={i}>
                <line
                  x1={205 + side * 6}
                  y1={cy}
                  x2={205 + side * (8 + len)}
                  y2={cy - 4}
                  stroke="#e2e8f0"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle cx={205 + side * (9 + len)} cy={cy - 4} r={2.2 * prog + 1} fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
              </g>
            );
          })}

        {/* Right Electron Transfer Box */}
        <rect x="336" y="78" width="276" height="222" rx="14" className="fill-slate-50 dark:fill-slate-800/80 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.8" />
        <text x="474" y="106" textAnchor="middle" fontSize="13.5" fontWeight="800" className="fill-slate-900 dark:fill-white">
          Cơ chế Oxi hóa – Khử
        </text>
        <text x="356" y="138" fontSize="12.5" fontWeight="700" fill="#c2410c">
          • Quá trình oxi hóa (Chất khử Cu):
        </text>
        <text x="366" y="158" fontSize="12.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
          Cu⁰ → Cu²⁺ (xanh lam) + 2e⁻
        </text>
        <text x="356" y="192" fontSize="12.5" fontWeight="700" fill="#2563eb">
          • Quá trình khử (Chất oxi hóa Ag⁺):
        </text>
        <text x="366" y="212" fontSize="12.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
          2Ag⁺ + 2e⁻ → 2Ag↓ (tinh thể trắng)
        </text>
        <rect x="354" y="236" width="240" height="46" rx="10" fill="#dbeafe" fillOpacity="0.65" />
        <text x="474" y="256" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1d4ed8">
          Khối lượng dây kim loại TĂNG
        </text>
        <text x="474" y="273" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e40af">
          Δm = +152 g / 1 mol Cu tan
        </text>

        <rect x="24" y="318" width="592" height="36" rx="10" className="fill-slate-100 dark:fill-slate-800" />
        <text x="320" y="341" textAnchor="middle" fontSize="12.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          Cu + 2AgNO₃ → Cu(NO₃)₂ (xanh lam) + 2Ag↓ (tinh thể bạc bám trên dây đồng)
        </text>
      </svg>
    );
  }

  // =========================================================================
  // 20 (G10): Nhiệt lượng kế đo Enthalpy trung hòa HCl + NaOH
  // =========================================================================
  if (simId === 'g10-calorimeter') {
    const isExo = params.calorimeterReaction === 'neutralize';
    const temp = isExo ? 25 + prog * 6.8 : 25 - prog * 7.2;
    const mercuryHeight = Math.max(24, Math.min(112, 62 + (temp - 25) * 6.5));

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Styrofoam Insulated Cup */}
        <path d="M 118 118 L 282 118 L 264 294 L 136 294 Z" fill="#f8fafc" stroke="#64748b" strokeWidth="3" />
        <rect x="108" y="106" width="184" height="16" rx="5" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
        {/* Solution inside */}
        <path
          d="M 128 176 L 272 176 L 261 290 L 139 290 Z"
          fill={isExo ? `rgba(251, 146, 60, ${0.22 + prog * 0.35})` : `rgba(56, 189, 248, ${0.22 + prog * 0.35})`}
        />

        {/* Thermometer */}
        <rect x="193" y="42" width="14" height="200" rx="7" fill="#ffffff" stroke="#334155" strokeWidth="2" />
        <circle cx="200" cy="248" r="12" fill={isExo ? '#ef4444' : '#0284c7'} />
        <rect
          x="197"
          y={242 - mercuryHeight}
          width="6"
          height={mercuryHeight}
          fill={isExo ? '#ef4444' : '#0284c7'}
        />

        {/* Heat waves or cold crystals */}
        {isActive &&
          [0, 1, 2].map((i) => (
            <circle
              key={i}
              cx={155 + i * 45}
              cy={215 + Math.sin(phase * 4 + i) * 14}
              r={4.5}
              fill={isExo ? '#f97316' : '#0284c7'}
              opacity="0.7"
            />
          ))}

        {/* Digital Readout Card */}
        <rect x="332" y="76" width="280" height="222" rx="16" className="fill-slate-900" stroke="#334155" strokeWidth="2" />
        <text x="472" y="106" textAnchor="middle" fontSize="12" fontWeight="700" fill="#94a3b8">
          NHIỆT LƯỢNG KẾ SỐ (100 mL)
        </text>
        <text x="472" y="156" textAnchor="middle" fontSize="38" fontWeight="800" fill={isExo ? '#fb923c' : '#38bdf8'}>
          {temp.toFixed(1)} °C
        </text>
        <text x="472" y="186" textAnchor="middle" fontSize="13" fontWeight="700" fill={isExo ? '#fca5a5' : '#bae6fd'}>
          ΔT = {isExo ? '+' : ''}{(temp - 25).toFixed(1)} °C
        </text>
        <line x1="354" y1="204" x2="590" y2="204" stroke="#334155" strokeWidth="1.5" />
        <text x="472" y="232" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">
          {isExo ? 'ΔrH°298 ≈ −57,3 kJ/mol' : 'ΔH hòa tan ≈ +25,7 kJ/mol'}
        </text>
        <text x="472" y="258" textAnchor="middle" fontSize="12" fontWeight="700" fill={isExo ? '#4ade80' : '#38bdf8'}>
          {isExo ? 'PHẢN ỨNG TỎA NHIỆT (ΔH < 0)' : 'QUÁ TRÌNH THU NHIỆT (ΔH > 0)'}
        </text>
        <text x="472" y="280" textAnchor="middle" fontSize="10.5" fill="#94a3b8">
          Q = m · c · ΔT (c ≈ 4,18 J/g·K)
        </text>

        <rect x="24" y="318" width="592" height="36" rx="10" className="fill-slate-100 dark:fill-slate-800" />
        <text x="320" y="341" textAnchor="middle" fontSize="12.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isExo
            ? 'HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l) (tỏa nhiệt làm nhiệt kế tăng lên 31,8 °C)'
            : 'NH₄NO₃(s) + H₂O → NH₄⁺ + NO₃⁻ (thu nhiệt làm nhiệt kế giảm lạnh xuống 17,8 °C)'}
        </text>
      </svg>
    );
  }

  // =========================================================================
  // 21 (G10): Fe + Cl2 vs Fe + HCl
  // =========================================================================
  if (simId === 'g10-halogen-fe') {
    const isCl2 = params.ironOxidizer === 'cl2';
    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Reaction Vessel */}
        <rect x="114" y="72" width="176" height="226" rx="22" fill={isCl2 ? `rgba(190, 242, 100, ${0.42 - prog * 0.18})` : '#ffffff'} fillOpacity={isCl2 ? 1 : 0.45} className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        {!isCl2 && <rect x="117" y="168" width="170" height="127" rx="16" fill={`rgba(134, 239, 172, ${0.2 + prog * 0.45})`} />}

        {/* Iron Coil */}
        <path
          d="M 202 52 L 202 152 Q 182 164 202 178 Q 222 192 202 206 Q 182 220 202 234"
          fill="none"
          stroke={isCl2 && isActive ? '#f97316' : '#475569'}
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Brown FeCl3 smoke & sparks OR H2 bubbles */}
        {isCl2 && isActive && (
          <g>
            {Array.from({ length: 12 }).map((_, i) => {
              const t = (phase * 0.7 + i * 0.15) % 1;
              return (
                <circle
                  key={i}
                  cx={160 + ((i * 29) % 88)}
                  cy={255 - t * 140}
                  r={10 + t * 12}
                  fill="#9a3412"
                  fillOpacity={0.32 * (1 - t)}
                />
              );
            })}
            <circle cx="202" cy="192" r={10 + Math.sin(phase * 14) * 3} fill="#fef08a" opacity="0.85" />
          </g>
        )}
        {!isCl2 && isActive &&
          Array.from({ length: 10 }).map((_, i) => {
            const t = (phase * 1.1 + i * 0.13) % 1;
            return (
              <circle
                key={i}
                cx={176 + ((i * 19) % 52)}
                cy={245 - t * 80}
                r="3.5"
                fill="#ffffff"
                stroke="#0284c7"
                strokeWidth="1.2"
              />
            );
          })}

        {/* Explanation Panel */}
        <rect x="330" y="76" width="282" height="222" rx="14" className="fill-slate-50 dark:fill-slate-800/80 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.8" />
        <text x="471" y="108" textAnchor="middle" fontSize="14" fontWeight="800" fill={isCl2 ? '#9a3412' : '#059669'}>
          {isCl2 ? 'Khí Cl₂ → Muối Sắt(III) FeCl₃' : 'Dung dịch HCl → Muối Sắt(II) FeCl₂'}
        </text>
        <text x="350" y="144" fontSize="12.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isCl2 ? '• Chất oxi hóa: Cl₂ (rất mạnh)' : '• Chất oxi hóa: Ion H⁺ (trung bình)'}
        </text>
        <text x="350" y="174" fontSize="12.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isCl2 ? '• Số oxi hóa Fe: 0 → +3' : '• Số oxi hóa Fe: 0 → +2'}
        </text>
        <text x="350" y="204" fontSize="12.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isCl2 ? '• Hiện tượng: Cháy sáng, khói nâu đỏ' : '• Hiện tượng: Sủi H₂, dung dịch xanh nhạt'}
        </text>
        <rect x="348" y="232" width="246" height="44" rx="10" fill={isCl2 ? '#ffedd5' : '#dcfce7'} />
        <text x="471" y="259" textAnchor="middle" fontSize="13" fontWeight="800" fill={isCl2 ? '#9a3412' : '#065f46'}>
          {isCl2 ? '2Fe + 3Cl₂ —(t°)→ 2FeCl₃' : 'Fe + 2HCl → FeCl₂ + H₂↑'}
        </text>

        <rect x="24" y="318" width="592" height="36" rx="10" className="fill-slate-100 dark:fill-slate-800" />
        <text x="320" y="341" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          So sánh kinh điển KNTT 10: Cl₂ đưa Fe lên +3 (FeCl₃), còn HCl chỉ đưa Fe lên +2 (FeCl₂)
        </text>
      </svg>
    );
  }

  // =========================================================================
  // 17 (G11): Cân bằng Fe3+ + SCN- <=> [Fe(SCN)]2+
  // =========================================================================
  if (simId === 'g11-lechatelier-fe') {
    const mode = params.feScnShift;
    const redIntensity =
      mode === 'equilibrium'
        ? 0.48
        : mode === 'addFe' || mode === 'addScn'
        ? Math.min(0.92, 0.48 + prog * 0.44)
        : Math.max(0.08, 0.48 - prog * 0.4);
    const shiftText =
      mode === 'equilibrium'
        ? 'Trạng thái cân bằng ban đầu (màu đỏ cam vừa)'
        : mode === 'addFe'
        ? 'Thêm FeCl₃ → Tăng [Fe³⁺] → Dịch chuyển CHIỀU THUẬN (Đỏ máu đậm)'
        : mode === 'addScn'
        ? 'Thêm KSCN → Tăng [SCN⁻] → Dịch chuyển CHIỀU THUẬN (Đỏ máu đậm)'
        : 'Thêm NaF → Tạo phức [FeF₆]³⁻ giảm [Fe³⁺] → Dịch chuyển CHIỀU NGHỊCH (Nhạt màu)';

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Reference Tube */}
        <rect x="88" y="96" width="84" height="196" rx="40" fill="#ffffff" fillOpacity="0.45" className="stroke-slate-500" strokeWidth="2.4" />
        <rect x="91" y="160" width="78" height="129" rx="36" fill="rgba(185, 28, 28, 0.48)" />
        <text x="130" y="84" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-600 dark:fill-slate-300">
          Ống đối chứng
        </text>

        {/* Active Test Tube */}
        <rect x="218" y="96" width="96" height="196" rx="44" fill="#ffffff" fillOpacity="0.45" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        <rect x="221" y="160" width="90" height="129" rx="40" fill={`rgba(153, 27, 27, ${redIntensity})`} />
        <text x="266" y="84" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-900 dark:fill-white">
          Ống thí nghiệm
        </text>

        {/* Falling Drop */}
        {isActive && mode !== 'equilibrium' && (
          <circle
            cx="266"
            cy={98 + ((phase * 1.4) % 1) * 66}
            r="5"
            fill={mode === 'addFe' ? '#eab308' : mode === 'addScn' ? '#e2e8f0' : '#38bdf8'}
            stroke="#475569"
            strokeWidth="1.2"
          />
        )}

        {/* Shift Indicator Panel */}
        <rect x="348" y="86" width="264" height="206" rx="14" className="fill-slate-50 dark:fill-slate-800/80 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.8" />
        <text x="480" y="116" textAnchor="middle" fontSize="13" fontWeight="800" className="fill-slate-900 dark:fill-white">
          Fe³⁺ + SCN⁻ ⇌ [Fe(SCN)]²⁺
        </text>
        <text x="480" y="142" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#dc2626">
          Vàng nhạt + Không màu ⇌ Đỏ máu
        </text>

        {/* Big Direction Arrow */}
        <g transform="translate(480, 198)">
          {mode === 'addFe' || mode === 'addScn' ? (
            <>
              <line x1="-68" y1="0" x2="54" y2="0" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
              <polygon points="72,0 50,-12 50,12" fill="#dc2626" />
              <text x="0" y="34" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#dc2626">
                CHIỀU THUẬN (Đậm đỏ)
              </text>
            </>
          ) : mode === 'addNaF' ? (
            <>
              <line x1="68" y1="0" x2="-54" y2="0" stroke="#2563eb" strokeWidth="6" strokeLinecap="round" />
              <polygon points="-72,0 -50,-12 -50,12" fill="#2563eb" />
              <text x="0" y="34" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#2563eb">
                CHIỀU NGHỊCH (Nhạt màu)
              </text>
            </>
          ) : (
            <text x="0" y="6" textAnchor="middle" fontSize="12.5" fontWeight="700" className="fill-slate-600 dark:fill-slate-300">
              v_thuận = v_nghịch (Cân bằng)
            </text>
          )}
        </g>

        <rect x="24" y="318" width="592" height="36" rx="10" className="fill-slate-100 dark:fill-slate-800" />
        <text x="320" y="341" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {shiftText}
        </text>
      </svg>
    );
  }

  // =========================================================================
  // 18 (G11): Nhiệt phân muối Ammonium (NH4Cl vs NH4HCO3)
  // =========================================================================
  if (simId === 'g11-nh4cl-thermal') {
    const isCl = params.ammoniumSalt === 'NH4Cl';
    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Test Tube */}
        <rect x="164" y="54" width="94" height="218" rx="44" fill="#ffffff" fillOpacity="0.45" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        {/* Solid Salt at Bottom */}
        <ellipse cx="211" cy="252" rx={32 - prog * 14} ry={12 - prog * 5} fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />

        {/* Re-condensed NH4Cl ring at upper cold walls */}
        {isCl && prog > 0.1 && (
          <>
            <rect x="167" y="88" width="12" height="44" rx="4" fill="#f8fafc" fillOpacity={prog * 0.9} stroke="#cbd5e1" />
            <rect x="243" y="88" width="12" height="44" rx="4" fill="#f8fafc" fillOpacity={prog * 0.9} stroke="#cbd5e1" />
          </>
        )}

        {/* Rising Vapors / Gases */}
        {isActive &&
          Array.from({ length: 10 }).map((_, i) => {
            const t = (phase * 0.9 + i * 0.16) % 1;
            return (
              <circle
                key={i}
                cx={188 + ((i * 15) % 46)}
                cy={245 - t * 185}
                r={isCl ? 7 + t * 5 : 5 + t * 4}
                fill={isCl ? '#f1f5f9' : '#bae6fd'}
                fillOpacity={0.75 * (1 - t * 0.5)}
              />
            );
          })}

        {/* Flame underneath */}
        {isActive && (
          <path
            d={`M 211 278 Q ${195 + Math.sin(phase * 12) * 3} 302 211 312 Q ${227 - Math.sin(phase * 12) * 3} 302 211 278`}
            fill="#f97316"
          />
        )}

        {/* Info Box */}
        <rect x="310" y="76" width="302" height="218" rx="14" className="fill-slate-50 dark:fill-slate-800/80 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.8" />
        <text x="461" y="108" textAnchor="middle" fontSize="14" fontWeight="800" fill="#2563eb">
          {isCl ? 'Nhiệt phân NH₄Cl (Thăng hoa hóa học)' : 'Nhiệt phân NH₄HCO₃ (Bột nở)'}
        </text>
        <text x="330" y="144" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isCl ? '• Vùng đáy nóng: NH₄Cl → NH₃↑ + HCl↑' : '• Phân hủy ở ~60 °C thành 100% chất khí'}
        </text>
        <text x="330" y="174" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isCl ? '• Cổ ống lạnh: NH₃ + HCl → NH₄Cl↓ (khói trắng)' : '• Sản phẩm: NH₃↑ + CO₂↑ + H₂O↑'}
        </text>
        <text x="330" y="204" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isCl ? '• Tinh thể trắng bám lại thành trên ống' : '• Không để lại cặn rắn → làm bánh nở xốp'}
        </text>
        <rect x="328" y="230" width="266" height="44" rx="10" fill="#dbeafe" />
        <text x="461" y="257" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1d4ed8">
          {isCl ? 'NH₄Cl(s) ⇌ NH₃(g) + HCl(g)' : 'NH₄HCO₃ —(t°)→ NH₃↑ + CO₂↑ + H₂O↑'}
        </text>

        <rect x="24" y="318" width="592" height="36" rx="10" className="fill-slate-100 dark:fill-slate-800" />
        <text x="320" y="341" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          Các muối ammonium đều kém bền nhiệt và dễ bị phân hủy khi đun nóng
        </text>
      </svg>
    );
  }

  // =========================================================================
  // 19 (G11): Mưa Acid & Ăn mòn đá vôi
  // =========================================================================
  if (simId === 'g11-acid-rain') {
    const isSO2 = params.acidRainPollutant === 'SO2';
    const rainPh = (5.6 - prog * 1.9).toFixed(1);
    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Factory Chimney */}
        <rect x="44" y="218" width="74" height="82" fill="#475569" rx="4" />
        <rect x="64" y="156" width="24" height="64" fill="#64748b" />
        {/* Pollutant Plume */}
        {isActive &&
          [0, 1, 2, 3].map((i) => {
            const t = (phase * 0.65 + i * 0.25) % 1;
            return (
              <circle
                key={i}
                cx={78 + t * 140}
                cy={152 - t * 62}
                r={10 + t * 14}
                fill={isSO2 ? '#eab308' : '#ea580c'}
                fillOpacity={0.55 * (1 - t * 0.4)}
              />
            );
          })}
        <text x="82" y="312" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-700 dark:fill-slate-300">
          Khí thải {isSO2 ? 'SO₂' : 'NO₂'}
        </text>

        {/* Acid Cloud */}
        <g transform="translate(275, 76)">
          <circle cx="0" cy="18" r="32" fill="#64748b" />
          <circle cx="38" cy="12" r="36" fill="#475569" />
          <circle cx="78" cy="18" r="30" fill="#64748b" />
          <text x="38" y="20" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">
            {isSO2 ? 'H₂SO₄ (mây)' : 'HNO₃ (mây)'}
          </text>
        </g>

        {/* Acid Rain Drops */}
        {isActive &&
          Array.from({ length: 12 }).map((_, i) => {
            const t = (phase * 1.4 + i * 0.14) % 1;
            const rx = 258 + ((i * 23) % 120);
            const ry = 122 + t * 142;
            return <line key={i} x1={rx} y1={ry} x2={rx - 4} y2={ry + 11} stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" />;
          })}

        {/* Limestone Monument being corroded */}
        <g transform="translate(278, 232)">
          <rect x="0" y="34" width="90" height="32" rx="4" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
          <rect x={14 + prog * 3} y={6 + prog * 5} width={62 - prog * 6} height={28 - prog * 5} rx="3" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.8" />
          <text x="45" y="55" textAnchor="middle" fontSize="11" fontWeight="800" fill="#334155">
            Đá vôi CaCO₃
          </text>
        </g>

        {/* Right pH & Reaction Card */}
        <rect x="430" y="84" width="184" height="206" rx="14" className="fill-slate-900" stroke="#334155" strokeWidth="2" />
        <text x="522" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="#94a3b8">
          ĐỘ pH NƯỚC MƯA
        </text>
        <text x="522" y="160" textAnchor="middle" fontSize="36" fontWeight="800" fill={Number(rainPh) < 4.8 ? '#f87171' : '#fbbf24'}>
          pH {rainPh}
        </text>
        <text x="522" y="186" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fca5a5">
          {Number(rainPh) < 5.6 ? 'MƯA ACID (pH < 5,6)' : 'Mưa bình thường'}
        </text>
        <text x="522" y="224" textAnchor="middle" fontSize="11" fontWeight="700" fill="#e2e8f0">
          {isSO2 ? '2SO₂ + O₂ + 2H₂O' : '4NO₂ + O₂ + 2H₂O'}
        </text>
        <text x="522" y="244" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fbbf24">
          {isSO2 ? '→ 2H₂SO₄' : '→ 4HNO₃'}
        </text>
        <text x="522" y="274" textAnchor="middle" fontSize="10.5" fill="#94a3b8">
          Ăn mòn CaCO₃ → CO₂↑
        </text>

        <rect x="24" y="324" width="592" height="32" rx="8" className="fill-slate-100 dark:fill-slate-800" />
        <text x="320" y="345" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          CaCO₃ + H₂SO₄ → CaSO₄ + CO₂↑ + H₂O (phá hủy công trình đá vôi & tượng đài)
        </text>
      </svg>
    );
  }

  // =========================================================================
  // 20 (G11): Thế Halogen của Alkane CH4 + Cl2 dưới UV
  // =========================================================================
  if (simId === 'g11-alkane-halogen') {
    const uv = params.alkaneUvOn && isActive;
    const clAlpha = uv ? Math.max(0.06, 0.55 - prog * 0.49) : 0.55;
    const litmusColor = uv && prog > 0.25 ? '#ef4444' : '#8b5cf6';

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* UV Lamp */}
        <rect x="42" y="96" width="52" height="128" rx="10" fill="#1e293b" stroke="#475569" strokeWidth="2" />
        <rect x="86" y="114" width="12" height="92" rx="4" fill={uv ? '#a855f7' : '#475569'} />
        <text x="68" y="244" textAnchor="middle" fontSize="11" fontWeight="800" fill={uv ? '#9333ea' : '#64748b'}>
          Đèn UV {uv ? 'BẬT' : 'TẮT'}
        </text>

        {/* UV Rays */}
        {uv &&
          [124, 150, 176, 200].map((y, i) => (
            <line
              key={y}
              x1="104"
              y1={y}
              x2="164"
              y2={y}
              stroke="#a855f7"
              strokeWidth="2.5"
              strokeDasharray="6 4"
              opacity={0.55 + Math.sin(phase * 10 + i) * 0.4}
            />
          ))}

        {/* Gas Jar CH4 + Cl2 */}
        <rect x="172" y="74" width="154" height="218" rx="22" fill={`rgba(163, 230, 53, ${clAlpha})`} className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        {/* Moist Litmus Paper */}
        <rect x="242" y="84" width="18" height="68" rx="3" fill={litmusColor} stroke="#475569" strokeWidth="1.2" />
        {showLabels && (
          <text x="251" y="168" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={litmusColor}>
            Quỳ tím ẩm {uv && prog > 0.25 ? '(Hóa đỏ)' : '(Tím)'}
          </text>
        )}

        {/* Gas molecules */}
        {[0, 1, 2, 3, 4].map((i) => (
          <circle
            key={i}
            cx={202 + ((i * 27) % 94) + Math.sin(phase * 3 + i) * 6}
            cy={196 + ((i * 23) % 72) + Math.cos(phase * 3 + i) * 6}
            r="6"
            fill={uv && prog > 0.45 && i % 2 === 0 ? '#38bdf8' : '#84cc16'}
            opacity="0.85"
          />
        ))}

        {/* Info Card */}
        <rect x="352" y="78" width="262" height="214" rx="14" className="fill-slate-50 dark:fill-slate-800/80 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.8" />
        <text x="483" y="108" textAnchor="middle" fontSize="13.5" fontWeight="800" className="fill-slate-900 dark:fill-white">
          CH₄ + Cl₂ (Tỉ lệ mol 1:1)
        </text>
        <text x="370" y="144" fontSize="12" fontWeight="700" fill={uv ? '#059669' : '#d97706'}>
          {uv ? '• Đang chiếu tia UV → Phản ứng thế xảy ra!' : '• Trong bóng tối → KHÔNG xảy ra phản ứng'}
        </text>
        <text x="370" y="176" fontSize="12" className="fill-slate-700 dark:fill-slate-300">
          {uv ? '• Màu vàng lục Cl₂ nhạt dần' : '• Màu vàng lục Cl₂ giữ nguyên'}
        </text>
        <text x="370" y="206" fontSize="12" className="fill-slate-700 dark:fill-slate-300">
          {uv ? '• Khí HCl sinh ra làm quỳ tím ẩm hóa ĐỎ' : '• Quỳ tím ẩm không đổi màu'}
        </text>
        <rect x="368" y="232" width="230" height="44" rx="10" fill="#f3e8ff" />
        <text x="483" y="259" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#6b21a8">
          CH₄ + Cl₂ —(UV)→ CH₃Cl + HCl
        </text>

        <rect x="24" y="318" width="592" height="36" rx="10" className="fill-slate-100 dark:fill-slate-800" />
        <text x="320" y="341" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          Phản ứng thế halogen là phản ứng đặc trưng của Alkane (cần ánh sáng UV hoặc đun nóng)
        </text>
      </svg>
    );
  }

  // =========================================================================
  // 21 (G11): Ethanol + Na vs H2O + Na
  // =========================================================================
  if (simId === 'g11-alcohol-na') {
    const isEthanol = params.naMedium === 'ethanol';
    const naY = isEthanol ? 268 : 162;
    const naX = isEthanol ? 204 : 204 + Math.sin(phase * 9) * 32;
    const pinkAlpha = 0.08 + prog * (isEthanol ? 0.42 : 0.62);

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Beaker */}
        <rect x="122" y="76" width="164" height="222" rx="16" fill="#ffffff" fillOpacity="0.45" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        <rect x="125" y="160" width="158" height="135" rx="12" fill={`rgba(236, 72, 153, ${pinkAlpha})`} />

        {/* Sodium Piece */}
        <circle
          cx={naX}
          cy={naY}
          r={Math.max(5, 11 - prog * 5)}
          fill="#e2e8f0"
          stroke="#475569"
          strokeWidth="1.8"
        />
        <text x={naX} y={naY + 3.5} textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0f172a">
          Na
        </text>

        {/* H2 Bubbles */}
        {isActive &&
          Array.from({ length: isEthanol ? 7 : 15 }).map((_, i) => {
            const t = (phase * (isEthanol ? 0.9 : 1.7) + i * 0.14) % 1;
            return (
              <circle
                key={i}
                cx={naX + Math.sin(phase * 6 + i) * 16}
                cy={naY - t * (isEthanol ? 108 : 52)}
                r={isEthanol ? 3.2 : 4.2}
                fill="#ffffff"
                stroke="#0284c7"
                strokeWidth="1.2"
              />
            );
          })}

        {/* Comparison Box */}
        <rect x="326" y="78" width="286" height="218" rx="14" className="fill-slate-50 dark:fill-slate-800/80 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.8" />
        <text x="469" y="108" textAnchor="middle" fontSize="14" fontWeight="800" fill={isEthanol ? '#2563eb' : '#db2777'}>
          {isEthanol ? 'Na + Ethanol khan (C₂H₅OH)' : 'Na + Nước (H₂O) — Đối chiếu'}
        </text>
        <text x="346" y="142" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isEthanol ? '• Vị trí viên Na: CHÌM xuống đáy (D = 0,789)' : '• Vị trí viên Na: NỔI & chạy tròn (D = 1,00)'}
        </text>
        <text x="346" y="172" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isEthanol ? '• Tốc độ sủi H₂: Êm dịu, đều đặn' : '• Tốc độ sủi H₂: Rất mãnh liệt, tỏa nhiệt lớn'}
        </text>
        <text x="346" y="202" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          • Phenolphthalein chuyển HỒNG (môi trường base)
        </text>
        <rect x="344" y="228" width="250" height="44" rx="10" fill={isEthanol ? '#dbeafe' : '#fce7f3'} />
        <text x="469" y="255" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={isEthanol ? '#1d4ed8' : '#be185d'}>
          {isEthanol ? '2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑' : '2H₂O + 2Na → 2NaOH + H₂↑'}
        </text>

        <rect x="24" y="318" width="592" height="36" rx="10" className="fill-slate-100 dark:fill-slate-800" />
        <text x="320" y="341" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          Nhóm –C₂H₅ đẩy electron làm H của nhóm –OH trong ethanol kém linh động hơn trong H₂O
        </text>
      </svg>
    );
  }

  // =========================================================================
  // 22 (G11): Aldehyde + Cu(OH)2/OH- đun nóng → Cu2O đỏ gạch
  // =========================================================================
  if (simId === 'g11-fehling-aldehyde') {
    const isAld = params.carbonylSample === 'aldehyde';
    const rCol = isAld ? Math.round(59 + prog * 145) : 59;
    const gCol = isAld ? Math.round(130 - prog * 68) : 130;
    const bCol = isAld ? Math.round(246 - prog * 212) : 246;

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Test Tube */}
        <rect x="166" y="64" width="96" height="206" rx="44" fill="#ffffff" fillOpacity="0.45" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        <rect x="169" y="148" width="90" height="119" rx="40" fill={`rgba(${rCol}, ${gCol}, ${bCol}, 0.72)`} />

        {/* Brick-red Cu2O precipitate settling at bottom */}
        {isAld && prog > 0.25 && (
          <ellipse cx="214" cy="252" rx="32" ry={10 + prog * 8} fill="#b91c1c" />
        )}
        {/* Flame */}
        {isActive && (
          <path
            d={`M 214 276 Q ${198 + Math.sin(phase * 12) * 3} 302 214 312 Q ${230 - Math.sin(phase * 12) * 3} 302 214 276`}
            fill="#f97316"
          />
        )}

        {/* Info Panel */}
        <rect x="310" y="76" width="302" height="218" rx="14" className="fill-slate-50 dark:fill-slate-800/80 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.8" />
        <text x="461" y="108" textAnchor="middle" fontSize="14" fontWeight="800" fill={isAld ? '#b91c1c' : '#2563eb'}>
          {isAld ? 'Acetaldehyde (CH₃CHO) + Cu(OH)₂/OH⁻' : 'Acetone (CH₃COCH₃) + Cu(OH)₂/OH⁻'}
        </text>
        <text x="330" y="144" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isAld ? '• Có nhóm chức –CHO (tính khử)' : '• Ketone không có nhóm –CHO'}
        </text>
        <text x="330" y="174" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isAld ? '• Khi đun nóng: Kết tủa xanh → ĐỎ GẠCH Cu₂O' : '• KHÔNG bị oxi hóa tạo Cu₂O đỏ gạch'}
        </text>
        <text x="330" y="204" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isAld ? '• Số oxi hóa Cu giảm từ +2 → +1' : '• Dùng để phân biệt Aldehyde & Ketone'}
        </text>
        <rect x="328" y="230" width="266" height="44" rx="10" fill={isAld ? '#fee2e2' : '#dbeafe'} />
        <text x="461" y="257" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={isAld ? '#991b1b' : '#1d4ed8'}>
          {isAld ? 'CH₃CHO + 2Cu(OH)₂ + NaOH → CH₃COONa + Cu₂O↓' : 'CH₃COCH₃ + Cu(OH)₂/OH⁻ → Không phản ứng'}
        </text>

        <rect x="24" y="318" width="592" height="36" rx="10" className="fill-slate-100 dark:fill-slate-800" />
        <text x="320" y="341" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          Phản ứng tạo kết tủa đỏ gạch Cu₂O là dấu hiệu nhận biết kinh điển nhóm –CHO (Aldehyde & Glucose)
        </text>
      </svg>
    );
  }

  // =========================================================================
  // 18 (G12): Thủy phân Ester (H2SO4 vs NaOH)
  // =========================================================================
  if (simId === 'g12-ester-hydrolysis') {
    const naohLayerHeight = Math.max(0, 34 - prog * 34);
    const acidLayerHeight = Math.max(20, 34 - prog * 12);

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Water Bath */}
        <rect x="64" y="182" width="320" height="114" rx="14" fill="#bae6fd" fillOpacity="0.45" stroke="#0284c7" strokeWidth="2.4" />
        <text x="224" y="286" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">
          Bể đun cách thủy 70 °C
        </text>

        {/* Tube 1: H2SO4 */}
        <rect x="114" y="76" width="84" height="190" rx="40" fill="#ffffff" fillOpacity="0.6" className="stroke-slate-600" strokeWidth="2.5" />
        <rect x="117" y="156" width="78" height="107" rx="34" fill="#e0f2fe" />
        <rect x="117" y={156 - acidLayerHeight} width="78" height={acidLayerHeight} rx="6" fill="#fde047" fillOpacity="0.78" />
        <text x="156" y="64" textAnchor="middle" fontSize="12" fontWeight="800" fill="#2563eb">
          Ống 1: H₂SO₄
        </text>

        {/* Tube 2: NaOH */}
        <rect x="252" y="76" width="84" height="190" rx="40" fill="#ffffff" fillOpacity="0.6" className="stroke-slate-600" strokeWidth="2.5" />
        <rect x="255" y="148" width="78" height="115" rx="34" fill="#dcfce7" />
        {naohLayerHeight > 2 && (
          <rect x="255" y={148 - naohLayerHeight} width="78" height={naohLayerHeight} rx="6" fill="#fde047" fillOpacity="0.78" />
        )}
        <text x="294" y="64" textAnchor="middle" fontSize="12" fontWeight="800" fill="#059669">
          Ống 2: NaOH
        </text>

        {/* Comparison Summary */}
        <rect x="404" y="76" width="212" height="220" rx="14" className="fill-slate-50 dark:fill-slate-800/80 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.8" />
        <text x="510" y="106" textAnchor="middle" fontSize="13" fontWeight="800" className="fill-slate-900 dark:fill-white">
          So sánh sau đun nóng
        </text>
        <text x="418" y="138" fontSize="11.5" fontWeight="800" fill="#2563eb">
          Ống 1 (H₂SO₄ loãng):
        </text>
        <text x="418" y="156" fontSize="11" className="fill-slate-700 dark:fill-slate-300">
          • Thuận nghịch (⇌)
        </text>
        <text x="418" y="174" fontSize="11" className="fill-slate-700 dark:fill-slate-300">
          • Vẫn tách 2 lớp ester vàng
        </text>
        <line x1="418" y1="192" x2="602" y2="192" stroke="#cbd5e1" />
        <text x="418" y="216" fontSize="11.5" fontWeight="800" fill="#059669">
          Ống 2 (NaOH dư):
        </text>
        <text x="418" y="234" fontSize="11" className="fill-slate-700 dark:fill-slate-300">
          • Một chiều hoàn toàn (→)
        </text>
        <text x="418" y="252" fontSize="11" className="fill-slate-700 dark:fill-slate-300">
          • {prog > 0.7 ? 'Đã đồng nhất hoàn toàn!' : 'Lớp ester đang tan dần...'}
        </text>

        <rect x="24" y="318" width="592" height="36" rx="10" className="fill-slate-100 dark:fill-slate-800" />
        <text x="320" y="341" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          CH₃COOC₂H₅ + NaOH —(t°)→ CH₃COONa + C₂H₅OH (phản ứng xà phòng hóa một chiều)
        </text>
      </svg>
    );
  }

  // =========================================================================
  // 19 (G12): Cellulose + Nước Schweizer & HNO3/H2SO4
  // =========================================================================
  if (simId === 'g12-cellulose-schweitzer') {
    const isSchw = params.celluloseReagent === 'schweitzer';
    const cottonOpacity = isSchw ? Math.max(0.08, 1 - prog * 0.92) : 1;

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        <rect x="116" y="76" width="174" height="222" rx="18" fill="#ffffff" fillOpacity="0.45" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        <rect
          x="119"
          y="150"
          width="168"
          height="145"
          rx="14"
          fill={isSchw ? '#1d4ed8' : '#fef3c7'}
          fillOpacity={isSchw ? 0.78 : 0.72}
        />

        {/* Cotton / Cellulose tuft */}
        <g opacity={cottonOpacity}>
          <circle cx="188" cy="236" r="18" fill={isSchw ? '#ffffff' : prog > 0.5 ? '#fef08a' : '#ffffff'} stroke="#cbd5e1" strokeWidth="1.5" />
          <circle cx="212" cy="228" r="20" fill={isSchw ? '#ffffff' : prog > 0.5 ? '#fef08a' : '#ffffff'} stroke="#cbd5e1" strokeWidth="1.5" />
          <circle cx="222" cy="244" r="16" fill={isSchw ? '#ffffff' : prog > 0.5 ? '#fef08a' : '#ffffff'} stroke="#cbd5e1" strokeWidth="1.5" />
        </g>

        {/* Glass stirring rod */}
        <line
          x1={232 + (isActive ? Math.sin(phase * 5) * 10 : 0)}
          y1="52"
          x2={198 - (isActive ? Math.sin(phase * 5) * 8 : 0)}
          y2="250"
          stroke="#94a3b8"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Info Panel */}
        <rect x="326" y="78" width="286" height="218" rx="14" className="fill-slate-50 dark:fill-slate-800/80 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.8" />
        <text x="469" y="108" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={isSchw ? '#1d4ed8' : '#b45309'}>
          {isSchw ? 'Cellulose + Nước Schweizer' : 'Cellulose + HNO₃ / H₂SO₄ đặc'}
        </text>
        <text x="346" y="144" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isSchw ? '• Thuốc thử: Phức [Cu(NH₃)₄](OH)₂ xanh thẫm' : '• Tác nhân: Hỗn hợp HNO₃ đặc + H₂SO₄ đặc'}
        </text>
        <text x="346" y="174" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isSchw ? '• Hiện tượng: Nhúm bông TAN HOÀN TOÀN' : '• 3 nhóm –OH bị ester hóa thành –ONO₂'}
        </text>
        <text x="346" y="204" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isSchw ? '• Tạo dung dịch xanh thẫm nhớt đồng nhất' : '• Sản phẩm vàng nhạt: Cellulose trinitrate'}
        </text>
        <rect x="344" y="228" width="250" height="46" rx="10" fill={isSchw ? '#dbeafe' : '#fef3c7'} />
        <text x="469" y="256" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={isSchw ? '#1e40af' : '#92400e'}>
          {isSchw ? 'Ứng dụng kéo sợi tơ đồng – amoniac' : '[C₆H₇O₂(ONO₂)₃]n — Thuốc súng không khói'}
        </text>

        <rect x="24" y="318" width="592" height="36" rx="10" className="fill-slate-100 dark:fill-slate-800" />
        <text x="320" y="341" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          Cellulose không tan trong nước nhưng tan tốt trong nước Schweizer và phản ứng tạo ester nitrate
        </text>
      </svg>
    );
  }

  // =========================================================================
  // 20 (G12): Tính Base Methylamine (Khói trắng HCl & Kết tủa Fe(OH)3)
  // =========================================================================
  if (simId === 'g12-amine-hcl-fecl3') {
    const isSmoke = params.amineTest === 'hclSmoke';
    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {isSmoke ? (
          <g>
            {/* Methylamine Bottle */}
            <rect x="134" y="148" width="128" height="148" rx="14" fill="#e0f2fe" fillOpacity="0.65" className="stroke-slate-600" strokeWidth="2.6" />
            <rect x="172" y="114" width="52" height="36" fill="#ffffff" fillOpacity="0.5" className="stroke-slate-600" strokeWidth="2.4" />
            <text x="198" y="232" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0369a1">
              CH₃NH₂
            </text>
            {/* Glass rod dipped in conc HCl */}
            <line x1="94" y1="68" x2="196" y2="106" stroke="#64748b" strokeWidth="5.5" strokeLinecap="round" />
            <text x="114" y="58" fontSize="11" fontWeight="700" fill="#dc2626">
              Đũa tẩm HCl đặc
            </text>
            {/* Thick white smoke CH3NH3Cl */}
            {isActive &&
              Array.from({ length: 12 }).map((_, i) => {
                const t = (phase * 0.8 + i * 0.14) % 1;
                return (
                  <circle
                    key={i}
                    cx={198 + Math.sin(phase * 3 + i * 1.4) * 28}
                    cy={112 - t * 66}
                    r={10 + t * 14}
                    fill="#f8fafc"
                    stroke="#cbd5e1"
                    fillOpacity={0.78 * (1 - t * 0.5)}
                  />
                );
              })}
          </g>
        ) : (
          <g>
            {/* FeCl3 Test Tube */}
            <rect x="158" y="84" width="96" height="210" rx="44" fill="#ffffff" fillOpacity="0.45" className="stroke-slate-600" strokeWidth="2.8" />
            <rect x="161" y="156" width="90" height="135" rx="40" fill="#fef08a" fillOpacity="0.65" />
            {/* Brown Fe(OH)3 precipitate */}
            {prog > 0.1 && (
              <ellipse cx="206" cy="262" rx="36" ry={14 + prog * 18} fill="#9a3412" fillOpacity="0.9" />
            )}
            {isActive && (
              <circle cx="206" cy={90 + ((phase * 1.4) % 1) * 68} r="5" fill="#38bdf8" />
            )}
            <text x="206" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#2563eb">
              Nhỏ CH₃NH₂ vào FeCl₃
            </text>
          </g>
        )}

        {/* Right Info Box */}
        <rect x="326" y="78" width="286" height="218" rx="14" className="fill-slate-50 dark:fill-slate-800/80 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.8" />
        <text x="469" y="108" textAnchor="middle" fontSize="14" fontWeight="800" fill="#2563eb">
          {isSmoke ? 'Tạo khói trắng CH₃NH₃Cl' : 'Tạo kết tủa nâu đỏ Fe(OH)₃'}
        </text>
        <text x="346" y="144" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isSmoke ? '• Hơi CH₃NH₂ gặp hơi HCl đặc tức thì' : '• CH₃NH₂ + H₂O ⇌ CH₃NH₃⁺ + OH⁻'}
        </text>
        <text x="346" y="174" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isSmoke ? '• Sinh tinh thể muối mịn tạo khói trắng' : '• Ion OH⁻ kết tủa Fe³⁺ thành Fe(OH)₃↓ nâu đỏ'}
        </text>
        <text x="346" y="204" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          • Lực base: Aniline &lt; NH₃ &lt; CH₃NH₂
        </text>
        <rect x="344" y="228" width="250" height="44" rx="10" fill="#dbeafe" />
        <text x="469" y="255" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1d4ed8">
          {isSmoke ? 'CH₃NH₂ + HCl → CH₃NH₃Cl (khói trắng)' : 'FeCl₃ + 3CH₃NH₂ + 3H₂O → Fe(OH)₃↓'}
        </text>

        <rect x="24" y="318" width="592" height="36" rx="10" className="fill-slate-100 dark:fill-slate-800" />
        <text x="320" y="341" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          Alkylamine (CH₃NH₂) có tính base mạnh hơn NH₃, làm xanh quỳ tím và tạo kết tủa hydroxide kim loại
        </text>
      </svg>
    );
  }

  // =========================================================================
  // 21 (G12): Lưu hóa Cao su thiên nhiên (Mạch thẳng vs Cầu nối –S–S–)
  // =========================================================================
  if (simId === 'g12-polymer-vulcanization') {
    const isVulc = params.rubberMode === 'vulcanized';
    const stretch = isActive ? (isVulc ? Math.sin(phase * 3) * 28 : prog * 48) : 0;

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        <rect x="38" y="64" width="564" height="224" rx="16" className="fill-slate-50 dark:fill-slate-800/70 stroke-slate-300 dark:stroke-slate-700" strokeWidth="2" />
        <text x="320" y="92" textAnchor="middle" fontSize="14" fontWeight="800" fill={isVulc ? '#059669' : '#d97706'}>
          {isVulc
            ? 'Cao su LƯU HÓA: Mạng không gian có cầu nối –S–S– (Đàn hồi bật lại)'
            : 'Cao su THÔ: Mạch thẳng polyisoprene trượt tự do (Biến dạng dẻo)'}
        </text>

        {/* 3 Polymer Chains */}
        {[136, 188, 240].map((y, idx) => {
          const shiftX = isVulc ? stretch * 0.45 : (idx - 1) * stretch;
          return (
            <path
              key={y}
              d={`M ${95 + shiftX} ${y} Q ${150 + shiftX} ${y - 16} ${205 + shiftX} ${y} T ${315 + shiftX} ${y} T ${425 + shiftX} ${y} T ${535 + shiftX} ${y}`}
              fill="none"
              stroke={isVulc ? '#0f766e' : '#b45309'}
              strokeWidth="5.5"
              strokeLinecap="round"
            />
          );
        })}

        {/* Disulfide Cross-links (-S-S-) for Vulcanized Rubber */}
        {isVulc &&
          [
            { x: 185, y1: 136, y2: 188 },
            { x: 345, y1: 136, y2: 188 },
            { x: 465, y1: 136, y2: 188 },
            { x: 255, y1: 188, y2: 240 },
            { x: 415, y1: 188, y2: 240 },
          ].map((link, i) => {
            const x = link.x + stretch * 0.45;
            return (
              <g key={i}>
                <line x1={x} y1={link.y1} x2={x} y2={link.y2} stroke="#eab308" strokeWidth="4" />
                <circle cx={x} cy={(link.y1 + link.y2) / 2 - 7} r="6.5" fill="#facc15" stroke="#a16207" strokeWidth="1.4" />
                <circle cx={x} cy={(link.y1 + link.y2) / 2 + 7} r="6.5" fill="#facc15" stroke="#a16207" strokeWidth="1.4" />
                <text x={x} y={(link.y1 + link.y2) / 2 - 4} textAnchor="middle" fontSize="8" fontWeight="800" fill="#713f12">
                  S
                </text>
                <text x={x} y={(link.y1 + link.y2) / 2 + 10} textAnchor="middle" fontSize="8" fontWeight="800" fill="#713f12">
                  S
                </text>
              </g>
            );
          })}

        <rect x="24" y="314" width="592" height="38" rx="10" className="fill-slate-100 dark:fill-slate-800" />
        <text x="320" y="338" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isVulc
            ? 'Cầu nối disulfide (–S–S–) giúp cao su lưu hóa chịu nhiệt, chống mài mòn và đàn hồi cực tốt (lốp xe)'
            : 'Không có liên kết ngang: Khi kéo dãn, các mạch trượt lên nhau và không hồi phục hoàn toàn'}
        </text>
      </svg>
    );
  }

  // =========================================================================
  // 22 (G12): Chuyển hóa màu CrO4^2- (Vàng) <=> Cr2O7^2- (Da cam)
  // =========================================================================
  if (simId === 'g12-cr-color-shift') {
    const mode = params.crPhMode;
    const isOrange = mode === 'acid';
    const isYellow = mode === 'base' || mode === 'neutral';
    const fillHex = isOrange ? `rgba(234, 88, 12, ${0.45 + prog * 0.45})` : `rgba(250, 204, 21, ${0.65 + prog * 0.25})`;

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Beaker */}
        <rect x="116" y="84" width="170" height="212" rx="18" fill="#ffffff" fillOpacity="0.45" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        <rect x="119" y="156" width="164" height="137" rx="14" fill={fillHex} />
        <text x="201" y="232" textAnchor="middle" fontSize="15" fontWeight="800" fill={isOrange ? '#7c2d12' : '#713f12'}>
          {isOrange ? 'Cr₂O₇²⁻ (Da cam)' : 'CrO₄²⁻ (Vàng chanh)'}
        </text>

        {/* Dropper */}
        {isActive && mode !== 'neutral' && (
          <circle
            cx="201"
            cy={74 + ((phase * 1.4) % 1) * 82}
            r="5.5"
            fill={isOrange ? '#ef4444' : '#3b82f6'}
          />
        )}
        <text x="201" y="64" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-700 dark:fill-slate-300">
          {mode === 'acid' ? 'Nhỏ H₂SO₄ loãng (H⁺)' : mode === 'base' ? 'Nhỏ NaOH (OH⁻)' : 'Dung dịch K₂CrO₄ ban đầu'}
        </text>

        {/* Equilibrium Card */}
        <rect x="326" y="80" width="286" height="216" rx="14" className="fill-slate-50 dark:fill-slate-800/80 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.8" />
        <text x="469" y="112" textAnchor="middle" fontSize="13.5" fontWeight="800" className="fill-slate-900 dark:fill-white">
          Cân bằng Ion Chromium (+6)
        </text>
        <text x="469" y="146" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ea580c">
          2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O
        </text>
        <text x="346" y="182" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          • Số oxi hóa Cr KHÔNG đổi (đều là +6)
        </text>
        <text x="346" y="210" fontSize="12" fontWeight="700" fill="#ea580c">
          • Môi trường Acid (pH thấp) → Da cam (Cr₂O₇²⁻)
        </text>
        <text x="346" y="238" fontSize="12" fontWeight="700" fill="#ca8a04">
          • Môi trường Base (pH cao) → Vàng (CrO₄²⁻)
        </text>
        <text x="469" y="274" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={isYellow ? '#a16207' : '#c2410c'}>
          {isOrange ? 'Đang ưu thế ion Dichromate (Cr₂O₇²⁻)' : 'Đang ưu thế ion Chromate (CrO₄²⁻)'}
        </text>

        <rect x="24" y="318" width="592" height="36" rx="10" className="fill-slate-100 dark:fill-slate-800" />
        <text x="320" y="341" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          Chuyển màu thuận nghịch kinh điển theo pH: Thêm H⁺ hóa Da cam ↔ Thêm OH⁻ quay về Vàng chanh
        </text>
      </svg>
    );
  }

  // =========================================================================
  // 23 (G12): Thế phối tử Phức chất ([Cu(H2O)6]2+ / [Co(H2O)6]2+ + HCl đặc)
  // =========================================================================
  const isCu = params.ligandMetal === 'Cu';
  // Cu: Blue -> Greenish -> Yellow; Co: Pink -> Deep Royal Blue
  const startFill = isCu ? '#38bdf8' : '#f472b6';
  const endFill = isCu ? '#84cc16' : '#1d4ed8';
  const curFill = prog > 0.35 ? endFill : startFill;

  return (
    <svg viewBox="0 0 640 370" className="w-full h-full select-none">
      {/* Original Aqua Complex Tube */}
      <rect x="78" y="96" width="82" height="196" rx="38" fill="#ffffff" fillOpacity="0.45" className="stroke-slate-500" strokeWidth="2.4" />
      <rect x="81" y="158" width="76" height="131" rx="34" fill={startFill} fillOpacity="0.72" />
      <text x="119" y="82" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-700 dark:fill-slate-300">
        {isCu ? '[Cu(H₂O)₆]²⁺' : '[Co(H₂O)₆]²⁺'}
      </text>

      {/* Arrow */}
      <text x="184" y="218" textAnchor="middle" fontSize="22" fontWeight="800" fill="#2563eb">
        →
      </text>

      {/* Chloro Complex Tube */}
      <rect x="208" y="96" width="94" height="196" rx="44" fill="#ffffff" fillOpacity="0.45" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
      <rect x="211" y="158" width="88" height="131" rx="40" fill={curFill} fillOpacity="0.82" />
      {isActive && (
        <circle cx="255" cy={96 + ((phase * 1.4) % 1) * 62} r="4.8" fill="#94a3b8" />
      )}
      <text x="255" y="82" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-900 dark:fill-white">
        + HCl đặc ({isCu ? '[CuCl₄]²⁻' : '[CoCl₄]²⁻'})
      </text>

      {/* Explanation Panel */}
      <rect x="332" y="80" width="282" height="214" rx="14" className="fill-slate-50 dark:fill-slate-800/80 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.8" />
      <text x="473" y="110" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#2563eb">
        Phản ứng thế phối tử H₂O bằng Cl⁻
      </text>
      <text x="348" y="144" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
        {isCu ? '• Ban đầu: Bát diện [Cu(H₂O)₆]²⁺ (xanh lam)' : '• Ban đầu: Bát diện [Co(H₂O)₆]²⁺ (hồng)'}
      </text>
      <text x="348" y="174" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
        {isCu ? '• Thêm HCl đặc: Tứ diện [CuCl₄]²⁻ (xanh lục/vàng)' : '• Thêm HCl đặc: Tứ diện [CoCl₄]²⁻ (xanh dương)'}
      </text>
      <text x="348" y="204" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
        • Pha loãng bằng H₂O → Trở về màu ban đầu
      </text>
      <rect x="346" y="228" width="252" height="46" rx="10" fill="#dbeafe" />
      <text x="472" y="256" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1d4ed8">
        {isCu ? '[Cu(H₂O)₆]²⁺ + 4Cl⁻ ⇌ [CuCl₄]²⁻ + 6H₂O' : '[Co(H₂O)₆]²⁺ + 4Cl⁻ ⇌ [CoCl₄]²⁻ + 6H₂O'}
      </text>

      <rect x="24" y="318" width="592" height="36" rx="10" className="fill-slate-100 dark:fill-slate-800" />
      <text x="320" y="341" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
        Thay đổi phối tử làm thay đổi cấu trúc không gian (bát diện ↔ tứ diện) và màu sắc đặc trưng của phức chất
      </text>
    </svg>
  );
}
