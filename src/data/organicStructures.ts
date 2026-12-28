export type OrganicFamily =
  | 'alkane'
  | 'alkene-diene'
  | 'alkyne'
  | 'arene'
  | 'halogen'
  | 'alcohol-phenol'
  | 'carbonyl'
  | 'acid'
  | 'ester-lipid'
  | 'carbohydrate'
  | 'nitrogen'
  | 'polymer';

export const ORGANIC_FAMILY_LABELS: Record<OrganicFamily, string> = {
  alkane: 'Alkane',
  'alkene-diene': 'Alkene – Alkadiene',
  alkyne: 'Alkyne',
  arene: 'Arene (Thơm)',
  halogen: 'Dẫn xuất Halogen',
  'alcohol-phenol': 'Alcohol – Phenol',
  carbonyl: 'Aldehyde – Ketone',
  acid: 'Carboxylic Acid',
  'ester-lipid': 'Ester – Lipid',
  carbohydrate: 'Carbohydrate',
  nitrogen: 'Amine – Amino acid – Peptide',
  polymer: 'Polymer',
};

export interface AtomNode {
  id: string;
  x: number;
  y: number;
  label: string;
  accent?: 'functional' | 'hetero' | 'carbon' | 'muted';
}

export interface BondEdge {
  from: string;
  to: string;
  order: 1 | 2 | 3;
}

export interface AromaticRing {
  cx: number;
  cy: number;
  r: number;
}

export interface PolymerBracket {
  x1: number;
  x2: number;
  yTop: number;
  yBottom: number;
  subLabel?: string;
}

export interface OrganicCompound {
  id: string;
  iupacName: string;
  commonName?: string;
  molecularFormula: string;
  condensedFormula: string;
  family: OrganicFamily;
  grade: 11 | 12;
  functionalGroup: string;
  properties: string;
  reactions: string[];
  applications: string;
  isomerNote?: string;
  viewBox?: string;
  nodes: AtomNode[];
  bonds: BondEdge[];
  rings?: AromaticRing[];
  brackets?: PolymerBracket;
}

// Helper for regular hexagon vertices (benzene / glucose rings)
function hexVerts(cx: number, cy: number, r: number, startAngleDeg = -90): Array<{ x: number; y: number }> {
  return Array.from({ length: 6 }, (_, i) => {
    const rad = ((startAngleDeg + i * 60) * Math.PI) / 180;
    return { x: Number((cx + r * Math.cos(rad)).toFixed(1)), y: Number((cy + r * Math.sin(rad)).toFixed(1)) };
  });
}

const benz = hexVerts(120, 75, 36);
const tol = hexVerts(100, 75, 34);
const sty = hexVerts(85, 78, 34);
const phe = hexVerts(100, 75, 34);
const benzAcid = hexVerts(85, 78, 33);
const ani = hexVerts(100, 75, 34);
const naphL = hexVerts(92, 75, 32);
const naphR = hexVerts(147.4, 75, 32);

export const ORGANIC_COMPOUNDS: OrganicCompound[] = [
  // ==================== ALKANE ====================
  {
    id: 'methane',
    iupacName: 'Methane',
    commonName: 'Khí bùn ao / Khí thiên nhiên',
    molecularFormula: 'CH4',
    condensedFormula: 'CH4',
    family: 'alkane',
    grade: 11,
    functionalGroup: 'Chỉ gồm liên kết đơn σ (C–H)',
    properties: 'Cấu trúc tứ diện đều (góc 109,5°), khí không màu, nhẹ hơn không khí, ít tan trong nước.',
    reactions: [
      'CH4 + Cl2 ──as──▶ CH3Cl + HCl (thế halogen)',
      'CH4 + 2O2 ──t°──▶ CO2 + 2H2O (tỏa nhiều nhiệt)',
    ],
    applications: 'Nhiên liệu sạch (khí thiên nhiên, biogas), nguyên liệu điều chế H2 tổng hợp NH3.',
    nodes: [
      { id: 'c', x: 120, y: 75, label: 'C' },
      { id: 'h1', x: 120, y: 30, label: 'H', accent: 'muted' },
      { id: 'h2', x: 120, y: 120, label: 'H', accent: 'muted' },
      { id: 'h3', x: 75, y: 75, label: 'H', accent: 'muted' },
      { id: 'h4', x: 165, y: 75, label: 'H', accent: 'muted' },
    ],
    bonds: [
      { from: 'c', to: 'h1', order: 1 },
      { from: 'c', to: 'h2', order: 1 },
      { from: 'c', to: 'h3', order: 1 },
      { from: 'c', to: 'h4', order: 1 },
    ],
  },
  {
    id: 'propane',
    iupacName: 'Propane',
    commonName: 'Thành phần chính khí gas LPG',
    molecularFormula: 'C3H8',
    condensedFormula: 'CH3–CH2–CH3',
    family: 'alkane',
    grade: 11,
    functionalGroup: 'Mạch carbon no không phân nhánh',
    properties: 'Chất khí dễ hóa lỏng dưới áp suất, tỏa nhiệt lớn khi cháy, không làm mất màu nước Br2.',
    reactions: [
      'CH3–CH2–CH3 + Cl2 ──as──▶ CH3–CHCl–CH3 (sản phẩm chính) + HCl',
      'C3H8 + 5O2 ──t°──▶ 3CO2 + 4H2O',
    ],
    applications: 'Nhiên liệu gas dân dụng (LPG trộn với butane), nhiên liệu hàn cắt.',
    nodes: [
      { id: 'c1', x: 52, y: 88, label: 'CH3' },
      { id: 'c2', x: 120, y: 56, label: 'CH2' },
      { id: 'c3', x: 188, y: 88, label: 'CH3' },
    ],
    bonds: [
      { from: 'c1', to: 'c2', order: 1 },
      { from: 'c2', to: 'c3', order: 1 },
    ],
  },
  {
    id: 'isobutane',
    iupacName: '2-Methylpropane',
    commonName: 'Isobutane',
    molecularFormula: 'C4H10',
    condensedFormula: 'CH3–CH(CH3)–CH3',
    family: 'alkane',
    grade: 11,
    functionalGroup: 'Alkane mạch phân nhánh (1 nhánh –CH3)',
    properties: 'Đồng phân mạch carbon của butane; nhiệt độ sôi thấp hơn butane (-11,7 °C so với -0,5 °C).',
    isomerNote: 'C4H10 có 2 đồng phân cấu tạo: butane (mạch thẳng) và 2-methylpropane (mạch nhánh).',
    reactions: [
      '(CH3)3CH + Br2 ──as──▶ (CH3)3C–Br (thế ưu tiên ở C bậc III) + HBr',
    ],
    applications: 'Chất làm lạnh thân thiện môi trường (R600a) trong tủ lạnh hiện đại, sản xuất xăng chỉ số octane cao.',
    nodes: [
      { id: 'c2', x: 120, y: 82, label: 'CH' },
      { id: 'c1', x: 56, y: 108, label: 'CH3' },
      { id: 'c3', x: 184, y: 108, label: 'CH3' },
      { id: 'c4', x: 120, y: 32, label: 'CH3', accent: 'functional' },
    ],
    bonds: [
      { from: 'c2', to: 'c1', order: 1 },
      { from: 'c2', to: 'c3', order: 1 },
      { from: 'c2', to: 'c4', order: 1 },
    ],
  },
  {
    id: 'neopentane',
    iupacName: '2,2-Dimethylpropane',
    commonName: 'Neopentane',
    molecularFormula: 'C5H12',
    condensedFormula: 'C(CH3)4',
    family: 'alkane',
    grade: 11,
    functionalGroup: 'Alkane đối xứng cao (C bậc IV ở tâm)',
    properties: 'Phân tử hình cầu đối xứng cao nên chỉ tạo duy nhất 1 dẫn xuất monochloro khi thế Cl2.',
    isomerNote: 'C5H12 có 3 đồng phân cấu tạo: pentane, isopentane và neopentane.',
    reactions: [
      'C(CH3)4 + Cl2 ──as──▶ (CH3)3C–CH2Cl + HCl (duy nhất 1 sản phẩm thế)',
    ],
    applications: 'Mẫu chuẩn đối chiếu trong phân tích phổ NMR và nghiên cứu chỉ số octane.',
    nodes: [
      { id: 'c0', x: 120, y: 75, label: 'C' },
      { id: 'm1', x: 120, y: 28, label: 'CH3' },
      { id: 'm2', x: 120, y: 122, label: 'CH3' },
      { id: 'm3', x: 56, y: 75, label: 'CH3' },
      { id: 'm4', x: 184, y: 75, label: 'CH3' },
    ],
    bonds: [
      { from: 'c0', to: 'm1', order: 1 },
      { from: 'c0', to: 'm2', order: 1 },
      { from: 'c0', to: 'm3', order: 1 },
      { from: 'c0', to: 'm4', order: 1 },
    ],
  },

  // ==================== ALKENE – ALKADIENE ====================
  {
    id: 'ethylene',
    iupacName: 'Ethene',
    commonName: 'Ethylene',
    molecularFormula: 'C2H4',
    condensedFormula: 'CH2=CH2',
    family: 'alkene-diene',
    grade: 11,
    functionalGroup: '1 liên kết đôi C=C (1 σ + 1 π)',
    properties: 'Cấu trúc phẳng (góc 120°); liên kết π kém bền dễ tham gia phản ứng cộng và trùng hợp.',
    reactions: [
      'CH2=CH2 + Br2 → CH2Br–CH2Br (làm mất màu nước bromine)',
      'nCH2=CH2 ──t°, p, xt──▶ (–CH2–CH2–)n (trùng hợp tạo PE)',
    ],
    applications: 'Sản xuất nhựa PE, ethanol công nghiệp, hormone thực vật kích thích quả mau chín.',
    nodes: [
      { id: 'c1', x: 86, y: 75, label: 'C' },
      { id: 'c2', x: 154, y: 75, label: 'C' },
      { id: 'h1', x: 52, y: 42, label: 'H', accent: 'muted' },
      { id: 'h2', x: 52, y: 108, label: 'H', accent: 'muted' },
      { id: 'h3', x: 188, y: 42, label: 'H', accent: 'muted' },
      { id: 'h4', x: 188, y: 108, label: 'H', accent: 'muted' },
    ],
    bonds: [
      { from: 'c1', to: 'c2', order: 2 },
      { from: 'c1', to: 'h1', order: 1 },
      { from: 'c1', to: 'h2', order: 1 },
      { from: 'c2', to: 'h3', order: 1 },
      { from: 'c2', to: 'h4', order: 1 },
    ],
  },
  {
    id: 'propene',
    iupacName: 'Propene',
    commonName: 'Propylene',
    molecularFormula: 'C3H6',
    condensedFormula: 'CH2=CH–CH3',
    family: 'alkene-diene',
    grade: 11,
    functionalGroup: 'Liên kết đôi C=C bất đối xứng',
    properties: 'Tham gia phản ứng cộng HX (HBr, H2O) tuân theo quy tắc Markovnikov.',
    reactions: [
      'CH2=CH–CH3 + HBr → CH3–CHBr–CH3 (sản phẩm chính) + CH2Br–CH2–CH3',
      'nCH2=CH(CH3) ──t°, p, xt──▶ Polypropylene (PP)',
    ],
    applications: 'Monomer sản xuất nhựa PP (hộp thực phẩm, ống nước, sợi dệt), điều chế acetone và phenol.',
    nodes: [
      { id: 'c1', x: 52, y: 84, label: 'CH2', accent: 'functional' },
      { id: 'c2', x: 120, y: 84, label: 'CH', accent: 'functional' },
      { id: 'c3', x: 184, y: 54, label: 'CH3' },
    ],
    bonds: [
      { from: 'c1', to: 'c2', order: 2 },
      { from: 'c2', to: 'c3', order: 1 },
    ],
  },
  {
    id: 'butadiene',
    iupacName: 'Buta-1,3-diene',
    commonName: 'Divinyl',
    molecularFormula: 'C4H6',
    condensedFormula: 'CH2=CH–CH=CH2',
    family: 'alkene-diene',
    grade: 11,
    functionalGroup: '2 liên kết đôi liên hợp C=C–C=C',
    properties: 'Tham gia cộng 1,2 (ở nhiệt độ thấp) hoặc cộng 1,4 (ở nhiệt độ cao) và trùng hợp tạo cao su.',
    reactions: [
      'nCH2=CH–CH=CH2 ──Na, t°──▶ (–CH2–CH=CH–CH2–)n (Cao su buna)',
    ],
    applications: 'Nguyên liệu chủ lực sản xuất cao su tổng hợp (buna, buna-S, buna-N) cho lốp ô tô.',
    nodes: [
      { id: 'c1', x: 34, y: 92, label: 'CH2', accent: 'functional' },
      { id: 'c2', x: 92, y: 58, label: 'CH' },
      { id: 'c3', x: 148, y: 92, label: 'CH' },
      { id: 'c4', x: 206, y: 58, label: 'CH2', accent: 'functional' },
    ],
    bonds: [
      { from: 'c1', to: 'c2', order: 2 },
      { from: 'c2', to: 'c3', order: 1 },
      { from: 'c3', to: 'c4', order: 2 },
    ],
  },
  {
    id: 'isoprene',
    iupacName: '2-Methylbuta-1,3-diene',
    commonName: 'Isoprene',
    molecularFormula: 'C5H8',
    condensedFormula: 'CH2=C(CH3)–CH=CH2',
    family: 'alkene-diene',
    grade: 11,
    functionalGroup: 'Alkadiene liên hợp có nhánh –CH3 ở C2',
    properties: 'Chất lỏng dễ bay hơi, mắt xích cơ bản cấu tạo nên cao su thiên nhiên.',
    reactions: [
      'nCH2=C(CH3)–CH=CH2 ──xt──▶ (–CH2–C(CH3)=CH–CH2–)n (Cao su isoprene)',
    ],
    applications: 'Sản xuất cao su isoprene tổng hợp có tính đàn hồi tương đương cao su thiên nhiên.',
    nodes: [
      { id: 'c1', x: 34, y: 100, label: 'CH2', accent: 'functional' },
      { id: 'c2', x: 92, y: 74, label: 'C' },
      { id: 'm', x: 92, y: 28, label: 'CH3' },
      { id: 'c3', x: 148, y: 100, label: 'CH' },
      { id: 'c4', x: 206, y: 74, label: 'CH2', accent: 'functional' },
    ],
    bonds: [
      { from: 'c1', to: 'c2', order: 2 },
      { from: 'c2', to: 'm', order: 1 },
      { from: 'c2', to: 'c3', order: 1 },
      { from: 'c3', to: 'c4', order: 2 },
    ],
  },

  // ==================== ALKYNE ====================
  {
    id: 'acetylene',
    iupacName: 'Ethyne',
    commonName: 'Acetylene',
    molecularFormula: 'C2H2',
    condensedFormula: 'HC≡CH',
    family: 'alkyne',
    grade: 11,
    functionalGroup: 'Liên kết ba đầu mạch –C≡CH (1 σ + 2 π)',
    properties: 'Cấu trúc thẳng (góc 180°); nguyên tử H gắn với C≡ linh động nên thế được bằng ion Ag+.',
    reactions: [
      'HC≡CH + 2[Ag(NH3)2]OH → AgC≡CAg↓ (vàng nhạt) + 4NH3 + 2H2O',
      'HC≡CH + H2O ──HgSO4/H2SO4──▶ CH3–CHO (Acetaldehyde)',
    ],
    applications: 'Đèn xì oxygen–acetylene hàn cắt kim loại (~3000 °C), tổng hợp vinyl chloride (PVC).',
    nodes: [
      { id: 'h1', x: 38, y: 75, label: 'H', accent: 'functional' },
      { id: 'c1', x: 92, y: 75, label: 'C' },
      { id: 'c2', x: 148, y: 75, label: 'C' },
      { id: 'h2', x: 202, y: 75, label: 'H', accent: 'functional' },
    ],
    bonds: [
      { from: 'h1', to: 'c1', order: 1 },
      { from: 'c1', to: 'c2', order: 3 },
      { from: 'c2', to: 'h2', order: 1 },
    ],
  },
  {
    id: 'propyne',
    iupacName: 'Propyne',
    commonName: 'Methylacetylene',
    molecularFormula: 'C3H4',
    condensedFormula: 'CH3–C≡CH',
    family: 'alkyne',
    grade: 11,
    functionalGroup: 'Liên kết ba đầu mạch –C≡CH',
    properties: 'Phản ứng tạo kết tủa vàng nhạt với dung dịch AgNO3/NH3; cộng H2O tạo ketone (acetone).',
    reactions: [
      'CH3–C≡CH + [Ag(NH3)2]OH → CH3–C≡CAg↓ (vàng nhạt) + 2NH3 + H2O',
      'CH3–C≡CH + H2O ──Hg^2+, H+──▶ CH3–CO–CH3 (Acetone)',
    ],
    applications: 'Nhiên liệu hàn nhiệt độ cao và trung gian tổng hợp hữu cơ.',
    nodes: [
      { id: 'c1', x: 42, y: 75, label: 'CH3' },
      { id: 'c2', x: 108, y: 75, label: 'C' },
      { id: 'c3', x: 164, y: 75, label: 'C' },
      { id: 'h', x: 206, y: 75, label: 'H', accent: 'functional' },
    ],
    bonds: [
      { from: 'c1', to: 'c2', order: 1 },
      { from: 'c2', to: 'c3', order: 3 },
      { from: 'c3', to: 'h', order: 1 },
    ],
  },

  // ==================== ARENE ====================
  {
    id: 'benzene',
    iupacName: 'Benzene',
    commonName: 'Vòng thơm Benzene',
    molecularFormula: 'C6H6',
    condensedFormula: 'C6H6 (vòng lục giác đều)',
    family: 'arene',
    grade: 11,
    functionalGroup: 'Hệ liên hợp thơm 6 electron π giải tỏa đều',
    properties: 'Lục giác đều phẳng, dễ thế (Br2/FeBr3, HNO3/H2SO4 đặc), khó cộng, bền với KMnO4.',
    reactions: [
      'C6H6 + Br2 ──FeBr3, t°──▶ C6H5Br + HBr (thế bromine)',
      'C6H6 + HNO3(đặc) ──H2SO4 đặc──▶ C6H5NO2 + H2O (nitro hóa)',
    ],
    applications: 'Dung môi công nghiệp, nguyên liệu sản xuất styrene (nhựa PS), phenol, aniline, dược phẩm.',
    nodes: benz.map((v, i) => ({ id: `b${i}`, x: v.x, y: v.y, label: '' })),
    bonds: [
      { from: 'b0', to: 'b1', order: 1 },
      { from: 'b1', to: 'b2', order: 1 },
      { from: 'b2', to: 'b3', order: 1 },
      { from: 'b3', to: 'b4', order: 1 },
      { from: 'b4', to: 'b5', order: 1 },
      { from: 'b5', to: 'b0', order: 1 },
    ],
    rings: [{ cx: 120, cy: 75, r: 22 }],
  },
  {
    id: 'toluene',
    iupacName: 'Methylbenzene',
    commonName: 'Toluene',
    molecularFormula: 'C7H8',
    condensedFormula: 'C6H5–CH3',
    family: 'arene',
    grade: 11,
    functionalGroup: 'Vòng benzene gắn nhóm –CH3',
    properties: 'Không làm mất màu KMnO4 ở nhiệt độ thường nhưng làm mất màu khi đun nóng tạo muối benzoate.',
    reactions: [
      'C6H5CH3 + 3HNO3 ──H2SO4 đặc──▶ 2,4,6-Trinitrotoluene (TNT) + 3H2O',
      'C6H5CH3 + 2KMnO4 ──t°──▶ C6H5COOK + 2MnO2↓ + KOH + H2O',
    ],
    applications: 'Dung môi pha sơn, sản xuất thuốc nổ TNT, benzoic acid và chất phụ gia tăng chỉ số octane.',
    nodes: [
      ...tol.map((v, i) => ({ id: `t${i}`, x: v.x, y: v.y, label: '' })),
      { id: 'me', x: 174, y: 58, label: 'CH3', accent: 'functional' },
    ],
    bonds: [
      { from: 't0', to: 't1', order: 1 },
      { from: 't1', to: 't2', order: 1 },
      { from: 't2', to: 't3', order: 1 },
      { from: 't3', to: 't4', order: 1 },
      { from: 't4', to: 't5', order: 1 },
      { from: 't5', to: 't0', order: 1 },
      { from: 't1', to: 'me', order: 1 },
    ],
    rings: [{ cx: 100, cy: 75, r: 20 }],
  },
  {
    id: 'styrene',
    iupacName: 'Phenylethene',
    commonName: 'Styrene (Vinylbenzene)',
    molecularFormula: 'C8H8',
    condensedFormula: 'C6H5–CH=CH2',
    family: 'arene',
    grade: 11,
    functionalGroup: 'Vòng thơm + nhóm vinyl –CH=CH2',
    properties: 'Làm mất màu nước bromine và dung dịch KMnO4 ngay ở nhiệt độ thường nhờ nhóm –CH=CH2.',
    reactions: [
      'C6H5–CH=CH2 + Br2 → C6H5–CHBr–CH2Br',
      'nC6H5–CH=CH2 ──t°, xt──▶ Polystyrene (PS)',
    ],
    applications: 'Sản xuất nhựa Polystyrene (PS), hộp xốp cách nhiệt, vỏ thiết bị điện tử và cao su buna-S.',
    nodes: [
      ...sty.map((v, i) => ({ id: `s${i}`, x: v.x, y: v.y, label: '' })),
      { id: 'c1', x: 152, y: 61, label: 'CH', accent: 'functional' },
      { id: 'c2', x: 204, y: 90, label: 'CH2', accent: 'functional' },
    ],
    bonds: [
      { from: 's0', to: 's1', order: 1 },
      { from: 's1', to: 's2', order: 1 },
      { from: 's2', to: 's3', order: 1 },
      { from: 's3', to: 's4', order: 1 },
      { from: 's4', to: 's5', order: 1 },
      { from: 's5', to: 's0', order: 1 },
      { from: 's1', to: 'c1', order: 1 },
      { from: 'c1', to: 'c2', order: 2 },
    ],
    rings: [{ cx: 85, cy: 78, r: 20 }],
  },
  {
    id: 'naphthalene',
    iupacName: 'Naphthalene',
    commonName: 'Băng phiến (Long não công nghiệp)',
    molecularFormula: 'C10H8',
    condensedFormula: 'Hai vòng benzene ngưng tụ',
    family: 'arene',
    grade: 11,
    functionalGroup: 'Arene đa vòng (10 electron π)',
    properties: 'Tinh thể rắn màu trắng, mùi hăng đặc trưng, dễ thăng hoa ngay ở nhiệt độ thường.',
    reactions: [
      'C10H8 + HNO3 ──H2SO4 đặc──▶ 1-Nitronaphthalene + H2O',
    ],
    applications: 'Nguyên liệu sản xuất thuốc nhuộm, phthalic anhydride và chất chống gián/mối (cần hạn chế tiếp xúc trực tiếp).',
    nodes: [
      ...naphL.map((v, i) => ({ id: `nl${i}`, x: v.x, y: v.y, label: '' })),
      ...naphR.map((v, i) => ({ id: `nr${i}`, x: v.x, y: v.y, label: '' })),
    ],
    bonds: [
      { from: 'nl0', to: 'nl1', order: 1 },
      { from: 'nl1', to: 'nl2', order: 1 },
      { from: 'nl2', to: 'nl3', order: 1 },
      { from: 'nl3', to: 'nl4', order: 1 },
      { from: 'nl4', to: 'nl5', order: 1 },
      { from: 'nl5', to: 'nl0', order: 1 },
      { from: 'nr0', to: 'nr1', order: 1 },
      { from: 'nr1', to: 'nr2', order: 1 },
      { from: 'nr2', to: 'nr3', order: 1 },
      { from: 'nr3', to: 'nr4', order: 1 },
      { from: 'nr4', to: 'nr5', order: 1 },
      { from: 'nr5', to: 'nr0', order: 1 },
    ],
    rings: [
      { cx: 92, cy: 75, r: 18 },
      { cx: 147.4, cy: 75, r: 18 },
    ],
  },

  // ==================== HALOGEN DERIVATIVES ====================
  {
    id: 'chloroform',
    iupacName: 'Trichloromethane',
    commonName: 'Chloroform',
    molecularFormula: 'CHCl3',
    condensedFormula: 'CHCl3',
    family: 'halogen',
    grade: 11,
    functionalGroup: '3 nguyên tử –Cl gắn trên C',
    properties: 'Chất lỏng không màu, nặng hơn nước, mùi ngọt nhẹ, từng dùng làm thuốc mê.',
    reactions: [
      'CH4 + 3Cl2 ──as──▶ CHCl3 + 3HCl',
    ],
    applications: 'Dung môi chiết hữu cơ trong phòng thí nghiệm, nguyên liệu tổng hợp chất chống dính Teflon.',
    nodes: [
      { id: 'c', x: 120, y: 75, label: 'C' },
      { id: 'h', x: 120, y: 28, label: 'H', accent: 'muted' },
      { id: 'cl1', x: 64, y: 98, label: 'Cl', accent: 'functional' },
      { id: 'cl2', x: 176, y: 98, label: 'Cl', accent: 'functional' },
      { id: 'cl3', x: 120, y: 124, label: 'Cl', accent: 'functional' },
    ],
    bonds: [
      { from: 'c', to: 'h', order: 1 },
      { from: 'c', to: 'cl1', order: 1 },
      { from: 'c', to: 'cl2', order: 1 },
      { from: 'c', to: 'cl3', order: 1 },
    ],
  },
  {
    id: 'vinyl-chloride',
    iupacName: 'Chloroethene',
    commonName: 'Vinyl chloride',
    molecularFormula: 'C2H3Cl',
    condensedFormula: 'CH2=CH–Cl',
    family: 'halogen',
    grade: 11,
    functionalGroup: 'Nhóm vinyl –CH=CH2 gắn –Cl',
    properties: 'Chất khí ở điều kiện thường; liên kết C–Cl bền hơn alkyl halide nhưng dễ trùng hợp nối đôi.',
    reactions: [
      'HC≡CH + HCl ──HgCl2, t°──▶ CH2=CH–Cl',
      'nCH2=CH–Cl ──t°, p, xt──▶ (–CH2–CHCl–)n (PVC)',
    ],
    applications: 'Monomer sản xuất nhựa PVC (ống dẫn nước, vỏ dây cáp điện, vật liệu xây dựng).',
    nodes: [
      { id: 'c1', x: 52, y: 82, label: 'CH2' },
      { id: 'c2', x: 120, y: 82, label: 'CH' },
      { id: 'cl', x: 184, y: 52, label: 'Cl', accent: 'functional' },
    ],
    bonds: [
      { from: 'c1', to: 'c2', order: 2 },
      { from: 'c2', to: 'cl', order: 1 },
    ],
  },

  // ==================== ALCOHOL – PHENOL ====================
  {
    id: 'ethanol',
    iupacName: 'Ethanol',
    commonName: 'Alcohol ethylic (Cồn)',
    molecularFormula: 'C2H6O',
    condensedFormula: 'CH3–CH2–OH',
    family: 'alcohol-phenol',
    grade: 11,
    functionalGroup: 'Nhóm hydroxyl –OH gắn vào C no',
    properties: 'Chất lỏng không màu, tan vô hạn trong nước nhờ liên kết hydrogen; sôi ở 78,3 °C.',
    reactions: [
      '2C2H5OH + 2Na → 2C2H5ONa + H2↑',
      'C2H5OH ──H2SO4 đặc, 170 °C──▶ CH2=CH2 + H2O',
      'C2H5OH + CuO ──t°──▶ CH3CHO + Cu + H2O',
    ],
    applications: 'Cồn y tế sát khuẩn 70°, nhiên liệu sinh học E5, dung môi pha chế nước hoa, tổng hợp ester.',
    nodes: [
      { id: 'c1', x: 48, y: 90, label: 'CH3' },
      { id: 'c2', x: 116, y: 58, label: 'CH2' },
      { id: 'oh', x: 186, y: 90, label: 'OH', accent: 'functional' },
    ],
    bonds: [
      { from: 'c1', to: 'c2', order: 1 },
      { from: 'c2', to: 'oh', order: 1 },
    ],
  },
  {
    id: 'glycerol',
    iupacName: 'Propane-1,2,3-triol',
    commonName: 'Glycerol',
    molecularFormula: 'C3H8O3',
    condensedFormula: 'HO–CH2–CH(OH)–CH2–OH',
    family: 'alcohol-phenol',
    grade: 11,
    functionalGroup: '3 nhóm –OH liền kề (polyalcohol)',
    properties: 'Chất lỏng sánh, vị ngọt, hút ẩm tốt; hòa tan Cu(OH)2 tạo phức đồng(II) màu xanh lam thẫm.',
    reactions: [
      '2C3H5(OH)3 + Cu(OH)2 → [C3H5(OH)2O]2Cu (xanh lam) + 2H2O',
      'C3H5(OH)3 + 3HNO3 ──H2SO4 đặc──▶ Trinitroglycerol + 3H2O',
    ],
    applications: 'Mỹ phẩm dưỡng ẩm da, kem đánh răng, dược phẩm trợ tim (nitroglycerin), sản phẩm phụ xà phòng hóa.',
    nodes: [
      { id: 'c1', x: 54, y: 48, label: 'CH2' },
      { id: 'c2', x: 120, y: 48, label: 'CH' },
      { id: 'c3', x: 186, y: 48, label: 'CH2' },
      { id: 'o1', x: 54, y: 106, label: 'OH', accent: 'functional' },
      { id: 'o2', x: 120, y: 106, label: 'OH', accent: 'functional' },
      { id: 'o3', x: 186, y: 106, label: 'OH', accent: 'functional' },
    ],
    bonds: [
      { from: 'c1', to: 'c2', order: 1 },
      { from: 'c2', to: 'c3', order: 1 },
      { from: 'c1', to: 'o1', order: 1 },
      { from: 'c2', to: 'o2', order: 1 },
      { from: 'c3', to: 'o3', order: 1 },
    ],
  },
  {
    id: 'phenol',
    iupacName: 'Phenol',
    commonName: 'Hydroxybenzene',
    molecularFormula: 'C6H6O',
    condensedFormula: 'C6H5–OH',
    family: 'alcohol-phenol',
    grade: 11,
    functionalGroup: 'Nhóm –OH gắn trực tiếp vào vòng benzene',
    properties: 'Có tính acid yếu (tan trong NaOH, không đổi màu quỳ tím); phản ứng thế Br2 dễ hơn benzene rất nhiều.',
    reactions: [
      'C6H5OH + NaOH → C6H5ONa + H2O',
      'C6H5OH + 3Br2 → 2,4,6-Tribromophenol↓ (trắng) + 3HBr',
    ],
    applications: 'Sản xuất nhựa phenol-formaldehyde (nhựa bakelite cách điện), chất sát trùng, dược phẩm aspirin.',
    nodes: [
      ...phe.map((v, i) => ({ id: `p${i}`, x: v.x, y: v.y, label: '' })),
      { id: 'oh', x: 174, y: 58, label: 'OH', accent: 'functional' },
    ],
    bonds: [
      { from: 'p0', to: 'p1', order: 1 },
      { from: 'p1', to: 'p2', order: 1 },
      { from: 'p2', to: 'p3', order: 1 },
      { from: 'p3', to: 'p4', order: 1 },
      { from: 'p4', to: 'p5', order: 1 },
      { from: 'p5', to: 'p0', order: 1 },
      { from: 'p1', to: 'oh', order: 1 },
    ],
    rings: [{ cx: 100, cy: 75, r: 20 }],
  },

  // ==================== ALDEHYDE – KETONE ====================
  {
    id: 'formaldehyde',
    iupacName: 'Methanal',
    commonName: 'Formaldehyde (Formol)',
    molecularFormula: 'CH2O',
    condensedFormula: 'H–CHO',
    family: 'carbonyl',
    grade: 11,
    functionalGroup: 'Nhóm aldehyde –CHO',
    properties: 'Chất khí mùi xốc, tan rất tốt trong nước (dung dịch 37–40% là formol); tạo tỉ lệ 1 mol HCHO : 4 mol Ag khi tráng bạc.',
    reactions: [
      'HCHO + 4[Ag(NH3)2]OH ──t°──▶ (NH4)2CO3 + 4Ag↓ + 6NH3 + 2H2O',
    ],
    applications: 'Sản xuất nhựa phenol-formaldehyde, keo dán gỗ công nghiệp, dung dịch bảo quản tiêu bản sinh học.',
    nodes: [
      { id: 'c', x: 120, y: 88, label: 'C' },
      { id: 'o', x: 120, y: 34, label: 'O', accent: 'functional' },
      { id: 'h1', x: 64, y: 114, label: 'H', accent: 'muted' },
      { id: 'h2', x: 176, y: 114, label: 'H', accent: 'muted' },
    ],
    bonds: [
      { from: 'c', to: 'o', order: 2 },
      { from: 'c', to: 'h1', order: 1 },
      { from: 'c', to: 'h2', order: 1 },
    ],
  },
  {
    id: 'acetaldehyde',
    iupacName: 'Ethanal',
    commonName: 'Acetaldehyde',
    molecularFormula: 'C2H4O',
    condensedFormula: 'CH3–CHO',
    family: 'carbonyl',
    grade: 11,
    functionalGroup: 'Nhóm aldehyde –CHO',
    properties: 'Vừa có tính oxi hóa (cộng H2 → ethanol) vừa có tính khử (tráng bạc, Cu(OH)2/OH- tạo kết tủa đỏ gạch Cu2O).',
    reactions: [
      'CH3CHO + 2[Ag(NH3)2]OH ──t°──▶ CH3COONH4 + 2Ag↓ + 3NH3 + H2O',
      'CH3CHO + 2Cu(OH)2 + NaOH ──t°──▶ CH3COONa + Cu2O↓ (đỏ gạch) + 3H2O',
    ],
    applications: 'Nguyên liệu sản xuất acetic acid (giấm công nghiệp), phản ứng iodoform tạo CHI3 vàng nhạt.',
    nodes: [
      { id: 'c1', x: 52, y: 88, label: 'CH3' },
      { id: 'c2', x: 122, y: 88, label: 'C' },
      { id: 'o', x: 122, y: 34, label: 'O', accent: 'functional' },
      { id: 'h', x: 184, y: 88, label: 'H', accent: 'functional' },
    ],
    bonds: [
      { from: 'c1', to: 'c2', order: 1 },
      { from: 'c2', to: 'o', order: 2 },
      { from: 'c2', to: 'h', order: 1 },
    ],
  },
  {
    id: 'acetone',
    iupacName: 'Propanone',
    commonName: 'Acetone',
    molecularFormula: 'C3H6O',
    condensedFormula: 'CH3–CO–CH3',
    family: 'carbonyl',
    grade: 11,
    functionalGroup: 'Nhóm ketone –CO– giữa mạch',
    properties: 'Chất lỏng dễ bay hơi, tan vô hạn trong nước; KHÔNG có phản ứng tráng bạc nhưng có phản ứng tạo iodoform CHI3 vàng.',
    reactions: [
      'CH3–CO–CH3 + 3I2 + 4NaOH → CHI3↓ (vàng) + CH3COONa + 3NaI + 3H2O',
      'CH3–CO–CH3 + H2 ──Ni, t°──▶ CH3–CH(OH)–CH3 (Propan-2-ol)',
    ],
    applications: 'Dung môi rửa sơn móng tay, pha sơn, tẩy keo, nguyên liệu sản xuất thủy tinh hữu cơ (PMMA).',
    nodes: [
      { id: 'c1', x: 52, y: 100, label: 'CH3' },
      { id: 'c2', x: 120, y: 82, label: 'C' },
      { id: 'o', x: 120, y: 30, label: 'O', accent: 'functional' },
      { id: 'c3', x: 188, y: 100, label: 'CH3' },
    ],
    bonds: [
      { from: 'c1', to: 'c2', order: 1 },
      { from: 'c2', to: 'o', order: 2 },
      { from: 'c2', to: 'c3', order: 1 },
    ],
  },

  // ==================== CARBOXYLIC ACID ====================
  {
    id: 'formic-acid',
    iupacName: 'Methanoic acid',
    commonName: 'Formic acid (Acid kiến)',
    molecularFormula: 'CH2O2',
    condensedFormula: 'H–COOH',
    family: 'acid',
    grade: 11,
    functionalGroup: 'Nhóm –COOH chứa đồng thời nhóm –CHO',
    properties: 'Acid mạnh nhất trong dãy carboxylic acid no đơn chức; vừa có tính acid vừa có phản ứng tráng bạc!',
    reactions: [
      'HCOOH + NaHCO3 → HCOONa + CO2↑ + H2O',
      'HCOOH + 2[Ag(NH3)2]OH ──t°──▶ (NH4)2CO3 + 2Ag↓ + 2NH3 + H2O',
    ],
    applications: 'Chất làm đông mủ cao su thiên nhiên, dệt nhuộm, chất bảo quản thức ăn chăn nuôi.',
    nodes: [
      { id: 'h', x: 48, y: 90, label: 'H', accent: 'muted' },
      { id: 'c', x: 112, y: 90, label: 'C' },
      { id: 'o1', x: 112, y: 34, label: 'O', accent: 'functional' },
      { id: 'oh', x: 182, y: 90, label: 'OH', accent: 'functional' },
    ],
    bonds: [
      { from: 'h', to: 'c', order: 1 },
      { from: 'c', to: 'o1', order: 2 },
      { from: 'c', to: 'oh', order: 1 },
    ],
  },
  {
    id: 'acetic-acid',
    iupacName: 'Ethanoic acid',
    commonName: 'Acetic acid (Giấm ăn)',
    molecularFormula: 'C2H4O2',
    condensedFormula: 'CH3–COOH',
    family: 'acid',
    grade: 11,
    functionalGroup: 'Nhóm carboxyl –COOH',
    properties: 'Chất lỏng vị chua, sôi ở 118 °C do tạo liên kết hydrogen dạng dimer bền; điện li yếu làm quỳ tím hóa đỏ.',
    reactions: [
      '2CH3COOH + CaCO3 → (CH3COO)2Ca + CO2↑ + H2O',
      'CH3COOH + C2H5OH ⇌ CH3COOC2H5 + H2O (H2SO4 đặc, t°)',
    ],
    applications: 'Giấm ăn (dung dịch 2–5%), sản xuất tơ acetate, dung môi ethyl acetate, dược phẩm.',
    nodes: [
      { id: 'me', x: 46, y: 90, label: 'CH3' },
      { id: 'c', x: 116, y: 90, label: 'C' },
      { id: 'o1', x: 116, y: 34, label: 'O', accent: 'functional' },
      { id: 'oh', x: 186, y: 90, label: 'OH', accent: 'functional' },
    ],
    bonds: [
      { from: 'me', to: 'c', order: 1 },
      { from: 'c', to: 'o1', order: 2 },
      { from: 'c', to: 'oh', order: 1 },
    ],
  },
  {
    id: 'acrylic-acid',
    iupacName: 'Propenoic acid',
    commonName: 'Acrylic acid',
    molecularFormula: 'C3H4O2',
    condensedFormula: 'CH2=CH–COOH',
    family: 'acid',
    grade: 11,
    functionalGroup: 'Liên kết đôi C=C + nhóm –COOH',
    properties: 'Vừa có tính acid (phản ứng với Na2CO3, base) vừa làm mất màu nước bromine và tham gia trùng hợp.',
    reactions: [
      'CH2=CH–COOH + Br2 → CH2Br–CHBr–COOH',
      'CH2=CH–COOH + CH3OH ⇌ CH2=CH–COOCH3 + H2O',
    ],
    applications: 'Sản xuất sơn acrylic, chất siêu thấm hút nước (tã em bé), thủy tinh hữu cơ.',
    nodes: [
      { id: 'c1', x: 34, y: 92, label: 'CH2', accent: 'hetero' },
      { id: 'c2', x: 96, y: 92, label: 'CH' },
      { id: 'c3', x: 152, y: 92, label: 'C' },
      { id: 'o1', x: 152, y: 38, label: 'O', accent: 'functional' },
      { id: 'oh', x: 208, y: 92, label: 'OH', accent: 'functional' },
    ],
    bonds: [
      { from: 'c1', to: 'c2', order: 2 },
      { from: 'c2', to: 'c3', order: 1 },
      { from: 'c3', to: 'o1', order: 2 },
      { from: 'c3', to: 'oh', order: 1 },
    ],
  },
  {
    id: 'benzoic-acid',
    iupacName: 'Benzoic acid',
    commonName: 'Acid benzoic',
    molecularFormula: 'C7H6O2',
    condensedFormula: 'C6H5–COOH',
    family: 'acid',
    grade: 11,
    functionalGroup: 'Vòng thơm gắn nhóm –COOH',
    properties: 'Tinh thể rắn hình kim màu trắng, ít tan trong nước lạnh, tan tốt trong nước nóng.',
    reactions: [
      'C6H5COOH + NaOH → C6H5COONa (Sodium benzoate) + H2O',
    ],
    applications: 'Chất bảo quản thực phẩm chống nấm mốc (E210 / muối sodium benzoate E211), điều chế hương liệu.',
    nodes: [
      ...benzAcid.map((v, i) => ({ id: `ba${i}`, x: v.x, y: v.y, label: '' })),
      { id: 'c', x: 152, y: 66, label: 'C' },
      { id: 'o1', x: 152, y: 24, label: 'O', accent: 'functional' },
      { id: 'oh', x: 206, y: 88, label: 'OH', accent: 'functional' },
    ],
    bonds: [
      { from: 'ba0', to: 'ba1', order: 1 },
      { from: 'ba1', to: 'ba2', order: 1 },
      { from: 'ba2', to: 'ba3', order: 1 },
      { from: 'ba3', to: 'ba4', order: 1 },
      { from: 'ba4', to: 'ba5', order: 1 },
      { from: 'ba5', to: 'ba0', order: 1 },
      { from: 'ba1', to: 'c', order: 1 },
      { from: 'c', to: 'o1', order: 2 },
      { from: 'c', to: 'oh', order: 1 },
    ],
    rings: [{ cx: 85, cy: 78, r: 19 }],
  },

  // ==================== ESTER – LIPID ====================
  {
    id: 'ethyl-acetate',
    iupacName: 'Ethyl ethanoate',
    commonName: 'Ethyl acetate',
    molecularFormula: 'C4H8O2',
    condensedFormula: 'CH3–COO–CH2–CH3',
    family: 'ester-lipid',
    grade: 12,
    functionalGroup: 'Nhóm ester –COO–',
    properties: 'Chất lỏng không màu, mùi thơm dễ chịu, nhẹ hơn và ít tan trong nước (tách lớp nổi lên trên).',
    isomerNote: 'C4H8O2 có 4 đồng phân ester: HCOOC3H7 (2 đồng phân), CH3COOC2H5 và C2H5COOCH3.',
    reactions: [
      'CH3COOC2H5 + NaOH ──t°──▶ CH3COONa + C2H5OH (xà phòng hóa)',
      'CH3COOC2H5 + H2O ⇌ CH3COOH + C2H5OH (H+, t°)',
    ],
    applications: 'Dung môi pha sơn, keo dán, chiết caffeine khỏi cà phê, nước tẩy sơn móng tay.',
    nodes: [
      { id: 'm1', x: 34, y: 92, label: 'CH3' },
      { id: 'c', x: 92, y: 92, label: 'C' },
      { id: 'o1', x: 92, y: 38, label: 'O', accent: 'functional' },
      { id: 'o2', x: 144, y: 92, label: 'O', accent: 'functional' },
      { id: 'et', x: 202, y: 92, label: 'C2H5' },
    ],
    bonds: [
      { from: 'm1', to: 'c', order: 1 },
      { from: 'c', to: 'o1', order: 2 },
      { from: 'c', to: 'o2', order: 1 },
      { from: 'o2', to: 'et', order: 1 },
    ],
  },
  {
    id: 'isoamyl-acetate',
    iupacName: '3-Methylbutyl ethanoate',
    commonName: 'Isoamyl acetate (Dầu chuối)',
    molecularFormula: 'C7H14O2',
    condensedFormula: 'CH3–COO–CH2–CH2–CH(CH3)2',
    family: 'ester-lipid',
    grade: 12,
    functionalGroup: 'Nhóm ester –COO– mạch nhánh isoamyl',
    properties: 'Chất lỏng không màu, có mùi thơm đặc trưng của chuối chín, không tan trong nước.',
    reactions: [
      'CH3COOH + (CH3)2CHCH2CH2OH ⇌ CH3COOCH2CH2CH(CH3)2 + H2O',
    ],
    applications: 'Hương liệu thực phẩm an toàn tạo mùi chuối cho bánh kẹo, nước giải khát.',
    nodes: [
      { id: 'ac', x: 34, y: 84, label: 'CH3COO', accent: 'functional' },
      { id: 'c1', x: 98, y: 84, label: 'CH2' },
      { id: 'c2', x: 146, y: 58, label: 'CH2' },
      { id: 'c3', x: 192, y: 84, label: 'CH' },
      { id: 'm1', x: 224, y: 46, label: 'CH3' },
      { id: 'm2', x: 224, y: 122, label: 'CH3' },
    ],
    bonds: [
      { from: 'ac', to: 'c1', order: 1 },
      { from: 'c1', to: 'c2', order: 1 },
      { from: 'c2', to: 'c3', order: 1 },
      { from: 'c3', to: 'm1', order: 1 },
      { from: 'c3', to: 'm2', order: 1 },
    ],
  },
  {
    id: 'methyl-methacrylate',
    iupacName: 'Methyl 2-methylpropenoate',
    commonName: 'Methyl methacrylate (MMA)',
    molecularFormula: 'C5H8O2',
    condensedFormula: 'CH2=C(CH3)–COOCH3',
    family: 'ester-lipid',
    grade: 12,
    functionalGroup: 'Ester không no có liên kết đôi C=C',
    properties: 'Chất lỏng mùi hăng, dễ trùng hợp tạo polymer trong suốt bền va đập.',
    reactions: [
      'nCH2=C(CH3)–COOCH3 ──t°, p, xt──▶ Poly(methyl methacrylate) (PMMA)',
    ],
    applications: 'Sản xuất thủy tinh hữu cơ Plexiglas (PMMA) làm kính máy bay, biển quảng cáo, răng giả, kính áp tròng.',
    nodes: [
      { id: 'c1', x: 32, y: 92, label: 'CH2', accent: 'hetero' },
      { id: 'c2', x: 90, y: 92, label: 'C' },
      { id: 'me', x: 90, y: 38, label: 'CH3' },
      { id: 'c3', x: 144, y: 92, label: 'C' },
      { id: 'o1', x: 144, y: 38, label: 'O', accent: 'functional' },
      { id: 'och3', x: 204, y: 92, label: 'OCH3', accent: 'functional' },
    ],
    bonds: [
      { from: 'c1', to: 'c2', order: 2 },
      { from: 'c2', to: 'me', order: 1 },
      { from: 'c2', to: 'c3', order: 1 },
      { from: 'c3', to: 'o1', order: 2 },
      { from: 'c3', to: 'och3', order: 1 },
    ],
  },
  {
    id: 'tristearin',
    iupacName: 'Glycerol tristearate',
    commonName: 'Tristearin (Chất béo no)',
    molecularFormula: 'C57H110O6',
    condensedFormula: '(C17H35COO)3C3H5',
    family: 'ester-lipid',
    grade: 12,
    functionalGroup: 'Triester của glycerol với 3 gốc acid béo no',
    properties: 'Chất béo rắn ở nhiệt độ thường (mỡ động vật), M = 890 amu, không tan trong nước.',
    reactions: [
      '(C17H35COO)3C3H5 + 3NaOH ──t°──▶ 3C17H35COONa (Xà phòng) + C3H5(OH)3',
    ],
    applications: 'Nguồn dự trữ năng lượng sinh học, sản xuất xà phòng cứng và nến stearin.',
    nodes: [
      { id: 'g1', x: 46, y: 34, label: 'CH2' },
      { id: 'g2', x: 46, y: 75, label: 'CH' },
      { id: 'g3', x: 46, y: 116, label: 'CH2' },
      { id: 'e1', x: 116, y: 34, label: 'OOC', accent: 'functional' },
      { id: 'e2', x: 116, y: 75, label: 'OOC', accent: 'functional' },
      { id: 'e3', x: 116, y: 116, label: 'OOC', accent: 'functional' },
      { id: 'r1', x: 190, y: 34, label: 'C17H35' },
      { id: 'r2', x: 190, y: 75, label: 'C17H35' },
      { id: 'r3', x: 190, y: 116, label: 'C17H35' },
    ],
    bonds: [
      { from: 'g1', to: 'g2', order: 1 },
      { from: 'g2', to: 'g3', order: 1 },
      { from: 'g1', to: 'e1', order: 1 },
      { from: 'g2', to: 'e2', order: 1 },
      { from: 'g3', to: 'e3', order: 1 },
      { from: 'e1', to: 'r1', order: 1 },
      { from: 'e2', to: 'r2', order: 1 },
      { from: 'e3', to: 'r3', order: 1 },
    ],
  },

  // ==================== CARBOHYDRATE ====================
  {
    id: 'glucose-open',
    iupacName: 'D-Glucose (mạch hở & vòng α-pyranose)',
    commonName: 'Đường nho',
    molecularFormula: 'C6H12O6',
    condensedFormula: 'CH2OH–(CHOH)4–CHO',
    family: 'carbohydrate',
    grade: 12,
    functionalGroup: '5 nhóm –OH liền kề + 1 nhóm –CHO (vòng hemiacetal)',
    properties: 'Vị ngọt, tan tốt trong nước; vừa hòa tan Cu(OH)2 tạo xanh lam, vừa tráng bạc và làm mất màu nước Br2.',
    reactions: [
      'C6H12O6 + 2[Ag(NH3)2]OH ──t°──▶ Ammonium gluconate + 2Ag↓',
      'C6H12O6 + Br2 + H2O → C6H12O7 (Gluconic acid) + 2HBr',
      'C6H12O6 ──enzyme──▶ 2C2H5OH + 2CO2↑',
    ],
    applications: 'Dịch truyền tĩnh mạch 5% cung cấp năng lượng tức thời trong y tế, tráng gương soi và ruột phích.',
    nodes: [
      { id: 'o', x: 146, y: 42, label: 'O', accent: 'functional' },
      { id: 'c1', x: 176, y: 76, label: 'C1' },
      { id: 'c2', x: 146, y: 110, label: 'C2' },
      { id: 'c3', x: 94, y: 110, label: 'C3' },
      { id: 'c4', x: 64, y: 76, label: 'C4' },
      { id: 'c5', x: 94, y: 42, label: 'C5' },
      { id: 'c6', x: 62, y: 20, label: 'CH2OH', accent: 'hetero' },
      { id: 'oh1', x: 214, y: 98, label: 'OH', accent: 'functional' },
      { id: 'oh4', x: 26, y: 84, label: 'OH', accent: 'functional' },
    ],
    bonds: [
      { from: 'o', to: 'c1', order: 1 },
      { from: 'c1', to: 'c2', order: 1 },
      { from: 'c2', to: 'c3', order: 1 },
      { from: 'c3', to: 'c4', order: 1 },
      { from: 'c4', to: 'c5', order: 1 },
      { from: 'c5', to: 'o', order: 1 },
      { from: 'c5', to: 'c6', order: 1 },
      { from: 'c1', to: 'oh1', order: 1 },
      { from: 'c4', to: 'oh4', order: 1 },
    ],
  },
  {
    id: 'fructose',
    iupacName: 'D-Fructose (vòng β-furanose)',
    commonName: 'Đường mật ong',
    molecularFormula: 'C6H12O6',
    condensedFormula: 'CH2OH–(CHOH)3–CO–CH2OH',
    family: 'carbohydrate',
    grade: 12,
    functionalGroup: '5 nhóm –OH + 1 nhóm ketone –CO– (vòng 5 cạnh)',
    properties: 'Ngọt hơn glucose và đường mía; KHÔNG làm mất màu nước bromine nhưng VẪN tráng bạc trong môi trường kiềm (chuyển hóa thành glucose).',
    isomerNote: 'Fructose và Glucose là đồng phân cấu tạo cùng công thức phân tử C6H12O6.',
    reactions: [
      'Fructose ──OH-──▶ Glucose ──[Ag(NH3)2]OH──▶ 2Ag↓',
      'C6H12O6 + H2 ──Ni, t°──▶ C6H14O6 (Sorbitol)',
    ],
    applications: 'Chiếm ~40% mật ong tự nhiên, tạo vị ngọt trong trái cây chín và sản xuất bánh kẹo.',
    nodes: [
      { id: 'o', x: 120, y: 34, label: 'O', accent: 'functional' },
      { id: 'c2', x: 168, y: 68, label: 'C2' },
      { id: 'c3', x: 148, y: 112, label: 'C3' },
      { id: 'c4', x: 92, y: 112, label: 'C4' },
      { id: 'c5', x: 72, y: 68, label: 'C5' },
      { id: 'c1', x: 208, y: 44, label: 'CH2OH', accent: 'hetero' },
      { id: 'oh2', x: 208, y: 94, label: 'OH', accent: 'functional' },
      { id: 'c6', x: 32, y: 44, label: 'CH2OH', accent: 'hetero' },
    ],
    bonds: [
      { from: 'o', to: 'c2', order: 1 },
      { from: 'c2', to: 'c3', order: 1 },
      { from: 'c3', to: 'c4', order: 1 },
      { from: 'c4', to: 'c5', order: 1 },
      { from: 'c5', to: 'o', order: 1 },
      { from: 'c2', to: 'c1', order: 1 },
      { from: 'c2', to: 'oh2', order: 1 },
      { from: 'c5', to: 'c6', order: 1 },
    ],
  },
  {
    id: 'saccharose',
    iupacName: 'Sucrose (α-glucose + β-fructose)',
    commonName: 'Saccharose (Đường mía)',
    molecularFormula: 'C12H22O11',
    condensedFormula: 'Liên kết α-1,2-glycoside',
    family: 'carbohydrate',
    grade: 12,
    functionalGroup: 'Disaccharide không còn nhóm –OH hemiacetal tự do',
    properties: 'Hòa tan Cu(OH)2 tạo dung dịch xanh lam; KHÔNG tham gia tráng bạc vì không mở vòng được, nhưng thủy phân tạo glucose + fructose.',
    reactions: [
      'C12H22O11 + H2O ──H+, t°──▶ C6H12O6 (Glucose) + C6H12O6 (Fructose)',
    ],
    applications: 'Đường ăn hằng ngày từ mía và củ cải đường, công nghiệp thực phẩm và dược phẩm.',
    nodes: [
      { id: 'g1', x: 40, y: 54, label: 'C4' },
      { id: 'g2', x: 74, y: 42, label: 'O', accent: 'functional' },
      { id: 'g3', x: 98, y: 74, label: 'C1' },
      { id: 'g4', x: 70, y: 106, label: 'C2' },
      { id: 'g5', x: 40, y: 94, label: 'C3' },
      { id: 'ob', x: 124, y: 74, label: 'O', accent: 'functional' },
      { id: 'f1', x: 150, y: 74, label: 'C2' },
      { id: 'f2', x: 180, y: 44, label: 'O', accent: 'functional' },
      { id: 'f3', x: 206, y: 74, label: 'C5' },
      { id: 'f4', x: 192, y: 108, label: 'C4' },
      { id: 'f5', x: 162, y: 108, label: 'C3' },
    ],
    bonds: [
      { from: 'g1', to: 'g2', order: 1 },
      { from: 'g2', to: 'g3', order: 1 },
      { from: 'g3', to: 'g4', order: 1 },
      { from: 'g4', to: 'g5', order: 1 },
      { from: 'g5', to: 'g1', order: 1 },
      { from: 'g3', to: 'ob', order: 1 },
      { from: 'ob', to: 'f1', order: 1 },
      { from: 'f1', to: 'f2', order: 1 },
      { from: 'f2', to: 'f3', order: 1 },
      { from: 'f3', to: 'f4', order: 1 },
      { from: 'f4', to: 'f5', order: 1 },
      { from: 'f5', to: 'f1', order: 1 },
    ],
  },

  // ==================== AMINE – AMINO ACID – PEPTIDE ====================
  {
    id: 'methylamine',
    iupacName: 'Methanamine',
    commonName: 'Methylamine',
    molecularFormula: 'CH5N',
    condensedFormula: 'CH3–NH2',
    family: 'nitrogen',
    grade: 12,
    functionalGroup: 'Amine bậc I (–NH2)',
    properties: 'Khí mùi khai (góp phần tạo mùi tanh cá), tan nhiều trong nước, tính base mạnh hơn NH3 (làm quỳ tím hóa xanh).',
    reactions: [
      'CH3NH2 + HCl → CH3NH3Cl (Methylammonium chloride — khói trắng)',
      '3CH3NH2 + FeCl3 + 3H2O → Fe(OH)3↓ (nâu đỏ) + 3CH3NH3Cl',
    ],
    applications: 'Tổng hợp dược phẩm, thuốc bảo vệ thực vật, dung môi hữu cơ.',
    nodes: [
      { id: 'c', x: 76, y: 75, label: 'CH3' },
      { id: 'n', x: 146, y: 75, label: 'N', accent: 'functional' },
      { id: 'h1', x: 186, y: 44, label: 'H', accent: 'muted' },
      { id: 'h2', x: 186, y: 106, label: 'H', accent: 'muted' },
    ],
    bonds: [
      { from: 'c', to: 'n', order: 1 },
      { from: 'n', to: 'h1', order: 1 },
      { from: 'n', to: 'h2', order: 1 },
    ],
  },
  {
    id: 'aniline',
    iupacName: 'Benzenamine',
    commonName: 'Aniline',
    molecularFormula: 'C6H7N',
    condensedFormula: 'C6H5–NH2',
    family: 'nitrogen',
    grade: 12,
    functionalGroup: 'Nhóm –NH2 gắn trực tiếp vòng benzene',
    properties: 'Chất lỏng không màu (dễ hóa nâu trong không khí), ít tan trong nước, tính base rất yếu (KHÔNG làm đổi màu quỳ tím).',
    reactions: [
      'C6H5NH2 + HCl → C6H5NH3Cl (tan hoàn toàn trong nước)',
      'C6H5NH2 + 3Br2 → 2,4,6-Tribromoaniline↓ (trắng) + 3HBr',
    ],
    applications: 'Nguyên liệu cốt lõi sản xuất phẩm nhuộm azo, nhựa polyurethane, dược phẩm paracetamol.',
    nodes: [
      ...ani.map((v, i) => ({ id: `a${i}`, x: v.x, y: v.y, label: '' })),
      { id: 'nh2', x: 176, y: 58, label: 'NH2', accent: 'functional' },
    ],
    bonds: [
      { from: 'a0', to: 'a1', order: 1 },
      { from: 'a1', to: 'a2', order: 1 },
      { from: 'a2', to: 'a3', order: 1 },
      { from: 'a3', to: 'a4', order: 1 },
      { from: 'a4', to: 'a5', order: 1 },
      { from: 'a5', to: 'a0', order: 1 },
      { from: 'a1', to: 'nh2', order: 1 },
    ],
    rings: [{ cx: 100, cy: 75, r: 20 }],
  },
  {
    id: 'glycine',
    iupacName: '2-Aminoethanoic acid',
    commonName: 'Glycine (Gly)',
    molecularFormula: 'C2H5O2N',
    condensedFormula: 'H2N–CH2–COOH',
    family: 'nitrogen',
    grade: 12,
    functionalGroup: '1 nhóm –NH2 + 1 nhóm –COOH (tồn tại ion lưỡng cực)',
    properties: 'Tinh thể trắng, vị ngọt, M = 75 amu, tính lưỡng tính; dung dịch trung tính (không đổi màu quỳ tím).',
    reactions: [
      'H2N–CH2–COOH + HCl → ClH3N–CH2–COOH',
      'H2N–CH2–COOH + NaOH → H2N–CH2–COONa + H2O',
    ],
    applications: 'Amino acid đơn giản nhất cấu tạo nên protein collagen, chất dẫn truyền thần kinh ức chế.',
    nodes: [
      { id: 'n', x: 38, y: 90, label: 'H2N', accent: 'hetero' },
      { id: 'c1', x: 96, y: 90, label: 'CH2' },
      { id: 'c2', x: 150, y: 90, label: 'C' },
      { id: 'o1', x: 150, y: 36, label: 'O', accent: 'functional' },
      { id: 'oh', x: 206, y: 90, label: 'OH', accent: 'functional' },
    ],
    bonds: [
      { from: 'n', to: 'c1', order: 1 },
      { from: 'c1', to: 'c2', order: 1 },
      { from: 'c2', to: 'o1', order: 2 },
      { from: 'c2', to: 'oh', order: 1 },
    ],
  },
  {
    id: 'alanine',
    iupacName: '2-Aminopropanoic acid',
    commonName: 'Alanine (Ala)',
    molecularFormula: 'C3H7O2N',
    condensedFormula: 'CH3–CH(NH2)–COOH',
    family: 'nitrogen',
    grade: 12,
    functionalGroup: 'α-Amino acid (1 –NH2, 1 –COOH)',
    properties: 'M = 89 amu, chất rắn kết tinh, không làm đổi màu quỳ tím, dễ tham gia phản ứng trùng ngưng tạo peptide.',
    reactions: [
      'CH3–CH(NH2)–COOH + NaOH → CH3–CH(NH2)–COONa + H2O',
    ],
    applications: 'Thành phần phổ biến của protein tơ tằm và cơ bắp động vật.',
    nodes: [
      { id: 'me', x: 38, y: 96, label: 'CH3' },
      { id: 'c1', x: 96, y: 96, label: 'CH' },
      { id: 'n', x: 96, y: 38, label: 'NH2', accent: 'hetero' },
      { id: 'c2', x: 152, y: 96, label: 'C' },
      { id: 'o', x: 152, y: 38, label: 'O', accent: 'functional' },
      { id: 'oh', x: 206, y: 96, label: 'OH', accent: 'functional' },
    ],
    bonds: [
      { from: 'me', to: 'c1', order: 1 },
      { from: 'c1', to: 'n', order: 1 },
      { from: 'c1', to: 'c2', order: 1 },
      { from: 'c2', to: 'o', order: 2 },
      { from: 'c2', to: 'oh', order: 1 },
    ],
  },
  {
    id: 'glutamic-acid',
    iupacName: '2-Aminopentanedioic acid',
    commonName: 'Glutamic acid (Glu)',
    molecularFormula: 'C5H9O4N',
    condensedFormula: 'HOOC–CH2–CH2–CH(NH2)–COOH',
    family: 'nitrogen',
    grade: 12,
    functionalGroup: '1 nhóm –NH2 + 2 nhóm –COOH',
    properties: 'M = 147 amu; do có 2 nhóm –COOH nên dung dịch làm quỳ tím hóa ĐỎ; phản ứng tỉ lệ 1:2 với NaOH.',
    reactions: [
      'HOOC–(CH2)2–CH(NH2)–COOH + NaOH (1:1) → Monosodium glutamate (Bột ngọt)',
    ],
    applications: 'Muối monosodium glutamate (MSG) là gia vị bột ngọt (mì chính); thuốc hỗ trợ thần kinh.',
    nodes: [
      { id: 'a1', x: 36, y: 92, label: 'HOOC', accent: 'functional' },
      { id: 'c1', x: 92, y: 66, label: 'CH2' },
      { id: 'c2', x: 136, y: 92, label: 'CH2' },
      { id: 'c3', x: 174, y: 66, label: 'CH' },
      { id: 'n', x: 174, y: 24, label: 'NH2', accent: 'hetero' },
      { id: 'a2', x: 212, y: 102, label: 'COOH', accent: 'functional' },
    ],
    bonds: [
      { from: 'a1', to: 'c1', order: 1 },
      { from: 'c1', to: 'c2', order: 1 },
      { from: 'c2', to: 'c3', order: 1 },
      { from: 'c3', to: 'n', order: 1 },
      { from: 'c3', to: 'a2', order: 1 },
    ],
  },
  {
    id: 'lysine',
    iupacName: '2,6-Diaminohexanoic acid',
    commonName: 'Lysine (Lys)',
    molecularFormula: 'C6H14O2N2',
    condensedFormula: 'H2N–(CH2)4–CH(NH2)–COOH',
    family: 'nitrogen',
    grade: 12,
    functionalGroup: '2 nhóm –NH2 + 1 nhóm –COOH',
    properties: 'M = 146 amu; có 2 nhóm –NH2 nên dung dịch làm quỳ tím hóa XANH; amino acid thiết yếu cơ thể không tự tổng hợp được.',
    reactions: [
      'H2N–(CH2)4–CH(NH2)–COOH + 2HCl → ClH3N–(CH2)4–CH(NH3Cl)–COOH',
    ],
    applications: 'Dinh dưỡng thiết yếu giúp hấp thu canxi, phát triển chiều cao và tăng cường miễn dịch.',
    nodes: [
      { id: 'n1', x: 34, y: 84, label: 'H2N', accent: 'hetero' },
      { id: 'ch', x: 94, y: 84, label: '(CH2)4' },
      { id: 'c2', x: 152, y: 84, label: 'CH' },
      { id: 'n2', x: 152, y: 32, label: 'NH2', accent: 'hetero' },
      { id: 'cooh', x: 208, y: 84, label: 'COOH', accent: 'functional' },
    ],
    bonds: [
      { from: 'n1', to: 'ch', order: 1 },
      { from: 'ch', to: 'c2', order: 1 },
      { from: 'c2', to: 'n2', order: 1 },
      { from: 'c2', to: 'cooh', order: 1 },
    ],
  },
  {
    id: 'gly-ala',
    iupacName: 'Glycylalanine (Dipeptide)',
    commonName: 'Gly–Ala',
    molecularFormula: 'C5H10O3N2',
    condensedFormula: 'H2N–CH2–CO–NH–CH(CH3)–COOH',
    family: 'nitrogen',
    grade: 12,
    functionalGroup: '1 liên kết peptide –CO–NH–',
    properties: 'Dipeptide KHÔNG có phản ứng màu biuret (chỉ từ tripeptide trở lên mới tạo phức màu tím với Cu(OH)2/OH-); dễ bị thủy phân hoàn toàn thành Gly và Ala.',
    reactions: [
      'Gly–Ala + H2O ──H+ / enzyme──▶ Gly + Ala',
      'Gly–Ala + 2NaOH ──t°──▶ Gly–Na + Ala–Na + H2O',
    ],
    applications: 'Mô hình tiêu biểu minh họa sự hình thành liên kết peptide trong chuỗi polypeptide và protein.',
    nodes: [
      { id: 'g', x: 34, y: 86, label: 'H2N-CH2' },
      { id: 'c', x: 98, y: 86, label: 'C', accent: 'functional' },
      { id: 'o', x: 98, y: 34, label: 'O', accent: 'functional' },
      { id: 'nh', x: 146, y: 86, label: 'NH', accent: 'functional' },
      { id: 'ala', x: 204, y: 86, label: 'CH(CH3)COOH' },
    ],
    bonds: [
      { from: 'g', to: 'c', order: 1 },
      { from: 'c', to: 'o', order: 2 },
      { from: 'c', to: 'nh', order: 1 },
      { from: 'nh', to: 'ala', order: 1 },
    ],
  },

  // ==================== POLYMER ====================
  {
    id: 'polyethylene',
    iupacName: 'Polyethylene',
    commonName: 'Nhựa PE',
    molecularFormula: '(C2H4)n',
    condensedFormula: '(–CH2–CH2–)n',
    family: 'polymer',
    grade: 12,
    functionalGroup: 'Polymer nhiệt dẻo mạch thẳng (trùng hợp)',
    properties: 'Chất dẻo mềm, không độc, không thấm nước, bền với acid và kiềm, dễ tái chế.',
    reactions: [
      'nCH2=CH2 ──t°, p, xt──▶ (–CH2–CH2–)n',
    ],
    applications: 'Màng bọc thực phẩm, túi nilon, chai đựng nước, ống nhựa HDPE.',
    nodes: [
      { id: 'l', x: 36, y: 75, label: '' },
      { id: 'c1', x: 88, y: 75, label: 'CH2' },
      { id: 'c2', x: 152, y: 75, label: 'CH2' },
      { id: 'r', x: 204, y: 75, label: '' },
    ],
    bonds: [
      { from: 'l', to: 'c1', order: 1 },
      { from: 'c1', to: 'c2', order: 1 },
      { from: 'c2', to: 'r', order: 1 },
    ],
    brackets: { x1: 58, x2: 182, yTop: 42, yBottom: 108, subLabel: 'n' },
  },
  {
    id: 'pvc',
    iupacName: 'Poly(vinyl chloride)',
    commonName: 'Nhựa PVC',
    molecularFormula: '(C2H3Cl)n',
    condensedFormula: '(–CH2–CHCl–)n',
    family: 'polymer',
    grade: 12,
    functionalGroup: 'Polymer trùng hợp chứa nguyên tử –Cl',
    properties: 'Cứng, bền cơ học, cách điện tốt; không đốt rác thải PVC vì sinh khí độc HCl và dioxin.',
    reactions: [
      'nCH2=CH–Cl ──t°, p, xt──▶ (–CH2–CHCl–)n',
    ],
    applications: 'Ống dẫn nước sinh hoạt, vỏ dây cáp điện, vải giả da, vật liệu xây dựng.',
    nodes: [
      { id: 'l', x: 36, y: 62, label: '' },
      { id: 'c1', x: 88, y: 62, label: 'CH2' },
      { id: 'c2', x: 150, y: 62, label: 'CH' },
      { id: 'cl', x: 150, y: 112, label: 'Cl', accent: 'functional' },
      { id: 'r', x: 204, y: 62, label: '' },
    ],
    bonds: [
      { from: 'l', to: 'c1', order: 1 },
      { from: 'c1', to: 'c2', order: 1 },
      { from: 'c2', to: 'cl', order: 1 },
      { from: 'c2', to: 'r', order: 1 },
    ],
    brackets: { x1: 58, x2: 182, yTop: 34, yBottom: 124, subLabel: 'n' },
  },
  {
    id: 'nylon-66',
    iupacName: 'Poly(hexamethylene adipamide)',
    commonName: 'Tơ Nylon-6,6',
    molecularFormula: '(C12H22O2N2)n',
    condensedFormula: '(–NH–(CH2)6–NH–CO–(CH2)4–CO–)n',
    family: 'polymer',
    grade: 12,
    functionalGroup: 'Polyamide (liên kết –CO–NH–, trùng ngưng)',
    properties: 'Dai, bền kéo, mềm mượt, ít thấm nước nhưng kém bền trong môi trường acid mạnh hoặc kiềm mạnh.',
    reactions: [
      'nH2N–(CH2)6–NH2 + nHOOC–(CH2)4–COOH ──t°──▶ Nylon-6,6 + 2nH2O',
    ],
    applications: 'Sợi dệt vải may mặc, dây dù, lưới đánh cá, dây câu, chi tiết cơ khí chịu ma sát.',
    nodes: [
      { id: 'l', x: 22, y: 78, label: '' },
      { id: 'n1', x: 56, y: 78, label: 'NH', accent: 'hetero' },
      { id: 'c6', x: 100, y: 78, label: '(CH2)6' },
      { id: 'n2', x: 142, y: 78, label: 'NH', accent: 'hetero' },
      { id: 'co', x: 186, y: 78, label: 'CO(CH2)4CO', accent: 'functional' },
      { id: 'r', x: 226, y: 78, label: '' },
    ],
    bonds: [
      { from: 'l', to: 'n1', order: 1 },
      { from: 'n1', to: 'c6', order: 1 },
      { from: 'c6', to: 'n2', order: 1 },
      { from: 'n2', to: 'co', order: 1 },
      { from: 'co', to: 'r', order: 1 },
    ],
    brackets: { x1: 36, x2: 214, yTop: 44, yBottom: 112, subLabel: 'n' },
  },
];
