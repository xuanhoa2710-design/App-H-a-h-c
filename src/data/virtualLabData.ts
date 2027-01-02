import type { GradeLevel } from '../types';
import { TEXTBOOK_EXTRA_EXPERIMENTS } from './virtualLabTextbookData';
import { EXTRA_VIRTUAL_LAB_EXPERIMENTS } from './virtualLabExtraData';
import { EXPANDED_VIRTUAL_LAB_EXPERIMENTS } from './virtualLabExpandedData';

export interface SimKnowledgeCard {
  title: string;
  tone: 'red' | 'blue' | 'emerald' | 'amber';
  lines: string[];
  highlight?: string;
}

export interface VirtualLabExperiment {
  id: string;
  tabLabel: string;
  title: string;
  diagramTitle: string;
  grade: GradeLevel;
  chapterLabel: string;
  safetyLevel: 'caution' | 'high';
  safetyWarning: string;
  primaryActionActiveLabel: string;
  primaryActionPausedLabel: string;
  defaultActive: boolean;
  knowledgeCards: SimKnowledgeCard[];
  balancedEquation: string;
  expectedEquationKeywords: string[];
  postLabQuestion: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export const GRADE_LAB_HEADERS: Record<
  GradeLevel,
  {
    heading: string;
    subtitle: string;
    programNote: string;
  }
> = {
  10: {
    heading: 'Mô Phỏng Động — Hóa Học 10 (21 Thí Nghiệm SGK)',
    subtitle:
      'Đủ 7/7 chương KNTT: Nguyên tử & Quang phổ Bohr, Bán kính – Độ âm điện, Liên kết Hydrogen & Nước đá, Cu + AgNO₃, Nhiệt lượng kế Enthalpy, Tốc độ – Van’t Hoff, Halogen – Fe + Cl₂ & Thăng hoa I₂',
    programNote: 'Hóa học 10 · Kết nối tri thức',
  },
  11: {
    heading: 'Mô Phỏng Động — Hóa Học 11 (22 Thí Nghiệm SGK)',
    subtitle:
      'Đủ 6/6 chương KNTT: Cân bằng NO₂ & Fe³⁺/SCN⁻, Chuẩn độ pH, NH₃ – Nhiệt phân NH₄Cl/NH₄HCO₃, Mưa Acid, H₂SO₄ đặc, Chiết – Chưng cất, Thế Halogen UV, Ethanol + Na, Phenol, Aldehyde + Cu(OH)₂ & Carboxylic acid',
    programNote: 'Hóa học 11 · Kết nối tri thức',
  },
  12: {
    heading: 'Mô Phỏng Động — Hóa Học 12 (23 Thí Nghiệm SGK)',
    subtitle:
      'Đủ 8/8 chương KNTT: Thủy phân Ester (H⁺ vs OH⁻), Xà phòng hóa, Cellulose + Schweizer, Methylamine – Protein, Lưu hóa Cao su, Pin Galvani – Điện phân – Mạ điện, Chuyển màu CrO₄²⁻/Cr₂O₇²⁻ & Thế phối tử Phức chất',
    programNote: 'Hóa học 12 · Kết nối tri thức',
  },
};

const BASE_VIRTUAL_LAB_EXPERIMENTS: VirtualLabExperiment[] = [
  // =========================================================================
  // HÓA HỌC 10 (5 MÔ PHỎNG ĐỘNG)
  // =========================================================================
  {
    id: 'g10-atom-model',
    tabLabel: '1. Cấu tạo nguyên tử',
    title: 'Mô hình nguyên tử & Cấu hình electron lớp vỏ',
    diagramTitle: 'Mô hình phân bố electron theo lớp (K, L, M, N)',
    grade: 10,
    chapterLabel: 'Chương 1: Cấu tạo nguyên tử',
    safetyLevel: 'caution',
    safetyWarning:
      'Mô hình Bohr minh họa sự phân bố electron theo từng lớp năng lượng (K: tối đa 2e, L: tối đa 8e, M: tối đa 18e) giúp dự đoán nhanh tính kim loại, phi kim hay khí hiếm.',
    primaryActionActiveLabel: 'Tạm dừng chuyển động',
    primaryActionPausedLabel: 'Tiếp tục chuyển động',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'HẠT NHÂN NGUYÊN TỬ',
        tone: 'red',
        lines: [
          'Gồm proton (p, điện tích +1) và neutron (n, không mang điện)',
          'Số đơn vị điện tích hạt nhân Z = số proton = số electron',
        ],
        highlight: 'Số khối A = Z + N',
      },
      {
        title: 'LỚP VỎ ELECTRON',
        tone: 'blue',
        lines: [
          'Các electron chuyển động rất nhanh quanh hạt nhân theo từng lớp năng lượng',
          'Số electron lớp ngoài cùng quyết định tính chất hóa học cơ bản',
        ],
        highlight: '1–3e: Kim loại · 5–7e: Phi kim · 8e (He: 2e): Khí hiếm',
      },
      {
        title: 'QUY TẮC OCTET',
        tone: 'emerald',
        lines: [
          'Nguyên tử có xu hướng nhường, nhận hoặc góp chung electron để đạt 8e lớp ngoài cùng bền vững',
        ],
        highlight: 'Na (2,8,1) dễ nhường 1e → Na+ · Cl (2,8,7) dễ nhận 1e → Cl-',
      },
    ],
    balancedEquation: 'Na -> Na+ + 1e',
    expectedEquationKeywords: ['Na', 'e'],
    postLabQuestion: {
      question: 'Nguyên tử Sodium (Na, Z = 11) có cấu hình electron 1s² 2s² 2p⁶ 3s¹. Số electron lớp ngoài cùng của Na là:',
      options: ['1 electron (tính kim loại điển hình)', '2 electron', '7 electron (tính phi kim)', '8 electron (khí hiếm)'],
      correctIndex: 0,
      explanation: 'Lớp ngoài cùng của Na là lớp thứ 3 (3s¹) có 1 electron nên Na rất dễ nhường 1e để đạt cấu hình bền vững của khí hiếm Ne.',
    },
  },
  {
    id: 'g10-chemical-bond',
    tabLabel: '2. Liên kết hóa học',
    title: 'Hình thành Liên kết Ion (NaCl) & Cộng hóa trị (H₂O / Cl₂)',
    diagramTitle: 'Mô phỏng sự chuyển dịch & dùng chung electron hóa trị',
    grade: 10,
    chapterLabel: 'Chương 3: Liên kết hóa học',
    safetyLevel: 'caution',
    safetyWarning:
      'Phản ứng giữa kim loại Na và khí Cl2 ngoài thực tế tỏa nhiệt rất mạnh, phát sáng chói và Cl2 là khí độc. Luôn quan sát qua mô phỏng hoặc trong tủ hút kín.',
    primaryActionActiveLabel: 'Tách nguyên tử ban đầu',
    primaryActionPausedLabel: 'Hình thành liên kết',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'LIÊN KẾT ION (NaCl)',
        tone: 'red',
        lines: [
          'Na nhường 1e cho Cl → tạo ion dương Na+ và ion âm Cl-',
          'Lực hút tĩnh điện giữa hai ion trái dấu tạo thành tinh thể NaCl bền vững',
        ],
        highlight: 'Δχ = |3,16 − 0,93| = 2,23 ≥ 1,7',
      },
      {
        title: 'CỘNG HÓA TRỊ CÓ CỰC (H2O)',
        tone: 'blue',
        lines: [
          'Nguyên tử O góp chung 2 cặp electron với 2 nguyên tử H',
          'Cặp e chung lệch về phía O (độ âm điện lớn hơn) tạo cực δ- và δ+',
        ],
        highlight: 'Δχ(O–H) = 3,44 − 2,20 = 1,24 (0,4 ≤ Δχ < 1,7)',
      },
      {
        title: 'CỘNG HÓA TRỊ KHÔNG CỰC (Cl2)',
        tone: 'emerald',
        lines: [
          'Hai nguyên tử Cl giống nhau góp chung 1 cặp electron ở chính giữa',
          'Đám mây electron phân bố đối xứng hoàn toàn',
        ],
        highlight: 'Δχ(Cl–Cl) = 0 (Không phân cực)',
      },
    ],
    balancedEquation: '2Na + Cl2 -> 2NaCl',
    expectedEquationKeywords: ['Na', 'Cl2', 'NaCl'],
    postLabQuestion: {
      question: 'Bản chất của liên kết ion trong phân tử muối ăn NaCl là gì?',
      options: [
        'Sự dùng chung cặp electron giữa Na và Cl',
        'Lực hút tĩnh điện giữa các ion mang điện tích trái dấu Na+ và Cl-',
        'Liên kết hydrogen giữa các phân tử',
        'Tương tác van der Waals yếu',
      ],
      correctIndex: 1,
      explanation: 'Khi Na nhường 1e cho Cl tạo thành cation Na+ và anion Cl-, lực hút tĩnh điện giữa hai ion trái dấu tạo nên liên kết ion.',
    },
  },
  {
    id: 'g10-reaction-rate',
    tabLabel: '3. Tốc độ phản ứng (Zn + HCl)',
    title: 'Các yếu tố ảnh hưởng tốc độ phản ứng Zn + HCl',
    diagramTitle: 'Thí nghiệm Zn + HCl & Xy-lanh đo thể tích khí H₂ sinh ra',
    grade: 10,
    chapterLabel: 'Chương 4 & 6: Oxi hóa – Khử & Tốc độ phản ứng',
    safetyLevel: 'caution',
    safetyWarning:
      'Dung dịch HCl ăn mòn da và mắt; khí H2 dễ cháy nổ khi gặp tia lửa. Thay đổi nồng độ, nhiệt độ hoặc kích thước hạt kẽm để quan sát trực tiếp sự thay đổi tần số va chạm hiệu quả.',
    primaryActionActiveLabel: 'Tạm dừng phản ứng',
    primaryActionPausedLabel: 'Bắt đầu phản ứng',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'QUÁ TRÌNH OXI HÓA – KHỬ',
        tone: 'red',
        lines: [
          'Sự oxi hóa: Zn -> Zn^2+ + 2e (Zn là chất khử)',
          'Sự khử: 2H+ + 2e -> H2↑ (H+ là chất oxi hóa)',
        ],
        highlight: 'Zn + 2HCl -> ZnCl2 + H2↑',
      },
      {
        title: 'ẢNH HƯỞNG NỒNG ĐỘ & NHIỆT ĐỘ',
        tone: 'blue',
        lines: [
          'Tăng nồng độ HCl → tăng mật độ ion H+ va chạm lên bề mặt kẽm',
          'Tăng nhiệt độ → tăng động năng phân tử và số va chạm hiệu quả',
        ],
        highlight: 'Tăng C hoặc t° → Tốc độ thoát khí H2 tăng nhanh',
      },
      {
        title: 'ẢNH HƯỞNG DIỆN TÍCH BỀ MẶT',
        tone: 'emerald',
        lines: [
          'Nghiền viên kẽm thành bột mịn làm tăng mạnh tổng diện tích tiếp xúc',
          'Cùng khối lượng Zn nhưng bột kẽm phản ứng xong nhanh hơn nhiều',
        ],
        highlight: 'Tổng thể tích H2 tối đa không đổi nếu cùng số mol',
      },
    ],
    balancedEquation: 'Zn + 2HCl -> ZnCl2 + H2↑',
    expectedEquationKeywords: ['Zn', 'HCl', 'ZnCl2', 'H2'],
    postLabQuestion: {
      question: 'Trong thí nghiệm Zn tác dụng với HCl dư, yếu tố nào KHÔNG làm tăng tốc độ thoát khí H2?',
      options: [
        'Tăng nồng độ dung dịch HCl từ 0,5 M lên 2,0 M',
        'Nghiền viên kẽm thành bột kẽm mịn',
        'Đun nóng nhẹ dung dịch lên 50 °C',
        'Pha loãng dung dịch HCl bằng nước cất',
      ],
      correctIndex: 3,
      explanation: 'Pha loãng dung dịch làm giảm nồng độ ion H+, giảm tần số va chạm hiệu quả nên tốc độ phản ứng giảm đi.',
    },
  },
  {
    id: 'g10-enthalpy',
    tabLabel: '4. Năng lượng hóa học',
    title: 'Phản ứng Tỏa nhiệt & Thu nhiệt (Biến thiên Enthalpy ΔᵣH°₂₉₈)',
    diagramTitle: 'Nhiệt lượng kế & Giản đồ biến thiên Enthalpy (ΔᵣH°₂₉₈)',
    grade: 10,
    chapterLabel: 'Chương 5: Năng lượng hóa học',
    safetyLevel: 'caution',
    safetyWarning:
      'Phản ứng tôi vôi (CaO + H2O) tỏa lượng nhiệt rất lớn có thể làm sôi nước và gây bỏng kiềm; phản ứng thu nhiệt Ba(OH)2·8H2O + NH4Cl sinh khí NH3 mùi khai.',
    primaryActionActiveLabel: 'Tạm dừng đo nhiệt',
    primaryActionPausedLabel: 'Tiến hành trộn hóa chất',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'PHẢN ỨNG TỎA NHIỆT (ΔrH^0_298 < 0)',
        tone: 'red',
        lines: [
          'Ví dụ: CaO(s) + H2O(l) -> Ca(OH)2(aq)',
          'Giải phóng nhiệt ra môi trường → nhiệt kế tăng mạnh',
        ],
        highlight: 'ΔrH^0_298 = -65,2 kJ < 0 (Năng lượng sản phẩm < chất đầu)',
      },
      {
        title: 'PHẢN ỨNG THU NHIỆT (ΔrH^0_298 > 0)',
        tone: 'blue',
        lines: [
          'Ví dụ: Ba(OH)2·8H2O + 2NH4Cl -> BaCl2 + 2NH3 + 10H2O',
          'Hấp thụ nhiệt từ môi trường → cốc lạnh buốt, nhiệt độ giảm sâu',
        ],
        highlight: 'ΔrH^0_298 > 0 (Năng lượng sản phẩm > chất đầu)',
      },
      {
        title: 'CÔNG THỨC TÍNH ΔrH^0_298',
        tone: 'emerald',
        lines: [
          'Theo nhiệt tạo thành: ΔrH^0_298 = ΣΔfH^0_298(sp) − ΣΔfH^0_298(cđ)',
          'Theo năng lượng liên kết: ΔrH^0_298 = ΣEb(cđ) − ΣEb(sp)',
        ],
        highlight: 'Phản ứng tỏa nhiệt thường dễ diễn ra thuận lợi hơn',
      },
    ],
    balancedEquation: 'CaO + H2O -> Ca(OH)2',
    expectedEquationKeywords: ['CaO', 'H2O', 'Ca(OH)2'],
    postLabQuestion: {
      question: 'Khi trộn vôi sống CaO vào nước, nhiệt độ dung dịch tăng nhanh từ 25 °C lên hơn 65 °C. Kết luận đúng là:',
      options: [
        'Phản ứng thu nhiệt, ΔrH^0_298 > 0',
        'Phản ứng tỏa nhiệt, ΔrH^0_298 < 0',
        'Phản ứng không trao đổi năng lượng, ΔrH^0_298 = 0',
        'Năng lượng của sản phẩm cao hơn chất tham gia',
      ],
      correctIndex: 1,
      explanation: 'Nhiệt độ môi trường xung quanh tăng lên chứng tỏ hệ phản ứng đã giải phóng nhiệt (phản ứng tỏa nhiệt, ΔrH^0_298 < 0).',
    },
  },
  {
    id: 'g10-halogen',
    tabLabel: '5. Tính oxi hóa Halogen',
    title: 'So sánh tính oxi hóa nhóm Halogen (Cl₂ + NaBr / NaI)',
    diagramTitle: 'Sục khí Cl₂ qua dung dịch muối halide (NaBr / NaI + Hồ tinh bột)',
    grade: 10,
    chapterLabel: 'Chương 7: Nguyên tố nhóm Halogen',
    safetyLevel: 'high',
    safetyWarning:
      'Cảnh báo an toàn mức cao: Khí Cl2 và hơi Br2 rất độc, gây tổn thương phổi và ăn mòn niêm mạc. Trong thực tế phải làm thí nghiệm trong tủ hút và có bông tẩm NaOH ở miệng ống nghiệm.',
    primaryActionActiveLabel: 'Khóa van khí Cl₂',
    primaryActionPausedLabel: 'Mở van sục khí Cl₂',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'SỤC Cl2 VÀO DUNG DỊCH NaBr',
        tone: 'amber',
        lines: [
          'Cl2 oxi hóa ion Br- thành Br2 hòa tan trong nước',
          'Dung dịch chuyển dần từ không màu sang vàng cam / nâu đỏ',
        ],
        highlight: 'Cl2 + 2NaBr -> 2NaCl + Br2',
      },
      {
        title: 'SỤC Cl2 VÀO NaI + HỒ TINH BỘT',
        tone: 'blue',
        lines: [
          'Cl2 đẩy I2 ra khỏi muối iodide rất nhanh',
          'I2 gặp hồ tinh bột tạo phức màu xanh tím đặc trưng',
        ],
        highlight: 'Cl2 + 2NaI -> 2NaCl + I2',
      },
      {
        title: 'QUY LUẬT TÍNH OXI HÓA NHÓM VIIA',
        tone: 'emerald',
        lines: [
          'Đi từ F2 đến I2: bán kính nguyên tử tăng, khả năng hút electron giảm',
          'Halogen đứng trước đẩy được halogen đứng sau khỏi dung dịch muối (trừ F2)',
        ],
        highlight: 'Tính oxi hóa giảm dần: F2 > Cl2 > Br2 > I2',
      },
    ],
    balancedEquation: 'Cl2 + 2NaBr -> 2NaCl + Br2',
    expectedEquationKeywords: ['Cl2', 'NaBr', 'Br2'],
    postLabQuestion: {
      question: 'Sục khí Cl2 vào dung dịch NaI có pha vài giọt hồ tinh bột, hiện tượng quan sát được là:',
      options: [
        'Không có hiện tượng gì xảy ra',
        'Dung dịch chuyển sang màu xanh tím đậm do sinh ra I2',
        'Xuất hiện kết tủa trắng bạc',
        'Dung dịch mất màu hoàn toàn',
      ],
      correctIndex: 1,
      explanation: 'Cl2 có tính oxi hóa mạnh hơn I2 nên đẩy I2 ra khỏi NaI; I2 tự do tạo phức hấp phụ màu xanh tím đặc trưng với hồ tinh bột.',
    },
  },
  {
    id: 'g10-alkali-water',
    tabLabel: '6. Kim loại kiềm + H₂O',
    title: 'So sánh tính kim loại nhóm IA: Na và K tác dụng với nước',
    diagramTitle: 'Thả mẩu kim loại kiềm (Na / K) vào chậu nước có pha Phenolphthalein',
    grade: 10,
    chapterLabel: 'Chương 2: Bảng tuần hoàn các nguyên tố hóa học',
    safetyLevel: 'high',
    safetyWarning:
      'Cảnh báo an toàn mức cao: Kim loại Na, K phản ứng mãnh liệt với nước, tỏa nhiệt lớn làm bốc cháy khí H2 (đặc biệt K có thể nổ nhẹ). Trong phòng thí nghiệm chỉ cắt mẩu nhỏ bằng hạt đậu xanh và đứng sau tấm kính chắn.',
    primaryActionActiveLabel: 'Tạm dừng phản ứng',
    primaryActionPausedLabel: 'Thả kim loại vào nước',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'PHẢN ỨNG CỦA SODIUM (Na) VỚI NƯỚC',
        tone: 'blue',
        lines: [
          'Mẩu Na nóng chảy thành giọt tròn trắng bạc, chạy nhanh trên mặt nước và sủi bọt H2 mạnh',
          'Dung dịch hóa hồng đậm do tạo môi trường base mạnh (NaOH)',
        ],
        highlight: '2Na + 2H2O -> 2NaOH + H2↑',
      },
      {
        title: 'PHẢN ỨNG CỦA POTASSIUM (K) VỚI NƯỚC',
        tone: 'red',
        lines: [
          'Phản ứng mãnh liệt hơn Na rất nhiều, khí H2 sinh ra tự bốc cháy kèm ngọn lửa màu tím hoa cà đặc trưng của K',
        ],
        highlight: '2K + 2H2O -> 2KOH + H2↑ (cháy tím)',
      },
      {
        title: 'XU HƯỚNG BIẾN ĐỔI TRONG NHÓM IA',
        tone: 'emerald',
        lines: [
          'Từ trên xuống dưới (Li → Na → K), bán kính nguyên tử tăng, năng lượng ion hóa giảm',
          'Khả năng nhường 1e lớp ngoài cùng tăng dần → Tính kim loại tăng mạnh',
        ],
        highlight: 'Mức độ phản ứng với H2O: Li < Na < K',
      },
    ],
    balancedEquation: '2Na + 2H2O -> 2NaOH + H2↑',
    expectedEquationKeywords: ['Na', 'H2O', 'NaOH', 'H2'],
    postLabQuestion: {
      question: 'Khi thả mẩu Na và mẩu K cùng kích thước vào hai cốc nước có pha phenolphthalein, hiện tượng khác biệt rõ nhất chứng tỏ K hoạt động mạnh hơn Na là:',
      options: [
        'K chìm xuống đáy cốc còn Na nổi',
        'K phản ứng mãnh liệt hơn và tự bốc cháy với ngọn lửa màu tím hoa cà',
        'Dung dịch chứa K không chuyển màu hồng',
        'Na sinh ra khí O2 còn K sinh ra khí H2',
      ],
      correctIndex: 1,
      explanation: 'K có bán kính nguyên tử lớn hơn Na nên dễ nhường 1e hơn; phản ứng tỏa nhiệt mạnh đủ đốt cháy khí H2 sinh ra với ngọn lửa màu tím đặc trưng của ion K+.',
    },
  },
  {
    id: 'g10-halide-h2so4',
    tabLabel: '7. Muối Halide + H₂SO₄ đặc',
    title: 'So sánh tính khử của ion Halide (Cl⁻, Br⁻, I⁻) với H₂SO₄ đặc',
    diagramTitle: 'Tác dụng của H₂SO₄ đặc với tinh thể NaCl, NaBr và NaI',
    grade: 10,
    chapterLabel: 'Chương 7: Hydrogen halide và Muối halide',
    safetyLevel: 'high',
    safetyWarning:
      'H2SO4 đặc gây bỏng sâu; các khí sinh ra (HCl, SO2, hơi Br2, I2 và đặc biệt khí H2S) rất độc và có mùi khó chịu. Thí nghiệm thực tế bắt buộc làm trong tủ hút kín.',
    primaryActionActiveLabel: 'Ngừng nhỏ H₂SO₄ đặc',
    primaryActionPausedLabel: 'Nhỏ H₂SO₄ đặc vào muối',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'NaCl + H2SO4 ĐẶC (KHÔNG OXI HÓA – KHỬ)',
        tone: 'blue',
        lines: [
          'Ion Cl- có tính khử quá yếu, không khử được H2SO4 đặc',
          'Chỉ xảy ra phản ứng trao đổi sinh khí HCl bốc khói trắng trong không khí ẩm',
        ],
        highlight: 'NaCl + H2SO4(đặc) ->(t°) NaHSO4 + HCl↑',
      },
      {
        title: 'NaBr + H2SO4 ĐẶC (KHỬ S+6 → S+4)',
        tone: 'amber',
        lines: [
          'Ion Br- khử được H2SO4 đặc tạo khí SO2 mùi hắc và hơi Br2 màu nâu đỏ',
        ],
        highlight: '2NaBr + 2H2SO4(đặc) -> Na2SO4 + Br2↑ + SO2↑ + 2H2O',
      },
      {
        title: 'NaI + H2SO4 ĐẶC (KHỬ MẠNH S+6 → S-2)',
        tone: 'red',
        lines: [
          'Ion I- có tính khử rất mạnh, khử H2SO4 đặc xuống tận khí H2S (mùi trứng thối) và tạo hơi I2 màu tím thẫm',
        ],
        highlight: 'Tính khử tăng dần: Cl- < Br- < I-',
      },
    ],
    balancedEquation: '2NaBr + 2H2SO4 -> Na2SO4 + Br2 + SO2 + 2H2O',
    expectedEquationKeywords: ['NaBr', 'H2SO4', 'Br2', 'SO2'],
    postLabQuestion: {
      question: 'Vì sao có thể điều chế khí HCl bằng cách cho NaCl rắn tác dụng với H2SO4 đặc, nhưng KHÔNG thể dùng cách này để điều chế HBr hay HI tinh khiết?',
      options: [
        'Vì NaBr và NaI không phản ứng với H2SO4 đặc',
        'Vì HBr và HI có tính khử mạnh, bị H2SO4 đặc oxi hóa tiếp thành Br2 và I2',
        'Vì HBr và HI là chất rắn ở điều kiện thường',
        'Vì NaCl rẻ hơn nhiều',
      ],
      correctIndex: 1,
      explanation: 'Ion Br- và I- có tính khử mạnh nên khử H2SO4 đặc thành SO2, S hoặc H2S, đồng thời bản thân bị oxi hóa thành Br2 và I2.',
    },
  },
  {
    id: 'g10-halide-agno3',
    tabLabel: '8. Nhận biết Halide (AgNO₃)',
    title: 'Nhận biết các ion Halide (F⁻, Cl⁻, Br⁻, I⁻) bằng dung dịch AgNO₃',
    diagramTitle: 'Nhỏ đồng thời dung dịch AgNO₃ vào 4 ống nghiệm NaF, NaCl, NaBr, NaI',
    grade: 10,
    chapterLabel: 'Chương 7: Hydrogen halide và Muối halide',
    safetyLevel: 'caution',
    safetyWarning:
      'Dung dịch AgNO3 dễ để lại vết đen trên da khi tiếp xúc ánh sáng do tạo bạc kim loại. Tránh để dung dịch dính tay và thu gom muối bạc vào bình thải riêng.',
    primaryActionActiveLabel: 'Tạm dừng nhỏ giọt',
    primaryActionPausedLabel: 'Nhỏ AgNO₃ vào 4 ống',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'ỐNG 1 (NaF) & ỐNG 2 (NaCl)',
        tone: 'blue',
        lines: [
          'NaF + AgNO3: Không có kết tủa (vì AgF tan tốt trong nước)',
          'NaCl + AgNO3 -> AgCl↓ (kết tủa trắng) + NaNO3',
        ],
      },
      {
        title: 'ỐNG 3 (NaBr) & ỐNG 4 (NaI)',
        tone: 'amber',
        lines: [
          'NaBr + AgNO3 -> AgBr↓ (kết tủa vàng nhạt) + NaNO3',
          'NaI + AgNO3 -> AgI↓ (kết tủa vàng đậm) + NaNO3',
        ],
      },
      {
        title: 'PHƯƠNG TRÌNH ION RÚT GỌN & ĐỘ TAN',
        tone: 'emerald',
        lines: [
          'Ag+ + X- -> AgX↓ (với X = Cl, Br, I)',
          'Độ tan giảm dần và màu đậm dần từ AgCl (trắng) → AgBr (vàng nhạt) → AgI (vàng đậm)',
        ],
        highlight: 'Các kết tủa AgCl, AgBr, AgI đều không tan trong HNO3 loãng',
      },
    ],
    balancedEquation: 'Ag+ + Cl- -> AgCl↓',
    expectedEquationKeywords: ['Ag', 'Cl', 'AgCl'],
    postLabQuestion: {
      question: 'Khi nhỏ dung dịch AgNO3 vào 4 dung dịch NaF, NaCl, NaBr, NaI riêng biệt, dung dịch nào KHÔNG xuất hiện kết tủa?',
      options: ['Dung dịch NaF', 'Dung dịch NaCl', 'Dung dịch NaBr', 'Dung dịch NaI'],
      correctIndex: 0,
      explanation: 'Silver fluoride (AgF) là muối tan tốt trong nước nên không tạo kết tủa; AgCl (trắng), AgBr (vàng nhạt), AgI (vàng đậm) đều ít tan.',
    },
  },
  {
    id: 'g10-redox-kmno4',
    tabLabel: '9. Oxi hóa – Khử (KMnO₄)',
    title: 'Phản ứng Oxi hóa – Khử: KMnO₄ tác dụng với FeSO₄ trong H₂SO₄',
    diagramTitle: 'Nhỏ dung dịch KMnO₄ tím vào dung dịch FeSO₄ đã acid hóa bằng H₂SO₄ loãng',
    grade: 10,
    chapterLabel: 'Chương 4: Phản ứng oxi hóa – khử',
    safetyLevel: 'caution',
    safetyWarning:
      'KMnO4 là chất oxi hóa mạnh dễ gây ố nâu trên da và quần áo; H2SO4 loãng gây kích ứng mắt. Luôn đeo kính bảo hộ khi thực hành chuẩn độ oxi hóa – khử.',
    primaryActionActiveLabel: 'Ngừng nhỏ KMnO₄',
    primaryActionPausedLabel: 'Nhỏ KMnO₄ vào FeSO₄',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'QUÁ TRÌNH OXI HÓA & QUÁ TRÌNH KHỬ',
        tone: 'red',
        lines: [
          'Chất khử Fe^2+: Fe^2+ -> Fe^3+ + 1e (×5)',
          'Chất oxi hóa MnO4-: MnO4- + 8H+ + 5e -> Mn^2+ + 4H2O (×1)',
        ],
        highlight: 'Tỉ lệ mol trao đổi electron: n(Fe^2+) : n(MnO4-) = 5 : 1',
      },
      {
        title: 'HIỆN TƯỢNG ĐỔI MÀU TRỰC QUAN',
        tone: 'blue',
        lines: [
          'Màu tím đậm của KMnO4 mất màu ngay lập tức khi nhỏ vào FeSO4',
          'Dung dịch chuyển từ xanh lục rất nhạt sang vàng nhạt (Fe^3+); khi dư 1 giọt KMnO4 dung dịch chuyển hồng tím bền',
        ],
      },
      {
        title: 'PHƯƠNG TRÌNH HÓA HỌC CÂN BẰNG',
        tone: 'emerald',
        lines: [
          '10FeSO4 + 2KMnO4 + 8H2SO4 -> 5Fe2(SO4)3 + K2SO4 + 2MnSO4 + 8H2O',
        ],
        highlight: 'Ứng dụng: Chuẩn độ xác định nồng độ muối Fe(II) không cần chất chỉ thị',
      },
    ],
    balancedEquation: '10FeSO4 + 2KMnO4 + 8H2SO4 -> 5Fe2(SO4)3 + K2SO4 + 2MnSO4 + 8H2O',
    expectedEquationKeywords: ['FeSO4', 'KMnO4', 'Fe2(SO4)3', 'MnSO4'],
    postLabQuestion: {
      question: 'Trong phản ứng giữa FeSO4 và KMnO4 trong môi trường H2SO4 loãng, vai trò của ion Fe^2+ và MnO4- lần lượt là:',
      options: [
        'Chất oxi hóa và chất khử',
        'Chất khử (nhường 1e) và chất oxi hóa (nhận 5e)',
        'Cả hai đều là chất xúc tác',
        'Acid và base theo Brønsted – Lowry',
      ],
      correctIndex: 1,
      explanation: 'Fe(+2) tăng lên Fe(+3) nên Fe^2+ là chất khử; Mn(+7) trong MnO4- giảm xuống Mn(+2) nên MnO4- là chất oxi hóa.',
    },
  },

  // =========================================================================
  // HÓA HỌC 11 (5 MÔ PHỎNG ĐỘNG)
  // =========================================================================
  {
    id: 'g11-equilibrium',
    tabLabel: '1. Cân bằng NO₂ ⇌ N₂O₄',
    title: 'Chuyển dịch cân bằng hóa học theo nhiệt độ & áp suất',
    diagramTitle: 'Hệ cân bằng kín: 2NO₂ (nâu đỏ) ⇌ N₂O₄ (không màu)',
    grade: 11,
    chapterLabel: 'Chương 1: Cân bằng hóa học',
    safetyLevel: 'high',
    safetyWarning:
      'Khí NO2 màu nâu đỏ rất độc và có tính oxi hóa mạnh; thí nghiệm thực tế luôn sử dụng ống thủy tinh hàn kín chứa hỗn hợp khí NO2/N2O4 ngâm trong cốc nước đá hoặc nước nóng.',
    primaryActionActiveLabel: 'Tạm dừng phân tử',
    primaryActionPausedLabel: 'Tiếp tục mô phỏng',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'TÁC ĐỘNG CỦA NHIỆT ĐỘ',
        tone: 'red',
        lines: [
          'Chiều thuận tỏa nhiệt (ΔrH^0_298 = -58 kJ < 0)',
          'Đun nóng (80 °C) → chuyển dịch chiều nghịch → màu nâu đỏ đậm lên',
          'Làm lạnh (0 °C) → chuyển dịch chiều thuận → màu nhạt hẳn',
        ],
        highlight: 'Tăng t° → chiều thu nhiệt · Giảm t° → chiều tỏa nhiệt',
      },
      {
        title: 'TÁC ĐỘNG CỦA ÁP SUẤT (NÉN PISTON)',
        tone: 'blue',
        lines: [
          'Vế trái có 2 mol khí (2NO2), vế phải có 1 mol khí (N2O4)',
          'Tăng áp suất (nén thể tích) → chuyển dịch về phía giảm số mol khí (chiều thuận)',
        ],
        highlight: '2 mol khí NO2 ⇌ 1 mol khí N2O4',
      },
      {
        title: 'NGUYÊN LÍ LE CHATELIER',
        tone: 'emerald',
        lines: [
          'Hệ cân bằng khi chịu tác động từ bên ngoài (C, t°, P) sẽ tự chuyển dịch theo chiều làm giảm tác động đó',
        ],
        highlight: 'KC chỉ phụ thuộc vào nhiệt độ, không phụ thuộc nồng độ/áp suất',
      },
    ],
    balancedEquation: '2NO2 <-> N2O4',
    expectedEquationKeywords: ['NO2', 'N2O4'],
    postLabQuestion: {
      question: 'Cho cân bằng: 2NO2 (nâu đỏ) ⇌ N2O4 (không màu), ΔrH^0_298 = -58 kJ. Khi ngâm bình khí vào cốc nước đá (0 °C), màu khí thay đổi thế nào?',
      options: [
        'Đậm màu nâu đỏ hơn do tạo thêm NO2',
        'Nhạt màu dần vì cân bằng chuyển dịch theo chiều thuận (tỏa nhiệt) tạo N2O4',
        'Chuyển sang màu xanh lam',
        'Không thay đổi màu sắc',
      ],
      correctIndex: 1,
      explanation: 'Giảm nhiệt độ làm cân bằng chuyển dịch theo chiều tỏa nhiệt (chiều thuận), nồng độ khí NO2 nâu đỏ giảm nên màu nhạt dần.',
    },
  },
  {
    id: 'g11-titration',
    tabLabel: '2. Chuẩn độ Acid – Base',
    title: 'Chuẩn độ dung dịch HCl bằng dung dịch chuẩn NaOH 0,10 M',
    diagramTitle: 'Hệ Burette chuẩn độ 10,0 mL HCl bằng NaOH 0,10 M (Chỉ thị Phenolphthalein)',
    grade: 11,
    chapterLabel: 'Chương 1: Cân bằng trong dung dịch nước',
    safetyLevel: 'caution',
    safetyWarning:
      'Dung dịch NaOH và HCl gây ăn mòn da, mắt. Khi chuẩn độ thực tế cần xoay khóa burette chậm dần gần điểm tương đương để bắt chính xác giọt đổi màu hồng nhạt bền 30 giây.',
    primaryActionActiveLabel: 'Khóa van Burette',
    primaryActionPausedLabel: 'Mở van nhỏ tự động',
    defaultActive: false,
    knowledgeCards: [
      {
        title: 'PHẢN ỨNG TRUNG HÒA',
        tone: 'blue',
        lines: [
          'HCl + NaOH -> NaCl + H2O',
          'Bản chất ion rút gọn: H+ + OH- -> H2O',
        ],
        highlight: 'Tại điểm tương đương: n(HCl) = n(NaOH), pH = 7,00',
      },
      {
        title: 'CHỈ THỊ PHENOLPHTHALEIN',
        tone: 'red',
        lines: [
          'Môi trường acid & trung tính (pH < 8,2): Không màu',
          'Vừa dư 1 giọt NaOH (pH ≥ 8,2): Chuyển màu hồng nhạt bền',
        ],
        highlight: 'Bước nhảy pH rất dốc quanh V(NaOH) = 10,0 mL',
      },
      {
        title: 'CÔNG THỨC TÍNH NỒNG ĐỘ',
        tone: 'emerald',
        lines: [
          'CM(HCl) × V(HCl) = CM(NaOH) × V(NaOH)',
          'Với V(HCl) = 10,0 mL và V(NaOH) = 10,0 mL (0,10 M)',
        ],
        highlight: 'CM(HCl) = (0,10 × 10,0) / 10,0 = 0,10 M',
      },
    ],
    balancedEquation: 'HCl + NaOH -> NaCl + H2O',
    expectedEquationKeywords: ['HCl', 'NaOH', 'NaCl'],
    postLabQuestion: {
      question: 'Chuẩn độ 10,0 mL dung dịch HCl cần vừa đủ 12,5 mL dung dịch chuẩn NaOH 0,10 M. Nồng độ mol của dung dịch HCl là:',
      options: ['0,080 M', '0,100 M', '0,125 M', '0,250 M'],
      correctIndex: 2,
      explanation: 'Áp dụng n(HCl) = n(NaOH) ⇒ CM(HCl) = (0,10 × 12,5) / 10,0 = 0,125 M.',
    },
  },
  {
    id: 'g11-ammonia',
    tabLabel: '3. Điều chế & thử NH₃',
    title: 'Điều chế khí Ammonia (NH₃) và thử tính base bằng quỳ tím ẩm',
    diagramTitle: 'Đun nóng NH₄Cl + NaOH và thử khí NH₃ bay lên với giấy quỳ tím ẩm',
    grade: 11,
    chapterLabel: 'Chương 2: Nitrogen – Sulfur',
    safetyLevel: 'high',
    safetyWarning:
      'Khí NH3 có mùi khai nồng, gây kích ứng mắt và đường hô hấp. Khi đun nóng ống nghiệm phải kẹp nghiêng miệng ống về phía không có người và tiến hành trong tủ hút.',
    primaryActionActiveLabel: 'Tắt đèn cồn',
    primaryActionPausedLabel: 'Bật đèn cồn đun nóng',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'PHẢN ỨNG ĐIỀU CHẾ NH3',
        tone: 'red',
        lines: [
          'Muối ammonium tác dụng với dung dịch kiềm khi đun nóng giải phóng khí NH3',
          'Phương trình ion: NH4+ + OH- ->(t°) NH3↑ + H2O',
        ],
        highlight: 'NH4Cl + NaOH ->(t°) NaCl + NH3↑ + H2O',
      },
      {
        title: 'TÍNH BASE YẾU CỦA AMMONIA',
        tone: 'blue',
        lines: [
          'Khí NH3 nhẹ hơn không khí (M = 17 < 29), bay lên gặp giấy quỳ tím ẩm',
          'NH3 tan trong lớp nước trên giấy ẩm sinh ion OH- làm quỳ hóa xanh',
        ],
        highlight: 'NH3 + H2O ⇌ NH4+ + OH-',
      },
      {
        title: 'CÁCH THU KHÍ NH3',
        tone: 'emerald',
        lines: [
          'Do NH3 tan rất mạnh trong nước (~800 L khí / 1 L nước ở 20 °C)',
          'Thu khí NH3 bằng phương pháp đẩy không khí úp ngược bình thu',
        ],
        highlight: 'Giấy quỳ khô không đổi màu vì chưa tạo ion OH-',
      },
    ],
    balancedEquation: 'NH4Cl + NaOH ->(t°) NaCl + NH3↑ + H2O',
    expectedEquationKeywords: ['NH4Cl', 'NaOH', 'NH3'],
    postLabQuestion: {
      question: 'Vì sao khi nhận biết khí NH3 thoát ra phải dùng giấy quỳ tím ẨM chứ không dùng giấy quỳ khô?',
      options: [
        'Vì giấy ẩm chịu nhiệt tốt hơn giấy khô',
        'Vì NH3 tan trong nước trên giấy ẩm tạo ion OH- mới làm quỳ tím hóa xanh',
        'Vì NH3 chỉ phản ứng với thuốc nhuộm khi có lửa',
        'Vì giấy khô hấp thụ hoàn toàn khí NH3',
      ],
      correctIndex: 1,
      explanation: 'Trong nước, NH3 nhận proton H+ theo cân bằng NH3 + H2O ⇌ NH4+ + OH-; chính ion OH- tạo môi trường base làm quỳ tím hóa xanh.',
    },
  },
  {
    id: 'g11-ethylene-br2',
    tabLabel: '4. Ethylene + Nước Br₂',
    title: 'Phản ứng cộng Bromine vào Ethylene (C₂H₄ + Br₂)',
    diagramTitle: 'Sục khí Ethylene (C₂H₄) vào dung dịch nước Bromine màu nâu cam',
    grade: 11,
    chapterLabel: 'Chương 4: Hydrocarbon (Alkene)',
    safetyLevel: 'high',
    safetyWarning:
      'Nước bromine bay hơi độc và gây bỏng da; khí ethylene dễ cháy. Trong phòng thí nghiệm chỉ sử dụng nước Br2 loãng và tránh xa nguồn lửa hở.',
    primaryActionActiveLabel: 'Khóa dòng khí C₂H₄',
    primaryActionPausedLabel: 'Sục khí C₂H₄ vào Br₂',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'PHÁ VỠ LIÊN KẾT π KÉM BỀN',
        tone: 'amber',
        lines: [
          'Phân tử CH2=CH2 có 1 liên kết σ bền và 1 liên kết π kém bền',
          'Liên kết π dễ bị đứt ra để cộng 2 nguyên tử Br vào hai carbon nối đôi',
        ],
        highlight: 'CH2=CH2 + Br2 -> CH2Br-CH2Br (1,2-dibromoethane)',
      },
      {
        title: 'HIỆN TƯỢNG NHẬN BIẾT ALKENE',
        tone: 'blue',
        lines: [
          'Dung dịch nước bromine mất màu vàng cam/nâu đỏ nhanh chóng',
          'Sản phẩm 1,2-dibromoethane là chất lỏng không màu, không tan lắng nhẹ',
        ],
        highlight: 'Phản ứng đặc trưng phân biệt Alkene với Alkane',
      },
      {
        title: 'SO SÁNH VỚI ALKANE (CH4 / C2H6)',
        tone: 'emerald',
        lines: [
          'Alkane chỉ có liên kết đơn σ bền vững nên KHÔNG làm mất màu nước Br2 ở điều kiện thường',
        ],
        highlight: 'Sục CH4 vào nước Br2: Màu nâu cam giữ nguyên',
      },
    ],
    balancedEquation: 'C2H4 + Br2 -> C2H4Br2',
    expectedEquationKeywords: ['C2H4', 'Br2', 'C2H4Br2'],
    postLabQuestion: {
      question: 'Thuốc thử đơn giản nhất để phân biệt khí ethane (C2H6) và khí ethylene (C2H4) ở điều kiện thường là:',
      options: [
        'Dung dịch nước vôi trong Ca(OH)2',
        'Dung dịch nước bromine (Br2)',
        'Giấy quỳ tím ẩm',
        'Dung dịch NaCl bão hòa',
      ],
      correctIndex: 1,
      explanation: 'Ethylene có liên kết đôi C=C nên làm mất màu dung dịch nước bromine ngay ở điều kiện thường, còn ethane không phản ứng.',
    },
  },
  {
    id: 'g11-silver-mirror',
    tabLabel: '5. Tráng bạc Aldehyde',
    title: 'Phản ứng tráng bạc của Ethanal với thuốc thử Tollens',
    diagramTitle: 'Đun cách thủy ống nghiệm chứa CH₃CHO + [Ag(NH₃)₂]OH ở 65 °C',
    grade: 11,
    chapterLabel: 'Chương 6: Hợp chất Carbonyl',
    safetyLevel: 'caution',
    safetyWarning:
      'Thuốc thử Tollens cần pha mới ngay trước thí nghiệm và rửa sạch ngay sau khi xong (không để lưu lâu vì có thể tạo bạc nitride dễ nổ). Đun cách thủy nhẹ, không lắc mạnh để lớp bạc bám đều thành gương.',
    primaryActionActiveLabel: 'Tắt bếp cách thủy',
    primaryActionPausedLabel: 'Đun cách thủy (65 °C)',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'CƠ CHẾ KHỬ ION BẠC (Ag+)',
        tone: 'blue',
        lines: [
          'Nhóm chức aldehyde (-CHO) có tính khử mạnh, khử Ag+ trong phức Tollens về kim loại Ag',
          'Bản thân -CHO bị oxi hóa thành muối ammonium của carboxylic acid',
        ],
        highlight: '1 nhóm -CHO tạo ra 2 nguyên tử Ag↓ (tỉ lệ 1 : 2)',
      },
      {
        title: 'PHƯƠNG TRÌNH HÓA HỌC',
        tone: 'emerald',
        lines: [
          'CH3CHO + 2[Ag(NH3)2]OH ->(t°) CH3COONH4 + 2Ag↓ + 3NH3 + H2O',
        ],
        highlight: 'Lớp kim loại Ag sáng bóng bám đều thành ống nghiệm',
      },
      {
        title: 'PHÂN BIỆT ALDEHYDE & KETONE',
        tone: 'amber',
        lines: [
          'Aldehyde (R–CHO) cho phản ứng tráng bạc rõ rệt với thuốc thử Tollens',
          'Ketone (R–CO–R′ như acetone) KHÔNG tham gia phản ứng tráng bạc',
        ],
        highlight: 'Ứng dụng công nghiệp: Tráng gương soi, ruột phích giữ nhiệt',
      },
    ],
    balancedEquation: 'CH3CHO + 2[Ag(NH3)2]OH ->(t°) CH3COONH4 + 2Ag↓ + 3NH3 + H2O',
    expectedEquationKeywords: ['CH3CHO', 'Ag'],
    postLabQuestion: {
      question: 'Đun nóng 0,1 mol ethanal (CH3CHO) với lượng dư thuốc thử Tollens thu được tối đa bao nhiêu mol Ag?',
      options: ['0,1 mol Ag', '0,2 mol Ag', '0,3 mol Ag', '0,4 mol Ag'],
      correctIndex: 1,
      explanation: 'Ethanal có 1 nhóm -CHO nên theo tỉ lệ 1 mol CH3CHO tạo ra 2 mol Ag ⇒ 0,1 mol tạo 0,2 mol Ag.',
    },
  },
  {
    id: 'g11-h2so4-conc',
    tabLabel: '6. H₂SO₄ đặc (Đường / Cu)',
    title: 'Tính háo nước & Tính oxi hóa mạnh của Sulfuric acid đặc',
    diagramTitle: 'Phản ứng đặc trưng của H₂SO₄ đặc với Đường mía (C₁₂H₂₂O₁₁) hoặc Đồng (Cu)',
    grade: 11,
    chapterLabel: 'Chương 2: Nitrogen – Sulfur (Sulfuric acid)',
    safetyLevel: 'high',
    safetyWarning:
      'Cảnh báo an toàn mức cao: H2SO4 đặc cực kỳ háo nước, gây bỏng hóa chất nghiêm trọng ngay khi tiếp xúc; khí SO2 sinh ra mùi xốc rất độc. Tuyệt đối không đổ nước vào acid đặc (chỉ rót từ từ acid vào nước).',
    primaryActionActiveLabel: 'Tạm dừng phản ứng',
    primaryActionPausedLabel: 'Tiến hành phản ứng',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'TÍNH HÁO NƯỚC (H2SO4 ĐẶC + ĐƯỜNG MÍA)',
        tone: 'amber',
        lines: [
          'C12H22O11 ->(H2SO4 đặc) 12C + 11H2O (than hóa đường trắng thành khối đen)',
          'Một phần C bị H2SO4 đặc oxi hóa tiếp sinh CO2↑ và SO2↑ đẩy cột than xốp dâng cao',
        ],
        highlight: 'C + 2H2SO4(đặc) -> CO2↑ + 2SO2↑ + 2H2O',
      },
      {
        title: 'TÍNH OXI HÓA MẠNH (Cu + H2SO4 ĐẶC, NÓNG)',
        tone: 'blue',
        lines: [
          'Cu đứng sau H nên KHÔNG tác dụng với H2SO4 loãng',
          'Với H2SO4 đặc, nóng: Cu tan tạo dung dịch xanh lam CuSO4 và sủi bọt khí SO2↑ mùi hắc',
        ],
        highlight: 'Cu + 2H2SO4(đặc) ->(t°) CuSO4 + SO2↑ + 2H2O',
      },
      {
        title: 'LƯU Ý THỤ ĐỘNG HÓA KIM LOẠI',
        tone: 'red',
        lines: [
          'Các kim loại Al, Fe, Cr bị thụ động hóa trong H2SO4 đặc, nguội (tạo màng oxide bảo vệ)',
        ],
        highlight: 'Nhờ đó có thể dùng bồn thép để đựng và vận chuyển H2SO4 đặc, nguội',
      },
    ],
    balancedEquation: 'Cu + 2H2SO4 -> CuSO4 + SO2↑ + 2H2O',
    expectedEquationKeywords: ['Cu', 'H2SO4', 'CuSO4', 'SO2'],
    postLabQuestion: {
      question: 'Hiện tượng khối than đen xốp dâng trào khỏi cốc khi rót H2SO4 đặc vào đường saccharose chứng minh tính chất nào của H2SO4 đặc?',
      options: [
        'Chỉ có tính acid yếu',
        'Tính háo nước mạnh (than hóa) kết hợp tính oxi hóa mạnh (sinh khí CO2, SO2 đẩy bọt than)',
        'Tính khử mạnh',
        'Tính base lưỡng tính',
      ],
      correctIndex: 1,
      explanation: 'H2SO4 đặc rút nước từ C12H22O11 tạo C đen, đồng thời oxi hóa một phần C tạo hỗn hợp khí CO2 và SO2 làm khối than phồng xốp dâng cao.',
    },
  },
  {
    id: 'g11-alkyne-agno3',
    tabLabel: '7. Alkyne + AgNO₃/NH₃',
    title: 'Phản ứng thế ion kim loại của Alk-1-yne (C₂H₂ + AgNO₃/NH₃)',
    diagramTitle: 'Sục khí Acetylene (HC≡CH) vào dung dịch AgNO₃ trong NH₃',
    grade: 11,
    chapterLabel: 'Chương 4: Hydrocarbon (Alkyne)',
    safetyLevel: 'high',
    safetyWarning:
      'Kết tủa bạc acetylide (Ag2C2) màu vàng nhạt khi khô dễ phát nổ do va đập hoặc nhiệt; sau thí nghiệm thực tế phải phá hủy ngay bằng dung dịch HCl loãng.',
    primaryActionActiveLabel: 'Khóa van khí',
    primaryActionPausedLabel: 'Sục khí vào AgNO₃/NH₃',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'TÍNH LINH ĐỘNG CỦA H ĐẦU MẠCH (≡C–H)',
        tone: 'amber',
        lines: [
          'Nguyên tử H liên kết trực tiếp với carbon nối ba (–C≡CH) phân cực mạnh hơn alkane/alkene',
          'H linh động dễ bị thay thế bởi ion Ag+ trong dung dịch AgNO3/NH3',
        ],
        highlight: 'HC≡CH + 2[Ag(NH3)2]OH -> Ag–C≡C–Ag↓ (vàng nhạt) + 4NH3 + 2H2O',
      },
      {
        title: 'PHÂN BIỆT ALK-1-YNE VỚI ALKENE & ALK-2-YNE',
        tone: 'blue',
        lines: [
          'Acetylene (C2H2) và propyne (CH3–C≡CH): Tạo ngay kết tủa vàng nhạt',
          'Ethylene (C2H4) và but-2-yne (CH3–C≡C–CH3): Không có H đầu nối ba → KHÔNG tạo kết tủa',
        ],
      },
      {
        title: 'BẢN CHẤT PHẢN ỨNG',
        tone: 'emerald',
        lines: [
          'Đây là phản ứng thế bằng ion kim loại (không phải phản ứng oxi hóa – khử như tráng bạc aldehyde)',
        ],
        highlight: 'Thuốc thử nhận biết đặc trưng hydrocarbon có nối ba đầu mạch (alk-1-yne)',
      },
    ],
    balancedEquation: 'C2H2 + 2AgNO3 + 2NH3 -> Ag2C2↓ + 2NH4NO3',
    expectedEquationKeywords: ['C2H2', 'AgNO3', 'Ag2C2'],
    postLabQuestion: {
      question: 'Hydrocarbon nào sau đây tạo kết tủa màu vàng nhạt khi dẫn qua dung dịch AgNO3 trong NH3?',
      options: ['Ethylene (CH2=CH2)', 'Ethane (CH3–CH3)', 'Propyne (CH3–C≡CH)', 'But-2-yne (CH3–C≡C–CH3)'],
      correctIndex: 2,
      explanation: 'Chỉ các alk-1-yne có nguyên tử H gắn trực tiếp vào carbon mang liên kết ba (như HC≡CH, CH3–C≡CH) mới tham gia phản ứng thế với AgNO3/NH3 tạo kết tủa vàng nhạt.',
    },
  },
  {
    id: 'g11-alcohol-phenol',
    tabLabel: '8. Glycerol & Phenol',
    title: 'Tính chất đặc trưng của Polyalcohol (Glycerol) & Phenol',
    diagramTitle: 'Phân biệt Glycerol với Cu(OH)₂ và Phản ứng thế Bromine vào vòng Phenol',
    grade: 11,
    chapterLabel: 'Chương 5: Dẫn xuất Halogen – Alcohol – Phenol',
    safetyLevel: 'high',
    safetyWarning:
      'Phenol độc và gây bỏng hóa chất khi tiếp xúc da; nước Br2 bay hơi độc. Thực hiện phản ứng với lượng nhỏ trong tủ hút và rửa tay kỹ sau khi thực hành.',
    primaryActionActiveLabel: 'Tạm dừng thí nghiệm',
    primaryActionPausedLabel: 'Nhỏ thuốc thử',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'GLYCEROL + Cu(OH)2 (POLYACOHOL LIỀN KỀ)',
        tone: 'blue',
        lines: [
          'Glycerol (C3H5(OH)3) hòa tan kết tủa Cu(OH)2 xanh nhạt tạo dung dịch phức màu xanh lam đậm trong suốt',
          'Ethanol (C2H5OH) chỉ có 1 nhóm -OH nên KHÔNG hòa tan được Cu(OH)2',
        ],
        highlight: '2C3H5(OH)3 + Cu(OH)2 -> [C3H5(OH)2O]2Cu + 2H2O',
      },
      {
        title: 'PHENOL + NƯỚC BROMINE (THẾ VÒNG THƠM)',
        tone: 'amber',
        lines: [
          'Ảnh hưởng của nhóm -OH làm tăng mật độ electron ở vị trí ortho (2, 6) và para (4) của vòng benzene',
          'Phenol phản ứng tức thì với nước Br2 ở nhiệt độ thường (không cần xúc tác FeBr3)',
        ],
        highlight: 'C6H5OH + 3Br2 -> C6H2Br3OH↓ (trắng) + 3HBr',
      },
      {
        title: 'ỨNG DỤNG NHẬN BIẾT HỮU CƠ',
        tone: 'emerald',
        lines: [
          'Dùng Cu(OH)2 để phân biệt Glycerol / Ethylene glycol với Ethanol',
          'Dùng nước Br2 để nhận biết Phenol (tạo kết tủa trắng 2,4,6-tribromophenol)',
        ],
      },
    ],
    balancedEquation: 'C6H5OH + 3Br2 -> C6H2Br3OH↓ + 3HBr',
    expectedEquationKeywords: ['C6H5OH', 'Br2'],
    postLabQuestion: {
      question: 'Thuốc thử duy nhất nào giúp phân biệt nhanh Ethanol (C2H5OH) và Glycerol (C3H5(OH)3) ở điều kiện thường?',
      options: [
        'Kim loại Na',
        'Kết tủa Cu(OH)2 trong môi trường kiềm (Glycerol hòa tan tạo phức xanh lam đậm)',
        'Giấy quỳ tím',
        'Dung dịch NaCl bão hòa',
      ],
      correctIndex: 1,
      explanation: 'Cả hai đều phản ứng với Na, nhưng chỉ Glycerol có các nhóm -OH liền kề nên hòa tan được kết tủa Cu(OH)2 tạo dung dịch màu xanh lam đậm.',
    },
  },
  {
    id: 'g11-carboxylic-acid',
    tabLabel: '9. Tính chất Carboxylic Acid',
    title: 'Tính acid của Acetic acid (CH₃COOH) với CaCO₃, Quỳ tím & Zn',
    diagramTitle: 'Khảo sát tính acid yếu của CH₃COOH: Tác dụng với đá vôi (CaCO₃) & Dẫn khí qua Ca(OH)₂',
    grade: 11,
    chapterLabel: 'Chương 6: Hợp chất Carbonyl – Carboxylic acid',
    safetyLevel: 'caution',
    safetyWarning:
      'Dung dịch acetic acid đặc (giấm băng) có mùi chua gắt và ăn mòn da; trong thí nghiệm phổ thông dùng dung dịch CH3COOH 5–10%.',
    primaryActionActiveLabel: 'Tạm dừng phản ứng',
    primaryActionPausedLabel: 'Bắt đầu phản ứng',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'CH3COOH TÁC DỤNG VỚI MUỐI CARBONATE (CaCO3)',
        tone: 'blue',
        lines: [
          'Mặc dù là acid yếu, CH3COOH vẫn mạnh hơn H2CO3 nên đẩy được khí CO2 ra khỏi đá vôi/vỏ trứng',
          'Khí CO2 dẫn sang cốc nước vôi trong Ca(OH)2 làm dung dịch vẩn đục trắng (CaCO3↓)',
        ],
        highlight: '2CH3COOH + CaCO3 -> (CH3COO)2Ca + CO2↑ + H2O',
      },
      {
        title: 'CH3COOH VỚI QUỲ TÍM & KIM LOẠI ĐỨNG TRƯỚC H',
        tone: 'red',
        lines: [
          'Trong nước phân li thuận nghịch: CH3COOH ⇌ CH3COO- + H+ → làm quỳ tím chuyển màu đỏ hồng',
          'Tác dụng với kẽm (Zn) giải phóng khí H2↑: 2CH3COOH + Zn -> (CH3COO)2Zn + H2↑',
        ],
      },
      {
        title: 'SO SÁNH LỰC ACID HỮU CƠ & VÔ CƠ',
        tone: 'emerald',
        lines: [
          'Lực acid tăng theo thứ tự: C2H5OH < H2O < C6H5OH < H2CO3 < CH3COOH < HCl',
        ],
        highlight: 'Ứng dụng đời sống: Dùng giấm ăn tẩy cặn vôi (CaCO3) trong ấm đun nước',
      },
    ],
    balancedEquation: '2CH3COOH + CaCO3 -> (CH3COO)2Ca + CO2↑ + H2O',
    expectedEquationKeywords: ['CH3COOH', 'CaCO3', 'CO2'],
    postLabQuestion: {
      question: 'Vì sao có thể dùng giấm ăn (dung dịch CH3COOH ~5%) để làm sạch lớp cặn trắng CaCO3 bám lâu ngày dưới đáy ấm đun nước?',
      options: [
        'Vì CH3COOH là chất oxi hóa mạnh làm cháy CaCO3',
        'Vì CH3COOH có tính acid mạnh hơn H2CO3 nên hòa tan được CaCO3 tạo muối tan và khí CO2↑',
        'Vì giấm ăn làm nóng chảy CaCO3 ở nhiệt độ phòng',
        'Vì giấm ăn kết tủa thêm CaCO3',
      ],
      correctIndex: 1,
      explanation: 'Acetic acid phản ứng với CaCO3 theo phương trình 2CH3COOH + CaCO3 -> (CH3COO)2Ca (tan) + CO2↑ + H2O giúp đánh tan lớp cặn vôi.',
    },
  },

  // =========================================================================
  // HÓA HỌC 12 (5 MÔ PHỎNG ĐỘNG — BÁM SÁT CHƯƠNG 5 PIN ĐIỆN & ĐIỆN PHÂN + HỮU CƠ)
  // =========================================================================
  {
    id: 'g12-galvani-zncu',
    tabLabel: '1. Pin Galvani (Zn–Cu)',
    title: 'Pin Galvani Zn – Cu (Điều kiện chuẩn: 25 °C, 1 M)',
    diagramTitle: 'Sơ đồ Pin Galvani Zn – Cu (Điều kiện chuẩn: 25 °C, 1 M)',
    grade: 12,
    chapterLabel: 'Chương 5: Pin điện và Điện phân',
    safetyLevel: 'caution',
    safetyWarning:
      'Dung dịch CuSO4 và ZnSO4 1 M có thể gây kích ứng nhẹ nếu dính vào mắt; rửa sạch tay sau khi thực hành. Thử nhấn "Rút cầu muối" để quan sát mạch hở và số chỉ vôn kế tụt về 0.000 V.',
    primaryActionActiveLabel: 'Rút cầu muối',
    primaryActionPausedLabel: 'Cắm cầu muối',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'CỰC ÂM (ANODE - THANH ZN)',
        tone: 'red',
        lines: [
          'Zn -> Zn^2+ + 2e (Quá trình oxi hóa)',
          'E°(Zn^2+/Zn) = -0,762 V · Thanh Zn mòn dần theo thời gian',
        ],
      },
      {
        title: 'CỰC DƯƠNG (CATHODE - THANH CU)',
        tone: 'blue',
        lines: [
          'Cu^2+ + 2e -> Cu (Quá trình khử)',
          'E°(Cu^2+/Cu) = +0,340 V · Thanh Cu dày lên, dd CuSO4 nhạt màu',
        ],
      },
      {
        title: 'PHẢN ỨNG & SỨC ĐIỆN ĐỘNG CHUẨN',
        tone: 'emerald',
        lines: [
          'Zn + Cu^2+ -> Zn^2+ + Cu',
          'Cầu muối (KCl / KNO3) giúp trung hòa điện tích hai dung dịch (Cl- → ZnSO4, K+ → CuSO4)',
        ],
        highlight: 'E°_pin = E°(+) − E°(−) = 0,340 − (−0,762) = 1,102 V',
      },
    ],
    balancedEquation: 'Zn + Cu^2+ -> Zn^2+ + Cu',
    expectedEquationKeywords: ['Zn', 'Cu'],
    postLabQuestion: {
      question: 'Khi rút cầu muối ra khỏi pin Galvani Zn – Cu đang hoạt động, hiện tượng nào xảy ra ngay lập tức?',
      options: [
        'Vôn kế tăng gấp đôi lên 2,204 V',
        'Mạch điện bị hở, dòng electron dừng lại và vôn kế chỉ 0,000 V',
        'Thanh Cu bắt đầu tan ra thay cho thanh Zn',
        'Dung dịch bốc khói mạnh',
      ],
      correctIndex: 1,
      explanation: 'Cầu muối khép kín mạch điện và trung hòa điện tích bằng dòng ion Cl- và K+. Khi rút cầu muối, mạch hở nên pin ngừng phát điện (V = 0,000 V).',
    },
  },
  {
    id: 'g12-electrolysis-sol',
    tabLabel: '2. Điện phân dung dịch',
    title: 'Điện phân dung dịch CuSO₄ & NaCl (Điện cực trơ Graphite)',
    diagramTitle: 'Bình điện phân dung dịch với nguồn điện một chiều DC',
    grade: 12,
    chapterLabel: 'Chương 5: Pin điện và Điện phân',
    safetyLevel: 'caution',
    safetyWarning:
      'Sử dụng nguồn điện 1 chiều điện áp thấp (6V–12V DC). Khi điện phân dung dịch NaCl sinh khí Cl2 độc ở cực dương Anode (+), chỉ thực hiện trong tủ hút kín.',
    primaryActionActiveLabel: 'Ngắt nguồn điện DC',
    primaryActionPausedLabel: 'Bật nguồn điện DC',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'CỰC ÂM (CATHODE −) — QUÁ TRÌNH KHỬ',
        tone: 'blue',
        lines: [
          'Dd CuSO4: Cu^2+ + 2e -> Cu↓ (đồng đỏ bám lên điện cực)',
          'Dd NaCl: 2H2O + 2e -> H2↑ + 2OH- (sủi bọt khí H2, môi trường kiềm)',
        ],
      },
      {
        title: 'CỰC DƯƠNG (ANODE +) — QUÁ TRÌNH OXI HÓA',
        tone: 'red',
        lines: [
          'Dd CuSO4: 2H2O -> O2↑ + 4H+ + 4e (sủi bọt O2, pH giảm)',
          'Dd NaCl: 2Cl- -> Cl2↑ + 2e (sủi bọt khí Cl2 màu vàng lục)',
        ],
      },
      {
        title: 'PHƯƠNG TRÌNH ĐIỆN PHÂN TỔNG QUÁT',
        tone: 'emerald',
        lines: [
          '2CuSO4 + 2H2O ->(đpdd) 2Cu + O2↑ + 2H2SO4',
          '2NaCl + 2H2O ->(đpdd, cmn) 2NaOH + H2↑ + Cl2↑',
        ],
        highlight: 'Chuyển hóa điện năng thành hóa năng (ngược với Pin Galvani)',
      },
    ],
    balancedEquation: '2CuSO4 + 2H2O ->(đpdd) 2Cu + O2↑ + 2H2SO4',
    expectedEquationKeywords: ['CuSO4', 'Cu', 'O2', 'H2SO4'],
    postLabQuestion: {
      question: 'Khi điện phân dung dịch CuSO4 với hai điện cực trơ Graphite, sản phẩm thu được ở Cathode (−) và Anode (+) lần lượt là:',
      options: ['H2 và O2', 'Cu và O2', 'Cu và SO2', 'O2 và Cu'],
      correctIndex: 1,
      explanation: 'Tại Cathode (−) ion Cu^2+ bị khử thành kim loại Cu đỏ bám lên cực; tại Anode (+) phân tử H2O bị oxi hóa sinh khí O2.',
    },
  },
  {
    id: 'g12-electrolysis-al2o3',
    tabLabel: '3. Điện phân Al₂O₃ nóng chảy',
    title: 'Điện phân Al₂O₃ nóng chảy (Sản xuất Nhôm trong công nghiệp)',
    diagramTitle: 'Bể điện phân Hall–Héroult: Al₂O₃ hòa tan trong Cryolite (Na₃AlF₆) ở 950 °C',
    grade: 12,
    chapterLabel: 'Chương 5 & 6: Điện phân nóng chảy & Tách kim loại',
    safetyLevel: 'high',
    safetyWarning:
      'Quá trình sản xuất nhôm công nghiệp vận hành ở nhiệt độ rất cao (~950 °C) với dòng điện hàng trăm nghìn Ampe. Chỉ quan sát qua mô phỏng động 2D.',
    primaryActionActiveLabel: 'Ngắt dòng điện phân',
    primaryActionPausedLabel: 'Khởi động bể điện phân',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'CỰC ÂM (CATHODE −) ĐÁY BỂ CARBON',
        tone: 'blue',
        lines: [
          'Al^3+ + 3e -> Al (nóng chảy)',
          'Nhôm lỏng nặng hơn hỗn hợp điện li nên lắng xuống đáy bể và được tháo ra định kỳ',
        ],
      },
      {
        title: 'CỰC DƯƠNG (ANODE +) THAN CHÌ',
        tone: 'red',
        lines: [
          '2O^2- -> O2↑ + 4e',
          'Ở 950 °C, khí O2 đốt cháy dần cực dương than chì tạo CO2 và CO (phải thay anode định kỳ)',
        ],
      },
      {
        title: 'VAI TRÒ CỦA CRYOLITE (Na3AlF6)',
        tone: 'emerald',
        lines: [
          '1. Hạ nhiệt độ nóng chảy của Al2O3 từ 2050 °C xuống còn ~950 °C',
          '2. Tăng độ dẫn điện và tạo lớp nổi bảo vệ nhôm lỏng khỏi bị O2 không khí oxi hóa',
        ],
        highlight: '2Al2O3 ->(đpnc, cryolite) 4Al + 3O2↑',
      },
    ],
    balancedEquation: '2Al2O3 ->(đpnc) 4Al + 3O2↑',
    expectedEquationKeywords: ['Al2O3', 'Al', 'O2'],
    postLabQuestion: {
      question: 'Trong sản xuất nhôm bằng phương pháp điện phân nóng chảy Al2O3, thêm cryolite (Na3AlF6) nhằm mục đích chính nào?',
      options: [
        'Làm chất tạo màu cho nhôm',
        'Hạ nhiệt độ nóng chảy của hỗn hợp xuống ~950 °C, tăng độ dẫn điện và bảo vệ nhôm lỏng',
        'Để thu được thêm kim loại Sodium (Na)',
        'Ngăn không cho dòng điện đi qua',
      ],
      correctIndex: 1,
      explanation: 'Al2O3 nóng chảy ở 2050 °C rất tốn năng lượng; hòa tan trong cryolite giúp hạ xuống ~950 °C, tăng dẫn điện và phủ kín mặt nhôm lỏng.',
    },
  },
  {
    id: 'g12-refining-plating',
    tabLabel: '4. Tinh chế Cu & Mạ điện',
    title: 'Tinh chế Đồng (Cu) & Mạ điện công nghiệp (3 Huy chương)',
    diagramTitle: 'Ứng dụng điện phân anode tan: Tinh chế đồng & Mạ điện huy chương',
    grade: 12,
    chapterLabel: 'Chương 5: Ứng dụng của Điện phân',
    safetyLevel: 'caution',
    safetyWarning:
      'Chọn giữa chế độ Tinh chế đồng (anode đồng thô tan tạo bùn dương cực chứa Ag, Au) hoặc chế độ Mạ điện cho 3 loại huy chương (Vàng Au, Bạc Ag, Đồng Cu) ở bảng điều khiển bên phải.',
    primaryActionActiveLabel: 'Ngắt nguồn DC',
    primaryActionPausedLabel: 'Bật nguồn mạ / tinh chế',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'NGUYÊN TẮC CỰC DƯƠNG TAN (ANODE +)',
        tone: 'red',
        lines: [
          'Kim loại làm cực dương (Cu thô, thanh Au/Ag/Cu) bị oxi hóa tan vào dung dịch',
          'M -> M^n+ + ne (Bổ sung liên tục ion kim loại cho dung dịch)',
        ],
      },
      {
        title: 'CỰC ÂM (CATHODE −) — VẬT CẦN MẠ / ĐỒNG TINH KHIẾT',
        tone: 'blue',
        lines: [
          'Vật cần mạ (huy chương) hoặc lá đồng mỏng tinh khiết luôn nối với cực âm (−)',
          'M^n+ + ne -> M↓ bám thành lớp kim loại mịn, sáng bóng',
        ],
      },
      {
        title: 'GIÁ TRỊ THỰC TIỄN',
        tone: 'emerald',
        lines: [
          'Tinh chế Cu đạt độ tinh khiết 99,99% (dùng làm dây dẫn điện) và thu hồi kim loại quý Ag, Au ở bùn anode',
          'Mạ điện chống ăn mòn kim loại và tăng tính thẩm mỹ cho trang sức, huy chương',
        ],
        highlight: 'Nồng độ ion kim loại trong dung dịch hầu như không đổi',
      },
    ],
    balancedEquation: 'Cu^2+ + 2e -> Cu',
    expectedEquationKeywords: ['Cu', 'e'],
    postLabQuestion: {
      question: 'Để mạ một lớp bạc (Ag) lên bề mặt chiếc huy chương bằng thép, ta phải đặt chiếc huy chương ở cực nào của bình điện phân?',
      options: [
        'Cực dương (Anode) nhúng trong dung dịch muối Ag+',
        'Cực âm (Cathode) nhúng trong dung dịch muối chứa ion Ag+',
        'Đặt ngoài bình điện phân',
        'Nối cả hai cực vào chiếc huy chương',
      ],
      correctIndex: 1,
      explanation: 'Tại cực âm (Cathode), xảy ra quá trình khử ion Ag+ + 1e -> Ag↓, tạo lớp bạc kim loại bám đều lên bề mặt huy chương.',
    },
  },
  {
    id: 'g12-ester-glucose',
    tabLabel: '5. Ester hóa & Glucose',
    title: 'Điều chế Ethyl acetate & Phản ứng Glucose với Cu(OH)₂',
    diagramTitle: 'Thí nghiệm hữu cơ lớp 12: Tổng hợp Ester & Thử nhóm chức Glucose',
    grade: 12,
    chapterLabel: 'Chương 1 & 2: Ester – Lipid & Carbohydrate',
    safetyLevel: 'high',
    safetyWarning:
      'H2SO4 đặc gây bỏng hóa chất nghiêm trọng và ethanol dễ bắt lửa. Trong thực hành luôn nhỏ acid dọc thành ống nghiệm, đun cách thủy nhẹ 65–70 °C và hướng miệng ống nghiệm ra chỗ trống.',
    primaryActionActiveLabel: 'Ngừng đun cách thủy',
    primaryActionPausedLabel: 'Bật đun cách thủy (70 °C)',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'PHẢN ỨNG ESTER HÓA (ETHYL ACETATE)',
        tone: 'amber',
        lines: [
          'CH3COOH + C2H5OH <->(H2SO4 đặc, t°) CH3COOC2H5 + H2O',
          'H2SO4 đặc vừa làm xúc tác vừa hút nước giúp cân bằng chuyển dịch theo chiều thuận',
        ],
        highlight: 'Rót vào NaCl bão hòa → lớp ester mùi thơm tách nổi rõ lên trên',
      },
      {
        title: 'GLUCOSE + Cu(OH)2 Ở NHIỆT ĐỘ THƯỜNG',
        tone: 'blue',
        lines: [
          '2C6H12O6 + Cu(OH)2 -> (C6H11O6)2Cu + 2H2O',
          'Hòa tan kết tủa xanh nhạt tạo dung dịch phức màu xanh lam đậm (nhiều nhóm -OH liền kề)',
        ],
      },
      {
        title: 'GLUCOSE + Cu(OH)2 KHI ĐUN NÓNG',
        tone: 'red',
        lines: [
          'C5H11O5CHO + 2Cu(OH)2 + NaOH ->(t°) C5H11O5COONa + Cu2O↓ + 3H2O',
          'Xuất hiện kết tủa màu đỏ gạch Cu2O chứng minh có nhóm -CHO',
        ],
        highlight: 'Một thí nghiệm chứng minh đồng thời tính chất polyalcohol & aldehyde',
      },
    ],
    balancedEquation: 'CH3COOH + C2H5OH <->(H2SO4 đặc, t°) CH3COOC2H5 + H2O',
    expectedEquationKeywords: ['CH3COOH', 'C2H5OH', 'CH3COOC2H5'],
    postLabQuestion: {
      question: 'Trong thí nghiệm điều chế ethyl acetate, vì sao rót sản phẩm vào dung dịch NaCl bão hòa?',
      options: [
        'Để làm tăng độ tan của ester trong nước',
        'Để tăng khối lượng riêng lớp nước, giảm độ tan của ester giúp ester nổi tách lớp dễ dàng',
        'Để oxi hóa hoàn toàn ethanol dư',
        'Để tạo kết tủa đỏ gạch Cu2O',
      ],
      correctIndex: 1,
      explanation: 'Hiệu ứng muối hóa của dung dịch NaCl bão hòa làm giảm độ tan và tăng tỉ trọng lớp nước bên dưới, đẩy ethyl acetate nổi thành lớp riêng phía trên.',
    },
  },
  {
    id: 'g12-saponification-starch',
    tabLabel: '6. Xà phòng hóa & Tinh bột + I₂',
    title: 'Phản ứng Xà phòng hóa Chất béo & Phức màu Hồ tinh bột với I₂',
    diagramTitle: 'Đun nóng dầu thực vật với NaOH (tạo xà phòng) & Thử hồ tinh bột với I₂ theo nhiệt độ',
    grade: 12,
    chapterLabel: 'Chương 1 & 2: Ester – Lipid & Carbohydrate',
    safetyLevel: 'caution',
    safetyWarning:
      'Dung dịch NaOH 40% đun nóng có tính ăn mòn mạnh, dễ bắn khi sôi; khuấy đều tay và thêm dần nước cất để hỗn hợp không bị cạn cháy.',
    primaryActionActiveLabel: 'Ngừng đun nóng',
    primaryActionPausedLabel: 'Bật đun nóng (80 °C)',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'XÀ PHÒNG HÓA CHẤT BÉO (TRIGLYCERIDE + NaOH)',
        tone: 'amber',
        lines: [
          '(RCOO)3C3H5 + 3NaOH ->(t°) 3RCOONa (xà phòng) + C3H5(OH)3 (glycerol)',
          'Thêm NaCl bão hòa giúp muối sodium của acid béo ít tan, tách nổi lên thành lớp rắn trắng mịn',
        ],
        highlight: 'Phản ứng một chiều (khác với phản ứng thủy phân trong môi trường acid)',
      },
      {
        title: 'HỒ TINH BỘT + I2 (PHẢN ỨNG MÀU THUẬN NGHỊCH)',
        tone: 'blue',
        lines: [
          'Ở nhiệt độ thường (25 °C): Mạch amylose xoắn lò xo hấp phụ phân tử I2 tạo màu xanh tím đậm',
          'Khi đun nóng (~80 °C): Mạch xoắn duỗi ra giải phóng I2 → màu xanh tím biến mất',
        ],
        highlight: 'Để nguội trở lại 25 °C → mạch xoắn cuộn lại và màu xanh tím xuất hiện trở lại!',
      },
      {
        title: 'Ý NGHĨA NHẬN BIẾT',
        tone: 'emerald',
        lines: [
          'Dung dịch I2 là thuốc thử nhạy nhất để nhận biết hồ tinh bột (và ngược lại)',
        ],
      },
    ],
    balancedEquation: '(C17H35COO)3C3H5 + 3NaOH ->(t°) 3C17H35COONa + C3H5(OH)3',
    expectedEquationKeywords: ['NaOH', 'C3H5(OH)3'],
    postLabQuestion: {
      question: 'Khi đun nóng dung dịch hồ tinh bột đã nhỏ vài giọt I2 (đang có màu xanh tím) lên khoảng 80 °C rồi để nguội lại, hiện tượng đúng là:',
      options: [
        'Màu xanh tím đậm hơn mãi mãi',
        'Khi đun nóng mất màu xanh tím; khi để nguội màu xanh tím xuất hiện trở lại',
        'Xuất hiện kết tủa đỏ gạch Cu2O',
        'Giải phóng khí NH3 mùi khai',
      ],
      correctIndex: 1,
      explanation: 'Khi đun nóng cấu trúc xoắn amylose duỗi ra giải phóng phân tử I2 làm mất màu; khi để nguội mạch xoắn phục hồi và giữ lại I2 nên màu xanh tím tái hiện.',
    },
  },
  {
    id: 'g12-amine-biuret',
    tabLabel: '7. Amine (Aniline) & Biuret',
    title: 'Aniline tác dụng nước Br₂ & Phản ứng màu Biuret của Protein',
    diagramTitle: 'Phản ứng thế Bromine vào Aniline & Phản ứng màu Biuret của Lòng trắng trứng',
    grade: 12,
    chapterLabel: 'Chương 3: Hợp chất chứa Nitrogen (Amine – Peptide – Protein)',
    safetyLevel: 'high',
    safetyWarning:
      'Aniline là chất lỏng độc, có thể thấm qua da và bay hơi; nước Br2 độc. Thí nghiệm thực tế thực hiện với lượng nhỏ trong tủ hút và mang găng tay bảo hộ.',
    primaryActionActiveLabel: 'Tạm dừng thí nghiệm',
    primaryActionPausedLabel: 'Nhỏ thuốc thử',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'ANILINE (C6H5NH2) + NƯỚC BROMINE',
        tone: 'amber',
        lines: [
          'Nhóm -NH2 đẩy electron mạnh vào vòng benzene làm tăng khả năng thế ở các vị trí ortho (2,6) và para (4)',
          'Xuất hiện ngay kết tủa trắng 2,4,6-tribromoaniline và làm mất màu nước Br2',
        ],
        highlight: 'C6H5NH2 + 3Br2 -> C6H2Br3NH2↓ (trắng) + 3HBr',
      },
      {
        title: 'PHẢN ỨNG MÀU BIURET (LÒNG TRẮNG TRỨNG + Cu(OH)2)',
        tone: 'blue',
        lines: [
          'Peptide có từ 2 liên kết peptide trở lên (tripeptide, protein như albumin) tác dụng với Cu(OH)2/OH-',
          'Tạo phức chất hòa tan có màu TÍM đặc trưng (phản ứng màu Biuret)',
        ],
        highlight: 'Dipeptide (chỉ có 1 liên kết peptide) KHÔNG cho phản ứng màu Biuret',
      },
      {
        title: 'LƯU Ý PHÂN BIỆT NHANH',
        tone: 'emerald',
        lines: [
          'Aniline có tính base rất yếu (không làm đổi màu quỳ tím), ít tan trong nước',
          'Glycerol / Glucose + Cu(OH)2 → Xanh lam đậm · Protein + Cu(OH)2 → Màu tím Biuret',
        ],
      },
    ],
    balancedEquation: 'C6H5NH2 + 3Br2 -> C6H2Br3NH2↓ + 3HBr',
    expectedEquationKeywords: ['C6H5NH2', 'Br2'],
    postLabQuestion: {
      question: 'Nhỏ vài giọt dung dịch CuSO4 vào ống nghiệm chứa lòng trắng trứng (albumin) và NaOH dư, lắc nhẹ thu được dung dịch có màu:',
      options: ['Xanh lam nhạt', 'Màu tím đặc trưng (phản ứng màu Biuret)', 'Kết tủa trắng', 'Không màu'],
      correctIndex: 1,
      explanation: 'Protein có rất nhiều liên kết peptide (-CO-NH-) nên tạo phức màu tím đặc trưng với Cu(OH)2 trong môi trường kiềm (phản ứng màu Biuret).',
    },
  },
  {
    id: 'g12-corrosion-protection',
    tabLabel: '8. Ăn mòn & Bảo vệ Kim loại',
    title: 'Ăn mòn Điện hóa học (Fe – Cu) & Bảo vệ vỏ tàu bằng cực hy sinh Zn',
    diagramTitle: 'So sánh cặp pin ăn mòn (Fe–Cu) và phương pháp bảo vệ điện hóa (gắn khối Zn lên vỏ thép)',
    grade: 12,
    chapterLabel: 'Chương 6: Đại cương về Kim loại (Ăn mòn & Chống ăn mòn)',
    safetyLevel: 'caution',
    safetyWarning:
      'Thí nghiệm mô phỏng trực quan cơ chế ăn mòn điện hóa trong môi trường điện li (acid / nước biển) và ứng dụng bảo vệ tàu biển, giàn khoan ngoài khơi.',
    primaryActionActiveLabel: 'Ngắt tiếp xúc mạch điện',
    primaryActionPausedLabel: 'Nối tiếp xúc kim loại',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'CẶP ĂN MÒN ĐIỆN HÓA Fe – Cu (TRONG dd HCl)',
        tone: 'red',
        lines: [
          'Fe hoạt động mạnh hơn Cu (E°(Fe^2+/Fe) = -0,44 V < E°(Cu^2+/Cu) = +0,34 V)',
          'Cực âm Anode (Fe): Fe -> Fe^2+ + 2e (Thanh sắt bị ăn mòn nhanh chóng)',
          'Cực dương Cathode (Cu): 2H+ + 2e -> H2↑ (Bọt khí H2 thoát mạnh trên thanh đồng!)',
        ],
      },
      {
        title: 'BẢO VỆ ĐIỆN HÓA (GẮN KHỐI KẼM Zn LÊN VỎ THÉP Fe)',
        tone: 'blue',
        lines: [
          'Zn hoạt động mạnh hơn Fe (E°(Zn^2+/Zn) = -0,762 V < E°(Fe^2+/Fe) = -0,44 V)',
          'Khối Zn trở thành cực âm (cực hy sinh) bị ăn mòn thay: Zn -> Zn^2+ + 2e',
          'Vỏ tàu bằng thép (Fe) trở thành cực dương nên được bảo vệ nguyên vẹn',
        ],
      },
      {
        title: '3 ĐIỀU KIỆN XẢY RA ĂN MÒN ĐIỆN HÓA',
        tone: 'emerald',
        lines: [
          '1. Hai điện cực khác bản chất (kim loại – kim loại hoặc kim loại – phi kim như Fe–C)',
          '2. Tiếp xúc trực tiếp hoặc gián tiếp qua dây dẫn',
          '3. Cùng nhúng trong một dung dịch chất điện li',
        ],
        highlight: 'Khi ngắt tiếp xúc Fe–Cu: chỉ còn ăn mòn hóa học rất chậm',
      },
    ],
    balancedEquation: 'Fe + 2H+ -> Fe^2+ + H2↑',
    expectedEquationKeywords: ['Fe', 'H2'],
    postLabQuestion: {
      question: 'Để bảo vệ vỏ tàu biển bằng thép (chứa chủ yếu Fe) khỏi bị ăn mòn điện hóa trong nước biển, người ta thường gắn lên phần chìm của vỏ tàu các khối kim loại nào?',
      options: ['Các khối Đồng (Cu)', 'Các khối Kẽm (Zn) làm cực âm hy sinh', 'Các khối Bạc (Ag)', 'Các khối Chì (Pb)'],
      correctIndex: 1,
      explanation: 'Vì Zn có tính khử mạnh hơn Fe nên khi tiếp xúc trong nước biển, Zn đóng vai trò cực âm (anode) bị ăn mòn trước, bảo vệ vỏ tàu thép (cathode).',
    },
  },
  {
    id: 'g12-complex-ions',
    tabLabel: '9. Phức chất Cu²⁺ & Ion Fe²⁺/Fe³⁺',
    title: 'Phản ứng thế phối tử Phức chất Đồng(II) & Nhận biết ion Fe²⁺ / Fe³⁺',
    diagramTitle: 'Sự biến đổi màu sắc phức chất của Cu²⁺ ([Cu(H₂O)₆]²⁺ → [Cu(NH₃)₄(H₂O)₂]²⁺ / [CuCl₄]²⁻) & Ion Sắt',
    grade: 12,
    chapterLabel: 'Chương 8: Kim loại chuyển tiếp dãy thứ nhất & Phức chất',
    safetyLevel: 'caution',
    safetyWarning:
      'Dung dịch NH3 đặc và HCl đặc có mùi xốc mạnh, bay hơi gây kích ứng hô hấp. Chuyển đổi phối tử bên bảng điều khiển để quan sát sự biến thiên màu sắc đặc trưng của phức chất kim loại chuyển tiếp.',
    primaryActionActiveLabel: 'Tạm dừng nhỏ phối tử',
    primaryActionPausedLabel: 'Nhỏ phối tử / Thuốc thử',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'THẾ PHỐI TỬ PHỨC BÁT DIỆN [Cu(H2O)6]^2+ (XANH LAM)',
        tone: 'blue',
        lines: [
          'Thêm NH3 dư: Tạo phức [Cu(NH3)4(H2O)2]^2+ màu XANH THẪM (xanh nước biển đậm)',
          'Thêm HCl đặc dư: Tạo phức tứ diện [CuCl4]^2- màu VÀNG LỤC / XANH LÁ',
        ],
        highlight: '[Cu(H2O)6]^2+ + 4Cl- ⇌ [CuCl4]^2- + 6H2O',
      },
      {
        title: 'PHÂN BIỆT ION Fe^2+ VÀ Fe^3+ VỚI NaOH',
        tone: 'red',
        lines: [
          'Fe^2+ + 2OH- -> Fe(OH)2↓ (trắng xanh), để ngoài không khí hóa nâu đỏ nhanh: 4Fe(OH)2 + O2 + 2H2O -> 4Fe(OH)3↓',
          'Fe^3+ + 3OH- -> Fe(OH)3↓ (kết tủa màu nâu đỏ ngay lập tức)',
        ],
      },
      {
        title: 'ĐẶC TRƯNG KIM LOẠI CHUYỂN TIẾP DÃY 3d',
        tone: 'emerald',
        lines: [
          'Có phân lớp d chưa bão hòa → dễ tạo nhiều trạng thái oxi hóa và phức chất đa dạng màu sắc rực rỡ',
        ],
      },
    ],
    balancedEquation: '[Cu(H2O)6]^2+ + 4Cl- <-> [CuCl4]^2- + 6H2O',
    expectedEquationKeywords: ['Cu', 'Cl', 'H2O'],
    postLabQuestion: {
      question: 'Khi thêm từ từ dung dịch HCl đặc dư vào dung dịch CuSO4 màu xanh lam ([Cu(H2O)6]^2+), dung dịch chuyển dần sang màu vàng xanh là do hình thành phức chất nào?',
      options: ['[Cu(NH3)4(H2O)2]^2+', '[CuCl4]^2-', 'Cu(OH)2↓', '[Fe(H2O)6]^3+'],
      correctIndex: 1,
      explanation: 'Các phối tử Cl- nồng độ cao thay thế phối tử H2O quanh nguyên tử trung tâm Cu^2+ tạo phức tứ diện [CuCl4]^2- có màu vàng lục đặc trưng.',
    },
  },
];

export const VIRTUAL_LAB_EXPERIMENTS: VirtualLabExperiment[] = [
  ...BASE_VIRTUAL_LAB_EXPERIMENTS,
  ...TEXTBOOK_EXTRA_EXPERIMENTS,
  ...EXTRA_VIRTUAL_LAB_EXPERIMENTS,
  ...EXPANDED_VIRTUAL_LAB_EXPERIMENTS,
];
