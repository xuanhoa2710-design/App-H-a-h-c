import React from 'react';
import { Grade11TextbookSimStage, type Grade11TextbookParams } from './Grade11TextbookSims';

export interface Grade11SimParams extends Grade11TextbookParams {
  eqTemp: 0 | 25 | 80; // °C
  eqCompressed: boolean; // piston compressed
  titrationVol: number; // 0..20 mL NaOH
  nh3DryLitmus: boolean; // wet vs dry litmus
  alkeneGas: 'C2H4' | 'CH4'; // ethylene vs methane comparison
  h2so4Target: 'sugar' | 'cu-conc' | 'cu-dilute';
  alkyneGas: 'C2H2' | 'C2H4';
  alcoholPhenolMode: 'glycerol' | 'ethanol' | 'phenol';
  acidTestMode: 'caco3' | 'litmus-zn';
}

interface Props {
  simId: string;
  phase: number;
  progress: number;
  isActive: boolean;
  showLabels: boolean;
  params: Grade11SimParams;
}

export function calcTitrationPh(volNaOH: number): number {
  const totalVol = 10 + volNaOH;
  if (Math.abs(volNaOH - 10) < 0.05) return 7.0;
  if (volNaOH < 10) {
    const hConc = ((10 - volNaOH) * 0.1) / totalVol;
    return Number((-Math.log10(Math.max(1e-7, hConc))).toFixed(2));
  }
  const ohConc = ((volNaOH - 10) * 0.1) / totalVol;
  const pOH = -Math.log10(Math.max(1e-7, ohConc));
  return Number((14 - pOH).toFixed(2));
}

export function Grade11SimulationStage({
  simId,
  phase,
  progress,
  isActive,
  showLabels,
  params,
}: Props) {
  if (
    simId === 'g11-hydrolysis-salt' ||
    simId === 'g11-so2-properties' ||
    simId === 'g11-arenes-toluene' ||
    simId === 'g11-iodoform-test'
  ) {
    return (
      <Grade11TextbookSimStage
        simId={simId}
        phase={phase}
        progress={progress}
        isActive={isActive}
        showLabels={showLabels}
        params={params}
      />
    );
  }

  // 1. CHEMICAL EQUILIBRIUM (2NO2 <-> N2O4)
  if (simId === 'g11-equilibrium') {
    // Fraction of NO2 brown molecules depends on T and Pressure
    let no2Ratio = params.eqTemp === 80 ? 0.85 : params.eqTemp === 0 ? 0.18 : 0.5;
    if (params.eqCompressed) {
      no2Ratio = Math.max(0.12, no2Ratio - 0.18);
    }
    const pistonY = params.eqCompressed ? 148 : 82;
    const chamberH = 292 - pistonY;
    const no2Count = Math.round(no2Ratio * 14);
    const n2o4Count = Math.max(1, Math.round((14 - no2Count) / 2));

    const bathColor =
      params.eqTemp === 80 ? '#fecaca' : params.eqTemp === 0 ? '#bae6fd' : '#e2e8f0';
    const gasAlpha = 0.1 + no2Ratio * 0.62;

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Temperature Water Bath Container */}
        <rect
          x="100"
          y="186"
          width="270"
          height="136"
          rx="12"
          fill={bathColor}
          fillOpacity="0.55"
          className="stroke-slate-500 dark:stroke-slate-400"
          strokeWidth="2.2"
        />
        {showLabels && (
          <text x="114" y="310" fontSize="11" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
            {params.eqTemp === 80
              ? 'Cốc nước nóng (80 °C)'
              : params.eqTemp === 0
              ? 'Cốc nước đá (0 °C)'
              : 'Nhiệt độ phòng (25 °C)'}
          </text>
        )}

        {/* Sealed Glass Syringe Cylinder */}
        <rect
          x="162"
          y="58"
          width="146"
          height="236"
          rx="10"
          fill="#ffffff"
          fillOpacity="0.7"
          className="stroke-slate-700 dark:stroke-slate-300"
          strokeWidth="2.8"
        />

        {/* Gas Color Inside Cylinder */}
        <rect
          x="165"
          y={pistonY}
          width="140"
          height={chamberH}
          rx="6"
          fill={`rgba(154, 52, 18, ${gasAlpha})`}
        />

        {/* Animated NO2 (brown) & N2O4 (light paired) molecules */}
        {Array.from({ length: no2Count }).map((_, i) => {
          const speed = params.eqTemp === 80 ? 2.1 : params.eqTemp === 0 ? 0.6 : 1.2;
          const mx = 182 + ((Math.sin(phase * speed + i * 2.1) + 1) * 0.5) * 106;
          const my =
            pistonY + 18 + ((Math.cos(phase * speed * 1.15 + i * 1.7) + 1) * 0.5) * Math.max(24, chamberH - 36);
          return (
            <g key={`no2-${i}`} transform={`translate(${mx}, ${my})`}>
              <circle r="6" fill="#9a3412" stroke="#fed7aa" strokeWidth="1.2" />
              <circle cx="-6" cy="3" r="3" fill="#dc2626" />
              <circle cx="6" cy="3" r="3" fill="#dc2626" />
            </g>
          );
        })}

        {Array.from({ length: n2o4Count }).map((_, i) => {
          const speed = params.eqTemp === 80 ? 1.5 : params.eqTemp === 0 ? 0.45 : 0.9;
          const mx = 186 + ((Math.cos(phase * speed + i * 2.7) + 1) * 0.5) * 98;
          const my =
            pistonY + 20 + ((Math.sin(phase * speed * 0.9 + i * 2.3) + 1) * 0.5) * Math.max(24, chamberH - 40);
          return (
            <g key={`n2o4-${i}`} transform={`translate(${mx}, ${my})`}>
              <rect x="-10" y="-5" width="20" height="10" rx="5" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.4" />
              <circle cx="-4" cy="0" r="3" fill="#3b82f6" />
              <circle cx="4" cy="0" r="3" fill="#3b82f6" />
            </g>
          );
        })}

        {/* Movable Piston */}
        <rect x="165" y={pistonY - 14} width="140" height="14" rx="2" fill="#334155" />
        <rect x="228" y="18" width="14" height={pistonY - 32} fill="#64748b" />
        <rect x="206" y="14" width="58" height="10" rx="4" fill="#334155" />

        {/* Live Telemetry Panel on Right */}
        <g transform="translate(402, 54)">
          <rect
            width="214"
            height="248"
            rx="14"
            className="fill-sky-50/90 dark:fill-slate-800/90 stroke-sky-200 dark:stroke-slate-700"
            strokeWidth="1.5"
          />
          <text x="16" y="28" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            Trạng thái cân bằng động
          </text>
          <text x="16" y="52" fontSize="11" fontFamily="monospace" className="fill-slate-600 dark:fill-slate-300">
            Nhiệt độ: {params.eqTemp} °C
          </text>
          <text x="16" y="72" fontSize="11" fontFamily="monospace" className="fill-slate-600 dark:fill-slate-300">
            Áp suất: {params.eqCompressed ? 'Cao (Đã nén P↑)' : 'Thường (1 atm)'}
          </text>

          {/* Composition Bars */}
          <text x="16" y="104" fontSize="10.5" fontWeight="700" fill="#9a3412">
            NO₂ (nâu đỏ): {Math.round(no2Ratio * 100)}%
          </text>
          <rect x="16" y="112" width="180" height="12" rx="6" fill="#e2e8f0" />
          <rect x="16" y="112" width={180 * no2Ratio} height="12" rx="6" fill="#9a3412" />

          <text x="16" y="148" fontSize="10.5" fontWeight="700" className="fill-sky-700 dark:fill-cyan-300">
            N₂O₄ (không màu): {Math.round((1 - no2Ratio) * 100)}%
          </text>
          <rect x="16" y="156" width="180" height="12" rx="6" fill="#e2e8f0" />
          <rect x="16" y="156" width={180 * (1 - no2Ratio)} height="12" rx="6" fill="#0284c7" />

          <text x="16" y="196" fontSize="10.5" fontWeight="700" className="fill-emerald-700 dark:fill-emerald-400">
            Chiều chuyển dịch:
          </text>
          <text x="16" y="216" fontSize="11" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            {params.eqTemp === 80
              ? '← Nghịch (tạo thêm NO₂)'
              : params.eqTemp === 0 || params.eqCompressed
              ? '→ Thuận (tạo thêm N₂O₄)'
              : '⇌ Cân bằng tại 25 °C'}
          </text>
        </g>

        {showLabels && (
          <text x="235" y="352" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            2NO₂ (nâu đỏ) ⇌ N₂O₄ (không màu) · ΔᵣH°₂₉₈ = −58 kJ
          </text>
        )}
      </svg>
    );
  }

  // 2. ACID-BASE TITRATION (Burette + Live pH Curve SVG)
  if (simId === 'g11-titration') {
    const v = params.titrationVol;
    const ph = calcTitrationPh(v);
    const liquidFill = ph >= 10.5 ? '#ec4899' : ph >= 8.2 ? '#f9a8d4' : '#e0f2fe';
    const dropY = 176 + ((phase * 3.2) % 1) * 70;

    // Build SVG polyline for pH curve (v: 0..20 -> x: 356..596, pH: 0..14 -> y: 274..64)
    const curvePts: string[] = [];
    for (let xVol = 0; xVol <= 20; xVol += 0.5) {
      const px = 356 + (xVol / 20) * 240;
      const py = 274 - (calcTitrationPh(xVol) / 14) * 210;
      curvePts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
    }
    const dotX = 356 + (v / 20) * 240;
    const dotY = 274 - (ph / 14) * 210;

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Stand */}
        <rect x="64" y="324" width="196" height="8" rx="3" fill="#475569" />
        <rect x="82" y="28" width="8" height="298" fill="#64748b" />
        <rect x="86" y="74" width="76" height="7" fill="#64748b" />

        {/* Burette */}
        <rect x="155" y="24" width="22" height="132" rx="3" fill="#ffffff" fillOpacity="0.85" className="stroke-slate-600" strokeWidth="2" />
        {/* NaOH level inside burette */}
        <rect
          x="157"
          y={32 + (v / 20) * 102}
          width="18"
          height={Math.max(12, 120 - (v / 20) * 102)}
          fill="#bae6fd"
        />
        {/* Stopcock valve */}
        <path d="M 162 156 L 170 156 L 166 176 Z" fill="#475569" />
        <rect x="150" y="159" width="32" height="6" rx="2" fill={isActive ? '#0284c7' : '#dc2626'} />

        {/* Falling droplet when active */}
        {isActive && v < 20 && <circle cx="166" cy={dropY} r="3.5" fill="#0284c7" />}

        {/* Erlenmeyer Flask */}
        <path
          d="M 148 208 L 148 232 L 114 306 Q 108 320 124 320 L 208 320 Q 224 320 218 306 L 184 232 L 184 208"
          fill="#ffffff"
          fillOpacity="0.2"
          className="stroke-slate-600 dark:stroke-slate-400"
          strokeWidth="2.5"
        />
        {/* Solution in flask */}
        <path
          d="M 131 268 L 116 306 Q 112 317 126 317 L 206 317 Q 220 317 216 306 L 201 268 Z"
          fill={liquidFill}
          fillOpacity="0.82"
        />

        {/* Digital pH Meter */}
        <g transform="translate(196, 32)">
          <rect width="108" height="62" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="54" y="20" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#94a3b8">
            MÁY ĐO pH
          </text>
          <text x="54" y="42" textAnchor="middle" fontSize="18" fontWeight="800" fontFamily="monospace" fill="#bef264">
            {ph.toFixed(2)}
          </text>
          <text x="54" y="56" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="#7dd3fc">
            V = {v.toFixed(1)} mL
          </text>
        </g>

        {/* RIGHT: Synchronized pH Titration Curve */}
        <g>
          <rect
            x="318"
            y="28"
            width="302"
            height="294"
            rx="14"
            className="fill-sky-50/70 dark:fill-slate-800/70 stroke-sky-200 dark:stroke-slate-700"
            strokeWidth="1.5"
          />
          <text x="469" y="50" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            Đường cong chuẩn độ pH theo V(NaOH)
          </text>
          {/* Axes */}
          <line x1="356" y1="274" x2="600" y2="274" className="stroke-slate-500" strokeWidth="1.8" />
          <line x1="356" y1="274" x2="356" y2="64" className="stroke-slate-500" strokeWidth="1.8" />
          {/* Equivalence guide lines */}
          <line x1="476" y1="64" x2="476" y2="274" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.2" />
          <line x1="356" y1="169" x2="600" y2="169" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.2" />
          {/* Axis labels */}
          <text x="342" y="173" textAnchor="end" fontSize="9.5" fontFamily="monospace" className="fill-slate-500">
            7
          </text>
          <text x="342" y="70" textAnchor="end" fontSize="9.5" fontFamily="monospace" className="fill-slate-500">
            14
          </text>
          <text x="476" y="290" textAnchor="middle" fontSize="9.5" fontFamily="monospace" className="fill-sky-700 dark:fill-cyan-300" fontWeight="700">
            10,0 mL
          </text>
          <text x="596" y="290" textAnchor="middle" fontSize="9.5" fontFamily="monospace" className="fill-slate-500">
            20 mL
          </text>

          {/* Curve */}
          <polyline fill="none" stroke="#0284c7" strokeWidth="2.8" points={curvePts.join(' ')} />
          {/* Current Point */}
          <circle cx={dotX} cy={dotY} r="6.5" fill={ph >= 8.2 ? '#ec4899' : '#0284c7'} stroke="#fff" strokeWidth="2" />

          {showLabels && (
            <text x="469" y="310" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={ph >= 8.2 ? '#db2777' : '#0369a1'}>
              {v < 9.9
                ? 'Dư HCl · Dung dịch không màu'
                : v <= 10.5
                ? 'Điểm tương đương! Chuyển hồng nhạt bền'
                : 'Dư NaOH · Phenolphthalein hồng đậm'}
            </text>
          )}
        </g>

        {showLabels && (
          <text x="166" y="352" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            10,0 mL HCl + Phenolphthalein
          </text>
        )}
      </svg>
    );
  }

  // 3. AMMONIA PREPARATION & MOIST LITMUS
  if (simId === 'g11-ammonia') {
    const heatProgress = isActive ? Math.min(1, progress * 1.15) : progress * 0.4;
    const blueMix = params.nh3DryLitmus ? 0 : heatProgress;
    // Litmus color: purple (#a855f7) -> blue (#2563eb) when moist & NH3 present
    const litmusColor = `rgb(${Math.round(168 - blueMix * 131)}, ${Math.round(85 + blueMix * 14)}, ${Math.round(247 - blueMix * 12)})`;

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Spirit Lamp */}
        <g transform="translate(150, 260)">
          <path d="M 10 56 L 22 18 L 62 18 L 74 56 Z" fill="#e0f2fe" stroke="#475569" strokeWidth="2" />
          <rect x="34" y="8" width="16" height="12" rx="2" fill="#475569" />
          {isActive && (
            <g transform={`translate(42, 4) scale(${1 + Math.sin(phase * 14) * 0.08})`}>
              <path d="M 0 0 C -11 -10 -7 -26 0 -34 C 7 -26 11 -10 0 0 Z" fill="#f97316" />
              <path d="M 0 -2 C -5 -8 -4 -18 0 -22 C 4 -18 5 -8 0 -2 Z" fill="#fde047" />
            </g>
          )}
        </g>

        {/* Tilted Reaction Test Tube */}
        <g transform="translate(210, 210) rotate(-24)">
          <rect
            x="-78"
            y="-22"
            width="186"
            height="44"
            rx="22"
            fill="#ffffff"
            fillOpacity="0.3"
            className="stroke-slate-600 dark:stroke-slate-400"
            strokeWidth="2.8"
          />
          <rect x="-74" y="-12" width="84" height="32" rx="14" fill="#cbd5e1" fillOpacity="0.85" />
          {/* Bubbles when heating */}
          {isActive &&
            [0, 1, 2, 3].map((i) => (
              <circle
                key={i}
                cx={-48 + i * 16 + Math.sin(phase * 6 + i) * 3}
                cy={8 - ((phase * 1.4 + i * 0.25) % 1) * 18}
                r="3.2"
                fill="#38bdf8"
              />
            ))}
        </g>

        {/* Rising NH3 Gas Molecules */}
        {isActive &&
          [0, 1, 2, 3, 4, 5].map((i) => {
            const t = (phase * 0.75 + i * 0.17) % 1;
            const gx = 296 + t * 124 + Math.sin(phase * 4 + i) * 6;
            const gy = 160 - t * 62;
            return (
              <g key={i} transform={`translate(${gx}, ${gy})`} opacity={1 - t * 0.25}>
                <circle r="11" fill="#0ea5e9" fillOpacity="0.85" />
                <text y="3.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fff">
                  NH₃
                </text>
              </g>
            );
          })}

        {/* Inverted Collection Jar / Litmus Strip */}
        <g transform="translate(422, 46)">
          <path
            d="M 10 150 L 10 24 Q 10 10 24 10 L 122 10 Q 136 10 136 24 L 136 150"
            fill="#f0f9ff"
            fillOpacity="0.25"
            className="stroke-slate-600 dark:stroke-slate-400"
            strokeWidth="2.6"
          />
          {/* Litmus Strip */}
          <rect x="61" y="32" width="24" height="106" rx="4" fill={litmusColor} stroke="#ffffff" strokeWidth="1.5" />
          {!params.nh3DryLitmus && (
            <>
              <circle cx="68" cy="54" r="3" fill="#bae6fd" />
              <circle cx="77" cy="86" r="3" fill="#bae6fd" />
              <circle cx="70" cy="116" r="3" fill="#bae6fd" />
            </>
          )}
          <text x="73" y="176" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            {params.nh3DryLitmus ? 'Giấy quỳ tím KHÔ' : 'Giấy quỳ tím ẨM'}
          </text>
          <text
            x="73"
            y="196"
            textAnchor="middle"
            fontSize="11"
            fontWeight="800"
            fill={!params.nh3DryLitmus && heatProgress > 0.35 ? '#1d4ed8' : '#7e22ce'}
          >
            {params.nh3DryLitmus
              ? 'Không đổi màu (chưa có OH⁻)'
              : heatProgress > 0.35
              ? 'Chuyển xanh lam (NH₃ có tính base)'
              : 'Đang chờ khí NH₃ bay lên...'}
          </text>
        </g>

        {showLabels && (
          <text x="195" y="346" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            NH₄Cl + NaOH →(t°) NaCl + NH₃↑ + H₂O
          </text>
        )}
      </svg>
    );
  }

  // 4. ETHYLENE + BROMINE WATER
  if (simId === 'g11-ethylene-br2') {
    const isEthylene = params.alkeneGas === 'C2H4';
    const fade = isEthylene ? Math.min(1, progress * 1.15) : 0;
    const brColor = `rgba(${Math.round(194 + fade * 46)}, ${Math.round(65 + fade * 182)}, ${Math.round(12 + fade * 238)}, ${0.85 - fade * 0.55})`;

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Gas Source Tank */}
        <g transform="translate(52, 118)">
          <rect
            x="10"
            y="34"
            width="102"
            height="168"
            rx="16"
            fill={isEthylene ? '#e0f2fe' : '#f1f5f9'}
            stroke={isEthylene ? '#0284c7' : '#64748b'}
            strokeWidth="2.5"
          />
          <rect x="42" y="14" width="38" height="22" rx="4" fill="#475569" />
          <text x="61" y="114" textAnchor="middle" fontSize="18" fontWeight="800" fill={isEthylene ? '#0369a1' : '#334155'}>
            {isEthylene ? 'C₂H₄' : 'CH₄'}
          </text>
          <text x="61" y="136" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#475569">
            {isEthylene ? 'Ethylene (C=C)' : 'Methane (C–H)'}
          </text>
        </g>

        {/* Delivery Tube */}
        <path
          d="M 113 132 L 113 68 Q 113 56 125 56 L 336 56 Q 348 56 348 68 L 348 272"
          fill="none"
          className="stroke-slate-500 dark:stroke-slate-400"
          strokeWidth="5"
        />
        {isActive && (
          <path
            d="M 113 132 L 113 68 Q 113 56 125 56 L 336 56 Q 348 56 348 68 L 348 272"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.6"
            strokeDasharray="6 9"
            strokeDashoffset={-phase * 46}
          />
        )}

        {/* Bromine Water Tube */}
        <rect
          x="290"
          y="96"
          width="120"
          height="210"
          rx="18"
          fill="none"
          className="stroke-slate-600 dark:stroke-slate-400"
          strokeWidth="2.8"
        />
        <rect x="293" y="156" width="114" height="147" rx="14" fill={brColor} />

        {/* Bubbles */}
        {isActive &&
          [0, 1, 2, 3, 4].map((i) => {
            const t = (phase * 0.9 + i * 0.2) % 1;
            return (
              <circle
                key={i}
                cx={348 + Math.sin(phase * 5 + i) * 12}
                cy={276 - t * 112}
                r="4"
                fill="#ffffff"
                stroke="#0284c7"
                strokeWidth="1.2"
              />
            );
          })}

        {/* Molecular Mechanism Box */}
        <g transform="translate(436, 98)">
          <rect
            width="184"
            height="196"
            rx="14"
            className="fill-sky-50/90 dark:fill-slate-800/90 stroke-sky-200 dark:stroke-slate-700"
            strokeWidth="1.5"
          />
          <text x="14" y="26" fontSize="11.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            Cơ chế phản ứng cộng
          </text>
          {isEthylene ? (
            <>
              <text x="14" y="54" fontSize="12" fontWeight="800" fontFamily="monospace" className="fill-sky-700 dark:fill-cyan-300">
                CH₂=CH₂ + Br–Br
              </text>
              <text x="14" y="76" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
                ↓ Đứt liên kết π kém bền
              </text>
              <text x="14" y="100" fontSize="12" fontWeight="800" fontFamily="monospace" className="fill-emerald-700 dark:fill-emerald-400">
                CH₂Br–CH₂Br
              </text>
              <text x="14" y="132" fontSize="10.5" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
                Màu nước Bromine:
              </text>
              <text x="14" y="152" fontSize="11.5" fontWeight="800" fill={fade > 0.7 ? '#059669' : '#c2410c'}>
                {fade > 0.7 ? 'Đã mất màu hoàn toàn' : `Đang nhạt dần (${Math.round(fade * 100)}%)`}
              </text>
            </>
          ) : (
            <>
              <text x="14" y="54" fontSize="12" fontWeight="800" fontFamily="monospace" className="fill-slate-700 dark:fill-slate-200">
                CH₄ + Br₂ (dd)
              </text>
              <text x="14" y="82" fontSize="11" fontWeight="700" fill="#dc2626">
                Không xảy ra phản ứng!
              </text>
              <text x="14" y="108" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
                CH₄ chỉ có liên kết đơn σ
              </text>
              <text x="14" y="126" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
                bền vững, không làm mất
              </text>
              <text x="14" y="144" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
                màu nước Br₂.
              </text>
            </>
          )}
        </g>

        {showLabels && (
          <text x="350" y="338" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            Dung dịch nước Bromine (Br₂ màu nâu cam)
          </text>
        )}
      </svg>
    );
  }

  // 5. SILVER MIRROR REACTION (CH3CHO + Tollens)
  if (simId === 'g11-silver-mirror') {
    const mirrorT = Math.min(1, progress * 1.15);
    return (
    <svg viewBox="0 0 640 370" className="w-full h-full select-none">
      <defs>
        <linearGradient id="silverMirror" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="28%" stopColor="#f8fafc" />
          <stop offset="55%" stopColor="#cbd5e1" />
          <stop offset="82%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>

      {/* Water Bath Beaker (65°C) */}
      <rect
        x="148"
        y="148"
        width="216"
        height="156"
        rx="12"
        fill="none"
        className="stroke-slate-600 dark:stroke-slate-400"
        strokeWidth="2.8"
      />
      <rect x="151" y="180" width="210" height="121" rx="8" fill="#bae6fd" fillOpacity="0.45" />

      {/* Heating Element under Water Bath */}
      <rect x="142" y="308" width="228" height="16" rx="4" fill="#334155" />
      {isActive && (
        <rect x="168" y="304" width="176" height="5" rx="2" fill="#ef4444" opacity={0.7 + Math.sin(phase * 6) * 0.25} />
      )}

      {/* Test Tube immersed in Water Bath */}
      <rect
        x="228"
        y="58"
        width="56"
        height="226"
        rx="28"
        fill="#ffffff"
        fillOpacity="0.55"
        className="stroke-slate-700 dark:stroke-slate-300"
        strokeWidth="2.6"
      />
      {/* Reaction Solution inside Tube */}
      <rect x="231" y="156" width="50" height="124" rx="24" fill="#e2e8f0" fillOpacity="0.7" />
      {/* Gleaming Silver Mirror Coating growing on Glass Walls */}
      <rect
        x="231"
        y="158"
        width="50"
        height="122"
        rx="24"
        fill="url(#silverMirror)"
        fillOpacity={mirrorT * 0.94}
      />

      {/* Ag+ ions reducing to Ag on wall */}
      {isActive && mirrorT < 0.95 &&
        [0, 1, 2, 3].map((i) => {
          const t = (phase * 0.9 + i * 0.25) % 1;
          const dir = i % 2 === 0 ? -1 : 1;
          return (
            <circle
              key={i}
              cx={256 + dir * t * 21}
              cy={182 + i * 22}
              r="3.8"
              fill="#64748b"
              stroke="#ffffff"
              strokeWidth="1"
            />
          );
        })}

      {/* Status & Reaction Callout */}
      <g transform="translate(402, 86)">
        <rect
          width="212"
          height="198"
          rx="14"
          className="fill-sky-50/90 dark:fill-slate-800/90 stroke-sky-200 dark:stroke-slate-700"
          strokeWidth="1.5"
        />
        <text x="16" y="28" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
          Phản ứng tráng gương (Tollens)
        </text>
        <text x="16" y="54" fontSize="10.5" fontFamily="monospace" className="fill-slate-600 dark:fill-slate-300">
          Nhiệt độ cách thủy: {isActive ? '65 °C' : '25 °C'}
        </text>
        <text x="16" y="80" fontSize="10.5" fontWeight="700" className="fill-sky-700 dark:fill-cyan-300">
          Lớp bạc Ag bám thành ống:
        </text>
        <rect x="16" y="90" width="180" height="12" rx="6" fill="#e2e8f0" />
        <rect x="16" y="90" width={180 * mirrorT} height="12" rx="6" fill="#475569" />
        <text x="16" y="122" fontSize="11" fontWeight="800" className="fill-emerald-700 dark:fill-emerald-400">
          {mirrorT > 0.75
            ? 'Gương bạc sáng bóng hoàn thiện!'
            : mirrorT > 0.2
            ? `Đang kết tủa bạc (${Math.round(mirrorT * 100)}%)`
            : 'Chờ đun nóng cách thủy...'}
        </text>
        <text x="16" y="152" fontSize="10.5" fontFamily="monospace" className="fill-slate-600 dark:fill-slate-300">
          Ag⁺ + 1e → Ag↓ (bám kính)
        </text>
        <text x="16" y="172" fontSize="10.5" fontFamily="monospace" className="fill-slate-600 dark:fill-slate-300">
          1 CH₃CHO → 2 Ag↓
        </text>
      </g>

      {showLabels && (
        <text x="256" y="352" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          Ống nghiệm CH₃CHO + [Ag(NH₃)₂]OH trong cốc nước nóng 65 °C
        </text>
      )}
    </svg>
    );
  }

  // 6. CONCENTRATED H2SO4 (DEHYDRATION OF SUGAR & OXIDATION OF Cu)
  if (simId === 'g11-h2so4-conc') {
    const mode = params.h2so4Target;
    const prog = Math.min(1, progress * 1.05);

    if (mode === 'sugar') {
      const snakeH = prog * 195;
      return (
        <svg viewBox="0 0 640 370" className="w-full h-full select-none">
          {/* Beaker */}
          <rect x="136" y="168" width="150" height="148" rx="10" fill="none" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
          {/* Sugar turning amber -> dark black */}
          <rect
            x="140"
            y="246"
            width="142"
            height="67"
            rx="6"
            fill={prog < 0.2 ? '#fef9c3' : '#1e293b'}
          />
          {/* Rising Porous Black Carbon Column ("Rắn than") */}
          {prog > 0.14 && (
            <path
              d={`M 164 295 Q 156 ${260 - snakeH * 0.5} ${176 + Math.sin(prog * 4) * 14} ${252 - snakeH} Q 212 ${234 - snakeH} ${244 + Math.sin(prog * 4) * 10} ${254 - snakeH} Q 262 ${262 - snakeH * 0.5} 258 295 Z`}
              fill="#0f172a"
              stroke="#334155"
              strokeWidth="2"
            />
          )}
          {/* Steam & SO2/CO2 vapor clouds */}
          {isActive &&
            prog > 0.18 &&
            [0, 1, 2, 3].map((i) => {
              const t = (phase * 0.75 + i * 0.25) % 1;
              return (
                <circle
                  key={i}
                  cx={210 + Math.sin(phase * 3 + i * 2) * 32}
                  cy={230 - snakeH * 0.75 - t * 65}
                  r={10 + t * 14}
                  fill="#cbd5e1"
                  fillOpacity={(1 - t) * 0.55}
                />
              );
            })}

          {/* Explanation Box */}
          <g transform="translate(334, 82)">
            <rect width="280" height="218" rx="14" className="fill-sky-50/90 dark:fill-slate-800/90 stroke-sky-200 dark:stroke-slate-700" strokeWidth="1.5" />
            <text x="16" y="28" fontSize="12.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
              H₂SO₄ đặc + Đường mía (C₁₂H₂₂O₁₁)
            </text>
            <text x="16" y="56" fontSize="11" fontWeight="700" fill="#b45309">
              1. Giai đoạn than hóa (Tính háo nước):
            </text>
            <text x="16" y="74" fontSize="10.5" fontFamily="monospace" className="fill-slate-700 dark:fill-slate-200">
              C₁₂H₂₂O₁₁ → 12C (đen) + 11H₂O
            </text>
            <text x="16" y="106" fontSize="11" fontWeight="700" fill="#dc2626">
              2. Oxi hóa than C (Sinh khí đẩy cột than):
            </text>
            <text x="16" y="124" fontSize="10.5" fontFamily="monospace" className="fill-slate-700 dark:fill-slate-200">
              C + 2H₂SO₄ đặc → CO₂↑ + 2SO₂↑ + 2H₂O
            </text>
            <text x="16" y="162" fontSize="11" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
              Tiến độ dâng cột than xốp: {Math.round(prog * 100)}%
            </text>
            <rect x="16" y="174" width="246" height="12" rx="6" fill="#e2e8f0" />
            <rect x="16" y="174" width={246 * prog} height="12" rx="6" fill="#1e293b" />
          </g>

          {showLabels && (
            <text x="211" y="346" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
              Khối than đen xốp dâng trào kèm hơi nước & khí SO₂, CO₂
            </text>
          )}
        </svg>
      );
    }

    // Cu + H2SO4 conc (hot) vs Cu + H2SO4 dilute
    const isConc = mode === 'cu-conc';
    const blueT = isConc ? prog : 0;
    const liquidFill = `rgba(${Math.round(224 - blueT * 210)}, ${Math.round(242 - blueT * 110)}, ${Math.round(254 - blueT * 30)}, ${0.4 + blueT * 0.45})`;

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Test Tube */}
        <rect x="168" y="64" width="88" height="218" rx="40" fill="#ffffff" fillOpacity="0.4" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        <rect x="171" y="162" width="82" height="117" rx="36" fill={liquidFill} />

        {/* Copper Foil at Bottom */}
        <rect
          x={196 + blueT * 4}
          y="256"
          width={Math.max(14, 34 - blueT * 14)}
          height="12"
          rx="3"
          fill="#c2410c"
          stroke="#7c2d12"
          strokeWidth="1.5"
        />

        {/* SO2 Bubbles for conc. H2SO4 */}
        {isConc &&
          isActive &&
          [0, 1, 2, 3, 4].map((i) => {
            const t = (phase * 0.95 + i * 0.2) % 1;
            return (
              <circle
                key={i}
                cx={212 + Math.sin(phase * 5 + i) * 14}
                cy={256 - t * 110}
                r="3.8"
                fill="#ffffff"
                stroke="#0284c7"
                strokeWidth="1.2"
              />
            );
          })}

        {/* Spirit Lamp under tube when conc. */}
        {isConc && (
          <g transform="translate(170, 294)">
            <path d="M 12 46 L 22 14 L 62 14 L 72 46 Z" fill="#e0f2fe" stroke="#475569" strokeWidth="2" />
            {isActive && (
              <g transform={`translate(42, 8) scale(${1 + Math.sin(phase * 14) * 0.08})`}>
                <path d="M 0 0 C -10 -10 -7 -24 0 -30 C 7 -24 10 -10 0 0 Z" fill="#f97316" />
                <path d="M 0 -2 C -4 -7 -3 -15 0 -19 C 3 -15 4 -7 0 -2 Z" fill="#fde047" />
              </g>
            )}
          </g>
        )}

        {/* Info Box */}
        <g transform="translate(314, 86)">
          <rect width="298" height="202" rx="14" className="fill-sky-50/90 dark:fill-slate-800/90 stroke-sky-200 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="16" y="28" fontSize="12.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            {isConc ? 'Cu + H₂SO₄ đặc, nóng' : 'Cu + H₂SO₄ loãng'}
          </text>
          {isConc ? (
            <>
              <text x="16" y="60" fontSize="11.5" fontWeight="800" fill="#0284c7">
                Phản ứng xảy ra mạnh khi đun nóng!
              </text>
              <text x="16" y="86" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
                • Lá Cu tan dần tạo dung dịch xanh lam CuSO₄
              </text>
              <text x="16" y="108" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
                • Sủi bọt khí SO₂↑ không màu, mùi hắc
              </text>
              <text x="16" y="144" fontSize="10.5" fontFamily="monospace" fontWeight="700" className="fill-emerald-700 dark:fill-emerald-400">
                Cu + 2H₂SO₄ đặc →(t°) CuSO₄ + SO₂↑ + 2H₂O
              </text>
            </>
          ) : (
            <>
              <text x="16" y="60" fontSize="11.5" fontWeight="800" fill="#dc2626">
                Không xảy ra phản ứng!
              </text>
              <text x="16" y="88" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
                Cu đứng sau H trong dãy hoạt động hóa học
              </text>
              <text x="16" y="108" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
                (E°(Cu²⁺/Cu) = +0,34 V &gt; 0) nên không thể
              </text>
              <text x="16" y="128" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
                khử ion H⁺ trong dung dịch H₂SO₄ loãng.
              </text>
            </>
          )}
        </g>

        {showLabels && (
          <text x="212" y="356" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            {isConc ? 'Lá đồng (Cu) + H₂SO₄ đặc, nóng' : 'Lá đồng (Cu) + H₂SO₄ loãng (Không tan)'}
          </text>
        )}
      </svg>
    );
  }

  // 7. ALKYNE (C2H2 vs C2H4) + AgNO3/NH3
  if (simId === 'g11-alkyne-agno3') {
    const isAlkyne = params.alkyneGas === 'C2H2';
    const ppt = isAlkyne ? Math.min(1, progress * 1.15) : 0;

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Gas Source */}
        <g transform="translate(52, 118)">
          <rect x="10" y="34" width="102" height="168" rx="16" fill={isAlkyne ? '#fef3c7' : '#e0f2fe'} stroke={isAlkyne ? '#d97706' : '#0284c7'} strokeWidth="2.5" />
          <rect x="42" y="14" width="38" height="22" rx="4" fill="#475569" />
          <text x="61" y="114" textAnchor="middle" fontSize="18" fontWeight="800" fill={isAlkyne ? '#b45309' : '#0369a1'}>
            {isAlkyne ? 'C₂H₂' : 'C₂H₄'}
          </text>
          <text x="61" y="136" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#475569">
            {isAlkyne ? 'HC≡CH (Alk-1-yne)' : 'CH₂=CH₂ (Alkene)'}
          </text>
        </g>

        {/* Delivery Tube */}
        <path d="M 113 132 L 113 68 Q 113 56 125 56 L 332 56 Q 344 56 344 68 L 344 270" fill="none" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="5" />
        {isActive && (
          <path d="M 113 132 L 113 68 Q 113 56 125 56 L 332 56 Q 344 56 344 68 L 344 270" fill="none" stroke="#f59e0b" strokeWidth="2.6" strokeDasharray="6 9" strokeDashoffset={-phase * 46} />
        )}

        {/* AgNO3/NH3 Reaction Tube */}
        <rect x="286" y="96" width="120" height="210" rx="18" fill="none" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        <rect x="289" y="156" width="114" height="147" rx="14" fill="#e0f2fe" fillOpacity="0.48" />

        {/* Yellow Ag2C2 Precipitate growing & settling */}
        {ppt > 0.08 && (
          <rect
            x="291"
            y={254 - ppt * 44}
            width="110"
            height={Math.max(14, 48 + ppt * 44)}
            rx="12"
            fill="#facc15"
            fillOpacity={Math.min(0.95, 0.35 + ppt * 0.65)}
            stroke="#ca8a04"
            strokeWidth="1.2"
          />
        )}

        {/* Bubbles */}
        {isActive &&
          [0, 1, 2, 3].map((i) => {
            const t = (phase * 0.9 + i * 0.25) % 1;
            return <circle key={i} cx={344 + Math.sin(phase * 5 + i) * 12} cy={274 - t * 112} r="3.8" fill="#ffffff" stroke="#d97706" strokeWidth="1.2" />;
          })}

        {/* Status Card */}
        <g transform="translate(432, 96)">
          <rect width="188" height="200" rx="14" className="fill-sky-50/90 dark:fill-slate-800/90 stroke-sky-200 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="14" y="28" fontSize="11.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            Thuốc thử AgNO₃ / NH₃
          </text>
          {isAlkyne ? (
            <>
              <text x="14" y="58" fontSize="11.5" fontWeight="800" fill="#ca8a04">
                Tạo kết tủa vàng nhạt!
              </text>
              <text x="14" y="84" fontSize="11" fontFamily="monospace" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
                Ag–C≡C–Ag↓ (Ag₂C₂)
              </text>
              <text x="14" y="114" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
                Hai nguyên tử H gắn carbon
              </text>
              <text x="14" y="132" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
                nối ba đầu mạch bị thế
              </text>
              <text x="14" y="150" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
                bởi 2 ion Ag⁺.
              </text>
            </>
          ) : (
            <>
              <text x="14" y="58" fontSize="11.5" fontWeight="800" fill="#dc2626">
                Không có kết tủa!
              </text>
              <text x="14" y="86" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
                Ethylene không có nguyên
              </text>
              <text x="14" y="104" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
                tử H linh động đầu nối ba
              </text>
              <text x="14" y="122" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
                (–C≡CH) nên không phản ứng.
              </text>
            </>
          )}
        </g>

        {showLabels && (
          <text x="346" y="340" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            Dung dịch AgNO₃ trong NH₃ (Thuốc thử nhận biết Alk-1-yne)
          </text>
        )}
      </svg>
    );
  }

  // 8. ALCOHOL (GLYCEROL vs ETHANOL + Cu(OH)2) & PHENOL + Br2
  if (simId === 'g11-alcohol-phenol') {
    const mode = params.alcoholPhenolMode;
    const prog = Math.min(1, progress * 1.15);
    const dropY = 76 + ((phase * 2.2) % 1) * 114;

    const isPhenol = mode === 'phenol';
    const isGlycerol = mode === 'glycerol';

    const tubeSolColor = isPhenol
      ? `rgba(${Math.round(234 + prog * 18)}, ${Math.round(179 + prog * 70)}, ${Math.round(8 + prog * 238)}, ${0.55 - prog * 0.2})`
      : isGlycerol
      ? `rgba(${Math.round(56 - prog * 30)}, ${Math.round(189 - prog * 118)}, ${Math.round(248 - prog * 32)}, ${0.45 + prog * 0.45})`
      : '#e0f2fe';

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Dropper */}
        <g transform="translate(192, 16)">
          <rect x="8" y="0" width="16" height="22" rx="8" fill="#475569" />
          <path d="M 10 22 L 22 22 L 19 60 L 13 60 Z" fill={isPhenol ? '#ea580c' : '#bae6fd'} stroke="#475569" strokeWidth="1.6" />
          {showLabels && (
            <text x="34" y="38" fontSize="11.5" fontWeight="800" className="fill-slate-700 dark:fill-slate-200">
              {isPhenol ? 'Nhỏ nước Br₂ (nâu cam)' : isGlycerol ? 'Nhỏ Glycerol C₃H₅(OH)₃' : 'Nhỏ Ethanol C₂H₅OH'}
            </text>
          )}
        </g>
        {isActive && <circle cx="208" cy={dropY} r="4.2" fill={isPhenol ? '#ea580c' : '#0284c7'} />}

        {/* Test Tube */}
        <rect x="164" y="102" width="88" height="212" rx="40" fill="#ffffff" fillOpacity="0.4" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        <rect x="167" y="176" width="82" height="135" rx="36" fill={tubeSolColor} />

        {/* Cu(OH)2 precipitate dissolving in Glycerol, remaining intact in Ethanol */}
        {!isPhenol && (
          <ellipse
            cx="208"
            cy="290"
            rx={isGlycerol ? Math.max(0, 32 * (1 - prog)) : 32}
            ry={isGlycerol ? Math.max(0, 12 * (1 - prog)) : 12}
            fill="#38bdf8"
          />
        )}

        {/* Dense White Precipitate 2,4,6-tribromophenol for Phenol + Br2 */}
        {isPhenol && prog > 0.1 && (
          <rect
            x="170"
            y={260 - prog * 48}
            width="76"
            height={Math.max(16, 48 + prog * 48)}
            rx="30"
            fill="#f8fafc"
            fillOpacity={Math.min(0.96, prog * 1.15)}
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />
        )}

        {/* Explanation Card */}
        <g transform="translate(308, 92)">
          <rect width="304" height="206" rx="14" className="fill-sky-50/90 dark:fill-slate-800/90 stroke-sky-200 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="16" y="28" fontSize="12.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            {isPhenol
              ? 'Phenol (C₆H₅OH) + Nước Br₂'
              : isGlycerol
              ? 'Glycerol + Kết tủa Cu(OH)₂'
              : 'Ethanol + Kết tủa Cu(OH)₂'}
          </text>
          {isPhenol ? (
            <>
              <text x="16" y="60" fontSize="11.5" fontWeight="800" fill="#0369a1">
                Kết tủa trắng 2,4,6-tribromophenol↓!
              </text>
              <text x="16" y="86" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
                Nước Br₂ mất màu tức thì nhờ nhóm –OH
              </text>
              <text x="16" y="106" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
                hoạt hóa mạnh vòng benzene (vị trí 2, 4, 6).
              </text>
              <text x="16" y="144" fontSize="10.5" fontFamily="monospace" fontWeight="700" className="fill-emerald-700 dark:fill-emerald-400">
                C₆H₅OH + 3Br₂ → C₆H₂Br₃OH↓ + 3HBr
              </text>
            </>
          ) : isGlycerol ? (
            <>
              <text x="16" y="60" fontSize="11.5" fontWeight="800" fill="#1d4ed8">
                Cu(OH)₂ tan tạo phức xanh lam đậm!
              </text>
              <text x="16" y="86" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
                Do phân tử glycerol có 3 nhóm –OH liền kề
              </text>
              <text x="16" y="106" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
                nên hòa tan được Cu(OH)₂ ở nhiệt độ thường.
              </text>
            </>
          ) : (
            <>
              <text x="16" y="60" fontSize="11.5" fontWeight="800" fill="#dc2626">
                Kết tủa Cu(OH)₂ KHÔNG tan!
              </text>
              <text x="16" y="86" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
                Ethanol là alcohol đơn chức (chỉ có 1 –OH)
              </text>
              <text x="16" y="106" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
                nên không tạo được phức với Cu(OH)₂.
              </text>
            </>
          )}
        </g>

        {showLabels && (
          <text x="208" y="346" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            {isPhenol ? 'Dung dịch Phenol C₆H₅OH' : 'Ống nghiệm chứa kết tủa Cu(OH)₂ xanh nhạt'}
          </text>
        )}
      </svg>
    );
  }

  // 9. CARBOXYLIC ACID PROPERTIES (CH3COOH + CaCO3 -> CO2 + Ca(OH)2 OR Litmus/Zn)
  const isCaCO3 = params.acidTestMode === 'caco3';
  const prog = Math.min(1, progress * 1.15);

  if (isCaCO3) {
    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Left Flask: CH3COOH + CaCO3 */}
        <path d="M 134 102 L 134 150 L 82 288 Q 76 306 94 306 L 214 306 Q 232 306 226 288 L 174 150 L 174 102" fill="#ffffff" fillOpacity="0.25" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        <path d="M 103 236 L 84 288 Q 80 303 96 303 L 212 303 Q 228 303 224 288 L 205 236 Z" fill="#fef3c7" fillOpacity="0.6" />
        <rect x="131" y="88" width="46" height="18" rx="3" fill="#475569" />

        {/* Limestone Marble Chips (CaCO3) dissolving */}
        <g fill="#e2e8f0" stroke="#64748b" strokeWidth="1.4" opacity={Math.max(0.3, 1 - prog * 0.65)}>
          <polygon points="122,298 136,284 152,298" />
          <polygon points="154,298 172,280 188,298" />
        </g>

        {/* CO2 Gas Bubbles in Left Flask */}
        {isActive &&
          [0, 1, 2, 3, 4].map((i) => {
            const t = (phase * 0.95 + i * 0.2) % 1;
            return <circle key={i} cx={130 + i * 12} cy={292 - t * 110} r="3.6" fill="#ffffff" stroke="#0284c7" strokeWidth="1.2" />;
          })}

        {/* Delivery Tube leading CO2 into Limewater Ca(OH)2 */}
        <path d="M 154 88 L 154 54 Q 154 44 164 44 L 444 44 Q 454 44 454 54 L 454 274" fill="none" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="5" />
        {isActive && (
          <path d="M 154 88 L 154 54 Q 154 44 164 44 L 444 44 Q 454 44 454 54 L 454 274" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="6 9" strokeDashoffset={-phase * 46} />
        )}

        {/* Right Tube: Limewater Ca(OH)2 turning milky white */}
        <rect x="394" y="102" width="120" height="206" rx="18" fill="none" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        <rect x="397" y="168" width="114" height="137" rx="14" fill="#e0f2fe" fillOpacity="0.45" />
        {/* Milky White CaCO3 turbidity */}
        <rect x="397" y="168" width="114" height="137" rx="14" fill="#f8fafc" fillOpacity={Math.min(0.92, prog * 0.95)} />

        {isActive &&
          [0, 1, 2].map((i) => {
            const t = (phase * 0.9 + i * 0.33) % 1;
            return <circle key={i} cx={454 + Math.sin(phase * 5 + i) * 10} cy={276 - t * 96} r="3.8" fill="#ffffff" stroke="#64748b" strokeWidth="1.2" />;
          })}

        {showLabels && (
          <>
            <text x="154" y="336" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
              CH₃COOH + Đá vôi (CaCO₃) → CO₂↑
            </text>
            <text x="454" y="336" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
              Nước vôi trong Ca(OH)₂ ({prog > 0.35 ? 'Vẩn đục trắng CaCO₃↓' : 'Đang sục CO₂...'})
            </text>
          </>
        )}
      </svg>
    );
  }

  // CH3COOH + Litmus Paper & Zn strip
  const redMix = Math.min(1, progress * 1.3);
  const litmusFill = `rgb(${Math.round(168 + redMix * 71)}, ${Math.round(85 - redMix * 17)}, ${Math.round(247 - redMix * 179)})`;
  return (
    <svg viewBox="0 0 640 370" className="w-full h-full select-none">
      {/* Left Tube: Litmus turning red */}
      <rect x="136" y="88" width="84" height="214" rx="38" fill="#ffffff" fillOpacity="0.4" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
      <rect x="139" y="178" width="78" height="121" rx="34" fill="#fef9c3" fillOpacity="0.55" />
      <rect x="167" y="114" width="22" height="130" rx="4" fill="#a855f7" />
      <rect x="167" y="178" width="22" height="66" rx="3" fill={litmusFill} />

      {/* Right Tube: Zn + CH3COOH releasing H2 bubbles */}
      <rect x="404" y="88" width="84" height="214" rx="38" fill="#ffffff" fillOpacity="0.4" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
      <rect x="407" y="178" width="78" height="121" rx="34" fill="#fef9c3" fillOpacity="0.55" />
      <rect x="430" y="274" width="32" height="14" rx="4" fill="#64748b" />
      {isActive &&
        [0, 1, 2, 3].map((i) => {
          const t = (phase * 0.8 + i * 0.25) % 1;
          return <circle key={i} cx={446 + Math.sin(phase * 5 + i) * 14} cy={272 - t * 94} r="3.6" fill="#ffffff" stroke="#0284c7" strokeWidth="1.2" />;
        })}

      {showLabels && (
        <>
          <text x="178" y="334" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#dc2626">
            Quỳ tím chuyển đỏ hồng (H⁺)
          </text>
          <text x="446" y="334" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-sky-700 dark:fill-cyan-300">
            Zn + 2CH₃COOH → (CH₃COO)₂Zn + H₂↑
          </text>
        </>
      )}
    </svg>
  );
}
