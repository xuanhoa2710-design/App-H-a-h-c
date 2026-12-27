import React from 'react';
import { Grade10TextbookSimStage, type Grade10TextbookParams } from './Grade10TextbookSims';

export interface Grade10SimParams extends Grade10TextbookParams {
  atomElement: 'Li' | 'C' | 'O' | 'Na' | 'Cl' | 'Ca';
  bondMode: 'nacl' | 'h2o' | 'cl2';
  hclConc: number; // 0.5 to 2.0 M
  znPowder: boolean;
  rateTemp: number; // 25 to 60 C
  enthalpyMode: 'exo' | 'endo';
  halogenSalt: 'NaBr' | 'NaI';
  alkaliMetal: 'Na' | 'K';
  halideReduceSalt: 'NaCl' | 'NaBr' | 'NaI';
}

interface Props {
  simId: string;
  phase: number; // continuous animation clock in seconds
  progress: number; // 0..1 accumulated reaction progress
  isActive: boolean;
  showLabels: boolean;
  params: Grade10SimParams;
}

const ATOM_SPECS: Record<
  Grade10SimParams['atomElement'],
  {
    name: string;
    z: number;
    n: number;
    shells: number[];
    config: string;
    kind: string;
  }
> = {
  Li: { name: 'Lithium', z: 3, n: 4, shells: [2, 1], config: '1s² 2s¹', kind: 'Kim loại kiềm (IA)' },
  C: { name: 'Carbon', z: 6, n: 6, shells: [2, 4], config: '1s² 2s² 2p²', kind: 'Phi kim (IVA)' },
  O: { name: 'Oxygen', z: 8, n: 8, shells: [2, 6], config: '1s² 2s² 2p⁴', kind: 'Phi kim mạnh (VIA)' },
  Na: { name: 'Sodium', z: 11, n: 12, shells: [2, 8, 1], config: '1s² 2s² 2p⁶ 3s¹', kind: 'Kim loại mạnh (IA)' },
  Cl: { name: 'Chlorine', z: 17, n: 18, shells: [2, 8, 7], config: '1s² 2s² 2p⁶ 3s² 3p⁵', kind: 'Phi kim Halogen (VIIA)' },
  Ca: { name: 'Calcium', z: 20, n: 20, shells: [2, 8, 8, 2], config: '1s² 2s² 2p⁶ 3s² 3p⁶ 4s²', kind: 'Kim loại kiềm thổ (IIA)' },
};

const SHELL_NAMES = ['K (n=1)', 'L (n=2)', 'M (n=3)', 'N (n=4)'];

export function Grade10SimulationStage({
  simId,
  phase,
  progress,
  isActive,
  showLabels,
  params,
}: Props) {
  if (
    simId === 'g10-ionic-conductivity' ||
    simId === 'g10-catalyst-h2o2' ||
    simId === 'g10-bleaching-cl2'
  ) {
    return (
      <Grade10TextbookSimStage
        simId={simId}
        phase={phase}
        progress={progress}
        isActive={isActive}
        showLabels={showLabels}
        params={params}
      />
    );
  }

  // 1. ATOM MODEL
  if (simId === 'g10-atom-model') {
    const spec = ATOM_SPECS[params.atomElement];
    const cx = 290;
    const cy = 185;
    const radii = [48, 84, 120, 152];

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Background subtle grid */}
        <defs>
          <radialGradient id="nucGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx={cx} cy={cy} r="44" fill="url(#nucGlow)" />

        {/* Electron shells */}
        {spec.shells.map((count, sIdx) => {
          const r = radii[sIdx];
          const isOuter = sIdx === spec.shells.length - 1;
          const speed = (sIdx % 2 === 0 ? 1 : -1) * (1.25 / (sIdx + 1));
          return (
            <g key={sIdx}>
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke={isOuter ? '#0284c7' : '#94a3b8'}
                strokeWidth={isOuter ? 2 : 1.4}
                strokeDasharray={isOuter ? 'none' : '5 4'}
                opacity={isOuter ? 0.9 : 0.65}
              />
              {showLabels && (
                <text
                  x={cx + r + 5}
                  y={cy - 4}
                  fontSize="10"
                  fontWeight="600"
                  className="fill-slate-500 dark:fill-slate-400"
                >
                  {SHELL_NAMES[sIdx]}
                </text>
              )}
              {Array.from({ length: count }).map((_, eIdx) => {
                const angle = (eIdx / count) * Math.PI * 2 + phase * speed;
                const ex = cx + Math.cos(angle) * r;
                const ey = cy + Math.sin(angle) * r;
                return (
                  <g key={eIdx} transform={`translate(${ex}, ${ey})`}>
                    <circle
                      r={isOuter ? 7 : 5.5}
                      fill={isOuter ? '#0284c7' : '#38bdf8'}
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                    <text
                      y="3"
                      textAnchor="middle"
                      fontSize="8.5"
                      fontWeight="700"
                      fill="#ffffff"
                    >
                      e⁻
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Nucleus */}
        <circle cx={cx} cy={cy} r="23" fill="#dc2626" stroke="#fee2e2" strokeWidth="3" />
        <text x={cx} y={cy - 2} textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">
          +{spec.z}
        </text>
        <text x={cx} y={cy + 12} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fecaca">
          {params.atomElement}
        </text>

        {/* Side Info Readout Card */}
        <g transform="translate(462, 26)">
          <rect
            width="162"
            height="172"
            rx="12"
            className="fill-sky-50/90 dark:fill-slate-800/90 stroke-sky-200 dark:stroke-slate-700"
            strokeWidth="1.5"
          />
          <text x="14" y="25" fontSize="12" fontWeight="800" className="fill-sky-800 dark:fill-cyan-300">
            {params.atomElement} — {spec.name}
          </text>
          <text x="14" y="46" fontSize="11" className="fill-slate-700 dark:fill-slate-200" fontFamily="monospace">
            Z = {spec.z} · N = {spec.n}
          </text>
          <text x="14" y="64" fontSize="11" className="fill-slate-700 dark:fill-slate-200" fontFamily="monospace">
            Số khối A = {spec.z + spec.n}
          </text>
          <text x="14" y="88" fontSize="10.5" fontWeight="700" className="fill-slate-500 dark:fill-slate-400">
            Cấu hình electron:
          </text>
          <text x="14" y="106" fontSize="10.5" fontWeight="700" className="fill-sky-700 dark:fill-cyan-300" fontFamily="monospace">
            {spec.config}
          </text>
          <text x="14" y="130" fontSize="10.5" fontWeight="700" className="fill-slate-500 dark:fill-slate-400">
            Lớp ngoài cùng:
          </text>
          <text x="14" y="148" fontSize="11" fontWeight="700" className="fill-emerald-700 dark:fill-emerald-400">
            {spec.shells[spec.shells.length - 1]}e ({spec.kind})
          </text>
        </g>

        {showLabels && (
          <text
            x="290"
            y="356"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="600"
            className="fill-slate-600 dark:fill-slate-300"
          >
            Phân bố lớp vỏ: {spec.shells.join(' / ')} · Trạng thái: {isActive ? 'Đang quay quanh hạt nhân' : 'Đã tạm dừng'}
          </text>
        )}
      </svg>
    );
  }

  // 2. CHEMICAL BONDING (NaCl / H2O / Cl2)
  if (simId === 'g10-chemical-bond') {
    const bonded = isActive ? Math.min(1, progress * 1.4) : 0;
    const smooth = bonded * bonded * (3 - 2 * bonded); // smoothstep

    if (params.bondMode === 'nacl') {
      const naX = 165 + smooth * 65;
      const clX = 475 - smooth * 65;
      const transferT = Math.min(1, Math.max(0, (smooth - 0.15) / 0.7));
      const eX = naX + 78 + transferT * (clX - 78 - (naX + 78));
      const eY = 185 - Math.sin(transferT * Math.PI) * 58;

      return (
        <svg viewBox="0 0 640 370" className="w-full h-full select-none">
          {/* Electrostatic Attraction Glow when bonded */}
          {transferT > 0.8 && (
            <g opacity={(transferT - 0.8) * 5}>
              <line
                x1={naX + 58}
                y1={185}
                x2={clX - 78}
                y2={185}
                stroke="#f59e0b"
                strokeWidth="3"
                strokeDasharray="6 4"
              />
              {showLabels && (
                <text x="320" y="160" textAnchor="middle" fontSize="11" fontWeight="700" fill="#d97706">
                  Lực hút tĩnh điện
                </text>
              )}
            </g>
          )}

          {/* Na atom / Na+ ion */}
          <g transform={`translate(${naX}, 185)`}>
            <circle r="34" fill="none" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="4 3" />
            <circle r="56" fill="none" stroke="#0284c7" strokeWidth="1.8" />
            {transferT < 0.95 && (
              <circle
                r="78"
                fill="none"
                stroke="#f97316"
                strokeWidth="1.5"
                strokeDasharray="5 4"
                opacity={1 - transferT}
              />
            )}
            <circle r="20" fill="#2563eb" stroke="#dbeafe" strokeWidth="2.5" />
            <text y="5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
              Na
            </text>
            {/* 8 electrons on L shell */}
            {Array.from({ length: 8 }).map((_, i) => {
              const a = (i / 8) * Math.PI * 2 + phase * 0.45;
              return <circle key={i} cx={Math.cos(a) * 56} cy={Math.sin(a) * 56} r="4.5" fill="#38bdf8" />;
            })}
            {transferT > 0.7 && (
              <g transform="translate(46, -54)">
                <circle r="13" fill="#dc2626" />
                <text y="4" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">
                  +1
                </text>
              </g>
            )}
            {showLabels && (
              <text y="108" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
                {transferT > 0.7 ? 'Cation Na⁺ (2, 8)' : 'Nguyên tử Na (2, 8, 1)'}
              </text>
            )}
          </g>

          {/* Cl atom / Cl- ion */}
          <g transform={`translate(${clX}, 185)`}>
            <circle r="34" fill="none" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 3" />
            <circle r="56" fill="none" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 3" />
            <circle r="78" fill="none" stroke="#16a34a" strokeWidth="2" />
            <circle r="21" fill="#15803d" stroke="#dcfce7" strokeWidth="2.5" />
            <text y="5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
              Cl
            </text>
            {/* 7 valence electrons on M shell */}
            {Array.from({ length: 7 }).map((_, i) => {
              const a = ((i + 0.5) / 8) * Math.PI * 2 + Math.PI * 0.125;
              return <circle key={i} cx={Math.cos(a) * 78} cy={Math.sin(a) * 78} r="5" fill="#22c55e" />;
            })}
            {transferT > 0.7 && (
              <g transform="translate(56, -64)">
                <circle r="13" fill="#0284c7" />
                <text y="4" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">
                  −1
                </text>
              </g>
            )}
            {showLabels && (
              <text y="108" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
                {transferT > 0.7 ? 'Anion Cl⁻ (2, 8, 8)' : 'Nguyên tử Cl (2, 8, 7)'}
              </text>
            )}
          </g>

          {/* Transferred Valence Electron */}
          <g transform={`translate(${eX}, ${eY})`}>
            <circle r="8.5" fill="#f97316" stroke="#fff" strokeWidth="2" />
            <text y="3" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">
              e⁻
            </text>
          </g>

          {showLabels && (
            <text x="320" y="34" textAnchor="middle" fontSize="13" fontWeight="700" className="fill-sky-800 dark:fill-cyan-300">
              {transferT > 0.75
                ? 'Liên kết Ion hình thành: Na⁺ hút Cl⁻ tạo phân tử NaCl bền vững (Octet)'
                : 'Na nhường 1 electron lớp ngoài cùng sang cho nguyên tử Cl →'}
            </text>
          )}
        </svg>
      );
    }

    if (params.bondMode === 'h2o') {
      const dist = 128 - smooth * 48;
      const oX = 320;
      const oY = 165;
      const angleL = (128 * Math.PI) / 180;
      const angleR = (52 * Math.PI) / 180;
      const h1X = oX + Math.cos(angleL) * dist;
      const h1Y = oY + Math.sin(angleL) * dist;
      const h2X = oX + Math.cos(angleR) * dist;
      const h2Y = oY + Math.sin(angleR) * dist;
      const osc = Math.sin(phase * 3) * 4;

      return (
        <svg viewBox="0 0 640 370" className="w-full h-full select-none">
          {/* Oxygen */}
          <g transform={`translate(${oX}, ${oY})`}>
            <circle r="64" fill="#e0f2fe" fillOpacity="0.45" stroke="#dc2626" strokeWidth="2" />
            <circle r="24" fill="#dc2626" stroke="#fee2e2" strokeWidth="2.5" />
            <text y="5" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">
              O
            </text>
            {/* 2 lone pairs on top */}
            <circle cx="-18" cy="-54" r="5" fill="#dc2626" />
            <circle cx="-6" cy="-58" r="5" fill="#dc2626" />
            <circle cx="6" cy="-58" r="5" fill="#dc2626" />
            <circle cx="18" cy="-54" r="5" fill="#dc2626" />
            {smooth > 0.6 && showLabels && (
              <text x="58" y="-44" fontSize="13" fontWeight="800" fill="#dc2626">
                δ⁻ (Hút e mạnh)
              </text>
            )}
          </g>

          {/* Hydrogen 1 & 2 */}
          {[
            { x: h1X, y: h1Y, labelX: -66 },
            { x: h2X, y: h2Y, labelX: 46 },
          ].map((h, i) => (
            <g key={i} transform={`translate(${h.x}, ${h.y})`}>
              <circle r="38" fill="#dbeafe" fillOpacity="0.4" stroke="#0284c7" strokeWidth="1.8" />
              <circle r="15" fill="#0284c7" stroke="#e0f2fe" strokeWidth="2" />
              <text y="4" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">
                H
              </text>
              {smooth > 0.6 && showLabels && (
                <text x={h.labelX} y="16" fontSize="12" fontWeight="800" fill="#0284c7">
                  δ⁺
                </text>
              )}
            </g>
          ))}

          {/* Shared polar electron pairs shifted closer to O */}
          {smooth > 0.3 && (
            <g>
              <circle cx={oX - 30 + osc * 0.3} cy={oY + 38} r="5.5" fill="#f59e0b" stroke="#fff" strokeWidth="1.2" />
              <circle cx={oX - 20 + osc * 0.3} cy={oY + 46} r="5.5" fill="#0284c7" stroke="#fff" strokeWidth="1.2" />
              <circle cx={oX + 30 - osc * 0.3} cy={oY + 38} r="5.5" fill="#f59e0b" stroke="#fff" strokeWidth="1.2" />
              <circle cx={oX + 20 - osc * 0.3} cy={oY + 46} r="5.5" fill="#0284c7" stroke="#fff" strokeWidth="1.2" />
            </g>
          )}

          {showLabels && (
            <>
              <text x="320" y="34" textAnchor="middle" fontSize="13" fontWeight="700" className="fill-sky-800 dark:fill-cyan-300">
                Liên kết cộng hóa trị có cực trong phân tử H₂O (Góc liên kết 104,5°)
              </text>
              <text x="320" y="340" textAnchor="middle" fontSize="11.5" className="fill-slate-600 dark:fill-slate-300">
                Cặp electron dùng chung bị kéo lệch về phía nguyên tử Oxygen có độ âm điện lớn hơn
              </text>
            </>
          )}
        </svg>
      );
    }

    // Non-polar Cl2
    const gap = 125 - smooth * 63;
    const osc = Math.sin(phase * 3.5) * 3;
    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {[-1, 1].map((dir) => (
          <g key={dir} transform={`translate(${320 + dir * gap}, 185)`}>
            <circle r="76" fill="#dcfce7" fillOpacity="0.38" stroke="#16a34a" strokeWidth="2" />
            <circle r="23" fill="#15803d" stroke="#dcfce7" strokeWidth="2.5" />
            <text y="5" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">
              Cl
            </text>
            {/* 6 non-bonding valence electrons */}
            {[-2.3, -1.5, -0.7, 0.7, 1.5, 2.3].map((ang, i) => {
              const a = dir === -1 ? Math.PI + ang * 0.7 : ang * 0.7;
              return <circle key={i} cx={Math.cos(a) * 76} cy={Math.sin(a) * 76} r="4.8" fill="#16a34a" />;
            })}
          </g>
        ))}

        {/* Shared symmetric electron pair right in center */}
        <g transform={`translate(320, ${185 + osc})`}>
          <circle cy="-9" r="6.5" fill="#16a34a" stroke="#fff" strokeWidth="1.5" />
          <circle cy="9" r="6.5" fill="#0284c7" stroke="#fff" strokeWidth="1.5" />
        </g>

        {showLabels && (
          <>
            <text x="320" y="34" textAnchor="middle" fontSize="13" fontWeight="700" className="fill-emerald-800 dark:fill-emerald-300">
              Liên kết cộng hóa trị không cực trong phân tử Cl₂ (Cl–Cl)
            </text>
            <text x="320" y="330" textAnchor="middle" fontSize="11.5" className="fill-slate-600 dark:fill-slate-300">
              Cặp electron chung nằm chính giữa hai nguyên tử Cl (Δχ = 0)
            </text>
          </>
        )}
      </svg>
    );
  }

  // 3. REACTION RATE (Zn + HCl + Gas Syringe)
  if (simId === 'g10-reaction-rate') {
    const rateMultiplier =
      (params.hclConc / 1.0) * (params.znPowder ? 2.1 : 1.0) * (1 + (params.rateTemp - 25) * 0.035);
    const gasFraction = Math.min(1, progress * rateMultiplier * 0.75);
    const gasMl = Math.round(gasFraction * 100);
    const pistonX = 415 + gasFraction * 135;
    const bubbleCount = isActive && gasFraction < 0.99 ? Math.min(14, Math.max(3, Math.round(rateMultiplier * 4))) : 0;

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Lab Bench */}
        <line x1="35" y1="322" x2="605" y2="322" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="3" />

        {/* Erlenmeyer Flask */}
        <path
          d="M 132 108 L 132 155 L 72 296 Q 66 314 84 314 L 220 314 Q 238 314 232 296 L 172 155 L 172 108"
          fill="#f8fafc"
          fillOpacity="0.12"
          className="stroke-slate-600 dark:stroke-slate-400"
          strokeWidth="2.8"
        />
        {/* Rubber Stopper */}
        <path d="M 129 94 L 175 94 L 171 114 L 133 114 Z" fill="#475569" />

        {/* HCl Solution */}
        <path
          d="M 97 238 L 74 295 Q 69 311 86 311 L 218 311 Q 235 311 230 295 L 207 238 Z"
          fill="#bae6fd"
          fillOpacity={0.35 + (params.hclConc / 2) * 0.35}
        />

        {/* Zinc piece or powder */}
        {params.znPowder ? (
          <g fill="#64748b" opacity={Math.max(0.25, 1 - gasFraction * 0.75)}>
            {[110, 124, 138, 152, 166, 180, 192, 118, 146, 174].map((x, i) => (
              <circle key={i} cx={x} cy={304 - (i % 2) * 5} r="4.5" />
            ))}
          </g>
        ) : (
          <rect
            x={136 + gasFraction * 8}
            y={294 + gasFraction * 6}
            width={Math.max(12, 32 - gasFraction * 18)}
            height={Math.max(8, 16 - gasFraction * 7)}
            rx="4"
            fill="#64748b"
            stroke="#334155"
            strokeWidth="1.5"
          />
        )}

        {/* Rising H2 Bubbles */}
        {Array.from({ length: bubbleCount }).map((_, i) => {
          const t = ((phase * rateMultiplier * 0.65 + i * 0.17) % 1);
          const bx = 115 + ((i * 23) % 75) + Math.sin(phase * 4 + i) * 4;
          const by = 300 - t * 140;
          return (
            <circle
              key={i}
              cx={bx}
              cy={by}
              r={2.5 + (i % 3) * 1.1}
              fill="#ffffff"
              stroke="#0284c7"
              strokeWidth="1.2"
              opacity={1 - t * 0.4}
            />
          );
        })}

        {/* Moving H+ and Zn2+ ions inside liquid */}
        {showLabels && (
          <>
            <g transform={`translate(${112 + Math.sin(phase * 2) * 14}, ${265 + Math.cos(phase * 2.2) * 8})`}>
              <circle r="10" fill="#dc2626" />
              <text y="3.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">
                H⁺
              </text>
            </g>
            {gasFraction > 0.12 && (
              <g transform={`translate(${185 + Math.cos(phase * 1.8) * 12}, ${276 - Math.sin(phase * 2) * 10})`}>
                <circle r="11" fill="#475569" />
                <text y="3.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fff">
                  Zn²⁺
                </text>
              </g>
            )}
          </>
        )}

        {/* Delivery tube to Gas Syringe */}
        <path
          d="M 152 94 L 152 64 Q 152 54 162 54 L 350 54 Q 360 54 360 64 L 360 154 L 395 154"
          fill="none"
          className="stroke-slate-500 dark:stroke-slate-400"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {isActive && gasFraction < 0.99 && (
          <path
            d="M 152 94 L 152 64 Q 152 54 162 54 L 350 54 Q 360 54 360 64 L 360 154 L 395 154"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.5"
            strokeDasharray="6 10"
            strokeDashoffset={-phase * 40 * rateMultiplier}
          />
        )}

        {/* Gas Syringe */}
        <rect
          x="395"
          y="128"
          width="175"
          height="52"
          rx="6"
          fill="#f0f9ff"
          fillOpacity="0.25"
          className="stroke-slate-600 dark:stroke-slate-400"
          strokeWidth="2.5"
        />
        {/* Collected H2 Gas Fill */}
        <rect x="397" y="131" width={Math.max(4, pistonX - 397)} height="46" rx="3" fill="#bae6fd" fillOpacity="0.5" />
        {/* Syringe Graduation Marks */}
        {[0, 25, 50, 75, 100].map((v, idx) => (
          <g key={v} transform={`translate(${415 + idx * 33.75}, 128)`}>
            <line y1="0" y2="9" className="stroke-slate-500" strokeWidth="1.4" />
            <text y="-5" textAnchor="middle" fontSize="9" fontFamily="monospace" className="fill-slate-500">
              {v}
            </text>
          </g>
        ))}
        {/* Syringe Plunger */}
        <rect x={pistonX} y="131" width="12" height="46" rx="2" fill="#334155" />
        <line x1={pistonX + 12} y1="154" x2={pistonX + 42} y2="154" stroke="#475569" strokeWidth="5" />
        <rect x={pistonX + 40} y="140" width="6" height="28" rx="2" fill="#475569" />

        {/* Digital Readout Box */}
        <g transform="translate(395, 212)">
          <rect width="196" height="86" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="14" y="24" fontSize="10.5" fontWeight="700" fill="#7dd3fc">
            ĐO THỂ TÍCH KHÍ H₂ THU ĐƯỢC
          </text>
          <text x="14" y="54" fontSize="22" fontWeight="800" fontFamily="monospace" fill="#bef264">
            {gasMl} mL
          </text>
          <text x="14" y="74" fontSize="10.5" fontFamily="monospace" fill="#cbd5e1">
            Tốc độ tương đối: {rateMultiplier.toFixed(1)}× ({params.rateTemp}°C)
          </text>
        </g>

        {showLabels && (
          <>
            <text x="152" y="345" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
              {params.znPowder ? 'Bột Zn mịn' : 'Viên Zn nguyên'} + HCl {params.hclConc.toFixed(1)} M
            </text>
            <text x="485" y="106" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-sky-700 dark:fill-cyan-300">
              Xy-lanh thu khí H₂ (mL)
            </text>
          </>
        )}
      </svg>
    );
  }

  // 4. ENTHALPY (Exo vs Endo + Live Energy Diagram)
  if (simId === 'g10-enthalpy') {
    const isExo = params.enthalpyMode === 'exo';
    const frac = Math.min(1, progress * 1.15);
    const temp = isExo ? 25 + frac * 44 : 25 - frac * 22;
    const mercuryH = Math.max(16, Math.min(112, 34 + (temp / 75) * 78));

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* LEFT: Calorimeter Beaker + Thermometer */}
        <g transform="translate(26, 20)">
          {/* Beaker */}
          <rect
            x="44"
            y="145"
            width="168"
            height="145"
            rx="10"
            fill="none"
            className="stroke-slate-600 dark:stroke-slate-400"
            strokeWidth="2.8"
          />
          {/* Solution */}
          <rect
            x="47"
            y="185"
            width="162"
            height="102"
            rx="7"
            fill={isExo ? '#fed7aa' : '#bae6fd'}
            fillOpacity={0.38 + frac * 0.42}
          />

          {/* Heat Waves (Outward red for Exo, Inward cyan for Endo) */}
          {isActive && frac > 0.05 && (
            <g opacity={0.85}>
              {[0, 1, 2].map((i) => {
                const shift = ((phase * 1.2 + i * 0.33) % 1) * 18;
                const d = isExo ? shift : 18 - shift;
                return (
                  <g key={i} stroke={isExo ? '#ef4444' : '#0284c7'} strokeWidth="2" fill="none">
                    <path d={`M ${34 - d} ${190 + i * 32} l -10 -5 m 10 5 l -10 5`} />
                    <path d={`M ${222 + d} ${190 + i * 32} l 10 -5 m -10 5 l 10 5`} />
                  </g>
                );
              })}
            </g>
          )}

          {/* Thermometer */}
          <rect x="118" y="34" width="18" height="196" rx="9" fill="#ffffff" stroke="#475569" strokeWidth="2" />
          <circle cx="127" cy="236" r="15" fill={isExo ? '#dc2626' : '#0284c7'} stroke="#475569" strokeWidth="2" />
          <rect
            x="123"
            y={228 - mercuryH}
            width="8"
            height={mercuryH}
            rx="3"
            fill={isExo ? '#dc2626' : '#0284c7'}
          />

          {/* Digital Temp Readout */}
          <rect x="148" y="42" width="88" height="44" rx="8" fill="#1e293b" stroke={isExo ? '#f87171' : '#38bdf8'} strokeWidth="1.5" />
          <text x="192" y="61" textAnchor="middle" fontSize="9" fill="#94a3b8" fontWeight="700">
            NHIỆT KẾ
          </text>
          <text
            x="192"
            y="78"
            textAnchor="middle"
            fontSize="14"
            fontWeight="800"
            fontFamily="monospace"
            fill={isExo ? '#fca5a5' : '#7dd3fc'}
          >
            {temp.toFixed(1)} °C
          </text>

          {showLabels && (
            <text x="128" y="318" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
              {isExo ? 'CaO + H₂O (Tỏa nhiệt ra ngoài)' : 'Ba(OH)₂·8H₂O + NH₄Cl (Thu nhiệt)'}
            </text>
          )}
        </g>

        {/* RIGHT: Live Energy Profile Diagram */}
        <g transform="translate(310, 34)">
          <rect
            width="302"
            height="284"
            rx="14"
            className="fill-sky-50/70 dark:fill-slate-800/70 stroke-sky-200 dark:stroke-slate-700"
            strokeWidth="1.5"
          />
          <text x="151" y="26" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            Biểu đồ biến thiên Enthalpy (ΔᵣH°₂₉₈)
          </text>

          {/* Axes */}
          <line x1="42" y1="248" x2="278" y2="248" className="stroke-slate-500" strokeWidth="2" />
          <line x1="42" y1="248" x2="42" y2="54" className="stroke-slate-500" strokeWidth="2" />
          <text x="20" y="66" fontSize="10" fontWeight="700" className="fill-slate-500">
            H
          </text>
          <text x="160" y="268" textAnchor="middle" fontSize="10" fontWeight="600" className="fill-slate-500">
            Tiến trình phản ứng →
          </text>

          {/* Reactants & Products Levels */}
          {(() => {
            const yStart = isExo ? 112 : 204;
            const yEnd = isExo ? 204 : 112;
            const yPeak = 76;
            const curX = 68 + frac * 176;
            // Smooth curve from (68, yStart) over peak (156, yPeak) to (244, yEnd)
            const curY =
              frac < 0.5
                ? yStart + (yPeak - yStart) * Math.sin(frac * Math.PI)
                : yEnd + (yPeak - yEnd) * Math.sin(frac * Math.PI);

            return (
              <>
                <line x1="56" y1={yStart} x2="112" y2={yStart} stroke="#0284c7" strokeWidth="3.5" />
                <line x1="204" y1={yEnd} x2="266" y2={yEnd} stroke="#059669" strokeWidth="3.5" />
                <path
                  d={`M 84 ${yStart} Q 156 ${yPeak - 14} 235 ${yEnd}`}
                  fill="none"
                  stroke={isExo ? '#dc2626' : '#0284c7'}
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />
                {/* ΔrH Arrow */}
                <line
                  x1="156"
                  y1={yStart}
                  x2="156"
                  y2={yEnd}
                  stroke={isExo ? '#dc2626' : '#0284c7'}
                  strokeWidth="2.5"
                />
                <polygon
                  points={
                    isExo
                      ? `156,${yEnd} 150,${yEnd - 9} 162,${yEnd - 9}`
                      : `156,${yEnd} 150,${yEnd + 9} 162,${yEnd + 9}`
                  }
                  fill={isExo ? '#dc2626' : '#0284c7'}
                />
                <text
                  x="166"
                  y={(yStart + yEnd) / 2 + 4}
                  fontSize="11.5"
                  fontWeight="800"
                  fill={isExo ? '#dc2626' : '#0284c7'}
                >
                  {isExo ? 'ΔᵣH°₂₉₈ < 0' : 'ΔᵣH°₂₉₈ > 0'}
                </text>

                {/* Animated Progress Dot */}
                <circle cx={curX} cy={curY} r="6.5" fill={isExo ? '#dc2626' : '#0284c7'} stroke="#fff" strokeWidth="2" />

                {showLabels && (
                  <>
                    <text x="84" y={yStart - 8} textAnchor="middle" fontSize="10" fontWeight="700" className="fill-sky-700 dark:fill-cyan-300">
                      Chất đầu
                    </text>
                    <text x="235" y={yEnd - 8} textAnchor="middle" fontSize="10" fontWeight="700" className="fill-emerald-700 dark:fill-emerald-400">
                      Sản phẩm
                    </text>
                  </>
                )}
              </>
            );
          })()}
        </g>
      </svg>
    );
  }

  // 5. HALOGEN OXIDIZING POWER (Cl2 + NaBr / NaI)
  if (simId === 'g10-halogen') {
    const isNaI = params.halogenSalt === 'NaI';
    const colorT = Math.min(1, progress * 1.1);
    const liquidColor = isNaI
      ? `rgba(${Math.round(224 - colorT * 185)}, ${Math.round(242 - colorT * 210)}, ${Math.round(254 - colorT * 105)}, ${0.35 + colorT * 0.55})`
      : `rgba(${Math.round(224 - colorT * 30)}, ${Math.round(242 - colorT * 150)}, ${Math.round(254 - colorT * 238)}, ${0.35 + colorT * 0.52})`;

  return (
    <svg viewBox="0 0 640 370" className="w-full h-full select-none">
      {/* Cl2 Gas Cylinder / Generator on Left */}
      <g transform="translate(55, 118)">
        <rect x="10" y="34" width="96" height="168" rx="16" fill="#ecfccb" stroke="#65a30d" strokeWidth="2.5" />
        <rect x="38" y="14" width="40" height="22" rx="4" fill="#475569" />
        <text x="58" y="114" textAnchor="middle" fontSize="18" fontWeight="800" fill="#4d7c0f">
          Cl₂
        </text>
        <text x="58" y="136" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#3f6212">
          Khí vàng lục
        </text>
      </g>

      {/* Delivery Tube */}
      <path
        d="M 113 132 L 113 70 Q 113 58 125 58 L 355 58 Q 367 58 367 70 L 367 270"
        fill="none"
        className="stroke-slate-500 dark:stroke-slate-400"
        strokeWidth="5"
      />
      {isActive && (
        <path
          d="M 113 132 L 113 70 Q 113 58 125 58 L 355 58 Q 367 58 367 70 L 367 270"
          fill="none"
          stroke="#a3e635"
          strokeWidth="2.6"
          strokeDasharray="7 9"
          strokeDashoffset={-phase * 48}
        />
      )}

      {/* Reaction Test Tube / Cylinder */}
      <rect
        x="306"
        y="92"
        width="126"
        height="214"
        rx="18"
        fill="none"
        className="stroke-slate-600 dark:stroke-slate-400"
        strokeWidth="2.8"
      />
      {/* NaOH safety cotton plug at top */}
      <ellipse cx="369" cy="100" rx="54" ry="10" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 2" />
      {showLabels && (
        <text x="448" y="104" fontSize="10.5" fontWeight="600" className="fill-slate-500 dark:fill-slate-400">
          Bông tẩm NaOH hút Cl₂ dư
        </text>
      )}

      {/* Halide Solution */}
      <rect x="309" y="160" width="120" height="143" rx="14" fill={liquidColor} />

      {/* Bubbling Cl2 */}
      {isActive &&
        [0, 1, 2, 3, 4, 5].map((i) => {
          const t = (phase * 0.8 + i * 0.17) % 1;
          return (
            <circle
              key={i}
              cx={367 + Math.sin(phase * 5 + i) * 14}
              cy={274 - t * 108}
              r={4 - t * 1.2}
              fill="#bef264"
              stroke="#4d7c0f"
              strokeWidth="1"
              opacity={1 - t * 0.6}
            />
          );
        })}

      {/* Molecular/Ion Displacement Callout */}
      <g transform="translate(456, 154)">
        <rect
          width="164"
          height="138"
          rx="12"
          className="fill-sky-50/90 dark:fill-slate-800/90 stroke-sky-200 dark:stroke-slate-700"
          strokeWidth="1.5"
        />
        <text x="14" y="24" fontSize="11" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
          Hiện tượng quan sát
        </text>
        <text x="14" y="46" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
          Dung dịch ban đầu:
        </text>
        <text x="14" y="63" fontSize="11" fontWeight="700" className="fill-sky-700 dark:fill-cyan-300">
          {isNaI ? 'NaI + Hồ tinh bột' : 'Dung dịch NaBr'}
        </text>
        <text x="14" y="88" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
          Sau khi sục Cl₂:
        </text>
        <text
          x="14"
          y="106"
          fontSize="11.5"
          fontWeight="800"
          fill={isNaI ? '#4338ca' : '#c2410c'}
        >
          {colorT < 0.2
            ? 'Đang bắt đầu phản ứng...'
            : isNaI
            ? 'Xanh tím đậm (sinh I₂)'
            : 'Vàng cam/nâu (sinh Br₂)'}
        </text>
        <text x="14" y="126" fontSize="10" fontFamily="monospace" className="fill-slate-500">
          Tiến độ: {Math.round(colorT * 100)}%
        </text>
      </g>

      {showLabels && (
        <text x="369" y="338" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isNaI ? 'Cl₂ + 2NaI → 2NaCl + I₂ (làm xanh hồ tinh bột)' : 'Cl₂ + 2NaBr → 2NaCl + Br₂ (màu vàng cam)'}
        </text>
      )}
    </svg>
    );
  }

  // 6. ALKALI METALS (Na / K) + WATER (PHENOLPHTHALEIN)
  if (simId === 'g10-alkali-water') {
    const isK = params.alkaliMetal === 'K';
    const prog = Math.min(1, progress * (isK ? 1.45 : 1.0));
    const skitterX = 250 + Math.sin(phase * (isK ? 7.5 : 4.2)) * (isK ? 95 : 75) * (1 - prog * 0.4);
    const pelletR = Math.max(4, 14 - prog * 9);
    const pinkAlpha = Math.min(0.75, 0.08 + prog * 0.7);

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Glass Trough */}
        <rect
          x="64"
          y="150"
          width="370"
          height="168"
          rx="12"
          fill="none"
          className="stroke-slate-600 dark:stroke-slate-400"
          strokeWidth="2.8"
        />
        {/* Water + Phenolphthalein turning pink */}
        <rect x="67" y="190" width="364" height="125" rx="8" fill="#bae6fd" fillOpacity="0.35" />
        <rect x="67" y="190" width="364" height="125" rx="8" fill="#ec4899" fillOpacity={pinkAlpha} />

        {/* Pink trail ripple behind skittering metal */}
        {isActive && (
          <ellipse cx={skitterX} cy="196" rx={34 + Math.sin(phase * 8) * 10} ry="7" fill="#db2777" fillOpacity="0.55" />
        )}

        {/* Skittering Metal Droplet */}
        <circle cx={skitterX} cy="189" r={pelletR} fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
        <text x={skitterX} y="193" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">
          {params.alkaliMetal}
        </text>

        {/* Lilac-Violet Flame for Potassium (K) */}
        {isK && isActive && prog < 0.96 && (
          <g transform={`translate(${skitterX}, 178) scale(${0.95 + Math.sin(phase * 18) * 0.16})`}>
            <path d="M 0 0 C -16 -18 -10 -44 0 -58 C 10 -44 16 -18 0 0 Z" fill="#a855f7" fillOpacity="0.88" />
            <path d="M 0 -4 C -7 -14 -5 -30 0 -38 C 5 -30 7 -14 0 -4 Z" fill="#f5d0fe" />
          </g>
        )}

        {/* H2 Gas Fizzing Bubbles + Vapor */}
        {isActive &&
          prog < 0.96 &&
          [0, 1, 2, 3, 4].map((i) => {
            const t = (phase * (isK ? 1.8 : 1.1) + i * 0.2) % 1;
            return (
              <circle
                key={i}
                cx={skitterX + (i - 2) * 10 + Math.sin(phase * 6 + i) * 6}
                cy={186 - t * 72}
                r={3.5 - t * 1.2}
                fill="#ffffff"
                stroke="#38bdf8"
                strokeWidth="1.2"
                opacity={1 - t * 0.6}
              />
            );
          })}

        {/* Comparison Telemetry Box */}
        <g transform="translate(454, 72)">
          <rect
            width="166"
            height="236"
            rx="14"
            className="fill-sky-50/90 dark:fill-slate-800/90 stroke-sky-200 dark:stroke-slate-700"
            strokeWidth="1.5"
          />
          <text x="14" y="26" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            Phản ứng {params.alkaliMetal} + H₂O
          </text>
          <text x="14" y="52" fontSize="10.5" fontWeight="700" className="fill-sky-700 dark:fill-cyan-300">
            Tốc độ phản ứng:
          </text>
          <text x="14" y="70" fontSize="11.5" fontWeight="800" fill={isK ? '#dc2626' : '#0284c7'}>
            {isK ? 'Rất mãnh liệt (tự bốc cháy)' : 'Mạnh, chạy nhanh trên mặt nước'}
          </text>
          <text x="14" y="100" fontSize="10.5" fontWeight="700" className="fill-slate-600 dark:fill-slate-300">
            Màu ngọn lửa:
          </text>
          <text x="14" y="118" fontSize="11.5" fontWeight="800" fill={isK ? '#9333ea' : '#64748b'}>
            {isK ? 'Tím hoa cà (ion K⁺)' : 'Không cháy / hơi vàng nhẹ'}
          </text>
          <text x="14" y="148" fontSize="10.5" fontWeight="700" className="fill-slate-600 dark:fill-slate-300">
            Chỉ thị Phenolphthalein:
          </text>
          <text x="14" y="166" fontSize="11.5" fontWeight="800" fill="#db2777">
            Hóa hồng đậm ({params.alkaliMetal}OH)
          </text>
          <text x="14" y="200" fontSize="10.5" fontFamily="monospace" className="fill-slate-600 dark:fill-slate-300">
            Tính kim loại: K &gt; Na &gt; Li
          </text>
        </g>

        {showLabels && (
          <text x="249" y="346" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            2{params.alkaliMetal} + 2H₂O → 2{params.alkaliMetal}OH + H₂↑ (Dung dịch chuyển màu hồng)
          </text>
        )}
      </svg>
    );
  }

  // 7. HALIDE REDUCING POWER (NaCl / NaBr / NaI + conc. H2SO4)
  if (simId === 'g10-halide-h2so4') {
    const salt = params.halideReduceSalt;
    const prog = Math.min(1, progress * 1.15);
    const dropY = 86 + ((phase * 2.4) % 1) * 140;

    const vaporStyle =
      salt === 'NaCl'
        ? { color: '#e2e8f0', text: 'Khói trắng HCl↑ (Trao đổi)', sub: 'Cl⁻ không khử được H₂SO₄ đặc', badge: '#0284c7' }
        : salt === 'NaBr'
        ? { color: '#ea580c', text: 'Hơi nâu đỏ Br₂↑ + Khí SO₂↑', sub: 'Br⁻ khử S⁺⁶ → S⁺⁴ (SO₂)', badge: '#ea580c' }
        : { color: '#7e22ce', text: 'Hơi tím thẫm I₂↑ + Khí H₂S↑', sub: 'I⁻ khử mạnh S⁺⁶ → S⁻² (H₂S)', badge: '#7e22ce' };

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Dropper with conc. H2SO4 */}
        <g transform="translate(212, 18)">
          <rect x="8" y="0" width="16" height="24" rx="8" fill="#475569" />
          <path d="M 10 24 L 22 24 L 19 68 L 13 68 Z" fill="#fef3c7" stroke="#64748b" strokeWidth="1.8" />
          {showLabels && (
            <text x="36" y="42" fontSize="11.5" fontWeight="700" className="fill-amber-700 dark:fill-amber-300">
              H₂SO₄ đặc (98%)
            </text>
          )}
        </g>

        {/* Falling H2SO4 Droplet */}
        {isActive && <circle cx="228" cy={dropY} r="4.2" fill="#f59e0b" />}

        {/* Test Tube */}
        <rect
          x="182"
          y="108"
          width="92"
          height="208"
          rx="42"
          fill="#ffffff"
          fillOpacity="0.35"
          className="stroke-slate-600 dark:stroke-slate-400"
          strokeWidth="2.8"
        />

        {/* Vapor Plume inside and rising out of Test Tube */}
        {prog > 0.08 && (
          <g opacity={Math.min(0.88, prog * 0.9)}>
            <rect x="186" y="120" width="84" height="140" rx="22" fill={vaporStyle.color} fillOpacity="0.58" />
            {[0, 1, 2, 3].map((i) => {
              const t = (phase * 0.75 + i * 0.25) % 1;
              return (
                <circle
                  key={i}
                  cx={228 + Math.sin(phase * 3 + i * 1.5) * 18}
                  cy={128 - t * 65}
                  r={12 + t * 14}
                  fill={vaporStyle.color}
                  fillOpacity={(1 - t) * 0.55}
                />
              );
            })}
          </g>
        )}

        {/* White Halide Salt Crystals at Bottom */}
        <path d="M 190 278 Q 228 266 266 278 Q 262 310 228 310 Q 194 310 190 278 Z" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
        <text x="228" y="298" textAnchor="middle" fontSize="11" fontWeight="800" fill="#334155">
          {salt} rắn
        </text>

        {/* Result Panel */}
        <g transform="translate(328, 86)">
          <rect
            width="284"
            height="206"
            rx="14"
            className="fill-sky-50/90 dark:fill-slate-800/90 stroke-sky-200 dark:stroke-slate-700"
            strokeWidth="1.5"
          />
          <text x="16" y="28" fontSize="12.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            Kết quả: {salt} + H₂SO₄ đặc
          </text>
          <text x="16" y="60" fontSize="12" fontWeight="800" fill={vaporStyle.badge}>
            {vaporStyle.text}
          </text>
          <text x="16" y="84" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
            {vaporStyle.sub}
          </text>
          <text x="16" y="122" fontSize="11" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
            So sánh tính khử ion Halide:
          </text>
          {/* Increasing Reducing Power Meter */}
          <rect x="16" y="134" width="250" height="14" rx="7" fill="#e2e8f0" />
          <rect
            x="16"
            y="134"
            width={salt === 'NaCl' ? 45 : salt === 'NaBr' ? 148 : 250}
            height="14"
            rx="7"
            fill={vaporStyle.badge}
          />
          <text x="16" y="168" fontSize="11" fontFamily="monospace" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
            Cl⁻ (rất yếu) &lt; Br⁻ (trung bình) &lt; I⁻ (mạnh)
          </text>
        </g>

        {showLabels && (
          <text x="228" y="346" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            {salt === 'NaCl'
              ? 'NaCl + H₂SO₄ đặc → NaHSO₄ + HCl↑'
              : salt === 'NaBr'
              ? '2NaBr + 2H₂SO₄ đặc → Na₂SO₄ + Br₂↑ + SO₂↑ + 2H₂O'
              : '8NaI + 5H₂SO₄ đặc → 4Na₂SO₄ + 4I₂↑ + H₂S↑ + 4H₂O'}
          </text>
        )}
      </svg>
    );
  }

  // 8. HALIDE IDENTIFICATION WITH AgNO3 (4 SIDE-BY-SIDE TUBES)
  if (simId === 'g10-halide-agno3') {
    const prog = Math.min(1, progress * 1.25);
    const dropY = 66 + ((phase * 2.2) % 1) * 116;

    const tubes = [
      { x: 112, label: 'NaF', pptColor: null, pptName: 'Không kết tủa', sub: 'AgF tan' },
      { x: 250, label: 'NaCl', pptColor: '#f8fafc', pptName: 'AgCl↓ Trắng', sub: 'Kết tủa trắng' },
      { x: 388, label: 'NaBr', pptColor: '#fef08a', pptName: 'AgBr↓ Vàng nhạt', sub: 'Vàng kem' },
      { x: 526, label: 'NaI', pptColor: '#eab308', pptName: 'AgI↓ Vàng đậm', sub: 'Vàng đậm' },
    ];

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Top AgNO3 Dropper Bar */}
        <rect x="78" y="18" width="484" height="32" rx="8" fill="#1e293b" />
        <text x="320" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="#7dd3fc">
          Nhỏ đồng thời dung dịch thuốc thử AgNO₃ 0,1 M vào 4 ống nghiệm
        </text>

        {/* Wooden Test Tube Rack */}
        <rect x="46" y="294" width="548" height="14" rx="4" fill="#92400e" />
        <rect x="56" y="160" width="528" height="10" rx="3" fill="#b45309" fillOpacity="0.65" />

        {tubes.map((tb) => (
          <g key={tb.label}>
            {/* Dropper Nozzle & Falling Droplet */}
            <rect x={tb.x - 4} y="50" width="8" height="16" fill="#64748b" />
            {isActive && prog < 0.96 && <circle cx={tb.x} cy={dropY} r="3.8" fill="#38bdf8" />}

            {/* Test Tube */}
            <rect
              x={tb.x - 28}
              y="108"
              width="56"
              height="186"
              rx="26"
              fill="#ffffff"
              fillOpacity="0.45"
              className="stroke-slate-600 dark:stroke-slate-400"
              strokeWidth="2.5"
            />
            {/* Solution */}
            <rect x={tb.x - 25} y="182" width="50" height="109" rx="22" fill="#e0f2fe" fillOpacity="0.65" />

            {/* Precipitate Cloud & Settled Layer */}
            {tb.pptColor && prog > 0.12 && (
              <>
                <rect
                  x={tb.x - 24}
                  y={220 + (1 - prog) * 35}
                  width="48"
                  height={Math.max(10, prog * 70)}
                  rx="20"
                  fill={tb.pptColor}
                  fillOpacity={Math.min(0.95, prog * 1.1)}
                  stroke="#94a3b8"
                  strokeWidth="1"
                />
              </>
            )}

            {/* Labels */}
            <text x={tb.x} y="96" textAnchor="middle" fontSize="12.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
              {tb.label}
            </text>
            {showLabels && (
              <>
                <text x={tb.x} y="328" textAnchor="middle" fontSize="11.5" fontWeight="800" className="fill-sky-800 dark:fill-cyan-300">
                  {tb.pptName}
                </text>
                <text x={tb.x} y="346" textAnchor="middle" fontSize="10" className="fill-slate-500 dark:fill-slate-400">
                  {tb.sub}
                </text>
              </>
            )}
          </g>
        ))}
      </svg>
    );
  }

  // 9. REDOX REACTION (KMnO4 + FeSO4 / H2SO4)
  const prog = Math.min(1, progress * 1.05);
  const dropY = 82 + ((phase * 2.5) % 1) * 138;
  // Solution shifts from pale green (Fe2+) -> pale yellow (Fe3+) -> pink-purple when slight excess KMnO4
  const flaskFill =
    prog > 0.88
      ? '#d8b4fe'
      : `rgb(${Math.round(220 + prog * 34)}, ${Math.round(252 - prog * 12)}, ${Math.round(231 - prog * 95)})`;

  return (
    <svg viewBox="0 0 640 370" className="w-full h-full select-none">
      {/* Burette with vivid purple KMnO4 */}
      <rect x="170" y="18" width="24" height="86" rx="3" fill="#ffffff" stroke="#475569" strokeWidth="2" />
      <rect x="172" y={24 + prog * 45} width="20" height={Math.max(18, 76 - prog * 45)} fill="#9333ea" />
      <path d="M 178 104 L 186 104 L 182 122 Z" fill="#475569" />
      {showLabels && (
        <text x="206" y="54" fontSize="11.5" fontWeight="800" fill="#7e22ce">
          Dung dịch KMnO₄ (màu tím)
        </text>
      )}

      {/* Falling purple KMnO4 droplet */}
      {isActive && <circle cx="182" cy={dropY} r="4.5" fill="#9333ea" />}

      {/* Erlenmeyer Flask */}
      <path
        d="M 162 156 L 162 190 L 116 296 Q 110 314 128 314 L 236 314 Q 254 314 248 296 L 202 190 L 202 156"
        fill="#ffffff"
        fillOpacity="0.2"
        className="stroke-slate-600 dark:stroke-slate-400"
        strokeWidth="2.8"
      />
      {/* Acidified FeSO4 -> Fe2(SO4)3 Solution */}
      <path
        d="M 139 240 L 118 296 Q 114 311 130 311 L 234 311 Q 250 311 246 296 L 225 240 Z"
        fill={flaskFill}
        fillOpacity="0.88"
      />
      {/* Instant decolorizing swirl ring where purple droplet hits */}
      {isActive && prog <= 0.88 && (
        <circle cx="182" cy="248" r={8 + ((phase * 2.5) % 1) * 20} fill="none" stroke="#a855f7" strokeWidth="2" opacity={1 - ((phase * 2.5) % 1)} />
      )}

      {/* Electron Transfer Panel */}
      <g transform="translate(316, 80)">
        <rect
          width="298"
          height="226"
          rx="14"
          className="fill-sky-50/90 dark:fill-slate-800/90 stroke-sky-200 dark:stroke-slate-700"
          strokeWidth="1.5"
        />
        <text x="16" y="28" fontSize="12.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
          Sự trao đổi electron (Oxi hóa – Khử)
        </text>
        <text x="16" y="58" fontSize="11.5" fontWeight="700" fill="#15803d">
          Chất khử: Fe²⁺ → Fe³⁺ + 1e (×5)
        </text>
        <text x="16" y="82" fontSize="11.5" fontWeight="700" fill="#7e22ce">
          Chất oxi hóa: MnO₄⁻ + 8H⁺ + 5e → Mn²⁺ + 4H₂O
        </text>

        <text x="16" y="118" fontSize="11" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
          Lượng Fe²⁺ đã bị oxi hóa thành Fe³⁺:
        </text>
        <rect x="16" y="128" width="264" height="12" rx="6" fill="#e2e8f0" />
        <rect x="16" y="128" width={264 * Math.min(1, prog / 0.88)} height="12" rx="6" fill="#ca8a04" />

        <text x="16" y="168" fontSize="11.5" fontWeight="800" fill={prog > 0.88 ? '#9333ea' : '#0369a1'}>
          {prog > 0.88
            ? 'Đã hết Fe²⁺! Dư 1 giọt KMnO₄ → Dung dịch hồng tím'
            : 'Màu tím KMnO₄ bị mất màu ngay lập tức → Vàng nhạt Fe³⁺'}
        </text>
        <text x="16" y="198" fontSize="10.5" fontFamily="monospace" className="fill-slate-500 dark:fill-slate-400">
          Tỉ lệ chuẩn: 5 mol Fe²⁺ : 1 mol MnO₄⁻
        </text>
      </g>

      {showLabels && (
        <text x="182" y="346" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          Dung dịch FeSO₄ + H₂SO₄ loãng
        </text>
      )}
    </svg>
  );
}
