import React from 'react';

export interface Grade11TextbookParams {
  saltHydrolysis: 'Na2CO3' | 'AlCl3' | 'NaCl';
  so2Reagent: 'br2' | 'kmno4' | 'caoh2';
  areneTemp: 25 | 80;
  carbonylTestMode: 'cuo-ethanol' | 'iodoform-acetone' | 'iodoform-propanal';
}

interface Props {
  simId: string;
  phase: number;
  progress: number;
  isActive: boolean;
  showLabels: boolean;
  params: Grade11TextbookParams;
}

const PH_SCALE = [
  '#dc2626', '#ea580c', '#f97316', '#f59e0b', '#eab308', '#a3e635', '#22c55e',
  '#10b981', '#14b8a6', '#06b6d4', '#0284c7', '#2563eb', '#4f46e5', '#7c3aed', '#6d28d9',
];

export function Grade11TextbookSimStage({
  simId,
  phase,
  progress,
  isActive,
  showLabels,
  params,
}: Props) {
  // 10. SALT HYDROLYSIS & pH MEASUREMENT
  if (simId === 'g11-hydrolysis-salt') {
    const salt = params.saltHydrolysis;
    const spec =
      salt === 'Na2CO3'
        ? {
            ph: 11.6,
            env: 'Môi trường BASE (pH > 7)',
            indColor: '#2563eb',
            eq: 'CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻',
            solTint: '#dbeafe',
            ionNote: 'Tạo dư ion OH⁻ làm quỳ hóa xanh',
          }
        : salt === 'AlCl3'
        ? {
            ph: 3.1,
            env: 'Môi trường ACID (pH < 7)',
            indColor: '#ea580c',
            eq: 'Al³⁺ + H₂O ⇌ Al(OH)²⁺ + H⁺',
            solTint: '#ffedd5',
            ionNote: 'Tạo dư ion H⁺ làm quỳ hóa đỏ cam',
          }
        : {
            ph: 7.0,
            env: 'Môi trường TRUNG TÍNH (pH = 7)',
            indColor: '#16a34a',
            eq: 'Na⁺, Cl⁻ không bị thủy phân',
            solTint: '#f1f5f9',
            ionNote: '[H⁺] = [OH⁻] = 10⁻⁷ M',
          };

    const probeY = isActive ? 176 : 112;
    const shownPh = isActive ? spec.ph.toFixed(2) : '---';
    const needleX = 342 + (spec.ph / 14) * 244;

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Digital pH Meter */}
        <g transform="translate(88, 22)">
          <rect width="160" height="72" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="2" />
          <rect x="14" y="10" width="132" height="36" rx="6" fill={isActive ? '#d9f99d' : '#cbd5e1'} />
          <text x="80" y="34" textAnchor="middle" fontSize="19" fontWeight="800" fontFamily="monospace" fill="#0f172a">
            pH {shownPh}
          </text>
          <text x="80" y="61" textAnchor="middle" fontSize="10" fontWeight="700" fill="#cbd5e1">
            MÁY ĐO pH ĐIỆN TỬ
          </text>
        </g>

        {/* Probe Wire & Electrode */}
        <path d="M 168 94 L 168 156" stroke="#334155" strokeWidth="3" />
        <rect x="162" y={probeY - 26} width="12" height="96" rx="5" fill="#475569" stroke="#0f172a" strokeWidth="1.5" />
        <circle cx="168" cy={probeY + 70} r="5.5" fill="#38bdf8" stroke="#0369a1" strokeWidth="1.4" />

        {/* Universal Indicator Paper Dip */}
        <rect x="228" y="156" width="22" height="106" rx="3" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.2" />
        <rect
          x="228"
          y="214"
          width="22"
          height="48"
          rx="2"
          fill={isActive ? spec.indColor : '#fef08a'}
        />

        {/* Salt Beaker */}
        <rect
          x="92"
          y="188"
          width="196"
          height="136"
          rx="12"
          fill="#ffffff"
          fillOpacity="0.45"
          className="stroke-slate-600 dark:stroke-slate-400"
          strokeWidth="2.8"
        />
        <rect x="95" y="216" width="190" height="105" rx="9" fill={spec.solTint} fillOpacity="0.72" />

        {/* Animated Ions */}
        {[0, 1, 2, 3].map((i) => {
          const cx = 122 + i * 44 + Math.sin(phase * 1.8 + i) * 7;
          const cy = 268 + Math.cos(phase * 1.6 + i) * 14;
          const label =
            salt === 'Na2CO3' ? (i % 2 === 0 ? 'OH⁻' : 'CO₃²⁻') : salt === 'AlCl3' ? (i % 2 === 0 ? 'H⁺' : 'Al³⁺') : i % 2 === 0 ? 'Na⁺' : 'Cl⁻';
          const color = salt === 'Na2CO3' ? '#2563eb' : salt === 'AlCl3' ? '#dc2626' : '#0f766e';
          return (
            <g key={i} transform={`translate(${cx}, ${cy})`}>
              <circle r="13" fill={color} fillOpacity="0.88" />
              <text y="3.5" textAnchor="middle" fontSize="8" fontWeight="800" fill="#ffffff">
                {label}
              </text>
            </g>
          );
        })}

        {/* Right Side: pH Scale & Hydrolysis Panel */}
        <g transform="translate(324, 58)">
          <rect
            width="284"
            height="252"
            rx="14"
            className="fill-slate-50 dark:fill-slate-900 stroke-sky-200 dark:stroke-slate-700"
            strokeWidth="1.6"
          />
          <text x="142" y="28" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            Thang màu giấy chỉ thị vạn năng (0 – 14)
          </text>

          {/* 15 pH Blocks */}
          {PH_SCALE.map((col, idx) => (
            <g key={idx}>
              <rect x={18 + idx * 16.4} y="46" width="15.4" height="24" rx="2" fill={col} />
              {idx % 2 === 0 && (
                <text x={25.7 + idx * 16.4} y="83" textAnchor="middle" fontSize="8.5" fontWeight="700" className="fill-slate-500">
                  {idx}
                </text>
              )}
            </g>
          ))}

          {/* Needle Marker */}
          {isActive && (
            <polygon
              points={`${needleX - 324},44 ${needleX - 330},35 ${needleX - 318},35`}
              fill="#0f172a"
              className="dark:fill-white"
            />
          )}

          <text x="142" y="116" textAnchor="middle" fontSize="13" fontWeight="800" fill={spec.indColor}>
            {spec.env}
          </text>
          <text x="142" y="150" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            {spec.eq}
          </text>
          <text x="142" y="182" textAnchor="middle" fontSize="11" className="fill-slate-600 dark:fill-slate-300">
            {spec.ionNote}
          </text>
          <text x="142" y="224" textAnchor="middle" fontSize="10" fontFamily="monospace" className="fill-slate-500">
            Dung dịch khảo sát: {salt} 0,1 M (25 °C)
          </text>
        </g>

        {showLabels && (
          <text x="190" y="348" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            Dung dịch muối {salt} 0,1 M + Giấy chỉ thị vạn năng
          </text>
        )}
      </svg>
    );
  }

  // 11. SO2 PROPERTIES (Br2, KMnO4, Ca(OH)2)
  if (simId === 'g11-so2-properties') {
    const reagent = params.so2Reagent;
    const prog = isActive ? Math.min(1, progress * 1.2) : 0;

    let liquidColor = 'rgba(234, 88, 12, 0.72)';
    let reagentLabel = 'Nước Bromine (Br₂ màu nâu cam)';
    let resultText = 'Mất màu nước Br₂ (SO₂ thể hiện tính khử)';
    let eqText = 'SO₂ + Br₂ + 2H₂O → H₂SO₄ + 2HBr';

    if (reagent === 'br2') {
      liquidColor = `rgba(234, 88, 12, ${Math.max(0.06, 0.72 * (1 - prog))})`;
    } else if (reagent === 'kmno4') {
      liquidColor = `rgba(147, 51, 234, ${Math.max(0.06, 0.78 * (1 - prog))})`;
      reagentLabel = 'Dung dịch KMnO₄ loãng (màu tím)';
      resultText = 'Mất màu tím KMnO₄ (S⁺⁴ → S⁺⁶)';
      eqText = '5SO₂ + 2KMnO₄ + 2H₂O → K₂SO₄ + 2MnSO₄ + 2H₂SO₄';
    } else {
      liquidColor = `rgba(241, 245, 249, ${0.4 + prog * 0.55})`;
      reagentLabel = 'Nước vôi trong Ca(OH)₂ dư';
      resultText = 'Xuất hiện kết tủa trắng đục CaSO₃↓';
      eqText = 'SO₂ + Ca(OH)₂ → CaSO₃↓ + H₂O';
    }

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* SO2 Generator Flask */}
        <path
          d="M 96 102 L 96 150 L 52 264 Q 48 282 68 282 L 158 282 Q 178 282 174 264 L 130 150 L 130 102 Z"
          fill="#f1f5f9"
          fillOpacity="0.65"
          className="stroke-slate-600 dark:stroke-slate-400"
          strokeWidth="2.6"
        />
        <rect x="88" y="90" width="50" height="16" rx="4" fill="#475569" />
        <text x="113" y="256" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569">
          Na₂SO₃ + H₂SO₄
        </text>

        {/* Delivery Tube */}
        <path
          d="M 113 90 L 113 52 L 326 52 L 326 270"
          fill="none"
          className="stroke-slate-600 dark:stroke-slate-300"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        {isActive && (
          <path
            d="M 113 90 L 113 52 L 326 52 L 326 270"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3"
            strokeDasharray="7 10"
            strokeDashoffset={-phase * 42}
          />
        )}

        {/* Reaction Test Tube */}
        <rect
          x="278"
          y="108"
          width="96"
          height="198"
          rx="44"
          fill="#ffffff"
          fillOpacity="0.4"
          className="stroke-slate-600 dark:stroke-slate-400"
          strokeWidth="2.8"
        />
        <rect x="281" y="176" width="90" height="127" rx="40" fill={liquidColor} />

        {/* CaSO3 White Precipitate */}
        {reagent === 'caoh2' && prog > 0.12 && (
          <ellipse cx="326" cy="292" rx={28 * prog} ry={12 * prog} fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        )}

        {/* Bubbles */}
        {isActive &&
          [0, 1, 2, 3, 4].map((i) => {
            const t = (phase * 1.1 + i * 0.2) % 1;
            return (
              <circle
                key={i}
                cx={326 + Math.sin(phase * 6 + i) * 12}
                cy={270 - t * 94}
                r="4"
                fill="#ffffff"
                stroke="#0284c7"
                strokeWidth="1.2"
              />
            );
          })}

        {/* Observation Panel */}
        <g transform="translate(402, 86)">
          <rect
            width="214"
            height="208"
            rx="14"
            className="fill-slate-50 dark:fill-slate-900 stroke-sky-200 dark:stroke-slate-700"
            strokeWidth="1.5"
          />
          <text x="107" y="30" textAnchor="middle" fontSize="11.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            Hiện tượng quan sát
          </text>
          <text x="107" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369a1">
            {reagentLabel}
          </text>
          <text x="107" y="110" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={reagent === 'caoh2' ? '#0f766e' : '#b45309'}>
            {prog > 0.3 ? resultText : 'Đang sục khí SO₂ vào ống...'}
          </text>
          <rect x="18" y="142" width="178" height="10" rx="5" fill="#e2e8f0" />
          <rect x="18" y="142" width={178 * prog} height="10" rx="5" fill="#0284c7" />
          <text x="107" y="176" textAnchor="middle" fontSize="9.5" fontFamily="monospace" className="fill-slate-600 dark:fill-slate-300">
            Tiến độ: {Math.round(prog * 100)}%
          </text>
        </g>

        {showLabels && (
          <text x="320" y="346" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            {eqText}
          </text>
        )}
      </svg>
    );
  }

  // 12. ARENES: BENZENE vs TOLUENE WITH KMnO4 AT 25°C vs 80°C
  if (simId === 'g11-arenes-toluene') {
    const hot = params.areneTemp === 80 && isActive;
    const prog = hot ? Math.min(1, progress * 1.2) : 0;
    const tolueneColor = `rgba(147, 51, 234, ${Math.max(0.08, 0.8 * (1 - prog))})`;

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Water Bath Container */}
        <rect
          x="74"
          y="174"
          width="336"
          height="138"
          rx="14"
          fill={hot ? '#fecaca' : '#e0f2fe'}
          fillOpacity="0.52"
          className="stroke-slate-600 dark:stroke-slate-400"
          strokeWidth="2.5"
        />

        {/* Flame underneath when 80°C */}
        {hot && (
          <g transform={`translate(242, 326) scale(${0.92 + Math.sin(phase * 12) * 0.08})`}>
            <path d="M 0 -22 C 12 -8 12 8 0 12 C -12 8 -12 -8 0 -22 Z" fill="#f97316" />
            <path d="M 0 -14 C 6 -4 6 4 0 8 C -6 4 -6 -4 0 -14 Z" fill="#fef08a" />
          </g>
        )}

        {/* Tube 1: Benzene + KMnO4 (Never reacts) */}
        <g>
          <rect
            x="120"
            y="68"
            width="86"
            height="218"
            rx="40"
            fill="#ffffff"
            fillOpacity="0.5"
            className="stroke-slate-600 dark:stroke-slate-400"
            strokeWidth="2.8"
          />
          {/* Lower aqueous KMnO4 layer (always purple) */}
          <rect x="123" y="176" width="80" height="107" rx="36" fill="rgba(147, 51, 234, 0.8)" />
          {/* Upper Benzene organic layer */}
          <rect x="123" y="142" width="80" height="34" rx="4" fill="#fef9c3" fillOpacity="0.72" />
          {showLabels && (
            <>
              <text x="163" y="54" textAnchor="middle" fontSize="11.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
                Ống 1: Benzene
              </text>
              <text x="163" y="163" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#854d0e">
                C₆H₆ (nổi)
              </text>
            </>
          )}
        </g>

        {/* Tube 2: Toluene + KMnO4 (Reacts at 80°C -> MnO2 brown precipitate) */}
        <g>
          <rect
            x="278"
            y="68"
            width="86"
            height="218"
            rx="40"
            fill="#ffffff"
            fillOpacity="0.5"
            className="stroke-slate-600 dark:stroke-slate-400"
            strokeWidth="2.8"
          />
          {/* Lower aqueous KMnO4 fading to clear */}
          <rect x="281" y="176" width="80" height="107" rx="36" fill={tolueneColor} />
          {/* Upper Toluene organic layer */}
          <rect x="281" y="142" width="80" height="34" rx="4" fill="#fde68a" fillOpacity={0.75 * (1 - prog * 0.5)} />
          {/* Brown-black MnO2 precipitate settling */}
          {prog > 0.15 && (
            <ellipse cx="321" cy="272" rx={30 * prog} ry={12 * prog} fill="#451a03" />
          )}
          {showLabels && (
            <>
              <text x="321" y="54" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#b45309">
                Ống 2: Toluene
              </text>
              <text x="321" y="163" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#854d0e">
                C₆H₅CH₃
              </text>
            </>
          )}
        </g>

        {/* Right Info Box */}
        <g transform="translate(430, 68)">
          <rect
            width="190"
            height="236"
            rx="14"
            className="fill-slate-50 dark:fill-slate-900 stroke-sky-200 dark:stroke-slate-700"
            strokeWidth="1.6"
          />
          <text x="95" y="30" textAnchor="middle" fontSize="12" fontWeight="800" fill={hot ? '#dc2626' : '#0369a1'}>
            Nhiệt độ bể: {hot ? '80 °C (Đun nóng)' : '25 °C (Thường)'}
          </text>
          <text x="95" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#7e22ce">
            Ống 1 (Benzene):
          </text>
          <text x="95" y="88" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-300">
            Giữ nguyên màu tím KMnO₄
          </text>
          <line x1="20" y1="108" x2="170" y2="108" className="stroke-slate-200 dark:stroke-slate-700" />
          <text x="95" y="134" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#b45309">
            Ống 2 (Toluene):
          </text>
          <text x="95" y="156" textAnchor="middle" fontSize="10" fontWeight="700" fill={hot ? '#059669' : '#64748b'}>
            {hot ? 'Mất màu tím + Tủa MnO₂↓ nâu đen!' : 'Chưa phản ứng ở 25 °C'}
          </text>
          <text x="95" y="206" textAnchor="middle" fontSize="9.5" fontFamily="monospace" className="fill-slate-500">
            Sản phẩm: C₆H₅COOK + MnO₂↓
          </text>
        </g>

        {showLabels && (
          <text x="242" y="356" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            {hot
              ? 'Khi đun nóng (80 °C): Chỉ Toluene làm mất màu KMnO₄ và tạo tủa MnO₂↓'
              : 'Ở 25 °C: Cả Benzene và Toluene đều không làm mất màu KMnO₄'}
          </text>
        )}
      </svg>
    );
  }

  // 13. ALCOHOL + CuO & IODOFORM TEST (CHI3)
  const mode = params.carbonylTestMode;
  const prog = isActive ? Math.min(1, progress * 1.25) : 0;

  if (mode === 'cuo-ethanol') {
    const copperColor = prog > 0.4 ? '#c2410c' : '#1e293b';
    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Test Tube containing Ethanol */}
        <rect
          x="166"
          y="100"
          width="112"
          height="216"
          rx="52"
          fill="#ffffff"
          fillOpacity="0.45"
          className="stroke-slate-600 dark:stroke-slate-400"
          strokeWidth="2.8"
        />
        <rect x="169" y="196" width="106" height="117" rx="46" fill="#e0f2fe" fillOpacity="0.6" />

        {/* Dipping Copper Spiral Coil */}
        <line x1="222" y1="36" x2="222" y2={isActive ? 206 : 112} stroke="#9a3412" strokeWidth="3.5" />
        <g transform={`translate(222, ${isActive ? 228 : 134})`}>
          {[0, 1, 2, 3].map((i) => (
            <ellipse
              key={i}
              cx="0"
              cy={i * 11}
              rx="18"
              ry="6"
              fill="none"
              stroke={copperColor}
              strokeWidth="4.2"
            />
          ))}
        </g>

        {/* Rising Ethanal Vapor */}
        {isActive &&
          prog > 0.35 &&
          [0, 1, 2].map((i) => {
            const t = (phase * 0.9 + i * 0.33) % 1;
            return (
              <text
                key={i}
                x={202 + i * 20}
                y={184 - t * 110}
                fontSize="10"
                fontWeight="800"
                fill="#0284c7"
                opacity={1 - t}
              >
                CH₃CHO
              </text>
            );
          })}

        {/* Right Concept Card */}
        <g transform="translate(332, 80)">
          <rect
            width="274"
            height="216"
            rx="14"
            className="fill-slate-50 dark:fill-slate-900 stroke-sky-200 dark:stroke-slate-700"
            strokeWidth="1.6"
          />
          <text x="137" y="30" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            Oxi hóa Ethanol bằng CuO nóng
          </text>
          <text x="137" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b" className="dark:fill-slate-200">
            Ban đầu: Dây đồng phủ lớp CuO màu ĐEN
          </text>
          <text x="137" y="104" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={prog > 0.4 ? '#c2410c' : '#64748b'}>
            {prog > 0.4 ? 'Chuyển sang màu ĐỎ SÁNG của Cu kim loại!' : 'Đang nhúng dây CuO nóng vào C₂H₅OH...'}
          </text>
          <text x="137" y="148" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369a1">
            C₂H₅OH + CuO →(t°) CH₃CHO + Cu + H₂O
          </text>
          <text x="137" y="184" textAnchor="middle" fontSize="10" className="fill-slate-500">
            Xuất hiện mùi táo xanh đặc trưng của Ethanal
          </text>
        </g>

        {showLabels && (
          <text x="222" y="346" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            Ống nghiệm chứa Ethanol (C₂H₅OH)
          </text>
        )}
      </svg>
    );
  }

  // Iodoform Test: Acetone vs Propanal
  const isPositive = mode === 'iodoform-acetone';
  return (
    <svg viewBox="0 0 640 370" className="w-full h-full select-none">
      {/* Dropper adding I2/NaOH */}
      <g transform="translate(186, 22)">
        <rect x="8" y="0" width="16" height="28" rx="8" fill="#b45309" />
        <polygon points="10,28 22,28 18,74 14,74" fill="#fde68a" stroke="#78350f" strokeWidth="1.5" />
      </g>
      {isActive && (
        <circle cx="202" cy={104 + ((phase * 110) % 90)} r="4.5" fill="#d97706" />
      )}

      {/* Reaction Tube */}
      <rect
        x="148"
        y="108"
        width="108"
        height="208"
        rx="48"
        fill="#ffffff"
        fillOpacity="0.45"
        className="stroke-slate-600 dark:stroke-slate-400"
        strokeWidth="2.8"
      />
      <rect
        x="151"
        y="188"
        width="102"
        height="125"
        rx="44"
        fill={isPositive ? `rgba(254, 240, 138, ${0.35 + prog * 0.5})` : 'rgba(253, 230, 138, 0.35)'}
      />

      {/* Bright Yellow CHI3 Crystals Precipitating */}
      {isPositive && prog > 0.18 && (
        <g>
          <ellipse cx="202" cy="296" rx={36 * prog} ry={14 * prog} fill="#eab308" stroke="#a16207" strokeWidth="1.5" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle
              key={i}
              cx={176 + i * 10}
              cy={246 + ((phase * 45 + i * 16) % 44)}
              r="3.2"
              fill="#facc15"
              stroke="#a16207"
              strokeWidth="0.9"
            />
          ))}
        </g>
      )}

      {/* Right Result Box */}
      <g transform="translate(310, 74)">
        <rect
          width="296"
          height="228"
          rx="14"
          className="fill-slate-50 dark:fill-slate-900 stroke-sky-200 dark:stroke-slate-700"
          strokeWidth="1.6"
        />
        <text x="148" y="30" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
          Phản ứng tạo Iodoform (I₂ / NaOH)
        </text>
        <text x="148" y="64" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0369a1">
          Mẫu thử: {isPositive ? 'Acetone (CH₃–CO–CH₃)' : 'Propanal (CH₃–CH₂–CHO)'}
        </text>
        <text x="148" y="106" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={isPositive ? '#ca8a04' : '#64748b'}>
          {isPositive
            ? prog > 0.2
              ? 'Xuất hiện kết tủa tinh thể VÀNG CHI₃↓!'
              : 'Đang nhỏ thuốc thử I₂ trong NaOH...'
            : 'KHÔNG có nhóm CH₃–CO– → Không tạo kết tủa'}
        </text>
        <text x="148" y="152" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-slate-700 dark:fill-slate-300">
          {isPositive
            ? 'CH₃COCH₃ + 3I₂ + 4NaOH → CHI₃↓ + CH₃COONa + 3NaI + 3H₂O'
            : 'Propanal cho phản ứng tráng bạc (không tạo CHI₃)'}
        </text>
        <text x="148" y="196" textAnchor="middle" fontSize="10" fontFamily="monospace" className="fill-slate-500">
          Điều kiện dương tính: Có nhóm CH₃–CO– (hoặc CH₃CH(OH)–)
        </text>
      </g>

      {showLabels && (
        <text x="202" y="346" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isPositive ? 'Acetone + I₂ / NaOH → Kết tủa vàng CHI₃↓' : 'Propanal + I₂ / NaOH → Không kết tủa'}
        </text>
      )}
    </svg>
  );
}
