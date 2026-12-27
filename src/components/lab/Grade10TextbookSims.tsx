import React from 'react';

export interface Grade10TextbookParams {
  conductivitySample: 'nacl-aq' | 'nacl-solid' | 'sugar-aq';
  bleachMode: 'wet-color' | 'dry-color' | 'wet-litmus';
}

interface Props {
  simId: string;
  phase: number;
  progress: number;
  isActive: boolean;
  showLabels: boolean;
  params: Grade10TextbookParams;
}

export function Grade10TextbookSimStage({
  simId,
  phase,
  progress,
  isActive,
  showLabels,
  params,
}: Props) {
  // 10. IONIC VS COVALENT CONDUCTIVITY
  if (simId === 'g10-ionic-conductivity') {
    const sample = params.conductivitySample;
    const conducts = isActive && sample === 'nacl-aq';

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        <defs>
          <radialGradient id="bulbGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fde047" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#facc15" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Circuit Wires */}
        <path d="M 155 186 L 155 62 L 262 62" fill="none" stroke="#1e293b" strokeWidth="3.5" />
        <path d="M 332 62 L 430 62 L 430 186" fill="none" stroke="#dc2626" strokeWidth="3.5" />

        {/* Animated Current Pulse */}
        {conducts && (
          <>
            <path
              d="M 155 186 L 155 62 L 262 62"
              fill="none"
              stroke="#facc15"
              strokeWidth="3"
              strokeDasharray="8 12"
              strokeDashoffset={-phase * 46}
            />
            <path
              d="M 332 62 L 430 62 L 430 186"
              fill="none"
              stroke="#facc15"
              strokeWidth="3"
              strokeDasharray="8 12"
              strokeDashoffset={-phase * 46}
            />
          </>
        )}

        {/* DC Battery Box (Top Left) */}
        <g transform="translate(86, 40)">
          <rect width="62" height="44" rx="8" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
          <text x="31" y="22" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fde047">
            6V DC
          </text>
          <text x="31" y="36" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#cbd5e1">
            {isActive ? 'BẬT' : 'NGẮT'}
          </text>
        </g>

        {/* Light Bulb (Top Center) */}
        <g transform="translate(297, 62)">
          {conducts && <circle r="48" fill="url(#bulbGlow)" />}
          <circle
            r="24"
            fill={conducts ? '#fef08a' : '#f1f5f9'}
            stroke={conducts ? '#eab308' : '#64748b'}
            strokeWidth="2.5"
          />
          <path
            d="M -8 6 Q 0 -10 8 6"
            fill="none"
            stroke={conducts ? '#ea580c' : '#94a3b8'}
            strokeWidth="2.4"
          />
          <rect x="-10" y="21" width="20" height="10" rx="3" fill="#475569" />
        </g>

        {showLabels && (
          <text
            x="297"
            y="22"
            textAnchor="middle"
            fontSize="12"
            fontWeight="800"
            fill={conducts ? '#ca8a04' : '#64748b'}
          >
            {conducts
              ? 'Bóng đèn SÁNG RÕ (Có ion chuyển động tự do)'
              : isActive
              ? 'Bóng đèn KHÔNG SÁNG (Không có ion tự do)'
              : 'Công tắc đang mở'}
          </text>
        )}

        {/* Glass Beaker */}
        <rect
          x="104"
          y="164"
          width="380"
          height="168"
          rx="14"
          fill="#ffffff"
          fillOpacity="0.4"
          className="stroke-slate-600 dark:stroke-slate-400"
          strokeWidth="2.8"
        />

        {/* Sample Contents */}
        {sample === 'nacl-aq' && (
          <>
            <rect x="107" y="196" width="374" height="133" rx="10" fill="#bae6fd" fillOpacity="0.45" />
            {/* Migrating Na+ towards Cathode (-) on left, Cl- towards Anode (+) on right */}
            {[0, 1, 2, 3, 4].map((i) => {
              const t = isActive ? (phase * 0.45 + i * 0.2) % 1 : 0.4 + i * 0.08;
              const naX = 408 - t * 230;
              const clX = 180 + t * 230;
              const rowY = 216 + (i % 4) * 26;
              return (
                <g key={i}>
                  <g transform={`translate(${naX}, ${rowY})`}>
                    <circle r="11" fill="#0284c7" stroke="#ffffff" strokeWidth="1.2" />
                    <text y="3.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#ffffff">
                      Na⁺
                    </text>
                  </g>
                  <g transform={`translate(${clX}, ${rowY + 12})`}>
                    <circle r="11" fill="#16a34a" stroke="#ffffff" strokeWidth="1.2" />
                    <text y="3.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#ffffff">
                      Cl⁻
                    </text>
                  </g>
                </g>
              );
            })}
          </>
        )}

        {sample === 'nacl-solid' && (
          <>
            {/* Rigid NaCl crystal lattice at bottom */}
            <rect x="116" y="246" width="356" height="80" rx="8" fill="#f8fafc" fillOpacity="0.9" stroke="#cbd5e1" strokeWidth="1.5" />
            {Array.from({ length: 18 }).map((_, idx) => {
              const col = idx % 6;
              const row = Math.floor(idx / 6);
              const isNa = (col + row) % 2 === 0;
              const jitter = isActive ? Math.sin(phase * 14 + idx) * 1.1 : 0;
              const cx = 192 + col * 42 + jitter;
              const cy = 264 + row * 22;
              return (
                <g key={idx} transform={`translate(${cx}, ${cy})`}>
                  <circle r="9" fill={isNa ? '#0284c7' : '#16a34a'} opacity="0.88" />
                  <text y="3" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#fff">
                    {isNa ? 'Na⁺' : 'Cl⁻'}
                  </text>
                </g>
              );
            })}
          </>
        )}

        {sample === 'sugar-aq' && (
          <>
            <rect x="107" y="196" width="374" height="133" rx="10" fill="#fef3c7" fillOpacity="0.45" />
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const cx = 185 + ((i * 58 + Math.sin(phase * 0.8 + i) * 14) % 230);
              const cy = 224 + (i % 3) * 32 + Math.cos(phase + i) * 6;
              return (
                <g key={i} transform={`translate(${cx}, ${cy})`}>
                  <rect x="-24" y="-11" width="48" height="22" rx="10" fill="#d97706" fillOpacity="0.85" />
                  <text y="3.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">
                    C₁₂H₂₂O₁₁
                  </text>
                </g>
              );
            })}
          </>
        )}

        {/* Two Graphite Electrodes */}
        <rect x="145" y="150" width="20" height="144" rx="4" fill="#334155" stroke="#0f172a" strokeWidth="1.5" />
        <rect x="420" y="150" width="20" height="144" rx="4" fill="#334155" stroke="#0f172a" strokeWidth="1.5" />

        {showLabels && (
          <>
            <text x="155" y="142" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e293b" className="dark:fill-slate-200">
              Cực âm (−)
            </text>
            <text x="430" y="142" textAnchor="middle" fontSize="11" fontWeight="800" fill="#dc2626">
              Cực dương (+)
            </text>
            <text x="294" y="354" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
              {sample === 'nacl-aq'
                ? 'Dung dịch NaCl 1 M: Ion Na⁺, Cl⁻ tự do → Dẫn điện mạnh'
                : sample === 'nacl-solid'
                ? 'Tinh thể NaCl khan: Ion bị cố định trong mạng tinh thể → Không dẫn điện'
                : 'Dung dịch Đường C₁₂H₂₂O₁₁: Phân tử cộng hóa trị trung hòa → Không dẫn điện'}
            </text>
          </>
        )}
      </svg>
    );
  }

  // 11. CATALYST MnO2 + H2O2 DECOMPOSITION
  if (simId === 'g10-catalyst-h2o2') {
    const flare = isActive ? 0.85 + Math.sin(phase * 14) * 0.15 : 0;

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Tube 1: H2O2 without catalyst */}
        <g>
          <rect
            x="66"
            y="92"
            width="86"
            height="220"
            rx="40"
            fill="#ffffff"
            fillOpacity="0.45"
            className="stroke-slate-600 dark:stroke-slate-400"
            strokeWidth="2.8"
          />
          <rect x="69" y="192" width="80" height="117" rx="36" fill="#e0f2fe" fillOpacity="0.7" />
          {/* Very rare slow bubble */}
          {isActive && (
            <circle
              cx={108 + Math.sin(phase * 2) * 8}
              cy={286 - ((phase * 0.18) % 1) * 90}
              r="3"
              fill="#ffffff"
              stroke="#0284c7"
              strokeWidth="1.2"
            />
          )}
          {showLabels && (
            <>
              <text x="109" y="76" textAnchor="middle" fontSize="11.5" fontWeight="800" className="fill-slate-700 dark:fill-slate-200">
                Ống 1: Không xúc tác
              </text>
              <text x="109" y="336" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-600 dark:fill-slate-300">
                H₂O₂ 3% (Rất chậm)
              </text>
            </>
          )}
        </g>

        {/* Tube 2: H2O2 + MnO2 Catalyst + Glowing Splint */}
        <g>
          <rect
            x="228"
            y="92"
            width="86"
            height="220"
            rx="40"
            fill="#ffffff"
            fillOpacity="0.45"
            className="stroke-slate-600 dark:stroke-slate-400"
            strokeWidth="2.8"
          />
          <rect x="231" y="192" width="80" height="117" rx="36" fill="#bae6fd" fillOpacity="0.7" />
          {/* Black MnO2 powder at bottom */}
          <ellipse cx="271" cy="298" rx="30" ry="10" fill="#1e293b" />
          <circle cx="258" cy="292" r="3" fill="#0f172a" />
          <circle cx="282" cy="291" r="3.5" fill="#0f172a" />

          {/* Vigorous O2 bubbles & foam */}
          {isActive &&
            Array.from({ length: 14 }).map((_, i) => {
              const t = (phase * 1.35 + i * 0.13) % 1;
              return (
                <circle
                  key={i}
                  cx={246 + ((i * 19) % 50) + Math.sin(phase * 8 + i) * 4}
                  cy={288 - t * 110}
                  r={3 + (i % 3)}
                  fill="#ffffff"
                  stroke="#0284c7"
                  strokeWidth="1.2"
                />
              );
            })}

          {/* Wooden splint with glowing ember bursting into flame */}
          <line x1="271" y1="22" x2="271" y2="122" stroke="#92400e" strokeWidth="4.5" strokeLinecap="round" />
          {isActive ? (
            <g transform={`translate(271, 126) scale(${flare})`}>
              <path d="M 0 -28 C 14 -10 14 8 0 14 C -14 8 -14 -10 0 -28 Z" fill="#f97316" />
              <path d="M 0 -18 C 8 -6 8 5 0 10 C -8 5 -8 -6 0 -18 Z" fill="#fef08a" />
            </g>
          ) : (
            <circle cx="271" cy="124" r="4" fill="#dc2626" />
          )}

          {showLabels && (
            <>
              <text x="271" y="76" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0284c7">
                Ống 2: Có bột MnO₂
              </text>
              <text x="271" y="336" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0369a1">
                Sủi O₂ mạnh → Tàn đóm bùng cháy!
              </text>
            </>
          )}
        </g>

        {/* Right Energy Profile Card: Activation Energy Ea Comparison */}
        <g transform="translate(362, 62)">
          <rect
            width="246"
            height="250"
            rx="14"
            className="fill-slate-50 dark:fill-slate-900 stroke-sky-200 dark:stroke-slate-700"
            strokeWidth="1.6"
          />
          <text x="123" y="28" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            Giản đồ Năng lượng hoạt hóa (Eₐ)
          </text>

          {/* Axes */}
          <line x1="28" y1="196" x2="224" y2="196" className="stroke-slate-400" strokeWidth="1.8" />
          <line x1="28" y1="52" x2="28" y2="196" className="stroke-slate-400" strokeWidth="1.8" />

          {/* Uncatalyzed high curve */}
          <path
            d="M 36 142 C 74 142 90 58 128 58 C 166 58 182 178 214 178"
            fill="none"
            stroke="#ef4444"
            strokeWidth="2.4"
            strokeDasharray="6 4"
          />
          {/* Catalyzed lower curve */}
          <path
            d="M 36 142 C 74 142 94 108 128 108 C 162 108 182 178 214 178"
            fill="none"
            stroke="#059669"
            strokeWidth="3"
          />

          <text x="128" y="50" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#dc2626">
            Không xúc tác (Eₐ cao)
          </text>
          <text x="128" y="100" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#059669">
            Có MnO₂ (Eₐ giảm mạnh)
          </text>
          <text x="48" y="134" fontSize="9.5" fontWeight="700" className="fill-slate-600 dark:fill-slate-300">
            2H₂O₂
          </text>
          <text x="172" y="170" fontSize="9.5" fontWeight="700" className="fill-slate-600 dark:fill-slate-300">
            2H₂O + O₂
          </text>
          <text x="123" y="226" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369a1">
            MnO₂ không bị tiêu hao sau phản ứng
          </text>
        </g>
      </svg>
    );
  }

  // 12. BLEACHING POWER OF Cl2 WATER & JAVEL
  const mode = params.bleachMode;
  const bleachProg = isActive ? Math.min(1, progress * 1.25) : 0;

  let stripColor = '#ef4444';
  let statusText = '';
  if (mode === 'dry-color') {
    stripColor = '#ef4444';
    statusText = 'Giấy màu KHÔ: Không tạo HClO → Giữ nguyên màu đỏ';
  } else if (mode === 'wet-color') {
    const r = Math.round(239 + (248 - 239) * bleachProg);
    const g = Math.round(68 + (250 - 68) * bleachProg);
    const b = Math.round(68 + (252 - 68) * bleachProg);
    stripColor = `rgb(${r},${g},${b})`;
    statusText =
      bleachProg > 0.65
        ? 'Giấy màu ẨM đã bị HClO tẩy trắng hoàn toàn!'
        : 'Cl₂ + H₂O ⇌ HCl + HClO đang tẩy dần sắc tố giấy ẩm';
  } else {
    // wet-litmus: purple -> red (0..0.42) -> white (0.42..1)
    if (bleachProg < 0.42) {
      const k = bleachProg / 0.42;
      const r = Math.round(147 + (220 - 147) * k);
      const g = Math.round(51 + (38 - 51) * k);
      const b = Math.round(234 + (38 - 234) * k);
      stripColor = `rgb(${r},${g},${b})`;
      statusText = 'Giai đoạn 1: HCl làm giấy quỳ tím ẩm hóa ĐỎ';
    } else {
      const k = (bleachProg - 0.42) / 0.58;
      const r = Math.round(220 + (248 - 220) * k);
      const g = Math.round(38 + (250 - 38) * k);
      const b = Math.round(38 + (252 - 38) * k);
      stripColor = `rgb(${r},${g},${b})`;
      statusText = 'Giai đoạn 2: HClO oxi hóa mạnh lập tức TẨY TRẮNG giấy quỳ!';
    }
  }

  return (
    <svg viewBox="0 0 640 370" className="w-full h-full select-none">
      {/* Left Cl2 Generator Flask */}
      <path
        d="M 102 104 L 102 152 L 56 266 Q 52 284 72 284 L 164 284 Q 184 284 180 266 L 134 152 L 134 104 Z"
        fill="#ecfccb"
        fillOpacity="0.65"
        className="stroke-slate-600 dark:stroke-slate-400"
        strokeWidth="2.6"
      />
      <rect x="94" y="92" width="48" height="16" rx="4" fill="#475569" />

      {/* Delivery Tube into Bleaching Jar */}
      <path
        d="M 118 92 L 118 54 L 354 54 L 354 176"
        fill="none"
        className="stroke-slate-600 dark:stroke-slate-300"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {isActive && (
        <path
          d="M 118 92 L 118 54 L 354 54 L 354 176"
          fill="none"
          stroke="#84cc16"
          strokeWidth="3.2"
          strokeDasharray="8 10"
          strokeDashoffset={-phase * 40}
        />
      )}

      {/* Right Glass Jar Filled with Yellow-Green Cl2 Gas */}
      <rect
        x="284"
        y="108"
        width="176"
        height="196"
        rx="14"
        fill="#bef264"
        fillOpacity={isActive ? 0.34 : 0.14}
        className="stroke-slate-600 dark:stroke-slate-400"
        strokeWidth="2.8"
      />
      {/* NaOH Cotton Plug at Neck for Safety */}
      <rect x="336" y="96" width="72" height="18" rx="8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />

      {/* Hanging Paper Strip */}
      <rect
        x="386"
        y="136"
        width="36"
        height="136"
        rx="4"
        fill={stripColor}
        stroke="#64748b"
        strokeWidth="1.4"
      />
      {mode !== 'dry-color' && (
        <>
          <circle cx="398" cy="186" r="3" fill="#38bdf8" opacity="0.85" />
          <circle cx="412" cy="224" r="3.5" fill="#38bdf8" opacity="0.85" />
          <circle cx="396" cy="248" r="2.8" fill="#38bdf8" opacity="0.85" />
        </>
      )}

      {/* Floating Cl2 Gas Particles */}
      {isActive &&
        [0, 1, 2, 3, 4].map((i) => (
          <g
            key={i}
            transform={`translate(${310 + ((i * 33 + Math.sin(phase * 2 + i) * 14) % 120)}, ${
              140 + ((i * 36 + Math.cos(phase * 2.2 + i) * 18) % 130)
            })`}
          >
            <circle r="8" fill="#84cc16" fillOpacity="0.8" />
            <text y="3" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#1e293b">
              Cl₂
            </text>
          </g>
        ))}

      {/* Right Summary Box */}
      <g transform="translate(476, 118)">
        <rect
          width="148"
          height="164"
          rx="12"
          className="fill-slate-50 dark:fill-slate-900 stroke-sky-200 dark:stroke-slate-700"
          strokeWidth="1.5"
        />
        <text x="74" y="28" textAnchor="middle" fontSize="11" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
          Cơ chế tẩy màu
        </text>
        <text x="74" y="54" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369a1">
          Cl₂ + H₂O ⇌ HCl + HClO
        </text>
        <text x="74" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="#dc2626">
          HCl: Làm đỏ quỳ ẩm
        </text>
        <text x="74" y="106" textAnchor="middle" fontSize="10" fontWeight="800" fill="#059669">
          HClO: Tẩy trắng sắc tố
        </text>
        <text x="74" y="140" textAnchor="middle" fontSize="9.5" fontFamily="monospace" className="fill-slate-500">
          Mức tẩy màu: {mode === 'dry-color' ? '0%' : `${Math.round(bleachProg * 100)}%`}
        </text>
      </g>

      {showLabels && (
        <>
          <text x="118" y="310" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
            Bình điều chế khí Cl₂
          </text>
          <text x="372" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" className="fill-slate-500">
            Bông tẩm NaOH hút Cl₂ dư
          </text>
          <text x="372" y="344" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={mode === 'dry-color' ? '#dc2626' : '#0369a1'}>
            {statusText}
          </text>
        </>
      )}
    </svg>
  );
}
