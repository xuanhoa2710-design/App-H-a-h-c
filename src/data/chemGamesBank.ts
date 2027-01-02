export type GameId =
  | 'millionaire'
  | 'balance'
  | 'oxidation'
  | 'mystery'
  | 'rebus'
  | 'sprint'
  | 'crossword';

export interface OxidationQuestion {
  id: string;
  formula: string;
  targetElement: string;
  options: [string, string, string, string];
  ans: number;
  explanation: string;
  grade?: 10 | 11 | 12;
}

export interface MillionaireQuestion {
  id: string;
  q: string;
  options: [string, string, string, string];
  ans: number;
  hint: string;
  grade?: 10 | 11 | 12;
}

export interface BalanceChallenge {
  id: string;
  prompt: string;
  template: string[];
  sides: { left: number; right: number };
  expected: number[];
  equation: string;
  grade?: 10 | 11 | 12;
}

export interface MysteryElement {
  id: string;
  symbol: string;
  name: string;
  clues: [string, string, string];
  grade?: 10 | 11 | 12;
}

export interface RebusPuzzle {
  id: string;
  visual: string;
  clue: string;
  answer: string;
  displayAnswer: string;
  grade?: 10 | 11 | 12;
}

export interface SprintItem {
  id: string;
  q: string;
  opts: [string, string, string];
  ans: number;
  grade?: 10 | 11 | 12;
}

export interface CrosswordClue {
  id: string;
  number: number;
  clue: string;
  answer: string;
  hint: string;
  grade?: 10 | 11 | 12;
}

export interface ChemGameBankData {
  millionaire: MillionaireQuestion[];
  balance: BalanceChallenge[];
  oxidation: OxidationQuestion[];
  mystery: MysteryElement[];
  rebus: RebusPuzzle[];
  sprint: SprintItem[];
  crossword: CrosswordClue[];
}

export const GAME_BANK_STORAGE_KEY = 'chemistry_kntt_game_bank_v3';

export const DEFAULT_GAME_BANK: ChemGameBankData = {
  millionaire: [
    {
      id: 'mil-1',
      grade: 10,
      q: 'Hạt mang điện tích dương nằm trong hạt nhân nguyên tử là gì?',
      options: ['Electron', 'Proton', 'Neutron', 'Photon'],
      ans: 1,
      hint: 'Số lượng hạt này bằng số hiệu nguyên tử Z.',
    },
    {
      id: 'mil-2',
      grade: 10,
      q: 'Liên kết hóa học hình thành do lực hút tĩnh điện giữa các ion mang điện tích trái dấu gọi là gì?',
      options: ['Liên kết cộng hóa trị', 'Liên kết ion', 'Liên kết hydrogen', 'Liên kết kim loại'],
      ans: 1,
      hint: 'Thường gặp giữa kim loại điển hình và phi kim điển hình như NaCl.',
    },
    {
      id: 'mil-3',
      grade: 10,
      q: 'Số oxi hóa của lưu huỳnh (S) trong phân tử H2SO4 là bao nhiêu?',
      options: ['+2', '+4', '+6', '-2'],
      ans: 2,
      hint: 'Tổng số oxi hóa trong phân tử bằng 0: 2(+1) + x + 4(-2) = 0.',
    },
    {
      id: 'mil-4',
      grade: 10,
      q: 'Phản ứng nào sau đây là phản ứng tỏa nhiệt (ΔrH°298 < 0)?',
      options: ['Nhiệt phân CaCO3', 'Đốt cháy khí methane (CH4)', 'Hòa tan NH4Cl vào nước', 'Quang hợp ở cây xanh'],
      ans: 1,
      hint: 'Các phản ứng đốt cháy nhiên liệu luôn giải phóng năng lượng nhiệt.',
    },
    {
      id: 'mil-5',
      grade: 10,
      q: 'Chất nào sau đây thuộc nhóm halogen có tính oxi hóa mạnh nhất?',
      options: ['F2', 'Cl2', 'Br2', 'I2'],
      ans: 0,
      hint: 'Nguyên tố có độ âm điện lớn nhất trong bảng tuần hoàn.',
    },
    {
      id: 'mil-6',
      grade: 10,
      q: 'Theo quy tắc Van’t Hoff, khi tăng nhiệt độ thêm 10 °C và hệ số nhiệt độ γ = 2 thì tốc độ phản ứng thay đổi thế nào?',
      options: ['Giảm 2 lần', 'Không đổi', 'Tăng 2 lần', 'Tăng 4 lần'],
      ans: 2,
      hint: 'Công thức v2 / v1 = γ^((T2 - T1)/10).',
    },
    {
      id: 'mil-7',
      grade: 11,
      q: 'Theo thuyết Brønsted – Lowry, acid là chất có khả năng gì?',
      options: ['Nhận proton (H+)', 'Nhường proton (H+)', 'Nhận electron', 'Tạo kết tủa trắng'],
      ans: 1,
      hint: 'Acid là chất cho H+, còn base là chất nhận H+.',
    },
    {
      id: 'mil-8',
      grade: 11,
      q: 'Khi tăng áp suất chung của hệ cân bằng N2(g) + 3H2(g) ⇌ 2NH3(g), cân bằng chuyển dịch theo chiều nào?',
      options: ['Chiều thuận (tạo NH3)', 'Chiều nghịch (phân hủy NH3)', 'Không chuyển dịch', 'Phản ứng dừng hẳn'],
      ans: 0,
      hint: 'Tăng áp suất làm cân bằng chuyển dịch theo chiều giảm số mol khí (4 mol → 2 mol).',
    },
    {
      id: 'mil-9',
      grade: 11,
      q: 'Thuốc thử nào dùng để nhận biết trực tiếp ion SO4^2- trong dung dịch?',
      options: ['Dung dịch NaCl', 'Dung dịch BaCl2', 'Dung dịch AgNO3', 'Quỳ tím'],
      ans: 1,
      hint: 'Tạo kết tủa trắng BaSO4 không tan trong các acid mạnh.',
    },
    {
      id: 'mil-10',
      grade: 11,
      q: 'Hợp chất nào sau đây thuộc loại alkyne có liên kết ba đầu mạch (phản ứng với AgNO3/NH3)?',
      options: ['Ethylene (CH2=CH2)', 'But-2-yne', 'Acetylene (HC≡CH)', 'Benzene (C6H6)'],
      ans: 2,
      hint: 'Tạo kết tủa màu vàng nhạt AgC≡CAg.',
    },
    {
      id: 'mil-11',
      grade: 11,
      q: 'Cho phenol (C6H5OH) tác dụng với nước bromine dư thu được hiện tượng gì?',
      options: ['Dung dịch hóa xanh', 'Kết tủa trắng 2,4,6-tribromophenol', 'Sủi bọt khí H2', 'Không có hiện tượng'],
      ans: 1,
      hint: 'Nhóm -OH đẩy electron mạnh vào vòng benzene làm phản ứng thế diễn ra ở cả 3 vị trí ortho, para.',
    },
    {
      id: 'mil-12',
      grade: 11,
      q: 'Để phân biệt aldehyde và ketone bằng phản ứng tráng bạc, ta dùng thuốc thử nào?',
      options: ['Nước vôi trong', 'Thuốc thử Tollens [Ag(NH3)2]OH', 'Dung dịch NaOH loãng', 'Quỳ tím'],
      ans: 1,
      hint: 'Aldehyde khử ion Ag+ tạo lớp bạc sáng bám trên thành ống nghiệm.',
    },
    {
      id: 'mil-13',
      grade: 11,
      q: 'Đun nóng ethanol với H2SO4 đặc ở 170 °C thu được sản phẩm hữu cơ chính là gì?',
      options: ['Diethyl ether', 'Ethylene (C2H4)', 'Acetic acid', 'Acetaldehyde'],
      ans: 1,
      hint: 'Phản ứng tách nước nội phân tử của alcohol ở 170 °C tạo alkene.',
    },
    {
      id: 'mil-14',
      grade: 12,
      q: 'Phản ứng thủy phân ester trong môi trường kiềm (NaOH, đun nóng) được gọi là phản ứng gì?',
      options: ['Ester hóa', 'Xà phòng hóa', 'Trùng hợp', 'Cracking'],
      ans: 1,
      hint: 'Phản ứng một chiều tạo muối carboxylate (thành phần xà phòng) và alcohol.',
    },
    {
      id: 'mil-15',
      grade: 12,
      q: 'Carbohydrate nào sau đây có nhiều trong quả nho chín và có công thức phân tử C6H12O6?',
      options: ['Saccharose', 'Tinh bột', 'Glucose', 'Cellulose'],
      ans: 2,
      hint: 'Còn được gọi là đường nho, làm mất màu nước bromine và tráng bạc.',
    },
    {
      id: 'mil-16',
      grade: 12,
      q: 'Dung dịch amino acid nào sau đây làm quỳ tím chuyển sang màu xanh?',
      options: ['Glycine', 'Alanine', 'Glutamic acid', 'Lysine'],
      ans: 3,
      hint: 'Phân tử có 2 nhóm -NH2 và 1 nhóm -COOH nên có tính base.',
    },
    {
      id: 'mil-17',
      grade: 12,
      q: 'Thuốc thử dùng để phân biệt dung dịch lòng trắng trứng (protein) với dung dịch glucose ở nhiệt độ thường là?',
      options: ['Cu(OH)2 trong NaOH (tạo màu tím)', 'Dung dịch NaCl', 'Nước cất', 'Dung dịch HCl loãng'],
      ans: 0,
      hint: 'Phản ứng màu biuret đặc trưng của peptide có từ 2 liên kết peptide trở lên.',
    },
    {
      id: 'mil-18',
      grade: 12,
      q: 'Trong pin Galvani Zn – Cu (E°Zn2+/Zn = -0,762 V; E°Cu2+/Cu = +0,340 V), sức điện động chuẩn E°pin bằng bao nhiêu?',
      options: ['0,422 V', '1,102 V', '1,524 V', '0,340 V'],
      ans: 1,
      hint: 'E°pin = E°(cathode) - E°(anode) = +0,340 - (-0,762).',
    },
    {
      id: 'mil-19',
      grade: 12,
      q: 'Phương pháp sản xuất nhôm (Al) trong công nghiệp hiện nay là gì?',
      options: ['Nhiệt luyện bằng CO', 'Thủy luyện bằng Zn', 'Điện phân Al2O3 nóng chảy có criolit', 'Điện phân dung dịch AlCl3'],
      ans: 2,
      hint: 'Kim loại mạnh như Na, Mg, Al chỉ điều chế được bằng điện phân nóng chảy.',
    },
    {
      id: 'mil-20',
      grade: 12,
      q: 'Chất nào sau đây có thể làm mềm đồng thời cả nước cứng tạm thời và nước cứng vĩnh cửu?',
      options: ['Ca(OH)2', 'Na2CO3', 'HCl', 'NaCl'],
      ans: 1,
      hint: 'Ion CO3^2- kết tủa toàn bộ Ca^2+ và Mg^2+ thành CaCO3 và MgCO3.',
    },
  ],

  balance: [
    {
      id: 'bal-1',
      grade: 10,
      prompt: 'Cân bằng phản ứng nhiệt nhôm (điều chế sắt hàn đường ray):',
      template: ['Al', 'Fe2O3', 'Al2O3', 'Fe'],
      sides: { left: 2, right: 2 },
      expected: [2, 1, 1, 2],
      equation: '2Al + Fe2O3 → Al2O3 + 2Fe',
    },
    {
      id: 'bal-2',
      grade: 11,
      prompt: 'Cân bằng phản ứng tổng hợp ammonia (quy trình Haber – Bosch):',
      template: ['N2', 'H2', 'NH3'],
      sides: { left: 2, right: 1 },
      expected: [1, 3, 2],
      equation: 'N2 + 3H2 ⇌ 2NH3',
    },
    {
      id: 'bal-3',
      grade: 10,
      prompt: 'Cân bằng phản ứng đốt cháy hoàn toàn sắt trong khí chlorine:',
      template: ['Fe', 'Cl2', 'FeCl3'],
      sides: { left: 2, right: 1 },
      expected: [2, 3, 2],
      equation: '2Fe + 3Cl2 → 2FeCl3',
    },
    {
      id: 'bal-4',
      grade: 10,
      prompt: 'Cân bằng phản ứng trung hòa H2SO4 bằng dung dịch NaOH:',
      template: ['H2SO4', 'NaOH', 'Na2SO4', 'H2O'],
      sides: { left: 2, right: 2 },
      expected: [1, 2, 1, 2],
      equation: 'H2SO4 + 2NaOH → Na2SO4 + 2H2O',
    },
    {
      id: 'bal-5',
      grade: 10,
      prompt: 'Cân bằng phản ứng oxi hóa – khử điều chế khí Cl2 trong phòng thí nghiệm:',
      template: ['MnO2', 'HCl', 'MnCl2', 'Cl2', 'H2O'],
      sides: { left: 2, right: 3 },
      expected: [1, 4, 1, 1, 2],
      equation: 'MnO2 + 4HCl → MnCl2 + Cl2↑ + 2H2O',
    },
    {
      id: 'bal-6',
      grade: 10,
      prompt: 'Cân bằng phản ứng đốt cháy khí methane (CH4):',
      template: ['CH4', 'O2', 'CO2', 'H2O'],
      sides: { left: 2, right: 2 },
      expected: [1, 2, 1, 2],
      equation: 'CH4 + 2O2 → CO2 + 2H2O',
    },
    {
      id: 'bal-7',
      grade: 11,
      prompt: 'Cân bằng phản ứng đồng tác dụng với HNO3 đặc nóng (tạo khí NO2 nâu đỏ):',
      template: ['Cu', 'HNO3', 'Cu(NO3)2', 'NO2', 'H2O'],
      sides: { left: 2, right: 3 },
      expected: [1, 4, 1, 2, 2],
      equation: 'Cu + 4HNO3(đặc) → Cu(NO3)2 + 2NO2↑ + 2H2O',
    },
    {
      id: 'bal-8',
      grade: 11,
      prompt: 'Cân bằng phản ứng đồng tác dụng với HNO3 loãng (tạo khí NO):',
      template: ['Cu', 'HNO3', 'Cu(NO3)2', 'NO', 'H2O'],
      sides: { left: 2, right: 3 },
      expected: [3, 8, 3, 2, 4],
      equation: '3Cu + 8HNO3(loãng) → 3Cu(NO3)2 + 2NO↑ + 4H2O',
    },
    {
      id: 'bal-9',
      grade: 11,
      prompt: 'Cân bằng phản ứng đốt cháy hoàn toàn propane (C3H8 – khí gas):',
      template: ['C3H8', 'O2', 'CO2', 'H2O'],
      sides: { left: 2, right: 2 },
      expected: [1, 5, 3, 4],
      equation: 'C3H8 + 5O2 → 3CO2 + 4H2O',
    },
    {
      id: 'bal-10',
      grade: 11,
      prompt: 'Cân bằng phản ứng đốt cháy hoàn toàn ethanol (C2H5OH):',
      template: ['C2H5OH', 'O2', 'CO2', 'H2O'],
      sides: { left: 2, right: 2 },
      expected: [1, 3, 2, 3],
      equation: 'C2H5OH + 3O2 → 2CO2 + 3H2O',
    },
    {
      id: 'bal-11',
      grade: 11,
      prompt: 'Cân bằng phản ứng sản xuất SO3 trong công nghiệp sulfuric acid:',
      template: ['SO2', 'O2', 'SO3'],
      sides: { left: 2, right: 1 },
      expected: [2, 1, 2],
      equation: '2SO2 + O2 ⇌ 2SO3',
    },
    {
      id: 'bal-12',
      grade: 12,
      prompt: 'Cân bằng phản ứng điện phân Al2O3 nóng chảy sản xuất nhôm:',
      template: ['Al2O3', 'Al', 'O2'],
      sides: { left: 1, right: 2 },
      expected: [2, 4, 3],
      equation: '2Al2O3 → 4Al + 3O2↑',
    },
    {
      id: 'bal-13',
      grade: 12,
      prompt: 'Cân bằng phản ứng nhiệt phân baking soda (NaHCO3):',
      template: ['NaHCO3', 'Na2CO3', 'CO2', 'H2O'],
      sides: { left: 1, right: 3 },
      expected: [2, 1, 1, 1],
      equation: '2NaHCO3 → Na2CO3 + CO2↑ + H2O',
    },
    {
      id: 'bal-14',
      grade: 12,
      prompt: 'Cân bằng phản ứng kim loại kiềm sodium tác dụng với nước:',
      template: ['Na', 'H2O', 'NaOH', 'H2'],
      sides: { left: 2, right: 2 },
      expected: [2, 2, 2, 1],
      equation: '2Na + 2H2O → 2NaOH + H2↑',
    },
    {
      id: 'bal-15',
      grade: 12,
      prompt: 'Cân bằng phản ứng khử quặng hematit (Fe2O3) bằng khí CO trong lò cao:',
      template: ['Fe2O3', 'CO', 'Fe', 'CO2'],
      sides: { left: 2, right: 2 },
      expected: [1, 3, 2, 3],
      equation: 'Fe2O3 + 3CO → 2Fe + 3CO2',
    },
  ],

  mystery: [
    {
      id: 'mys-1',
      grade: 12,
      symbol: 'Fe',
      name: 'Sắt (Iron)',
      clues: [
        'Nguyên tố chuyển tiếp d, Z = 26, phổ biến thứ hai trong vỏ Trái Đất trong các kim loại.',
        'Có mặt trong nhân heme của hemoglobin giúp vận chuyển khí O2 trong máu.',
        'Tạo hai dãy hợp chất phổ biến số oxi hóa +2 (lục nhạt) và +3 (nâu đỏ).',
      ],
    },
    {
      id: 'mys-2',
      grade: 10,
      symbol: 'Cl',
      name: 'Chlorine',
      clues: [
        'Phi kim thuộc nhóm VIIA (halogen), chu kì 3, Z = 17.',
        'Ở điều kiện thường là khí màu vàng lục, mùi xốc, rất độc, nặng hơn không khí.',
        'Dùng để khử trùng nước sinh hoạt và sản xuất nhựa PVC, nước Javel.',
      ],
    },
    {
      id: 'mys-3',
      grade: 12,
      symbol: 'Cu',
      name: 'Đồng (Copper)',
      clues: [
        'Kim loại màu đỏ cam, dẫn điện và dẫn nhiệt đứng thứ hai sau bạc (Ag).',
        'Dung dịch muối của ion hóa trị II có màu xanh lam đặc trưng.',
        'Không tan trong HCl loãng nhưng tan trong HNO3 và H2SO4 đặc nóng.',
      ],
    },
    {
      id: 'mys-4',
      grade: 12,
      symbol: 'Na',
      name: 'Sodium (Natri)',
      clues: [
        'Kim loại kiềm nhóm IA, Z = 11, mềm cắt được bằng dao và phải bảo quản trong dầu hỏa.',
        'Khi đốt cháy trên ngọn lửa không màu cho ánh sáng màu vàng rực rỡ.',
        'Là thành phần của muối ăn tinh thể lập phương quen thuộc hàng ngày.',
      ],
    },
    {
      id: 'mys-5',
      grade: 12,
      symbol: 'Al',
      name: 'Nhôm (Aluminium)',
      clues: [
        'Kim loại phổ biến nhất trong vỏ Trái Đất (Z = 13), nhẹ và màu trắng bạc.',
        'Có lớp màng oxide mỏng bền vững bảo vệ trong không khí.',
        'Cả kim loại, oxide và hydroxide của nó đều phản ứng được với dung dịch HCl và NaOH.',
      ],
    },
    {
      id: 'mys-6',
      grade: 11,
      symbol: 'N',
      name: 'Nitrogen (Nitơ)',
      clues: [
        'Chiếm khoảng 78% thể tích khí quyển Trái Đất, Z = 7.',
        'Phân tử đơn chất có liên kết ba bền vững nên khá trơ ở nhiệt độ thường.',
        'Là nguyên tố dinh dưỡng thiết yếu tạo nên protein và phân đạm.',
      ],
    },
    {
      id: 'mys-7',
      grade: 11,
      symbol: 'S',
      name: 'Sulfur (Lưu huỳnh)',
      clues: [
        'Phi kim nhóm VIA, Z = 16, ở điều kiện thường là chất rắn màu vàng.',
        'Có nhiều ở vùng núi lửa và là nguyên liệu chính sản xuất acid H2SO4.',
        'Dùng để lưu hóa cao su và diệt nấm trong nông nghiệp.',
      ],
    },
    {
      id: 'mys-8',
      grade: 11,
      symbol: 'C',
      name: 'Carbon',
      clues: [
        'Nguyên tố nền tảng của mọi hợp chất hữu cơ và sự sống trên Trái Đất (Z = 6).',
        'Có hai dạng thù hình nổi tiếng trái ngược hẳn nhau: kim cương siêu cứng và than chì mềm dẫn điện.',
        'Oxide cao nhất của nó là nguyên nhân chính gây hiệu ứng nhà kính.',
      ],
    },
    {
      id: 'mys-9',
      grade: 10,
      symbol: 'O',
      name: 'Oxygen',
      clues: [
        'Nguyên tố chiếm tỉ lệ khối lượng lớn nhất trong vỏ Trái Đất (Z = 8).',
        'Duy trì sự cháy và sự hô hấp của sinh vật hiếu khí.',
        'Có một dạng thù hình O3 tạo thành tầng chắn tia cực tím ở tầng bình lưu.',
      ],
    },
    {
      id: 'mys-10',
      grade: 12,
      symbol: 'Ag',
      name: 'Bạc (Silver)',
      clues: [
        'Kim loại quý có khả năng dẫn điện và dẫn nhiệt tốt nhất trong tất cả kim loại.',
        'Được tạo thành sáng bóng trên thành ống nghiệm trong phản ứng tráng gương với glucose.',
        'Muối nitrate của nó tạo kết tủa trắng với ion Cl- và kết tủa vàng đậm với I-.',
      ],
    },
    {
      id: 'mys-11',
      grade: 12,
      symbol: 'Ca',
      name: 'Calcium (Canxi)',
      clues: [
        'Kim loại kiềm thổ nhóm IIA, Z = 20, thành phần chính cấu tạo nên xương và răng.',
        'Đốt cháy hợp chất của nó cho ngọn lửa màu đỏ cam.',
        'Muối carbonate của nó tạo nên đá vôi, đá phấn và các nhũ đá trong hang động.',
      ],
    },
    {
      id: 'mys-12',
      grade: 12,
      symbol: 'Zn',
      name: 'Kẽm (Zinc)',
      clues: [
        'Kim loại chuyển tiếp có Z = 30, thường dùng mạ lên tôn thép để chống ăn mòn điện hóa.',
        'Là điện cực âm (anode) trong pin Galvani chuẩn Zn – Cu.',
        'Hydroxide của nó có tính lưỡng tính, tan được trong cả acid mạnh lẫn kiềm mạnh.',
      ],
    },
    {
      id: 'mys-13',
      grade: 10,
      symbol: 'I',
      name: 'Iodine',
      clues: [
        'Halogen rắn màu tím đen ở điều kiện thường, dễ thăng hoa thành hơi màu tím.',
        'Làm dung dịch hồ tinh bột chuyển sang màu xanh tím đặc trưng.',
        'Thiếu nguyên tố này trong khẩu phần ăn có thể gây bệnh bướu cổ.',
      ],
    },
    {
      id: 'mys-14',
      grade: 12,
      symbol: 'K',
      name: 'Potassium (Kali)',
      clues: [
        'Kim loại kiềm nhóm IA, Z = 19, phản ứng mãnh liệt với nước tạo ngọn lửa tím.',
        'Hợp chất của nó cho ngọn lửa màu tím hoa cà đặc trưng khi thử màu ngọn lửa.',
        'Là một trong 3 nguyên tố đa lượng của phân bón NPK.',
      ],
    },
  ],

  rebus: [
    {
      id: 'reb-1',
      grade: 12,
      visual: '🍍 + 🍌 + 🧪 (R-COO-R’)',
      clue: 'Hợp chất hữu cơ tạo mùi thơm đặc trưng của dứa chín, chuối chín, hoa nhài',
      answer: 'ESTER',
      displayAnswer: 'Ester',
    },
    {
      id: 'reb-2',
      grade: 12,
      visual: '⚡ + 💧 → 🎈 H2 + 🎈 O2',
      clue: 'Quá trình dùng dòng điện một chiều để gây ra phản ứng oxi hóa – khử',
      answer: 'DIENPHAN',
      displayAnswer: 'Điện phân',
    },
    {
      id: 'reb-3',
      grade: 10,
      visual: '🧊 Nổi trên 🌊 nhờ tương tác H···O',
      clue: 'Loại liên kết yếu giải thích vì sao nước đá nhẹ hơn nước lỏng và nước có nhiệt độ sôi cao',
      answer: 'LIENKETHYDROGEN',
      displayAnswer: 'Liên kết Hydrogen',
    },
    {
      id: 'reb-4',
      grade: 12,
      visual: '🫧 🧼 + 🥥 Chất béo + NaOH (t°)',
      clue: 'Phản ứng đun nóng chất béo với dung dịch kiềm để tạo muối sodium của acid béo',
      answer: 'XAPHONGHOA',
      displayAnswer: 'Xà phòng hóa',
    },
    {
      id: 'reb-5',
      grade: 12,
      visual: '🔋 Zn(−) ━━⚡━━ Cu(+) + Cầu muối',
      clue: 'Thiết bị chuyển hóa trực tiếp hóa năng thành điện năng nhờ phản ứng oxi hóa – khử tự diễn biến',
      answer: 'PINGALVANI',
      displayAnswer: 'Pin Galvani',
    },
    {
      id: 'reb-6',
      grade: 12,
      visual: '🪞 Ống nghiệm sáng bóng + Glucose + [Ag(NH3)2]OH',
      clue: 'Tên phản ứng dùng để phủ lớp kim loại quý lên ruột phích và gương soi',
      answer: 'TRANGBAC',
      displayAnswer: 'Tráng bạc',
    },
    {
      id: 'reb-7',
      grade: 12,
      visual: '🚢 Vỏ tàu thép + Nước biển + Thanh Zn bảo vệ',
      clue: 'Hiện tượng phá hủy kim loại có phát sinh dòng electron chuyển dời giữa hai điện cực',
      answer: 'ANMONDIENHOA',
      displayAnswer: 'Ăn mòn điện hóa',
    },
    {
      id: 'reb-8',
      grade: 11,
      visual: '⚖️ v(thuận) = v(nghịch) ≠ 0 (⇌)',
      clue: 'Trạng thái mà nồng độ các chất không đổi dù phản ứng thuận và nghịch vẫn tiếp diễn',
      answer: 'CANBANGHOAHOC',
      displayAnswer: 'Cân bằng hóa học',
    },
    {
      id: 'reb-9',
      grade: 10,
      visual: '🚀 Giảm năng lượng hoạt hóa Ea nhưng không bị tiêu hao',
      clue: 'Chất làm tăng tốc độ phản ứng hóa học và còn nguyên về khối lượng sau phản ứng',
      answer: 'XUCTAC',
      displayAnswer: 'Xúc tác',
    },
    {
      id: 'reb-10',
      grade: 10,
      visual: '🟣 Tinh thể I2 rắn → Đun nhẹ → Khói tím (không qua lỏng)',
      clue: 'Hiện tượng chuyển thể trực tiếp từ rắn sang khí của iodine hoặc băng khô CO2',
      answer: 'THANGHOA',
      displayAnswer: 'Thăng hoa',
    },
    {
      id: 'reb-11',
      grade: 12,
      visual: '🔗 n CH2=CH2 → (–CH2–CH2–)n (Nhựa PE, PVC)',
      clue: 'Hợp chất có phân tử khối rất lớn do nhiều đơn vị mắt xích nhỏ liên kết với nhau',
      answer: 'POLYMER',
      displayAnswer: 'Polymer',
    },
    {
      id: 'reb-12',
      grade: 12,
      visual: '🥚 Lòng trắng trứng + Cu(OH)2/NaOH → 🟣 Tím đặc trưng',
      clue: 'Tên phản ứng màu đặc trưng dùng để nhận biết protein và tripeptide trở lên',
      answer: 'BIURET',
      displayAnswer: 'Biuret',
    },
    {
      id: 'reb-13',
      grade: 12,
      visual: '🚰 Nhiều Ca^2+, Mg^2+ → Đóng cặn ấm đun, tốn xà phòng',
      clue: 'Loại nước cần làm mềm bằng Na2CO3 hoặc nhựa trao đổi ion trong đời sống',
      answer: 'NUOCCUNG',
      displayAnswer: 'Nước cứng',
    },
    {
      id: 'reb-14',
      grade: 12,
      visual: '🔵 [Cu(H2O)6]^2+ + 4NH3 → [Cu(NH3)4(H2O)2]^2+ xanh lam thẫm',
      clue: 'Hợp chất chứa nguyên tử trung tâm là kim loại chuyển tiếp liên kết cho – nhận với phối tử',
      answer: 'PHUCCHAT',
      displayAnswer: 'Phức chất',
    },
  ],

  sprint: [
    { id: 'spr-1', grade: 10, q: 'Công thức phân tử của sulfuric acid là?', opts: ['H2SO3', 'H2SO4', 'H2S'], ans: 1 },
    { id: 'spr-2', grade: 11, q: 'Dung dịch có pH = 2 thuộc môi trường nào?', opts: ['Acid', 'Trung tính', 'Base'], ans: 0 },
    { id: 'spr-3', grade: 12, q: 'Kim loại nào nhẹ nhất trong các kim loại sau?', opts: ['Li', 'Fe', 'Cu'], ans: 0 },
    { id: 'spr-4', grade: 12, q: 'Glucose có công thức phân tử là?', opts: ['C12H22O11', 'C6H12O6', 'C6H10O5'], ans: 1 },
    { id: 'spr-5', grade: 10, q: 'Halogen nào ở trạng thái lỏng ở điều kiện thường?', opts: ['Cl2', 'Br2', 'I2'], ans: 1 },
    { id: 'spr-6', grade: 12, q: 'Aniline phản ứng với nước bromine tạo kết tủa màu gì?', opts: ['Trắng', 'Đỏ nâu', 'Xanh lam'], ans: 0 },
    { id: 'spr-7', grade: 10, q: 'Số oxi hóa của Mn trong KMnO4 là?', opts: ['+4', '+6', '+7'], ans: 2 },
    { id: 'spr-8', grade: 12, q: 'Cực âm trong pin Galvani được gọi là gì?', opts: ['Anode', 'Cathode', 'Cầu muối'], ans: 0 },
    { id: 'spr-9', grade: 10, q: 'Phản ứng thu nhiệt có giá trị ΔrH°298 như thế nào?', opts: ['ΔrH° > 0', 'ΔrH° < 0', 'ΔrH° = 0'], ans: 0 },
    { id: 'spr-10', grade: 10, q: 'Liên kết trong phân tử N2 là liên kết gì?', opts: ['Liên kết đơn', 'Liên kết đôi', 'Liên kết ba'], ans: 2 },
    { id: 'spr-11', grade: 10, q: 'Khí hiếm nào ở chu kì 1 có cấu hình 1s²?', opts: ['He', 'Ne', 'Ar'], ans: 0 },
    { id: 'spr-12', grade: 11, q: 'Dung dịch nào làm phenolphthalein hóa hồng?', opts: ['HCl', 'NaOH', 'NaCl'], ans: 1 },
    { id: 'spr-13', grade: 11, q: 'Khí NH3 làm giấy quỳ tím ẩm chuyển sang màu gì?', opts: ['Đỏ', 'Xanh', 'Không đổi màu'], ans: 1 },
    { id: 'spr-14', grade: 11, q: 'Công thức chung của alkane mạch hở là?', opts: ['CnH2n+2', 'CnH2n', 'CnH2n-2'], ans: 0 },
    { id: 'spr-15', grade: 11, q: 'Hydrocarbon nào làm mất màu nước bromine ở nhiệt độ thường?', opts: ['Methane', 'Ethylene', 'Benzene'], ans: 1 },
    { id: 'spr-16', grade: 11, q: 'Nhóm chức của carboxylic acid là?', opts: ['-OH', '-CHO', '-COOH'], ans: 2 },
    { id: 'spr-17', grade: 11, q: 'Chất nào sau đây là nguồn chính của hiện tượng mưa acid?', opts: ['SO2 và NOx', 'N2 và O2', 'He và Ar'], ans: 0 },
    { id: 'spr-18', grade: 12, q: 'Ester CH3COOC2H5 có tên gọi là gì?', opts: ['Methyl acetate', 'Ethyl acetate', 'Ethyl formate'], ans: 1 },
    { id: 'spr-19', grade: 12, q: 'Chất nào sau đây KHÔNG có phản ứng tráng bạc?', opts: ['Glucose', 'Fructose', 'Saccharose'], ans: 2 },
    { id: 'spr-20', grade: 12, q: 'Tinh bột tác dụng với dung dịch I2 tạo màu gì?', opts: ['Xanh tím', 'Đỏ gạch', 'Vàng chanh'], ans: 0 },
    { id: 'spr-21', grade: 12, q: 'Chất nào sau đây là amine bậc hai?', opts: ['CH3NH2', 'CH3-NH-CH3', '(CH3)3N'], ans: 1 },
    { id: 'spr-22', grade: 12, q: 'Nhựa PVC được trùng hợp từ monomer nào?', opts: ['CH2=CH2', 'CH2=CH-Cl', 'CH2=CH-C6H5'], ans: 1 },
    { id: 'spr-23', grade: 12, q: 'Kim loại nào phản ứng mạnh với nước lạnh tạo dung dịch kiềm?', opts: ['Cu', 'Fe', 'Na'], ans: 2 },
    { id: 'spr-24', grade: 12, q: 'Baking soda có công thức hóa học là gì?', opts: ['Na2CO3', 'NaHCO3', 'NaOH'], ans: 1 },
    { id: 'spr-25', grade: 12, q: 'Phức chất [Cu(NH3)4(H2O)2]^2+ có màu gì?', opts: ['Xanh lam thẫm', 'Không màu', 'Đỏ máu'], ans: 0 },
  ],

  crossword: [
    { id: 'cw-1', grade: 10, number: 1, clue: 'Hạt mang điện âm quay quanh hạt nhân nguyên tử (8 chữ cái)', answer: 'ELECTRON', hint: 'E _ E _ T _ O _' },
    { id: 'cw-2', grade: 12, number: 2, clue: 'Kim loại kiềm có Z = 11, thành phần muối ăn (6 chữ cái)', answer: 'SODIUM', hint: 'S _ D _ U _' },
    { id: 'cw-3', grade: 12, number: 3, clue: 'Phản ứng tạo ra xà phòng và glycerol từ chất béo – tiếng Anh (14 chữ cái)', answer: 'SAPONIFICATION', hint: 'S A P O _ _ _ _ _ A T I O N' },
    { id: 'cw-4', grade: 10, number: 4, clue: 'Nhóm VIIA trong bảng tuần hoàn gồm F, Cl, Br, I (7 chữ cái)', answer: 'HALOGEN', hint: 'H _ L _ G _ N' },
    { id: 'cw-5', grade: 12, number: 5, clue: 'Đường nho có công thức C6H12O6 (7 chữ cái)', answer: 'GLUCOSE', hint: 'G _ U _ O _ E' },
    { id: 'cw-6', grade: 11, number: 6, clue: 'Khí có mùi khai sản xuất theo quy trình Haber – Bosch (7 chữ cái)', answer: 'AMMONIA', hint: 'A _ M _ N _ A' },
    { id: 'cw-7', grade: 12, number: 7, clue: 'Điện cực xảy ra quá trình oxi hóa trong pin Galvani (5 chữ cái)', answer: 'ANODE', hint: 'A _ O _ E' },
    { id: 'cw-8', grade: 11, number: 8, clue: 'Hydrocarbon thơm đơn giản nhất có công thức C6H6 (7 chữ cái)', answer: 'BENZENE', hint: 'B _ N _ E _ E' },
    { id: 'cw-9', grade: 10, number: 9, clue: 'Chất làm tăng tốc độ phản ứng nhưng không bị tiêu hao – tiếng Anh (8 chữ cái)', answer: 'CATALYST', hint: 'C _ T _ L _ S _' },
    { id: 'cw-10', grade: 12, number: 10, clue: 'Đại phân tử cấu tạo từ nhiều mắt xích monomer lặp lại (7 chữ cái)', answer: 'POLYMER', hint: 'P _ L _ M _ R' },
    { id: 'cw-11', grade: 12, number: 11, clue: 'Amino acid đơn giản nhất có công thức H2N-CH2-COOH (7 chữ cái)', answer: 'GLYCINE', hint: 'G _ Y _ I _ E' },
    { id: 'cw-12', grade: 11, number: 12, clue: 'Alcohol hai nguyên tử carbon có trong xăng sinh học E5 (7 chữ cái)', answer: 'ETHANOL', hint: 'E _ H _ N _ L' },
  ],

  oxidation: [
    // Hóa học 10 — Phản ứng oxi hóa – khử & Halogen
    { id: 'ox-1', grade: 10, formula: 'KMnO4', targetElement: 'Mn', options: ['+2', '+4', '+6', '+7'], ans: 3, explanation: 'K(+1) + x + 4(-2) = 0 ⇒ x = +7.' },
    { id: 'ox-2', grade: 10, formula: 'K2Cr2O7', targetElement: 'Cr', options: ['+2', '+3', '+6', '+7'], ans: 2, explanation: '2(+1) + 2x + 7(-2) = 0 ⇒ 2x = +12 ⇒ x = +6.' },
    { id: 'ox-3', grade: 10, formula: 'H2SO4', targetElement: 'S', options: ['-2', '+2', '+4', '+6'], ans: 3, explanation: '2(+1) + x + 4(-2) = 0 ⇒ x = +6.' },
    { id: 'ox-4', grade: 10, formula: 'KClO3', targetElement: 'Cl', options: ['-1', '+1', '+5', '+7'], ans: 2, explanation: 'K(+1) + x + 3(-2) = 0 ⇒ x = +5.' },
    { id: 'ox-5', grade: 10, formula: 'NaClO', targetElement: 'Cl', options: ['-1', '+1', '+3', '+5'], ans: 1, explanation: 'Na(+1) + x + (-2) = 0 ⇒ x = +1 (nước Javel).' },
    { id: 'ox-6', grade: 10, formula: 'HClO4', targetElement: 'Cl', options: ['+1', '+3', '+5', '+7'], ans: 3, explanation: '(+1) + x + 4(-2) = 0 ⇒ x = +7 (số oxi hóa cao nhất của Cl).' },
    { id: 'ox-7', grade: 10, formula: 'H2O2', targetElement: 'O', options: ['-2', '-1', '0', '+2'], ans: 1, explanation: 'Trong hợp chất peroxide (H2O2), H có số oxi hóa +1 nên 2(+1) + 2x = 0 ⇒ x = -1.' },
    { id: 'ox-8', grade: 10, formula: 'Fe3O4', targetElement: 'Fe', options: ['+2', '+3', '+8/3', '+4'], ans: 2, explanation: '3x + 4(-2) = 0 ⇒ x = +8/3 (số oxi hóa trung bình của FeO·Fe2O3).' },
    { id: 'ox-9', grade: 10, formula: 'FeS2', targetElement: 'S', options: ['-2', '-1', '+2', '+4'], ans: 1, explanation: 'Quặng pyrite sắt chứa Fe(+2) và nhóm disulfide S2^2-, nên mỗi S có số oxi hóa -1.' },
    { id: 'ox-10', grade: 10, formula: 'Na2S2O3', targetElement: 'S', options: ['+2', '+4', '+6', '-2'], ans: 0, explanation: '2(+1) + 2x + 3(-2) = 0 ⇒ 2x = +4 ⇒ x = +2.' },
    // Hóa học 11 — Nitrogen, Sulfur & Đại cương Hữu cơ
    { id: 'ox-11', grade: 11, formula: 'HNO3', targetElement: 'N', options: ['-3', '+2', '+4', '+5'], ans: 3, explanation: '(+1) + x + 3(-2) = 0 ⇒ x = +5.' },
    { id: 'ox-12', grade: 11, formula: 'NH3', targetElement: 'N', options: ['-3', '-1', '+3', '+5'], ans: 0, explanation: 'x + 3(+1) = 0 ⇒ x = -3 (số oxi hóa thấp nhất của N).' },
    { id: 'ox-13', grade: 11, formula: 'NO2', targetElement: 'N', options: ['+1', '+2', '+4', '+5'], ans: 2, explanation: 'x + 2(-2) = 0 ⇒ x = +4.' },
    { id: 'ox-14', grade: 11, formula: 'N2O', targetElement: 'N', options: ['-1', '+1', '+2', '+3'], ans: 1, explanation: '2x + (-2) = 0 ⇒ x = +1.' },
    { id: 'ox-15', grade: 11, formula: 'SO2', targetElement: 'S', options: ['-2', '+2', '+4', '+6'], ans: 2, explanation: 'x + 2(-2) = 0 ⇒ x = +4 (vừa có tính khử vừa có tính oxi hóa).' },
    { id: 'ox-16', grade: 11, formula: 'H2S', targetElement: 'S', options: ['-2', '0', '+2', '+4'], ans: 0, explanation: '2(+1) + x = 0 ⇒ x = -2 (chỉ có tính khử).' },
    { id: 'ox-17', grade: 11, formula: 'NH4+', targetElement: 'N', options: ['-3', '+1', '+3', '+5'], ans: 0, explanation: 'Tổng số oxi hóa bằng điện tích ion: x + 4(+1) = +1 ⇒ x = -3.' },
    { id: 'ox-18', grade: 11, formula: 'CH4', targetElement: 'C', options: ['-4', '-2', '0', '+4'], ans: 0, explanation: 'x + 4(+1) = 0 ⇒ x = -4.' },
    { id: 'ox-19', grade: 11, formula: 'HCHO', targetElement: 'C', options: ['-2', '0', '+2', '+4'], ans: 1, explanation: 'x + 2(+1) + (-2) = 0 ⇒ x = 0.' },
    { id: 'ox-20', grade: 11, formula: 'HCOOH', targetElement: 'C', options: ['0', '+1', '+2', '+4'], ans: 2, explanation: 'x + 2(+1) + 2(-2) = 0 ⇒ x = +2.' },
    // Hóa học 12 — Kim loại chuyển tiếp, Điện hóa & Phức chất
    { id: 'ox-21', grade: 12, formula: 'Cr2(SO4)3', targetElement: 'Cr', options: ['+2', '+3', '+6', '+4'], ans: 1, explanation: 'Gốc SO4 có điện tích -2: 2x + 3(-2) = 0 ⇒ x = +3.' },
    { id: 'ox-22', grade: 12, formula: 'K2MnO4', targetElement: 'Mn', options: ['+2', '+4', '+6', '+7'], ans: 2, explanation: '2(+1) + x + 4(-2) = 0 ⇒ x = +6 (muối manganate màu xanh lục).' },
    { id: 'ox-23', grade: 12, formula: 'MnO4-', targetElement: 'Mn', options: ['+4', '+5', '+6', '+7'], ans: 3, explanation: 'x + 4(-2) = -1 ⇒ x = +7.' },
    { id: 'ox-24', grade: 12, formula: 'CrO4^2-', targetElement: 'Cr', options: ['+2', '+3', '+6', '+7'], ans: 2, explanation: 'x + 4(-2) = -2 ⇒ x = +6 (ion chromate màu vàng chanh).' },
  ],
};

function cloneBank(bank: ChemGameBankData): ChemGameBankData {
  return JSON.parse(JSON.stringify(bank)) as ChemGameBankData;
}

export function loadGameBank(): ChemGameBankData {
  if (typeof window === 'undefined') return cloneBank(DEFAULT_GAME_BANK);
  try {
    const raw = window.localStorage.getItem(GAME_BANK_STORAGE_KEY);
    if (!raw) return cloneBank(DEFAULT_GAME_BANK);
    const parsed = JSON.parse(raw) as Partial<ChemGameBankData>;
    return {
      millionaire: Array.isArray(parsed.millionaire) && parsed.millionaire.length > 0 ? parsed.millionaire : cloneBank(DEFAULT_GAME_BANK).millionaire,
      balance: Array.isArray(parsed.balance) && parsed.balance.length > 0 ? parsed.balance : cloneBank(DEFAULT_GAME_BANK).balance,
      oxidation: Array.isArray(parsed.oxidation) && parsed.oxidation.length > 0 ? parsed.oxidation : cloneBank(DEFAULT_GAME_BANK).oxidation,
      mystery: Array.isArray(parsed.mystery) && parsed.mystery.length > 0 ? parsed.mystery : cloneBank(DEFAULT_GAME_BANK).mystery,
      rebus: Array.isArray(parsed.rebus) && parsed.rebus.length > 0 ? parsed.rebus : cloneBank(DEFAULT_GAME_BANK).rebus,
      sprint: Array.isArray(parsed.sprint) && parsed.sprint.length > 0 ? parsed.sprint : cloneBank(DEFAULT_GAME_BANK).sprint,
      crossword: Array.isArray(parsed.crossword) && parsed.crossword.length > 0 ? parsed.crossword : cloneBank(DEFAULT_GAME_BANK).crossword,
    };
  } catch {
    return cloneBank(DEFAULT_GAME_BANK);
  }
}

export function saveGameBank(bank: ChemGameBankData): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(GAME_BANK_STORAGE_KEY, JSON.stringify(bank));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetGameBank(): ChemGameBankData {
  const fresh = cloneBank(DEFAULT_GAME_BANK);
  saveGameBank(fresh);
  return fresh;
}

export function getTotalBankCount(bank: ChemGameBankData): number {
  return (
    bank.millionaire.length +
    bank.balance.length +
    bank.oxidation.length +
    bank.mystery.length +
    bank.rebus.length +
    bank.sprint.length +
    bank.crossword.length
  );
}
