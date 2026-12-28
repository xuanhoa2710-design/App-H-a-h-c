import type { VirtualLabExperiment } from './virtualLabData';

export const EXTRA_VIRTUAL_LAB_EXPERIMENTS: VirtualLabExperiment[] = [
  // =========================================================================
  // HÓA HỌC 10 (+3 → TỔNG 15 THÍ NGHIỆM)
  // =========================================================================
  {
    id: 'g10-hcl-metals',
    tabLabel: '13. HCl + Kim loại & CaCO₃',
    title: 'Tính Acid mạnh của HCl: Phản ứng với Mg, Fe, Cu & Đá vôi (CaCO₃)',
    diagramTitle: 'So sánh tốc độ phản ứng của dung dịch HCl 1 M với Mg, Fe, Cu và CaCO₃',
    grade: 10,
    chapterLabel: 'Chương 7: Hydrogen halide và Hydrohalic acid',
    safetyLevel: 'caution',
    safetyWarning:
      'Dung dịch HCl ăn mòn da và mắt; phản ứng Mg + HCl tỏa nhiệt mạnh và giải phóng khí H2 dễ cháy. Không đưa ngọn lửa trần gần miệng ống nghiệm.',
    primaryActionActiveLabel: 'Tạm dừng phản ứng',
    primaryActionPausedLabel: 'Thả mẫu vào HCl 1 M',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'KIM LOẠI ĐỨNG TRƯỚC H (Mg, Fe) + HCl',
        tone: 'blue',
        lines: [
          'Mg phản ứng rất mãnh liệt, sủi bọt khí H2 dày đặc: Mg + 2HCl -> MgCl2 + H2↑',
          'Fe phản ứng êm hơn tạo dung dịch FeCl2 màu xanh lục rất nhạt: Fe + 2HCl -> FeCl2 + H2↑',
        ],
      },
      {
        title: 'KIM LOẠI ĐỨNG SAU H (Cu) + HCl',
        tone: 'amber',
        lines: [
          'Đồng (Cu) có thế điện cực chuẩn E°(Cu^2+/Cu) = +0,34 V > 0 nên KHÔNG phản ứng với dung dịch HCl loãng',
        ],
        highlight: 'Không có bọt khí, lá đồng giữ nguyên màu đỏ',
      },
      {
        title: 'MUỐI CARBONATE (CaCO3) + HCl',
        tone: 'emerald',
        lines: [
          'Đá vôi tan nhanh kèm sủi bọt khí CO2 không màu: CaCO3 + 2HCl -> CaCl2 + CO2↑ + H2O',
        ],
      },
    ],
    balancedEquation: 'Mg + 2HCl -> MgCl2 + H2↑',
    expectedEquationKeywords: ['Mg', 'HCl', 'MgCl2', 'H2'],
    postLabQuestion: {
      question: 'Kim loại nào sau đây KHÔNG phản ứng với dung dịch HCl loãng ở điều kiện thường?',
      options: ['Magnesium (Mg)', 'Iron (Fe)', 'Copper (Cu)', 'Zinc (Zn)'],
      correctIndex: 2,
      explanation: 'Copper (Cu) đứng sau Hydrogen trong dãy hoạt động hóa học nên không đẩy được H2 ra khỏi dung dịch HCl.',
    },
  },
  {
    id: 'g10-rate-surface-pressure',
    tabLabel: '14. Áp suất & Van’t Hoff',
    title: 'Ảnh hưởng của Áp suất & Quy tắc nhiệt độ Van’t Hoff đến tốc độ phản ứng',
    diagramTitle: 'Mô phỏng thuyết va chạm phân tử khí: Nén áp suất (P) & Tăng nhiệt độ (γ)',
    grade: 10,
    chapterLabel: 'Chương 6: Tốc độ phản ứng hóa học',
    safetyLevel: 'caution',
    safetyWarning:
      'Với phản ứng có chất khí tham gia, nén thể tích bình làm tăng áp suất và tăng nồng độ khí, khiến tần số va chạm hiệu quả tăng lên nhanh chóng.',
    primaryActionActiveLabel: 'Tạm dừng phân tử',
    primaryActionPausedLabel: 'Chạy chuyển động nhiệt',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'ẢNH HƯỞNG CỦA ÁP SUẤT (HỆ KHÍ)',
        tone: 'blue',
        lines: [
          'Nén piston giảm thể tích đi một nửa → Áp suất P tăng gấp đôi (2 atm)',
          'Mật độ phân tử khí tăng gấp 2 → Tần số va chạm hiệu quả tăng mạnh',
        ],
        highlight: 'Áp suất chỉ ảnh hưởng rõ rệt đến phản ứng có chất khí tham gia',
      },
      {
        title: 'QUY TẮC NHIỆT ĐỘ VAN’T HOFF',
        tone: 'red',
        lines: [
          'Khi tăng nhiệt độ thêm mỗi 10 °C, tốc độ phản ứng thường tăng từ 2 đến 4 lần (hệ số γ)',
          'Công thức: v2 / v1 = γ^((T2 − T1) / 10)',
        ],
        highlight: 'Ví dụ γ = 2, tăng từ 20 °C lên 50 °C → tốc độ tăng 2^3 = 8 lần!',
      },
      {
        title: 'THUYẾT VA CHẠM HIỆU QUẢ',
        tone: 'emerald',
        lines: [
          'Phản ứng chỉ xảy ra khi hai phân tử va chạm đúng hướng và có năng lượng lớn hơn năng lượng hoạt hóa Ea',
        ],
      },
    ],
    balancedEquation: 'v2 / v1 = γ^((T2 - T1)/10)',
    expectedEquationKeywords: ['v2', 'v1'],
    postLabQuestion: {
      question: 'Một phản ứng có hệ số nhiệt độ Van’t Hoff γ = 2. Khi tăng nhiệt độ từ 25 °C lên 55 °C, tốc độ phản ứng tăng lên bao nhiêu lần?',
      options: ['3 lần', '6 lần', '8 lần', '16 lần'],
      correctIndex: 2,
      explanation: 'Áp dụng v2 / v1 = γ^((55 − 25)/10) = 2^3 = 8 lần.',
    },
  },
  {
    id: 'g10-iodine-sublimation',
    tabLabel: '15. Thăng hoa I₂ & Chiết Br₂',
    title: 'Sự thăng hoa tinh thể Iodine (I₂) & Chiết Halogen vào Hexane',
    diagramTitle: 'Đun nhẹ tinh thể I₂ tím đen thăng hoa & So sánh màu Br₂ / I₂ trong nước và dung môi Hexane',
    grade: 10,
    chapterLabel: 'Chương 7: Nguyên tố nhóm Halogen',
    safetyLevel: 'high',
    safetyWarning:
      'Hơi I2 màu tím đậm rất độc và gây kích ứng mắt, đường hô hấp; hexane là dung môi hữu cơ dễ cháy. Đậy kín miệng cốc bằng bình cầu chứa nước đá lạnh để ngưng tụ lại hoàn toàn hơi I2.',
    primaryActionActiveLabel: 'Tắt đèn cồn / Dừng lắc',
    primaryActionPausedLabel: 'Bật đèn cồn / Lắc chiết',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'HIỆN TƯỢNG THĂNG HOA CỦA IODINE (I2)',
        tone: 'red',
        lines: [
          'Khi đun nóng nhẹ, tinh thể I2 màu tím đen chuyển trực tiếp từ thể RẮN sang thể KHÍ (hơi tím rực rỡ) không qua thể lỏng',
          'Gặp đáy bình cầu nước đá lạnh phía trên, hơi I2 ngưng tụ lại thành các tinh thể hình kim lấp lánh',
        ],
        highlight: 'Ứng dụng: Tinh chế iodine rắn bằng phương pháp thăng hoa',
      },
      {
        title: 'CHIẾT HALOGEN VÀO DUNG MÔI HEXANE',
        tone: 'amber',
        lines: [
          'Br2 và I2 không phân cực nên tan rất tốt trong dung môi hữu cơ không phân cực (hexane) hơn trong nước',
          'Lớp hexane (nổi trên) chuyển màu CAM ĐẬM (Br2) hoặc TÍM HỒNG rực rỡ (I2)',
        ],
      },
      {
        title: 'TƯƠNG TÁC VAN DER WAALS NHÓM VIIA',
        tone: 'emerald',
        lines: [
          'Từ F2 → Cl2 → Br2 → I2: Phân tử khối và số electron tăng → tương tác van der Waals tăng → trạng thái chuyển từ khí → lỏng → rắn',
        ],
      },
    ],
    balancedEquation: 'I2(s) <->(t°) I2(g)',
    expectedEquationKeywords: ['I2'],
    postLabQuestion: {
      question: 'Khi đun nhẹ tinh thể Iodine (I2) trong cốc thủy tinh có đặt bình cầu nước đá bên trên, hiện tượng xảy ra là:',
      options: [
        'Tinh thể I2 nóng chảy thành chất lỏng màu xanh lam',
        'Tinh thể I2 thăng hoa tạo hơi màu tím đậm rồi ngưng tụ thành tinh thể ở đáy bình lạnh',
        'I2 phân hủy thành khí H2 và O2',
        'Không có hiện tượng gì',
      ],
      correctIndex: 1,
      explanation: 'Iodine có áp suất hơi cao nên khi đun nóng nhẹ chuyển trực tiếp từ rắn sang hơi màu tím (sự thăng hoa), sau đó gặp lạnh kết tinh trở lại.',
    },
  },

  // =========================================================================
  // HÓA HỌC 11 (+3 → TỔNG 16 THÍ NGHIỆM)
  // =========================================================================
  {
    id: 'g11-hno3-copper',
    tabLabel: '14. Cu + HNO₃ đặc / loãng',
    title: 'Tính oxi hóa mạnh của Nitric acid: Cu tác dụng HNO₃ đặc & HNO₃ loãng',
    diagramTitle: 'So sánh sản phẩm khử khi cho Đồng (Cu) tác dụng với HNO₃ đặc và HNO₃ loãng',
    grade: 11,
    chapterLabel: 'Chương 2: Nitrogen – Sulfur (Nitric acid)',
    safetyLevel: 'high',
    safetyWarning:
      'Cảnh báo mức cao: HNO3 đặc ăn mòn mạnh; khí NO2 màu nâu đỏ cực độc, gây phù phổi. Thí nghiệm thực tế bắt buộc đặt bông tẩm NaOH ở miệng ống và tiến hành trong tủ hút.',
    primaryActionActiveLabel: 'Tạm dừng phản ứng',
    primaryActionPausedLabel: 'Cho lá Cu vào HNO₃',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'Cu + HNO3 ĐẶC (KHÍ NO2 NÂU ĐỎ)',
        tone: 'red',
        lines: [
          'Phản ứng xảy ra rất mạnh ngay ở nhiệt độ thường',
          'Dung dịch chuyển sang màu XANH LAM (Cu(NO3)2) và thoát khí NO2 màu NÂU ĐỎ mùi hắc',
        ],
        highlight: 'Cu + 4HNO3(đặc) -> Cu(NO3)2 + 2NO2↑ + 2H2O',
      },
      {
        title: 'Cu + HNO3 LOÃNG (KHÍ NO HÓA NÂU NGOÀI KHÔNG KHÍ)',
        tone: 'blue',
        lines: [
          'Thoát ra khí NO không màu bên trong ống nghiệm',
          'Khi bay lên miệng ống gặp O2 không khí, NO lập tức hóa nâu đỏ: 2NO + O2 -> 2NO2 (nâu đỏ)',
        ],
        highlight: '3Cu + 8HNO3(loãng) -> 3Cu(NO3)2 + 2NO↑ + 4H2O',
      },
      {
        title: 'LƯU Ý THỤ ĐỘNG HÓA & ĐỒNG ĐỨNG SAU H',
        tone: 'emerald',
        lines: [
          'HNO3 có tính oxi hóa rất mạnh (N+5) nên hòa tan được cả Cu, Ag (trừ Au, Pt)',
          'Al, Fe, Cr bị thụ động hóa trong HNO3 đặc, nguội',
        ],
      },
    ],
    balancedEquation: 'Cu + 4HNO3(đặc) -> Cu(NO3)2 + 2NO2↑ + 2H2O',
    expectedEquationKeywords: ['Cu', 'HNO3', 'Cu(NO3)2', 'NO2'],
    postLabQuestion: {
      question: 'Khi cho mảnh đồng (Cu) vào ống nghiệm chứa dung dịch HNO3 loãng, hiện tượng quan sát được là:',
      options: [
        'Không có hiện tượng xảy ra vì Cu đứng sau H',
        'Cu tan, dung dịch hóa xanh lam, có khí không màu thoát ra và hóa nâu đỏ khi tiếp xúc không khí',
        'Xuất hiện kết tủa trắng và khí H2 cháy xanh',
        'Cu bị thụ động hóa ngay lập tức',
      ],
      correctIndex: 1,
      explanation: 'Cu phản ứng với HNO3 loãng tạo dung dịch xanh lam Cu(NO3)2 và khí NO không màu; ra miệng ống NO kết hợp O2 tạo NO2 màu nâu đỏ.',
    },
  },
  {
    id: 'g11-ester-extraction',
    tabLabel: '15. Chiết & Chưng cất hữu cơ',
    title: 'Phương pháp Tách biệt & Tinh chế: Chiết lỏng–lỏng & Chưng cất Ethanol',
    diagramTitle: 'Phễu chiết tách lớp Dầu/Hexane – Nước & Bộ chưng cất thường tách Ethanol (78,3 °C) khỏi Nước',
    grade: 11,
    chapterLabel: 'Chương 3: Đại cương về Hóa học hữu cơ',
    safetyLevel: 'caution',
    safetyWarning:
      'Khi chưng cất ethanol luôn cho vài viên đá bọt để hỗn hợp sôi đều, kiểm soát nhiệt kế ở ~78,3 °C và dòng nước làm lạnh đi vào từ đầu thấp của ống sinh hàn Liebig.',
    primaryActionActiveLabel: 'Khóa phễu / Tắt bếp',
    primaryActionPausedLabel: 'Mở khóa chiết / Bật chưng cất',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'PHƯƠNG PHÁP CHIẾT LỎNG – LỎNG (PHỄU CHIẾT)',
        tone: 'amber',
        lines: [
          'Dùng để tách hai chất lỏng KHÔNG tan vào nhau và có khối lượng riêng khác nhau (ví dụ: Dầu ăn / Ethyl acetate nổi trên lớp nước)',
          'Mở khóa phễu thu lớp chất lỏng nặng hơn (lớp dưới) trước, rồi thu lớp nhẹ hơn phía trên',
        ],
      },
      {
        title: 'PHƯƠNG PHÁP CHƯNG CẤT THƯỜNG (ETHANOL – NƯỚC)',
        tone: 'blue',
        lines: [
          'Dựa vào sự khác nhau về nhiệt độ sôi: Ethanol sôi ở 78,3 °C, Nước sôi ở 100 °C',
          'Hơi ethanol bay hơi trước, đi qua ống sinh hàn ngưng tụ thành cồn có độ tinh khiết cao hơn',
        ],
        highlight: 'Nước làm lạnh luôn đi ngược chiều hơi (vào thấp, ra cao)',
      },
      {
        title: 'KẾT TINH & SẮC KÍ CỘT',
        tone: 'emerald',
        lines: [
          'Kết tinh: Tách chất rắn dựa vào độ tan khác nhau theo nhiệt độ (làm đường phèn)',
          'Sắc kí cột: Tách hỗn hợp phức tạp dựa vào tốc độ di chuyển khác nhau trên pha tĩnh',
        ],
      },
    ],
    balancedEquation: 'C2H5OH(l, 78,3 °C) -> C2H5OH(g) -> C2H5OH(l, tinh khiết)',
    expectedEquationKeywords: ['C2H5OH'],
    postLabQuestion: {
      question: 'Để tách hỗn hợp hai chất lỏng không tan vào nhau là nước và dầu ăn (hoặc ethyl acetate và nước), phương pháp đơn giản và hiệu quả nhất là:',
      options: ['Chưng cất phân đoạn', 'Chiết lỏng – lỏng bằng phễu chiết', 'Kết tinh lại', 'Thăng hoa'],
      correctIndex: 1,
      explanation: 'Hai chất lỏng không hòa tan vào nhau sẽ tách thành hai lớp riêng biệt theo khối lượng riêng nên tách dễ dàng bằng phễu chiết.',
    },
  },
  {
    id: 'g11-alkane-combustion',
    tabLabel: '16. Đốt cháy Alkane (CO₂/H₂O)',
    title: 'Phản ứng cháy hoàn toàn của Alkane & Nhận biết sản phẩm CO₂, H₂O',
    diagramTitle: 'Đốt cháy khí Methane (CH₄) và dẫn sản phẩm qua CuSO₄ khan & Nước vôi trong Ca(OH)₂',
    grade: 11,
    chapterLabel: 'Chương 4: Hydrocarbon (Alkane)',
    safetyLevel: 'high',
    safetyWarning:
      'Hỗn hợp khí CH4 với không khí (5–15% CH4) cực kỳ dễ nổ khi gặp tia lửa điện. Cần kiểm tra độ tinh khiết khí trước khi châm lửa đốt.',
    primaryActionActiveLabel: 'Tắt ngọn lửa đốt',
    primaryActionPausedLabel: 'Châm lửa đốt CH₄',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'NHẬN BIẾT HƠI NƯỚC BẰNG CuSO4 KHAN',
        tone: 'blue',
        lines: [
          'Bột CuSO4 khan màu TRẮNG gặp hơi H2O sinh ra lập tức chuyển sang màu XANH LAM (CuSO4·5H2O)',
          'Chứng tỏ trong thành phần alkane có nguyên tố Hydrogen (H)',
        ],
      },
      {
        title: 'NHẬN BIẾT KHÍ CO2 BẰNG NƯỚC VÔI TRONG',
        tone: 'emerald',
        lines: [
          'Khí CO2 dẫn vào bình Ca(OH)2 tạo kết tủa TRẮNG ĐỤC CaCO3↓',
          'Chứng tỏ trong thành phần alkane có nguyên tố Carbon (C)',
        ],
        highlight: 'CH4 + 2O2 ->(t°) CO2 + 2H2O (ΔrH° = -890 kJ — tỏa nhiệt rất mạnh)',
      },
      {
        title: 'ĐẶC ĐIỂM ĐỐT CHÁY ALKANE (CnH2n+2)',
        tone: 'amber',
        lines: [
          'Luôn thu được số mol H2O lớn hơn số mol CO2: n(H2O) > n(CO2)',
          'Số mol alkane bị đốt: n(alkane) = n(H2O) − n(CO2)',
        ],
      },
    ],
    balancedEquation: 'CH4 + 2O2 ->(t°) CO2 + 2H2O',
    expectedEquationKeywords: ['CH4', 'O2', 'CO2', 'H2O'],
    postLabQuestion: {
      question: 'Khi đốt cháy hoàn toàn một alkane mạch hở CnH2n+2, mối quan hệ đúng giữa số mol CO2 và số mol H2O thu được là:',
      options: [
        'n(CO2) > n(H2O)',
        'n(H2O) > n(CO2) và n(alkane) = n(H2O) − n(CO2)',
        'n(H2O) = n(CO2)',
        'Chỉ thu được CO2, không có H2O',
      ],
      correctIndex: 1,
      explanation: 'Phương trình cháy CnH2n+2 + (3n+1)/2 O2 -> nCO2 + (n+1)H2O luôn cho n(H2O) > n(CO2) và hiệu số bằng đúng số mol alkane.',
    },
  },

  // =========================================================================
  // HÓA HỌC 12 (+3 → TỔNG 17 THÍ NGHIỆM)
  // =========================================================================
  {
    id: 'g12-aminoacid-amphoteric',
    tabLabel: '15. Amino Acid & Quỳ tím',
    title: 'Thử màu Quỳ tím với Glycine, Lysine, Glutamic acid & Tính lưỡng tính',
    diagramTitle: 'Nhúng giấy quỳ tím vào 3 dung dịch Amino acid điển hình (Gly, Lys, Glu) ở 25 °C',
    grade: 12,
    chapterLabel: 'Chương 3: Hợp chất chứa Nitrogen (Amino acid)',
    safetyLevel: 'caution',
    safetyWarning:
      'Dung dịch amino acid tương đối an toàn; thí nghiệm giúp phân biệt nhanh số lượng nhóm chức –NH2 (base) và –COOH (acid) chỉ bằng mẩu giấy quỳ tím.',
    primaryActionActiveLabel: 'Nhấc giấy quỳ lên',
    primaryActionPausedLabel: 'Nhúng quỳ tím vào 3 ống',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'GLYCINE (H2N–CH2–COOH) — TRUNG TÍNH',
        tone: 'emerald',
        lines: [
          'Có 1 nhóm –NH2 và 1 nhóm –COOH cân bằng nhau (pH ≈ 6,0)',
          'Giấy quỳ tím KHÔNG ĐỔI MÀU (giữ nguyên màu tím)',
        ],
      },
      {
        title: 'LYSINE (2 NHÓM –NH2, 1 NHÓM –COOH) — BASE',
        tone: 'blue',
        lines: [
          'Số nhóm –NH2 > số nhóm –COOH → Dung dịch có môi trường kiềm (pH ≈ 9,7)',
          'Làm giấy quỳ tím chuyển sang màu XANH',
        ],
      },
      {
        title: 'GLUTAMIC ACID (1 NHÓM –NH2, 2 NHÓM –COOH) — ACID',
        tone: 'red',
        lines: [
          'Số nhóm –COOH > số nhóm –NH2 → Dung dịch có môi trường acid (pH ≈ 3,2)',
          'Làm giấy quỳ tím chuyển sang màu ĐỎ HỒNG',
        ],
        highlight: 'Amino acid có tính lưỡng tính: phản ứng với cả HCl và NaOH',
      },
    ],
    balancedEquation: 'H2N-CH2-COOH + NaOH -> H2N-CH2-COONa + H2O',
    expectedEquationKeywords: ['COOH', 'NaOH', 'H2O'],
    postLabQuestion: {
      question: 'Chỉ dùng giấy quỳ tím có thể phân biệt được 3 dung dịch riêng biệt nào sau đây?',
      options: [
        'Glycine, Alanine, Valine',
        'Glycine (không đổi màu), Lysine (hóa xanh) và Glutamic acid (hóa đỏ)',
        'Glucose, Saccharose, Tinh bột',
        'Ethanol, Glycerol, Phenol',
      ],
      correctIndex: 1,
      explanation: 'Glycine (1 NH2, 1 COOH) không đổi màu quỳ; Lysine (2 NH2, 1 COOH) làm quỳ hóa xanh; Glutamic acid (1 NH2, 2 COOH) làm quỳ hóa đỏ.',
    },
  },
  {
    id: 'g12-cell-battery-compare',
    tabLabel: '16. So sánh Pin điện hóa',
    title: 'Khảo sát Sức điện động chuẩn E°_pin của các cặp Pin Galvani',
    diagramTitle: 'So sánh trực tiếp sức điện động chuẩn (Vôn kế) & Độ sáng bóng LED của 4 cặp Pin Galvani',
    grade: 12,
    chapterLabel: 'Chương 5: Pin điện và Điện phân',
    safetyLevel: 'caution',
    safetyWarning:
      'Thay đổi cặp điện cực bên bảng điều khiển (Mg–Cu, Zn–Cu, Fe–Cu, Cu–Ag) để thấy rõ quy luật: hai kim loại càng cách xa nhau trong dãy thế điện cực chuẩn thì E°_pin càng lớn!',
    primaryActionActiveLabel: 'Ngắt mạch pin',
    primaryActionPausedLabel: 'Đóng mạch đo Vôn kế',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'CÔNG THỨC TÍNH SỨC ĐIỆN ĐỘNG CHUẨN',
        tone: 'emerald',
        lines: [
          'E°_pin = E°(cathode +) − E°(anode −)',
          'Kim loại có E° nhỏ hơn (tính khử mạnh hơn) làm cực âm (Anode, bị oxi hóa)',
        ],
        highlight: 'Mg–Cu: 2,696 V > Zn–Cu: 1,102 V > Fe–Cu: 0,780 V > Cu–Ag: 0,459 V',
      },
      {
        title: 'BẢNG THẾ ĐIỆN CỰC CHUẨN THAM CHIẾU',
        tone: 'blue',
        lines: [
          'E°(Mg^2+/Mg) = -2,356 V · E°(Zn^2+/Zn) = -0,762 V',
          'E°(Fe^2+/Fe) = -0,440 V · E°(Cu^2+/Cu) = +0,340 V · E°(Ag+/Ag) = +0,799 V',
        ],
      },
      {
        title: 'CHIỀU DÒNG ELECTRON & ĐỘ SÁNG LED',
        tone: 'amber',
        lines: [
          'Electron luôn đi ở mạch ngoài từ cực âm (Anode) sang cực dương (Cathode)',
          'E°_pin càng lớn → đèn LED càng sáng rực rỡ!',
        ],
      },
    ],
    balancedEquation: 'E°_pin = E°(cathode) - E°(anode)',
    expectedEquationKeywords: ['cathode', 'anode'],
    postLabQuestion: {
      question: 'Cho E°(Mg^2+/Mg) = -2,356 V; E°(Fe^2+/Fe) = -0,440 V; E°(Cu^2+/Cu) = +0,340 V; E°(Ag+/Ag) = +0,799 V. Pin Galvani nào có sức điện động chuẩn lớn nhất?',
      options: ['Pin Cu – Ag (0,459 V)', 'Pin Fe – Cu (0,780 V)', 'Pin Mg – Cu (2,696 V)', 'Pin Zn – Cu (1,102 V)'],
      correctIndex: 2,
      explanation: 'Khoảng cách thế điện cực giữa Mg (-2,356 V) và Cu (+0,340 V) là lớn nhất: E°_pin = 0,340 − (−2,356) = 2,696 V.',
    },
  },
  {
    id: 'g12-na2co3-nahco3-thermal',
    tabLabel: '17. Nhiệt phân NaHCO₃ vs Na₂CO₃',
    title: 'So sánh độ bền nhiệt của Baking Soda (NaHCO₃) & Soda (Na₂CO₃)',
    diagramTitle: 'Đun nóng song song NaHCO₃ và Na₂CO₃ — Dẫn khí sinh ra qua nước vôi trong Ca(OH)₂',
    grade: 12,
    chapterLabel: 'Chương 7: Nguyên tố nhóm IA và nhóm IIA',
    safetyLevel: 'caution',
    safetyWarning:
      'Khi đun nóng muối rắn trong ống nghiệm cần kẹp hơi chúc miệng ống xuống dưới để hơi nước ngưng tụ không chảy ngược xuống đáy ống đang nóng gây vỡ thủy tinh.',
    primaryActionActiveLabel: 'Tắt đèn cồn',
    primaryActionPausedLabel: 'Bật đèn cồn nhiệt phân',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'NHIỆT PHÂN NaHCO3 (BAKING SODA — KÉM BỀN NHIỆT)',
        tone: 'red',
        lines: [
          '2NaHCO3 ->(t°) Na2CO3 + CO2↑ + H2O',
          'Có giọt nước ngưng tụ trên thành ống và khí CO2 làm ĐỤC TRẮNG nước vôi trong Ca(OH)2',
        ],
        highlight: 'Ứng dụng: Làm bột nở bánh nướng & chữa cháy (sinh khí CO2)',
      },
      {
        title: 'Na2CO3 (SODA — BỀN NHIỆT)',
        tone: 'blue',
        lines: [
          'Muối carbonate của kim loại kiềm (Na2CO3, K2CO3) KHÔNG bị nhiệt phân ở nhiệt độ đèn cồn',
          'Ống nước vôi trong nối với Na2CO3 vẫn giữ nguyên trong suốt',
        ],
      },
      {
        title: 'PHÂN BIỆT NHANH Na2CO3 & NaHCO3',
        tone: 'emerald',
        lines: [
          'Cách 1: Đun nóng → chỉ NaHCO3 giải phóng khí CO2 làm đục nước vôi trong',
          'Cách 2: Thêm dung dịch CaCl2 → chỉ Na2CO3 tạo kết tủa trắng CaCO3↓ ngay ở nhiệt độ thường',
        ],
      },
    ],
    balancedEquation: '2NaHCO3 ->(t°) Na2CO3 + CO2↑ + H2O',
    expectedEquationKeywords: ['NaHCO3', 'Na2CO3', 'CO2'],
    postLabQuestion: {
      question: 'Vì sao NaHCO3 (baking soda) được dùng làm bột nở trong công nghiệp sản xuất bánh nướng?',
      options: [
        'Vì NaHCO3 có màu trắng sáng đẹp',
        'Vì khi nướng nóng, NaHCO3 dễ bị nhiệt phân giải phóng khí CO2 tạo các lỗ xốp làm bánh nở mềm',
        'Vì NaHCO3 phản ứng với O2 tạo thành đường ngọt',
        'Vì NaHCO3 bền nhiệt không bị phân hủy',
      ],
      correctIndex: 1,
      explanation: 'Khi gặp nhiệt độ lò nướng, 2NaHCO3 ->(t°) Na2CO3 + CO2↑ + H2O; các bọt khí CO2 và hơi nước thoát ra làm bột bánh phồng xốp.',
    },
  },
];
