import type { VirtualLabExperiment } from './virtualLabData';

export const EXPANDED_VIRTUAL_LAB_EXPERIMENTS: VirtualLabExperiment[] = [
  // =========================================================================
  // HÓA HỌC 10 (+6 → TỔNG 21 THÍ NGHIỆM)
  // =========================================================================
  {
    id: 'g10-flame-quantum',
    tabLabel: '16. Quang phổ & Bước nhảy Bohr',
    title: 'Quang phổ vạch phát xạ & Bước nhảy Electron theo mô hình Bohr',
    diagramTitle: 'Kích thích electron nhảy lên mức năng lượng cao và phát xạ photon đặc trưng (H, Li, Na, K)',
    grade: 10,
    chapterLabel: 'Chương 1: Cấu tạo nguyên tử',
    safetyLevel: 'caution',
    safetyWarning:
      'Đèn quang phổ nguyên tử hoạt động ở điện áp cao; không chạm tay vào điện cực và không nhìn trực tiếp vào nguồn tia tử ngoại (UV).',
    primaryActionActiveLabel: 'Tạm dừng phát xạ',
    primaryActionPausedLabel: 'Kích thích electron',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'SỰ LƯỢNG TỬ HÓA NĂNG LƯỢNG ELECTRON',
        tone: 'blue',
        lines: [
          'Electron chỉ tồn tại trên các lớp (quỹ đạo) năng lượng xác định K(n=1), L(n=2), M(n=3), N(n=4)...',
          'Khi hấp thụ năng lượng, electron nhảy lên mức cao; khi rơi về mức thấp hơn sẽ phát ra photon có bước sóng λ xác định',
        ],
        highlight: 'ΔE = E_cao − E_thấp = h·c / λ',
      },
      {
        title: 'QUANG PHỔ VẠCH ĐẶC TRƯNG NGUYÊN TỐ',
        tone: 'amber',
        lines: [
          'Hydrogen (dãy Balmer): Vạch đỏ 656 nm (3→2), lam 486 nm (4→2), chàm 434 nm (5→2)',
          'Sodium (Na): Vạch kép vàng rực 589 nm; Lithium (Li): Đỏ son 671 nm; Potassium (K): Tím 766/404 nm',
        ],
      },
      {
        title: 'ỨNG DỤNG PHÂN TÍCH QUANG PHỔ',
        tone: 'emerald',
        lines: [
          'Mỗi nguyên tố có bộ vạch quang phổ riêng như "dấu vân tay" giúp xác định thành phần các ngôi sao và hợp kim',
        ],
      },
    ],
    balancedEquation: 'E_photon = h·ν = h·c / λ',
    expectedEquationKeywords: ['E', 'h', 'λ'],
    postLabQuestion: {
      question: 'Hiện tượng phát ra vạch quang phổ có màu sắc xác định xảy ra khi nào?',
      options: [
        'Khi hạt nhân nguyên tử phân rã phóng xạ',
        'Khi electron chuyển từ mức năng lượng cao về mức năng lượng thấp hơn và phát xạ photon',
        'Khi electron đứng yên mãi trên lớp vỏ ngoài cùng',
        'Khi nguyên tử nhận thêm neutron vào hạt nhân',
      ],
      correctIndex: 1,
      explanation: 'Khi electron chuyển từ trạng thái kích thích (n cao) về trạng thái có năng lượng thấp hơn, phần năng lượng dư ΔE được giải phóng dưới dạng bức xạ điện từ (photon).',
    },
  },
  {
    id: 'g10-periodic-radius',
    tabLabel: '17. Bán kính & Độ âm điện',
    title: 'Quy luật biến đổi Bán kính nguyên tử & Độ âm điện trong Bảng tuần hoàn',
    diagramTitle: 'So sánh bán kính (pm) và độ âm điện Pauling theo Chu kỳ 3 (Na → Cl) và Nhóm IA (Li → Cs)',
    grade: 10,
    chapterLabel: 'Chương 2: Bảng tuần hoàn các nguyên tố hóa học',
    safetyLevel: 'caution',
    safetyWarning:
      'Thí nghiệm mô phỏng cấu trúc vi mô; lưu ý các kim loại kiềm (Na, K, Cs) trong thực tế phản ứng rất mãnh liệt với nước và hơi ẩm.',
    primaryActionActiveLabel: 'Tạm dừng so sánh',
    primaryActionPausedLabel: 'Chạy quét xu hướng',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'TRONG MỘT CHU KỲ (TRÁI → PHẢI: Na → Cl)',
        tone: 'blue',
        lines: [
          'Số lớp electron KHÔNG đổi (3 lớp), nhưng điện tích hạt nhân Z tăng dần từ +11 đến +17',
          'Lực hút hạt nhân lên lớp vỏ mạnh dần → Bán kính nguyên tử GIẢM dần (186 pm → 99 pm)',
        ],
        highlight: 'Chu kỳ (trái → phải): Bán kính giảm • Độ âm điện tăng • Tính phi kim tăng',
      },
      {
        title: 'TRONG MỘT NHÓM A (TRÊN → DƯỚI: Li → Cs)',
        tone: 'amber',
        lines: [
          'Số lớp electron TĂNG dần (từ 2 lớp lên 6 lớp) → Lớp vỏ ngoài cùng xa hạt nhân hơn',
          'Bán kính nguyên tử TĂNG nhanh (152 pm → 265 pm), độ âm điện GIẢM dần (0,98 → 0,79)',
        ],
        highlight: 'Nhóm A (trên → dưới): Bán kính tăng • Độ âm điện giảm • Tính kim loại tăng',
      },
      {
        title: 'NGUYÊN TỐ CÓ ĐỘ ÂM ĐIỆN LỚN NHẤT',
        tone: 'emerald',
        lines: [
          'Fluorine (F) có độ âm điện lớn nhất trong bảng tuần hoàn (χ = 3,98) và là phi kim mạnh nhất',
        ],
      },
    ],
    balancedEquation: 'R(Na) > R(Mg) > R(Al) > R(Si) > R(P) > R(S) > R(Cl)',
    expectedEquationKeywords: ['Na', 'Cl'],
    postLabQuestion: {
      question: 'Trong Chu kỳ 3, đi từ Sodium (Z = 11) đến Chlorine (Z = 17), bán kính nguyên tử biến đổi như thế nào?',
      options: [
        'Tăng dần do số electron tăng',
        'Giảm dần do cùng 3 lớp electron nhưng điện tích hạt nhân tăng hút lớp vỏ chặt hơn',
        'Không thay đổi vì cùng số lớp electron',
        'Tăng rồi giảm ở giữa chu kỳ',
      ],
      correctIndex: 1,
      explanation: 'Cùng có 3 lớp electron nhưng Z tăng từ 11 lên 17 làm lực hút tĩnh điện của hạt nhân tăng mạnh, kéo các lớp electron lại gần hơn.',
    },
  },
  {
    id: 'g10-hydrogen-bond',
    tabLabel: '18. Liên kết Hydrogen & Nước đá',
    title: 'Liên kết Hydrogen & Giải thích hiện tượng Nước đá nổi trên nước lỏng',
    diagramTitle: 'So sánh mạng tinh thể rỗng của nước đá (0 °C) với cấu trúc nén chặt của nước lỏng (4 °C)',
    grade: 10,
    chapterLabel: 'Chương 3: Liên kết hóa học',
    safetyLevel: 'caution',
    safetyWarning:
      'Thí nghiệm mô phỏng cấu trúc phân tử nước theo nhiệt độ; an toàn tuyệt đối.',
    primaryActionActiveLabel: 'Tạm dừng dao động nhiệt',
    primaryActionPausedLabel: 'Chạy dao động phân tử',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'BẢN CHẤT LIÊN KẾT HYDROGEN (O–H···O)',
        tone: 'blue',
        lines: [
          'Hình thành giữa nguyên tử H mang một phần điện tích dương (δ+) với nguyên tử O có độ âm điện lớn còn cặp electron tự do (δ−)',
          'Ký hiệu bằng dấu ba chấm (···); yếu hơn liên kết cộng hóa trị nhưng mạnh hơn tương tác van der Waals',
        ],
        highlight: 'Làm tăng mạnh nhiệt độ sôi của H2O (100 °C), HF (19,5 °C), NH3 (−33 °C)',
      },
      {
        title: 'VÌ SAO NƯỚC ĐÁ NỔI TRÊN NƯỚC LỎNG?',
        tone: 'emerald',
        lines: [
          'Ở 0 °C (nước đá), mỗi phân tử H2O tạo đủ 4 liên kết hydrogen bền vững tạo mạng tinh thể lục giác RỖNG → thể tích lớn, D = 0,917 g/cm³',
          'Ở 4 °C (nước lỏng), một phần liên kết H bị đứt gãy giúp các phân tử chen khít hơn → D đạt cực đại 1,000 g/cm³',
        ],
        highlight: 'D(nước đá) < D(nước lỏng) ⇒ Băng nổi bảo vệ sinh vật thủy sinh mùa đông',
      },
      {
        title: 'SO SÁNH H2O VỚI H2S',
        tone: 'amber',
        lines: [
          'Dù M(H2O) = 18 < M(H2S) = 34, nhưng H2O sôi ở 100 °C còn H2S là chất khí (−60 °C) nhờ liên kết hydrogen liên phân tử',
        ],
      },
    ],
    balancedEquation: 'H–O–H ··· O(H)2',
    expectedEquationKeywords: ['H', 'O'],
    postLabQuestion: {
      question: 'Nguyên nhân chính khiến nước đá (0 °C) có khối lượng riêng nhỏ hơn nước lỏng (4 °C) và nổi trên mặt nước là gì?',
      options: [
        'Phân tử nước đá nặng hơn phân tử nước lỏng',
        'Trong nước đá, các phân tử H2O liên kết hydrogen tạo cấu trúc tinh thể rỗng có nhiều khoảng trống',
        'Nước đá không chứa liên kết cộng hóa trị',
        'Nước đá chứa bọt khí O2 bị hòa tan',
      ],
      correctIndex: 1,
      explanation: 'Các liên kết hydrogen định hướng trong tinh thể nước đá tạo cấu trúc tứ diện rỗng khiến cùng một khối lượng nước chiếm thể tích lớn hơn khi đóng băng.',
    },
  },
  {
    id: 'g10-redox-cu-agno3',
    tabLabel: '19. Dây Cu + AgNO₃ (Oxi hóa – Khử)',
    title: 'Phản ứng Oxi hóa – Khử: Dây Đồng (Cu) mọc tinh thể Bạc trong dung dịch AgNO₃',
    diagramTitle: 'Quan sát tinh thể Ag bám lấp lánh trên dây Cu và dung dịch chuyển dần sang xanh lam Cu(NO₃)₂',
    grade: 10,
    chapterLabel: 'Chương 4: Phản ứng oxi hóa – khử',
    safetyLevel: 'caution',
    safetyWarning:
      'Dung dịch AgNO3 gây vết ố đen trên da (do bị khử thành Ag kim loại dưới ánh sáng) và gây kích ứng mắt. Đeo găng tay khi thao tác.',
    primaryActionActiveLabel: 'Tạm dừng kết tinh',
    primaryActionPausedLabel: 'Nhúng dây Cu vào AgNO₃',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'QUÁ TRÌNH OXI HÓA & QUÁ TRÌNH KHỬ',
        tone: 'blue',
        lines: [
          'Chất khử Cu bị oxi hóa (nhường 2e): Cu⁰ → Cu²⁺ + 2e (số oxi hóa tăng từ 0 lên +2)',
          'Chất oxi hóa Ag⁺ bị khử (nhận 1e): Ag⁺ + 1e → Ag⁰ (số oxi hóa giảm từ +1 về 0)',
        ],
        highlight: 'Cu + 2AgNO3 -> Cu(NO3)2 + 2Ag↓',
      },
      {
        title: 'HIỆN TƯỢNG QUAN SÁT THỰC NGHIỆM',
        tone: 'emerald',
        lines: [
          'Lớp tinh thể bạc (Ag) màu trắng xám sáng lấp lánh bám dày dần như "cây bạc" trên bề mặt dây đồng',
          'Dung dịch ban đầu không màu chuyển dần sang màu xanh lam đặc trưng của ion [Cu(H2O)6]²⁺',
        ],
      },
      {
        title: 'THAY ĐỔI KHỐI LƯỢNG THANH ĐỒNG',
        tone: 'amber',
        lines: [
          'Cứ 1 mol Cu tan (64 g) thì tạo ra 2 mol Ag bám vào (2 × 108 = 216 g) ⇒ Khối lượng thanh đồng TĂNG thêm 152 g/mol Cu phản ứng',
        ],
      },
    ],
    balancedEquation: 'Cu + 2AgNO3 -> Cu(NO3)2 + 2Ag↓',
    expectedEquationKeywords: ['Cu', 'AgNO3', 'Cu(NO3)2', 'Ag'],
    postLabQuestion: {
      question: 'Nhúng một thanh đồng vào dung dịch AgNO3 dư. Sau một thời gian, hiện tượng nào đúng?',
      options: [
        'Dung dịch mất màu xanh và khối lượng thanh đồng giảm',
        'Có lớp bạc trắng bám trên thanh đồng, dung dịch chuyển màu xanh lam và khối lượng thanh kim loại tăng',
        'Có bọt khí H2 thoát ra mạnh',
        'Không có hiện tượng gì xảy ra',
      ],
      correctIndex: 1,
      explanation: 'Cu khử Ag+ thành Ag bám lên thanh kim loại (2×108 > 64 nên khối lượng tăng) và sinh ra ion Cu2+ làm dung dịch hóa xanh lam.',
    },
  },
  {
    id: 'g10-calorimeter',
    tabLabel: '20. Nhiệt lượng kế (Enthalpy)',
    title: 'Đo biến thiên Enthalpy phản ứng trung hòa HCl + NaOH bằng Nhiệt lượng kế',
    diagramTitle: 'Nhiệt lượng kế cốc xốp cách nhiệt: Trộn 50 mL HCl 1 M + 50 mL NaOH 1 M và đọc độ tăng ΔT',
    grade: 10,
    chapterLabel: 'Chương 5: Năng lượng hóa học',
    safetyLevel: 'caution',
    safetyWarning:
      'Cả HCl và NaOH đều ăn mòn da; khuấy đều nhẹ nhàng bằng nhiệt kế để tránh vỡ bầu thủy ngân/cồn.',
    primaryActionActiveLabel: 'Tạm dừng đo nhiệt',
    primaryActionPausedLabel: 'Trộn HCl + NaOH',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'PHẢN ỨNG TRUNG HÒA TỎA NHIỆT (ΔrH < 0)',
        tone: 'red',
        lines: [
          'HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)    ΔrH°298 ≈ −57,3 kJ/mol',
          'Nhiệt độ hỗn hợp tăng rõ rệt từ 25,0 °C lên khoảng 31,8 °C (ΔT ≈ +6,8 °C) khi trộn 1 M',
        ],
        highlight: 'ΔrH° < 0 ⇒ Phản ứng tỏa nhiệt ra dung dịch làm nhiệt kế tăng lên',
      },
      {
        title: 'CÔNG THỨC TÍNH NHIỆT LƯỢNG Q',
        tone: 'blue',
        lines: [
          'Q_thu = m · c · ΔT (với m ≈ 100 g dung dịch, c ≈ 4,18 J/(g·K))',
          'Biến thiên enthalpy cho 1 mol H2O tạo thành: ΔrH = −Q_thu / n(H2O)',
        ],
      },
      {
        title: 'SO SÁNH VỚI HÒA TAN NH4NO3 (THU NHIỆT)',
        tone: 'emerald',
        lines: [
          'Ngược lại, hòa tan muối NH4NO3 vào nước là quá trình THU NHIỆT (ΔH > 0), làm nhiệt độ cốc giảm lạnh xuống ~18 °C (ứng dụng túi chườm lạnh)',
        ],
      },
    ],
    balancedEquation: 'HCl + NaOH -> NaCl + H2O',
    expectedEquationKeywords: ['HCl', 'NaOH', 'NaCl', 'H2O'],
    postLabQuestion: {
      question: 'Khi trộn 50 mL dung dịch HCl 1 M với 50 mL dung dịch NaOH 1 M trong nhiệt lượng kế, nhiệt độ tăng từ 25 °C lên 31,8 °C. Phản ứng này thuộc loại nào?',
      options: [
        'Phản ứng thu nhiệt (ΔrH° > 0)',
        'Phản ứng tỏa nhiệt (ΔrH° < 0)',
        'Phản ứng không trao đổi nhiệt (ΔrH° = 0)',
        'Phản ứng quang hóa',
      ],
      correctIndex: 1,
      explanation: 'Nhiệt độ dung dịch tăng lên chứng tỏ phản ứng đã tỏa nhiệt năng ra môi trường xung quanh nên ΔrH° < 0.',
    },
  },
  {
    id: 'g10-halogen-fe',
    tabLabel: '21. Fe + Cl₂ vs Fe + HCl',
    title: 'So sánh tính oxi hóa: Fe cháy trong khí Cl₂ (FeCl₃) vs Fe tác dụng với HCl (FeCl₂)',
    diagramTitle: 'Bình khí Cl₂ vàng lục tạo khói nâu đỏ FeCl₃ đối chiếu với ống nghiệm HCl tạo dung dịch xanh nhạt FeCl₂',
    grade: 10,
    chapterLabel: 'Chương 7: Nguyên tố nhóm VIIA (Halogen)',
    safetyLevel: 'high',
    safetyWarning:
      'Khí Cl2 rất độc, gây ngạt đường hô hấp; dây sắt nung đỏ cháy sáng rực và bắn tia lửa. Thực hiện hoàn toàn trong tủ hút có bông tẩm NaOH ở miệng bình.',
    primaryActionActiveLabel: 'Tạm dừng phản ứng',
    primaryActionPausedLabel: 'Đưa dây Fe vào bình',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'KHÍ Cl2 (CHẤT OXI HÓA MẠNH) + Fe → Fe(+3)',
        tone: 'red',
        lines: [
          'Dây sắt nung đỏ cháy sáng chói trong bình khí Cl2, tạo khói màu nâu đỏ đặc trưng của tinh thể FeCl3',
          'Khi cho ít nước vào bình, FeCl3 tan tạo dung dịch màu vàng nâu',
        ],
        highlight: '2Fe + 3Cl2 —(t°)→ 2FeCl3 (số oxi hóa Fe lên +3)',
      },
      {
        title: 'DUNG DỊCH HCl (ION H+ OXI HÓA YẾU HƠN) + Fe → Fe(+2)',
        tone: 'emerald',
        lines: [
          'Ion H+ trong dung dịch HCl chỉ oxi hóa được Fe lên mức +2 (FeCl2), kèm sủi bọt khí H2',
          'Dung dịch thu được có màu xanh lục rất nhạt của ion Fe²⁺',
        ],
        highlight: 'Fe + 2HCl -> FeCl2 + H2↑ (số oxi hóa Fe lên +2)',
      },
      {
        title: 'KẾT LUẬN VỀ TÍNH OXI HÓA CỦA HALOGEN',
        tone: 'blue',
        lines: [
          'Đơn chất Cl2, Br2 đều oxi hóa Fe lên Fe(+3); riêng I2 tính oxi hóa yếu hơn nên chỉ tạo FeI2 (Fe(+2))',
        ],
      },
    ],
    balancedEquation: '2Fe + 3Cl2 -> 2FeCl3',
    expectedEquationKeywords: ['Fe', 'Cl2', 'FeCl3'],
    postLabQuestion: {
      question: 'Sản phẩm muối sắt thu được khi đốt cháy dây sắt trong khí Cl2 dư và khi cho dây sắt vào dung dịch HCl lần lượt là:',
      options: [
        'FeCl2 và FeCl3',
        'FeCl3 và FeCl2',
        'Đều là FeCl3',
        'Đều là FeCl2',
      ],
      correctIndex: 1,
      explanation: 'Cl2 có tính oxi hóa mạnh đưa Fe lên số oxi hóa cao nhất +3 (FeCl3), trong khi H+ trong dung dịch HCl chỉ đưa Fe lên +2 (FeCl2).',
    },
  },

  // =========================================================================
  // HÓA HỌC 11 (+6 → TỔNG 22 THÍ NGHIỆM)
  // =========================================================================
  {
    id: 'g11-lechatelier-fe',
    tabLabel: '17. Cân bằng Fe³⁺ + SCN⁻',
    title: 'Chuyển dịch cân bằng theo nồng độ: Hệ Fe³⁺ + SCN⁻ ⇌ [Fe(SCN)]²⁺ (Đỏ máu)',
    diagramTitle: 'Khảo sát nguyên lí Le Chatelier khi thêm FeCl₃, KSCN hoặc tinh thể NaF / NaOH vào hệ cân bằng đỏ máu',
    grade: 11,
    chapterLabel: 'Chương 1: Cân bằng hóa học',
    safetyLevel: 'caution',
    safetyWarning:
      'Muối KSCN có độc tính nhẹ, tránh nuốt hoặc tiếp xúc trực tiếp với acid mạnh; rửa tay sạch sau thí nghiệm.',
    primaryActionActiveLabel: 'Tạm dừng khuếch tán',
    primaryActionPausedLabel: 'Thêm hóa chất tác động',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'HỆ CÂN BẰNG TẠO PHỨC MÀU ĐỎ MÁU',
        tone: 'red',
        lines: [
          'Fe³⁺ (vàng nhạt) + SCN⁻ (không màu) ⇌ [Fe(SCN)]²⁺ (đỏ máu)',
          'Màu đỏ máu đậm hay nhạt phản ánh trực tiếp nồng độ phức [Fe(SCN)]²⁺ tại trạng thái cân bằng',
        ],
      },
      {
        title: 'TĂNG NỒNG ĐỘ CHẤT THAM GIA (THÊM FeCl3 HOẶC KSCN)',
        tone: 'amber',
        lines: [
          'Thêm dung dịch FeCl3 hoặc KSCN làm tăng [Fe³⁺] hoặc [SCN⁻]',
          'Cân bằng chuyển dịch theo CHIỀU THUẬN (làm giảm tác động) → Dung dịch hóa ĐỎ MÁU ĐẬM RÕ RỆT',
        ],
      },
      {
        title: 'GIẢM NỒNG ĐỘ Fe3+ (THÊM NaF HOẶC NaOH)',
        tone: 'blue',
        lines: [
          'Ion F⁻ tạo phức không màu rất bền [FeF6]³⁻ (hoặc OH⁻ tạo kết tủa Fe(OH)3) làm giảm mạnh [Fe³⁺]',
          'Cân bằng chuyển dịch theo CHIỀU NGHỊCH → Màu đỏ máu NHẠT DẦN và mất màu',
        ],
      },
    ],
    balancedEquation: 'Fe^3+ + SCN^- ⇌ [Fe(SCN)]^2+',
    expectedEquationKeywords: ['Fe', 'SCN'],
    postLabQuestion: {
      question: 'Cho hệ cân bằng: Fe³⁺ (vàng nhạt) + SCN⁻ (không màu) ⇌ [Fe(SCN)]²⁺ (đỏ máu). Khi nhỏ thêm vài giọt dung dịch KSCN đặc, màu dung dịch biến đổi thế nào?',
      options: [
        'Nhạt màu dần sang không màu',
        'Đậm màu đỏ máu hơn do cân bằng chuyển dịch theo chiều thuận',
        'Chuyển sang màu xanh lam',
        'Không đổi màu vì cân bằng không phụ thuộc nồng độ',
      ],
      correctIndex: 1,
      explanation: 'Tăng nồng độ SCN⁻ làm cân bằng chuyển dịch theo chiều thuận để tiêu thụ bớt SCN⁻, sinh thêm nhiều phức [Fe(SCN)]²⁺ màu đỏ máu.',
    },
  },
  {
    id: 'g11-nh4cl-thermal',
    tabLabel: '18. Nhiệt phân muối Ammonium',
    title: 'Nhiệt phân muối Ammonium: NH₄Cl thăng hoa & Bột nở NH₄HCO₃',
    diagramTitle: 'Đun nóng tinh thể NH₄Cl (phân hủy rồi tái hợp ở cổ ống lạnh) và NH₄HCO₃ (sủi khí làm nở bánh)',
    grade: 11,
    chapterLabel: 'Chương 2: Nitrogen – Sulfur',
    safetyLevel: 'caution',
    safetyWarning:
      'Khí NH3 sinh ra có mùi khai xốc, gây kích ứng mắt và mũi. Không hít trực tiếp khí thoát ra từ miệng ống nghiệm.',
    primaryActionActiveLabel: 'Tắt đèn cồn',
    primaryActionPausedLabel: 'Bật đèn cồn đun nóng',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'NHIỆT PHÂN NH4Cl (HIỆN TƯỢNG THĂNG HOA HÓA HỌC)',
        tone: 'blue',
        lines: [
          'Ở đáy ống nóng: NH4Cl(s) —(t°)→ NH3(g) + HCl(g)',
          'Khi hai khí bay lên phần thành ống phía trên (nguội hơn), chúng kết hợp ngược lại tạo khói trắng dày và bám tinh thể NH4Cl trắng tinh',
        ],
        highlight: 'NH4Cl(s) ⇌ NH3(g) + HCl(g)',
      },
      {
        title: 'NHIỆT PHÂN NH4HCO3 (BỘT NỞ LÀM BÁNH)',
        tone: 'emerald',
        lines: [
          'Bắt đầu phân hủy ngay từ ~60 °C thành toàn bộ chất khí và hơi: NH4HCO3 —(t°)→ NH3↑ + CO2↑ + H2O↑',
          'Không để lại cặn rắn nên thường dùng làm bột nở trong thực phẩm (bánh bao, bánh quẩy)',
        ],
      },
      {
        title: 'NHẬN BIẾT MUỐI AMMONIUM (NH4+)',
        tone: 'amber',
        lines: [
          'Đun nhẹ muối ammonium với dung dịch NaOH giải phóng khí NH3 mùi khai làm giấy quỳ tím ẩm hóa XANH',
        ],
      },
    ],
    balancedEquation: 'NH4HCO3 -> NH3↑ + CO2↑ + H2O↑',
    expectedEquationKeywords: ['NH4HCO3', 'NH3', 'CO2', 'H2O'],
    postLabQuestion: {
      question: 'Vì sao muối NH4HCO3 được sử dụng làm bột nở trong chế biến một số loại bánh?',
      options: [
        'Vì NH4HCO3 có vị rất ngọt',
        'Vì khi đun nóng nhẹ, NH4HCO3 phân hủy hoàn toàn tạo các khí NH3, CO2 và hơi H2O làm bánh phồng xốp, không để lại cặn rắn',
        'Vì NH4HCO3 phản ứng với tinh bột tạo khí O2',
        'Vì NH4HCO3 bền nhiệt đến 500 °C',
      ],
      correctIndex: 1,
      explanation: 'NH4HCO3 dễ bị nhiệt phân tạo toàn bộ sản phẩm khí (NH3, CO2, H2O) thoát ra làm khối bột nở xốp và không để lại cặn muối.',
    },
  },
  {
    id: 'g11-acid-rain',
    tabLabel: '19. Mưa Acid & Ăn mòn đá vôi',
    title: 'Quá trình hình thành Mưa Acid từ khí thải SO₂ / NO₂ & Ăn mòn công trình đá vôi',
    diagramTitle: 'Chu trình oxi hóa SO₂, NO₂ trong khí quyển tạo H₂SO₄, HNO₃ (pH < 5,6) ăn mòn tượng đá CaCO₃',
    grade: 11,
    chapterLabel: 'Chương 2: Nitrogen – Sulfur',
    safetyLevel: 'caution',
    safetyWarning:
      'Khí SO2 và NO2 là tác nhân gây ô nhiễm không khí nghiêm trọng và viêm đường hô hấp. Mô phỏng giúp hiểu rõ cơ chế hóa học để giảm phát thải.',
    primaryActionActiveLabel: 'Tạm dừng mô phỏng mưa',
    primaryActionPausedLabel: 'Kích hoạt phát thải & mưa',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'NGUỒN GỐC HÓA HỌC CỦA MƯA ACID (pH < 5,6)',
        tone: 'red',
        lines: [
          'Khí thải công nghiệp, nhiệt điện than và động cơ đốt trong phát tán SO2 và NOx (NO, NO2)',
          'Trong mây, chúng bị oxi hóa bởi O2/O3 và hòa tan vào nước mưa tạo acid mạnh H2SO4 và HNO3',
        ],
        highlight: '2SO2 + O2 + 2H2O -> 2H2SO4  |  4NO2 + O2 + 2H2O -> 4HNO3',
      },
      {
        title: 'HẬU QUẢ ĂN MÒN CÔNG TRÌNH & HỆ SINH THÁI',
        tone: 'amber',
        lines: [
          'Phá hủy tượng đài, công trình bằng đá vôi/cẩm thạch: CaCO3 + H2SO4 -> CaSO4 + CO2↑ + H2O',
          'Làm chua hóa đất trồng, ăn mòn cầu thép và gây chết cá ở hồ nước ngọt (pH giảm dưới 4,5)',
        ],
      },
      {
        title: 'GIẢI PHÁP GIẢM THIỂU MƯA ACID',
        tone: 'emerald',
        lines: [
          'Lắp tháp hấp thụ khí thải bằng sữa vôi Ca(OH)2, dùng nhiên liệu ít lưu huỳnh và chuyển sang năng lượng tái tạo',
        ],
      },
    ],
    balancedEquation: '2SO2 + O2 + 2H2O -> 2H2SO4',
    expectedEquationKeywords: ['SO2', 'O2', 'H2O', 'H2SO4'],
    postLabQuestion: {
      question: 'Nước mưa thông thường có pH ≈ 5,6 (do hòa tan CO2). Nước mưa được gọi là "mưa acid" khi có pH dưới 5,6 chủ yếu do hai khí thải nào gây ra?',
      options: [
        'N2 và O2',
        'SO2 và NOx (NO, NO2)',
        'CH4 và H2',
        'He và Ar',
      ],
      correctIndex: 1,
      explanation: 'SO2 và NOx bị oxi hóa trong khí quyển rồi hòa tan vào nước mưa tạo ra H2SO4 và HNO3 làm giảm mạnh pH nước mưa.',
    },
  },
  {
    id: 'g11-alkane-halogen',
    tabLabel: '20. Thế Halogen của Alkane (UV)',
    title: 'Phản ứng thế Halogen (Chlorine hóa Methane) dưới ánh sáng tử ngoại UV',
    diagramTitle: 'Chiếu tia UV vào hỗn hợp CH₄ + Cl₂: Màu vàng lục nhạt dần, giấy quỳ tím ẩm hóa đỏ do khí HCl',
    grade: 11,
    chapterLabel: 'Chương 4: Hydrocarbon',
    safetyLevel: 'high',
    safetyWarning:
      'Hỗn hợp CH4 + Cl2 có thể gây nổ nếu chiếu ánh sáng mặt trời trực tiếp quá mạnh; chỉ dùng đèn UV dịu trong phòng thí nghiệm.',
    primaryActionActiveLabel: 'Tắt đèn UV',
    primaryActionPausedLabel: 'Bật đèn chiếu tia UV',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'ĐIỀU KIỆN PHẢN ỨNG: ÁNH SÁNG UV HOẶC NHIỆT ĐỘ',
        tone: 'amber',
        lines: [
          'Trong bóng tối ở nhiệt độ thường, CH4 KHÔNG phản ứng với Cl2 (màu vàng lục giữ nguyên)',
          'Khi chiếu tia UV, phân tử Cl2 bị phân cắt thành gốc tự do Cl• mở đầu chuỗi phản ứng thế H',
        ],
        highlight: 'CH4 + Cl2 —(as/UV)→ CH3Cl + HCl',
      },
      {
        title: 'HIỆN TƯỢNG QUAN SÁT & THẾ LIÊN TIẾP',
        tone: 'blue',
        lines: [
          'Màu vàng lục của khí Cl2 trong bình nhạt dần rồi mất màu hoàn toàn',
          'Mẩu giấy quỳ tím ẩm treo trong bình chuyển sang màu ĐỎ do khí HCl sinh ra tan trong ẩm',
          'Nếu Cl2 dư, phản ứng thế tiếp tạo CH2Cl2, CHCl3 (chloroform) và CCl4',
        ],
      },
      {
        title: 'QUY TẮC THẾ ƯU TIÊN Ở ALKANE MẠCH DÀI',
        tone: 'emerald',
        lines: [
          'Ở propane hoặc isobutane, nguyên tử halogen ưu tiên thế nguyên tử H gắn vào carbon bậc cao hơn (bậc III > bậc II > bậc I)',
        ],
      },
    ],
    balancedEquation: 'CH4 + Cl2 -> CH3Cl + HCl',
    expectedEquationKeywords: ['CH4', 'Cl2', 'CH3Cl', 'HCl'],
    postLabQuestion: {
      question: 'Trong thí nghiệm chiếu ánh sáng khuếch tán vào bình chứa hỗn hợp khí CH4 và Cl2 (tỉ lệ mol 1:1) có đặt mẩu giấy quỳ tím ẩm, hiện tượng đúng là:',
      options: [
        'Màu vàng lục đậm thêm, quỳ tím ẩm hóa xanh',
        'Màu vàng lục nhạt dần và giấy quỳ tím ẩm chuyển sang màu đỏ',
        'Xuất hiện kết tủa trắng ở đáy bình',
        'Không có hiện tượng gì xảy ra',
      ],
      correctIndex: 1,
      explanation: 'Cl2 phản ứng thế với CH4 tạo CH3Cl và khí HCl; Cl2 tiêu thụ làm nhạt màu vàng lục còn HCl làm quỳ tím ẩm hóa đỏ.',
    },
  },
  {
    id: 'g11-alcohol-na',
    tabLabel: '21. Ethanol + Kim loại Na',
    title: 'Phản ứng của Ethanol (C₂H₅OH) với kim loại Sodium (Na) & So sánh với Nước',
    diagramTitle: 'Viên Na chìm trong Ethanol khan, sủi bọt H₂ êm dịu (so sánh với Na chạy tròn trên mặt nước)',
    grade: 11,
    chapterLabel: 'Chương 5: Dẫn xuất Halogen – Alcohol – Phenol',
    safetyLevel: 'high',
    safetyWarning:
      'Chỉ dùng mẩu Na rất nhỏ (bằng hạt đậu xanh) đã thấm sạch dầu hỏa; tuyệt đối không dùng mẩu Na lớn vì khí H2 sinh ra có thể bắt cháy.',
    primaryActionActiveLabel: 'Tạm dừng phản ứng',
    primaryActionPausedLabel: 'Thả viên Na nhỏ',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'ETHANOL KHAN + Na (PHẢN ỨNG ÊM DỊU)',
        tone: 'blue',
        lines: [
          'Do D(Na) = 0,97 g/cm³ > D(C2H5OH) = 0,789 g/cm³ nên viên Na CHÌM xuống đáy ống nghiệm',
          'Bọt khí H2 thoát ra đều đặn, không bốc cháy: 2C2H5OH + 2Na -> 2C2H5ONa + H2↑',
        ],
        highlight: 'Liên kết O–H trong ethanol phân cực yếu hơn trong H2O nên phản ứng êm hơn nhiều',
      },
      {
        title: 'NHỎ PHENOLPHTHALEIN SAU PHẢN ỨNG',
        tone: 'red',
        lines: [
          'Sản phẩm sodium ethoxide (C2H5ONa) có tính base rất mạnh; khi thêm nước thủy phân tạo NaOH làm phenolphthalein hóa HỒNG ĐẬM',
        ],
      },
      {
        title: 'SO SÁNH VỚI H2O + Na',
        tone: 'amber',
        lines: [
          'Trong nước (D = 1,00 g/cm³), viên Na NỔI, nóng chảy thành giọt cầu chạy nhanh trên mặt nước và sủi H2 mãnh liệt',
        ],
      },
    ],
    balancedEquation: '2C2H5OH + 2Na -> 2C2H5ONa + H2↑',
    expectedEquationKeywords: ['C2H5OH', 'Na', 'C2H5ONa', 'H2'],
    postLabQuestion: {
      question: 'Khi thả một mẩu nhỏ kim loại Na vào ống nghiệm chứa ethanol khan (D = 0,789 g/cm³), hiện tượng nào chính xác?',
      options: [
        'Mẩu Na nổi trên mặt ethanol và nổ mạnh ngay lập tức',
        'Mẩu Na chìm xuống đáy, tan dần và giải phóng bọt khí H2 đều đặn, êm dịu hơn so với trong nước',
        'Không có hiện tượng gì xảy ra',
        'Tạo kết tủa trắng không tan',
      ],
      correctIndex: 1,
      explanation: 'Na nặng hơn ethanol nên chìm xuống đáy; nguyên tử H trong nhóm -OH của ethanol kém linh động hơn trong nước nên phản ứng êm dịu hơn.',
    },
  },
  {
    id: 'g11-fehling-aldehyde',
    tabLabel: '22. Aldehyde + Cu(OH)₂/OH⁻',
    title: 'Phản ứng Oxi hóa Aldehyde bằng Cu(OH)₂ trong môi trường kiềm đun nóng',
    diagramTitle: 'Đun nóng hỗn hợp CH₃CHO + Cu(OH)₂ xanh lam trong NaOH tạo kết tủa đỏ gạch Cu₂O',
    grade: 11,
    chapterLabel: 'Chương 6: Hợp chất Carbonyl – Carboxylic acid',
    safetyLevel: 'caution',
    safetyWarning:
      'Dung dịch NaOH ăn mòn da; đun nóng nhẹ và lắc đều ống nghiệm, hướng miệng ống nghiệm ra xa phía người quan sát.',
    primaryActionActiveLabel: 'Tắt đèn cồn',
    primaryActionPausedLabel: 'Đun nóng với Cu(OH)₂',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'NHẬN BIẾT NHÓM CHỨC ALDEHYDE (–CHO)',
        tone: 'red',
        lines: [
          'Ở nhiệt độ thường: kết tủa Cu(OH)2 màu xanh lam chưa bị khử',
          'Khi đun nóng: Aldehyde khử Cu(+2) xuống Cu(+1), tạo kết tủa ĐỎ GẠCH rực rỡ của Cu2O',
        ],
        highlight: 'CH3CHO + 2Cu(OH)2 + NaOH —(t°)→ CH3COONa + Cu2O↓ (đỏ gạch) + 3H2O',
      },
      {
        title: 'PHÂN BIỆT ALDEHYDE VỚI KETONE (ACETONE)',
        tone: 'blue',
        lines: [
          'Acetaldehyde (CH3CHO): Có nhóm –CHO → Tạo kết tủa đỏ gạch Cu2O ngay khi đun nóng',
          'Acetone (CH3COCH3): Là ketone → KHÔNG phản ứng, kết tủa Cu(OH)2 chỉ bị nhiệt phân thành CuO màu đen nếu đun lâu',
        ],
      },
      {
        title: 'LIÊN HỆ SINH HÓA (GLUCOSE)',
        tone: 'emerald',
        lines: [
          'Phản ứng này cũng là nguyên tắc thuốc thử Fehling/Benedict dùng phát hiện đường khử (glucose) trong y sinh học',
        ],
      },
    ],
    balancedEquation: 'CH3CHO + 2Cu(OH)2 + NaOH -> CH3COONa + Cu2O↓ + 3H2O',
    expectedEquationKeywords: ['CH3CHO', 'Cu(OH)2', 'Cu2O'],
    postLabQuestion: {
      question: 'Đun nóng dung dịch CH3CHO với kết tủa Cu(OH)2 trong môi trường NaOH thu được kết tủa màu đỏ gạch có công thức là:',
      options: ['CuO', 'Cu2O', 'Cu', 'Cu(OH)2'],
      correctIndex: 1,
      explanation: 'Aldehyde khử Cu(+2) trong Cu(OH)2 thành Cu(+1) trong copper(I) oxide (Cu2O) kết tủa màu đỏ gạch.',
    },
  },

  // =========================================================================
  // HÓA HỌC 12 (+6 → TỔNG 23 THÍ NGHIỆM)
  // =========================================================================
  {
    id: 'g12-ester-hydrolysis',
    tabLabel: '18. Thủy phân Ester (H⁺ vs OH⁻)',
    title: 'So sánh Thủy phân Ethyl Acetate trong môi trường Acid (H₂SO₄) và Kiềm (NaOH)',
    diagramTitle: 'Đun cách thủy song song 2 ống nghiệm: Ống H₂SO₄ còn phân lớp (thuận nghịch) vs Ống NaOH đồng nhất (một chiều)',
    grade: 12,
    chapterLabel: 'Chương 1: Ester – Lipid',
    safetyLevel: 'caution',
    safetyWarning:
      'Ethyl acetate dễ bay hơi và dễ bắt lửa; luôn đun cách thủy (65–70 °C) thay vì đun trực tiếp trên ngọn lửa lớn.',
    primaryActionActiveLabel: 'Tắt bếp cách thủy',
    primaryActionPausedLabel: 'Đun cách thủy 70 °C',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'ỐNG 1: THỦY PHÂN TRONG H2SO4 LOÃNG (THUẬN NGHỊCH)',
        tone: 'blue',
        lines: [
          'CH3COOC2H5 + H2O ⇌(H2SO4, t°) CH3COOH + C2H5OH',
          'Phản ứng không hoàn toàn nên sau khi đun, ống nghiệm VẪN CÒN LỚP ESTER nổi ở phía trên',
        ],
      },
      {
        title: 'ỐNG 2: THỦY PHÂN TRONG NaOH (XÀ PHÒNG HÓA – MỘT CHIỀU)',
        tone: 'emerald',
        lines: [
          'CH3COOC2H5 + NaOH —(t°)→ CH3COONa + C2H5OH',
          'Phản ứng xảy ra một chiều (hoàn toàn) nên lớp ester tan biến hẳn → thu được dung dịch ĐỒNG NHẤT, mất mùi thơm ester',
        ],
        highlight: 'Ống H2SO4 vẫn tách 2 lớp • Ống NaOH trở thành dung dịch đồng nhất',
      },
      {
        title: 'GIẢI THÍCH CƠ CHẾ',
        tone: 'amber',
        lines: [
          'Muối CH3COONa không phản ứng ngược với C2H5OH để tái tạo ester nên thủy phân trong kiềm là phản ứng một chiều',
        ],
      },
    ],
    balancedEquation: 'CH3COOC2H5 + NaOH -> CH3COONa + C2H5OH',
    expectedEquationKeywords: ['CH3COOC2H5', 'NaOH', 'CH3COONa', 'C2H5OH'],
    postLabQuestion: {
      question: 'Đun sôi hai ống nghiệm chứa ethyl acetate: ống (1) thêm H2SO4 loãng, ống (2) thêm NaOH dư. Sau khi kết thúc và để nguội, hiện tượng quan sát được là:',
      options: [
        'Cả hai ống đều đồng nhất hoàn toàn',
        'Ống (1) vẫn phân thành 2 lớp chất lỏng, còn ống (2) trở thành dung dịch đồng nhất',
        'Ống (1) đồng nhất, ống (2) tách thành 2 lớp',
        'Cả hai ống đều xuất hiện kết tủa trắng',
      ],
      correctIndex: 1,
      explanation: 'Thủy phân ester trong acid là phản ứng thuận nghịch nên còn dư ester không tan nổi lên trên; trong kiềm là phản ứng một chiều hoàn toàn nên tạo dung dịch đồng nhất.',
    },
  },
  {
    id: 'g12-cellulose-schweitzer',
    tabLabel: '19. Cellulose & Nước Schweizer',
    title: 'Tính tan của Cellulose trong Nước Schweizer & Phản ứng tạo Cellulose Trinitrate',
    diagramTitle: 'Bông (Cellulose) không tan trong nước nhưng tan hoàn toàn trong phức [Cu(NH₃)₄](OH)₂ xanh thẫm',
    grade: 12,
    chapterLabel: 'Chương 2: Carbohydrate',
    safetyLevel: 'high',
    safetyWarning:
      'Dung dịch NH3 đặc mùi khai nồng và hỗn hợp HNO3/H2SO4 đặc gây bỏng hóa chất nghiêm trọng. Thí nghiệm nitrate hóa cần kiểm soát nhiệt độ chặt chẽ.',
    primaryActionActiveLabel: 'Tạm dừng thí nghiệm',
    primaryActionPausedLabel: 'Cho bông vào thuốc thử',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'CELLULOSE + NƯỚC SCHWEIZER [Cu(NH3)4](OH)2',
        tone: 'blue',
        lines: [
          'Cellulose không tan trong nước và dung môi hữu cơ thông thường do mạch dài và nhiều liên kết hydrogen',
          'Khi cho nhúm bông vào nước Schweizer màu xanh lam thẫm, các sợi cellulose TAN DẦN tạo dung dịch nhớt đồng nhất',
        ],
        highlight: 'Ứng dụng kéo sợi tơ đồng – amoniac (tơ bán tổng hợp)',
      },
      {
        title: 'PHẢN ỨNG VỚI HNO3 ĐẶC (XÚC TÁC H2SO4 ĐẶC)',
        tone: 'red',
        lines: [
          'Mỗi mắt xích glucose của cellulose có 3 nhóm –OH tự do: [C6H7O2(OH)3]n',
          '[C6H7O2(OH)3]n + 3nHNO3 —(H2SO4 đặc, t°)→ [C6H7O2(ONO2)3]n + 3nH2O',
        ],
        highlight: 'Cellulose trinitrate cháy rất nhanh không khói (thuốc súng không khói)',
      },
      {
        title: 'PHÂN BIỆT VỚI TINH BỘT',
        tone: 'emerald',
        lines: [
          'Tinh bột tạo phức màu xanh tím với dung dịch I2, còn cellulose KHÔNG phản ứng màu với I2',
        ],
      },
    ],
    balancedEquation: '[C6H7O2(OH)3]n + 3nHNO3 -> [C6H7O2(ONO2)3]n + 3nH2O',
    expectedEquationKeywords: ['C6H7O2', 'HNO3', 'ONO2'],
    postLabQuestion: {
      question: 'Cellulose có thể hòa tan tốt trong dung môi nào sau đây?',
      options: [
        'Nước cất đun sôi',
        'Ethanol 96%',
        'Nước Schweizer — dung dịch phức [Cu(NH3)4](OH)2',
        'Dung dịch NaCl bão hòa',
      ],
      correctIndex: 2,
      explanation: 'Cellulose không tan trong nước hay ethanol nhưng tan tốt trong nước Schweizer (dung dịch thu được khi hòa tan Cu(OH)2 trong NH3 đặc).',
    },
  },
  {
    id: 'g12-amine-hcl-fecl3',
    tabLabel: '20. Tính Base Methylamine',
    title: 'Tính Base của Methylamine (CH₃NH₂): Khói trắng HCl & Kết tủa Fe(OH)₃',
    diagramTitle: 'Đũa thủy tinh tẩm HCl đặc tạo khói trắng CH₃NH₃Cl & Nhỏ CH₃NH₂ vào FeCl₃ tạo kết tủa nâu đỏ Fe(OH)₃',
    grade: 12,
    chapterLabel: 'Chương 3: Hợp chất chứa Nitrogen',
    safetyLevel: 'caution',
    safetyWarning:
      'Dung dịch methylamine có mùi khai gần giống amoniac và hơi HCl đặc gây kích ứng mắt, mũi. Thực hiện trong nơi thông thoáng.',
    primaryActionActiveLabel: 'Tạm dừng thí nghiệm',
    primaryActionPausedLabel: 'Thực hiện phản ứng',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'METHYLAMINE LÀM XANH QUỲ TÍM & TẠO KHÓI TRẮNG HCl',
        tone: 'blue',
        lines: [
          'Nhóm –CH3 đẩy electron làm tăng mật độ electron trên nguyên tử N → Tính base CH3NH2 MẠNH HƠN NH3',
          'Đưa đũa thủy tinh nhúng HCl đặc gần miệng lọ CH3NH2 xuất hiện đám KHÓI TRẮNG dày đặc: CH3NH2 + HCl -> CH3NH3Cl',
        ],
      },
      {
        title: 'TẠO KẾT TỦA HYDROXIDE KIM LOẠI VỚI FeCl3',
        tone: 'amber',
        lines: [
          'Trong nước: CH3NH2 + H2O ⇌ CH3NH3⁺ + OH⁻',
          'Nhỏ vào dung dịch FeCl3 tạo ngay kết tủa NÂU ĐỎ: FeCl3 + 3CH3NH2 + 3H2O -> Fe(OH)3↓ + 3CH3NH3Cl',
        ],
        highlight: 'Aniline (C6H5NH2) có tính base rất yếu nên KHÔNG làm đổi màu quỳ tím và KHÔNG tạo kết tủa với FeCl3',
      },
      {
        title: 'SO SÁNH LỰC BASE',
        tone: 'emerald',
        lines: [
          'Thứ tự lực base tăng dần: Aniline (C6H5NH2) < Ammonia (NH3) < Methylamine (CH3NH2) < Dimethylamine ((CH3)2NH)',
        ],
      },
    ],
    balancedEquation: 'FeCl3 + 3CH3NH2 + 3H2O -> Fe(OH)3↓ + 3CH3NH3Cl',
    expectedEquationKeywords: ['FeCl3', 'CH3NH2', 'Fe(OH)3'],
    postLabQuestion: {
      question: 'Nhỏ từ từ dung dịch methylamine (CH3NH2) vào ống nghiệm chứa dung dịch FeCl3. Hiện tượng quan sát được là gì?',
      options: [
        'Xuất hiện kết tủa màu nâu đỏ Fe(OH)3',
        'Dung dịch chuyển sang màu xanh lam trong suốt',
        'Có khí màu nâu đỏ bay ra',
        'Không có hiện tượng gì',
      ],
      correctIndex: 0,
      explanation: 'Methylamine là base mạnh hơn NH3, sinh ra ion OH⁻ trong nước kết hợp với Fe³⁺ tạo kết tủa màu nâu đỏ Fe(OH)3.',
    },
  },
  {
    id: 'g12-polymer-vulcanization',
    tabLabel: '21. Lưu hóa Cao su (–S–S–)',
    title: 'Lưu hóa Cao su thiên nhiên: Chuyển mạch thẳng thành mạng không gian cầu nối –S–S–',
    diagramTitle: 'Mô phỏng vi mô kéo dãn & đàn hồi: Cao su thô (trượt mạch) vs Cao su lưu hóa (cầu nối disulfide đàn hồi)',
    grade: 12,
    chapterLabel: 'Chương 4: Polymer',
    safetyLevel: 'caution',
    safetyWarning:
      'Quá trình lưu hóa công nghiệp thực hiện ở ~140–150 °C với lưu huỳnh (1–3%) và chất xúc tiến; mô phỏng an toàn trên cấu trúc phân tử.',
    primaryActionActiveLabel: 'Thả lực kéo',
    primaryActionPausedLabel: 'Kéo dãn mẫu cao su',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'CAO SU THIÊN NHIÊN THÔ (MẠCH KHÔNG PHÂN NHÁNH)',
        tone: 'amber',
        lines: [
          'Bản chất là polyisoprene cấu hình cis: (–CH2–C(CH3)=CH–CH2–)n',
          'Khi kéo mạnh hoặc gặp nóng, các mạch thẳng dễ trượt lên nhau → kém bền nhiệt, dễ bị dính và biến dạng vĩnh viễn',
        ],
      },
      {
        title: 'CAO SU LƯU HÓA (MẠNG KHÔNG GIAN CẦU NỐI –S–S–)',
        tone: 'emerald',
        lines: [
          'Khi đun nóng với lưu huỳnh (~150 °C), các cầu nối disulfide (–S–S–) gắn kết các mạch polyisoprene thành mạng lưới không gian',
          'Khi kéo dãn rồi buông tay, cầu nối –S–S– kéo các mạch bật trở lại đúng hình dạng ban đầu',
        ],
        highlight: 'Tăng vượt trội độ đàn hồi, độ bền cơ học, chịu nhiệt và chống mài mòn (làm lốp xe)',
      },
      {
        title: 'PHÂN LOẠI CẤU TRÚC MẠCH POLYMER',
        tone: 'blue',
        lines: [
          'Mạch không phân nhánh: PE, PVC, tinh bột amylose, cellulose',
          'Mạch phân nhánh: Amylopectin, glycogen  |  Mạng không gian: Cao su lưu hóa, nhựa bakelite',
        ],
      },
    ],
    balancedEquation: 'Polyisoprene + S —(150 °C)→ Cao su lưu hóa (cầu –S–S–)',
    expectedEquationKeywords: ['S', 'Cao su'],
    postLabQuestion: {
      question: 'Bản chất hóa học của quá trình lưu hóa cao su thiên nhiên (đun nóng với khoảng 1–3% lưu huỳnh) là gì?',
      options: [
        'Cắt ngắn mạch polymer thành các monomer isoprene',
        'Tạo các cầu nối disulfide (–S–S–) liên kết các mạch polyisoprene thành cấu trúc mạng không gian',
        'Hòa tan cao su trong dung môi hữu cơ',
        'Thay thế toàn bộ nguyên tử carbon bằng lưu huỳnh',
      ],
      correctIndex: 1,
      explanation: 'Lưu hóa tạo các cầu nối –S–S– giữa các mạch polyisoprene, chuyển polymer từ mạch thẳng sang mạng không gian nên bền cơ học và đàn hồi hơn hẳn.',
    },
  },
  {
    id: 'g12-cr-color-shift',
    tabLabel: '22. Chuyển màu CrO₄²⁻ ⇌ Cr₂O₇²⁻',
    title: 'Chuyển hóa màu thuận nghịch của Ion Chromium (+6): CrO₄²⁻ (Vàng) ⇌ Cr₂O₇²⁻ (Da cam)',
    diagramTitle: 'Điều chỉnh pH dung dịch K₂CrO₄ / K₂Cr₂O₇: Thêm H₂SO₄ hóa màu da cam ↔ Thêm NaOH hóa màu vàng chanh',
    grade: 12,
    chapterLabel: 'Chương 8: Sơ lược về dãy kim loại chuyển tiếp thứ nhất và Phức chất',
    safetyLevel: 'high',
    safetyWarning:
      'Hợp chất Chromium(+6) (chromate và dichromate) có tính oxi hóa mạnh và độc hại với môi trường. Thu gom dung dịch thải vào bình riêng theo quy định.',
    primaryActionActiveLabel: 'Tạm dừng nhỏ giọt',
    primaryActionPausedLabel: 'Nhỏ dung dịch điều chỉnh pH',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'CÂN BẰNG CHROMATE – DICHROMATE THEO pH',
        tone: 'amber',
        lines: [
          '2CrO4²⁻ (vàng chanh) + 2H⁺ ⇌ Cr2O7²⁻ (da cam) + H2O',
          'Trong phản ứng này, số oxi hóa của Chromium KHÔNG thay đổi (đều là +6)!',
        ],
        highlight: 'Môi trường Acid (H+) → Màu DA CAM  |  Môi trường Base (OH−) → Màu VÀNG CHANH',
      },
      {
        title: 'KHI THÊM H2SO4 LOÃNG (TĂNG [H+])',
        tone: 'red',
        lines: [
          'Cân bằng chuyển dịch theo chiều thuận, ion CrO4²⁻ chuyển hóa thành Cr2O7²⁻',
          'Dung dịch đổi màu tức thì từ VÀNG CHANH sang DA CAM rực rỡ',
        ],
      },
      {
        title: 'KHI THÊM NaOH (GIẢM [H+])',
        tone: 'blue',
        lines: [
          'Ion OH⁻ trung hòa H⁺ làm cân bằng chuyển dịch theo chiều nghịch',
          'Dung dịch đổi ngược từ DA CAM trở lại màu VÀNG CHANH ban đầu',
        ],
      },
    ],
    balancedEquation: '2CrO4^2- + 2H^+ ⇌ Cr2O7^2- + H2O',
    expectedEquationKeywords: ['CrO4', 'Cr2O7', 'H+'],
    postLabQuestion: {
      question: 'Nhỏ từ từ dung dịch H2SO4 loãng vào dung dịch K2CrO4 (màu vàng chanh), sau đó lại thêm dư dung dịch NaOH. Màu sắc dung dịch biến đổi lần lượt như thế nào?',
      options: [
        'Vàng chanh → Xanh lục → Không màu',
        'Vàng chanh → Da cam → Trở lại Vàng chanh',
        'Da cam → Vàng chanh → Đỏ máu',
        'Không đổi màu trong cả hai lần thêm',
      ],
      correctIndex: 1,
      explanation: 'Thêm H+ đẩy cân bằng sang Cr2O7²⁻ (màu da cam); thêm dư OH⁻ trung hòa H+ đẩy cân bằng ngược lại về CrO4²⁻ (màu vàng chanh).',
    },
  },
  {
    id: 'g12-ligand-exchange',
    tabLabel: '23. Thế phối tử Phức chất',
    title: 'Phản ứng thế phối tử trong Phức chất Kim loại chuyển tiếp ([Cu(H₂O)₆]²⁺ & [Co(H₂O)₆]²⁺)',
    diagramTitle: 'Nhỏ HCl đặc vào dung dịch CuSO₄ (Xanh lam → Vàng lục) và CoCl₂ (Hồng → Xanh dương thẫm)',
    grade: 12,
    chapterLabel: 'Chương 8: Sơ lược về dãy kim loại chuyển tiếp thứ nhất và Phức chất',
    safetyLevel: 'caution',
    safetyWarning:
      'Dung dịch HCl đặc bốc khói mạnh và ăn mòn da; muối Cobalt(II) cần tránh tiếp xúc trực tiếp với da.',
    primaryActionActiveLabel: 'Tạm dừng nhỏ HCl đặc',
    primaryActionPausedLabel: 'Nhỏ dung dịch HCl đặc',
    defaultActive: true,
    knowledgeCards: [
      {
        title: 'PHỨC CHẤT ĐỒNG(II): [Cu(H2O)6]2+ + 4Cl−',
        tone: 'emerald',
        lines: [
          'Trong nước, ion Cu²⁺ tồn tại dưới dạng phức bát diện [Cu(H2O)6]²⁺ màu XANH LAM',
          'Thêm HCl đặc, phối tử Cl⁻ thế phối tử H2O tạo phức tứ diện [CuCl4]²⁻ màu VÀNG (hỗn hợp trung gian có màu XANH LỤC)',
        ],
        highlight: '[Cu(H2O)6]²⁺ (xanh lam) + 4Cl⁻ ⇌ [CuCl4]²⁻ (vàng) + 6H2O',
      },
      {
        title: 'PHỨC CHẤT COBALT(II): [Co(H2O)6]2+ + 4Cl−',
        tone: 'blue',
        lines: [
          'Phức aqua bát diện [Co(H2O)6]²⁺ có màu HỒNG ĐÀO đặc trưng',
          'Khi thêm HCl đặc (hoặc đun nóng), chuyển thành phức tứ diện [CoCl4]²⁻ màu XANH DƯƠNG THẪM (nguyên lí giấy chỉ thị độ ẩm)',
        ],
        highlight: '[Co(H2O)6]²⁺ (hồng) + 4Cl⁻ ⇌ [CoCl4]²⁻ (xanh dương) + 6H2O',
      },
      {
        title: 'TÍNH THUẬN NGHỊCH KHI PHA LOÃNG BẰNG NƯỚC',
        tone: 'amber',
        lines: [
          'Khi thêm nhiều nước cất vào lại ống nghiệm, cân bằng dịch chuyển ngược và dung dịch quay về màu gốc ban đầu',
        ],
      },
    ],
    balancedEquation: '[Cu(H2O)6]^2+ + 4Cl^- ⇌ [CuCl4]^2- + 6H2O',
    expectedEquationKeywords: ['Cu(H2O)6', 'Cl', 'CuCl4'],
    postLabQuestion: {
      question: 'Khi nhỏ từ từ dung dịch HCl đặc vào dung dịch CuSO4 loãng (màu xanh lam), màu dung dịch chuyển dần sang xanh lục rồi vàng là do:',
      options: [
        'Cu2+ bị khử thành Cu kim loại',
        'Phối tử Cl⁻ thay thế phối tử H2O trong phức [Cu(H2O)6]²⁺ tạo phức [CuCl4]²⁻ màu vàng',
        'Tạo kết tủa CuSO4 khan',
        'Sinh ra khí Cl2 màu vàng lục',
      ],
      correctIndex: 1,
      explanation: 'Đây là phản ứng thế phối tử đặc trưng của phức chất kim loại chuyển tiếp: phối tử Cl⁻ thế H2O chuyển phức bát diện [Cu(H2O)6]²⁺ (xanh lam) sang tứ diện [CuCl4]²⁻ (vàng).',
    },
  },
];
