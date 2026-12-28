import React from 'react';

export interface ExtraLabSimParams {
  // Grade 10
  hclSample: 'Mg' | 'Fe' | 'Cu' | 'CaCO3';
  vantHoffTemp: 20 | 30 | 40 | 50;
  vantHoffCompressed: boolean;
  iodineMode: 'sublimation' | 'extract-br2' | 'extract-i2';
  // Grade 11
  hno3Conc: 'conc' | 'dilute';
  sepMode: 'extraction' | 'distillation';
  // Grade 12
  galvaniPair: 'Mg-Cu' | 'Zn-Cu' | 'Fe-Cu' | 'Cu-Ag';
  thermalSalt: 'NaHCO3' | 'Na2CO3';
}

interface Props {
  simId: string;
  phase: number;
  progress: number;
  isActive: boolean;
  showLabels: boolean;
  params: ExtraLabSimParams;
}

const GALVANI_PAIRS: Record<
  ExtraLabSimParams['galvaniPair'],
  { anode: string; cathode: string; eAnode: string; eCathode: string; emf: number; anodeColor: string; cathodeColor: string }
> = {
  'Mg-Cu': { anode: 'Mg', cathode: 'Cu', eAnode: '−2,356 V', eCathode: '+0,340 V', emf: 2.696, anodeColor: '#cbd5e1', cathodeColor: '#b45309' },
  'Zn-Cu': { anode: 'Zn', cathode: 'Cu', eAnode: '−0,762 V', eCathode: '+0,340 V', emf: 1.102, anodeColor: '#94a3b8', cathodeColor: '#b45309' },
  'Fe-Cu': { anode: 'Fe', cathode: 'Cu', eAnode: '−0,440 V', eCathode: '+0,340 V', emf: 0.78, anodeColor: '#64748b', cathodeColor: '#b45309' },
  'Cu-Ag': { anode: 'Cu', cathode: 'Ag', eAnode: '+0,340 V', eCathode: '+0,799 V', emf: 0.459, anodeColor: '#b45309', cathodeColor: '#e2e8f0' },
};

export function ExtraLabSimStage({ simId, phase, progress, isActive, showLabels, params }: Props) {
  const prog = isActive ? Math.min(1, progress * 1.15) : 0;

  // 13 (G10): HCl + Mg / Fe / Cu / CaCO3
  if (simId === 'g10-hcl-metals') {
    const s = params.hclSample;
    const reacts = s !== 'Cu';
    const bubbleCount = s === 'Mg' ? 16 : s === 'CaCO3' ? 13 : s === 'Fe' ? 7 : 0;
    const solColor =
      s === 'Fe' ? `rgba(187, 247, 208, ${0.35 + prog * 0.4})` : 'rgba(224, 242, 254, 0.55)';
    const sampleColor =
      s === 'Mg' ? '#e2e8f0' : s === 'Fe' ? '#64748b' : s === 'Cu' ? '#b45309' : '#f8fafc';
    const gasLabel = s === 'CaCO3' ? 'CO₂↑' : 'H₂↑';
    const eq =
      s === 'Mg'
        ? 'Mg + 2HCl → MgCl₂ + H₂↑ (rất mạnh)'
        : s === 'Fe'
        ? 'Fe + 2HCl → FeCl₂ (xanh nhạt) + H₂↑'
        : s === 'CaCO3'
        ? 'CaCO₃ + 2HCl → CaCl₂ + CO₂↑ + H₂O'
        : 'Cu + HCl → Không phản ứng (Cu đứng sau H)';

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        <rect x="136" y="76" width="124" height="236" rx="56" fill="#ffffff" fillOpacity="0.45" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        <rect x="139" y="168" width="118" height="141" rx="50" fill={solColor} />

        {/* Sample Piece at Bottom */}
        <rect
          x={178 + (reacts ? prog * 10 : 0)}
          y="276"
          width={Math.max(12, 40 - (reacts ? prog * 20 : 0))}
          height={Math.max(8, 18 - (reacts ? prog * 7 : 0))}
          rx="5"
          fill={sampleColor}
          stroke="#475569"
          strokeWidth="1.5"
        />

        {/* Rising Bubbles */}
        {isActive &&
          Array.from({ length: bubbleCount }).map((_, i) => {
            const t = (phase * (s === 'Mg' ? 1.5 : 0.95) + i * 0.14) % 1;
            return (
              <circle
                key={i}
                cx={162 + ((i * 17) % 72) + Math.sin(phase * 7 + i) * 4}
                cy={276 - t * 116}
                r={s === 'Mg' ? 4.2 : 3.4}
                fill="#ffffff"
                stroke="#0284c7"
                strokeWidth="1.2"
              />
            );
          })}

        {isActive && reacts && (
          <text x="198" y="64" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0284c7">
            Khí {gasLabel} thoát ra {s === 'Mg' ? 'mãnh liệt!' : 'liên tục'}
          </text>
        )}

        {/* Right Concept Card */}
        <g transform="translate(306, 76)">
          <rect width="302" height="224" rx="14" className="fill-slate-50 dark:fill-slate-900 stroke-sky-200 dark:stroke-slate-700" strokeWidth="1.6" />
          <text x="151" y="32" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            Phản ứng với dung dịch HCl 1 M
          </text>
          <text x="151" y="72" textAnchor="middle" fontSize="12" fontWeight="800" fill={reacts ? '#0369a1' : '#b45309'}>
            Mẫu đang thử: {s}
          </text>
          <text x="151" y="114" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
            {eq}
          </text>
          <rect x="24" y="146" width="254" height="10" rx="5" fill="#e2e8f0" />
          <rect x="24" y="146" width={reacts ? 254 * prog : 0} height="10" rx="5" fill={s === 'Mg' ? '#0284c7' : '#10b981'} />
          <text x="151" y="186" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={reacts ? '#059669' : '#dc2626'}>
            {reacts ? `Mức độ tan mẫu: ${Math.round(prog * 100)}%` : 'Cu đứng sau H → Không có hiện tượng!'}
          </text>
        </g>

        {showLabels && (
          <text x="198" y="346" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            Ống nghiệm chứa dung dịch HCl 1 M + {s}
          </text>
        )}
      </svg>
    );
  }

  // 14 (G10): VAN'T HOFF & PRESSURE COLLISION MODEL
  if (simId === 'g10-rate-surface-pressure') {
    const t = params.vantHoffTemp;
    const compressed = params.vantHoffCompressed;
    const speedMult = Math.pow(2, (t - 20) / 10);
    const rateFactor = speedMult * (compressed ? 2 : 1);
    const pistonY = compressed ? 156 : 74;
    const boxH = 294 - pistonY;

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Gas Cylinder */}
        <rect x="82" y="54" width="218" height="244" rx="12" fill="#f8fafc" fillOpacity="0.6" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.8" />
        {/* Piston */}
        <line x1="191" y1="18" x2="191" y2={pistonY} stroke="#475569" strokeWidth="10" />
        <rect x="85" y={pistonY - 14} width="212" height="16" rx="4" fill="#334155" />

        {/* Active Chamber Tint */}
        <rect x="85" y={pistonY + 2} width="212" height={boxH} rx="6" fill={t >= 40 ? '#fee2e2' : '#e0f2fe'} fillOpacity="0.55" />

        {/* Fast Moving Reactant Particles A & B */}
        {Array.from({ length: 14 }).map((_, i) => {
          const v = isActive ? 0.9 * Math.sqrt(speedMult) : 0;
          const px = 104 + ((Math.sin(phase * v * (1 + (i % 3) * 0.25) + i * 1.9) + 1) * 0.5) * 172;
          const py = pistonY + 18 + ((Math.cos(phase * v * (1.1 + (i % 4) * 0.2) + i * 2.3) + 1) * 0.5) * Math.max(28, boxH - 36);
          const isA = i % 2 === 0;
          return (
            <circle
              key={i}
              cx={px}
              cy={py}
              r="7.5"
              fill={isA ? '#0284c7' : '#ef4444'}
              stroke="#ffffff"
              strokeWidth="1.4"
            />
          );
        })}

        {/* Right Van't Hoff Calculator Box */}
        <g transform="translate(332, 58)">
          <rect width="282" height="240" rx="14" className="fill-slate-50 dark:fill-slate-900 stroke-sky-200 dark:stroke-slate-700" strokeWidth="1.6" />
          <text x="141" y="30" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            Hệ số tốc độ (Van’t Hoff γ = 2)
          </text>
          <text x="141" y="66" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">
            Nhiệt độ: {t} °C (tăng {speedMult}× so với 20 °C)
          </text>
          <text x="141" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">
            Áp suất: {compressed ? '2,0 atm (Nén 1/2 V)' : '1,0 atm (Chuẩn)'}
          </text>
          <rect x="34" y="118" width="214" height="62" rx="10" fill="#0f172a" />
          <text x="141" y="142" textAnchor="middle" fontSize="10" fontWeight="700" fill="#94a3b8">
            TỐC ĐỘ VA CHẠM TƯƠNG ĐỐI
          </text>
          <text x="141" y="168" textAnchor="middle" fontSize="22" fontWeight="800" fontFamily="monospace" fill="#38bdf8">
            {rateFactor.toFixed(1)}×
          </text>
          <text x="141" y="212" textAnchor="middle" fontSize="10" fontFamily="monospace" className="fill-slate-500">
            v₂ / v₁ = 2^(({t} − 20)/10) = {speedMult}
          </text>
        </g>

        {showLabels && (
          <text x="191" y="336" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            Bình phản ứng khí (Xanh: phân tử A · Đỏ: phân tử B)
          </text>
        )}
      </svg>
    );
  }

  // 15 (G10): IODINE SUBLIMATION & HEXANE EXTRACTION
  if (simId === 'g10-iodine-sublimation') {
    if (params.iodineMode === 'sublimation') {
      return (
        <svg viewBox="0 0 640 370" className="w-full h-full select-none">
          {/* Beaker containing solid I2 */}
          <rect x="122" y="116" width="164" height="178" rx="12" fill="#7e22ce" fillOpacity={isActive ? 0.1 + prog * 0.45 : 0.06} className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
          {/* Cold Round-Bottom Ice Flask on Top */}
          <circle cx="204" cy="96" r="56" fill="#e0f2fe" fillOpacity="0.8" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.4" />
          <text x="204" y="96" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0369a1">
            Nước đá lạnh
          </text>
          {/* Re-crystallized shiny purple I2 needles on underside of cold flask */}
          {prog > 0.25 && (
            <ellipse cx="204" cy="150" rx={34 * prog} ry={7 * prog} fill="#3b0764" />
          )}

          {/* Solid I2 crystals at bottom shrinking slightly */}
          <ellipse cx="204" cy="282" rx="44" ry="10" fill="#3b0764" />

          {/* Rising Purple I2 Vapor Clouds */}
          {isActive &&
            [0, 1, 2, 3, 4].map((i) => {
              const t = (phase * 0.65 + i * 0.2) % 1;
              return (
                <circle
                  key={i}
                  cx={162 + i * 20 + Math.sin(phase * 3 + i) * 8}
                  cy={270 - t * 116}
                  r={10 + t * 8}
                  fill="#9333ea"
                  fillOpacity={0.55 * (1 - t)}
                />
              );
            })}

          {/* Burner Flame */}
          {isActive && (
            <g transform={`translate(204, 318) scale(${0.92 + Math.sin(phase * 14) * 0.08})`}>
              <path d="M 0 -22 C 11 -8 11 6 0 11 C -11 6 -11 -8 0 -22 Z" fill="#f97316" />
              <path d="M 0 -13 C 6 -4 6 4 0 8 C -6 4 -6 -4 0 -13 Z" fill="#fef08a" />
            </g>
          )}

          {/* Right Panel */}
          <g transform="translate(332, 74)">
            <rect width="276" height="224" rx="14" className="fill-slate-50 dark:fill-slate-900 stroke-sky-200 dark:stroke-slate-700" strokeWidth="1.6" />
            <text x="138" y="32" textAnchor="middle" fontSize="12" fontWeight="800" fill="#7e22ce">
              Sự thăng hoa của Iodine (I₂)
            </text>
            <text x="138" y="74" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
              I₂(rắn, tím đen) ⇌(t°) I₂(hơi, tím đậm)
            </text>
            <text x="138" y="114" textAnchor="middle" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
              Chuyển thẳng từ Rắn → Hơi không qua thể lỏng
            </text>
            <text x="138" y="150" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369a1">
              Gặp đáy bình đá lạnh → kết tinh lại dạng kim
            </text>
            <text x="138" y="194" textAnchor="middle" fontSize="10" fontFamily="monospace" className="fill-slate-500">
              Mức thăng hoa: {Math.round(prog * 100)}%
            </text>
          </g>

          {showLabels && (
            <text x="204" y="352" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
              Đun nhẹ tinh thể I₂ → Hơi tím thăng hoa & ngưng tụ
            </text>
          )}
        </svg>
      );
    }

    const isI2 = params.iodineMode === 'extract-i2';
    const topColor = isI2 ? `rgba(192, 38, 211, ${0.2 + prog * 0.72})` : `rgba(234, 88, 12, ${0.2 + prog * 0.72})`;
    const botColor = isI2 ? `rgba(202, 138, 4, ${0.55 - prog * 0.42})` : `rgba(251, 146, 60, ${0.65 - prog * 0.5})`;

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        <rect x="148" y="72" width="108" height="236" rx="50" fill="#ffffff" fillOpacity="0.45" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        {/* Upper Hexane Layer (absorbs halogen color intensely) */}
        <rect x="151" y="142" width="102" height="66" fill={topColor} />
        {/* Lower Aqueous Layer (fades pale) */}
        <rect x="151" y="208" width="102" height="97" rx="44" fill={botColor} />

        <g transform="translate(306, 86)">
          <rect width="302" height="206" rx="14" className="fill-slate-50 dark:fill-slate-900 stroke-sky-200 dark:stroke-slate-700" strokeWidth="1.6" />
          <text x="151" y="32" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            Chiết {isI2 ? 'I₂' : 'Br₂'} vào dung môi Hexane
          </text>
          <text x="151" y="74" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={isI2 ? '#a21caf' : '#ea580c'}>
            Lớp trên (Hexane): {isI2 ? 'Chuyển màu TÍM HỒNG rực rỡ!' : 'Chuyển màu CAM ĐẬM!'}
          </text>
          <text x="151" y="114" textAnchor="middle" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
            Lớp dưới (Nước): Nhạt màu rõ rệt
          </text>
          <text x="151" y="156" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369a1">
            Halogen không phân cực tan tốt hơn trong dung môi hữu cơ
          </text>
        </g>

        {showLabels && (
          <text x="202" y="344" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            Tách hai lớp: Hexane (nhẹ, trên) · Nước (nặng, dưới)
          </text>
        )}
      </svg>
    );
  }

  // 14 (G11): Cu + HNO3 CONC vs DILUTE
  if (simId === 'g11-hno3-copper') {
    const conc = params.hno3Conc === 'conc';
    const solColor = `rgba(2, 132, 199, ${0.12 + prog * 0.65})`;

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Test Tube */}
        <rect x="148" y="84" width="108" height="226" rx="50" fill="#ffffff" fillOpacity="0.45" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        {/* Blue Cu(NO3)2 Solution */}
        <rect x="151" y="196" width="102" height="111" rx="46" fill={solColor} />
        {/* Copper Foil at Bottom */}
        <rect x="184" y="280" width="36" height="14" rx="4" fill="#b45309" stroke="#78350f" strokeWidth="1.4" />

        {/* Gas Plume: Brown NO2 throughout for conc; colorless NO inside -> brown NO2 at mouth for dilute */}
        {isActive && (
          <>
            <rect
              x="152"
              y="88"
              width="100"
              height="108"
              fill={conc ? `rgba(154, 52, 18, ${0.15 + prog * 0.62})` : 'rgba(226, 232, 240, 0.25)'}
            />
            {/* Brown NO2 cloud at mouth of tube (always present for conc, forms in air for dilute!) */}
            <ellipse
              cx="202"
              cy="66"
              rx={conc ? 48 : 42}
              ry={conc ? 28 : 22}
              fill="#9a3412"
              fillOpacity={0.22 + prog * 0.52}
            />
            {[0, 1, 2, 3, 4].map((i) => {
              const t = (phase * (conc ? 1.4 : 0.85) + i * 0.2) % 1;
              return (
                <circle
                  key={i}
                  cx={176 + i * 13}
                  cy={278 - t * 118}
                  r="3.8"
                  fill={conc ? '#fed7aa' : '#ffffff'}
                  stroke={conc ? '#9a3412' : '#0284c7'}
                  strokeWidth="1.2"
                />
              );
            })}
          </>
        )}

        {/* Right Info Box */}
        <g transform="translate(300, 74)">
          <rect width="310" height="232" rx="14" className="fill-slate-50 dark:fill-slate-900 stroke-sky-200 dark:stroke-slate-700" strokeWidth="1.6" />
          <text x="155" y="30" textAnchor="middle" fontSize="12" fontWeight="800" fill={conc ? '#9a3412' : '#0369a1'}>
            {conc ? 'Cu + HNO₃ ĐẶC (Phản ứng mạnh)' : 'Cu + HNO₃ LOÃNG (Sinh khí NO)'}
          </text>
          <text x="155" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            {conc ? 'Cu + 4HNO₃(đặc) → Cu(NO₃)₂ + 2NO₂↑ + 2H₂O' : '3Cu + 8HNO₃(loãng) → 3Cu(NO₃)₂ + 2NO↑ + 4H₂O'}
          </text>
          <text x="155" y="108" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0284c7">
            • Dung dịch chuyển XANH LAM (Cu²⁺)
          </text>
          <text x="155" y="138" textAnchor="middle" fontSize="11" fontWeight="800" fill="#9a3412">
            {conc ? '• Khí NO₂ màu NÂU ĐỎ đặc trưng trong ống' : '• Khí NO không màu → gặp O₂ ở miệng hóa NÂU ĐỎ'}
          </text>
          <text x="155" y="176" textAnchor="middle" fontSize="10" fontFamily="monospace" className="fill-slate-500">
            {conc ? 'N⁺⁵ + 1e → N⁺⁴ (NO₂)' : '2NO + O₂ → 2NO₂ (nâu đỏ)'}
          </text>
        </g>

        {showLabels && (
          <text x="202" y="346" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            Đồng (Cu) tan trong dung dịch {conc ? 'HNO₃ đặc' : 'HNO₃ loãng'}
          </text>
        )}
      </svg>
    );
  }

  // 15 (G11): SEPARATION — EXTRACTION FUNNEL & DISTILLATION
  if (simId === 'g11-ester-extraction') {
    if (params.sepMode === 'extraction') {
      const drained = prog * 48;
      return (
        <svg viewBox="0 0 640 370" className="w-full h-full select-none">
          {/* Separatory Funnel */}
          <polygon points="134,54 270,54 214,202 190,202" fill="#ffffff" fillOpacity="0.45" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
          {/* Top Oil/Ester Layer */}
          <polygon points={`${146 + drained * 0.25},${84 + drained * 0.65} ${258 - drained * 0.25},${84 + drained * 0.65} ${240 - drained * 0.15},${136 + drained * 0.5} ${164 + drained * 0.15},${136 + drained * 0.5}`} fill="#fde047" fillOpacity="0.82" />
          {/* Bottom Aqueous Layer draining out */}
          <polygon points={`${164 + drained * 0.15},${136 + drained * 0.5} ${240 - drained * 0.15},${136 + drained * 0.5} 214,202 190,202`} fill="#38bdf8" fillOpacity="0.65" />

          {/* Stopcock & Stem */}
          <line x1="202" y1="202" x2="202" y2="254" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="5" />
          <rect x="184" y="216" width="36" height="10" rx="4" fill={isActive ? '#059669' : '#dc2626'} />

          {/* Dripping Aqueous Stream */}
          {isActive && prog < 0.96 && (
            <line x1="202" y1="254" x2="202" y2="314" stroke="#0284c7" strokeWidth="4" strokeDasharray="7 7" strokeDashoffset={-phase * 48} />
          )}

          {/* Receiving Beaker */}
          <rect x="150" y="256" width="104" height="72" rx="8" fill="#ffffff" fillOpacity="0.4" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.5" />
          <rect x="153" y={325 - prog * 44} width="98" height={prog * 44} rx="5" fill="#38bdf8" fillOpacity="0.65" />

          <g transform="translate(316, 76)">
            <rect width="292" height="224" rx="14" className="fill-slate-50 dark:fill-slate-900 stroke-sky-200 dark:stroke-slate-700" strokeWidth="1.6" />
            <text x="146" y="32" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
              Chiết lỏng – lỏng bằng Phễu chiết
            </text>
            <text x="146" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ca8a04">
              Lớp trên: Dầu ăn / Ethyl acetate (nhẹ hơn)
            </text>
            <text x="146" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0284c7">
              Lớp dưới: Nước (nặng hơn, xả xuống trước)
            </text>
            <text x="146" y="146" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#059669">
              {prog > 0.9 ? 'Đã tách xong lớp nước → Khóa van giữ lớp dầu!' : 'Đang xả lớp nước vào cốc hứng...'}
            </text>
          </g>

          {showLabels && (
            <text x="202" y="352" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
              Phễu chiết tách hỗn hợp hai chất lỏng không tan
            </text>
          )}
        </svg>
      );
    }

    // DISTILLATION OF ETHANOL & WATER
    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Distillation Round-Bottom Flask */}
        <circle cx="132" cy="222" r="56" fill="#bae6fd" fillOpacity="0.6" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        <rect x="116" y="102" width="32" height="68" fill="#ffffff" fillOpacity="0.45" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.6" />
        {/* Thermometer Reading 78.3°C */}
        <line x1="132" y1="48" x2="132" y2="146" stroke="#dc2626" strokeWidth="3.5" />
        <rect x="74" y="34" width="116" height="24" rx="6" fill="#0f172a" />
        <text x="132" y="50" textAnchor="middle" fontSize="11" fontWeight="800" fontFamily="monospace" fill="#fde047">
          {isActive ? '78,3 °C' : '25,0 °C'}
        </text>

        {/* Liebig Condenser Tube */}
        <line x1="148" y1="126" x2="438" y2="214" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="7" />
        <rect x="206" y="138" width="180" height="28" rx="10" transform="rotate(17 206 138)" fill="#38bdf8" fillOpacity="0.32" stroke="#0284c7" strokeWidth="2" />
        {isActive && (
          <line x1="148" y1="126" x2="438" y2="214" stroke="#f59e0b" strokeWidth="3" strokeDasharray="8 10" strokeDashoffset={-phase * 48} />
        )}

        {/* Receiving Erlenmeyer Flask */}
        <path d="M 456 210 L 456 244 L 418 312 Q 414 326 432 326 L 502 326 Q 520 326 516 312 L 478 244 L 478 210 Z" fill="#fef3c7" fillOpacity={0.25 + prog * 0.6} className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.6" />
        {isActive && <circle cx="467" cy={222 + ((phase * 95) % 86)} r="4" fill="#0284c7" />}

        {/* Burner Flame */}
        {isActive && (
          <g transform={`translate(132, 304) scale(${0.92 + Math.sin(phase * 14) * 0.08})`}>
            <path d="M 0 -22 C 11 -8 11 6 0 11 C -11 6 -11 -8 0 -22 Z" fill="#f97316" />
            <path d="M 0 -13 C 6 -4 6 4 0 8 C -6 4 -6 -4 0 -13 Z" fill="#fef08a" />
          </g>
        )}

        {showLabels && (
          <>
            <text x="132" y="346" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
              Hỗn hợp Ethanol + Nước
            </text>
            <text x="296" y="136" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0369a1">
              Ống sinh hàn Liebig (làm lạnh)
            </text>
            <text x="467" y="346" textAnchor="middle" fontSize="11" fontWeight="800" fill="#059669">
              Ethanol tinh khiết (t°sôi 78,3 °C)
            </text>
          </>
        )}
      </svg>
    );
  }

  // 16 (G11): ALKANE COMBUSTION (CuSO4 anhydrous + Ca(OH)2)
  if (simId === 'g11-alkane-combustion') {
    const cuso4Blue = `rgb(${Math.round(248 - prog * 220)}, ${Math.round(250 - prog * 110)}, ${Math.round(252 - prog * 10)})`;
    const limeOpacity = 0.22 + prog * 0.7;

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Burner burning CH4 under Funnel */}
        <rect x="64" y="254" width="52" height="54" rx="8" fill="#475569" />
        {isActive && (
          <g transform={`translate(90, 250) scale(${0.92 + Math.sin(phase * 15) * 0.08})`}>
            <path d="M 0 -38 C 16 -14 16 6 0 12 C -16 6 -16 -14 0 -38 Z" fill="#38bdf8" />
            <path d="M 0 -22 C 8 -8 8 4 0 8 C -8 4 -8 -8 0 -22 Z" fill="#fef08a" />
          </g>
        )}
        {/* Glass Funnel collecting combustion gas */}
        <polygon points="52,188 128,188 98,136 82,136" fill="#ffffff" fillOpacity="0.4" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.4" />

        {/* Gas tube -> U-tube with CuSO4 -> Beaker with Ca(OH)2 */}
        <path d="M 90 136 L 90 88 L 246 88 L 246 146 M 332 146 L 332 88 L 494 88 L 494 252" fill="none" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="4.5" />
        {isActive && (
          <path d="M 90 136 L 90 88 L 246 88 L 246 146 M 332 146 L 332 88 L 494 88 L 494 252" fill="none" stroke="#f59e0b" strokeWidth="2.6" strokeDasharray="7 9" strokeDashoffset={-phase * 42} />
        )}

        {/* U-Tube with CuSO4 anhydrous turning blue */}
        <path d="M 246 146 L 246 254 A 43 43 0 0 0 332 254 L 332 146" fill="none" stroke={cuso4Blue} strokeWidth="24" strokeLinecap="round" />
        <path d="M 246 146 L 246 254 A 43 43 0 0 0 332 254 L 332 146" fill="none" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.4" />

        {/* Limewater Beaker Ca(OH)2 turning milky white */}
        <rect x="434" y="148" width="124" height="148" rx="12" fill="#ffffff" fillOpacity="0.45" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        <rect x="437" y="196" width="118" height="97" rx="8" fill={`rgba(241, 245, 249, ${limeOpacity})`} />
        {prog > 0.2 && <ellipse cx="496" cy="282" rx={42 * prog} ry={10 * prog} fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />}

        {showLabels && (
          <>
            <text x="90" y="336" textAnchor="middle" fontSize="11" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
              Đốt CH₄ + 2O₂
            </text>
            <text x="289" y="336" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0284c7">
              CuSO₄ khan → Xanh lam (có H₂O)
            </text>
            <text x="496" y="336" textAnchor="middle" fontSize="11" fontWeight="800" fill="#059669">
              Ca(OH)₂ → Đục trắng (có CO₂)
            </text>
          </>
        )}
      </svg>
    );
  }

  // 15 (G12): AMINO ACID LITMUS TEST (Gly, Lys, Glu)
  if (simId === 'g12-aminoacid-amphoteric') {
    const dipY = isActive ? 176 : 92;
    const tubes = [
      { x: 112, name: 'Glycine', formula: 'H₂N–CH₂–COOH', result: 'Không đổi màu (pH ≈ 6)', color: '#a855f7', badge: '1 NH₂ · 1 COOH' },
      { x: 312, name: 'Lysine', formula: '2 nhóm –NH₂', result: 'Hóa XANH (Base)', color: '#2563eb', badge: '2 NH₂ · 1 COOH' },
      { x: 512, name: 'Glutamic acid', formula: '2 nhóm –COOH', result: 'Hóa ĐỎ (Acid)', color: '#dc2626', badge: '1 NH₂ · 2 COOH' },
    ];

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {tubes.map((tb) => (
          <g key={tb.name}>
            <rect x={tb.x - 46} y="106" width="92" height="196" rx="42" fill="#ffffff" fillOpacity="0.45" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.6" />
            <rect x={tb.x - 43} y="196" width="86" height="103" rx="38" fill="#e0f2fe" fillOpacity="0.55" />

            {/* Litmus Strip */}
            <rect x={tb.x - 11} y={dipY - 46} width="22" height="118" rx="4" fill="#a855f7" stroke="#7e22ce" strokeWidth="1" />
            {isActive && <rect x={tb.x - 11} y="196" width="22" height="52" rx="3" fill={tb.color} />}

            {showLabels && (
              <>
                <text x={tb.x} y="42" textAnchor="middle" fontSize="13" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
                  {tb.name}
                </text>
                <text x={tb.x} y="60" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-slate-500">
                  {tb.badge}
                </text>
                <text x={tb.x} y="330" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={tb.color}>
                  {isActive ? tb.result : 'Chưa nhúng quỳ'}
                </text>
              </>
            )}
          </g>
        ))}
      </svg>
    );
  }

  // 16 (G12): GALVANI PAIR COMPARISON (Mg-Cu, Zn-Cu, Fe-Cu, Cu-Ag)
  if (simId === 'g12-cell-battery-compare') {
    const pair = GALVANI_PAIRS[params.galvaniPair];
    const ledGlow = isActive ? Math.min(1, pair.emf / 2.7) : 0;

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Wires + LED + Voltmeter */}
        <path d="M 136 168 L 136 58 L 246 58" fill="none" stroke="#1e293b" strokeWidth="4" />
        <path d="M 394 58 L 504 58 L 504 168" fill="none" stroke="#dc2626" strokeWidth="4" />
        {isActive && (
          <>
            <path d="M 136 168 L 136 58 L 246 58" fill="none" stroke="#facc15" strokeWidth="3" strokeDasharray="8 12" strokeDashoffset={-phase * 48 * (0.5 + ledGlow)} />
            <path d="M 394 58 L 504 58 L 504 168" fill="none" stroke="#facc15" strokeWidth="3" strokeDasharray="8 12" strokeDashoffset={-phase * 48 * (0.5 + ledGlow)} />
          </>
        )}

        {/* Digital Voltmeter */}
        <g transform="translate(246, 20)">
          <rect width="148" height="76" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="2" />
          <rect x="14" y="10" width="120" height="36" rx="6" fill={isActive ? '#d9f99d' : '#cbd5e1'} />
          <text x="74" y="35" textAnchor="middle" fontSize="20" fontWeight="800" fontFamily="monospace" fill="#0f172a">
            {isActive ? `${pair.emf.toFixed(3)} V` : '0.000 V'}
          </text>
          <text x="74" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="#cbd5e1">
            PIN {params.galvaniPair}
          </text>
        </g>

        {/* Brightness LED Indicator */}
        <g transform="translate(320, 128)">
          {isActive && <circle r={18 + ledGlow * 26} fill="#fde047" fillOpacity={0.25 + ledGlow * 0.5} />}
          <circle r="13" fill={isActive ? '#facc15' : '#94a3b8'} stroke="#ca8a04" strokeWidth="2" />
          <text y="32" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-slate-600 dark:fill-slate-300">
            Độ sáng LED: {isActive ? `${Math.round(ledGlow * 100)}%` : 'Tắt'}
          </text>
        </g>

        {/* Salt Bridge */}
        <path d="M 190 236 L 190 176 Q 190 164 202 164 L 438 164 Q 450 164 450 176 L 450 236" fill="none" stroke="#fef08a" strokeWidth="18" strokeLinecap="round" />
        <path d="M 190 236 L 190 176 Q 190 164 202 164 L 438 164 Q 450 164 450 176 L 450 236" fill="none" stroke="#a16207" strokeWidth="1.6" />

        {/* Left Beaker (Anode) */}
        <rect x="66" y="188" width="160" height="136" rx="12" fill="#e0f2fe" fillOpacity="0.45" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.6" />
        <rect x="122" y="156" width="28" height="142" rx="4" fill={pair.anodeColor} stroke="#334155" strokeWidth="1.8" />

        {/* Right Beaker (Cathode) */}
        <rect x="414" y="188" width="160" height="136" rx="12" fill="#bae6fd" fillOpacity="0.6" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.6" />
        <rect x="490" y="156" width="28" height="142" rx="4" fill={pair.cathodeColor} stroke="#334155" strokeWidth="1.8" />

        {showLabels && (
          <>
            <text x="146" y="346" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#dc2626">
              Anode (−): {pair.anode} ({pair.eAnode})
            </text>
            <text x="494" y="346" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0369a1">
              Cathode (+): {pair.cathode} ({pair.eCathode})
            </text>
          </>
        )}
      </svg>
    );
  }

  // 17 (G12): THERMAL DECOMPOSITION NaHCO3 vs Na2CO3
  const decomposes = params.thermalSalt === 'NaHCO3';
  const effProg = decomposes ? prog : 0;

  return (
    <svg viewBox="0 0 640 370" className="w-full h-full select-none">
      {/* Tilted Heating Test Tube */}
      <g transform="translate(150, 152) rotate(12)">
        <rect x="-86" y="-26" width="176" height="52" rx="24" fill="#ffffff" fillOpacity="0.5" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
        {/* White Salt Powder at Bottom End */}
        <ellipse cx="-52" cy="8" rx="28" ry="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        {/* Condensed H2O Droplets Near Mouth for NaHCO3 */}
        {decomposes && effProg > 0.2 && (
          <>
            <circle cx="38" cy="-14" r="3.5" fill="#38bdf8" />
            <circle cx="52" cy="-12" r="4" fill="#38bdf8" />
            <circle cx="46" cy="14" r="3.2" fill="#38bdf8" />
          </>
        )}
        {/* Stopper */}
        <rect x="82" y="-20" width="18" height="40" rx="4" fill="#475569" />
      </g>

      {/* Spirit Lamp Flame */}
      {isActive && (
        <g transform={`translate(106, 224) scale(${0.92 + Math.sin(phase * 14) * 0.08})`}>
          <path d="M 0 -24 C 12 -8 12 8 0 12 C -12 8 -12 -8 0 -24 Z" fill="#f97316" />
          <path d="M 0 -14 C 6 -4 6 4 0 8 C -6 4 -6 -4 0 -14 Z" fill="#fef08a" />
        </g>
      )}

      {/* Delivery Tube into Limewater */}
      <path d="M 244 170 L 424 170 L 424 278" fill="none" className="stroke-slate-600 dark:stroke-slate-300" strokeWidth="4.8" strokeLinejoin="round" />
      {isActive && decomposes && (
        <path d="M 244 170 L 424 170 L 424 278" fill="none" stroke="#38bdf8" strokeWidth="2.8" strokeDasharray="7 9" strokeDashoffset={-phase * 44} />
      )}

      {/* Limewater Beaker */}
      <rect x="366" y="182" width="128" height="128" rx="12" fill="#ffffff" fillOpacity="0.45" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2.8" />
      <rect x="369" y="218" width="122" height="89" rx="8" fill={`rgba(241, 245, 249, ${0.32 + effProg * 0.65})`} />
      {decomposes && effProg > 0.2 && (
        <ellipse cx="430" cy="296" rx={42 * effProg} ry={10 * effProg} fill="#ffffff" stroke="#94a3b8" strokeWidth="1.4" />
      )}
      {isActive &&
        decomposes &&
        [0, 1, 2, 3].map((i) => {
          const t = (phase * 1.1 + i * 0.25) % 1;
          return <circle key={i} cx={424 + Math.sin(phase * 6 + i) * 10} cy={276 - t * 62} r="3.6" fill="#ffffff" stroke="#0284c7" strokeWidth="1.2" />;
        })}

      {showLabels && (
        <>
          <text x="150" y="96" textAnchor="middle" fontSize="12" fontWeight="800" fill={decomposes ? '#dc2626' : '#0369a1'}>
            Ống nung muối {params.thermalSalt} rắn
          </text>
          <text x="430" y="336" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={decomposes ? '#059669' : '#64748b'}>
            {decomposes
              ? 'Nước vôi trong hóa ĐỤC TRẮNG (CaCO₃↓) do có CO₂↑!'
              : 'Na₂CO₃ bền nhiệt → Không có khí thoát ra!'}
          </text>
        </>
      )}
    </svg>
  );
}
