import type { VirtualLabExperiment } from './virtualLabData';

export const TEXTBOOK_EXTRA_EXPERIMENTS: VirtualLabExperiment[] = [
  // =========================================================================
  // HÓA HỌC 10 — BỔ SUNG ĐỦ 12 THÍ NGHIỆM SGK KNTT (7/7 CHƯƠNG)
  // =========================================================================
  {
    id: 'g10-ionic-conductivity',
    tabLabel: '10. Dẫn điện Ion vs CHT',
    title: 'Thử tính dẫn điện của hợp chất Ion (NaCl) & Cộng hóa trị (Đường)',
    diagramTitle: 'Mạch điện thử tính dẫn điện: Tinh thể NaCl rắn, Dung dịch NaCl & Dung dịch Đường mía',
    grade: 10,
    chapterLabel: 'Chương 3: Liên kết hóa học',
    safetyLevel: 'caution',
    safetyWarning:
      'Sử dụng nguồn điện một chiều điện áp thấp (6V–9V) để thử tính dẫn điện; rửa sạch và lau khô hai điện cực carbon trước khi chuyển sang cốc hóa chất khác.',
    primaryActionActiveLabel: 'Ngắt công tắc điện',
    primaryActionPausedLabel: 'Đóng công tắc thử đèn',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'DUNG DỊCH NaCl (HỢP CHẤT ION TAN)',
        tone: 'emerald',
        lines: [
          'Trong nước, tinh thể NaCl phân li hoàn toàn thành ion tự do: NaCl -> Na+ + Cl-',
          'Các ion Na+ và Cl- chuyển động có hướng về hai điện cực → Bóng đèn SÁNG RÕ',
        ],
        highlight: 'Hợp chất ion dẫn điện khi tan trong nước hoặc nóng chảy',
      },
      {
        title: 'TINH THỂ NaCl RẮN (KHÔNG DẪN ĐIỆN)',
        tone: 'amber',
        lines: [
          'Ở trạng thái rắn, ion Na+ và Cl- bị giữ chặt tại các nút mạng tinh thể, không thể di chuyển tự do',
          'Không có dòng chuyển dời của hạt mang điện → Bóng đèn KHÔNG SÁNG',
        ],
      },
      {
        title: 'DUNG DỊCH ĐƯỜNG C12H22O11 (CỘNG HÓA TRỊ)',
        tone: 'blue',
        lines: [
          'Đường saccharose có liên kết cộng hóa trị, tan trong nước ở dạng phân tử trung hòa điện',
          'Không tạo ra ion tự do → Dung dịch KHÔNG DẪN ĐIỆN (đèn tắt)',
        ],
      },
    ],
    balancedEquation: 'NaCl(s) ->(H2O) Na+(aq) + Cl-(aq)',
    expectedEquationKeywords: ['NaCl', 'Na', 'Cl'],
    postLabQuestion: {
      question: 'Vì sao tinh thể muối ăn NaCl khan không dẫn điện nhưng dung dịch NaCl trong nước lại dẫn điện tốt?',
      options: [
        'Vì nước nguyên chất dẫn điện rất mạnh',
        'Vì khi hòa tan vào nước, mạng tinh thể NaCl bị phá vỡ giải phóng các ion Na+ và Cl- chuyển động tự do',
        'Vì NaCl rắn biến thành kim loại Na trong nước',
        'Vì dung dịch NaCl tạo ra các electron tự do như kim loại',
      ],
      correctIndex: 1,
      explanation: 'Ở trạng thái rắn các ion cố định tại nút mạng; khi hòa tan trong nước hoặc nóng chảy, ion Na+ và Cl- tự do di chuyển nên dẫn điện.',
    },
  },
  {
    id: 'g10-catalyst-h2o2',
    tabLabel: '11. Xúc tác MnO₂ + H₂O₂',
    title: 'Ảnh hưởng của chất xúc tác MnO₂ đến tốc độ phân hủy H₂O₂',
    diagramTitle: 'So sánh tốc độ phân hủy dung dịch H₂O₂ 3%: Không xúc tác vs Có bột MnO₂ & Thử tàn đóm đỏ',
    grade: 10,
    chapterLabel: 'Chương 6: Tốc độ phản ứng hóa học',
    safetyLevel: 'caution',
    safetyWarning:
      'Dung dịch H2O2 đậm đặc có thể làm trắng da và gây bỏng nhẹ; khi thử khí O2 bằng que đóm còn tàn đỏ tránh đưa quá sát miệng ống nghiệm đang bắn bọt.',
    primaryActionActiveLabel: 'Tạm dừng phản ứng',
    primaryActionPausedLabel: 'Bắt đầu phân hủy H₂O₂',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'ỐNG KHÔNG XÚC TÁC VS CÓ BỘT MnO2',
        tone: 'blue',
        lines: [
          'Ống 1 (chỉ có H2O2): Phân hủy cực kỳ chậm, hầu như không thấy bọt khí',
          'Ống 2 (thêm ít bột đen MnO2): Sủi bọt khí O2 mãnh liệt ngay lập tức, làm que đóm còn tàn đỏ BÙNG CHÁY sáng rực',
        ],
        highlight: '2H2O2 ->(MnO2) 2H2O + O2↑',
      },
      {
        title: 'CƠ CHẾ CỦA CHẤT XÚC TÁC',
        tone: 'emerald',
        lines: [
          'Chất xúc tác MnO2 làm GIẢM năng lượng hoạt hóa (Ea) của phản ứng',
          'Tăng mạnh số phân tử có đủ năng lượng va chạm hiệu quả → Tốc độ tăng vượt trội',
        ],
        highlight: 'Sau phản ứng, khối lượng và tính chất hóa học của MnO2 được bảo toàn',
      },
      {
        title: 'ỨNG DỤNG TRONG SINH HỌC & ĐỜI SỐNG',
        tone: 'amber',
        lines: [
          'Enzyme catalase trong khoai tây sống hoặc máu cũng xúc tác phân hủy nhanh nước oxi già H2O2 khi sát trùng vết thương',
        ],
      },
    ],
    balancedEquation: '2H2O2 ->(MnO2) 2H2O + O2↑',
    expectedEquationKeywords: ['H2O2', 'H2O', 'O2'],
    postLabQuestion: {
      question: 'Vai trò của bột MnO2 khi cho vào ống nghiệm chứa dung dịch H2O2 là gì?',
      options: [
        'Bị tiêu hao hết để sinh ra thêm lượng khí O2 gấp đôi',
        'Làm giảm năng lượng hoạt hóa giúp phản ứng phân hủy H2O2 xảy ra nhanh hơn nhiều, còn MnO2 không bị tiêu hao',
        'Làm tăng nhiệt độ sôi của nước',
        'Ức chế phản ứng không cho tạo khí O2',
      ],
      correctIndex: 1,
      explanation: 'MnO2 là chất xúc tác làm giảm năng lượng hoạt hóa Ea, đẩy nhanh tốc độ phân hủy H2O2 thành H2O và O2 mà bản thân không bị biến đổi sau phản ứng.',
    },
  },
  {
    id: 'g10-bleaching-cl2',
    tabLabel: '12. Tính tẩy màu Cl₂ & Javel',
    title: 'Tính tẩy màu của nước Chlorine (Cl₂ + H₂O) & Nước Javel (NaClO)',
    diagramTitle: 'So sánh tác dụng tẩy màu của khí Cl₂ trên mảnh giấy màu ẨM vs KHÔ và giấy quỳ tím ẩm',
    grade: 10,
    chapterLabel: 'Chương 7: Nguyên tố nhóm Halogen',
    safetyLevel: 'high',
    safetyWarning:
      'Khí Cl2 có màu vàng lục, mùi xốc và rất độc. Thực hiện thí nghiệm trong tủ hút kín và dùng bông tẩm dung dịch NaOH đặt ở miệng bình để hấp thụ khí Cl2 dư.',
    primaryActionActiveLabel: 'Khóa dòng khí Cl₂',
    primaryActionPausedLabel: 'Sục khí Cl₂ vào bình',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'PHẢN ỨNG TẠO ACID CÓ TÍNH OXI HÓA MẠNH HClO',
        tone: 'red',
        lines: [
          'Khí Cl2 phản ứng thuận nghịch với nước: Cl2 + H2O ⇌ HCl + HClO',
          'Hypochlorous acid (HClO) có tính oxi hóa rất mạnh, phá hủy các phân tử sắc tố hữu cơ',
        ],
        highlight: 'Giấy màu ẨM mất màu nhanh; giấy màu KHÔ giữ nguyên màu!',
      },
      {
        title: 'HIỆN TƯỢNG VỚI GIẤY QUỲ TÍM ẨM',
        tone: 'blue',
        lines: [
          'Giai đoạn 1: HCl tạo môi trường acid → Quỳ tím ẩm chuyển ĐỎ',
          'Giai đoạn 2: Ngay sau đó HClO tẩy trắng → Quỳ tím mất màu hoàn toàn',
        ],
      },
      {
        title: 'NƯỚC JAVEL (NaCl + NaClO)',
        tone: 'emerald',
        lines: [
          'Cl2 + 2NaOH -> NaCl + NaClO + H2O',
          'Trong không khí, NaClO phản ứng với CO2 và H2O tạo HClO giúp tẩy trắng vải và sát khuẩn',
        ],
        highlight: 'NaClO + CO2 + H2O -> NaHCO3 + HClO',
      },
    ],
    balancedEquation: 'Cl2 + H2O <-> HCl + HClO',
    expectedEquationKeywords: ['Cl2', 'H2O', 'HCl', 'HClO'],
    postLabQuestion: {
      question: 'Đưa mẩu giấy quỳ tím ẩm vào bình chứa khí Cl2, hiện tượng quan sát được theo đúng thứ tự là:',
      options: [
        'Quỳ tím chuyển sang màu xanh bền',
        'Quỳ tím hóa đỏ sau đó nhanh chóng bị mất màu trắng',
        'Không có hiện tượng gì xảy ra',
        'Quỳ tím chuyển sang màu vàng đậm',
      ],
      correctIndex: 1,
      explanation: 'Cl2 tác dụng với nước trên giấy ẩm tạo HCl (làm quỳ hóa đỏ) và HClO (có tính oxi hóa mạnh lập tức tẩy trắng giấy quỳ).',
    },
  },

  // =========================================================================
  // HÓA HỌC 11 — BỔ SUNG ĐỦ 13 THÍ NGHIỆM SGK KNTT (6/6 CHƯƠNG)
  // =========================================================================
  {
    id: 'g11-hydrolysis-salt',
    tabLabel: '10. Đo pH & Thủy phân muối',
    title: 'Đo pH và sự thủy phân của dung dịch muối (Na₂CO₃, AlCl₃, NaCl)',
    diagramTitle: 'Đo giá trị pH và màu giấy chỉ thị vạn năng của 3 dung dịch muối 0,1 M',
    grade: 11,
    chapterLabel: 'Chương 1: Cân bằng trong dung dịch nước',
    safetyLevel: 'caution',
    safetyWarning:
      'Dung dịch Na2CO3 có tính kiềm nhẹ, dung dịch AlCl3/FeCl3 có tính acid nhẹ; rửa sạch đầu điện cực pH bằng nước cất giữa các lần đo.',
    primaryActionActiveLabel: 'Rút đầu đo pH',
    primaryActionPausedLabel: 'Nhúng đầu đo pH & Chỉ thị',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'DUNG DỊCH Na2CO3 0,1 M (MÔI TRƯỜNG BASE, pH ≈ 11,6)',
        tone: 'blue',
        lines: [
          'Ion CO3^2- (gốc acid yếu) bị thủy phân nhận H+ từ nước:',
          'CO3^2- + H2O ⇌ HCO3- + OH- → [OH-] > [H+] → pH > 7 (chỉ thị hóa xanh lam đậm)',
        ],
      },
      {
        title: 'DUNG DỊCH AlCl3 0,1 M (MÔI TRƯỜNG ACID, pH ≈ 3,0)',
        tone: 'red',
        lines: [
          'Cation Al^3+ (hydrat hóa [Al(H2O)6]^3+) bị thủy phân tạo ion H+:',
          'Al^3+ + H2O ⇌ Al(OH)^2+ + H+ → pH < 7 (chỉ thị hóa đỏ cam)',
        ],
        highlight: 'Tương tự với muối FeCl3, NH4Cl (đều có pH < 7)',
      },
      {
        title: 'DUNG DỊCH NaCl 0,1 M (TRUNG TÍNH, pH = 7,0)',
        tone: 'emerald',
        lines: [
          'Ion Na+ (từ base mạnh) và Cl- (từ acid mạnh) đều KHÔNG bị thủy phân trong nước',
        ],
        highlight: 'Môi trường trung tính pH = 7,0 (chỉ thị giữ màu xanh lục chuẩn)',
      },
    ],
    balancedEquation: 'CO3^2- + H2O <-> HCO3- + OH-',
    expectedEquationKeywords: ['CO3', 'H2O', 'OH'],
    postLabQuestion: {
      question: 'Trong các dung dịch muối có cùng nồng độ 0,1 M sau đây, dung dịch nào làm giấy chỉ thị vạn năng hóa xanh (pH > 7)?',
      options: ['Dung dịch AlCl3', 'Dung dịch NaCl', 'Dung dịch Na2CO3', 'Dung dịch NH4Cl'],
      correctIndex: 2,
      explanation: 'Na2CO3 chứa anion CO3^2- bị thủy phân tạo OH- (CO3^2- + H2O ⇌ HCO3- + OH-) nên dung dịch có môi trường kiềm (pH > 7).',
    },
  },
  {
    id: 'g11-so2-properties',
    tabLabel: '11. Tính chất khí SO₂',
    title: 'Tính khử (SO₂ + Nước Br₂ / KMnO₄) & Tính Oxide acid của SO₂',
    diagramTitle: 'Sục khí SO₂ vào dung dịch nước Bromine (hoặc KMnO₄) và dung dịch Nước vôi trong Ca(OH)₂',
    grade: 11,
    chapterLabel: 'Chương 2: Nitrogen – Sulfur (Sulfur dioxide)',
    safetyLevel: 'high',
    safetyWarning:
      'Khí SO2 có mùi hắc khó chịu, là tác nhân chính gây mưa acid và kích ứng đường hô hấp. Phải tiến hành thí nghiệm trong tủ hút và xử lý khí dư bằng bông tẩm NaOH.',
    primaryActionActiveLabel: 'Khóa dòng khí SO₂',
    primaryActionPausedLabel: 'Sục khí SO₂ qua dung dịch',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'TÍNH KHỬ CỦA SO2 (MẤT MÀU NƯỚC Br2 & KMnO4)',
        tone: 'amber',
        lines: [
          'Trong SO2, lưu huỳnh có số oxi hóa trung gian +4 nên dễ tăng lên +6 khi gặp chất oxi hóa mạnh',
          'SO2 + Br2 + 2H2O -> H2SO4 + 2HBr (mất màu nâu cam của nước Br2)',
        ],
        highlight: '5SO2 + 2KMnO4 + 2H2O -> K2SO4 + 2MnSO4 + 2H2SO4 (mất màu tím)',
      },
      {
        title: 'TÍNH OXIDE ACID (SO2 + Ca(OH)2)',
        tone: 'blue',
        lines: [
          'Sục SO2 vào nước vôi trong dư xuất hiện kết tủa trắng CaSO3↓:',
          'SO2 + Ca(OH)2 -> CaSO3↓ + H2O',
        ],
        highlight: 'Nếu sục SO2 dư tiếp tục, kết tủa tan tạo Ca(HSO3)2 trong suốt',
      },
      {
        title: 'PHÂN BIỆT KHÍ SO2 VÀ KHÍ CO2',
        tone: 'emerald',
        lines: [
          'Cả SO2 và CO2 đều làm đục nước vôi trong, nhưng chỉ SO2 làm mất màu nước Br2 hoặc KMnO4',
        ],
      },
    ],
    balancedEquation: 'SO2 + Br2 + 2H2O -> H2SO4 + 2HBr',
    expectedEquationKeywords: ['SO2', 'Br2', 'H2SO4', 'HBr'],
    postLabQuestion: {
      question: 'Thuốc thử nào dùng để phân biệt nhanh hai khí không màu là CO2 và SO2?',
      options: [
        'Dung dịch nước vôi trong Ca(OH)2 dư',
        'Dung dịch nước Bromine (Br2) hoặc dung dịch KMnO4 loãng',
        'Dung dịch NaCl bão hòa',
        'Tàn đóm đỏ',
      ],
      correctIndex: 1,
      explanation: 'Cả hai khí đều làm đục nước vôi trong, nhưng chỉ SO2 có tính khử (S+4 → S+6) nên làm mất màu nước Br2 và dung dịch KMnO4.',
    },
  },
  {
    id: 'g11-arenes-toluene',
    tabLabel: '12. Arene (Benzene / Toluene)',
    title: 'Phân biệt Benzene & Toluene bằng dung dịch KMnO₄ khi đun nóng',
    diagramTitle: 'So sánh phản ứng của Benzene (C₆H₆) và Toluene (C₆H₅CH₃) với KMnO₄ ở 25 °C và 80 °C',
    grade: 11,
    chapterLabel: 'Chương 4: Hydrocarbon (Arene)',
    safetyLevel: 'high',
    safetyWarning:
      'Benzene và toluene đều là dung môi dễ cháy và có hơi độc (đặc biệt benzene độc hại với hệ tạo máu). Không dùng ngọn lửa trần, luôn đun cách thủy nhẹ trong tủ hút.',
    primaryActionActiveLabel: 'Tắt bếp cách thủy (25 °C)',
    primaryActionPausedLabel: 'Đun cách thủy (80 °C)',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'Ở NHIỆT ĐỘ THƯỜNG (25 °C)',
        tone: 'blue',
        lines: [
          'Cả Benzene và Toluene đều nhẹ hơn nước (tách lớp nổi trên) và KHÔNG làm mất màu dung dịch KMnO4',
          'Vòng benzene bền vững nên không bị oxi hóa bởi KMnO4 ở điều kiện thường',
        ],
      },
      {
        title: 'KHI ĐUN NÓNG (80 °C) — PHÂN BIỆT RÕ RỆT',
        tone: 'red',
        lines: [
          'Ống 1 (Benzene + KMnO4): Không phản ứng, dung dịch vẫn giữ nguyên màu TÍM',
          'Ống 2 (Toluene + KMnO4): Nhóm -CH3 bị oxi hóa thành -COOK → Mất màu tím và xuất hiện kết tủa nâu đen MnO2↓',
        ],
        highlight: 'C6H5CH3 + 2KMnO4 ->(t°) C6H5COOK + 2MnO2↓ + KOH + H2O',
      },
      {
        title: 'SO SÁNH VỚI STYRENE (C6H5–CH=CH2)',
        tone: 'emerald',
        lines: [
          'Styrene có nối đôi C=C ở nhánh nên làm mất màu KMnO4 và nước Br2 ngay ở nhiệt độ thường (25 °C)',
        ],
        highlight: 'Thứ tự nhận biết: Styrene (25 °C) → Toluene (80 °C) → Benzene (không đổi màu)',
      },
    ],
    balancedEquation: 'C6H5CH3 + 2KMnO4 ->(t°) C6H5COOK + 2MnO2↓ + KOH + H2O',
    expectedEquationKeywords: ['C6H5CH3', 'KMnO4', 'MnO2'],
    postLabQuestion: {
      question: 'Đun nóng hai ống nghiệm đựng Benzene và Toluene riêng biệt với dung dịch KMnO4. Hiện tượng xảy ra là:',
      options: [
        'Cả hai ống đều mất màu tím ngay lập tức',
        'Ống chứa Toluene làm mất màu tím KMnO4 và xuất hiện kết tủa nâu đen MnO2; ống chứa Benzene không đổi màu',
        'Ống chứa Benzene xuất hiện kết tủa trắng, còn Toluene không phản ứng',
        'Cả hai ống đều không có hiện tượng gì',
      ],
      correctIndex: 1,
      explanation: 'Khi đun nóng, nhánh -CH3 của toluene bị KMnO4 oxi hóa thành muối potassium benzoate (C6H5COOK) đồng thời sinh kết tủa nâu đen MnO2; benzene không phản ứng.',
    },
  },
  {
    id: 'g11-iodoform-test',
    tabLabel: '13. Alcohol + CuO & Iodoform',
    title: 'Oxi hóa Ethanol bằng CuO nóng & Phản ứng tạo Iodoform (CHI₃↓ vàng)',
    diagramTitle: 'Đốt dây CuO nhúng vào Ethanol (tạo Ethanal) & Thử phản ứng Iodoform của Acetone / Ethanal',
    grade: 11,
    chapterLabel: 'Chương 5 & 6: Alcohol & Hợp chất Carbonyl',
    safetyLevel: 'caution',
    safetyWarning:
      'Ethanol và acetone đều là chất lỏng dễ bay hơi và dễ cháy; tránh để lọ hóa chất gần ngọn lửa đèn cồn khi nung nóng dây đồng.',
    primaryActionActiveLabel: 'Tạm dừng phản ứng',
    primaryActionPausedLabel: 'Tiến hành thí nghiệm',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'OXI HÓA ALCOHOL BẬC I BẰNG CuO NÓNG',
        tone: 'red',
        lines: [
          'Dây đồng (Cu) nung đỏ ngoài không khí bị phủ lớp CuO màu đen',
          'Nhúng nhanh vào ống chứa Ethanol: CuO đen bị khử thành Cu ĐỎ SÁNG trở lại và xuất hiện mùi táo xanh của ethanal (CH3CHO)',
        ],
        highlight: 'CH3CH2OH + CuO ->(t°) CH3CHO + Cu↓ + H2O',
      },
      {
        title: 'PHẢN ỨNG TẠO IODOFORM (I2 / NaOH)',
        tone: 'amber',
        lines: [
          'Các hợp chất có nhóm CH3–CO– (acetaldehyde, acetone, methyl ketone) tác dụng với I2 trong NaOH',
          'Xuất hiện kết tủa tinh thể màu VÀNG tươi của iodoform (CHI3↓) có mùi đặc trưng (sát trùng)',
        ],
        highlight: 'CH3COCH3 + 3I2 + 4NaOH -> CHI3↓ (vàng) + CH3COONa + 3NaI + 3H2O',
      },
      {
        title: 'PHÂN BIỆT NHANH PROPANAL & ACETONE',
        tone: 'emerald',
        lines: [
          'Propanal (CH3CH2CHO): Tráng bạc với Tollens, KHÔNG tạo kết tủa vàng iodoform',
          'Acetone (CH3COCH3): KHÔNG tráng bạc, nhưng TẠO kết tủa vàng CHI3↓ với I2/NaOH',
        ],
      },
    ],
    balancedEquation: 'CH3COCH3 + 3I2 + 4NaOH -> CHI3↓ + CH3COONa + 3NaI + 3H2O',
    expectedEquationKeywords: ['CHI3', 'I2', 'NaOH'],
    postLabQuestion: {
      question: 'Hợp chất carbonyl nào sau đây tạo kết tủa màu vàng (CHI3) khi đun nhẹ với dung dịch I2 trong NaOH?',
      options: ['Formaldehyde (HCHO)', 'Propanal (CH3CH2CHO)', 'Acetone (CH3COCH3)', 'Benzaldehyde (C6H5CHO)'],
      correctIndex: 2,
      explanation: 'Acetone (CH3–CO–CH3) có nhóm methyl ketone (CH3–CO–) nên tham gia phản ứng tạo kết tủa vàng iodoform CHI3↓ với I2/NaOH.',
    },
  },

  // =========================================================================
  // HÓA HỌC 12 — BỔ SUNG ĐỦ 14 THÍ NGHIỆM SGK KNTT (8/8 CHƯƠNG)
  // =========================================================================
  {
    id: 'g12-starch-cellulose-hydrolysis',
    tabLabel: '10. Thủy phân Tinh bột / Sac',
    title: 'Thủy phân Tinh bột & Saccharose trong môi trường Acid (Thử Cu(OH)₂)',
    diagramTitle: 'Đun nóng Tinh bột / Saccharose với H₂SO₄ loãng → Trung hòa NaHCO₃ → Thử Glucose bằng Cu(OH)₂/t°',
    grade: 12,
    chapterLabel: 'Chương 2: Carbohydrate (Saccharose – Tinh bột – Cellulose)',
    safetyLevel: 'caution',
    safetyWarning:
      'Bước trung hòa acid dư bằng NaHCO3 (hoặc NaOH) trước khi thêm Cu(OH)2 là bắt buộc để kết tủa Cu(OH)2 không bị H2SO4 hòa tan mất. Lưu ý bọt khí CO2 sủi mạnh khi thêm NaHCO3.',
    primaryActionActiveLabel: 'Tạm dừng các bước',
    primaryActionPausedLabel: 'Chạy quy trình 3 bước',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'BƯỚC 1: THỦY PHÂN TRONG MÔI TRƯỜNG ACID (H+)',
        tone: 'amber',
        lines: [
          'Tinh bột: (C6H10O5)n + nH2O ->(H+, t°) nC6H12O6 (Glucose)',
          'Saccharose: C12H22O11 + H2O ->(H+, t°) C6H12O6 (Glucose) + C6H12O6 (Fructose)',
        ],
      },
      {
        title: 'BƯỚC 2: TRUNG HÒA ACID DƯ BẰNG NaHCO3',
        tone: 'blue',
        lines: [
          'H2SO4 + 2NaHCO3 -> Na2SO4 + 2CO2↑ + 2H2O (sủi bọt khí đến khi hết sủi)',
          'Đảm bảo môi trường kiềm cho bước thử Cu(OH)2 hoặc thuốc thử Tollens tiếp theo',
        ],
      },
      {
        title: 'BƯỚC 3: THỬ SẢN PHẨM VỚI Cu(OH)2 / NaOH (t°)',
        tone: 'red',
        lines: [
          'Ống đối chứng (chưa thủy phân): Tinh bột / Saccharose KHÔNG tạo kết tủa đỏ gạch',
          'Ống đã thủy phân: Xuất hiện kết tủa ĐỎ GẠCH Cu2O↓ chứng tỏ đã tạo thành Glucose!',
        ],
        highlight: 'Chứng minh tinh bột & saccharose thủy phân sinh monosaccharide có tính khử',
      },
    ],
    balancedEquation: '(C6H10O5)n + nH2O ->(H+, t°) nC6H12O6',
    expectedEquationKeywords: ['C6H10O5', 'H2O', 'C6H12O6'],
    postLabQuestion: {
      question: 'Trong thí nghiệm thủy phân tinh bột bằng H2SO4 loãng rồi thử sản phẩm bằng Cu(OH)2/OH-, vì sao phải trung hòa dung dịch sau thủy phân bằng NaHCO3 trước?',
      options: [
        'Để làm tăng độ ngọt của tinh bột',
        'Để loại bỏ hết acid H2SO4 dư, tránh làm hòa tan kết tủa Cu(OH)2 trước khi đun nóng',
        'Để biến glucose thành tinh bột trở lại',
        'Để tạo kết tủa trắng BaSO4',
      ],
      correctIndex: 1,
      explanation: 'Nếu còn H2SO4 dư, Cu(OH)2 sẽ bị acid hòa tan thành CuSO4 nên không thể xảy ra phản ứng oxi hóa glucose trong môi trường kiềm tạo Cu2O↓ đỏ gạch.',
    },
  },
  {
    id: 'g12-protein-coagulation',
    tabLabel: '11. Đông tụ Protein & HNO₃',
    title: 'Sự đông tụ Protein (Nhiệt / Acid / Ethanol) & Phản ứng màu với HNO₃ đặc',
    diagramTitle: 'Khảo sát sự đông tụ Lòng trắng trứng (Albumin) khi đun nóng, thêm Ethanol và HNO₃ đặc',
    grade: 12,
    chapterLabel: 'Chương 3: Hợp chất chứa Nitrogen (Protein)',
    safetyLevel: 'high',
    safetyWarning:
      'HNO3 đặc có tính oxi hóa rất mạnh và gây bỏng vàng trên da (phản ứng với protein keratin của da). Luôn mang găng tay và dùng ống nhỏ giọt cẩn thận.',
    primaryActionActiveLabel: 'Tạm dừng thí nghiệm',
    primaryActionPausedLabel: 'Tiến hành tác động',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'ĐÔNG TỤ PROTEIN BỞI NHIỆT ĐỘ & ETHANOL',
        tone: 'blue',
        lines: [
          'Khi đun nóng (hoặc thêm acid, base mạnh, ethanol, muối kim loại nặng), cấu trúc không gian bậc cao của protein bị phá vỡ',
          'Dung dịch lòng trắng trứng trong suốt chuyển sang kết tủa TRẮNG ĐỤC đông đặc (không thuận nghịch)',
        ],
        highlight: 'Ứng dụng đời sống: Luộc trứng, nấu riêu cua, làm đậu phụ',
      },
      {
        title: 'PHẢN ỨNG MÀU VỚI HNO3 ĐẶC (XANTHOPROTEIC)',
        tone: 'amber',
        lines: [
          'Các gốc amino acid có vòng thơm (tyrosine, phenylalanine) trong protein bị nitro hóa bởi HNO3 đặc',
          'Xuất hiện kết tủa đông tụ màu VÀNG đặc trưng (đậm hơn khi đun nhẹ)',
        ],
        highlight: 'Giải thích vì sao da tay bị vàng khi vô tình dính HNO3 đặc',
      },
      {
        title: 'TỔNG HỢP 2 PHẢN ỨNG MÀU NHẬN BIẾT PROTEIN',
        tone: 'emerald',
        lines: [
          '1. Với Cu(OH)2/OH- → Dung dịch phức màu TÍM (Biuret)',
          '2. Với HNO3 đặc → Kết tủa màu VÀNG (Xanthoproteic)',
        ],
      },
    ],
    balancedEquation: 'Albumin (lỏng) ->(t° / HNO3 đặc) Protein đông tụ màu vàng',
    expectedEquationKeywords: ['HNO3', 'Protein'],
    postLabQuestion: {
      question: 'Nhỏ vài giọt dung dịch HNO3 đặc vào ống nghiệm chứa dung dịch lòng trắng trứng (albumin), hiện tượng quan sát được là:',
      options: [
        'Dung dịch chuyển sang màu tím xanh',
        'Xuất hiện kết tủa đông tụ màu vàng đặc trưng',
        'Sủi bọt khí không màu và tan hoàn toàn',
        'Xuất hiện lớp gương bạc sáng bóng',
      ],
      correctIndex: 1,
      explanation: 'HNO3 đặc vừa làm đông tụ protein vừa thực hiện phản ứng nitro hóa vòng thơm trong phân tử protein tạo chất rắn màu vàng.',
    },
  },
  {
    id: 'g12-polymer-nylon',
    tabLabel: '12. Điều chế tơ Nylon-6,6',
    title: 'Trùng ngưng mặt phân cách tạo tơ Nylon-6,6 & Phân biệt Polymer',
    diagramTitle: 'Kéo sợi tơ Nylon-6,6 liên tục từ mặt phân cách hai lớp dung dịch Hexamethylenediamine & Adipoyl chloride',
    grade: 12,
    chapterLabel: 'Chương 4: Polymer',
    safetyLevel: 'caution',
    safetyWarning:
      'Dung dịch adipoyl chloride trong dung môi hữu cơ (hexane/cyclohexane) dễ cháy và sinh một ít hơi HCl; dùng kẹp gắp kéo sợi tơ và rửa sạch bằng nước trước khi cầm tay.',
    primaryActionActiveLabel: 'Dừng kéo sợi tơ',
    primaryActionPausedLabel: 'Quay trục kéo sợi Nylon-6,6',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'PHẢN ỨNG TRÙNG NGƯNG MẶT PHÂN CÁCH',
        tone: 'blue',
        lines: [
          'Lớp dưới (nước): H2N–[CH2]6–NH2 (hexamethylenediamine) + NaOH',
          'Lớp trên (dung môi hữu cơ): ClOC–[CH2]4–COCl (adipoyl chloride)',
          'Tại bề mặt tiếp xúc hai lớp chất lỏng, phản ứng xảy ra tức thì tạo màng polymer Nylon-6,6 dai bền',
        ],
        highlight: 'Mắt xích: –NH–[CH2]6–NH–CO–[CH2]4–CO– (Polyamide)',
      },
      {
        title: 'ĐẶC ĐIỂM CỦA TƠ POLYAMIDE (NYLON-6,6)',
        tone: 'amber',
        lines: [
          'Kém bền trong môi trường acid mạnh hoặc kiềm mạnh vì chứa các liên kết amide (–CO–NH–) dễ bị thủy phân',
        ],
        highlight: 'Nên giặt quần áo tơ nylon/lụa tơ tằm bằng xà phòng trung tính',
      },
      {
        title: 'PHÂN BIỆT POLYMER NHIỆT DẺO VS NHIỆT RẮN',
        tone: 'emerald',
        lines: [
          'Nhiệt dẻo (PE, PP, PVC, Nylon-6,6): Mạch không phân nhánh → Nóng chảy khi đun, tái chế được',
          'Nhiệt rắn / Mạng không gian (Nhựa bakelite, cao su lưu hóa): Không nóng chảy mà phân hủy ở nhiệt độ cao',
        ],
      },
    ],
    balancedEquation: 'nH2N-[CH2]6-NH2 + nHOOC-[CH2]4-COOH -> [-NH-[CH2]6-NH-CO-[CH2]4-CO-]n + 2nH2O',
    expectedEquationKeywords: ['NH', 'CO', 'H2O'],
    postLabQuestion: {
      question: 'Vì sao các loại vải dệt từ tơ Nylon-6,6 hoặc tơ tằm kém bền khi giặt trong dung dịch xà phòng có tính kiềm mạnh hoặc ngâm trong acid?',
      options: [
        'Vì chúng tan ngay trong nước lạnh',
        'Vì mạch polymer chứa nhóm amide (–CO–NH–) dễ bị thủy phân trong môi trường acid hoặc kiềm',
        'Vì chúng bị oxi hóa bởi khí N2 trong không khí',
        'Vì chúng có cấu trúc mạng không gian giòn',
      ],
      correctIndex: 1,
      explanation: 'Tơ polyamide (Nylon-6,6, tơ capron) và tơ tằm đều chứa liên kết –CO–NH– nên dễ bị thủy phân cắt mạch trong môi trường acid hoặc base mạnh.',
    },
  },
  {
    id: 'g12-metal-reactivity',
    tabLabel: '13. Kim loại + Muối & Nhiệt nhôm',
    title: 'Đinh sắt trong dung dịch CuSO₄ & Phản ứng Nhiệt nhôm (Al + Fe₂O₃)',
    diagramTitle: 'Phản ứng đẩy kim loại (Fe + CuSO₄) & Phương pháp Nhiệt luyện điều chế Sắt nóng chảy',
    grade: 12,
    chapterLabel: 'Chương 6: Đại cương về Kim loại',
    safetyLevel: 'high',
    safetyWarning:
      'Phản ứng nhiệt nhôm (Al + Fe2O3) tỏa nhiệt cực lớn lên tới > 2000 °C làm nóng chảy sắt kim loại và bắn tia lửa sáng chói. Chỉ thực hiện ngoài trời với kính chắn nhiệt chuyên dụng.',
    primaryActionActiveLabel: 'Tạm dừng phản ứng',
    primaryActionPausedLabel: 'Khởi động phản ứng',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'ĐINH SẮT (Fe) NHÚNG TRONG DUNG DỊCH CuSO4',
        tone: 'blue',
        lines: [
          'Fe có tính khử mạnh hơn Cu (E°(Fe^2+/Fe) = -0,44 V < E°(Cu^2+/Cu) = +0,34 V)',
          'Lớp kim loại Đồng (Cu) màu đỏ nâu bám dày lên đinh sắt; màu xanh lam dung dịch CuSO4 nhạt dần',
        ],
        highlight: 'Fe + CuSO4 -> FeSO4 + Cu↓ (Khối lượng đinh sắt tăng: Δm = 64 − 56 = +8 g/mol)',
      },
      {
        title: 'PHẢN ỨNG NHIỆT NHÔM (HÀN ĐƯỜNG RAY TÀU HỎA)',
        tone: 'red',
        lines: [
          'Ở nhiệt độ cao (mồi bằng dải Mg cháy), Al khử mạnh Fe2O3 tạo sắt nóng chảy trắng sáng',
          '2Al + Fe2O3 ->(t°) Al2O3 + 2Fe (tỏa nhiệt rất lớn ~850 kJ/mol)',
        ],
        highlight: 'Ứng dụng thực tiễn: Hàn nối đường ray xe lửa ngay tại công trường',
      },
      {
        title: '3 PHƯƠNG PHÁP TÁCH KIM LOẠI CÔNG NGHIỆP',
        tone: 'emerald',
        lines: [
          '1. Điện phân nóng chảy: Kim loại hoạt động mạnh (K, Na, Ca, Mg, Al)',
          '2. Nhiệt luyện (CO, C, H2, Al): Kim loại trung bình (Zn, Fe, Sn, Pb, Cu)',
          '3. Thủy luyện: Kim loại hoạt động yếu (Cu, Ag, Au)',
        ],
      },
    ],
    balancedEquation: '2Al + Fe2O3 ->(t°) Al2O3 + 2Fe',
    expectedEquationKeywords: ['Al', 'Fe2O3', 'Fe'],
    postLabQuestion: {
      question: 'Ngâm một chiếc đinh sắt sạch vào dung dịch CuSO4 dư một thời gian, rút ra làm khô và cân lại. Nhận xét nào sau đây ĐÚNG?',
      options: [
        'Không có phản ứng hóa học xảy ra',
        'Có lớp đồng màu đỏ bám lên đinh sắt, màu xanh dung dịch nhạt dần và khối lượng đinh sắt tăng lên',
        'Khối lượng đinh sắt giảm đi vì Fe nặng hơn Cu',
        'Dung dịch chuyển sang màu đỏ nâu sậm',
      ],
      correctIndex: 1,
      explanation: 'Fe đẩy Cu ra khỏi CuSO4 theo tỉ lệ 1:1 (Fe + Cu^2+ -> Fe^2+ + Cu). Cứ 56 g Fe tan ra có 64 g Cu bám vào nên khối lượng đinh sắt tăng thêm 8 g/mol phản ứng.',
    },
  },
  {
    id: 'g12-alkali-flame-hardwater',
    tabLabel: '14. Ngọn lửa IA/IIA & Nước cứng',
    title: 'Thử màu ngọn lửa kim loại IA–IIA & Làm mềm Nước cứng (Ca²⁺, Mg²⁺)',
    diagramTitle: 'Phổ màu ngọn lửa đặc trưng (Li, Na, K, Ca, Ba) & Làm mềm nước cứng bằng đun sôi / Na₂CO₃',
    grade: 12,
    chapterLabel: 'Chương 7: Nguyên tố nhóm IA và nhóm IIA',
    safetyLevel: 'caution',
    safetyWarning:
      'Khi đốt thử màu ngọn lửa bằng dây platinum/nichrome cần nhúng rửa dây bằng HCl loãng và nung sạch trước mỗi mẫu muối để không bị lẫn màu vàng rất nhạy của ion Na+.',
    primaryActionActiveLabel: 'Tắt đèn đốt / Tạm dừng',
    primaryActionPausedLabel: 'Đốt thử màu / Xử lý nước',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'MÀU NGỌN LỬA ĐẶC TRƯNG NHÓM IA & IIA',
        tone: 'amber',
        lines: [
          'Li+: Đỏ tía · Na+: Vàng tươi · K+: Tím hoa cà (nhạt)',
          'Ca^2+: Đỏ cam · Sr^2+: Đỏ son · Ba^2+: Xanh lục vàng',
        ],
        highlight: 'Ứng dụng: Nhận biết nhanh ion kim loại & chế tạo pháo hoa màu sắc',
      },
      {
        title: 'LÀM MỀM NƯỚC CỨNG TẠM THỜI (ĐUN SÔI)',
        tone: 'blue',
        lines: [
          'Nước cứng tạm thời chứa Ca(HCO3)2, Mg(HCO3)2 → Khi đun sôi bị phân hủy kết tủa cặn:',
          'Ca(HCO3)2 ->(t°) CaCO3↓ + CO2↑ + H2O',
        ],
      },
      {
        title: 'LÀM MỀM NƯỚC CỨNG VĨNH CỬU & TOÀN PHẦN (Na2CO3 / Na3PO4)',
        tone: 'emerald',
        lines: [
          'Dùng soda (Na2CO3) hoặc Na3PO4 kết tủa hoàn toàn cả Ca^2+ và Mg^2+:',
          'Ca^2+ + CO3^2- -> CaCO3↓ · Mg^2+ + CO3^2- -> MgCO3↓',
        ],
        highlight: 'Nước sau khi làm mềm tạo rất nhiều bọt xà phòng và không đóng cặn nồi hơi',
      },
    ],
    balancedEquation: 'Ca(HCO3)2 ->(t°) CaCO3↓ + CO2↑ + H2O',
    expectedEquationKeywords: ['Ca(HCO3)2', 'CaCO3', 'CO2'],
    postLabQuestion: {
      question: 'Hóa chất nào sau đây có thể làm mềm được CẢ nước cứng tạm thời lẫn nước cứng vĩnh cửu (chứa Ca^2+, Mg^2+, Cl-, SO4^2-, HCO3-)?',
      options: ['Dung dịch HCl', 'Dung dịch Na2CO3 (hoặc Na3PO4)', 'Dung dịch NaCl', 'Dung dịch Ca(OH)2 dư'],
      correctIndex: 1,
      explanation: 'Ion CO3^2- trong Na2CO3 (và PO4^3- trong Na3PO4) kết tủa toàn bộ ion Ca^2+ và Mg^2+ khỏi dung dịch bất kể đi kèm anion nào.',
    },
  },
];
