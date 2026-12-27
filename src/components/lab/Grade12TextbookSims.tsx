import React from 'react';

export interface Grade12TextbookParams {
  hydrolysisSubstrate: 'starch' | 'saccharose';
  proteinAgent: 'heat' | 'ethanol' | 'hno3';
  metalMode: 'fe-cuso4' | 'thermite';
  iaIiaMode: 'flame' | 'hardwater';
  flameMetal: 'Li' | 'Na' | 'K' | 'Ca' | 'Ba';
  hardWaterMethod: 'boil' | 'soda';
}

interface Props {
  simId: string;
  phase: number;
  progress: number;
  isActive: boolean;
  showLabels: boolean;
  params: Grade12TextbookParams;
}

const FLAME_SPECS: Record<
  Grade12TextbookParams['flameMetal'],
  { name: string; colorHex: string; outerHex: string; colorLabel: string; wavelength: string }
> = {
  Li: { name: 'Lithium (Li⁺)', colorHex: '#e11d48', outerHex: '#fb7185', colorLabel: 'Đỏ tía (Crimson)', wavelength: '671 nm' },
  Na: { name: 'Sodium (Na⁺)', colorHex: '#eab308', outerHex: '#fef08a', colorLabel: 'Vàng tươi rực rỡ', wavelength: '589 nm' },
  K: { name: 'Potassium (K⁺)', colorHex: '#9333ea', outerHex: '#d8b4fe', colorLabel: 'Tím hoa cà (nhạt)', wavelength: '766 / 404 nm' },
  Ca: { name: 'Calcium (Ca²⁺)', colorHex: '#ea580c', outerHex: '#fdba74', colorLabel: 'Đỏ cam gạch', wavelength: '622 nm' },
  Ba: { name: 'Barium (Ba²⁺)', colorHex: '#65a30d', outerHex: '#bef264', colorLabel: 'Xanh lục vàng', wavelength: '524 nm' },
};

export function Grade12TextbookSimStage({
  simId,
  phase,
  progress,
  isActive,
  showLabels,
  params,
}: Props) {
  // 10. STARCH / SACCHAROSE HYDROLYSIS + Cu(OH)2 TEST
  if (simId === 'g12-starch-cellulose-hydrolysis') {
    const sub = params.hydrolysisSubstrate === 'starch' ? 'Hồ tinh bột' : 'Saccharose';
    const prog = isActive ? Math.min(1, progress * 1.15) : 0;
    const step = prog < 0.34 ? 1 : prog < 0.68 ? 2 : 3;

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Control Tube (Unhydrolyzed) */}
        <g>
          <rect
            x="64"
            y="84"
            width="84"
            height="214"
            rx="40"
            fill="#ffffff"
            fillOpacity="0.45"
            className="stroke-slate-600 dark:stroke-slate-400"
            strokeWidth="2.6"
          />
          <rect
            x="67"
            y="186"
            width="78"
            height="109"
            rx="36"
            fill={params.hydrolysisSubstrate === 'saccharose' ? '#1d4ed8' : '#38bdf8'}
            fillOpacity={params.hydrolysisSubstrate === 'saccharose' ? 0.65 : 0.45}
          />
          {showLabels && (
            <>
              <text x="106" y="68" textAnchor="middle" fontSize="11" fontWeight="800" className="fill-slate-700 dark:fill-slate-200">
                Ống đối chứng
              </text>
              <text x="106" y="324" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-slate-500">
                Chưa thủy phân (Không tạo Cu₂O)
              </text>
            </>
          )}
        </g>

        {/* Hydrolyzed Test Tube */}
        <g>
          <rect
            x="212"
            y="84"
            width="92"
            height="214"
            rx="44"
            fill="#ffffff"
            fillOpacity="0.45"
            className="stroke-slate-600 dark:stroke-slate-400"
            strokeWidth="2.8"
          />
          <rect
            x="215"
            y="184"
            width="86"
            height="111"
            rx="40"
            fill={
              step === 1
                ? '#e0f2fe'
                : step === 2
                ? '#bae6fd'
                : '#fed7aa'
            }
            fillOpacity="0.72"
          />

          {/* Step 2: CO2 bubbles neutralizing H2SO4 with NaHCO3 */}
          {isActive &&
            step === 2 &&
            [0, 1, 2, 3, 4].map((i) => {
              const t = (phase * 1.4 + i * 0.2) % 1;
              return (
                <circle
                  key={i}
                  cx={236 + i * 11}
                  cy={278 - t * 92}
                  r="3.8"
                  fill="#ffffff"
                  stroke="#0284c7"
                  strokeWidth="1.2"
                />
              );
            })}

          {/* Step 3: Brick-red Cu2O precipitate */}
          {step === 3 && (
            <ellipse
              cx="258"
              cy="284"
              rx={32 * Math.min(1, (prog - 0.65) * 3)}
              ry={14 * Math.min(1, (prog - 0.65) * 3)}
              fill="#b91c1c"
              stroke="#7f1d1d"
              strokeWidth="1.5"
            />
          )}

          {/* Heating Flame for Step 1 & Step 3 */}
          {isActive && (step === 1 || step === 3) && (
            <g transform={`translate(258, 320) scale(${0.92 + Math.sin(phase * 14) * 0.08})`}>
              <path d="M 0 -22 C 11 -8 11 6 0 11 C -11 6 -11 -8 0 -22 Z" fill="#f97316" />
              <path d="M 0 -13 C 6 -4 6 4 0 8 C -6 4 -6 -4 0 -13 Z" fill="#fef08a" />
            </g>
          )}

          {showLabels && (
            <text x="258" y="68" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#b91c1c">
              Ống thủy phân {sub}
            </text>
          )}
        </g>

        {/* Right 3-Step Pipeline Tracker */}
        <g transform="translate(340, 62)">
          <rect
            width="274"
            height="252"
            rx="14"
            className="fill-slate-50 dark:fill-slate-900 stroke-sky-200 dark:stroke-slate-700"
            strokeWidth="1.6"
          />
          <text x="137" y="28" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            Quy trình 3 bước thí nghiệm SGK
          </text>

          {[
            {
              n: 1,
              title: 'Bước 1: Đun với H₂SO₄ loãng',
              desc:
                params.hydrolysisSubstrate === 'starch'
                  ? 'Thủy phân tinh bột → Glucose'
                  : 'Thủy phân saccharose → Glu + Fru',
            },
            {
              n: 2,
              title: 'Bước 2: Trung hòa bằng NaHCO₃',
              desc: 'Sủi bọt CO₂ đến hết H₂SO₄ dư',
            },
            {
              n: 3,
              title: 'Bước 3: Đun với Cu(OH)₂ / OH⁻',
              desc: 'Xuất hiện kết tủa ĐỎ GẠCH Cu₂O↓!',
            },
          ].map((s, idx) => {
            const active = step === s.n;
            const done = step > s.n;
            return (
              <g key={s.n} transform={`translate(16, ${48 + idx * 62})`}>
                <rect
                  width="242"
                  height="52"
                  rx="10"
                  fill={active ? '#e0f2fe' : done ? '#dcfce7' : '#f1f5f9'}
                  stroke={active ? '#0284c7' : done ? '#16a34a' : '#cbd5e1'}
                  strokeWidth={active ? 2 : 1.2}
                />
                <text x="12" y="21" fontSize="11" fontWeight="800" fill={active ? '#0369a1' : done ? '#15803d' : '#475569'}>
                  {s.title}
                </text>
                <text x="12" y="39" fontSize="10" fill="#334155">
                  {s.desc}
                </text>
              </g>
            );
          })}
        </g>

        {showLabels && (
          <text x="258" y="354" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={step === 3 ? '#b91c1c' : '#0369a1'}>
            {step === 1
              ? 'Đang thủy phân trong môi trường H₂SO₄ loãng (t°)...'
              : step === 2
              ? 'Đang trung hòa acid dư bằng NaHCO₃ (thoát khí CO₂↑)...'
              : 'Kết tủa đỏ gạch Cu₂O↓ chứng minh có Glucose sau thủy phân!'}
          </text>
        )}
      </svg>
    );
  }

  // 11. PROTEIN COAGULATION & XANTHOPROTEIC HNO3 REACTION
  if (simId === 'g12-protein-coagulation') {
    const agent = params.proteinAgent;
    const prog = isActive ? Math.min(1, progress * 1.25) : 0;
    const isYellow = agent === 'hno3';

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Dropper for Ethanol or HNO3 */}
        {agent !== 'heat' && (
          <>
            <g transform="translate(178, 18)">
              <rect x="8" y="0" width="16" height="28" rx="8" fill={isYellow ? '#ca8a04' : '#0284c7'} />
              <polygon points="10,28 22,28 18,74 14,74" fill="#f8fafc" stroke="#475569" strokeWidth="1.5" />
            </g>
            {isActive && (
              <circle
                cx="194"
                cy={102 + ((phase * 110) % 92)}
                r="4.5"
                fill={isYellow ? '#eab308' : '#38bdf8'}
              />
            )}
          </>
        )}

        {/* Test Tube containing Egg-white Albumin */}
        <rect
          x="138"
          y="96"
          width="112"
          height="208"
          rx="52"
          fill="#ffffff"
          fillOpacity="0.45"
          className="stroke-slate-600 dark:stroke-slate-400"
          strokeWidth="2.8"
        />
        <rect x="141" y="182" width="106" height="119" rx="46" fill="#fef9c3" fillOpacity="0.45" />

        {/* Coagulated Protein Curds (White for heat/ethanol, Yellow for conc HNO3) */}
        {prog > 0.12 && (
          <g opacity={Math.min(1, prog * 1.2)}>
            <ellipse
              cx="194"
              cy="256"
              rx={38 * prog}
              ry={34 * prog}
              fill={isYellow ? '#facc15' : '#f8fafc'}
              stroke={isYellow ? '#ca8a04' : '#cbd5e1'}
              strokeWidth="2"
            />
            <circle cx="176" cy="238" r={12 * prog} fill={isYellow ? '#fde047' : '#ffffff'} />
            <circle cx="210" cy="244" r={14 * prog} fill={isYellow ? '#eab308' : '#f1f5f9'} />
            <circle cx="194" cy="272" r={13 * prog} fill={isYellow ? '#facc15' : '#ffffff'} />
          </g>
        )}

        {/* Spirit Lamp Flame for Heat Mode */}
        {agent === 'heat' && isActive && (
          <g transform={`translate(194, 326) scale(${0.92 + Math.sin(phase * 14) * 0.08})`}>
            <path d="M 0 -24 C 13 -8 13 8 0 13 C -13 8 -13 -8 0 -24 Z" fill="#f97316" />
            <path d="M 0 -14 C 7 -4 7 4 0 8 C -7 4 -7 -4 0 -14 Z" fill="#fef08a" />
          </g>
        )}

        {/* Right Concept Explanation Box */}
        <g transform="translate(300, 74)">
          <rect
            width="308"
            height="228"
            rx="14"
            className="fill-slate-50 dark:fill-slate-900 stroke-sky-200 dark:stroke-slate-700"
            strokeWidth="1.6"
          />
          <text x="154" y="32" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            {agent === 'heat'
              ? 'Đông tụ Protein bởi Nhiệt độ (t°)'
              : agent === 'ethanol'
              ? 'Đông tụ Protein bởi Ethanol (C₂H₅OH)'
              : 'Phản ứng màu Protein + HNO₃ đặc'}
          </text>
          <text x="154" y="74" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={isYellow ? '#b45309' : '#0369a1'}>
            {prog > 0.25
              ? isYellow
                ? 'Xuất hiện kết tủa đông tụ màu VÀNG đặc trưng!'
                : 'Lòng trắng trứng đông tụ thành khối TRẮNG ĐỤC!'
              : 'Dung dịch Albumin ban đầu trong suốt'}
          </text>
          <text x="154" y="116" textAnchor="middle" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
            {isYellow
              ? 'Phản ứng nitro hóa các vòng thơm (Tyrosine, Phenylalanine)'
              : 'Cấu trúc không gian bậc cao bị phá vỡ (không thuận nghịch)'}
          </text>
          <rect x="24" y="150" width="260" height="10" rx="5" fill="#e2e8f0" />
          <rect x="24" y="150" width={260 * prog} height="10" rx="5" fill={isYellow ? '#eab308' : '#0284c7'} />
          <text x="154" y="192" textAnchor="middle" fontSize="10" fontFamily="monospace" className="fill-slate-500">
            Mức độ đông tụ: {Math.round(prog * 100)}%
          </text>
        </g>

        {showLabels && (
          <text x="194" y="354" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            Dung dịch Lòng trắng trứng (Albumin)
          </text>
        )}
      </svg>
    );
  }

  // 12. NYLON-6,6 INTERFACIAL POLYCONDENSATION
  if (simId === 'g12-polymer-nylon') {
    const spoolAngle = isActive ? phase * 110 : 0;
    const woundTurns = Math.min(8, Math.round(progress * 8));

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Rotating Glass Winding Rod Above Beaker */}
        <g transform="translate(216, 62)">
          <rect x="-82" y="-7" width="164" height="14" rx="7" fill="#cbd5e1" stroke="#475569" strokeWidth="1.8" />
          {/* Wound Nylon Fiber Coils on Rod */}
          {Array.from({ length: Math.max(2, woundTurns) }).map((_, i) => (
            <rect
              key={i}
              x={-22 + i * 6}
              y="-11"
              width="4.5"
              height="22"
              rx="2"
              fill="#f8fafc"
              stroke="#94a3b8"
              strokeWidth="0.9"
            />
          ))}
          {/* Rotation Handle Indicator */}
          <g transform={`translate(82, 0) rotate(${spoolAngle})`}>
            <circle r="11" fill="#0284c7" stroke="#0369a1" strokeWidth="1.5" />
            <line x1="-6" y1="0" x2="6" y2="0" stroke="#ffffff" strokeWidth="2.2" />
          </g>
        </g>

        {/* Continuous Drawn Nylon-6,6 Filament Rising from Interface */}
        <path
          d={`M 216 234 Q ${216 + Math.sin(phase * 4) * 5} 150 216 70`}
          fill="none"
          stroke="#f8fafc"
          strokeWidth="5.5"
        />
        <path
          d={`M 216 234 Q ${216 + Math.sin(phase * 4) * 5} 150 216 70`}
          fill="none"
          stroke="#64748b"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          strokeDashoffset={phase * 36}
        />

        {/* Glass Beaker with Two Immiscible Layers */}
        <rect
          x="108"
          y="162"
          width="216"
          height="168"
          rx="14"
          fill="#ffffff"
          fillOpacity="0.4"
          className="stroke-slate-600 dark:stroke-slate-400"
          strokeWidth="2.8"
        />
        {/* Bottom Aqueous Layer: Hexamethylenediamine */}
        <rect x="111" y="236" width="210" height="91" rx="10" fill="#bae6fd" fillOpacity="0.65" />
        {/* Top Organic Layer: Adipoyl chloride in Hexane */}
        <rect x="111" y="182" width="210" height="54" fill="#fef3c7" fillOpacity="0.65" />
        {/* Interfacial Polymer Film */}
        <path
          d="M 114 236 Q 165 230 216 226 Q 267 230 318 236"
          fill="none"
          stroke="#ffffff"
          strokeWidth="5"
        />
        <path
          d="M 114 236 Q 165 230 216 226 Q 267 230 318 236"
          fill="none"
          stroke="#94a3b8"
          strokeWidth="1.4"
        />

        {/* Right Structure & Comparison Panel */}
        <g transform="translate(352, 62)">
          <rect
            width="264"
            height="268"
            rx="14"
            className="fill-slate-50 dark:fill-slate-900 stroke-sky-200 dark:stroke-slate-700"
            strokeWidth="1.6"
          />
          <text x="132" y="30" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            Trùng ngưng mặt phân cách
          </text>
          <text x="132" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#b45309">
            Lớp trên: ClOC–[CH₂]₄–COCl / Hexane
          </text>
          <text x="132" y="92" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369a1">
            Lớp dưới: H₂N–[CH₂]₆–NH₂ / H₂O
          </text>
          <rect x="16" y="114" width="232" height="60" rx="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.2" />
          <text x="132" y="138" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0369a1">
            Mắt xích tơ Polyamide Nylon-6,6:
          </text>
          <text x="132" y="160" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#0f172a">
            –NH–[CH₂]₆–NH–CO–[CH₂]₄–CO–
          </text>
          <text x="132" y="206" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#059669">
            {isActive ? 'Đang kéo sợi tơ liên tục lên đũa thủy tinh!' : 'Đã tạm dừng quay đũa thủy tinh'}
          </text>
          <text x="132" y="240" textAnchor="middle" fontSize="9.5" className="fill-slate-500">
            Tơ bền cơ học nhưng bị thủy phân bởi acid/kiềm
          </text>
        </g>

        {showLabels && (
          <>
            <text x="216" y="213" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400e">
              Lớp hữu cơ (nhẹ hơn)
            </text>
            <text x="216" y="286" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369a1">
              Lớp nước (Hexamethylenediamine)
            </text>
            <text x="216" y="352" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
              Cốc phản ứng tổng hợp tơ Nylon-6,6
            </text>
          </>
        )}
      </svg>
    );
  }

  // 13. METAL REACTIVITY (Fe + CuSO4 & THERMITE Al + Fe2O3)
  if (simId === 'g12-metal-reactivity') {
    const prog = isActive ? Math.min(1, progress * 1.15) : 0;

    if (params.metalMode === 'fe-cuso4') {
      const r = Math.round(56 + (187 - 56) * prog);
      const g = Math.round(189 + (247 - 189) * prog);
      const b = Math.round(248 + (208 - 248) * prog);
      const solColor = `rgb(${r},${g},${b})`;
      const massGain = (prog * 0.16).toFixed(2);

      return (
        <svg viewBox="0 0 640 370" className="w-full h-full select-none">
          {/* Beaker of CuSO4 */}
          <rect
            x="104"
            y="112"
            width="206"
            height="208"
            rx="14"
            fill="#ffffff"
            fillOpacity="0.4"
            className="stroke-slate-600 dark:stroke-slate-400"
            strokeWidth="2.8"
          />
          <rect x="107" y="168" width="200" height="149" rx="10" fill={solColor} fillOpacity="0.68" />

          {/* Tilted Iron Nail submerged in CuSO4 */}
          <g transform="translate(206, 200) rotate(-18)">
            {/* Nail Head & Upper Grey Fe */}
            <rect x="-18" y="-114" width="36" height="10" rx="3" fill="#64748b" stroke="#334155" strokeWidth="1.5" />
            <rect x="-8" y="-104" width="16" height="186" rx="3" fill="#94a3b8" stroke="#334155" strokeWidth="1.5" />
            {/* Submerged Lower Portion Coated with Shiny Reddish-Brown Copper */}
            <rect
              x={-8 - prog * 2.5}
              y="-18"
              width={16 + prog * 5}
              height="100"
              rx="4"
              fill="#b45309"
              opacity={Math.min(1, prog * 1.3)}
            />
            <polygon points="-8,82 8,82 0,104" fill={prog > 0.2 ? '#b45309' : '#94a3b8'} />
          </g>

          {/* Ion Exchange Animation */}
          {isActive &&
            [0, 1, 2].map((i) => {
              const t = (phase * 0.7 + i * 0.33) % 1;
              return (
                <g key={i}>
                  <g transform={`translate(${136 + t * 54}, ${210 + i * 32})`}>
                    <circle r="10" fill="#0284c7" />
                    <text y="3" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#fff">
                      Cu²⁺
                    </text>
                  </g>
                  <g transform={`translate(${224 + t * 56}, ${222 + i * 28})`}>
                    <circle r="10" fill="#16a34a" />
                    <text y="3" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#fff">
                      Fe²⁺
                    </text>
                  </g>
                </g>
              );
            })}

          {/* Right Quantitative Panel */}
          <g transform="translate(342, 82)">
            <rect
              width="274"
              height="232"
              rx="14"
              className="fill-slate-50 dark:fill-slate-900 stroke-sky-200 dark:stroke-slate-700"
              strokeWidth="1.6"
            />
            <text x="137" y="30" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
              Đinh sắt (Fe) trong dung dịch CuSO₄
            </text>
            <text x="137" y="66" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#b45309">
              Fe + CuSO₄ → FeSO₄ + Cu↓
            </text>
            <text x="137" y="102" textAnchor="middle" fontSize="11" className="fill-slate-700 dark:fill-slate-200">
              • Lớp đồng đỏ bám dày lên phần đinh ngập
            </text>
            <text x="137" y="128" textAnchor="middle" fontSize="11" className="fill-slate-700 dark:fill-slate-200">
              • Màu xanh lam CuSO₄ nhạt dần sang lục nhạt
            </text>
            <rect x="26" y="152" width="222" height="52" rx="10" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.4" />
            <text x="137" y="174" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#047857">
              Độ tăng khối lượng đinh sắt (Δm):
            </text>
            <text x="137" y="194" textAnchor="middle" fontSize="13" fontWeight="800" fontFamily="monospace" fill="#065f46">
              +{massGain} g (64 &gt; 56 g/mol)
            </text>
          </g>

          {showLabels && (
            <text x="207" y="348" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
              Thủy luyện: Kim loại mạnh hơn (Fe) đẩy kim loại yếu hơn (Cu)
            </text>
          )}
        </svg>
      );
    }

    // THERMITE REACTION (Al + Fe2O3)
    const glowScale = isActive ? 0.9 + Math.sin(phase * 18) * 0.14 : 0;
    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        <defs>
          <radialGradient id="thermiteFlash" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="40%" stopColor="#fde047" stopOpacity="0.9" />
            <stop offset="75%" stopColor="#f97316" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sand Box Catching Molten Iron Below */}
        <rect x="92" y="274" width="234" height="54" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2.2" />
        {/* Molten White-Orange Iron Pool */}
        {prog > 0.25 && (
          <ellipse cx="209" cy="288" rx={42 * prog} ry={12 * prog} fill="#f97316" stroke="#fde047" strokeWidth="2" />
        )}

        {/* Refractory Clay Crucible */}
        <polygon points="146,118 272,118 238,224 180,224" fill="#9a3412" stroke="#431407" strokeWidth="2.5" />
        {/* Mixture of Al powder + Fe2O3 */}
        <polygon points="154,132 264,132 248,182 170,182" fill="#7c2d12" />

        {/* Dripping Molten Iron Stream */}
        {isActive && prog > 0.15 && (
          <>
            <line x1="209" y1="224" x2="209" y2="284" stroke="#f97316" strokeWidth="7" strokeLinecap="round" />
            <line
              x1="209"
              y1="224"
              x2="209"
              y2="284"
              stroke="#fef08a"
              strokeWidth="3.5"
              strokeDasharray="8 10"
              strokeDashoffset={-phase * 70}
            />
          </>
        )}

        {/* Dazzling Sparks & Flash */}
        {isActive && (
          <g transform={`translate(209, 118) scale(${glowScale})`}>
            <circle r="76" fill="url(#thermiteFlash)" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const ang = (i / 8) * Math.PI * 2 + phase * 3;
              const dist = 34 + ((phase * 65 + i * 19) % 52);
              return (
                <circle
                  key={i}
                  cx={Math.cos(ang) * dist}
                  cy={Math.sin(ang) * dist - 14}
                  r="3.2"
                  fill="#fef08a"
                />
              );
            })}
          </g>
        )}

        {/* Right Info Box */}
        <g transform="translate(348, 74)">
          <rect
            width="268"
            height="242"
            rx="14"
            className="fill-slate-50 dark:fill-slate-900 stroke-sky-200 dark:stroke-slate-700"
            strokeWidth="1.6"
          />
          <text x="134" y="30" textAnchor="middle" fontSize="12" fontWeight="800" fill="#dc2626">
            Phản ứng Nhiệt nhôm (~2200 °C)
          </text>
          <text x="134" y="68" textAnchor="middle" fontSize="11.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            2Al + Fe₂O₃ →(t°) Al₂O₃ + 2Fe
          </text>
          <text x="134" y="106" textAnchor="middle" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
            Mồi lửa bằng dải Mg cháy sáng
          </text>
          <text x="134" y="136" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ea580c">
            Tỏa nhiệt cực lớn → Fe nóng chảy
          </text>
          <text x="134" y="176" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369a1">
            Ứng dụng: Hàn đường ray xe lửa
          </text>
          <text x="134" y="214" textAnchor="middle" fontSize="10" fontFamily="monospace" className="fill-slate-500">
            Nhiệt độ lò: {isActive ? `${Math.round(800 + prog * 1400)} °C` : '25 °C'}
          </text>
        </g>

        {showLabels && (
          <text x="209" y="352" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            Bể cát thu Sắt (Fe) nóng chảy chảy xuống từ chén nung
          </text>
        )}
      </svg>
    );
  }

  // 14. FLAME TEST (IA/IIA) & WATER SOFTENING
  if (params.iaIiaMode === 'flame') {
    const spec = FLAME_SPECS[params.flameMetal];
    const flicker = isActive ? 0.94 + Math.sin(phase * 16) * 0.08 : 0;

    return (
      <svg viewBox="0 0 640 370" className="w-full h-full select-none">
        {/* Dark Optical Chamber for Crisp Flame Visibility */}
        <rect x="52" y="34" width="276" height="296" rx="16" fill="#0f172a" stroke="#334155" strokeWidth="2.2" />

        {/* Bunsen Burner Base & Barrel */}
        <rect x="148" y="302" width="84" height="16" rx="4" fill="#64748b" />
        <rect x="178" y="232" width="24" height="72" rx="3" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />

        {/* Colored Flame */}
        {isActive && (
          <g transform={`translate(190, 232) scale(${flicker})`}>
            {/* Colored Outer Flame Mantle */}
            <path
              d="M 0 -158 C 44 -96 42 -26 0 0 C -42 -26 -44 -96 0 -158 Z"
              fill={spec.outerHex}
              fillOpacity="0.55"
            />
            <path
              d="M 0 -132 C 28 -78 28 -22 0 0 C -28 -22 -28 -78 0 -132 Z"
              fill={spec.colorHex}
            />
            {/* Hot Blue Inner Core */}
            <path d="M 0 -58 C 12 -32 12 -10 0 0 C -12 -10 -12 -32 0 -58 Z" fill="#38bdf8" />
          </g>
        )}

        {/* Platinum Wire Holding Salt Sample */}
        <line x1="84" y1="154" x2="188" y2="178" stroke="#cbd5e1" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="190" cy="179" r="5" fill="#ffffff" stroke={spec.colorHex} strokeWidth="2" />

        {/* Right Flame Spectrum Card */}
        <g transform="translate(352, 46)">
          <rect
            width="260"
            height="274"
            rx="14"
            className="fill-slate-50 dark:fill-slate-900 stroke-sky-200 dark:stroke-slate-700"
            strokeWidth="1.6"
          />
          <text x="130" y="32" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
            Thử màu ngọn lửa (Nhóm IA / IIA)
          </text>
          <rect x="24" y="50" width="212" height="58" rx="10" fill={spec.colorHex} />
          <text x="130" y="75" textAnchor="middle" fontSize="14" fontWeight="800" fill="#ffffff">
            {spec.name}
          </text>
          <text x="130" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="#f8fafc">
            Màu ngọn lửa: {spec.colorLabel}
          </text>
          <text x="130" y="140" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
            Bước sóng phát xạ chính: {spec.wavelength}
          </text>
          <text x="130" y="176" textAnchor="middle" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
            Electron bị kích thích lên mức năng lượng cao
          </text>
          <text x="130" y="198" textAnchor="middle" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
            → khi trở về giải phóng photon ánh sáng đặc trưng
          </text>
          <text x="130" y="242" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369a1">
            Chọn Li / Na / K / Ca / Ba bên bảng điều khiển
          </text>
        </g>

        {showLabels && (
          <text x="190" y="352" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
            Đèn Bunsen đốt muối {params.flameMetal}Cl / {params.flameMetal}Cl₂ trên dây Pt
          </text>
        )}
      </svg>
    );
  }

  // HARD WATER SOFTENING (BOIL vs Na2CO3)
  const isBoil = params.hardWaterMethod === 'boil';
  const prog = isActive ? Math.min(1, progress * 1.2) : 0;

  return (
    <svg viewBox="0 0 640 370" className="w-full h-full select-none">
      {/* Beaker of Hard Water */}
      <rect
        x="94"
        y="108"
        width="224"
        height="196"
        rx="14"
        fill="#ffffff"
        fillOpacity="0.45"
        className="stroke-slate-600 dark:stroke-slate-400"
        strokeWidth="2.8"
      />
      <rect
        x="97"
        y="162"
        width="218"
        height="139"
        rx="10"
        fill="#bae6fd"
        fillOpacity={0.62 - prog * 0.2}
      />

      {/* Settling White Scale / Precipitate CaCO3 & MgCO3 */}
      {prog > 0.14 && (
        <ellipse
          cx="206"
          cy="288"
          rx={72 * prog}
          ry={15 * prog}
          fill="#ffffff"
          stroke="#94a3b8"
          strokeWidth="1.6"
        />
      )}

      {/* Boiling Flame & CO2 Bubbles OR Dropper of Na2CO3 */}
      {isBoil ? (
        <>
          {isActive && (
            <g transform={`translate(206, 326) scale(${0.92 + Math.sin(phase * 14) * 0.08})`}>
              <path d="M 0 -22 C 12 -8 12 8 0 12 C -12 8 -12 -8 0 -22 Z" fill="#f97316" />
              <path d="M 0 -12 C 6 -4 6 4 0 8 C -6 4 -6 -4 0 -12 Z" fill="#fef08a" />
            </g>
          )}
          {isActive &&
            [0, 1, 2, 3].map((i) => {
              const t = (phase * 1.1 + i * 0.25) % 1;
              return (
                <circle
                  key={i}
                  cx={152 + i * 34}
                  cy={278 - t * 116}
                  r="4"
                  fill="#ffffff"
                  stroke="#0284c7"
                  strokeWidth="1.2"
                />
              );
            })}
        </>
      ) : (
        <>
          <g transform="translate(190, 22)">
            <rect x="8" y="0" width="16" height="28" rx="8" fill="#0284c7" />
            <polygon points="10,28 22,28 18,72 14,72" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.5" />
          </g>
          {isActive && (
            <circle cx="206" cy={100 + ((phase * 105) % 86)} r="4.5" fill="#0284c7" />
          )}
        </>
      )}

      {/* Remaining vs Removed Hardness Ions */}
      {prog < 0.7 &&
        [0, 1, 2].map((i) => (
          <g
            key={i}
            transform={`translate(${144 + i * 62}, ${212 + prog * 66})`}
            opacity={Math.max(0.15, 1 - prog)}
          >
            <circle r="12" fill="#0369a1" />
            <text y="3.5" textAnchor="middle" fontSize="8" fontWeight="800" fill="#ffffff">
              {i % 2 === 0 ? 'Ca²⁺' : 'Mg²⁺'}
            </text>
          </g>
        ))}

      {/* Right Softening Summary */}
      <g transform="translate(346, 74)">
        <rect
          width="268"
          height="236"
          rx="14"
          className="fill-slate-50 dark:fill-slate-900 stroke-sky-200 dark:stroke-slate-700"
          strokeWidth="1.6"
        />
        <text x="134" y="30" textAnchor="middle" fontSize="12" fontWeight="800" className="fill-slate-800 dark:fill-slate-100">
          {isBoil ? 'Làm mềm bằng Đun sôi' : 'Làm mềm bằng Soda (Na₂CO₃)'}
        </text>
        <text x="134" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369a1">
          {isBoil ? 'Chỉ làm mềm nước cứng TẠM THỜI' : 'Làm mềm CẢ tạm thời & vĩnh cửu!'}
        </text>
        <text x="134" y="106" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
          {isBoil ? 'Ca(HCO₃)₂ →(t°) CaCO₃↓ + CO₂↑ + H₂O' : 'Ca²⁺ + CO₃²⁻ → CaCO₃↓ (kết tủa trắng)'}
        </text>
        <rect x="22" y="138" width="224" height="12" rx="6" fill="#e2e8f0" />
        <rect x="22" y="138" width={224 * prog} height="12" rx="6" fill="#059669" />
        <text x="134" y="178" textAnchor="middle" fontSize="11" fontWeight="800" fill="#059669">
          {prog > 0.6
            ? 'Nước đã được làm mềm (loại bỏ Ca²⁺, Mg²⁺)!'
            : `Đang kết tủa ion gây cứng: ${Math.round(prog * 100)}%`}
        </text>
      </g>

      {showLabels && (
        <text x="206" y="352" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
          {isBoil ? 'Đun sôi nước cứng tạm thời tạo cặn CaCO₃↓' : 'Thêm Na₂CO₃ kết tủa hoàn toàn Ca²⁺, Mg²⁺'}
        </text>
      )}
    </svg>
  );
}
