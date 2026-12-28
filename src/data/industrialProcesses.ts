export interface ProcessStep {
  id: string;
  title: string;
  equipment: string;
  conditions: string;
  equation: string;
  detail: string;
  isRecycleSource?: boolean;
  recycleLabel?: string;
}

export interface IndustrialProcess {
  id: string;
  name: string;
  shortName: string;
  productFormula: string;
  grade: 10 | 11 | 12;
  sector: string;
  rawMaterials: string[];
  finalProducts: string[];
  overallEquation: string;
  overview: string;
  recycleNote?: string;
  envAndEfficiency: string;
  steps: ProcessStep[];
}

export const INDUSTRIAL_PROCESSES: IndustrialProcess[] = [
  {
    id: 'haber-bosch',
    name: 'Quy trình Haber – Bosch (Sản xuất Ammonia)',
    shortName: 'Haber – Bosch (NH3)',
    productFormula: 'NH3',
    grade: 11,
    sector: 'Hóa chất vô cơ & Phân đạm',
    rawMaterials: ['Khí N2 (từ không khí hóa lỏng)', 'Khí H2 (từ khí thiên nhiên CH4 + hơi nước)'],
    finalProducts: ['Ammonia lỏng (NH3)', 'Nguyên liệu sản xuất phân đạm, HNO3'],
    overallEquation: 'N2(g) + 3H2(g) ⇌ 2NH3(g)   (ΔrH°298 = -91,8 kJ)',
    overview:
      'Tổng hợp trực tiếp NH3 từ N2 và H2 theo nguyên lí chuyển dịch cân bằng Le Chatelier kết hợp vòng tuần hoàn khí chưa phản ứng để đạt hiệu suất kinh tế cao.',
    recycleNote: 'Hỗn hợp khí N2, H2 chưa phản ứng sau tháp làm lạnh được bơm nén quay trở lại tháp tổng hợp (tuần hoàn kín).',
    envAndEfficiency:
      'Nhiệt độ 400–450 °C là điểm cân bằng tối ưu giữa tốc độ phản ứng (nhờ xúc tác Fe) và hiệu suất chuyển hóa; áp suất 150–200 bar giúp cân bằng dịch chuyển theo chiều thuận.',
    steps: [
      {
        id: 'hb-1',
        title: '1. Chuẩn bị & Làm sạch khí',
        equipment: 'Tháp tách khí & Lọc tạp chất',
        conditions: 'Tỉ lệ mol N2 : H2 = 1 : 3, loại sạch CO, CO2, H2S',
        equation: 'CH4 + H2O → CO + 3H2 (xúc tác Ni, t°)',
        detail: 'Tách N2 từ không khí và điều chế H2 từ khí methane, sau đó loại tạp chất để tránh ngộ độc xúc tác sắt.',
      },
      {
        id: 'hb-2',
        title: '2. Nén hỗn hợp khí áp suất cao',
        equipment: 'Máy nén đa cấp',
        conditions: 'Áp suất 150 – 200 bar',
        equation: 'N2(g) + 3H2(g) (4 mol khí → 2 mol khí)',
        detail: 'Tăng áp suất làm cân bằng chuyển dịch về phía tạo NH3 (giảm số mol khí) và tăng nồng độ chất phản ứng.',
      },
      {
        id: 'hb-3',
        title: '3. Tổng hợp trong tháp xúc tác',
        equipment: 'Tháp tổng hợp xúc tác tầng cố định',
        conditions: '400 – 450 °C · 150 – 200 bar · Xúc tác Fe hoạt hóa (Al2O3, K2O)',
        equation: 'N2(g) + 3H2(g) ⇌ 2NH3(g)',
        detail: 'Phản ứng thuận nghịch, tỏa nhiệt; hiệu suất một lượt khoảng 15–20% nên cần làm lạnh tách NH3 và tuần hoàn khí dư.',
      },
      {
        id: 'hb-4',
        title: '4. Làm lạnh hóa lỏng & Tuần hoàn',
        equipment: 'Tháp ngưng tụ & Bơm tuần hoàn',
        conditions: 'Làm lạnh xuống -33 °C ở áp suất cao',
        equation: 'NH3(g) → NH3(l)  |  N2, H2 dư → quay lại tháp tổng hợp',
        detail: 'NH3 có nhiệt độ sôi cao hơn nhiều so với N2, H2 nên hóa lỏng trước và được tách ra; N2, H2 dư quay lại chu trình đạt hiệu suất tổng > 95%.',
        isRecycleSource: true,
        recycleLabel: 'Tuần hoàn N2, H2 dư',
      },
    ],
  },
  {
    id: 'contact-h2so4',
    name: 'Phương pháp Tiếp xúc (Sản xuất Sulfuric Acid)',
    shortName: 'Tiếp xúc (H2SO4)',
    productFormula: 'H2SO4',
    grade: 11,
    sector: 'Hóa chất cơ bản hàng đầu',
    rawMaterials: ['Lưu huỳnh (S) hoặc quặng Pyrite sắt (FeS2)', 'Không khí khô (O2)', 'H2SO4 đặc 98% & nước'],
    finalProducts: ['Oleum (H2SO4·nSO3)', 'Sulfuric acid đặc 98%'],
    overallEquation: 'S / FeS2 → SO2 → SO3 → H2SO4·nSO3 → H2SO4',
    overview:
      'Gồm 3 công đoạn chính: sản xuất SO2, oxi hóa xúc tác SO2 thành SO3 (giai đoạn quyết định hiệu suất), và hấp thụ SO3 bằng H2SO4 đặc tạo oleum trước khi pha loãng.',
    recycleNote: 'Khí SO2 chưa oxi hóa hết qua tháp hấp thụ trung gian được đưa trở lại tầng xúc tác V2O5 (tiếp xúc kép) giúp hiệu suất đạt > 99,5%.',
    envAndEfficiency:
      'Không dùng trực tiếp H2O để hấp thụ SO3 vì phản ứng tỏa nhiệt rất mạnh tạo sương mù acid H2SO4 khó ngưng tụ; dùng H2SO4 98% tạo oleum an toàn hơn.',
    steps: [
      {
        id: 'ct-1',
        title: '1. Đốt cháy S hoặc quặng FeS2',
        equipment: 'Lò đốt lưu huỳnh / Lò tầng sôi',
        conditions: 'Nhiệt độ 800 – 900 °C, cấp dư không khí khô',
        equation: 'S(s) + O2(g) → SO2(g)   |   4FeS2 + 11O2 → 2Fe2O3 + 8SO2',
        detail: 'Thu hỗn hợp khí chứa SO2 và O2, sau đó lọc bụi tĩnh điện và sấy khô kỹ để bảo vệ xúc tác V2O5.',
      },
      {
        id: 'ct-2',
        title: '2. Oxi hóa SO2 thành SO3',
        equipment: 'Tháp tiếp xúc nhiều tầng xúc tác',
        conditions: '450 – 500 °C · 1 – 2 bar · Xúc tác V2O5',
        equation: '2SO2(g) + O2(g) ⇌ 2SO3(g)   (ΔrH°298 = -197,8 kJ)',
        detail: 'Phản ứng thuận nghịch tỏa nhiệt mạnh. Tận dụng nhiệt tỏa ra để đun nóng khí đầu vào và chạy tuabin phát điện.',
      },
      {
        id: 'ct-3',
        title: '3. Hấp thụ SO3 tạo Oleum',
        equipment: 'Tháp hấp thụ ngược dòng',
        conditions: 'Dung dịch H2SO4 đặc 98%',
        equation: 'H2SO4 + nSO3 → H2SO4·nSO3 (Oleum)',
        detail: 'Khí SO3 đi từ dưới lên gặp dòng H2SO4 98% phun từ trên xuống, hấp thụ triệt để mà không sinh sương mù acid.',
        isRecycleSource: true,
        recycleLabel: 'SO2 dư quay lại tầng xúc tác',
      },
      {
        id: 'ct-4',
        title: '4. Pha loãng Oleum thành H2SO4',
        equipment: 'Bồn pha loãng có hệ thống giải nhiệt',
        conditions: 'Kiểm soát lượng H2O theo nồng độ thương phẩm',
        equation: 'H2SO4·nSO3 + nH2O → (n + 1)H2SO4',
        detail: 'Pha loãng oleum bằng lượng nước tính toán chính xác để thu dung dịch H2SO4 thương phẩm nồng độ 98% hoặc theo yêu cầu.',
      },
    ],
  },
  {
    id: 'ostwald-hno3',
    name: 'Quy trình Ostwald (Sản xuất Nitric Acid)',
    shortName: 'Ostwald (HNO3)',
    productFormula: 'HNO3',
    grade: 11,
    sector: 'Sản xuất phân đạm & thuốc nổ công nghiệp',
    rawMaterials: ['Ammonia (NH3)', 'Không khí giàu O2', 'Nước (H2O)'],
    finalProducts: ['Dung dịch HNO3 60–68%', 'Phân bón NH4NO3, Ca(NO3)2'],
    overallEquation: 'NH3 → NO → NO2 → HNO3',
    overview:
      'Oxi hóa có xúc tác NH3 bằng O2 không khí qua 3 giai đoạn nối tiếp để thu dung dịch nitric acid nồng độ cao.',
    recycleNote: 'Khí NO sinh ra ở giai đoạn hấp thụ được dẫn quay lại buồng oxi hóa với O2 để tạo lại NO2.',
    envAndEfficiency:
      'Xúc tác lưới hợp kim Pt–Rh ở 800–850 °C giúp oxi hóa chọn lọc NH3 thành NO (hạn chế phản ứng phụ tạo N2).',
    steps: [
      {
        id: 'os-1',
        title: '1. Oxi hóa NH3 thành NO',
        equipment: 'Tháp đốt xúc tác lưới Pt – Rh',
        conditions: '800 – 850 °C · Xúc tác Pt – Rh · Thời gian tiếp xúc ~0,001 s',
        equation: '4NH3(g) + 5O2(g) → 4NO(g) + 6H2O(g)',
        detail: 'Khí NH3 trộn không khí đi nhanh qua lưới xúc tác Pt–Rh nóng đỏ tạo khí NO không màu và tỏa nhiều nhiệt.',
      },
      {
        id: 'os-2',
        title: '2. Làm nguội & Oxi hóa NO thành NO2',
        equipment: 'Tháp làm nguội & Buồng oxi hóa',
        conditions: 'Làm nguội xuống < 50 °C, cấp thêm không khí',
        equation: '2NO(g) + O2(g) → 2NO2(g) (khí nâu đỏ)',
        detail: 'Phản ứng xảy ra tự phát ở nhiệt độ thường, chuyển toàn bộ khí NO thành NO2 màu nâu đỏ.',
      },
      {
        id: 'os-3',
        title: '3. Hấp thụ NO2 trong nước có O2',
        equipment: 'Tháp hấp thụ nhiều đĩa',
        conditions: 'Phun nước ngược dòng + sục không khí',
        equation: '4NO2 + O2 + 2H2O → 4HNO3',
        detail: 'Khí NO phụ sinh ra trong phản ứng 3NO2 + H2O → 2HNO3 + NO được oxi hóa ngay lập tức quay lại thành NO2.',
        isRecycleSource: true,
        recycleLabel: 'Tuần hoàn khí NO quay lại oxi hóa',
      },
      {
        id: 'os-4',
        title: '4. Cô đặc & Thu hồi khí thải NOx',
        equipment: 'Tháp chưng cất & Bộ xử lí xúc tác SCR',
        conditions: 'Thu HNO3 60–68%; khử khí thải NOx còn dư',
        equation: '4NO + 4NH3 + O2 → 4N2 + 6H2O (xử lí khí thải)',
        detail: 'Đảm bảo khí thải nhà máy đạt chuẩn môi trường, ngăn ngừa phát thải khí gây mưa acid.',
      },
    ],
  },
  {
    id: 'solvay-soda',
    name: 'Quy trình Solvay (Sản xuất Soda Na2CO3)',
    shortName: 'Solvay (Na2CO3)',
    productFormula: 'Na2CO3',
    grade: 12,
    sector: 'Công nghiệp thủy tinh, giấy & chất tẩy rửa',
    rawMaterials: ['Muối ăn (NaCl bão hòa)', 'Đá vôi (CaCO3)', 'Ammonia (NH3 tuần hoàn)'],
    finalProducts: ['Soda (Na2CO3)', 'Baking soda (NaHCO3)', 'Sản phẩm phụ CaCl2'],
    overallEquation: '2NaCl + CaCO3 → Na2CO3 + CaCl2 (tổng thể)',
    overview:
      'Một trong những chu trình kinh tế tuần hoàn mẫu mực nhất của hóa học công nghiệp: gần như toàn bộ NH3 và một nửa CO2 đều được thu hồi tái sử dụng khép kín.',
    recycleNote: 'NH3 thu hồi từ NH4Cl + Ca(OH)2 và CO2 sinh ra khi nung NaHCO3 đều được dẫn quay lại tháp carbonat hóa.',
    envAndEfficiency:
      'Nguyên liệu cực rẻ (muối ăn + đá vôi), chi phí năng lượng thấp; chỉ thải ra dung dịch CaCl2 ít độc hại.',
    steps: [
      {
        id: 'sv-1',
        title: '1. Nung đá vôi & Bão hòa NH3 vào nước muối',
        equipment: 'Lò nung vôi & Tháp hấp thụ NH3',
        conditions: 'Nung CaCO3 ở 950–1000 °C; hòa tan NH3 vào NaCl bão hòa',
        equation: 'CaCO3 → CaO + CO2↑   |   CaO + H2O → Ca(OH)2',
        detail: 'Thu khí CO2 cho bước carbonat hóa và sữa vôi Ca(OH)2 để tái sinh NH3 ở cuối chu trình.',
      },
      {
        id: 'sv-2',
        title: '2. Carbonat hóa kết tủa NaHCO3',
        equipment: 'Tháp Solvay (Tháp carbonat hóa)',
        conditions: 'Sục CO2 từ dưới lên ở 25–30 °C',
        equation: 'NaCl + NH3 + CO2 + H2O ⇌ NaHCO3↓ + NH4Cl',
        detail: 'Do NaHCO3 ít tan trong dung dịch nước muối lạnh có NH4Cl nên kết tinh tách ra dưới dạng tinh thể trắng.',
      },
      {
        id: 'sv-3',
        title: '3. Lọc & Nhiệt phân NaHCO3 thành Soda',
        equipment: 'Máy lọc chân không & Lò quay nhiệt phân',
        conditions: 'Nhiệt độ 200 – 250 °C',
        equation: '2NaHCO3 → Na2CO3 + CO2↑ + H2O',
        detail: 'Thu được soda Na2CO3 thương phẩm khan; khí CO2 tinh khiết thoát ra được nén quay lại tháp Solvay.',
        isRecycleSource: true,
        recycleLabel: 'Thu hồi CO2 quay lại tháp Solvay',
      },
      {
        id: 'sv-4',
        title: '4. Tái sinh khí NH3 tuần hoàn',
        equipment: 'Tháp chưng thu hồi Ammonia',
        conditions: 'Đun nóng dịch lọc NH4Cl với sữa vôi Ca(OH)2',
        equation: '2NH4Cl + Ca(OH)2 → 2NH3↑ + CaCl2 + 2H2O',
        detail: 'Gần như toàn bộ NH3 ban đầu được giải phóng quay lại bước 1; sản phẩm phụ duy nhất là CaCl2.',
        isRecycleSource: true,
        recycleLabel: 'Tuần hoàn NH3 quay lại bước 1',
      },
    ],
  },
  {
    id: 'hall-heroult',
    name: 'Quy trình Hall – Héroult (Sản xuất Nhôm Al)',
    shortName: 'Hall – Héroult (Al)',
    productFormula: 'Al',
    grade: 12,
    sector: 'Luyện kim màu & Hàng không',
    rawMaterials: ['Quặng Bauxite (Al2O3·2H2O)', 'Criolit (Na3AlF6)', 'Điện cực than chì (C)'],
    finalProducts: ['Nhôm kim loại nguyên chất (Al lỏng)', 'Khí CO2, CO tại cực dương'],
    overallEquation: '2Al2O3(l) → 4Al(l) + 3O2(g)   (điện phân nóng chảy)',
    overview:
      'Tinh chế quặng bauxite bằng quy trình Bayer thành Al2O3 sạch, hòa tan trong criolit nóng chảy hạ nhiệt độ xuống ~950 °C rồi điện phân thu nhôm lỏng ở đáy bể.',
    recycleNote: 'Dung dịch NaOH sau quy trình Bayer và chất điện li criolit nóng chảy được giữ tuần hoàn liên tục trong bể.',
    envAndEfficiency:
      'Criolit (Na3AlF6) có 3 vai trò sống còn: hạ nhiệt độ nóng chảy từ 2050 °C xuống ~950 °C, tăng độ dẫn điện, và tạo lớp nổi bảo vệ nhôm lỏng khỏi oxi không khí.',
    steps: [
      {
        id: 'hh-1',
        title: '1. Tinh chế quặng Bauxite (Quy trình Bayer)',
        equipment: 'Nồi hấp NaOH & Lò nung Al(OH)3',
        conditions: 'Hòa tan bằng NaOH đặc nóng, lọc bỏ bùn đỏ Fe2O3, kết tủa & nung',
        equation: 'Al2O3 + 2NaOH + 3H2O → 2Na[Al(OH)4] → Al(OH)3 → Al2O3',
        detail: 'Loại tạp chất Fe2O3, SiO2 để thu alumina (Al2O3) tinh khiết dạng bột trắng.',
      },
      {
        id: 'hh-2',
        title: '2. Hòa tan Al2O3 trong Criolit nóng chảy',
        equipment: 'Bể điện phân lót gạch chịu lửa & than chì',
        conditions: 'Nhiệt độ ~950 °C · Hỗn hợp Al2O3 + Na3AlF6',
        equation: 'Al2O3(nóng chảy) → 2Al^3+ + 3O^2-',
        detail: 'Tiết kiệm rất lớn điện năng so với nấu chảy trực tiếp Al2O3 ở 2050 °C.',
      },
      {
        id: 'hh-3',
        title: '3. Khử ion Al^3+ tại Cathode (đáy bể)',
        equipment: 'Cực âm (Cathode) bằng khối carbon đáy bể',
        conditions: 'Dòng điện một chiều cường độ rất lớn (~100.000 – 300.000 A)',
        equation: 'Cathode (-): Al^3+ + 3e → Al(lỏng)',
        detail: 'Nhôm lỏng nặng hơn hỗn hợp criolit nên chìm xuống đáy bể và được hút định kì ra ngoài đúc thỏi.',
      },
      {
        id: 'hh-4',
        title: '4. Oxi hóa O^2- tại Anode & Bù cực dương',
        equipment: 'Các khối cực dương (Anode) than chì',
        conditions: 'O2 sinh ra đốt cháy dần cực dương carbon ở 950 °C',
        equation: 'Anode (+): 2O^2- → O2 + 4e   |   C + O2 → CO2↑',
        detail: 'Các khối anode carbon bị ăn mòn liên tục nên phải thay thế định kì; khí thải CO2, HF được thu gom xử lí.',
      },
    ],
  },
  {
    id: 'blast-furnace',
    name: 'Luyện Gang trong Lò cao (Phương pháp Nhiệt luyện)',
    shortName: 'Lò cao luyện Gang (Fe)',
    productFormula: 'Fe (Gang)',
    grade: 12,
    sector: 'Luyện kim đen & Xây dựng',
    rawMaterials: ['Quặng sắt Hematite (Fe2O3) / Magnetite (Fe3O4)', 'Than cốc (C)', 'Đá vôi (CaCO3)', 'Không khí nóng giàu O2'],
    finalProducts: ['Gang lỏng (Fe chứa 2–5% C)', 'Xỉ lò cao (CaSiO3 làm xi măng)'],
    overallEquation: 'Fe2O3 + 3CO → 2Fe + 3CO2   (nhiệt độ cao)',
    overview:
      'Quá trình khử liên tục oxide sắt bằng khí CO đi ngược chiều từ dưới lên trong lò cao, kết hợp đá vôi để tách tạp chất SiO2 thành xỉ nổi trên gang lỏng.',
    recycleNote: 'Khí lò cao (còn chứa CO, H2) thoát ra ở đỉnh lò được lọc bụi và đốt nóng để gia nhiệt cho không khí thổi vào lò.',
    envAndEfficiency:
      'Gang lỏng sau đó được chuyển sang lò thổi oxygen (lò BOF) để oxi hóa bớt C, Si, Mn, P, S tạo thành thép có độ bền cơ học cao.',
    steps: [
      {
        id: 'bf-1',
        title: '1. Tạo chất khử CO ở phần bụng lò',
        equipment: 'Cửa thổi gió nóng (800–1200 °C)',
        conditions: 'Nhiệt độ vùng đốt ~1800 – 2000 °C',
        equation: 'C + O2 → CO2   |   CO2 + C → 2CO',
        detail: 'Than cốc cháy tỏa nhiệt cực lớn cung cấp năng lượng cho toàn bộ lò và sinh ra khí CO làm chất khử chính.',
      },
      {
        id: 'bf-2',
        title: '2. Khử từng nấc oxide sắt ở thân lò',
        equipment: 'Thân lò cao (400 – 900 °C)',
        conditions: 'Khí CO đi ngược chiều qua lớp quặng sắt',
        equation: '3Fe2O3 → 2Fe3O4 → 6FeO → 6Fe (với CO)',
        detail: 'Oxide sắt bị khử dần từ Fe2O3 → Fe3O4 → FeO → Fe xốp khi đi từ trên xuống vùng nóng hơn.',
      },
      {
        id: 'bf-3',
        title: '3. Tạo xỉ tách tạp chất SiO2',
        equipment: 'Vùng nóng chảy (1000 – 1300 °C)',
        conditions: 'Đá vôi CaCO3 phân hủy tạo CaO kết hợp SiO2',
        equation: 'CaCO3 → CaO + CO2   |   CaO + SiO2 → CaSiO3 (xỉ lỏng)',
        detail: 'Xỉ lỏng CaSiO3 nhẹ hơn gang lỏng nên nổi lên trên, ngăn gang lỏng bị oxi hóa trở lại bởi gió nóng.',
      },
      {
        id: 'bf-4',
        title: '4. Tháo gang lỏng & Luyện thép',
        equipment: 'Nồi lò cao & Lò thổi O2 luyện thép',
        conditions: 'Nhiệt độ gang lỏng ~1500 °C; thổi O2 giảm hàm lượng C < 2%',
        equation: 'Gang (2–5% C) + O2 → Thép (< 2% C) + CO2 / xỉ',
        detail: 'Gang lỏng và xỉ được tháo qua hai cửa riêng; khí lò cao được tận dụng đốt nóng gió đầu vào.',
        isRecycleSource: true,
        recycleLabel: 'Tận dụng khí đỉnh lò gia nhiệt gió nóng',
      },
    ],
  },
  {
    id: 'chlor-alkali',
    name: 'Công nghiệp Xút – Chlorine (Điện phân dung dịch NaCl)',
    shortName: 'Xút – Chlorine (NaOH, Cl2)',
    productFormula: 'NaOH + Cl2 + H2',
    grade: 12,
    sector: 'Hóa chất cơ bản, nhựa PVC & giấy',
    rawMaterials: ['Dung dịch NaCl bão hòa tinh chế', 'Nước tinh khiết', 'Điện năng một chiều'],
    finalProducts: ['Dung dịch NaOH tinh khiết', 'Khí Cl2', 'Khí H2'],
    overallEquation: '2NaCl(aq) + 2H2O(l) → 2NaOH(aq) + H2(g) + Cl2(g)   (có màng ngăn)',
    overview:
      'Điện phân dung dịch muối ăn bão hòa sử dụng màng trao đổi ion hiện đại (chỉ cho Na+ đi qua) nhằm ngăn Cl2 phản ứng với NaOH tạo nước Javel.',
    recycleNote: 'Dung dịch NaCl loãng sau buồng anode được bổ sung thêm muối ăn và tuần hoàn quay lại buồng điện phân.',
    envAndEfficiency:
      'Nếu không có màng ngăn, Cl2 sẽ tác dụng ngay với NaOH tạo dung dịch nước Javel (NaCl + NaClO + H2O) dùng để tẩy trắng và sát khuẩn.',
    steps: [
      {
        id: 'ca-1',
        title: '1. Tinh chế nước muối bão hòa',
        equipment: 'Bể kết tủa & Cột trao đổi ion',
        conditions: 'Loại hoàn toàn ion Ca^2+, Mg^2+, SO4^2-',
        equation: 'Ca^2+ + CO3^2- → CaCO3↓   |   Mg^2+ + 2OH- → Mg(OH)2↓',
        detail: 'Nước muối siêu sạch giúp bảo vệ màng trao đổi ion không bị tắc nghẽn kết tủa hydroxide.',
      },
      {
        id: 'ca-2',
        title: '2. Oxi hóa ion Cl- tại buồng Anode (+)',
        equipment: 'Điện cực Titanium phủ RuO2',
        conditions: 'pH acid nhẹ, nhiệt độ ~85 °C',
        equation: 'Anode (+): 2Cl- → Cl2↑ + 2e',
        detail: 'Thu khí chlorine tinh khiết, sấy khô bằng H2SO4 đặc để hóa lỏng hoặc sản xuất HCl, PVC.',
        isRecycleSource: true,
        recycleLabel: 'NaCl loãng bổ sung muối quay lại bể',
      },
      {
        id: 'ca-3',
        title: '3. Di chuyển ion Na+ qua màng trao đổi ion',
        equipment: 'Màng polymer perfluorosulfonate',
        conditions: 'Chỉ cho phép cation Na+ đi từ anode sang cathode',
        equation: 'Na+(anode) ──màng chọn lọc──▶ Na+(cathode)',
        detail: 'Ngăn hoàn toàn ion OH- khuếch tán ngược sang anode và ngăn Cl2 hòa tan phản ứng với NaOH.',
      },
      {
        id: 'ca-4',
        title: '4. Khử nước tạo H2 và NaOH tại Cathode (-)',
        equipment: 'Điện cực Niken (Ni) & Hệ cô đặc xút',
        conditions: 'Thu NaOH 32% rồi cô đặc lên 50% hoặc xút vảy',
        equation: 'Cathode (-): 2H2O + 2e → H2↑ + 2OH-',
        detail: 'Ion Na+ kết hợp OH- tạo dung dịch NaOH sạch không lẫn NaCl; khí H2 sạch được thu làm nhiên liệu hoặc tổng hợp HCl.',
      },
    ],
  },
  {
    id: 'petroleum-refining',
    name: 'Chế biến Dầu mỏ (Chưng cất phân đoạn & Cracking)',
    shortName: 'Lọc hóa dầu (Xăng – LPG)',
    productFormula: 'CnH2n+2 / Arene',
    grade: 11,
    sector: 'Năng lượng & Hóa dầu',
    rawMaterials: ['Dầu thô (hỗn hợp phức tạp hydrocarbon)'],
    finalProducts: ['Khí đốt LPG (C1–C4)', 'Xăng (C5–C11)', 'Dầu hỏa/Diesel', 'Nhựa đường & nguyên liệu nhựa'],
    overallEquation: 'Alkane mạch dài ──Cracking──▶ Alkane ngắn hơn + Alkene',
    overview:
      'Tách dầu thô thành các phân đoạn dựa vào sự khác nhau về nhiệt độ sôi trong tháp chưng cất phân đoạn, sau đó áp dụng cracking và reforming để tăng sản lượng và chỉ số octane của xăng.',
    envAndEfficiency:
      'Reforming xúc tác biến alkane mạch thẳng thành alkane phân nhánh và arene (chỉ số octane cao, xăng RON 95/98 cháy êm không kích nổ động cơ).',
    steps: [
      {
        id: 'pr-1',
        title: '1. Khử muối, tách nước & Đun nóng dầu thô',
        equipment: 'Thiết bị khử muối tĩnh điện & Lò gia nhiệt',
        conditions: 'Đun nóng dầu thô lên 350 – 380 °C hóa hơi phần lớn',
        equation: 'Dầu thô (lỏng) ──370 °C──▶ Hỗn hợp hơi + cặn mazut',
        detail: 'Loại muối vô cơ và nước để tránh ăn mòn tháp chưng cất bằng thép.',
      },
      {
        id: 'pr-2',
        title: '2. Chưng cất phân đoạn ở áp suất thường',
        equipment: 'Tháp chưng cất nhiều đĩa (cao 40–60 m)',
        conditions: 'Nhiệt độ giảm dần từ đáy (350 °C) lên đỉnh (40 °C)',
        equation: 'Đỉnh: Khí đốt → Xăng → Dầu hỏa → Diesel → Đáy: Cặn Mazut',
        detail: 'Các phân đoạn nhẹ (nhiệt độ sôi thấp) bay lên đỉnh tháp; phân đoạn nặng ngưng tụ ở các tầng thấp hơn.',
      },
      {
        id: 'pr-3',
        title: '3. Cracking xúc tác phân đoạn nặng',
        equipment: 'Tháp Cracking tầng sôi (FCC)',
        conditions: '450 – 520 °C · Xúc tác Zeolite (Aluminosilicate)',
        equation: 'C16H34 → C8H18 (xăng) + C8H16 (alkene)',
        detail: 'Bẻ gãy mạch hydrocarbon dài thành xăng và các alkene nhẹ (C2H4, C3H6) làm nguyên liệu sản xuất nhựa PE, PP.',
      },
      {
        id: 'pr-4',
        title: '4. Reforming nâng cao chỉ số Octane',
        equipment: 'Tháp Reforming xúc tác Pt/Al2O3',
        conditions: '480 – 520 °C · Xúc tác Pt',
        equation: 'Hexane mạch thẳng → Isohexane / Benzene + H2',
        detail: 'Tăng tỉ lệ hydrocarbon phân nhánh và vòng thơm giúp xăng có chỉ số octane cao (RON 95), đốt cháy sạch hơn.',
      },
    ],
  },
  {
    id: 'bio-ethanol',
    name: 'Sản xuất Ethanol sinh học (Xăng E5) từ Tinh bột',
    shortName: 'Ethanol sinh học (C2H5OH)',
    productFormula: 'C2H5OH',
    grade: 12,
    sector: 'Nhiên liệu sinh học & Công nghệ thực phẩm',
    rawMaterials: ['Tinh bột (sắn, ngô, gạo) hoặc rỉ đường mía', 'Enzyme amylase & Nấm men'],
    finalProducts: ['Ethanol khan 99,5% (pha xăng E5)', 'Khí CO2 thực phẩm'],
    overallEquation: '(C6H10O5)n → nC6H12O6 → 2nC2H5OH + 2nCO2↑',
    overview:
      'Chuyển hóa nguồn sinh khối tái tạo (tinh bột) qua giai đoạn thủy phân bằng enzyme và lên men yếm khí tạo ethanol sinh học thân thiện môi trường.',
    envAndEfficiency:
      'Sử dụng xăng sinh học E5 (5% ethanol + 95% xăng khoáng) giúp giảm phát thải khí CO, HC chưa cháy hết và tận dụng nông sản trong nước.',
    steps: [
      {
        id: 'et-1',
        title: '1. Nghiền nguyên liệu & Hồ hóa tinh bột',
        equipment: 'Nồi nấu hồ hóa',
        conditions: 'Trộn bột sắn/ngô với nước, đun 90 – 100 °C',
        equation: 'Tinh bột rắn + H2O → Dịch hồ tinh bột',
        detail: 'Phá vỡ cấu trúc hạt tinh bột để enzyme dễ dàng cắt đứt các liên kết glycoside.',
      },
      {
        id: 'et-2',
        title: '2. Thủy phân tinh bột thành Glucose',
        equipment: 'Bồn đường hóa có cánh khuấy',
        conditions: '55 – 65 °C · Enzyme α-amylase & glucoamylase',
        equation: '(C6H10O5)n + nH2O ──enzyme──▶ nC6H12O6 (Glucose)',
        detail: 'Cắt mạch polymer tinh bột thành đường đơn glucose hòa tan trong nước.',
      },
      {
        id: 'et-3',
        title: '3. Lên men rượu yếm khí',
        equipment: 'Tháp lên men có áo giải nhiệt',
        conditions: '30 – 35 °C · Nấm men Saccharomyces cerevisiae · 48–72 giờ',
        equation: 'C6H12O6 ──enzyme nấm men──▶ 2C2H5OH + 2CO2↑',
        detail: 'Thu dung dịch giấm chín chứa 8–12% ethanol; khí CO2 tinh khiết được thu hồi làm nước giải khát hoặc đá khô.',
      },
      {
        id: 'et-4',
        title: '4. Chưng cất phân đoạn & Tách nước',
        equipment: 'Tháp chưng cất & Cột rây phân tử Zeolite',
        conditions: 'Chưng cất ở 78,3 °C thu cồn 96%; tách nước đạt 99,5%',
        equation: 'C2H5OH (10%) → C2H5OH (96%) → C2H5OH khan (99,5%)',
        detail: 'Ethanol khan được phối trộn trực tiếp với xăng RON 92 tạo nhiên liệu sinh học E5.',
      },
    ],
  },
  {
    id: 'saponification-industrial',
    name: 'Sản xuất Xà phòng công nghiệp (Xà phòng hóa Chất béo)',
    shortName: 'Sản xuất Xà phòng',
    productFormula: 'RCOONa',
    grade: 12,
    sector: 'Hóa mỹ phẩm & Chất giặt rửa',
    rawMaterials: ['Dầu thực vật (dầu dừa, dầu cọ) hoặc mỡ động vật', 'Dung dịch NaOH / KOH', 'Muối ăn NaCl bão hòa'],
    finalProducts: ['Xà phòng bánh (RCOONa)', 'Glycerol tinh khiết C3H5(OH)3'],
    overallEquation: '(RCOO)3C3H5 + 3NaOH ──t°──▶ 3RCOONa + C3H5(OH)3',
    overview:
      'Phản ứng thủy phân triester của glycerol trong môi trường kiềm đặc nóng, sau đó kết tinh tách muối sodium của acid béo bằng dung dịch muối ăn bão hòa.',
    envAndEfficiency:
      'Xà phòng dễ phân hủy sinh học trong môi trường nước, nhưng giảm tác dụng giặt rửa trong nước cứng do tạo kết tủa (RCOO)2Ca và (RCOO)2Mg.',
    steps: [
      {
        id: 'sp-1',
        title: '1. Chuẩn bị & Tinh chế chất béo',
        equipment: 'Bồn gia nhiệt chất béo',
        conditions: 'Lọc tạp chất, phối trộn tỉ lệ dầu cọ/dầu dừa để tạo độ cứng và tạo bọt tốt',
        equation: 'Chất béo = hỗn hợp (C17H35COO)3C3H5, (C15H31COO)3C3H5...',
        detail: 'Acid béo no (stearic, palmitic) tạo bánh xà phòng cứng, còn acid béo mạch ngắn (lauric) giúp tạo nhiều bọt.',
      },
      {
        id: 'sp-2',
        title: '2. Phản ứng xà phòng hóa trong nồi hơi',
        equipment: 'Nồi phản ứng có cánh khuấy & gia nhiệt hơi nước',
        conditions: '80 – 100 °C · Dung dịch NaOH đặc (dùng KOH nếu làm xà phòng lỏng)',
        equation: '(C17H35COO)3C3H5 + 3NaOH → 3C17H35COONa + C3H5(OH)3',
        detail: 'Phản ứng xảy ra một chiều cho hỗn hợp đặc sệt gồm muối sodium carboxylate và glycerol.',
      },
      {
        id: 'sp-3',
        title: '3. Tách lớp xà phòng bằng muối ăn (Salting-out)',
        equipment: 'Tháp lắng tách pha',
        conditions: 'Thêm dung dịch NaCl bão hòa, khuấy đều rồi để yên',
        equation: 'RCOONa (ít tan trong NaCl bão hòa) → nổi lên lớp trên',
        detail: 'Xà phòng nổi thành lớp rắn ở trên; dung dịch lớp dưới chứa glycerol và muối ăn được dẫn đi tinh chế thu glycerol.',
      },
      {
        id: 'sp-4',
        title: '4. Phối trộn hương liệu, ép khuôn & Thu hồi Glycerol',
        equipment: 'Máy cán ép khuôn & Tháp chưng cất chân không glycerol',
        conditions: 'Thêm tinh dầu, chất dưỡng ẩm; chưng cất thu glycerol cho mỹ phẩm',
        equation: 'Sản phẩm: Xà phòng bánh + Glycerol C3H5(OH)3 (dược/mỹ phẩm)',
        detail: 'Tận dụng trọn vẹn cả hai sản phẩm có giá trị kinh tế cao là xà phòng và glycerol.',
      },
    ],
  },
];
