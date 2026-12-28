import type { Molecule3DModel } from './chemistryLibrary';

export type Molecule3DCategory =
  | 'inorganic'
  | 'hydrocarbon'
  | 'oxygen'
  | 'ester-carb'
  | 'nitrogen';

export interface ExtendedMolecule3D extends Molecule3DModel {
  category: Molecule3DCategory;
  grade: 10 | 11 | 12;
  /** Optional matching id from ORGANIC_COMPOUNDS for seamless 2D <-> 3D switching */
  organicId?: string;
}

export const MOLECULE_3D_CATEGORY_LABELS: Record<Molecule3DCategory, string> = {
  hydrocarbon: 'Hydrocarbon & Halogen',
  oxygen: 'Alcohol – Aldehyde – Acid',
  'ester-carb': 'Ester – Carbohydrate',
  nitrogen: 'Amine – Amino acid',
  inorganic: 'Phân tử Vô cơ',
};

// Standard CPK colors & radii for ball-and-stick 3D canvas rendering
const C = (x: number, y: number, z: number, r = 18) => ({ el: 'C', color: '#334155', r, x, y, z });
const H = (x: number, y: number, z: number, r = 11) => ({ el: 'H', color: '#e2e8f0', r, x, y, z });
const O = (x: number, y: number, z: number, r = 17) => ({ el: 'O', color: '#dc2626', r, x, y, z });
const N = (x: number, y: number, z: number, r = 18) => ({ el: 'N', color: '#2563eb', r, x, y, z });
const Cl = (x: number, y: number, z: number, r = 20) => ({ el: 'Cl', color: '#16a34a', r, x, y, z });

/**
 * Helper: builds a planar benzene ring centered at (cx, cy, 0) with radius R.
 * Vertex 0 is at angle 0 (+x), vertex 1 at 60°, ..., vertex 5 at 300°.
 * Pass `skipH` indices for substituted ring carbons.
 */
function buildBenzeneRing(
  cx = 0,
  cy = 0,
  R = 54,
  hR = 90,
  skipH: number[] = []
) {
  const atoms: Molecule3DModel['atoms'] = [];
  const bonds: Molecule3DModel['bonds'] = [];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    atoms.push(C(Math.round(cx + R * Math.cos(a)), Math.round(cy + R * Math.sin(a)), 0, 16));
  }
  bonds.push([0, 1, 2], [1, 2, 1], [2, 3, 2], [3, 4, 1], [4, 5, 2], [5, 0, 1]);
  for (let i = 0; i < 6; i++) {
    if (skipH.includes(i)) continue;
    const a = (i * Math.PI) / 3;
    const hIdx = atoms.length;
    atoms.push(H(Math.round(cx + hR * Math.cos(a)), Math.round(cy + hR * Math.sin(a)), 0, 10));
    bonds.push([i, hIdx, 1]);
  }
  return { atoms, bonds };
}

// Build substituted aromatic molecules cleanly
const tolueneRing = buildBenzeneRing(-18, 0, 50, 84, [0]);
const tolueneAtoms = [
  ...tolueneRing.atoms,
  C(82, 0, 0, 16), // idx 11: methyl C
  H(102, -32, 0, 10),
  H(102, 16, 28, 10),
  H(102, 16, -28, 10),
];
const tolueneBonds: Molecule3DModel['bonds'] = [
  ...tolueneRing.bonds,
  [0, 11, 1],
  [11, 12, 1],
  [11, 13, 1],
  [11, 14, 1],
];

const styreneRing = buildBenzeneRing(-34, 0, 46, 78, [0]);
const styreneAtoms = [
  ...styreneRing.atoms,
  C(58, 0, 0, 16), // 11: -CH=
  C(104, -26, 0, 16), // 12: =CH2
  H(60, 36, 0, 10),
  H(102, -62, 0, 10),
  H(136, -8, 0, 10),
];
const styreneBonds: Molecule3DModel['bonds'] = [
  ...styreneRing.bonds,
  [0, 11, 1],
  [11, 12, 2],
  [11, 13, 1],
  [12, 14, 1],
  [12, 15, 1],
];

const phenolRing = buildBenzeneRing(-16, 0, 50, 84, [0]);
const phenolAtoms = [
  ...phenolRing.atoms,
  O(80, 0, 0, 16), // 11: O
  H(104, -24, 0, 10), // 12: H of -OH
];
const phenolBonds: Molecule3DModel['bonds'] = [
  ...phenolRing.bonds,
  [0, 11, 1],
  [11, 12, 1],
];

const anilineRing = buildBenzeneRing(-16, 0, 50, 84, [0]);
const anilineAtoms = [
  ...anilineRing.atoms,
  N(80, 0, 0, 17), // 11: N
  H(100, -24, 18, 10),
  H(100, 24, 18, 10),
];
const anilineBonds: Molecule3DModel['bonds'] = [
  ...anilineRing.bonds,
  [0, 11, 1],
  [11, 12, 1],
  [11, 13, 1],
];

const benzoicRing = buildBenzeneRing(-32, 0, 46, 78, [0]);
const benzoicAtoms = [
  ...benzoicRing.atoms,
  C(60, 0, 0, 16), // 11: C=O
  O(86, -42, 0, 16), // 12: =O
  O(88, 40, 0, 16), // 13: -OH
  H(120, 36, 0, 10), // 14: H
];
const benzoicBonds: Molecule3DModel['bonds'] = [
  ...benzoicRing.bonds,
  [0, 11, 1],
  [11, 12, 2],
  [11, 13, 1],
  [13, 14, 1],
];

// Naphthalene: 2 fused planar hexagonal rings
const napR = 44;
const napDx = napR * Math.cos(Math.PI / 6); // ~38
const napAtoms: Molecule3DModel['atoms'] = [
  // Left ring centered at (-napDx, 0)
  C(-napDx * 2, -22, 0, 15), // 0
  C(-napDx * 2, 22, 0, 15), // 1
  C(-napDx, 44, 0, 15), // 2
  C(0, 22, 0, 15), // 3 (shared)
  C(0, -22, 0, 15), // 4 (shared)
  C(-napDx, -44, 0, 15), // 5
  // Right ring centered at (+napDx, 0)
  C(napDx, 44, 0, 15), // 6
  C(napDx * 2, 22, 0, 15), // 7
  C(napDx * 2, -22, 0, 15), // 8
  C(napDx, -44, 0, 15), // 9
  // 8 hydrogens
  H(-napDx * 2 - 28, -38, 0, 9), // 10
  H(-napDx * 2 - 28, 38, 0, 9), // 11
  H(-napDx, 76, 0, 9), // 12
  H(-napDx, -76, 0, 9), // 13
  H(napDx, 76, 0, 9), // 14
  H(napDx * 2 + 28, 38, 0, 9), // 15
  H(napDx * 2 + 28, -38, 0, 9), // 16
  H(napDx, -76, 0, 9), // 17
];
const napBonds: Molecule3DModel['bonds'] = [
  [0, 1, 2], [1, 2, 1], [2, 3, 2], [3, 4, 1], [4, 5, 2], [5, 0, 1],
  [3, 6, 1], [6, 7, 2], [7, 8, 1], [8, 9, 2], [9, 4, 1],
  [0, 10, 1], [1, 11, 1], [2, 12, 1], [5, 13, 1],
  [6, 14, 1], [7, 15, 1], [8, 16, 1], [9, 17, 1],
];

export const ALL_MOLECULES_3D: ExtendedMolecule3D[] = [
  // ===================== HYDROCARBON & HALOGEN =====================
  {
    id: 'ch4',
    organicId: 'methane',
    category: 'hydrocarbon',
    grade: 11,
    name: 'Methane',
    formula: 'CH4',
    geometry: 'Tứ diện đều (sp3)',
    angle: '109,5°',
    description:
      'Carbon lai hóa sp3 ở tâm tứ diện đều, 4 nguyên tử H nằm ở 4 đỉnh nên phân tử đối xứng hoàn toàn, không phân cực.',
    atoms: [
      C(0, 0, 0, 22),
      H(0, -68, 0, 13),
      H(64, 23, 0, 13),
      H(-32, 23, 56, 13),
      H(-32, 23, -56, 13),
    ],
    bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]],
  },
  {
    id: 'c2h6',
    category: 'hydrocarbon',
    grade: 11,
    name: 'Ethane',
    formula: 'C2H6',
    geometry: 'Hai tứ diện xen kẽ (sp3)',
    angle: '109,5°',
    description:
      'Hai nhóm -CH3 liên kết qua liên kết đơn σ C–C có thể quay tự do, cấu dạng xen kẽ (staggered) bền vững nhất do giảm lực đẩy giữa các nguyên tử H.',
    atoms: [
      C(-34, 0, 0, 20),
      C(34, 0, 0, 20),
      H(-56, -46, 0, 12),
      H(-56, 23, 40, 12),
      H(-56, 23, -40, 12),
      H(56, 46, 0, 12),
      H(56, -23, 40, 12),
      H(56, -23, -40, 12),
    ],
    bonds: [
      [0, 1, 1],
      [0, 2, 1], [0, 3, 1], [0, 4, 1],
      [1, 5, 1], [1, 6, 1], [1, 7, 1],
    ],
  },
  {
    id: 'propane-3d',
    organicId: 'propane',
    category: 'hydrocarbon',
    grade: 11,
    name: 'Propane',
    formula: 'C3H8',
    geometry: 'Mạch carbon zíc-zắc (sp3)',
    angle: '109,5° / 112°',
    description:
      'Ba nguyên tử C không thẳng hàng mà tạo góc gấp khúc ~112° đặc trưng cho mạch carbon no lai hóa sp3; thành phần chính của khí gas LPG.',
    atoms: [
      C(-62, 16, 0, 19),
      C(0, -20, 0, 19),
      C(62, 16, 0, 19),
      H(-102, -4, 0, 11),
      H(-62, 42, 34, 11),
      H(-62, 42, -34, 11),
      H(0, -48, 34, 11),
      H(0, -48, -34, 11),
      H(102, -4, 0, 11),
      H(62, 42, 34, 11),
      H(62, 42, -34, 11),
    ],
    bonds: [
      [0, 1, 1], [1, 2, 1],
      [0, 3, 1], [0, 4, 1], [0, 5, 1],
      [1, 6, 1], [1, 7, 1],
      [2, 8, 1], [2, 9, 1], [2, 10, 1],
    ],
  },
  {
    id: 'isobutane-3d',
    organicId: 'isobutane',
    category: 'hydrocarbon',
    grade: 11,
    name: '2-Methylpropane (Isobutane)',
    formula: 'C4H10',
    geometry: 'Nhánh tứ diện (đồng phân mạch C)',
    angle: '109,5°',
    description:
      'Nguyên tử carbon bậc III ở trung tâm liên kết với 3 nhóm -CH3 và 1 nguyên tử H, tạo cấu trúc cầu gọn hơn butane mạch thẳng nên có nhiệt độ sôi thấp hơn.',
    atoms: [
      C(0, -6, 0, 18), // central CH
      H(0, -54, 0, 11),
      C(62, 18, 0, 18), // Me1
      C(-31, 18, 54, 18), // Me2
      C(-31, 18, -54, 18), // Me3
      H(96, -8, 0, 10), H(68, 42, 30, 10), H(68, 42, -30, 10),
      H(-54, -8, 84, 10), H(-8, 44, 72, 10), H(-60, 44, 42, 10),
      H(-54, -8, -84, 10), H(-8, 44, -72, 10), H(-60, 44, -42, 10),
    ],
    bonds: [
      [0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1],
      [2, 5, 1], [2, 6, 1], [2, 7, 1],
      [3, 8, 1], [3, 9, 1], [3, 10, 1],
      [4, 11, 1], [4, 12, 1], [4, 13, 1],
    ],
  },
  {
    id: 'c2h4',
    organicId: 'ethylene',
    category: 'hydrocarbon',
    grade: 11,
    name: 'Ethene (Ethylene)',
    formula: 'C2H4',
    geometry: 'Phẳng (Trigonal planar, sp2)',
    angle: '120°',
    description:
      'Cả 6 nguyên tử đều nằm trên cùng một mặt phẳng. Liên kết đôi C=C gồm 1 liên kết σ bền và 1 liên kết π kém bền dễ tham gia phản ứng cộng và trùng hợp.',
    atoms: [
      C(-36, 0, 0, 20),
      C(36, 0, 0, 20),
      H(-74, -42, 0, 12),
      H(-74, 42, 0, 12),
      H(74, -42, 0, 12),
      H(74, 42, 0, 12),
    ],
    bonds: [
      [0, 1, 2],
      [0, 2, 1], [0, 3, 1],
      [1, 4, 1], [1, 5, 1],
    ],
  },
  {
    id: 'propene-3d',
    organicId: 'propene',
    category: 'hydrocarbon',
    grade: 11,
    name: 'Propene (Propylene)',
    formula: 'C3H6',
    geometry: 'Phẳng tại C=C + tứ diện ở -CH3',
    angle: '120° / 109,5°',
    description:
      'Kết hợp hai trạng thái lai hóa sp2 (ở nhóm CH2=CH-) và sp3 (ở nhóm -CH3). Phản ứng cộng HX tuân theo quy tắc Markovnikov.',
    atoms: [
      C(-66, 14, 0, 19), // =CH2
      C(-4, -14, 0, 19), // =CH-
      C(62, 16, 0, 19), // -CH3
      H(-104, -14, 0, 11),
      H(-68, 56, 0, 11),
      H(-4, -56, 0, 11),
      H(98, -10, 0, 11),
      H(66, 44, 34, 11),
      H(66, 44, -34, 11),
    ],
    bonds: [
      [0, 1, 2], [1, 2, 1],
      [0, 3, 1], [0, 4, 1], [1, 5, 1],
      [2, 6, 1], [2, 7, 1], [2, 8, 1],
    ],
  },
  {
    id: 'butadiene-3d',
    organicId: 'butadiene',
    category: 'hydrocarbon',
    grade: 11,
    name: 'Buta-1,3-diene',
    formula: 'C4H6',
    geometry: 'Phẳng liên hợp (s-trans)',
    angle: '120°',
    description:
      'Hai liên kết đôi C=C cách nhau một liên kết đơn tạo hệ π liên hợp phẳng, cho phép phản ứng cộng 1,2 hoặc 1,4 và trùng hợp tạo cao su buna.',
    atoms: [
      C(-96, 16, 0, 17),
      C(-34, -14, 0, 17),
      C(34, 14, 0, 17),
      C(96, -16, 0, 17),
      H(-130, -10, 0, 10),
      H(-96, 56, 0, 10),
      H(-34, -54, 0, 10),
      H(34, 54, 0, 10),
      H(96, -56, 0, 10),
      H(130, 10, 0, 10),
    ],
    bonds: [
      [0, 1, 2], [1, 2, 1], [2, 3, 2],
      [0, 4, 1], [0, 5, 1], [1, 6, 1], [2, 7, 1], [3, 8, 1], [3, 9, 1],
    ],
  },
  {
    id: 'c2h2',
    organicId: 'acetylene',
    category: 'hydrocarbon',
    grade: 11,
    name: 'Ethyne (Acetylene)',
    formula: 'C2H2',
    geometry: 'Đường thẳng (Linear, sp)',
    angle: '180°',
    description:
      'Hai nguyên tử C lai hóa sp tạo liên kết ba C≡C (1 σ + 2 π) rất ngắn và thẳng hàng 180°. Nguyên tử H linh động nên phản ứng tạo kết tủa vàng với AgNO3/NH3.',
    atoms: [
      C(-34, 0, 0, 20),
      C(34, 0, 0, 20),
      H(-90, 0, 0, 12),
      H(90, 0, 0, 12),
    ],
    bonds: [[0, 1, 3], [0, 2, 1], [1, 3, 1]],
  },
  {
    id: 'propyne-3d',
    organicId: 'propyne',
    category: 'hydrocarbon',
    grade: 11,
    name: 'Propyne',
    formula: 'C3H4',
    geometry: 'Thẳng ở C≡C + tứ diện ở -CH3',
    angle: '180° / 109,5°',
    description:
      'Alkyne đầu mạch có 3 nguyên tử carbon thẳng hàng 180° (H–C≡C–C) gắn với nhóm -CH3 tứ diện.',
    atoms: [
      H(-114, 0, 0, 11),
      C(-64, 0, 0, 19),
      C(-4, 0, 0, 19),
      C(64, 0, 0, 19),
      H(86, -42, 0, 11),
      H(86, 21, 36, 11),
      H(86, 21, -36, 11),
    ],
    bonds: [
      [0, 1, 1], [1, 2, 3], [2, 3, 1],
      [3, 4, 1], [3, 5, 1], [3, 6, 1],
    ],
  },
  {
    id: 'c6h6',
    organicId: 'benzene',
    category: 'hydrocarbon',
    grade: 11,
    name: 'Benzene',
    formula: 'C6H6',
    geometry: 'Lục giác đều phẳng (sp2)',
    angle: '120°',
    description:
      '6 nguyên tử C tạo vòng lục giác đều phẳng với hệ electron π liên hợp giải tỏa đều toàn vòng, tạo tính thơm bền vững (dễ thế, khó cộng).',
    ...buildBenzeneRing(0, 0, 56, 94, []),
  },
  {
    id: 'toluene-3d',
    organicId: 'toluene',
    category: 'hydrocarbon',
    grade: 11,
    name: 'Toluene (Methylbenzene)',
    formula: 'C6H5CH3',
    geometry: 'Vòng thơm phẳng + nhóm -CH3 tứ diện',
    angle: '120° / 109,5°',
    description:
      'Nhóm -CH3 đẩy electron vào vòng thơm làm tăng mật độ electron ở vị trí ortho và para, khiến toluene dễ tham gia phản ứng thế hơn benzene.',
    atoms: tolueneAtoms,
    bonds: tolueneBonds,
  },
  {
    id: 'styrene-3d',
    organicId: 'styrene',
    category: 'hydrocarbon',
    grade: 11,
    name: 'Styrene (Vinylbenzene)',
    formula: 'C6H5CH=CH2',
    geometry: 'Vòng thơm liên hợp nhóm vinyl',
    angle: '120°',
    description:
      'Vòng thơm kết nối trực tiếp với nhóm vinyl -CH=CH2 tạo phân tử gần phẳng, làm mất màu nước bromine ngay điều kiện thường và trùng hợp tạo nhựa PS.',
    atoms: styreneAtoms,
    bonds: styreneBonds,
  },
  {
    id: 'naphthalene-3d',
    organicId: 'naphthalene',
    category: 'hydrocarbon',
    grade: 11,
    name: 'Naphthalene',
    formula: 'C10H8',
    geometry: 'Hai vòng thơm ngưng tụ phẳng',
    angle: '120°',
    description:
      'Hai vòng benzene chung cạnh tạo hệ phẳng hoàn toàn gồm 10 nguyên tử C và 8 nguyên tử H; chất rắn tinh thể trắng dễ thăng hoa (băng phiến).',
    atoms: napAtoms,
    bonds: napBonds,
  },
  {
    id: 'ch3cl',
    category: 'hydrocarbon',
    grade: 11,
    name: 'Chloromethane',
    formula: 'CH3Cl',
    geometry: 'Tứ diện phân cực',
    angle: '109,5°',
    description:
      'Nguyên tử Cl có độ âm điện lớn kéo cặp electron về phía mình làm liên kết C–Cl phân cực mạnh, dễ tham gia phản ứng thế nhóm -OH trong dung dịch kiềm.',
    atoms: [
      C(-12, 0, 0, 20),
      Cl(66, 0, 0, 24),
      H(-38, -46, 0, 12),
      H(-38, 23, 40, 12),
      H(-38, 23, -40, 12),
    ],
    bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]],
  },
  {
    id: 'chcl3',
    organicId: 'chloroform',
    category: 'hydrocarbon',
    grade: 11,
    name: 'Chloroform (Trichloromethane)',
    formula: 'CHCl3',
    geometry: 'Tứ diện lệch',
    angle: '111° (Cl–C–Cl)',
    description:
      'Ba nguyên tử Cl có kích thước lớn đẩy nhau nhẹ mở rộng góc Cl–C–Cl. Là dung môi hữu cơ phân cực mạnh, không tan trong nước và nặng hơn nước.',
    atoms: [
      C(0, -4, 0, 19),
      H(0, -58, 0, 11),
      Cl(70, 24, 0, 23),
      Cl(-35, 24, 60, 23),
      Cl(-35, 24, -60, 23),
    ],
    bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]],
  },
  {
    id: 'vinyl-chloride-3d',
    organicId: 'vinyl-chloride',
    category: 'hydrocarbon',
    grade: 11,
    name: 'Vinyl chloride',
    formula: 'CH2=CHCl',
    geometry: 'Phẳng (sp2)',
    angle: '120°',
    description:
      'Nguyên tử Cl gắn trực tiếp vào carbon mang nối đôi nên liên kết C–Cl bền vững hơn alkyl halide; là monomer sản xuất nhựa PVC.',
    atoms: [
      C(-48, 8, 0, 19),
      C(18, -10, 0, 19),
      Cl(84, 14, 0, 22),
      H(-84, -22, 0, 11),
      H(-54, 48, 0, 11),
      H(24, -52, 0, 11),
    ],
    bonds: [
      [0, 1, 2], [1, 2, 1],
      [0, 3, 1], [0, 4, 1], [1, 5, 1],
    ],
  },

  // ===================== ALCOHOL - PHENOL - ALDEHYDE - KETONE - ACID =====================
  {
    id: 'ch3oh',
    category: 'oxygen',
    grade: 11,
    name: 'Methanol',
    formula: 'CH3OH',
    geometry: 'Tứ diện quanh C · Gấp khúc quanh O',
    angle: '109,5° / 104,5°',
    description:
      'Alcohol no, đơn chức đơn giản nhất. Nhóm -OH phân cực tạo liên kết hydrogen mạnh giữa các phân tử; rất độc với dây thần kinh thị giác.',
    atoms: [
      C(-34, 0, 0, 20),
      O(34, 6, 0, 19),
      H(64, -28, 0, 12),
      H(-58, -42, 0, 12),
      H(-58, 22, 38, 12),
      H(-58, 22, -38, 12),
    ],
    bonds: [
      [0, 1, 1], [1, 2, 1],
      [0, 3, 1], [0, 4, 1], [0, 5, 1],
    ],
  },
  {
    id: 'c2h5oh',
    organicId: 'ethanol',
    category: 'oxygen',
    grade: 11,
    name: 'Ethanol',
    formula: 'C2H5OH',
    geometry: 'Tứ diện quanh C · Gấp khúc quanh O',
    angle: '109,5° / 104,5°',
    description:
      'Nhóm chức -OH giúp ethanol tạo liên kết hydrogen với nước và tan vô hạn trong nước; nguyên liệu điều chế xăng sinh học E5 và dung môi sát khuẩn.',
    atoms: [
      C(-56, 12, 0, 19),
      C(10, -14, 0, 19),
      O(66, 16, 0, 18),
      H(98, -8, 0, 11),
      H(-94, -12, 14, 11),
      H(-56, 48, 30, 11),
      H(-58, 16, -42, 11),
      H(12, -48, 30, 11),
      H(12, -22, -42, 11),
    ],
    bonds: [
      [0, 1, 1], [1, 2, 1], [2, 3, 1],
      [0, 4, 1], [0, 5, 1], [0, 6, 1],
      [1, 7, 1], [1, 8, 1],
    ],
  },
  {
    id: 'glycerol-3d',
    organicId: 'glycerol',
    category: 'oxygen',
    grade: 11,
    name: 'Glycerol',
    formula: 'C3H5(OH)3',
    geometry: '3 nhóm -OH liền kề dạng zíc-zắc',
    angle: '109,5°',
    description:
      'Polyalcohol có 3 nhóm -OH kề nhau nên hòa tan Cu(OH)2 tạo phức đồng(II) màu xanh lam đặc trưng; chất lỏng sánh, vị ngọt, hút ẩm tốt.',
    atoms: [
      C(-64, 10, 0, 17),
      C(0, -18, 0, 17),
      C(64, 10, 0, 17),
      O(-84, -38, 16, 16), // OH1
      O(0, -68, -16, 16), // OH2
      O(84, -38, 16, 16), // OH3
      H(-114, -34, 24, 10),
      H(24, -84, -22, 10),
      H(114, -34, 24, 10),
      H(-72, 42, 24, 10),
      H(-72, 32, -32, 10),
      H(0, 10, 38, 10),
      H(72, 42, 24, 10),
      H(72, 32, -32, 10),
    ],
    bonds: [
      [0, 1, 1], [1, 2, 1],
      [0, 3, 1], [1, 4, 1], [2, 5, 1],
      [3, 6, 1], [4, 7, 1], [5, 8, 1],
      [0, 9, 1], [0, 10, 1], [1, 11, 1], [2, 12, 1], [2, 13, 1],
    ],
  },
  {
    id: 'phenol-3d',
    organicId: 'phenol',
    category: 'oxygen',
    grade: 11,
    name: 'Phenol',
    formula: 'C6H5OH',
    geometry: 'Vòng thơm phẳng gắn trực tiếp -OH',
    angle: '120° / 109°',
    description:
      'Cặp electron chưa liên kết trên nguyên tử O liên hợp vào vòng benzene làm tăng tính acid yếu của nhóm -OH và làm vòng dễ thế Br2 tạo kết tủa trắng 2,4,6-tribromophenol.',
    atoms: phenolAtoms,
    bonds: phenolBonds,
  },
  {
    id: 'hcho',
    organicId: 'formaldehyde',
    category: 'oxygen',
    grade: 11,
    name: 'Methanal (Formaldehyde)',
    formula: 'HCHO',
    geometry: 'Tam giác phẳng (sp2)',
    angle: '120°',
    description:
      'Phân tử phẳng hoàn toàn với liên kết đôi C=O phân cực mạnh; tham gia phản ứng tráng bạc tạo tới 4 mol Ag cho mỗi mol HCHO.',
    atoms: [
      C(0, 10, 0, 21),
      O(0, -58, 0, 20),
      H(-54, 44, 0, 13),
      H(54, 44, 0, 13),
    ],
    bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1]],
  },
  {
    id: 'ch3cho',
    organicId: 'acetaldehyde',
    category: 'oxygen',
    grade: 11,
    name: 'Ethanal (Acetaldehyde)',
    formula: 'CH3CHO',
    geometry: 'Nhóm -CHO phẳng + nhóm -CH3 tứ diện',
    angle: '120° / 109,5°',
    description:
      'Aldehyde no đơn chức tiêu biểu có khả năng tham gia phản ứng tráng bạc, phản ứng iodoform (tạo kết tủa vàng CHI3) và oxi hóa thành acetic acid.',
    atoms: [
      C(-48, 12, 0, 19), // CH3
      C(20, -4, 0, 19), // C=O
      O(44, -62, 0, 18), // =O
      H(58, 34, 0, 11), // H of CHO
      H(-82, -22, 0, 11),
      H(-56, 38, 34, 11),
      H(-56, 38, -34, 11),
    ],
    bonds: [
      [0, 1, 1], [1, 2, 2], [1, 3, 1],
      [0, 4, 1], [0, 5, 1], [0, 6, 1],
    ],
  },
  {
    id: 'acetone-3d',
    organicId: 'acetone',
    category: 'oxygen',
    grade: 11,
    name: 'Propanone (Acetone)',
    formula: 'CH3COCH3',
    geometry: 'Nhóm carbonyl C=O phẳng giữa 2 nhóm -CH3',
    angle: '120° / 109,5°',
    description:
      'Ketone đơn giản nhất, không tráng bạc nhưng tạo kết tủa vàng iodoform với I2/NaOH; dung môi hữu cơ cực kỳ phổ biến.',
    atoms: [
      C(0, -8, 0, 19), // C=O
      O(0, -68, 0, 18), // =O
      C(-64, 24, 0, 18), // left CH3
      C(64, 24, 0, 18), // right CH3
      H(-96, -4, 0, 10), H(-68, 52, 32, 10), H(-68, 52, -32, 10),
      H(96, -4, 0, 10), H(68, 52, 32, 10), H(68, 52, -32, 10),
    ],
    bonds: [
      [0, 1, 2], [0, 2, 1], [0, 3, 1],
      [2, 4, 1], [2, 5, 1], [2, 6, 1],
      [3, 7, 1], [3, 8, 1], [3, 9, 1],
    ],
  },
  {
    id: 'hcooh',
    organicId: 'formic-acid',
    category: 'oxygen',
    grade: 11,
    name: 'Methanoic acid (Formic acid)',
    formula: 'HCOOH',
    geometry: 'Phẳng (nhóm -COOH kết hợp gốc -CHO)',
    angle: '120°',
    description:
      'Acid carboxylic mạnh nhất trong dãy đồng đẳng no đơn chức; vừa có tính acid vừa có khả năng tham gia phản ứng tráng bạc như aldehyde.',
    atoms: [
      C(0, 6, 0, 20),
      H(-54, 34, 0, 12),
      O(0, -56, 0, 19),
      O(56, 36, 0, 19),
      H(92, 12, 0, 12),
    ],
    bonds: [[0, 1, 1], [0, 2, 2], [0, 3, 1], [3, 4, 1]],
  },
  {
    id: 'ch3cooh',
    organicId: 'acetic-acid',
    category: 'oxygen',
    grade: 11,
    name: 'Ethanoic acid (Acetic acid)',
    formula: 'CH3COOH',
    geometry: 'Nhóm -COOH phẳng + nhóm -CH3 tứ diện',
    angle: '120° / 109,5°',
    description:
      'Thành phần tạo vị chua của giấm ăn (2–5%). Các phân tử acetic acid tạo liên kết hydrogen vòng dimer rất bền nên có nhiệt độ sôi cao (118 °C).',
    atoms: [
      C(-56, 10, 0, 19), // CH3
      C(14, 0, 0, 19), // C=O
      O(34, -58, 0, 18), // =O
      O(62, 42, 0, 18), // -OH
      H(102, 26, 0, 11), // H of OH
      H(-88, -22, 0, 11),
      H(-66, 38, 34, 11),
      H(-66, 38, -34, 11),
    ],
    bonds: [
      [0, 1, 1], [1, 2, 2], [1, 3, 1], [3, 4, 1],
      [0, 5, 1], [0, 6, 1], [0, 7, 1],
    ],
  },
  {
    id: 'benzoic-acid-3d',
    organicId: 'benzoic-acid',
    category: 'oxygen',
    grade: 11,
    name: 'Benzoic acid',
    formula: 'C6H5COOH',
    geometry: 'Vòng thơm đồng phẳng với nhóm -COOH',
    angle: '120°',
    description:
      'Tinh thể hình kim màu trắng, dùng làm chất bảo quản thực phẩm (dạng muối sodium benzoate) và tổng hợp dược phẩm.',
    atoms: benzoicAtoms,
    bonds: benzoicBonds,
  },

  // ===================== ESTER - CARBOHYDRATE =====================
  {
    id: 'methyl-formate-3d',
    category: 'ester-carb',
    grade: 12,
    name: 'Methyl formate',
    formula: 'HCOOCH3',
    geometry: 'Nhóm ester -COO- phẳng',
    angle: '120° / 109,5°',
    description:
      'Ester đơn giản nhất (đồng phân khác nhóm chức với acetic acid), không có liên kết hydrogen liên phân tử nên nhiệt độ sôi rất thấp (32 °C) và có phản ứng tráng bạc.',
    atoms: [
      H(-82, 26, 0, 11),
      C(-40, 2, 0, 18), // C=O
      O(-42, -56, 0, 17), // =O
      O(18, 28, 0, 17), // -O-
      C(74, -4, 0, 18), // CH3
      H(106, 22, 0, 11),
      H(74, -30, 32, 11),
      H(74, -30, -32, 11),
    ],
    bonds: [
      [0, 1, 1], [1, 2, 2], [1, 3, 1], [3, 4, 1],
      [4, 5, 1], [4, 6, 1], [4, 7, 1],
    ],
  },
  {
    id: 'ethyl-acetate-3d',
    organicId: 'ethyl-acetate',
    category: 'ester-carb',
    grade: 12,
    name: 'Ethyl acetate',
    formula: 'CH3COOC2H5',
    geometry: 'Mạch zíc-zắc qua cầu ester -COO-',
    angle: '120° / 109,5°',
    description:
      'Ester có mùi thơm dịu đặc trưng của hoa quả, ít tan trong nước và nổi lên trên mặt nước; sản phẩm ester hóa giữa acetic acid và ethanol.',
    atoms: [
      C(-96, 18, 0, 17), // CH3
      C(-38, -6, 0, 17), // C=O
      O(-36, -58, 0, 16), // =O
      O(16, 24, 0, 16), // -O-
      C(70, -4, 0, 17), // CH2
      C(118, 28, 0, 17), // CH3
      H(-124, -4, 0, 10), H(-102, 42, 26, 10), H(-102, 42, -26, 10),
      H(72, -30, 28, 10), H(72, -30, -28, 10),
      H(148, 8, 0, 10), H(120, 52, 26, 10), H(120, 52, -26, 10),
    ],
    bonds: [
      [0, 1, 1], [1, 2, 2], [1, 3, 1], [3, 4, 1], [4, 5, 1],
      [0, 6, 1], [0, 7, 1], [0, 8, 1],
      [4, 9, 1], [4, 10, 1],
      [5, 11, 1], [5, 12, 1], [5, 13, 1],
    ],
  },
  {
    id: 'glucose-3d',
    organicId: 'glucose-open',
    category: 'ester-carb',
    grade: 12,
    name: 'α-Glucose (Vòng 6 cạnh ghế)',
    formula: 'C6H12O6',
    geometry: 'Vòng pyranose dạng ghế (Chair 3D)',
    angle: '109,5°',
    description:
      'Trong dung dịch, glucose tồn tại chủ yếu ở dạng vòng 6 cạnh bền vững kiểu ghế (pyranose) với các nhóm -OH phân bố quanh vòng giúp tạo nhiều liên kết hydrogen và tan tốt trong nước.',
    atoms: [
      // 6-membered chair ring: C1..C5 + O5
      C(58, 6, 14, 16), // 0: C1
      C(28, 36, -16, 16), // 1: C2
      C(-28, 22, 16, 16), // 2: C3
      C(-58, -8, -14, 16), // 3: C4
      C(-28, -36, 16, 16), // 4: C5
      O(28, -22, -16, 16), // 5: O5 (ring oxygen)
      // Substituents (-OH and -CH2OH)
      O(64, 46, 36, 15), // 6: C1-OH (axial alpha)
      O(50, 72, -26, 15), // 7: C2-OH
      O(-52, 54, 34, 15), // 8: C3-OH
      O(-96, -16, -24, 15), // 9: C4-OH
      C(-48, -76, 34, 15), // 10: C6 (-CH2OH)
      O(-18, -104, 44, 15), // 11: C6-OH
      // Key hydroxyl hydrogens
      H(94, 52, 42, 9), // 12
      H(78, 76, -30, 9), // 13
      H(-80, 58, 42, 9), // 14
      H(-114, 6, -32, 9), // 15
      H(-28, -126, 56, 9), // 16
    ],
    bonds: [
      [0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 4, 1], [4, 5, 1], [5, 0, 1],
      [0, 6, 1], [1, 7, 1], [2, 8, 1], [3, 9, 1], [4, 10, 1], [10, 11, 1],
      [6, 12, 1], [7, 13, 1], [8, 14, 1], [9, 15, 1], [11, 16, 1],
    ],
  },

  // ===================== AMINE - AMINO ACID =====================
  {
    id: 'methylamine-3d',
    organicId: 'methylamine',
    category: 'nitrogen',
    grade: 12,
    name: 'Methylamine',
    formula: 'CH3NH2',
    geometry: 'Tứ diện quanh C · Chóp tam giác quanh N',
    angle: '109,5° / 107°',
    description:
      'Amine béo bậc I đơn giản nhất; nguyên tử N còn cặp electron tự do giúp dung dịch methylamine có tính base mạnh hơn ammonia và làm xanh quỳ tím.',
    atoms: [
      C(-36, 0, 0, 20),
      N(36, 0, 0, 19),
      H(-60, -42, 0, 12),
      H(-60, 21, 36, 12),
      H(-60, 21, -36, 12),
      H(60, -28, 28, 12),
      H(60, -28, -28, 12),
    ],
    bonds: [
      [0, 1, 1],
      [0, 2, 1], [0, 3, 1], [0, 4, 1],
      [1, 5, 1], [1, 6, 1],
    ],
  },
  {
    id: 'aniline-3d',
    organicId: 'aniline',
    category: 'nitrogen',
    grade: 12,
    name: 'Aniline',
    formula: 'C6H5NH2',
    geometry: 'Vòng thơm phẳng gắn nhóm -NH2',
    angle: '120° / 113°',
    description:
      'Vòng thơm hút electron làm giảm tính base của nhóm -NH2 (không làm đổi màu quỳ tím), đồng thời nhóm -NH2 hoạt hóa vòng thơm mạnh tạo kết tủa trắng 2,4,6-tribromoaniline với nước Br2.',
    atoms: anilineAtoms,
    bonds: anilineBonds,
  },
  {
    id: 'glycine-3d',
    organicId: 'glycine',
    category: 'nitrogen',
    grade: 12,
    name: 'Glycine (Gly)',
    formula: 'H2N-CH2-COOH',
    geometry: 'Hai nhóm chức -NH2 & -COOH ở hai đầu',
    angle: '109,5° / 120°',
    description:
      'α-Amino acid đơn giản nhất và duy nhất không có tính quang hoạt. Nhờ chứa đồng thời nhóm base (-NH2) và nhóm acid (-COOH) nên glycine có tính lưỡng tính và tồn tại dạng ion lưỡng cực.',
    atoms: [
      N(-90, 14, 0, 17), // NH2
      C(-26, -10, 0, 18), // CH2
      C(38, 10, 0, 18), // C=O
      O(54, -44, 0, 17), // =O
      O(86, 42, 0, 17), // -OH
      H(120, 22, 0, 10), // H of OH
      H(-114, -8, 24, 10),
      H(-114, 34, -22, 10),
      H(-28, -40, 30, 10),
      H(-28, -40, -30, 10),
    ],
    bonds: [
      [0, 1, 1], [1, 2, 1], [2, 3, 2], [2, 4, 1], [4, 5, 1],
      [0, 6, 1], [0, 7, 1], [1, 8, 1], [1, 9, 1],
    ],
  },
  {
    id: 'alanine-3d',
    organicId: 'alanine',
    category: 'nitrogen',
    grade: 12,
    name: 'Alanine (Ala)',
    formula: 'CH3-CH(NH2)-COOH',
    geometry: 'Carbon bất đối xứng tứ diện (Cα)',
    angle: '109,5° / 120°',
    description:
      'Nguyên tử Cα liên kết với 4 nhóm thế khác nhau (-CH3, -NH2, -COOH, -H), là đơn vị cấu tạo phổ biến trong chuỗi polypeptide và protein tự nhiên.',
    atoms: [
      C(-20, 6, 0, 18), // 0: C alpha
      C(-68, 48, 22, 17), // 1: CH3
      N(-48, -50, -18, 17), // 2: NH2
      C(46, 4, 0, 18), // 3: C=O
      O(70, -48, 0, 16), // 4: =O
      O(86, 46, 0, 16), // 5: -OH
      H(120, 34, 0, 10), // 6: OH-H
      H(-22, 16, -44, 10), // 7: C-alpha H
      H(-102, 42, 16, 10), H(-64, 78, 4, 10), H(-60, 52, 56, 10), // 8,9,10: CH3 H
      H(-78, -52, -32, 10), H(-30, -76, -34, 10), // 11,12: NH2 H
    ],
    bonds: [
      [0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 7, 1],
      [3, 4, 2], [3, 5, 1], [5, 6, 1],
      [1, 8, 1], [1, 9, 1], [1, 10, 1],
      [2, 11, 1], [2, 12, 1],
    ],
  },

  // ===================== INORGANIC CLASSICS =====================
  {
    id: 'h2o',
    category: 'inorganic',
    grade: 10,
    name: 'Nước',
    formula: 'H2O',
    geometry: 'Gấp khúc (Bent)',
    angle: '104,5°',
    description:
      'Hai cặp electron chưa liên kết trên nguyên tử O đẩy hai liên kết O–H khép lại góc 104,5°, tạo phân tử phân cực mạnh và mạng liên kết hydrogen.',
    atoms: [
      O(0, -16, 0, 24),
      H(-64, 38, 0, 14),
      H(64, 38, 0, 14),
    ],
    bonds: [[0, 1, 1], [0, 2, 1]],
  },
  {
    id: 'nh3',
    category: 'inorganic',
    grade: 11,
    name: 'Ammonia',
    formula: 'NH3',
    geometry: 'Chóp tam giác',
    angle: '107°',
    description:
      'Nguyên tử N còn 1 cặp electron chưa liên kết ở đỉnh chóp, quyết định tính base yếu và khả năng tạo liên kết phối trí với ion kim loại chuyển tiếp.',
    atoms: [
      N(0, -24, 0, 23),
      H(62, 28, 0, 14),
      H(-31, 28, 54, 14),
      H(-31, 28, -54, 14),
    ],
    bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]],
  },
  {
    id: 'co2',
    category: 'inorganic',
    grade: 10,
    name: 'Carbon dioxide',
    formula: 'CO2',
    geometry: 'Đường thẳng (Linear)',
    angle: '180°',
    description:
      'Hai liên kết đôi C=O đối xứng thẳng hàng triệt tiêu momen lưỡng cực, nên CO2 là phân tử không phân cực.',
    atoms: [
      C(0, 0, 0, 22),
      O(-76, 0, 0, 20),
      O(76, 0, 0, 20),
    ],
    bonds: [[0, 1, 2], [0, 2, 2]],
  },
];

export const ORGANIC_3D_BY_ORGANIC_ID: Record<string, ExtendedMolecule3D> = Object.fromEntries(
  ALL_MOLECULES_3D.filter((m): m is ExtendedMolecule3D & { organicId: string } => Boolean(m.organicId)).map(
    (m) => [m.organicId, m]
  )
);
