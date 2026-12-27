import React from 'react';
import { Grade12TextbookSimStage, type Grade12TextbookParams } from './Grade12TextbookSims';

export interface Grade12SimParams extends Grade12TextbookParams {
  electrolysisSol: 'CuSO4' | 'NaCl';
  refiningOrPlating: 'refine-cu' | 'plate-au' | 'plate-ag' | 'plate-cu';
  organicMode: 'ester' | 'glucose';
  sapStarchMode: 'saponification' | 'starch-i2';
  amineBiuretMode: 'aniline-br2' | 'biuret';
  corrosionMode: 'fe-cu' | 'zn-ship';
  complexMode: 'cu-nh3' | 'cu-hcl' | 'fe-ions';
}

interface Props {
  simId: string;
  phase: number;
  progress: number;
  isActive: boolean;
  showLabels: boolean;
  params: Grade12SimParams;
}

export function Grade12SimulationStage({
  simId,
  phase,
  progress,
  isActive,
  showLabels,
  params,
}: Props) {
  if (
    simId === 'g12-starch-cellulose-hydrolysis' ||
    simId === 'g12-protein-coagulation' ||
    simId === 'g12-polymer-nylon' ||
    simId === 'g12-metal-reactivity' ||
    simId === 'g12-alkali-flame-hardwater'
  ) {
    return (
      <Grade12TextbookSimStage
        simId={simId}
        phase={phase}
        progress={progress}
        isActive={isActive}
        showLabels={showLabels}
        params={params}
      />
    );
  }

  // 1. PIN GALVANI Zn - Cu (Faithful animated version of the reference screenshot!)
  if (simId === 'g12-galvani-zncu') {
    const saltBridgeIn = isActive;
    const wear = Math.min(1, progress * 0.85);
    const znWidth = Math.max(14, 30 - wear * 10);
    const cuWidth = 30 + wear * 10;
    const cuSolOpacity = Math.max(0.28, 0.72 - wear * 0.35);

    // Electron stream positions along top wire (from Zn x=115 to Voltmeter x=240..360 to Cu x=485)
    const ePath = 'M 115 162 L 115 58 L 245 58 M 355 58 L 485 58 L 485 162';

    return (
      <svg viewBox="0 0 640 385" className="w-full h-full select-none">
        {/* Connecting Wire (Anode dark wire + Cathode red wire) */}
        <path d="M 118 166 L 118 58 L 250 58" fill="none" stroke="#1e293b" strokeWidth="4" />
        <path d="M 390 58 L 516 58 L 516 166" fill="none" stroke="#dc2626" strokeWidth="4" />

        {/* Animated Electron Flow Dashes (yellow/amber pulses moving Zn -> Cu) */}
        {saltBridgeIn && (
          <>
            <path
              d="M 118 166 L 118 58 L 250 58"
              fill="none"
              stroke="#facc15"
              strokeWidth="3.2"
              strokeDasharray="8 14"
              strokeDashoffset={-phase * 48}
            />
            <path
              d="M 390 58 L 516 58 L 516 166"
              fill="none"
              stroke="#facc15"
              strokeWidth="3.2"
              strokeDasharray="8 14"
              strokeDashoffset={-phase * 48}
            />
          </>
        )}

        {/* Electron Flow Direction Label */}
        {showLabels && (
          <text
            x="184"
            y="44"
            textAnchor="middle"
            fontSize="12"
            fontWeight="800"
            fill={saltBridgeIn ? '#d97706' : '#94a3b8'}
          >
            {saltBridgeIn ? 'Dòng electron (e⁻) →' : 'Mạch hở (Không có dòng e⁻)'}
          </text>
        )}

        {/* Digital Voltmeter */}
        <g transform="translate(248, 22)">
          <rect width="144" height="72" rx="10" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="12" y="10" width="120" height="36" rx="5" fill={saltBridgeIn ? '#d9f99d' : '#cbd5e1'} />
          <text
            x="72"
            y="35"
            textAnchor="middle"
            fontSize="20"
            fontWeight="800"
            fontFamily="monospace"
            fill="#0f172a"
          >
            {saltBridgeIn ? '1.102 V' : '0.000 V'}
          </text>
          <text x="72" y="61" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#cbd5e1">
            VÔN KẾ
          </text>
        </g>

        {/* LEFT BEAKER (ZnSO4 1 M) */}
        <g>
          <rect
            x="54"
            y="186"
            width="174"
            height="156"
            rx="10"
            fill="none"
            className="stroke-slate-600 dark:stroke-slate-400"
            strokeWidth="2.8"
          />
          <rect x="57" y="212" width="168" height="127" rx="7" fill="#e2e8f0" fillOpacity="0.6" />
          {/* Zn Electrode (corroding thinner over time) */}
          <rect
            x={118 - znWidth / 2}
            y="154"
            width={znWidth}
            height="152"
            rx="3"
            fill="#94a3b8"
            stroke="#475569"
            strokeWidth="1.8"
          />
          {showLabels && (
            <>
              <text x="118" y="143" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#dc2626">
                Anode (−)
              </text>
              <text x="118" y="324" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
                Thanh Zn
              </text>
              <text x="141" y="366" textAnchor="middle" fontSize="12.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
                Dung dịch ZnSO₄ 1 M
              </text>
            </>
          )}
          {/* Animated Zn2+ ion leaving Zn electrode */}
          {saltBridgeIn && (
            <g
              transform={`translate(${134 + ((phase * 0.55) % 1) * 44}, ${246 + Math.sin(phase * 3) * 8})`}
              opacity={1 - ((phase * 0.55) % 1) * 0.3}
            >
              <circle r="13" fill="#475569" />
              <text y="3.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">
                Zn²⁺
              </text>
            </g>
          )}
        </g>

        {/* RIGHT BEAKER (CuSO4 1 M) */}
        <g>
          <rect
            x="412"
            y="186"
            width="174"
            height="156"
            rx="10"
            fill="none"
            className="stroke-slate-600 dark:stroke-slate-400"
            strokeWidth="2.8"
          />
          <rect x="415" y="212" width="168" height="127" rx="7" fill="#60a5fa" fillOpacity={cuSolOpacity} />
          {/* Cu Electrode (thickening over time) */}
          <rect
            x={516 - cuWidth / 2}
            y="154"
            width={cuWidth}
            height="152"
            rx="3"
            fill="#b45309"
            stroke="#78350f"
            strokeWidth="1.8"
          />
          {showLabels && (
            <>
              <text x="516" y="143" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#2563eb">
                Cathode (+)
              </text>
              <text x="516" y="324" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#9a3412">
                Thanh Cu
              </text>
              <text x="499" y="366" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1d4ed8">
                Dung dịch CuSO₄ 1 M
              </text>
            </>
          )}
          {/* Animated Cu2+ ion moving onto Cu electrode */}
          {saltBridgeIn && (
            <g transform={`translate(${448 + ((phase * 0.55) % 1) * 48}, ${262 + Math.cos(phase * 3) * 8})`}>
              <circle r="13" fill="#1d4ed8" />
              <text y="3.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">
                Cu²⁺
              </text>
            </g>
          )}
        </g>

        {/* SALT BRIDGE (lifts up smoothly when pulled out!) */}
        <g transform={`translate(0, ${saltBridgeIn ? 0 : -52})`} opacity={saltBridgeIn ? 1 : 0.45}>
          <path
            d="M 192 262 L 192 156 Q 192 138 210 138 L 430 138 Q 448 138 448 156 L 448 262"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="24"
            strokeLinecap="round"
          />
          <path
            d="M 192 262 L 192 156 Q 192 138 210 138 L 430 138 Q 448 138 448 156 L 448 262"
            fill="none"
            stroke="#fef9c3"
            strokeWidth="18"
            strokeLinecap="round"
          />
          {showLabels && (
            <text x="320" y="121" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
              Cầu muối (KCl / KNO₃){!saltBridgeIn ? ' — ĐÃ RÚT' : ''}
            </text>
          )}
          {/* Moving Cl- (left) and K+ (right) ions inside salt bridge */}
          {saltBridgeIn && (
            <>
              <g transform={`translate(${308 - ((phase * 0.45) % 1) * 95}, 138)`}>
                <circle r="10.5" fill="#dc2626" />
                <text y="3.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">
                  Cl⁻
                </text>
              </g>
              <g transform={`translate(${332 + ((phase * 0.45) % 1) * 95}, 138)`}>
                <circle r="10.5" fill="#2563eb" />
                <text y="3.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">
                  K⁺
                </text>
              </g>
            </>
          )}
        </g>

        {/* Subtle invisible reference to ePath to keep TS clean */}
        <path d={ePath} fill="none" stroke="none" />
      </svg>
    );
  }

  // 2. ELECTROLYSIS OF SOLUTION (CuSO4 / NaCl with membrane)
  if (simId === 'g12-electrolysis-sol') {
    const isCu = params.electrolysisSol === 'CuSO4';
    const prog = Math.min(1, progress * 0.9);
    const solColor = isCu
      ? `rgba(2, 132, 199, ${Math.max(0.18, 0.62 - prog * 0.4)})`
      : '#e0f2fe';

    return (
      <svg viewBox="0 0 640 385" className="w-full h-full select-none">
        {/* DC Power Source */}
        <g transform="translate(242, 18)">
          <rect width="156" height="58" rx="10" fill="#1e293b" stroke={isActive ? '#38bdf8' : '#64748b'} strokeWidth="2" />
          <text x="78" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#94a3b8">
            NGUỒN ĐIỆN 1 CHIỀU
          </text>
          <text x="78" y="46" textAnchor="middle" fontSize="15" fontWeight="800" fontFamily="monospace" fill={isActive ? '#bef264' : '#cbd5e1'}>
            DC 9.0 V · {isActive ? 'BẬT' : 'TẮT'}
          </text>
        </g>

        {/* Wires: Left Cathode (-), Right Anode (+) */}
        <path d="M 242 47 L 194 47 L 194 148" fill="none" stroke="#2563eb" strokeWidth="3.5" />
        <path d="M 398 47 L 446 47 L 446 148" fill="none" stroke="#dc2626" strokeWidth="3.5" />

        {/* Electron Flow: From Anode (+) through Power Supply to Cathode (-) */}
        {isActive && (
          <>
            <path
              d="M 446 148 L 446 47 L 398 47"
              fill="none"
              stroke="#facc15"
              strokeWidth="2.8"
              strokeDasharray="7 11"
              strokeDashoffset={-phase * 44}
            />
            <path
              d="M 242 47 L 194 47 L 194 148"
              fill="none"
              stroke="#facc15"
              strokeWidth="2.8"
              strokeDasharray="7 11"
              strokeDashoffset={-phase * 44}
            />
          </>
        )}

        {/* Electrolysis Tank */}
        <rect
          x="116"
          y="156"
          width="408"
          height="178"
          rx="12"
          fill="none"
          className="stroke-slate-600 dark:stroke-slate-400"
          strokeWidth="2.8"
        />
        <rect x="119" y="186" width="402" height="145" rx="8" fill={solColor} />

        {/* Pink Phenolphthalein zone at Cathode for NaCl */}
        {!isCu && prog > 0.08 && (
          <rect
            x="119"
            y="186"
            width="198"
            height="145"
            rx="8"
            fill="#f472b6"
            fillOpacity={Math.min(0.42, prog * 0.5)}
          />
        )}

        {/* Porous Membrane for NaCl */}
        {!isCu && (
          <line x1="320" y1="162" x2="320" y2="332" stroke="#64748b" strokeWidth="3" strokeDasharray="6 5" />
        )}

        {/* Graphite Cathode (-) */}
        <rect x="180" y="140" width="28" height="156" rx="4" fill="#334155" />
        {/* Copper plating layer if CuSO4 */}
        {isCu && prog > 0.05 && (
          <rect
            x={180 - prog * 5}
            y="186"
            width={28 + prog * 10}
            height="110"
            rx="4"
            fill="#c2410c"
            fillOpacity={0.92}
          />
        )}

        {/* Graphite Anode (+) */}
        <rect x="432" y="140" width="28" height="156" rx="4" fill="#334155" />

        {/* Gas Bubbles */}
        {isActive &&
          [0, 1, 2, 3, 4].map((i) => {
            const t = (phase * 0.85 + i * 0.2) % 1;
            return (
              <g key={i}>
                {/* Anode Gas: O2 (white) or Cl2 (yellow-green) */}
                <circle
                  cx={446 + Math.sin(phase * 5 + i) * 14}
                  cy={290 - t * 110}
                  r="4.2"
                  fill={isCu ? '#ffffff' : '#bef264'}
                  stroke={isCu ? '#0284c7' : '#4d7c0f'}
                  strokeWidth="1.2"
                />
                {/* Cathode H2 gas for NaCl */}
                {!isCu && (
                  <circle
                    cx={194 + Math.cos(phase * 5 + i) * 14}
                    cy={290 - t * 110}
                    r="4"
                    fill="#ffffff"
                    stroke="#2563eb"
                    strokeWidth="1.2"
                  />
                )}
              </g>
            );
          })}

        {/* Migrating ions */}
        {isActive && (
          <>
            <g transform={`translate(${295 - ((phase * 0.45) % 1) * 76}, 256)`}>
              <circle r="13" fill="#1d4ed8" />
              <text y="3.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">
                {isCu ? 'Cu²⁺' : 'H₂O'}
              </text>
            </g>
            <g transform={`translate(${345 + ((phase * 0.45) % 1) * 76}, 256)`}>
              <circle r="13" fill="#dc2626" />
              <text y="3.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">
                {isCu ? 'H₂O' : 'Cl⁻'}
              </text>
            </g>
          </>
        )}

        {showLabels && (
          <>
            <text x="194" y="130" textAnchor="middle" fontSize="12" fontWeight="800" fill="#2563eb">
              Cathode (−) · {isCu ? 'Cu bám đỏ' : 'Khí H₂↑ + OH⁻'}
            </text>
            <text x="446" y="130" textAnchor="middle" fontSize="12" fontWeight="800" fill="#dc2626">
              Anode (+) · {isCu ? 'Khí O₂↑' : 'Khí Cl₂↑'}
            </text>
            <text x="320" y="362" textAnchor="middle" fontSize="12.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
              {isCu
                ? 'Dung dịch CuSO₄ 0,5 M (Màu xanh nhạt dần, tạo H₂SO₄)'
                : 'Dung dịch NaCl bão hòa có màng ngăn xốp (Tạo NaOH + H₂ + Cl₂)'}
            </text>
          </>
        )}
      </svg>
    );
  }

  // 3. MOLTEN Al2O3 ELECTROLYSIS (HALL-HÉROULT INDUSTRIAL CELL)
  if (simId === 'g12-electrolysis-al2o3') {
    const prog = Math.min(1, progress * 0.9);
    const alPoolH = 20 + prog * 28;
    const anodeBurn = prog * 22;

    return (
      <svg viewBox="0 0 640 385" className="w-full h-full select-none">
        {/* Top Busbar (+) */}
        <rect x="132" y="32" width="376" height="16" rx="4" fill="#dc2626" />
        <text x="320" y="24" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#dc2626">
          Thanh dẫn Cực dương Anode (+) — Dòng điện DC cường độ cao (950 °C)
        </text>

        {/* Outer Steel & Carbon-Lined Cathode (-) Tank */}
        <rect x="86" y="150" width="468" height="186" rx="10" fill="#334155" stroke="#0f172a" strokeWidth="3" />
        <rect x="104" y="160" width="432" height="152" rx="6" fill="#1e293b" />

        {/* Molten Al2O3 + Cryolite (Na3AlF6) Bath */}
        <rect x="110" y="176" width="420" height="132" rx="4" fill="#fb923c" fillOpacity="0.82" />
        {/* Protective Crust */}
        <rect x="110" y="168" width="420" height="10" rx="2" fill="#fed7aa" fillOpacity="0.8" />

        {/* Liquid Aluminum Pool at Bottom */}
        <rect
          x="110"
          y={308 - alPoolH}
          width="420"
          height={alPoolH}
          rx="3"
          fill="#cbd5e1"
          stroke="#94a3b8"
          strokeWidth="1.5"
        />
        <text x="320" y={316 - alPoolH / 2} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1e293b">
          Nhôm nóng chảy (Al lỏng) lắng dưới đáy
        </text>

        {/* 3 Graphite Anode Blocks (visibly consumed slowly from bottom) */}
        {[190, 320, 450].map((ax, idx) => (
          <g key={idx}>
            <rect x={ax - 6} y="48" width="12" height="62" fill="#991b1b" />
            <rect
              x={ax - 34}
              y="108"
              width="68"
              height={Math.max(76, 118 - anodeBurn)}
              rx="5"
              fill="#334155"
              stroke="#0f172a"
              strokeWidth="2"
            />
            {/* O2 / CO2 bubbles rising around anodes */}
            {isActive &&
              [0, 1, 2].map((b) => {
                const t = (phase * 0.8 + b * 0.33 + idx * 0.15) % 1;
                return (
                  <circle
                    key={b}
                    cx={ax + (b - 1) * 28}
                    cy={214 - t * 66}
                    r="4.5"
                    fill="#fef08a"
                    stroke="#ca8a04"
                    strokeWidth="1.2"
                    opacity={1 - t * 0.5}
                  />
                );
              })}
          </g>
        ))}

        {/* Moving Al3+ downward & O2- upward */}
        {isActive && (
          <>
            {[252, 388].map((ix, i) => (
              <g key={`al-${i}`} transform={`translate(${ix}, ${194 + ((phase * 0.5 + i * 0.4) % 1) * 76})`}>
                <circle r="12" fill="#1d4ed8" />
                <text y="3.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">
                  Al³⁺
                </text>
              </g>
            ))}
            {[146, 496].map((ix, i) => (
              <g key={`o-${i}`} transform={`translate(${ix}, ${262 - ((phase * 0.5 + i * 0.5) % 1) * 70})`}>
                <circle r="12" fill="#dc2626" />
                <text y="3.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">
                  O²⁻
                </text>
              </g>
            ))}
          </>
        )}

        {showLabels && (
          <>
            <text x="320" y="92" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-amber-700 dark:fill-amber-300">
              Khí O₂ / CO₂↑ thoát ra làm mòn dần cực than chì Anode (+)
            </text>
            <text x="320" y="362" textAnchor="middle" fontSize="12.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
              Lớp lót Carbon đáy bể đóng vai trò Cực âm Cathode (−) · 2Al₂O₃ → 4Al + 3O₂↑
            </text>
          </>
        )}
      </svg>
    );
  }

  // 4. COPPER REFINING & 3-MEDAL ELECTROPLATING
  if (simId === 'g12-refining-plating') {
    const mode = params.refiningOrPlating;
    const isRefine = mode === 'refine-cu';
    const prog = Math.min(1, progress * 0.9);

    const metalStyle =
      mode === 'plate-au'
        ? { label: 'Vàng (Au)', ion: 'Au³⁺', color: '#eab308', stroke: '#a16207', sol: '#fef08a' }
        : mode === 'plate-ag'
        ? { label: 'Bạc (Ag)', ion: 'Ag⁺', color: '#cbd5e1', stroke: '#475569', sol: '#e2e8f0' }
        : { label: 'Đồng (Cu)', ion: 'Cu²⁺', color: '#c2410c', stroke: '#7c2d12', sol: '#60a5fa' };

    return (
      <svg viewBox="0 0 640 385" className="w-full h-full select-none">
        {/* DC Power Source */}
        <g transform="translate(242, 18)">
          <rect width="156" height="54" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="78" y="22" textAnchor="middle" fontSize="10" fontWeight="700" fill="#94a3b8">
            NGUỒN ĐIỆN PHÂN DC
          </text>
          <text x="78" y="42" textAnchor="middle" fontSize="13.5" fontWeight="800" fontFamily="monospace" fill={isActive ? '#bef264' : '#cbd5e1'}>
            {isRefine ? 'TINH CHẾ Cu' : `MẠ ${metalStyle.label.toUpperCase()}`}
          </text>
        </g>

        {/* Wires */}
        <path d="M 242 45 L 188 45 L 188 148" fill="none" stroke="#2563eb" strokeWidth="3.5" />
        <path d="M 398 45 L 452 45 L 452 148" fill="none" stroke="#dc2626" strokeWidth="3.5" />
        {isActive && (
          <>
            <path d="M 452 148 L 452 45 L 398 45" fill="none" stroke="#facc15" strokeWidth="2.8" strokeDasharray="7 11" strokeDashoffset={-phase * 42} />
            <path d="M 242 45 L 188 45 L 188 148" fill="none" stroke="#facc15" strokeWidth="2.8" strokeDasharray="7 11" strokeDashoffset={-phase * 42} />
          </>
        )}

        {/* Tank */}
        <rect x="108" y="152" width="424" height="184" rx="12" fill="none" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        <rect x="111" y="182" width="418" height="151" rx="8" fill={metalStyle.sol} fillOpacity="0.45" />

        {/* CATHODE (-): Either Pure Cu Plate or Medal being plated */}
        {isRefine ? (
          <g>
            <rect
              x={188 - (14 + prog * 14) / 2}
              y="148"
              width={14 + prog * 14}
              height="146"
              rx="3"
              fill="#ea580c"
              stroke="#9a3412"
              strokeWidth="2"
            />
          </g>
        ) : (
          <g transform="translate(188, 244)">
            {/* Medal hanger */}
            <line x1="0" y1="-96" x2="0" y2="-40" stroke="#475569" strokeWidth="3" />
            {/* Blank Steel Medal Core */}
            <circle r="38" fill="#64748b" stroke="#334155" strokeWidth="2.5" />
            {/* Growing Metallic Plating Layer */}
            <circle
              r="38"
              fill={metalStyle.color}
              fillOpacity={0.15 + prog * 0.85}
              stroke={metalStyle.stroke}
              strokeWidth={2 + prog * 2.5}
            />
            {/* Star Emblem */}
            <polygon
              points="0,-19 5,-6 19,-6 8,3 12,16 0,8 -12,16 -8,3 -19,-6 -5,-6"
              fill="#ffffff"
              fillOpacity={0.35 + prog * 0.5}
            />
            <text y="55" textAnchor="middle" fontSize="10.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
              Lớp mạ: {Math.round(prog * 100)}%
            </text>
          </g>
        )}

        {/* ANODE (+): Soluble Metal Bar (dissolves thinner) */}
        <rect
          x={452 - Math.max(16, 36 - prog * 16) / 2}
          y="148"
          width={Math.max(16, 36 - prog * 16)}
          height="146"
          rx="4"
          fill={isRefine ? '#7c2d12' : metalStyle.color}
          stroke={metalStyle.stroke}
          strokeWidth="2"
        />

        {/* Anode Mud (Ag, Au impurities) in Copper Refining mode */}
        {isRefine && prog > 0.1 && (
          <g>
            <ellipse cx="452" cy="322" rx={14 + prog * 34} ry={5 + prog * 4} fill="#57534e" />
            {showLabels && (
              <text x="452" y="310" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
                Bùn anode (Ag, Au)
              </text>
            )}
          </g>
        )}

        {/* Migrating Metal Ions from Anode (+) -> Cathode (-) */}
        {isActive &&
          [0, 1, 2].map((i) => {
            const t = (phase * 0.5 + i * 0.33) % 1;
            const x = 424 - t * 204;
            const y = 216 + i * 32 + Math.sin(phase * 4 + i) * 5;
            return (
              <g key={i} transform={`translate(${x}, ${y})`}>
                <circle r="13" fill={metalStyle.stroke} />
                <text y="3.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">
                  {metalStyle.ion}
                </text>
              </g>
            );
          })}

        {showLabels && (
          <>
            <text x="188" y="132" textAnchor="middle" fontSize="12" fontWeight="800" fill="#2563eb">
              Cathode (−): {isRefine ? 'Lá Cu tinh khiết (dày lên)' : 'Huy chương cần mạ'}
            </text>
            <text x="452" y="132" textAnchor="middle" fontSize="12" fontWeight="800" fill="#dc2626">
              Anode (+): {isRefine ? 'Thanh Cu thô (tan dần)' : `Thanh ${metalStyle.label} nguyên chất`}
            </text>
            <text x="320" y="364" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
              {isRefine
                ? 'Tinh chế Đồng đạt 99,99% trong dung dịch CuSO₄'
                : `Mạ điện huy chương bằng ${metalStyle.label} trong dung dịch muối chứa ${metalStyle.ion}`}
            </text>
          </>
        )}
      </svg>
    );
  }

  // 5. GRADE 12 ORGANIC LAB: ESTERIFICATION vs GLUCOSE + Cu(OH)2
  if (simId === 'g12-ester-glucose') {
    const isEster = params.organicMode === 'ester';
    const prog = Math.min(1, progress * 1.1);

  if (isEster) {
    return (
      <svg viewBox="0 0 640 385" className="w-full h-full select-none">
        {/* Water Bath Heating Flask (Left) */}
        <rect x="64" y="194" width="168" height="128" rx="10" fill="none" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.5" />
        <rect x="67" y="218" width="162" height="101" rx="7" fill="#bae6fd" fillOpacity="0.45" />
        <rect x="60" y="325" width="176" height="14" rx="4" fill="#334155" />
        {isActive && <rect x="86" y="321" width="124" height="5" rx="2" fill="#ef4444" />}

        {/* Reaction Tube */}
        <rect x="118" y="106" width="60" height="196" rx="26" fill="#ffffff" fillOpacity="0.5" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.5" />
        <rect x="121" y="218" width="54" height="81" rx="20" fill="#fef3c7" fillOpacity="0.85" />

        {/* Delivery Condenser Tube */}
        <path
          d="M 148 106 L 148 64 Q 148 52 160 52 L 424 52 Q 436 52 436 64 L 436 168"
          fill="none"
          className="stroke-slate-500 dark:stroke-slate-400"
          strokeWidth="5"
        />
        {isActive && (
          <path
            d="M 148 106 L 148 64 Q 148 52 160 52 L 424 52 Q 436 52 436 64 L 436 168"
            fill="none"
            stroke="#facc15"
            strokeWidth="2.6"
            strokeDasharray="7 10"
            strokeDashoffset={-phase * 42}
          />
        )}

        {/* Receiving Tube in Cold NaCl Saturated Solution (Right) */}
        <rect x="378" y="138" width="116" height="188" rx="20" fill="none" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.6" />
        {/* Saturated NaCl bottom layer */}
        <rect x="381" y="220" width="110" height="103" rx="16" fill="#bae6fd" fillOpacity="0.6" />
        {/* Floating Ethyl Acetate Ester Layer growing on top */}
        {prog > 0.08 && (
          <rect
            x="381"
            y={220 - prog * 36}
            width="110"
            height={Math.max(8, prog * 36)}
            rx="6"
            fill="#fde047"
            fillOpacity="0.9"
            stroke="#ca8a04"
            strokeWidth="1.4"
          />
        )}

        {showLabels && (
          <>
            <text x="148" y="362" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
              CH₃COOH + C₂H₅OH + H₂SO₄ đặc (65–70 °C)
            </text>
            <text x="436" y="362" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
              Ống hứng chứa NaCl bão hòa
            </text>
            {prog > 0.25 && (
              <text x="506" y="204" fontSize="11" fontWeight="800" fill="#a16207">
                ← Lớp Ester nổi trên
              </text>
            )}
            <text x="506" y="274" fontSize="11" fontWeight="700" className="fill-sky-700 dark:fill-cyan-300">
              ← NaCl bão hòa
            </text>
          </>
        )}
      </svg>
    );
  }

  // Glucose + Cu(OH)2 (Room Temp -> Royal Blue Complex; Heating -> Brick-Red Cu2O Precipitate)
  const heated = isActive ? prog : 0;
  const solColor =
    heated > 0.45
      ? `rgba(${Math.round(29 + (heated - 0.45) * 320)}, ${Math.round(78 + (heated - 0.45) * 140)}, ${Math.round(216 - (heated - 0.45) * 260)}, 0.82)`
      : '#1d4ed8';

  return (
    <svg viewBox="0 0 640 385" className="w-full h-full select-none">
      {/* Test Tube */}
      <rect
        x="176"
        y="62"
        width="92"
        height="228"
        rx="42"
        fill="#ffffff"
        fillOpacity="0.4"
        className="stroke-slate-600 dark:stroke-slate-400"
        strokeWidth="2.8"
      />
      {/* Solution */}
      <rect x="179" y="156" width="86" height="131" rx="38" fill={solColor} />

      {/* Brick-red Cu2O precipitate settling at bottom when heated */}
      {heated > 0.45 && (
        <ellipse
          cx="222"
          cy="272"
          rx={20 + (heated - 0.45) * 34}
          ry={8 + (heated - 0.45) * 14}
          fill="#b91c1c"
        />
      )}

      {/* Spirit Lamp Flame when heating */}
      <g transform="translate(180, 304)">
        <path d="M 12 46 L 22 14 L 62 14 L 72 46 Z" fill="#e0f2fe" stroke="#475569" strokeWidth="2" />
        {isActive && (
          <g transform={`translate(42, 8) scale(${1 + Math.sin(phase * 14) * 0.08})`}>
            <path d="M 0 0 C -10 -10 -7 -24 0 -30 C 7 -24 10 -10 0 0 Z" fill="#f97316" />
            <path d="M 0 -2 C -4 -7 -3 -15 0 -19 C 3 -15 4 -7 0 -2 Z" fill="#fde047" />
          </g>
        )}
      </g>

      {/* Two-Stage Explanation Card */}
      <g transform="translate(328, 86)">
        <rect
          width="276"
          height="208"
          rx="14"
          className="fill-sky-50/90 dark:fill-slate-800/90 stroke-sky-200 dark:stroke-slate-700"
          strokeWidth="1.5"
        />
        <text x="16" y="28" fontSize="12.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
          Hai giai đoạn thí nghiệm Glucose
        </text>
        <text x="16" y="58" fontSize="11" fontWeight="800" fill="#1d4ed8">
          1. Nhiệt độ thường (Chưa đun):
        </text>
        <text x="16" y="76" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
          Hòa tan Cu(OH)₂ tạo phức xanh lam đậm
        </text>
        <text x="16" y="94" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
          → Chứng minh nhiều nhóm –OH liền kề.
        </text>
        <text x="16" y="130" fontSize="11" fontWeight="800" fill="#b91c1c">
          2. Khi đun nóng trên đèn cồn:
        </text>
        <text x="16" y="148" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
          Tạo kết tủa đỏ gạch Cu₂O↓ lắng đáy ống
        </text>
        <text x="16" y="166" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
          → Chứng minh có nhóm chức –CHO.
        </text>
        <text x="16" y="194" fontSize="11" fontWeight="800" fill={heated > 0.55 ? '#b91c1c' : '#1d4ed8'}>
          Trạng thái: {heated > 0.55 ? 'Đã tạo kết tủa đỏ gạch Cu₂O↓' : 'Dung dịch phức xanh lam đậm'}
        </text>
      </g>

      {showLabels && (
        <text x="222" y="44" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
          Glucose + Cu(OH)₂ / NaOH
        </text>
      )}
    </svg>
    );
  }

  // 6. SAPONIFICATION & STARCH + I2 (THERMOCHROMIC REVERSIBLE COMPLEX)
  if (simId === 'g12-saponification-starch') {
    const isSap = params.sapStarchMode === 'saponification';
    const prog = Math.min(1, progress * 1.1);

    if (isSap) {
      return (
        <svg viewBox="0 0 640 385" className="w-full h-full select-none">
          {/* Beaker on Heating Plate */}
          <rect x="116" y="128" width="184" height="172" rx="12" fill="none" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
          {/* Bottom Aqueous Glycerol + NaCl Layer */}
          <rect x="119" y="206" width="178" height="91" rx="8" fill="#bae6fd" fillOpacity="0.55" />
          {/* Floating White Creamy Solid Soap Cake (RCOONa) growing on top */}
          <rect
            x="119"
            y={206 - (18 + prog * 30)}
            width="178"
            height={18 + prog * 30}
            rx="6"
            fill={prog < 0.35 ? '#fde047' : '#f8fafc'}
            stroke="#cbd5e1"
            strokeWidth="1.6"
          />
          {/* Stirring Rod */}
          <line
            x1={208 + Math.sin(phase * 4) * 14}
            y1="72"
            x2={192 - Math.sin(phase * 4) * 14}
            y2="274"
            stroke="#64748b"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Heater */}
          <rect x="108" y="304" width="200" height="16" rx="4" fill="#334155" />
          {isActive && <rect x="136" y="300" width="144" height="5" rx="2" fill="#ef4444" />}

          {/* Info Card */}
          <g transform="translate(342, 88)">
            <rect width="272" height="218" rx="14" className="fill-sky-50/90 dark:fill-slate-800/90 stroke-sky-200 dark:stroke-slate-700" strokeWidth="1.5" />
            <text x="16" y="28" fontSize="12.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
              Xà phòng hóa Dầu thực vật + NaOH
            </text>
            <text x="16" y="56" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
              • Giai đoạn 1: Đun sôi & khuấy đều hỗn hợp
            </text>
            <text x="16" y="76" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
              • Giai đoạn 2: Rót dd NaCl bão hòa → Xà
            </text>
            <text x="16" y="94" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
              phòng rắn trắng (RCOONa) nổi thành lớp!
            </text>
            <text x="16" y="132" fontSize="11" fontWeight="800" fill="#0369a1">
              Trạng thái: {prog > 0.5 ? 'Đã tách lớp xà phòng rắn trắng mịn' : 'Đang đun sôi xà phòng hóa...'}
            </text>
            <rect x="16" y="148" width="240" height="12" rx="6" fill="#e2e8f0" />
            <rect x="16" y="148" width={240 * prog} height="12" rx="6" fill="#0284c7" />
            <text x="16" y="190" fontSize="10.5" fontFamily="monospace" className="fill-emerald-700 dark:fill-emerald-400">
              Lớp dưới: Glycerol tan trong NaCl bão hòa
            </text>
          </g>

          {showLabels && (
            <text x="208" y="352" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
              Chất béo + 3NaOH →(t°) 3RCOONa (xà phòng nổi trên) + C₃H₅(OH)₃
            </text>
          )}
        </svg>
      );
    }

    // Starch + I2 (Reversible color loss on heating, color returns when cooling!)
    const heatFade = isActive ? Math.min(1, progress * 1.25) : 0;
    const blueAlpha = Math.max(0.08, 0.88 - heatFade * 0.8);
    const temp = Math.round(25 + heatFade * 58);

    return (
      <svg viewBox="0 0 640 385" className="w-full h-full select-none">
        {/* Test Tube */}
        <rect x="172" y="64" width="90" height="222" rx="40" fill="#ffffff" fillOpacity="0.4" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        <rect x="175" y="156" width="84" height="127" rx="36" fill={`rgba(49, 46, 129, ${blueAlpha})`} />

        {/* Spirit Lamp */}
        <g transform="translate(175, 298)">
          <path d="M 12 46 L 22 14 L 62 14 L 72 46 Z" fill="#e0f2fe" stroke="#475569" strokeWidth="2" />
          {isActive && (
            <g transform={`translate(42, 8) scale(${1 + Math.sin(phase * 14) * 0.08})`}>
              <path d="M 0 0 C -10 -10 -7 -24 0 -30 C 7 -24 10 -10 0 0 Z" fill="#f97316" />
              <path d="M 0 -2 C -4 -7 -3 -15 0 -19 C 3 -15 4 -7 0 -2 Z" fill="#fde047" />
            </g>
          )}
        </g>

        {/* Molecular Amylose Helix Inset */}
        <g transform="translate(318, 76)">
          <rect width="292" height="230" rx="14" className="fill-sky-50/90 dark:fill-slate-800/90 stroke-sky-200 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="16" y="28" fontSize="12.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            Cơ chế Hồ tinh bột + I₂ ({temp} °C)
          </text>
          {/* Helix coil vs uncoiled chain */}
          <path
            d={
              heatFade < 0.55
                ? 'M 32 82 C 48 54, 72 54, 88 82 C 104 110, 128 110, 144 82 C 160 54, 184 54, 200 82 C 216 110, 240 110, 256 82'
                : 'M 28 82 Q 144 74 264 82'
            }
            fill="none"
            stroke="#4338ca"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* I2 molecules trapped inside coil or floating away when heated */}
          {[76, 144, 212].map((ix, i) => (
            <circle
              key={i}
              cx={ix}
              cy={heatFade < 0.55 ? 82 : 52 + (i % 2) * 58}
              r="7"
              fill="#7e22ce"
              stroke="#fff"
              strokeWidth="1.4"
            />
          ))}
          <text x="16" y="144" fontSize="11.5" fontWeight="800" fill={heatFade > 0.6 ? '#d97706' : '#312e81'}>
            {heatFade > 0.6
              ? 'Đun nóng → Mạch xoắn duỗi ra → Mất màu!'
              : 'Nhiệt độ thường → Xoắn giữ I₂ → Xanh tím đậm'}
          </text>
          <text x="16" y="172" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
            Thử nhấn "Ngừng đun nóng" để xem màu
          </text>
          <text x="16" y="190" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
            xanh tím xuất hiện trở lại khi làm nguội!
          </text>
        </g>

        {showLabels && (
          <text x="217" y="44" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            Hồ tinh bột + vài giọt I₂
          </text>
        )}
      </svg>
    );
  }

  // 7. ANILINE + Br2 & PROTEIN BIURET COLOR REACTION
  if (simId === 'g12-amine-biuret') {
    const isAniline = params.amineBiuretMode === 'aniline-br2';
    const prog = Math.min(1, progress * 1.15);
    const dropY = 76 + ((phase * 2.3) % 1) * 116;

    return (
      <svg viewBox="0 0 640 385" className="w-full h-full select-none">
        {/* Dropper */}
        <g transform="translate(192, 16)">
          <rect x="8" y="0" width="16" height="22" rx="8" fill="#475569" />
          <path d="M 10 22 L 22 22 L 19 60 L 13 60 Z" fill={isAniline ? '#ea580c' : '#38bdf8'} stroke="#475569" strokeWidth="1.6" />
          {showLabels && (
            <text x="34" y="38" fontSize="11.5" fontWeight="800" className="fill-slate-700 dark:fill-slate-200">
              {isAniline ? 'Nhỏ nước Br₂ (nâu cam)' : 'Nhỏ dd CuSO₄ (tạo Cu(OH)₂)'}
            </text>
          )}
        </g>
        {isActive && <circle cx="208" cy={dropY} r="4.2" fill={isAniline ? '#ea580c' : '#0284c7'} />}

        {/* Test Tube */}
        <rect x="164" y="102" width="88" height="214" rx="40" fill="#ffffff" fillOpacity="0.4" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />

        {isAniline ? (
          <>
            <rect x="167" y="176" width="82" height="137" rx="36" fill="#fef3c7" fillOpacity="0.5" />
            {prog > 0.1 && (
              <rect
                x="170"
                y={260 - prog * 48}
                width="76"
                height={Math.max(18, 48 + prog * 48)}
                rx="30"
                fill="#ffffff"
                fillOpacity={Math.min(0.96, prog * 1.15)}
                stroke="#cbd5e1"
                strokeWidth="1.6"
              />
            )}
          </>
        ) : (
          /* Biuret reaction: pale egg-white + NaOH turns vivid Violet-Purple */
          <rect
            x="167"
            y="176"
            width="82"
            height="137"
            rx="36"
            fill={`rgba(${Math.round(241 - prog * 115)}, ${Math.round(245 - prog * 211)}, ${Math.round(249 - prog * 43)}, ${0.55 + prog * 0.35})`}
          />
        )}

        {/* Info Card */}
        <g transform="translate(308, 92)">
          <rect width="304" height="214" rx="14" className="fill-sky-50/90 dark:fill-slate-800/90 stroke-sky-200 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="16" y="28" fontSize="12.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            {isAniline ? 'Aniline (C₆H₅NH₂) + Nước Br₂' : 'Phản ứng màu Biuret (Protein)'}
          </text>
          {isAniline ? (
            <>
              <text x="16" y="60" fontSize="11.5" fontWeight="800" fill="#0369a1">
                Kết tủa trắng 2,4,6-tribromoaniline↓
              </text>
              <text x="16" y="88" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
                Nhóm –NH₂ đẩy electron làm vòng thơm dễ
              </text>
              <text x="16" y="106" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
                tham gia phản ứng thế ngay ở nhiệt độ thường.
              </text>
              <text x="16" y="144" fontSize="10.5" fontFamily="monospace" fontWeight="700" className="fill-emerald-700 dark:fill-emerald-400">
                C₆H₅NH₂ + 3Br₂ → C₆H₂Br₃NH₂↓ + 3HBr
              </text>
            </>
          ) : (
            <>
              <text x="16" y="60" fontSize="12" fontWeight="800" fill="#7e22ce">
                Xuất hiện phức màu TÍM Biuret đặc trưng!
              </text>
              <text x="16" y="88" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
                • Điều kiện: Có từ 2 liên kết peptide trở lên
              </text>
              <text x="16" y="108" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
                • Tripeptide, Polypeptide, Albumin: Có màu tím
              </text>
              <text x="16" y="128" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
                • Dipeptide (Gly–Ala): Không có phản ứng này
              </text>
            </>
          )}
        </g>

        {showLabels && (
          <text x="208" y="348" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            {isAniline ? 'Ống nghiệm chứa Aniline (C₆H₅NH₂)' : 'Lòng trắng trứng (Albumin) + NaOH 10%'}
          </text>
        )}
      </svg>
    );
  }

  // 8. ELECTROCHEMICAL CORROSION (Fe-Cu) & CATHODIC PROTECTION (Zn ON STEEL SHIP)
  if (simId === 'g12-corrosion-protection') {
    const isFeCu = params.corrosionMode === 'fe-cu';
    const prog = Math.min(1, progress * 0.9);
    const anodeName = isFeCu ? 'Fe' : 'Zn';
    const cathodeName = isFeCu ? 'Cu' : 'Fe (Vỏ tàu)';
    const anodeW = Math.max(16, 34 - prog * 12);

    return (
      <svg viewBox="0 0 640 385" className="w-full h-full select-none">
        {/* Top Connecting Wire (toggled by isActive) */}
        {isActive ? (
          <>
            <path d="M 192 146 L 192 52 L 448 52 L 448 146" fill="none" stroke="#1e293b" strokeWidth="4" />
            <path
              d="M 192 146 L 192 52 L 448 52 L 448 146"
              fill="none"
              stroke="#facc15"
              strokeWidth="3"
              strokeDasharray="8 12"
              strokeDashoffset={-phase * 48}
            />
            {showLabels && (
              <text x="320" y="38" textAnchor="middle" fontSize="12" fontWeight="800" fill="#d97706">
                Dòng electron (e⁻): {anodeName} → {cathodeName} (Ăn mòn điện hóa!)
              </text>
            )}
          </>
        ) : (
          <text x="320" y="48" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-500">
            Đã ngắt dây nối — Không hình thành pin điện hóa
          </text>
        )}

        {/* Electrolyte Bath (HCl or Seawater) */}
        <rect x="108" y="156" width="424" height="176" rx="12" fill="none" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        <rect x="111" y="188" width="418" height="141" rx="8" fill={isFeCu ? '#bae6fd' : '#7dd3fc'} fillOpacity="0.48" />

        {/* LEFT ANODE (Corroding: Fe in Fe-Cu, or Sacrificial Zn in Zn-Fe) */}
        <rect
          x={192 - anodeW / 2}
          y="142"
          width={anodeW}
          height="156"
          rx="4"
          fill={isFeCu ? '#64748b' : '#94a3b8'}
          stroke="#334155"
          strokeWidth="2"
        />
        {/* Dissolving Anode Ions */}
        {isActive && (
          <g transform={`translate(${218 + ((phase * 0.55) % 1) * 44}, ${246 + Math.sin(phase * 3) * 8})`}>
            <circle r="13" fill="#dc2626" />
            <text y="3.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">
              {isFeCu ? 'Fe²⁺' : 'Zn²⁺'}
            </text>
          </g>
        )}

        {/* RIGHT CATHODE (Protected: Cu or Steel Ship Hull Fe) */}
        <rect
          x="431"
          y="142"
          width="34"
          height="156"
          rx="4"
          fill={isFeCu ? '#b45309' : '#475569'}
          stroke="#1e293b"
          strokeWidth="2"
        />

        {/* Vigorous H2 Bubbles on Cathode Surface when connected */}
        {isActive &&
          [0, 1, 2, 3, 4].map((i) => {
            const t = (phase * 1.0 + i * 0.2) % 1;
            return (
              <circle
                key={i}
                cx={448 + Math.sin(phase * 5 + i) * 18}
                cy={290 - t * 108}
                r="4"
                fill="#ffffff"
                stroke="#0284c7"
                strokeWidth="1.2"
              />
            );
          })}

        {showLabels && (
          <>
            <text x="192" y="128" textAnchor="middle" fontSize="12" fontWeight="800" fill="#dc2626">
              Cực âm Anode: {anodeName} (Bị ăn mòn)
            </text>
            <text x="448" y="128" textAnchor="middle" fontSize="12" fontWeight="800" fill="#2563eb">
              Cực dương Cathode: {cathodeName} (Được bảo vệ)
            </text>
            <text x="320" y="362" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
              {isFeCu
                ? 'Dung dịch HCl loãng: Fe tan nhanh, bọt khí H₂ thoát mạnh trên bề mặt thanh Cu'
                : 'Nước biển (dd NaCl): Khối Zn hy sinh tan thay, giữ vỏ tàu thép Fe nguyên vẹn'}
            </text>
          </>
        )}
      </svg>
    );
  }

  // 9. TRANSITION METAL COMPLEXES (Cu2+ Ligand Exchange) & Fe2+/Fe3+ IDENTIFICATION
  const mode = params.complexMode;
  const prog = Math.min(1, progress * 1.15);
  const dropY = 76 + ((phase * 2.2) % 1) * 116;

  if (mode === 'fe-ions') {
    return (
      <svg viewBox="0 0 640 385" className="w-full h-full select-none">
        {/* Top NaOH Header */}
        <rect x="112" y="18" width="416" height="32" rx="8" fill="#1e293b" />
        <text x="320" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="#7dd3fc">
          Nhỏ dung dịch NaOH 1 M vào 2 ống nghiệm muối Fe²⁺ và Fe³⁺
        </text>

        {/* Left Tube: FeSO4 -> White-green Fe(OH)2 oxidizing to brown top layer */}
        <g transform="translate(186, 0)">
          {isActive && <circle cx="0" cy={dropY} r="4" fill="#38bdf8" />}
          <rect x="-42" y="106" width="84" height="202" rx="38" fill="#ffffff" fillOpacity="0.4" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
          <rect x="-39" y="180" width="78" height="125" rx="34" fill="#dcfce7" fillOpacity="0.7" />
          {prog > 0.1 && (
            <>
              <rect x="-36" y={252 - prog * 36} width="72" height={Math.max(16, 46 + prog * 36)} rx="28" fill="#86efac" fillOpacity="0.9" />
              {/* Air oxidation turning top layer reddish-brown Fe(OH)3 */}
              {prog > 0.45 && (
                <rect
                  x="-36"
                  y={252 - prog * 36}
                  width="72"
                  height={(prog - 0.45) * 44}
                  rx="8"
                  fill="#9a3412"
                  fillOpacity="0.85"
                />
              )}
            </>
          )}
          <text x="0" y="92" textAnchor="middle" fontSize="12.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            Dd FeSO₄ (Fe²⁺)
          </text>
          {showLabels && (
            <text x="0" y="336" textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803d">
              Fe(OH)₂↓ trắng xanh → hóa nâu đỏ ngoài khí trời
            </text>
          )}
        </g>

        {/* Right Tube: FeCl3 -> Immediate Reddish-Brown Fe(OH)3 */}
        <g transform="translate(454, 0)">
          {isActive && <circle cx="0" cy={dropY} r="4" fill="#38bdf8" />}
          <rect x="-42" y="106" width="84" height="202" rx="38" fill="#ffffff" fillOpacity="0.4" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
          <rect x="-39" y="180" width="78" height="125" rx="34" fill="#fef08a" fillOpacity="0.7" />
          {prog > 0.1 && (
            <rect
              x="-36"
              y={252 - prog * 40}
              width="72"
              height={Math.max(18, 46 + prog * 40)}
              rx="28"
              fill="#9a3412"
              fillOpacity={Math.min(0.95, prog * 1.15)}
            />
          )}
          <text x="0" y="92" textAnchor="middle" fontSize="12.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            Dd FeCl₃ (Fe³⁺)
          </text>
          {showLabels && (
            <text x="0" y="336" textAnchor="middle" fontSize="11" fontWeight="700" fill="#9a3412">
              Kết tủa nâu đỏ Fe(OH)₃↓ ngay lập tức
            </text>
          )}
        </g>
      </svg>
    );
  }

  // Cu2+ Complex Ligand Substitution: [Cu(H2O)6]2+ (sky blue) -> [Cu(NH3)4(H2O)2]2+ (deep royal blue) OR [CuCl4]2- (yellow-green)
  const isNH3 = mode === 'cu-nh3';
  const complexFill = isNH3
    ? `rgb(${Math.round(56 - prog * 38)}, ${Math.round(189 - prog * 155)}, ${Math.round(248 - prog * 82)})`
    : `rgb(${Math.round(56 + prog * 115)}, ${Math.round(189 - prog * 14)}, ${Math.round(248 - prog * 212)})`;

  return (
    <svg viewBox="0 0 640 385" className="w-full h-full select-none">
      {/* Dropper */}
      <g transform="translate(184, 16)">
        <rect x="8" y="0" width="16" height="22" rx="8" fill="#475569" />
        <path d="M 10 22 L 22 22 L 19 60 L 13 60 Z" fill="#e0f2fe" stroke="#475569" strokeWidth="1.6" />
        {showLabels && (
          <text x="34" y="38" fontSize="11.5" fontWeight="800" className="fill-slate-700 dark:fill-slate-200">
            {isNH3 ? 'Nhỏ dung dịch NH₃ dư' : 'Nhỏ dung dịch HCl đặc dư'}
          </text>
        )}
      </g>
      {isActive && <circle cx="200" cy={dropY} r="4.2" fill="#0284c7" />}

      {/* Test Tube */}
      <rect x="156" y="102" width="88" height="214" rx="40" fill="#ffffff" fillOpacity="0.4" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
      <rect x="159" y="172" width="82" height="141" rx="36" fill={complexFill} fillOpacity="0.9" />

      {/* Complex Geometry Diagram on Right */}
      <g transform="translate(302, 76)">
        <rect width="310" height="236" rx="14" className="fill-sky-50/90 dark:fill-slate-800/90 stroke-sky-200 dark:stroke-slate-700" strokeWidth="1.5" />
        <text x="16" y="28" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
          {isNH3 ? 'Phức bát diện [Cu(NH₃)₄(H₂O)₂]²⁺' : 'Phức tứ diện [CuCl₄]²⁻'}
        </text>

        {/* Central Cu2+ Ion + Orbiting Ligands */}
        <g transform="translate(155, 114)">
          {(isNH3 ? [0, 60, 120, 180, 240, 300] : [45, 135, 225, 315]).map((deg, idx) => {
            const rad = ((deg + phase * 18) * Math.PI) / 180;
            const lx = Math.cos(rad) * 52;
            const ly = Math.sin(rad) * 44;
            const replaced = prog > 0.25 + idx * 0.1;
            const ligandText = !replaced
              ? 'H₂O'
              : isNH3
              ? idx % 3 === 0
                ? 'H₂O'
                : 'NH₃'
              : 'Cl⁻';
            const ligandColor =
              ligandText === 'NH₃' ? '#1d4ed8' : ligandText === 'Cl⁻' ? '#65a30d' : '#0ea5e9';
            return (
              <g key={idx}>
                <line x1="0" y1="0" x2={lx} y2={ly} stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 2" />
                <g transform={`translate(${lx}, ${ly})`}>
                  <circle r="14" fill={ligandColor} stroke="#fff" strokeWidth="1.4" />
                  <text y="3.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fff">
                    {ligandText}
                  </text>
                </g>
              </g>
            );
          })}
          <circle r="17" fill="#0369a1" stroke="#e0f2fe" strokeWidth="2" />
          <text y="4" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">
            Cu²⁺
          </text>
        </g>

        <text x="155" y="196" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={isNH3 ? '#1e3a8a' : '#4d7c0f'}>
          {prog > 0.4
            ? isNH3
              ? 'Màu xanh thẫm đặc trưng!'
              : 'Màu vàng lục đặc trưng!'
            : 'Ban đầu: [Cu(H₂O)₆]²⁺ màu xanh lam'}
        </text>
        <text x="155" y="218" textAnchor="middle" fontSize="10" fontFamily="monospace" className="fill-slate-500 dark:fill-slate-400">
          Tiến độ thế phối tử: {Math.round(prog * 100)}%
        </text>
      </g>

      {showLabels && (
        <text x="200" y="348" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          Dung dịch CuSO₄ ban đầu ([Cu(H₂O)₆]²⁺)
        </text>
      )}
    </svg>
  );
}
