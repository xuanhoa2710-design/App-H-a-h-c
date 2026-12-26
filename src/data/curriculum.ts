import type { CurriculumChapter, GradeLevel } from '../types';

export const CURRICULUM_CHAPTERS: CurriculumChapter[] = [
  // =========================================================================
  // HÓA HỌC LỚP 10 (7 CHƯƠNG CHUẨN GDPT 2018)
  // =========================================================================
  {
    id: 'g10-c1',
    grade: 10,
    order: 1,
    title: 'Chương 1: Cấu tạo nguyên tử',
    summary: 'Thành phần nguyên tử, nguyên tố hóa học, đồng vị, orbital nguyên tử (AO) và cấu hình electron theo lớp, phân lớp.',
    lessons: [
      {
        id: 'g10-c1-l1',
        grade: 10,
        chapterId: 'g10-c1',
        title: 'Bài 1: Thành phần của nguyên tử và nguyên tố hóa học',
        textbook: 'all',
        durationMinutes: 25,
        objectives: [
          'Trình bày được thành phần nguyên tử gồm hạt nhân (proton, neutron) và lớp vỏ (electron).',
          'So sánh được khối lượng và điện tích của các hạt cơ bản.',
          'Tính được số khối A, nguyên tử khối trung bình từ tỉ lệ phần trăm các đồng vị.',
        ],
        keyPoints: [
          'Nguyên tử trung hòa về điện nên số proton (Z) = số electron (E).',
          'Số khối A = Z + N; ký hiệu nguyên tử chuẩn là ^A_Z X.',
          'Đồng vị là các nguyên tử của cùng một nguyên tố hóa học có cùng số proton nhưng khác số neutron.',
        ],
        theory: [
          'Nguyên tử có kích thước vô cùng nhỏ (đường kính khoảng 10^-10 m), gồm hai phần: hạt nhân nằm ở tâm mang điện tích dương và lớp vỏ mang điện tích âm chuyển động xung quanh.',
          'Hạt nhân cấu tạo từ proton (p, điện tích +1, khối lượng ≈ 1 amu) và neutron (n, không mang điện, khối lượng ≈ 1 amu). Vỏ nguyên tử gồm các electron (e, điện tích -1, khối lượng ≈ 0,00055 amu, rất nhỏ so với hạt nhân).',
          'Nguyên tố hóa học là tập hợp các nguyên tử có cùng điện tích hạt nhân (cùng số proton Z). Khối lượng nguyên tử tập trung hầu hết ở hạt nhân.',
          'Công thức tính nguyên tử khối trung bình của nguyên tố có các đồng vị A1, A2... chiếm x1%, x2% số nguyên tử: Ā = (A1·x1 + A2·x2 + ...) / 100.',
        ],
        keyEquations: [
          'Z = P = E  |  A = Z + N',
          'Tổng số hạt cơ bản: S = 2Z + N',
          'Ā = (A1·x1 + A2·x2) / 100',
        ],
        mindmap: [
          { branch: 'Hạt nhân (+)', items: ['Proton (p): q = +1, m ≈ 1 amu', 'Neutron (n): q = 0, m ≈ 1 amu', 'Số khối A = Z + N'] },
          { branch: 'Vỏ nguyên tử (-)', items: ['Electron (e): q = -1, m ≈ 0,00055 amu', 'Trung hòa điện: Z = P = E'] },
          { branch: 'Đồng vị & NTK TB', items: ['Cùng Z, khác N và A', 'Cl có ^35Cl (75,77%) và ^37Cl (24,23%)', 'Ā(Cl) ≈ 35,48'] },
        ],
        videoSummary: 'Bài giảng trực quan mô phỏng thí nghiệm tán xạ hạt alpha của Rutherford và cách tính nguyên tử khối trung bình của Chlorine trong tự nhiên.',
        examples: [
          {
            title: 'Ví dụ 1: Tính nguyên tử khối trung bình của Chlorine',
            problem: 'Trong tự nhiên, chlorine có 2 đồng vị bền là ^35Cl chiếm 75,77% và ^37Cl chiếm 24,23% số nguyên tử. Tính nguyên tử khối trung bình của chlorine.',
            solution: 'Áp dụng công thức:\nĀ(Cl) = (35 × 75,77 + 37 × 24,23) / 100 = (2651,95 + 896,51) / 100 = 35,4846 ≈ 35,48.',
          },
        ],
        practiceExercises: [
          'Một nguyên tử X có tổng số hạt cơ bản là 34, trong đó số hạt mang điện nhiều hơn số hạt không mang điện là 10. Xác định Z, N, A và tên nguyên tố X.',
          'Trong tự nhiên, copper (Cu) có 2 đồng vị ^63Cu và ^65Cu với nguyên tử khối trung bình là 63,54. Tính phần trăm số nguyên tử mỗi đồng vị.',
        ],
        quiz: [
          {
            id: 'q10-1-1',
            question: 'Hạt nhân của hầu hết các nguyên tử được cấu tạo từ những loại hạt nào?',
            options: ['Proton và electron', 'Neutron và electron', 'Proton và neutron', 'Proton, neutron và electron'],
            correctIndex: 2,
            explanation: 'Hạt nhân gồm proton (+) và neutron (không mang điện); electron nằm ở lớp vỏ.',
          },
          {
            id: 'q10-1-2',
            question: 'Nguyên tử ^27_13 Al có số hạt proton, neutron và electron lần lượt là:',
            options: ['13, 14, 13', '13, 27, 13', '14, 13, 14', '13, 14, 14'],
            correctIndex: 0,
            explanation: 'Z = P = E = 13; N = A - Z = 27 - 13 = 14.',
          },
        ],
      },
      {
        id: 'g10-c1-l2',
        grade: 10,
        chapterId: 'g10-c1',
        title: 'Bài 2: Cấu trúc lớp vỏ electron và cấu hình electron',
        textbook: 'all',
        durationMinutes: 30,
        objectives: [
          'Nêu được khái niệm orbital nguyên tử (AO), hình dạng AO s và AO p.',
          'Viết được cấu hình electron nguyên tử của 20 nguyên tố đầu tiên theo quy tắc Klechkowski, nguyên lí Pauli và quy tắc Hund.',
          'Dự đoán tính kim loại, phi kim hay khí hiếm dựa vào số electron lớp ngoài cùng.',
        ],
        keyPoints: [
          'AO là khu vực không gian xung quanh hạt nhân mà xác suất tìm thấy electron khoảng 90%.',
          'Mỗi AO chứa tối đa 2 electron có chiều tự quay ngược nhau (Pauli).',
          'Thứ tự mức năng lượng: 1s 2s 2p 3s 3p 4s 3d 4p...',
          'Lớp ngoài cùng có 1, 2, 3e thường là kim loại; 5, 6, 7e thường là phi kim; 8e (He có 2e) là khí hiếm.',
        ],
        theory: [
          'Theo mô hình hiện đại, electron chuyển động rất nhanh không theo quỹ đạo xác định mà tạo thành đám mây electron. Orbital s có dạng hình cầu, orbital p gồm 3 orbital px, py, pz có dạng hình số 8 nổi định hướng theo 3 trục tọa độ x, y, z.',
          'Các electron được sắp xếp vào lớp (K, L, M, N ứng với n = 1, 2, 3, 4) và phân lớp (s chứa tối đa 2e, p tối đa 6e, d tối đa 10e, f tối đa 14e). Số electron tối đa ở lớp n là 2n^2 (với n ≤ 4).',
          'Khi viết cấu hình electron: xác định Z -> phân bố theo thứ tự mức năng lượng tăng dần (1s -> 2s -> 2p -> 3s -> 3p -> 4s -> 3d...) -> sắp xếp lại theo thứ tự lớp (ví dụ Fe (Z=26): 1s^2 2s^2 2p^6 3s^2 3p^6 3d^6 4s^2).',
        ],
        keyEquations: [
          'Số e tối đa của lớp n: 2n^2 (n ≤ 4)',
          'Na (Z=11): 1s^2 2s^2 2p^6 3s^1 (1e lớp ngoài cùng -> kim loại)',
          'Cl (Z=17): 1s^2 2s^2 2p^6 3s^2 3p^5 (7e lớp ngoài cùng -> phi kim)',
        ],
        mindmap: [
          { branch: 'Orbital (AO)', items: ['AO s: hình cầu (1 AO, tối đa 2e)', 'AO p: hình số 8 nổi (3 AO, tối đa 6e)', 'AO d: 5 AO (tối đa 10e)'] },
          { branch: '3 Quy tắc phân bố', items: ['Nguyên lí vững bền (mức năng lượng tăng dần)', 'Nguyên lí Pauli (tối đa 2e/AO)', 'Quy tắc Hund (e độc thân tối đa)'] },
          { branch: 'Tính chất từ e ngoài cùng', items: ['1, 2, 3e: Kim loại (trừ H, He, B)', '5, 6, 7e: Phi kim', '8e (He 2e): Khí hiếm'] },
        ],
        videoSummary: 'Minh họa 3D các đám mây orbital 1s, 2s, 2px, 2py, 2pz và cách điền ô lượng tử theo quy tắc Hund.',
        examples: [
          {
            title: 'Ví dụ: Viết cấu hình electron của O (Z=8) và Fe (Z=26)',
            problem: 'Viết cấu hình electron, xác định số electron độc thân của Oxygen (Z=8) và Iron (Z=26).',
            solution: '- O (Z=8): 1s^2 2s^2 2p^4. Phân lớp 2p có 3 AO chứa 4e -> có 2 electron độc thân.\n- Fe (Z=26): Thứ tự năng lượng 1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^6 -> Cấu hình chuẩn: [Ar] 3d^6 4s^2. Phân lớp 3d có 5 AO chứa 6e -> có 4 electron độc thân.',
          },
        ],
        practiceExercises: [
          'Viết cấu hình electron của Mg (Z=12), S (Z=16), Ca (Z=20) và cho biết mỗi nguyên tố là kim loại hay phi kim.',
        ],
        quiz: [
          {
            id: 'q10-1-3',
            question: 'Cấu hình electron nguyên tử của nguyên tố Sulfur (Z = 16) là:',
            options: ['1s^2 2s^2 2p^6 3s^2 3p^4', '1s^2 2s^2 2p^6 3s^2 3p^6', '1s^2 2s^2 2p^6 3s^1 3p^5', '1s^2 2s^2 2p^6 3s^2 3p^3'],
            correctIndex: 0,
            explanation: 'Tổng số electron là 2 + 2 + 6 + 2 + 4 = 16, đúng cấu hình của Sulfur.',
          },
        ],
      },
    ],
  },
  {
    id: 'g10-c2',
    grade: 10,
    order: 2,
    title: 'Chương 2: Bảng tuần hoàn các nguyên tố hóa học',
    summary: 'Cấu tạo bảng tuần hoàn, quy luật biến đổi bán kính, độ âm điện, tính kim loại – phi kim và định luật tuần hoàn.',
    lessons: [
      {
        id: 'g10-c2-l1',
        grade: 10,
        chapterId: 'g10-c2',
        title: 'Bài 3: Cấu tạo bảng tuần hoàn và xu hướng biến đổi tính chất',
        textbook: 'all',
        durationMinutes: 30,
        objectives: [
          'Xác định được vị trí (ô, chu kì, nhóm) của nguyên tố từ cấu hình electron.',
          'Giải thích được xu hướng biến đổi bán kính nguyên tử, độ âm điện, tính kim loại – phi kim trong chu kì và nhóm A.',
        ],
        keyPoints: [
          'Số thứ tự ô = Z; Số thứ tự chu kì = số lớp electron; Số thứ tự nhóm A = số electron lớp ngoài cùng.',
          'Trong một chu kì (trái -> phải): bán kính giảm, độ âm điện tăng, tính kim loại giảm, tính phi kim tăng.',
          'Trong một nhóm A (trên -> dưới): bán kính tăng, độ âm điện giảm, tính kim loại tăng, tính phi kim giảm.',
        ],
        theory: [
          'Bảng tuần hoàn gồm 7 chu kì (3 chu kì nhỏ: 1, 2, 3 và 4 chu kì lớn: 4, 5, 6, 7) và 18 cột chia thành 8 nhóm A (nguyên tố s, p) và 8 nhóm B (nguyên tố d, f).',
          'Trong một chu kì, các nguyên tử có cùng số lớp electron nhưng điện tích hạt nhân Z tăng dần, lực hút giữa hạt nhân và electron lớp ngoài cùng tăng mạnh -> bán kính nguyên tử giảm, khả năng hút electron (độ âm điện) tăng.',
          'Công thức oxide cao nhất của nguyên tố nhóm nA là R2On (rút gọn nếu n chẵn); công thức hydroxide tương ứng biến đổi từ base mạnh -> lưỡng tính -> acid yếu -> acid mạnh theo chiều từ trái sang phải trong chu kì.',
        ],
        keyEquations: [
          'Chu kì 3: NaOH (base mạnh) -> Mg(OH)2 -> Al(OH)3 (lưỡng tính) -> H2SiO3 -> H3PO4 -> H2SO4 -> HClO4 (acid rất mạnh)',
        ],
        mindmap: [
          { branch: 'Xác định vị trí', items: ['Ô = Z', 'Chu kì = số lớp e', 'Nhóm A = số e lớp ngoài cùng'] },
          { branch: 'Trong Chu kì (→)', items: ['Bán kính R giảm', 'Độ âm điện χ tăng', 'Tính phi kim tăng, tính acid tăng'] },
          { branch: 'Trong Nhóm A (↓)', items: ['Bán kính R tăng', 'Độ âm điện χ giảm', 'Tính kim loại tăng, tính base tăng'] },
        ],
        videoSummary: 'Khám phá bản đồ nhiệt độ âm điện Pauling và quy luật biến đổi tính acid-base của oxide/hydroxide chu kì 3.',
        examples: [
          {
            title: 'Ví dụ: So sánh tính phi kim của N, O, F',
            problem: 'Sắp xếp các nguyên tố N (Z=7), O (Z=8), F (Z=9) theo chiều tăng dần độ âm điện và tính phi kim.',
            solution: 'Cả 3 nguyên tố đều thuộc chu kì 2. Khi đi từ trái sang phải (Z tăng từ 7 -> 8 -> 9), độ âm điện và tính phi kim tăng dần: N < O < F.',
          },
        ],
        practiceExercises: [
          'Nguyên tố R thuộc nhóm VIA. Hợp chất khí với hydrogen của R chứa 5,88% H về khối lượng. Tìm R và viết công thức oxide cao nhất.',
        ],
        quiz: [
          {
            id: 'q10-2-1',
            question: 'Trong chu kì 3, nguyên tố nào có tính phi kim mạnh nhất?',
            options: ['Silicon (Si)', 'Phosphorus (P)', 'Sulfur (S)', 'Chlorine (Cl)'],
            correctIndex: 3,
            explanation: 'Cuối chu kì 3 (trước khí hiếm Ar) là Chlorine (nhóm VIIA) có độ âm điện lớn nhất chu kì nên tính phi kim mạnh nhất.',
          },
        ],
      },
    ],
  },
  {
    id: 'g10-c3',
    grade: 10,
    order: 3,
    title: 'Chương 3: Liên kết hóa học',
    summary: 'Quy tắc octet, liên kết ion, liên kết cộng hóa trị, liên kết hydrogen và tương tác van der Waals.',
    lessons: [
      {
        id: 'g10-c3-l1',
        grade: 10,
        chapterId: 'g10-c3',
        title: 'Bài 4: Liên kết ion, liên kết cộng hóa trị và liên kết hydrogen',
        textbook: 'all',
        durationMinutes: 30,
        objectives: [
          'Trình bày được sự hình thành liên kết ion (nhường – nhận electron) và liên kết cộng hóa trị (dùng chung electron).',
          'Dự đoán loại liên kết dựa vào hiệu độ âm điện Δχ.',
          'Giải thích ảnh hưởng của liên kết hydrogen đến nhiệt độ sôi của H2O, NH3, HF.',
        ],
        keyPoints: [
          'Δχ < 0,4: Cộng hóa trị không cực; 0,4 ≤ Δχ < 1,7: Cộng hóa trị có cực; Δχ ≥ 1,7: Liên kết ion.',
          'Liên kết hydrogen (X-H...Y với X, Y là F, O, N) làm tăng mạnh nhiệt độ sôi và độ tan trong nước.',
        ],
        theory: [
          'Quy tắc octet: Khi tham gia liên kết hóa học, nguyên tử các nguyên tố nhóm A có xu hướng đạt cấu hình electron bền vững của khí hiếm gần nhất (8e lớp ngoài cùng, riêng H là 2e giống He).',
          'Liên kết ion được tạo thành bởi lực hút tĩnh điện giữa các ion mang điện tích trái dấu (thường giữa kim loại điển hình và phi kim điển hình, ví dụ NaCl: Na -> Na+ + 1e; Cl + 1e -> Cl-).',
          'Liên kết cộng hóa trị hình thành nhờ cặp electron dùng chung giữa các nguyên tử phi kim (liên kết đơn σ, liên kết đôi gồm 1σ + 1π, liên kết ba gồm 1σ + 2π).',
          'Liên kết hydrogen là lực hút tĩnh điện yếu giữa nguyên tử H (liên kết với F, O, N có độ âm điện lớn) với nguyên tử F, O, N còn cặp electron hóa trị riêng ở phân tử khác. Nhờ đó H2O lỏng ở điều kiện thường dù M = 18 nhỏ hơn H2S (M = 34, chất khí).',
        ],
        keyEquations: [
          '2Na + Cl2 -> 2NaCl (Liên kết ion, Δχ = 3,16 - 0,93 = 2,23)',
          'H-Cl (Cộng hóa trị có cực, Δχ = 0,96)',
          'O-H···O (Liên kết hydrogen giữa các phân tử H2O)',
        ],
        mindmap: [
          { branch: 'Liên kết Ion', items: ['Nhường – nhận electron', 'Δχ ≥ 1,7', 'Tinh thể ion, t° nóng chảy cao'] },
          { branch: 'Cộng hóa trị', items: ['Dùng chung cặp electron', 'Không cực (Δχ < 0,4) & Có cực', 'Liên kết σ bền hơn π'] },
          { branch: 'Tương tác yếu', items: ['Liên kết Hydrogen (F, O, N)', 'Tương tác van der Waals'] },
        ],
        videoSummary: 'Trực quan hóa sự xen phủ trục (liên kết sigma), xen phủ bên (liên kết pi) và mạng lưới liên kết hydrogen trong nước đá.',
        examples: [
          {
            title: 'Ví dụ: So sánh nhiệt độ sôi của H2O và H2S',
            problem: 'Giải thích vì sao H2O (M=18) có nhiệt độ sôi 100°C cao hơn rất nhiều so với H2S (M=34, t° sôi = -60°C)?',
            solution: 'Giữa các phân tử H2O tạo được liên kết hydrogen bền chặt (do O có độ âm điện lớn 3,44 và kích thước nhỏ), còn giữa các phân tử H2S không tạo được liên kết hydrogen mà chỉ có tương tác van der Waals yếu.',
          },
        ],
        practiceExercises: [
          'Viết công thức electron và công thức Lewis của CO2, NH3, H2O và N2.',
        ],
        quiz: [
          {
            id: 'q10-3-1',
            question: 'Phân tử nào sau đây có liên kết cộng hóa trị không phân cực?',
            options: ['HCl', 'H2O', 'N2', 'NaCl'],
            correctIndex: 2,
            explanation: 'N2 tạo bởi hai nguyên tử Nitrogen giống nhau nên Δχ = 0, cặp electron dùng chung không bị lệch.',
          },
        ],
      },
    ],
  },
  {
    id: 'g10-c4',
    grade: 10,
    order: 4,
    title: 'Chương 4: Phản ứng oxi hóa – khử',
    summary: 'Số oxi hóa, chất khử – chất oxi hóa và cân bằng phương trình hóa học theo phương pháp thăng bằng electron.',
    lessons: [
      {
        id: 'g10-c4-l1',
        grade: 10,
        chapterId: 'g10-c4',
        title: 'Bài 5: Số oxi hóa và cân bằng phản ứng oxi hóa – khử',
        textbook: 'all',
        durationMinutes: 30,
        objectives: [
          'Xác định đúng số oxi hóa của nguyên tử trong đơn chất, hợp chất và ion.',
          'Phân biệt chính xác chất khử, chất oxi hóa, quá trình oxi hóa và quá trình khử.',
          'Lập được phương trình hóa học của phản ứng oxi hóa – khử bằng phương pháp thăng bằng electron.',
        ],
        keyPoints: [
          'Mẹo ghi nhớ: "Khử cho – O nhận" (Chất khử nhường e, số oxi hóa tăng; Chất oxi hóa nhận e, số oxi hóa giảm).',
          'Tổng số electron chất khử nhường luôn bằng tổng số electron chất oxi hóa nhận.',
        ],
        theory: [
          'Quy tắc xác định số oxi hóa: Đơn chất bằng 0; Trong hầu hết hợp chất, H là +1 (trừ hydride kim loại như NaH là -1), O là -2 (trừ OF2 là +2, H2O2 là -1); Tổng số oxi hóa trong phân tử trung hòa bằng 0, trong ion bằng điện tích ion.',
          '4 bước cân bằng theo phương pháp thăng bằng electron: (1) Xác định số oxi hóa nguyên tố thay đổi; (2) Viết quá trình oxi hóa và quá trình khử; (3) Tìm hệ số sao cho Σe nhường = Σe nhận; (4) Đặt hệ số vào phương trình và kiểm tra cân bằng tất cả nguyên tố (ưu tiên kiểm tra O cuối cùng).',
        ],
        keyEquations: [
          '3Cu + 8HNO3(loãng) -> 3Cu(NO3)2 + 2NO↑ + 4H2O',
          '10FeSO4 + 2KMnO4 + 8H2SO4 -> 5Fe2(SO4)3 + K2SO4 + 2MnSO4 + 8H2O',
        ],
        mindmap: [
          { branch: 'Chất khử (bị oxi hóa)', items: ['Nhường electron', 'Số oxi hóa tăng sau phản ứng'] },
          { branch: 'Chất oxi hóa (bị khử)', items: ['Nhận electron', 'Số oxi hóa giảm sau phản ứng'] },
          { branch: 'Thăng bằng electron', items: ['Bước 1: Tìm số oxi hóa', 'Bước 2: Viết bán phản ứng', 'Bước 3: Nhân chéo hệ số', 'Bước 4: Cân bằng môi trường & H2O'] },
        ],
        videoSummary: 'Hướng dẫn từng bước cân bằng phản ứng kinh điển Cu + HNO3 và FeSO4 + KMnO4 trong môi trường acid.',
        examples: [
          {
            title: 'Ví dụ: Cân bằng phản ứng Cu + HNO3 đặc',
            problem: 'Cân bằng phương trình: Cu + HNO3(đặc) -> Cu(NO3)2 + NO2 + H2O.',
            solution: 'Cu^0 -> Cu^+2 + 2e (×1)\nN^+5 + 1e -> N^+4 (×2)\nĐặt hệ số: 1 Cu, 2 NO2 -> tổng N bên phải = 2 (trong Cu(NO3)2) + 2 (trong NO2) = 4 -> 4 HNO3 -> 2 H2O.\nPhương trình đúng: Cu + 4HNO3(đặc) -> Cu(NO3)2 + 2NO2↑ + 2H2O.',
          },
        ],
        practiceExercises: [
          'Cân bằng phương trình: Fe + H2SO4(đặc, nóng) -> Fe2(SO4)3 + SO2 + H2O.',
        ],
        quiz: [
          {
            id: 'q10-4-1',
            question: 'Số oxi hóa của Manganese (Mn) trong hợp chất KMnO4 là:',
            options: ['+4', '+6', '+7', '+2'],
            correctIndex: 2,
            explanation: 'K(+1) + Mn(x) + 4×O(-2) = 0 => x = +7.',
          },
        ],
      },
    ],
  },
  {
    id: 'g10-c5',
    grade: 10,
    order: 5,
    title: 'Chương 5: Năng lượng hóa học',
    summary: 'Phản ứng tỏa nhiệt, thu nhiệt, biến thiên enthalpy chuẩn và cách tính theo nhiệt tạo thành, năng lượng liên kết.',
    lessons: [
      {
        id: 'g10-c5-l1',
        grade: 10,
        chapterId: 'g10-c5',
        title: 'Bài 6: Biến thiên enthalpy trong các phản ứng hóa học',
        textbook: 'all',
        durationMinutes: 25,
        objectives: [
          'Phân biệt phản ứng tỏa nhiệt (ΔrH^0_298 < 0) và phản ứng thu nhiệt (ΔrH^0_298 > 0).',
          'Tính được biến thiên enthalpy chuẩn theo nhiệt tạo thành chuẩn và theo năng lượng liên kết.',
        ],
        keyPoints: [
          'Tỏa nhiệt: ΔrH^0_298 < 0 (môi trường nóng lên, phản ứng thuận lợi về năng lượng).',
          'Theo nhiệt tạo thành: ΔrH^0_298 = ΣΔfH^0_298(sản phẩm) - ΣΔfH^0_298(chất đầu).',
          'Theo năng lượng liên kết: ΔrH^0_298 = ΣEb(chất đầu) - ΣEb(sản phẩm).',
        ],
        theory: [
          'Điều kiện chuẩn áp dụng ở áp suất 1 bar (chất khí), nồng độ 1 mol/L (dung dịch), nhiệt độ thường chọn là 25°C (298 K).',
          'Enthalpy tạo thành chuẩn (ΔfH^0_298) của mọi đơn chất ở trạng thái bền nhất tại điều kiện chuẩn đều bằng 0 kJ/mol (ví dụ O2(g), C(graphite), Fe(s)).',
          'Cẩn thận dấu khi tính: theo nhiệt tạo thành lấy SAU trừ TRƯỚC (sản phẩm - chất đầu), còn theo năng lượng liên kết Eb lấy TRƯỚC trừ SAU (năng lượng phá vỡ liên kết cũ - năng lượng tỏa ra khi tạo liên kết mới).',
        ],
        keyEquations: [
          'ΔrH^0_298 = ΣΔfH^0_298(sp) - ΣΔfH^0_298(cđ)',
          'ΔrH^0_298 = ΣEb(cđ) - ΣEb(sp)',
          'CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)   ΔrH^0_298 = -890,5 kJ',
        ],
        mindmap: [
          { branch: 'Dấu của ΔrH', items: ['ΔrH < 0: Tỏa nhiệt (đốt cháy, trung hòa)', 'ΔrH > 0: Thu nhiệt (nhiệt phân CaCO3)'] },
          { branch: '2 Công thức tính', items: ['Theo ΔfH: Sản phẩm − Chất đầu', 'Theo Eb: Chất đầu − Sản phẩm'] },
        ],
        videoSummary: 'Phân tích giản đồ năng lượng phản ứng đốt cháy methane và phản ứng nhiệt phân đá vôi.',
        examples: [
          {
            title: 'Ví dụ: Tính ΔrH^0_298 phản ứng tổng hợp HCl',
            problem: 'Biết Eb(H-H) = 436 kJ/mol, Eb(Cl-Cl) = 243 kJ/mol, Eb(H-Cl) = 432 kJ/mol. Tính ΔrH^0_298 của phản ứng: H2(g) + Cl2(g) -> 2HCl(g).',
            solution: 'ΔrH^0_298 = [Eb(H-H) + Eb(Cl-Cl)] - 2×Eb(H-Cl) = (436 + 243) - 2×432 = 679 - 864 = -185 kJ.\nVì ΔrH < 0 nên đây là phản ứng tỏa nhiệt mạnh.',
          },
        ],
        practiceExercises: [
          'Tính biến thiên enthalpy chuẩn của phản ứng nhiệt phân CaCO3(s) -> CaO(s) + CO2(g) biết ΔfH^0_298 lần lượt là -1207; -635; -393,5 kJ/mol.',
        ],
        quiz: [
          {
            id: 'q10-5-1',
            question: 'Phản ứng hóa học nào sau đây là phản ứng thu nhiệt (ΔrH^0_298 > 0)?',
            options: ['Đốt cháy cồn ethanol', 'Phản ứng trung hòa NaOH và HCl', 'Nhiệt phân đá vôi CaCO3 ở lò nung vôi', 'Phản ứng đốt cháy khí gas methane'],
            correctIndex: 2,
            explanation: 'Phản ứng nhiệt phân CaCO3 cần cung cấp nhiệt liên tục (ΔrH^0_298 = +178,5 kJ > 0).',
          },
        ],
      },
    ],
  },
  {
    id: 'g10-c6',
    grade: 10,
    order: 6,
    title: 'Chương 6: Tốc độ phản ứng hóa học',
    summary: 'Tốc độ trung bình, định luật tác dụng khối lượng và 5 yếu tố ảnh hưởng đến tốc độ phản ứng (quy tắc Van\'t Hoff).',
    lessons: [
      {
        id: 'g10-c6-l1',
        grade: 10,
        chapterId: 'g10-c6',
        title: 'Bài 7: Tốc độ phản ứng và các yếu tố ảnh hưởng',
        textbook: 'all',
        durationMinutes: 25,
        objectives: [
          'Tính được tốc độ trung bình và vận dụng biểu thức định luật tác dụng khối lượng v = k·C_A^a·C_B^b.',
          'Giải thích 5 yếu tố ảnh hưởng tốc độ phản ứng và áp dụng hệ số nhiệt độ Van\'t Hoff.',
        ],
        keyPoints: [
          '5 yếu tố: Nồng độ, Áp suất (chất khí), Nhiệt độ, Diện tích bề mặt tiếp xúc (chất rắn), Chất xúc tác.',
          'Quy tắc Van\'t Hoff: v2 / v1 = γ^((T2 - T1) / 10).',
        ],
        theory: [
          'Tốc độ phản ứng đặc trưng cho sự nhanh hay chậm của phản ứng hóa học, đo bằng độ biến thiên nồng độ của chất phản ứng hoặc sản phẩm trong một đơn vị thời gian.',
          'Chất xúc tác làm tăng tốc độ phản ứng bằng cách giảm năng lượng hoạt hóa (Ea) nhưng không bị tiêu hao sau phản ứng.',
          'Trong đời sống: bảo quản thực phẩm trong tủ lạnh (giảm nhiệt độ), chẻ củi nhỏ khi nhóm lửa (tăng diện tích bề mặt), dùng men enzyme trong lên men (chất xúc tác sinh học).',
        ],
        keyEquations: [
          'v_tb = -(1/a)·(ΔC_A / Δt) = +(1/c)·(ΔC_C / Δt)',
          'v2 / v1 = γ^((T2 - T1)/10)',
        ],
        mindmap: [
          { branch: '5 Yếu tố tăng tốc độ', items: ['Tăng nồng độ / áp suất khí', 'Tăng nhiệt độ (Van\'t Hoff)', 'Tăng diện tích bề mặt chất rắn', 'Dùng chất xúc tác (giảm Ea)'] },
        ],
        videoSummary: 'Thí nghiệm so sánh tốc độ phản ứng của CaCO3 dạng viên và dạng bột với dung dịch HCl cùng nồng độ.',
        examples: [
          {
            title: 'Ví dụ: Áp dụng quy tắc Van\'t Hoff',
            problem: 'Một phản ứng có hệ số nhiệt độ γ = 2. Khi tăng nhiệt độ từ 20°C lên 50°C thì tốc độ phản ứng tăng lên bao nhiêu lần?',
            solution: 'v2 / v1 = 2^((50 - 20)/10) = 2^3 = 8 lần.',
          },
        ],
        practiceExercises: [
          'Cho phản ứng 2NO(g) + O2(g) -> 2NO2(g) với v = k·[NO]^2·[O2]. Nếu tăng nồng độ NO lên 3 lần và giữ nguyên [O2] thì tốc độ thay đổi thế nào?',
        ],
        quiz: [
          {
            id: 'q10-6-1',
            question: 'Yếu tố nào làm giảm năng lượng hoạt hóa của phản ứng hóa học?',
            options: ['Tăng nồng độ chất phản ứng', 'Nghiền nhỏ chất rắn', 'Thêm chất xúc tác thích hợp', 'Tăng áp suất chất khí'],
            correctIndex: 2,
            explanation: 'Chất xúc tác tạo ra con đường phản ứng mới có năng lượng hoạt hóa thấp hơn.',
          },
        ],
      },
    ],
  },
  {
    id: 'g10-c7',
    grade: 10,
    order: 7,
    title: 'Chương 7: Nguyên tố nhóm halogen',
    summary: 'Tính chất vật lí, hóa học của F2, Cl2, Br2, I2; Hydrogen halide và nhận biết ion halide bằng AgNO3.',
    lessons: [
      {
        id: 'g10-c7-l1',
        grade: 10,
        chapterId: 'g10-c7',
        title: 'Bài 8: Đơn chất halogen và hợp chất hydrogen halide',
        textbook: 'all',
        durationMinutes: 30,
        objectives: [
          'Nêu được xu hướng biến đổi trạng thái, màu sắc, nhiệt độ sôi và tính oxi hóa giảm dần từ F2 -> Cl2 -> Br2 -> I2.',
          'Giải thích được tính acid tăng dần từ HF -> HCl -> HBr -> HI và cách nhận biết ion F-, Cl-, Br-, I-.',
        ],
        keyPoints: [
          'Tính oxi hóa giảm dần: F2 > Cl2 > Br2 > I2 (halogen mạnh đẩy halogen yếu khỏi dung dịch muối, trừ F2 tác dụng mạnh với H2O).',
          'Tính acid tăng dần: HF (yếu) < HCl < HBr < HI (mạnh nhất).',
          'Nhận biết bằng AgNO3: AgF tan; AgCl kết tủa trắng; AgBr vàng nhạt; AgI vàng đậm.',
        ],
        theory: [
          'Các nguyên tố nhóm VIIA (F, Cl, Br, I) có cấu hình lớp ngoài cùng ns^2 np^5, dễ nhận 1 electron tạo ion X- -> là các phi kim điển hình có tính oxi hóa mạnh.',
          'Từ F2 đến I2: trạng thái chuyển từ khí (F2 lục nhạt, Cl2 vàng lục) -> lỏng (Br2 nâu đỏ) -> rắn (I2 tím đen, dễ thăng hoa) do tương tác van der Waals tăng theo khối lượng phân tử.',
          'Tính khử của ion halide tăng dần: Cl- < Br- < I-. Do đó H2SO4 đặc không oxi hóa được HCl, nhưng oxi hóa HBr thành Br2 (sinh SO2) và oxi hóa HI thành I2 (sinh H2S).',
        ],
        keyEquations: [
          'Cl2 + 2NaBr -> 2NaCl + Br2',
          'Cl2 + 2NaOH -> NaCl + NaClO + H2O (Nước Javel)',
          'Ag+ + Cl- -> AgCl↓ (trắng) | Ag+ + Br- -> AgBr↓ (vàng nhạt) | Ag+ + I- -> AgI↓ (vàng đậm)',
        ],
        mindmap: [
          { branch: 'Đơn chất X2', items: ['Tính oxi hóa: F2 > Cl2 > Br2 > I2', 'Cl2 + H2O ⇌ HCl + HClO (tẩy màu)', 'Nhiệt độ sôi tăng từ F2 đến I2'] },
          { branch: 'Acid HX & Ion X-', items: ['Tính acid: HF < HCl < HBr < HI', 'AgCl (trắng), AgBr (vàng nhạt), AgI (vàng đậm)', 'HF ăn mòn thủy tinh SiO2'] },
        ],
        videoSummary: 'Quan sát thí nghiệm nước chlorine đẩy bromine và iodine khỏi dung dịch muối cùng dãy màu kết tủa bạc halide.',
        examples: [
          {
            title: 'Ví dụ: Nhận biết 4 dung dịch mất nhãn NaF, NaCl, NaBr, NaI',
            problem: 'Chỉ dùng một thuốc thử duy nhất, hãy phân biệt 4 dung dịch NaF, NaCl, NaBr, NaI.',
            solution: 'Dùng dung dịch AgNO3:\n- Không hiện tượng: NaF (vì AgF tan).\n- Kết tủa trắng: NaCl (AgCl).\n- Kết tủa vàng nhạt: NaBr (AgBr).\n- Kết tủa vàng đậm: NaI (AgI).',
          },
        ],
        practiceExercises: [
          'Viết phương trình điều chế khí Cl2 trong phòng thí nghiệm từ MnO2 và dung dịch HCl đặc, đun nóng.',
        ],
        quiz: [
          {
            id: 'q10-7-1',
            question: 'Dung dịch acid nào sau đây có khả năng ăn mòn thủy tinh (thành phần chính SiO2)?',
            options: ['HCl', 'HF', 'HBr', 'HI'],
            correctIndex: 1,
            explanation: 'HF phản ứng với SiO2 tạo SiF4↑ + 2H2O nên dùng để khắc chữ lên thủy tinh và không đựng trong bình thủy tinh.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // HÓA HỌC LỚP 11 (7 CHƯƠNG CHUẨN GDPT 2018)
  // =========================================================================
  {
    id: 'g11-c1',
    grade: 11,
    order: 1,
    title: 'Chương 1: Cân bằng hóa học',
    summary: 'Phản ứng thuận nghịch, hằng số cân bằng Kc, nguyên lí Le Chatelier, thuyết Brønsted–Lowry, pH và chuẩn độ acid–base.',
    lessons: [
      {
        id: 'g11-c1-l1',
        grade: 11,
        chapterId: 'g11-c1',
        title: 'Bài 1: Cân bằng hóa học và nguyên lí chuyển dịch Le Chatelier',
        textbook: 'all',
        durationMinutes: 30,
        objectives: [
          'Viết được biểu thức hằng số cân bằng Kc và hiểu Kc chỉ phụ thuộc nhiệt độ.',
          'Vận dụng nguyên lí Le Chatelier dự đoán chiều chuyển dịch cân bằng khi thay đổi nhiệt độ, nồng độ, áp suất.',
        ],
        keyPoints: [
          'Ở trạng thái cân bằng động: v_thuận = v_nghịch ≠ 0; nồng độ các chất không đổi.',
          'Nguyên lí Le Chatelier: Cân bằng chuyển dịch theo chiều chống lại tác động bên ngoài.',
          'Chất xúc tác KHÔNG làm chuyển dịch cân bằng, chỉ giúp hệ nhanh đạt cân bằng hơn.',
        ],
        theory: [
          'Xét phản ứng thuận nghịch: aA + bB <-> cC + dD. Hằng số cân bằng Kc = ([C]^c · [D]^d) / ([A]^a · [B]^b). Lưu ý: Không đưa nồng độ chất rắn vào biểu thức Kc.',
          'Khi tăng nhiệt độ, cân bằng chuyển dịch theo chiều phản ứng thu nhiệt (ΔrH > 0); khi giảm nhiệt độ, chuyển dịch theo chiều tỏa nhiệt (ΔrH < 0).',
          'Khi tăng áp suất chung, cân bằng chuyển dịch theo chiều làm giảm số mol khí.',
        ],
        keyEquations: [
          'N2(g) + 3H2(g) <-> 2NH3(g)   ΔrH^0_298 = -91,8 kJ',
          'pH = -lg[H+]   |   [H+]·[OH-] = 10^-14 (ở 25°C)',
        ],
        mindmap: [
          { branch: 'Hằng số Kc', items: ['Chỉ phụ thuộc vào nhiệt độ & bản chất phản ứng', 'Không ghi chất rắn vào Kc'] },
          { branch: 'Chuyển dịch Le Chatelier', items: ['Tăng T -> chiều thu nhiệt', 'Tăng P -> chiều giảm số mol khí', 'Xúc tác -> không chuyển dịch'] },
          { branch: 'Acid - Base & pH', items: ['Brønsted-Lowry: Acid cho H+, Base nhận H+', 'pH < 7 (acid), pH = 7 (trung tính), pH > 7 (base)'] },
        ],
        videoSummary: 'Mô phỏng quá trình Haber-Bosch tổng hợp NH3 và chuẩn độ dung dịch HCl bằng NaOH chuẩn.',
        examples: [
          {
            title: 'Ví dụ: Tính pH dung dịch acid và base mạnh',
            problem: 'Tính pH của dung dịch H2SO4 0,005 M và dung dịch NaOH 0,01 M ở 25°C.',
            solution: '- H2SO4 -> 2H+ + SO4^2- => [H+] = 2 × 0,005 = 0,01 M = 10^-2 M => pH = 2.\n- NaOH -> Na+ + OH- => [OH-] = 10^-2 M => [H+] = 10^-12 M => pH = 12.',
          },
        ],
        practiceExercises: [
          'Trong quy trình sản xuất NH3: N2(g) + 3H2(g) <-> 2NH3(g) (ΔrH < 0), giải thích tại sao thực tế chọn áp suất cao khoảng 200 bar và nhiệt độ khoảng 450°C cùng xúc tác Fe.',
        ],
        quiz: [
          {
            id: 'q11-1-1',
            question: 'Theo thuyết Brønsted – Lowry, chất nào sau đây đóng vai trò là acid trong phản ứng NH4+ + H2O <-> NH3 + H3O+?',
            options: ['NH4+', 'H2O', 'NH3', 'Cả NH3 và H2O'],
            correctIndex: 0,
            explanation: 'Ion NH4+ nhường 1 proton (H+) cho H2O để tạo thành NH3 nên NH4+ là acid.',
          },
        ],
      },
    ],
  },
  {
    id: 'g11-c2',
    grade: 11,
    order: 2,
    title: 'Chương 2: Nitrogen và sulfur',
    summary: 'Đơn chất N2, NH3, muối ammonium, HNO3, hiện tượng phú dưỡng, SO2, H2SO4 đặc và mưa acid.',
    lessons: [
      {
        id: 'g11-c2-l1',
        grade: 11,
        chapterId: 'g11-c2',
        title: 'Bài 2: Nitrogen, Ammonia, Nitric acid và Sulfuric acid',
        textbook: 'all',
        durationMinutes: 30,
        objectives: [
          'Giải thích được tính trơ của N2 ở nhiệt độ thường nhờ liên kết ba N≡N bền vững.',
          'Trình bày tính base và tính khử của NH3; tính oxi hóa mạnh của HNO3 và H2SO4 đặc.',
          'Nêu được nguyên nhân mưa acid (SO2, NOx) và biện pháp pha loãng H2SO4 đặc an toàn.',
        ],
        keyPoints: [
          'Pha loãng H2SO4 đặc AN TOÀN: Rót TỪ TỪ acid đặc vào nước và khuấy nhẹ (TUYỆT ĐỐI không làm ngược lại).',
          'Al, Fe, Cr bị thụ động hóa trong HNO3 đặc nguội và H2SO4 đặc nguội.',
          'Mưa acid (pH < 5,6) chủ yếu do khí thải SO2 và NOx hòa tan cùng O2 và hơi nước tạo H2SO4 và HNO3.',
        ],
        theory: [
          'Phân tử N2 có liên kết ba (N≡N) với năng lượng liên kết rất lớn (945 kJ/mol) nên rất trơ ở nhiệt độ thường, nhưng hoạt động ở nhiệt độ cao (như khi có tia lửa điện tạo NO).',
          'Ammonia (NH3) có cặp electron chưa liên kết trên N nên có tính base yếu (làm quỳ tím ẩm hóa xanh) và số oxi hóa -3 thấp nhất nên có tính khử mạnh.',
          'Sulfuric acid (H2SO4) đặc có tính háo nước mạnh (than hóa đường saccharose C12H22O11) và tính oxi hóa rất mạnh, oxi hóa được hầu hết kim loại (trừ Au, Pt) lên số oxi hóa cao nhất và giải phóng khí SO2.',
        ],
        keyEquations: [
          'NH4Cl + NaOH -> NaCl + NH3↑ + H2O (Nhận biết ion NH4+)',
          'Cu + 2H2SO4(đặc, nóng) -> CuSO4 + SO2↑ + 2H2O',
          'C12H22O11 ->(H2SO4 đặc) 12C + 11H2O',
        ],
        mindmap: [
          { branch: 'Hợp chất Nitrogen', items: ['N2: liên kết ba bền vững', 'NH3: tính base + tính khử', 'HNO3: acid mạnh + oxi hóa mạnh'] },
          { branch: 'Hợp chất Sulfur', items: ['SO2: vừa khử vừa oxi hóa, gây mưa acid', 'H2SO4 loãng: tính acid mạnh', 'H2SO4 đặc: háo nước + oxi hóa mạnh'] },
        ],
        videoSummary: 'Quan sát thí nghiệm tính háo nước của H2SO4 đặc với đường kính và quy tắc an toàn khi pha loãng acid.',
        examples: [
          {
            title: 'Ví dụ: Nhận biết dung dịch H2SO4 và Na2SO4',
            problem: 'Phân biệt dung dịch H2SO4 loãng, Na2SO4 và HCl bằng 2 thuốc thử đơn giản.',
            solution: 'Bước 1: Dùng quỳ tím -> Na2SO4 không đổi màu; H2SO4 và HCl làm quỳ hóa đỏ.\nBước 2: Cho BaCl2 vào 2 mẫu làm đỏ quỳ -> mẫu tạo kết tủa trắng BaSO4 là H2SO4; mẫu không hiện tượng là HCl.',
          },
        ],
        practiceExercises: [
          'Hòa tan hoàn toàn 6,4 gam Cu trong dung dịch H2SO4 đặc, nóng dư. Tính thể tích khí SO2 (đkc: 25°C, 1 bar, 1 mol khí = 24,79 L) thu được.',
        ],
        quiz: [
          {
            id: 'q11-2-1',
            question: 'Kim loại nào sau đây bị thụ động hóa trong dung dịch H2SO4 đặc, nguội?',
            options: ['Cu, Ag', 'Al, Fe, Cr', 'Zn, Mg', 'Na, K'],
            correctIndex: 1,
            explanation: 'Al, Fe, Cr tạo lớp màng oxide bền bảo vệ bề mặt trong HNO3 đặc nguội và H2SO4 đặc nguội.',
          },
        ],
      },
    ],
  },
  {
    id: 'g11-c3',
    grade: 11,
    order: 3,
    title: 'Chương 3: Đại cương hóa học hữu cơ',
    summary: 'Nhóm chức, phổ hồng ngoại (IR), phương pháp tách biệt (chưng cất, chiết, kết tinh), phổ khối lượng (MS) và đồng phân – đồng đẳng.',
    lessons: [
      {
        id: 'g11-c3-l1',
        grade: 11,
        chapterId: 'g11-c3',
        title: 'Bài 3: Nhóm chức, phổ IR/MS và lập công thức phân tử',
        textbook: 'all',
        durationMinutes: 25,
        objectives: [
          'Nhận diện các nhóm chức chính (-OH, -CHO, -CO-, -COOH, -COO-, -NH2) qua phổ hồng ngoại IR.',
          'Xác định phân tử khối bằng phổ khối lượng MS (peak ion phân tử [M+]) và lập công thức phân tử.',
        ],
        keyPoints: [
          'Phổ IR: Nhóm -OH alcohol (3600–3200 cm^-1 tù rộng); C=O carbonyl/acid/ester (1750–1670 cm^-1 nhọn, mạnh).',
          'Phổ MS: Peak có giá trị m/z lớn nhất (trừ peak đồng vị nhỏ) thường tương ứng phân tử khối M.',
          'Độ bất bão hòa k = (2C + 2 + N - H - X) / 2 = số liên kết π + số vòng.',
        ],
        theory: [
          'Các phương pháp tách biệt và tinh chế hợp chất hữu cơ phổ biến: Chưng cất (dựa vào khác biệt nhiệt độ sôi), Chiết lỏng-lỏng (dựa vào độ tan khác nhau trong 2 dung môi không trộn lẫn), Kết tinh (dựa vào độ tan thay đổi theo nhiệt độ) và Sắc kí cột.',
          'Đồng phân cấu tạo gồm: đồng phân mạch carbon, đồng phân vị trí nhóm chức và đồng phân loại nhóm chức (ví dụ C2H6O có CH3-CH2-OH và CH3-O-CH3).',
        ],
        keyEquations: [
          'k = (2C + 2 - H) / 2 (với hợp chất CxHyOz)',
          'Chưng cất rượu -> tách ethanol (78,3°C) khỏi nước (100°C)',
        ],
        mindmap: [
          { branch: 'Tách biệt & Tinh chế', items: ['Chưng cất (khác t° sôi)', 'Chiết (tách tinh dầu, ngâm rượu thuốc)', 'Kết tinh (làm đường phèn)'] },
          { branch: 'Phổ hiện đại', items: ['Phổ IR -> xác định nhóm chức', 'Phổ MS -> xác định phân tử khối M'] },
        ],
        videoSummary: 'Hướng dẫn đọc nhanh peak đặc trưng trên phổ IR và peak ion phân tử trên phổ khối lượng MS trong đề thi THPT 2018.',
        examples: [
          {
            title: 'Ví dụ: Lập công thức phân tử từ % khối lượng và phổ MS',
            problem: 'Hợp chất hữu cơ X chứa 54,55% C; 9,09% H; 36,36% O. Phổ MS cho peak ion phân tử [M+] tại m/z = 88. Tìm CTPT của X.',
            solution: 'Số nguyên tử C = (88 × 54,55) / (100 × 12) = 4.\nSố nguyên tử H = (88 × 9,09) / (100 × 1) = 8.\nSố nguyên tử O = (88 × 36,36) / (100 × 16) = 2.\nVậy CTPT của X là C4H8O2.',
          },
        ],
        practiceExercises: [
          'Viết tất cả các đồng phân cấu tạo ứng với công thức phân tử C4H10 và C3H8O.',
        ],
        quiz: [
          {
            id: 'q11-3-1',
            question: 'Để tách tinh dầu sả không tan và nhẹ hơn nước sau khi chưng cất lôi cuốn hơi nước, phương pháp thích hợp nhất là:',
            options: ['Kết tinh', 'Chiết lỏng – lỏng bằng phễu chiết', 'Lọc thường', 'Cô cạn'],
            correctIndex: 1,
            explanation: 'Tinh dầu và nước tạo thành hai lớp chất lỏng không tan vào nhau nên dùng phễu chiết để tách lớp.',
          },
        ],
      },
    ],
  },
  {
    id: 'g11-c4',
    grade: 11,
    order: 4,
    title: 'Chương 4: Hydrocarbon',
    summary: 'Alkane, Alkene, Alkyne, Arene (Benzene, Toluene, Styrene) – cấu trúc, đồng phân hình học cis–trans và phản ứng đặc trưng.',
    lessons: [
      {
        id: 'g11-c4-l1',
        grade: 11,
        chapterId: 'g11-c4',
        title: 'Bài 4: Alkane, Alkene, Alkyne và Hydrocarbon thơm (Arene)',
        textbook: 'all',
        durationMinutes: 35,
        objectives: [
          'Gọi tên theo danh pháp IUPAC các alkane, alkene, alkyne và arene.',
          'Vận dụng quy tắc Markovnikov cho phản ứng cộng vào alkene bất đối xứng.',
          'Phân biệt phản ứng đặc trưng của alk-1-yne (tạo kết tủa vàng với AgNO3/NH3) và tính bền của vòng benzene.',
        ],
        keyPoints: [
          'Alkane (CnH2n+2): phản ứng đặc trưng là thế halogen (ánh sáng), cracking, reforming.',
          'Alkene (CnH2n): làm mất màu nước bromine, cộng HX tuân theo quy tắc Markovnikov ("giàu càng giàu H").',
          'Alk-1-yne (R-C≡CH): tạo kết tủa vàng nhạt với AgNO3/NH3.',
          'Benzene (C6H6): dễ thế (Br2/FeBr3, HNO3/H2SO4 đặc), khó cộng, bền với KMnO4 ở nhiệt độ thường.',
        ],
        theory: [
          'Điều kiện để alkene có đồng phân hình học cis–trans: mỗi nguyên tử C mang nối đôi (C=C) phải liên kết với 2 nguyên tử hoặc nhóm nguyên tử khác nhau (ví dụ but-2-ene có cis-but-2-ene và trans-but-2-ene).',
          'Toluene (C6H5-CH3) có nhánh -CH3 đẩy electron làm phản ứng thế vào vòng dễ hơn benzene, ưu tiên định hướng vị trí ortho (o-) và para (p-), đồng thời làm mất màu dung dịch KMnO4 khi đun nóng tạo C6H5COOK.',
        ],
        keyEquations: [
          'CH3-CH=CH2 + HBr -> CH3-CHBr-CH3 (sản phẩm chính, Markovnikov)',
          'HC≡CH + 2AgNO3 + 2NH3 -> AgC≡CAg↓ (vàng nhạt) + 2NH4NO3',
          'C6H6 + Br2 ->(FeBr3, t°) C6H5Br + HBr',
        ],
        mindmap: [
          { branch: 'Alkane (no)', items: ['Phản ứng thế Cl2 (as)', 'Cracking tạo alkane + alkene nhỏ hơn'] },
          { branch: 'Alkene & Alkyne', items: ['Cộng Br2, H2, HX (Markovnikov)', 'Trùng hợp tạo PE, PP', 'Alk-1-yne + AgNO3/NH3 -> ↓ vàng'] },
          { branch: 'Arene (Benzene)', items: ['Thế vòng (Br2/FeBr3, nitro hóa)', 'Toluene mất màu KMnO4 khi đun nóng'] },
        ],
        videoSummary: 'So sánh trực quan phản ứng của ethylene, acetylene và benzene với nước bromine và dung dịch KMnO4.',
        examples: [
          {
            title: 'Ví dụ: Phân biệt 3 khí ethane, ethylene, acetylene',
            problem: 'Nêu cách phân biệt 3 chất khí đựng trong 3 bình riêng biệt: C2H6, C2H4, C2H2.',
            solution: '1. Dẫn qua dung dịch AgNO3/NH3: chỉ C2H2 tạo kết tủa vàng nhạt Ag2C2.\n2. Dẫn 2 khí còn lại qua nước Br2 dư: C2H4 làm mất màu nâu đỏ của nước Br2; C2H6 không hiện tượng.',
          },
        ],
        practiceExercises: [
          'Viết phương trình phản ứng trùng hợp propene và điều chế TNT (2,4,6-trinitrotoluene) từ toluene.',
        ],
        quiz: [
          {
            id: 'q11-4-1',
            question: 'Chất nào sau đây có đồng phân hình học (cis – trans)?',
            options: ['Propene', 'But-1-ene', 'But-2-ene', '2-methylpropene'],
            correctIndex: 2,
            explanation: 'But-2-ene (CH3-CH=CH-CH3) có cả hai nguyên tử C nối đôi đều gắn với 2 nhóm khác nhau (-H và -CH3).',
          },
        ],
      },
    ],
  },
  {
    id: 'g11-c5',
    grade: 11,
    order: 5,
    title: 'Chương 5: Dẫn xuất halogen',
    summary: 'Danh pháp, phản ứng thủy phân trong kiềm và phản ứng tách HX theo quy tắc Zaitsev.',
    lessons: [
      {
        id: 'g11-c5-l1',
        grade: 11,
        chapterId: 'g11-c5',
        title: 'Bài 5: Tính chất hóa học của dẫn xuất halogen',
        textbook: 'all',
        durationMinutes: 20,
        objectives: [
          'Viết được phương trình thủy phân dẫn xuất halogen tạo alcohol.',
          'Vận dụng quy tắc Zaitsev xác định sản phẩm chính của phản ứng tách HX.',
        ],
        keyPoints: [
          'Thủy phân: R-X + NaOH (H2O, t°) -> R-OH + NaX.',
          'Tách HX (KOH/C2H5OH, t°): H bị tách ưu tiên ở nguyên tử C bậc cao hơn (ít H hơn) tạo alkene nhiều nhóm thế hơn (quy tắc Zaitsev).',
        ],
        theory: [
          'Dẫn xuất halogen hình thành khi thay thế một hoặc nhiều nguyên tử H trong hydrocarbon bằng nguyên tử halogen (F, Cl, Br, I).',
          'Trong môi trường kiềm nóng (NaOH/H2O), liên kết C-X phân cực dễ bị thay thế bởi nhóm -OH tạo thành alcohol. Ngược lại, trong dung dịch KOH hòa tan trong ethanol đun nóng, xảy ra phản ứng tách HX tạo liên kết đôi C=C.',
        ],
        keyEquations: [
          'CH3CH2Br + NaOH ->(H2O, t°) CH3CH2OH + NaBr',
          'CH3-CHBr-CH2-CH3 + KOH ->(C2H5OH, t°) CH3-CH=CH-CH3 (chính) + KBr + H2O',
        ],
        mindmap: [
          { branch: '2 Phản ứng trọng tâm', items: ['Thế halogen (NaOH/H2O, t°) -> Alcohol', 'Tách HX (KOH/EtOH, t°) -> Alkene (Zaitsev)'] },
        ],
        videoSummary: 'So sánh điều kiện phản ứng thế và phản ứng tách của 2-bromobutane.',
        examples: [
          {
            title: 'Ví dụ: Áp dụng quy tắc Zaitsev cho 2-chlorobutane',
            problem: 'Xác định sản phẩm chính khi đun nóng 2-chlorobutane với KOH trong ethanol.',
            solution: 'Cl gắn ở C2. C1 có 3H (bậc 1), C3 có 2H (bậc 2). Theo quy tắc Zaitsev, H tách ưu tiên ở C3 tạo but-2-ene là sản phẩm chính.',
          },
        ],
        practiceExercises: [
          'Nêu tác hại của hợp chất CFC đối với tầng ozone và lý do thế giới đã cấm sử dụng rộng rãi CFC.',
        ],
        quiz: [
          {
            id: 'q11-5-1',
            question: 'Đun nóng C2H5Cl với dung dịch NaOH loãng thu được sản phẩm hữu cơ chính là:',
            options: ['Ethylene', 'Ethanol', 'Diethyl ether', 'Acetaldehyde'],
            correctIndex: 1,
            explanation: 'C2H5Cl + NaOH (H2O, t°) -> C2H5OH + NaCl.',
          },
        ],
      },
    ],
  },
  {
    id: 'g11-c6',
    grade: 11,
    order: 6,
    title: 'Chương 6: Alcohol và phenol',
    summary: 'Cấu tạo, bậc alcohol, tính chất hóa học của alcohol (Na, tách nước, oxi hóa, polyalcohol + Cu(OH)2) và phenol.',
    lessons: [
      {
        id: 'g11-c6-l1',
        grade: 11,
        chapterId: 'g11-c6',
        title: 'Bài 6: Alcohol và Phenol – So sánh cấu trúc và phản ứng đặc trưng',
        textbook: 'all',
        durationMinutes: 30,
        objectives: [
          'Phân biệt bậc alcohol và sản phẩm oxi hóa bằng CuO (bậc I -> aldehyde, bậc II -> ketone).',
          'Nhận biết polyalcohol có nhóm -OH kề nhau (glycerol, ethylene glycol) bằng Cu(OH)2.',
          'Giải thích ảnh hưởng qua lại giữa vòng benzene và nhóm -OH trong phenol.',
        ],
        keyPoints: [
          'Ethanol phản ứng với Na, KHÔNG phản ứng với NaOH; Phenol phản ứng được với cả Na và NaOH (nhưng không làm đổi màu quỳ tím).',
          'Phenol tác dụng nước bromine ngay ở nhiệt độ thường tạo kết tủa trắng 2,4,6-tribromophenol.',
          'Glycerol hòa tan Cu(OH)2 tạo dung dịch phức màu xanh lam đậm.',
        ],
        theory: [
          'Alcohol no, đơn chức, mạch hở có công thức chung CnH2n+1OH (n ≥ 1). Nhờ liên kết hydrogen liên phân tử nên alcohol có nhiệt độ sôi cao hơn nhiều so với hydrocarbon và ether cùng phân tử khối.',
          'Trong phenol (C6H5OH), cặp electron chưa liên kết của O liên hợp với hệ π của vòng benzene làm tăng tính linh động của H trong -OH (có tính acid yếu, mạnh hơn alcohol nhưng yếu hơn H2CO3) và hoạt hóa vòng benzene ở vị trí o-, p-.',
        ],
        keyEquations: [
          '2C2H5OH + 2Na -> 2C2H5ONa + H2↑',
          'C2H5OH ->(H2SO4 đặc, 170°C) C2H4↑ + H2O',
          'C6H5OH + 3Br2 -> C6H2Br3OH↓ (trắng) + 3HBr',
        ],
        mindmap: [
          { branch: 'Alcohol', items: ['+ Na -> H2', 'Tách nước: 170°C -> alkene, 140°C -> ether', 'Oxi hóa CuO: bậc I -> aldehyde', 'Polyalcohol kề + Cu(OH)2 -> xanh lam'] },
          { branch: 'Phenol (C6H5OH)', items: ['Tính acid yếu: + NaOH, không đổi màu quỳ', '+ nước Br2 -> ↓ trắng 2,4,6-tribromophenol'] },
        ],
        videoSummary: 'Thí nghiệm phân biệt ethanol, glycerol và dung dịch phenol bằng Cu(OH)2 và nước bromine.',
        examples: [
          {
            title: 'Ví dụ: So sánh ethanol và phenol',
            problem: 'Nêu 2 thuốc thử dùng để phân biệt dung dịch ethanol và dung dịch phenol.',
            solution: 'Cách 1: Dùng nước Br2 -> phenol tạo kết tủa trắng ngay lập tức; ethanol không hiện tượng.\nCách 2: Dùng dung dịch NaOH -> phenol tan tạo dung dịch đồng nhất C6H5ONa.',
          },
        ],
        practiceExercises: [
          'Viết phương trình điều chế ethanol bằng phương pháp lên men tinh bột (từ lúa gạo, ngô).',
        ],
        quiz: [
          {
            id: 'q11-6-1',
            question: 'Oxi hóa propan-2-ol bằng CuO đun nóng thu được sản phẩm hữu cơ chính là:',
            options: ['Propanal', 'Acetone (propanone)', 'Propanoic acid', 'Propene'],
            correctIndex: 1,
            explanation: 'Propan-2-ol là alcohol bậc II nên khi bị oxi hóa nhẹ bằng CuO tạo ketone là propanone (CH3-CO-CH3).',
          },
        ],
      },
    ],
  },
  {
    id: 'g11-c7',
    grade: 11,
    order: 7,
    title: 'Chương 7: Hợp chất carbonyl và carboxylic acid',
    summary: 'Aldehyde (R-CHO), Ketone (R-CO-R\'), phản ứng tráng bạc Tollens, iodoform và tính chất của carboxylic acid.',
    lessons: [
      {
        id: 'g11-c7-l1',
        grade: 11,
        chapterId: 'g11-c7',
        title: 'Bài 7: Aldehyde, Ketone và Carboxylic acid',
        textbook: 'all',
        durationMinutes: 30,
        objectives: [
          'Viết được phản ứng tráng bạc (thuốc thử Tollens), phản ứng với Cu(OH)2/OH- và phản ứng tạo iodoform CHI3.',
          'Trình bày đầy đủ tính acid yếu và phản ứng ester hóa của carboxylic acid.',
        ],
        keyPoints: [
          'Aldehyde (-CHO) tráng bạc với [Ag(NH3)2]OH (1 -CHO -> 2Ag; riêng HCHO -> 4Ag); Ketone không tráng bạc.',
          'Hợp chất có nhóm CH3-CO- (như CH3CHO, acetone) phản ứng I2/NaOH tạo kết tủa vàng iodoform CHI3.',
          'Carboxylic acid (R-COOH) làm đỏ quỳ tím, tác dụng kim loại trước H, base, muối carbonate (sủi bọt CO2) và phản ứng ester hóa với alcohol.',
        ],
        theory: [
          'Nhóm carbonyl (C=O) phân cực về phía oxygen nên aldehyde và ketone tham gia phản ứng cộng (H2, HCN). Aldehyde dễ bị oxi hóa bởi thuốc thử Tollens hoặc Cu(OH)2 đun nóng (tạo kết tủa đỏ gạch Cu2O).',
          'Carboxylic acid có nhiệt độ sôi cao hơn cả alcohol cùng khối lượng phân tử nhờ tạo liên kết hydrogen dạng dimer rất bền giữa các phân tử acid.',
          'Phản ứng ester hóa giữa carboxylic acid và alcohol là phản ứng thuận nghịch, cần xúc tác H2SO4 đặc và đun nóng.',
        ],
        keyEquations: [
          'CH3CHO + 2[Ag(NH3)2]OH ->(t°) CH3COONH4 + 2Ag↓ + 3NH3 + H2O',
          'CH3COOH + C2H5OH <->(H2SO4 đặc, t°) CH3COOC2H5 + H2O',
          '2CH3COOH + CaCO3 -> (CH3COO)2Ca + CO2↑ + H2O',
        ],
        mindmap: [
          { branch: 'Carbonyl', items: ['Aldehyde: tráng bạc (Tollens), ↓ đỏ gạch Cu2O', 'Ketone: không tráng bạc', 'Nhóm CH3-CO-: phản ứng iodoform (↓ vàng CHI3)'] },
          { branch: 'Carboxylic acid', items: ['Acid yếu: quỳ hóa đỏ, + CaCO3 -> CO2↑', 'Ester hóa với alcohol (H2SO4 đặc, t°)'] },
        ],
        videoSummary: 'Thí nghiệm phản ứng tráng gương với dung dịch ethanal và phản ứng của acetic acid với baking soda NaHCO3.',
        examples: [
          {
            title: 'Ví dụ: Phân biệt propanal, propanone và propanoic acid',
            problem: 'Nêu cách nhận biết 3 chất lỏng: CH3CH2CHO, CH3COCH3, CH3CH2COOH.',
            solution: '1. Dùng quỳ tím (hoặc Na2CO3): CH3CH2COOH làm quỳ hóa đỏ (hoặc sủi bọt khí CO2).\n2. Dùng thuốc thử Tollens (đun nóng): CH3CH2CHO tạo lớp bạc sáng bóng bám thành ống nghiệm; CH3COCH3 không hiện tượng.',
          },
        ],
        practiceExercises: [
          'Cho 0,1 mol HCHO tác dụng hoàn toàn với lượng dư thuốc thử Tollens. Tính khối lượng kết tủa Ag thu được.',
        ],
        quiz: [
          {
            id: 'q11-7-1',
            question: 'Khi cho 0,1 mol HCHO phản ứng hoàn toàn với lượng dư AgNO3/NH3 thu được bao nhiêu mol Ag?',
            options: ['0,1 mol', '0,2 mol', '0,4 mol', '0,3 mol'],
            correctIndex: 2,
            explanation: 'HCHO có 2 nguyên tử H gắn trực tiếp vào C=O nên 1 mol HCHO tạo 4 mol Ag -> 0,1 mol tạo 0,4 mol Ag.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // HÓA HỌC LỚP 12 (8 CHƯƠNG CHUẨN GDPT 2018)
  // =========================================================================
  {
    id: 'g12-c1',
    grade: 12,
    order: 1,
    title: 'Chương 1: Ester – Lipid',
    summary: 'Cấu tạo, danh pháp ester, phản ứng xà phòng hóa, chất béo (triglyceride), xà phòng và chất giặt rửa tổng hợp.',
    lessons: [
      {
        id: 'g12-c1-l1',
        grade: 12,
        chapterId: 'g12-c1',
        title: 'Bài 1: Ester, Chất béo (Lipid) và Xà phòng',
        textbook: 'all',
        durationMinutes: 30,
        objectives: [
          'Gọi tên đúng các ester (tên gốc R\' + tên gốc acid đuôi -ate) và chất béo phổ biến.',
          'Phân biệt phản ứng thủy phân ester trong môi trường acid (thuận nghịch) và kiềm (xà phòng hóa, một chiều).',
          'Giải thích cơ chế giặt rửa của xà phòng và sự khác biệt với chất giặt rửa tổng hợp trong nước cứng.',
        ],
        keyPoints: [
          'Ester no, đơn chức, mạch hở: CnH2nO2 (n ≥ 2). Không có liên kết hydrogen giữa các phân tử nên nhiệt độ sôi thấp hơn acid và alcohol cùng M.',
          'Chất béo là triester của glycerol với acid béo (palmitic C15H31COOH, stearic C17H35COOH, oleic C17H33COOH, linoleic C17H31COOH).',
          'Xà phòng mất tác dụng trong nước cứng vì tạo kết tủa muối Ca^2+/Mg^2+ của acid béo; chất giặt rửa tổng hợp không bị kết tủa.',
        ],
        theory: [
          'Thủy phân ester trong môi trường kiềm (NaOH, KOH đun nóng) là phản ứng một chiều (phản ứng xà phòng hóa), tạo muối carboxylate và alcohol (lưu ý các trường hợp đặc biệt như ester của phenol tạo 2 muối + H2O, vinyl ester tạo aldehyde).',
          'Phân tử xà phòng (RCOONa) gồm 2 phần: đầu ưa nước (-COO-) và đuôi kị nước (gốc hydrocarbon dài) giúp phân tán vết dầu mỡ thành hạt nhỏ lơ lửng trong nước.',
        ],
        keyEquations: [
          'CH3COOC2H5 + NaOH ->(t°) CH3COONa + C2H5OH',
          '(C17H35COO)3C3H5 + 3NaOH ->(t°) 3C17H35COONa + C3H5(OH)3',
          'C17H33COOH (oleic, 1 nối đôi C=C) + H2 ->(Ni, t°) C17H35COOH (stearic)',
        ],
        mindmap: [
          { branch: 'Ester RCOOR\'', items: ['Mùi thơm hoa quả (isoamyl acetate: chuối chín)', 'Thủy phân H+: thuận nghịch', 'Thủy phân OH-: một chiều (xà phòng hóa)'] },
          { branch: 'Chất béo & Xà phòng', items: ['Dầu thực vật: gốc không no (lỏng)', 'Mỡ động vật: gốc no (rắn)', 'Đầu ưa nước + đuôi kị nước'] },
        ],
        videoSummary: 'Mô phỏng thí nghiệm điều chế ethyl acetate (mùi thơm dễ chịu, nổi trên mặt nước) và cơ chế micelle của xà phòng.',
        examples: [
          {
            title: 'Ví dụ: Bài toán xà phòng hóa ester đơn chức',
            problem: 'Đun nóng 8,8 gam ethyl acetate (CH3COOC2H5, M=88) với dung dịch NaOH vừa đủ. Tính khối lượng muối CH3COONa thu được.',
            solution: 'n(CH3COOC2H5) = 8,8 / 88 = 0,1 mol.\nTheo phương trình: n(CH3COONa) = n(ester) = 0,1 mol.\n=> m(CH3COONa) = 0,1 × 82 = 8,2 gam.',
          },
        ],
        practiceExercises: [
          'Viết công thức cấu tạo và gọi tên các đồng phân ester có công thức phân tử C4H8O2.',
        ],
        quiz: [
          {
            id: 'q12-1-1',
            question: 'Tên gọi đúng theo danh pháp IUPAC của ester HCOOC2H5 là:',
            options: ['Methyl formate', 'Ethyl formate', 'Ethyl acetate', 'Methyl acetate'],
            correctIndex: 1,
            explanation: 'Gốc R\' là -C2H5 (ethyl), gốc acid HCOO- là formate (methanoate) -> Ethyl formate.',
          },
        ],
      },
    ],
  },
  {
    id: 'g12-c2',
    grade: 12,
    order: 2,
    title: 'Chương 2: Carbohydrate',
    summary: 'Monosaccharide (Glucose, Fructose), Disaccharide (Saccharose, Maltose) và Polysaccharide (Tinh bột, Cellulose).',
    lessons: [
      {
        id: 'g12-c2-l1',
        grade: 12,
        chapterId: 'g12-c2',
        title: 'Bài 2: Glucose, Fructose, Saccharose, Tinh bột và Cellulose',
        textbook: 'all',
        durationMinutes: 30,
        objectives: [
          'Phân biệt cấu trúc và tính chất hóa học đặc trưng của 3 nhóm carbohydrate.',
          'Giải thích được vì sao fructose không có nhóm -CHO nhưng vẫn tham gia phản ứng tráng bạc trong môi trường kiềm.',
        ],
        keyPoints: [
          'Hòa tan Cu(OH)2 tạo dung dịch xanh lam ở nhiệt độ thường: Glucose, Fructose, Saccharose, Maltose.',
          'Tráng bạc với thuốc thử Tollens: Glucose, Fructose, Maltose (Saccharose, tinh bột, cellulose KHÔNG tráng bạc).',
          'Làm mất màu nước bromine: Glucose, Maltose (Fructose KHÔNG làm mất màu nước Br2 -> dùng phân biệt glucose và fructose!).',
          'Hồ tinh bột + dung dịch I2 -> màu xanh tím đặc trưng.',
        ],
        theory: [
          'Glucose (C6H12O6) tồn tại chủ yếu ở dạng mạch vòng 6 cạnh (α- và β-glucose) và một phần nhỏ dạng mạch hở chứa 5 nhóm -OH kề nhau + 1 nhóm -CHO.',
          'Saccharose (C12H22O11) cấu tạo từ 1 gốc α-glucose và 1 gốc β-fructose qua liên kết α-1,2-glycoside nên không còn nhóm -OH hemiacetal -> không mở vòng -> không tráng bạc.',
          'Tinh bột gồm amylose (mạch không phân nhánh, xoắn lò xo) và amylopectin (mạch phân nhánh). Cellulose cấu tạo từ các gốc β-glucose không phân nhánh, mỗi gốc có 3 nhóm -OH tự do: [C6H7O2(OH)3]n.',
        ],
        keyEquations: [
          'C6H12O6 ->(enzyme) 2C2H5OH + 2CO2↑',
          'C12H22O11 + H2O ->(H+, t°) C6H12O6 (glucose) + C6H12O6 (fructose)',
          '[C6H7O2(OH)3]n + 3nHNO3 ->(H2SO4 đặc) [C6H7O2(ONO2)3]n + 3nH2O',
        ],
        mindmap: [
          { branch: 'Monosaccharide', items: ['Glucose: tráng bạc, mất màu Br2, + Cu(OH)2', 'Fructose: tráng bạc (chuyển hóa trong OH-), KHÔNG mất màu Br2'] },
          { branch: 'Disaccharide', items: ['Saccharose: + Cu(OH)2 xanh lam, thủy phân -> Glu + Fru', 'Maltose: còn -OH hemiacetal -> tráng bạc'] },
          { branch: 'Polysaccharide', items: ['Tinh bột: + I2 xanh tím', 'Cellulose: 3 nhóm -OH/gốc, sản xuất giấy & tơ'] },
        ],
        videoSummary: 'Trực quan hóa phản ứng phân biệt glucose và saccharose với thuốc thử Tollens và thí nghiệm tinh bột gặp iodine.',
        examples: [
          {
            title: 'Ví dụ: Hiệu suất phản ứng lên men rượu từ glucose',
            problem: 'Lên men 360 gam glucose với hiệu suất 80%. Tính khối lượng ethanol thu được.',
            solution: 'n(glucose) = 360 / 180 = 2 mol.\nTheo PT: n(C2H5OH) lý thuyết = 2 × 2 = 4 mol.\nVới H = 80%: n(C2H5OH) thực tế = 4 × 0,8 = 3,2 mol => m = 3,2 × 46 = 147,2 gam.',
          },
        ],
        practiceExercises: [
          'Nêu cách phân biệt 4 dung dịch: glucose, fructose, saccharose và hồ tinh bột.',
        ],
        quiz: [
          {
            id: 'q12-2-1',
            question: 'Thuốc thử duy nhất dùng để phân biệt dung dịch glucose và dung dịch fructose là:',
            options: ['Thuốc thử Tollens', 'Cu(OH)2/OH- ở nhiệt độ thường', 'Nước bromine (Br2)', 'Dung dịch NaOH'],
            correctIndex: 2,
            explanation: 'Glucose có nhóm -CHO nên làm mất màu nước bromine; fructose không phản ứng với nước bromine.',
          },
        ],
      },
    ],
  },
  {
    id: 'g12-c3',
    grade: 12,
    order: 3,
    title: 'Chương 3: Hợp chất chứa nitrogen',
    summary: 'Amine (Aniline, Methylamine), Amino acid (tính lưỡng tính, điện di), Peptide (phản ứng màu biuret) và Protein – Enzyme.',
    lessons: [
      {
        id: 'g12-c3-l1',
        grade: 12,
        chapterId: 'g12-c3',
        title: 'Bài 3: Amine, Amino acid, Peptide và Protein',
        textbook: 'all',
        durationMinutes: 30,
        objectives: [
          'So sánh lực base của alkylamine, NH3 và arylamine (aniline).',
          'Giải thích tính lưỡng tính và sự di chuyển trong điện trường (điện di) của amino acid theo pH.',
          'Nhận biết phản ứng màu biuret của peptide từ tripeptide trở lên và protein.',
        ],
        keyPoints: [
          'Lực base: (CH3)2NH > CH3NH2 > NH3 > C6H5NH2 (Aniline không làm đổi màu quỳ tím, tạo kết tủa trắng với nước Br2).',
          'Amino acid (H2N-R-COOH) tồn tại chủ yếu ở dạng ion lưỡng cực +H3N-R-COO- nên là chất rắn kết tinh, dễ tan trong nước, nhiệt độ nóng chảy cao.',
          'Phản ứng màu biuret (với Cu(OH)2/OH- tạo màu tím đặc trưng): xảy ra với peptide có từ 2 liên kết peptide trở lên (tripeptide trở lên) và protein (dipeptide KHÔNG có phản ứng này).',
        ],
        theory: [
          'Các amino acid quen thuộc cần nhớ khối lượng mol: Glycine (Gly, M=75, trung tính), Alanine (Ala, M=89, trung tính), Valine (Val, M=117, trung tính), Lysine (Lys, M=146, 2 nhóm -NH2 -> quỳ hóa xanh), Glutamic acid (Glu, M=147, 2 nhóm -COOH -> quỳ hóa đỏ).',
          'Protein bị đông tụ dưới tác dụng của nhiệt độ, acid mạnh, base mạnh hoặc muối kim loại nặng (ví dụ luộc trứng, nấu riêu cua).',
        ],
        keyEquations: [
          'C6H5NH2 + 3Br2 -> C6H2Br3NH2↓ (trắng) + 3HBr',
          'H2N-CH2-COOH + HCl -> ClH3N-CH2-COOH',
          'H2N-CH2-COOH + NaOH -> H2N-CH2-COONa + H2O',
        ],
        mindmap: [
          { branch: 'Amine', items: ['Alkylamine: quỳ hóa xanh', 'Aniline: không đổi màu quỳ, + Br2 -> ↓ trắng'] },
          { branch: 'Amino acid', items: ['Ion lưỡng cực, tính lưỡng tính', 'Gly (75), Ala (89), Val (117), Lys (146, xanh), Glu (147, đỏ)'] },
          { branch: 'Peptide & Protein', items: ['Tripeptide trở lên + Cu(OH)2 -> màu tím (biuret)', 'Thủy phân hoàn toàn -> α-amino acid'] },
        ],
        videoSummary: 'Thí nghiệm phản ứng màu biuret của lòng trắng trứng với Cu(OH)2 và cơ chế điện di phân tách Gly, Lys, Glu ở pH = 6.',
        examples: [
          {
            title: 'Ví dụ: Điện di hỗn hợp Gly, Lys, Glu ở pH = 6',
            problem: 'Đặt hỗn hợp dung dịch Glycine (pI ≈ 6,0), Lysine (pI ≈ 9,7) và Glutamic acid (pI ≈ 3,2) vào giữa bản điện di ở pH = 6,0. Mỗi amino acid dịch chuyển về cực nào?',
            solution: '- Glycine (pI = 6 = pH): tồn tại dạng ion lưỡng cực trung hòa -> hầu như đứng yên ở vạch xuất phát.\n- Lysine (pI > pH): nhận thêm H+ thành cation (+) -> dịch chuyển về cực âm (cathode).\n- Glutamic acid (pI < pH): nhường H+ thành anion (-) -> dịch chuyển về cực dương (anode).',
          },
        ],
        practiceExercises: [
          'Cho 15 gam glycine tác dụng vừa đủ với dung dịch NaOH. Tính khối lượng muối thu được.',
        ],
        quiz: [
          {
            id: 'q12-3-1',
            question: 'Peptide nào sau đây KHÔNG có phản ứng màu biuret với Cu(OH)2 trong môi trường kiềm?',
            options: ['Gly-Ala', 'Gly-Ala-Val', 'Ala-Gly-Ala-Val', 'Albumin (lòng trắng trứng)'],
            correctIndex: 0,
            explanation: 'Gly-Ala là dipeptide chỉ có 1 liên kết peptide nên không cho phản ứng màu biuret.',
          },
        ],
      },
    ],
  },
  {
    id: 'g12-c4',
    grade: 12,
    order: 4,
    title: 'Chương 4: Polymer',
    summary: 'Phân loại polymer, phản ứng trùng hợp – trùng ngưng, chất dẻo, vật liệu composite, tơ, cao su và keo dán.',
    lessons: [
      {
        id: 'g12-c4-l1',
        grade: 12,
        chapterId: 'g12-c4',
        title: 'Bài 4: Đại cương polymer và vật liệu polymer',
        textbook: 'all',
        durationMinutes: 25,
        objectives: [
          'Phân biệt chính xác polymer điều chế bằng trùng hợp và trùng ngưng.',
          'Nêu được cấu tạo, tính chất và ứng dụng của PE, PP, PVC, nylon-6,6, tơ nitron, cao su buna và cao su thiên nhiên.',
        ],
        keyPoints: [
          'Trùng hợp: Monomer có liên kết bội (C=C) hoặc vòng kém bền (ví dụ PE, PP, PVC, PS, PMMA, cao su buna, tơ olon/nitron).',
          'Trùng ngưng: Monomer có ít nhất 2 nhóm chức phản ứng được với nhau và giải phóng phân tử nhỏ như H2O (ví dụ nylon-6,6, tơ lapsan/PET, nhựa phenol-formaldehyde).',
          'Tơ bán tổng hợp (nhân tạo): Tơ visco, tơ cellulose acetate (chế hóa từ cellulose thiên nhiên).',
        ],
        theory: [
          'Hầu hết polymer là chất rắn không bay hơi, không có nhiệt độ nóng chảy xác định (nóng chảy trong khoảng nhiệt độ rộng), không tan trong nước và các dung môi thông thường.',
          'Cao su thiên nhiên là polymer của isoprene (cis-polyisoprene). Quá trình lưu hóa cao su (đun với lưu huỳnh) tạo cầu nối disulfide -S-S- chuyển sang cấu trúc mạng không gian, giúp cao su đàn hồi tốt, chịu nhiệt và bền cơ học hơn.',
        ],
        keyEquations: [
          'nCH2=CH-Cl ->(t°, p, xt) (-CH2-CHCl-)n  (PVC)',
          'nH2N-(CH2)6-NH2 + nHOOC-(CH2)4-COOH -> (-NH-(CH2)6-NH-CO-(CH2)4-CO-)n + 2nH2O  (Nylon-6,6)',
        ],
        mindmap: [
          { branch: 'Điều chế', items: ['Trùng hợp: PE, PVC, PS, PMMA, Olon, Cao su buna', 'Trùng ngưng: Nylon-6,6, PET (lapsan), PPF'] },
          { branch: '4 Loại vật liệu', items: ['Chất dẻo & Composite', 'Tơ (tự nhiên, bán tổng hợp, tổng hợp)', 'Cao su (lưu hóa tạo mạng không gian)', 'Keo dán (epoxy, nhựa vá săm)'] },
        ],
        videoSummary: 'Khám phá quy trình tái chế nhựa theo mã nhận diện (PET 1, HDPE 2, PVC 3, PP 5) và giải pháp giảm thiểu rác thải nhựa.',
        examples: [
          {
            title: 'Ví dụ: Tính hệ số polymer hóa (n)',
            problem: 'Một đoạn mạch PVC (-CH2-CHCl-)n có phân tử khối trung bình là 62500 amu. Tính hệ số polymer hóa n.',
            solution: 'M(mắt xích C2H3Cl) = 24 + 3 + 35,5 = 62,5.\n=> n = 62500 / 62,5 = 1000 mắt xích.',
          },
        ],
        practiceExercises: [
          'Phân loại các tơ sau thành tơ thiên nhiên, tơ bán tổng hợp và tơ tổng hợp: tơ tằm, tơ visco, tơ nylon-6,6, tơ nitron, bông.',
        ],
        quiz: [
          {
            id: 'q12-4-1',
            question: 'Polymer nào sau đây được điều chế bằng phản ứng trùng ngưng?',
            options: ['Polyethylene (PE)', 'Poly(vinyl chloride) (PVC)', 'Nylon-6,6', 'Poly(methyl methacrylate)'],
            correctIndex: 2,
            explanation: 'Nylon-6,6 được tổng hợp bằng phản ứng trùng ngưng giữa hexamethylenediamine và adipic acid.',
          },
        ],
      },
    ],
  },
  {
    id: 'g12-c5',
    grade: 12,
    order: 5,
    title: 'Chương 5: Pin điện và điện phân',
    summary: 'Cặp oxi hóa – khử, thế điện cực chuẩn E°, sức điện động pin Galvani và quá trình điện phân nóng chảy – dung dịch.',
    lessons: [
      {
        id: 'g12-c5-l1',
        grade: 12,
        chapterId: 'g12-c5',
        title: 'Bài 5: Thế điện cực chuẩn, Pin điện hóa Galvani và Điện phân',
        textbook: 'all',
        durationMinutes: 35,
        objectives: [
          'Sử dụng bảng thế điện cực chuẩn E° so sánh tính oxi hóa/khử và dự đoán chiều phản ứng (quy tắc α).',
          'Tính được sức điện động chuẩn của pin: E°_pin = E°_cathode - E°_anode.',
          'Viết được bán phản ứng xảy ra tại anode (+) và cathode (-) trong quá trình điện phân.',
        ],
        keyPoints: [
          'Trong pin điện hóa (tự phát): Anode (-) là cực có E° nhỏ hơn (xảy ra sự oxi hóa); Cathode (+) là cực có E° lớn hơn (xảy ra sự khử).',
          'E°_pin = E°_cathode - E°_anode > 0. Electron đi từ Anode (-) sang Cathode (+) qua dây dẫn ngoài.',
          'Trong điện phân (cưỡng bức): Cathode (-) hút cation (xảy ra sự khử); Anode (+) hút anion (xảy ra sự oxi hóa). Luôn nhớ: "Anode oxi hóa – Cathode khử" đúng cho CẢ pin và điện phân!',
        ],
        theory: [
          'Xét pin Galvani Zn–Cu: E°(Zn^2+/Zn) = -0,762 V; E°(Cu^2+/Cu) = +0,340 V.\n- Tại Anode (-): Zn -> Zn^2+ + 2e (thanh Zn tan dần).\n- Tại Cathode (+): Cu^2+ + 2e -> Cu (Cu bám thêm lên điện cực).\n- Sức điện động chuẩn: E°_pin = 0,340 - (-0,762) = 1,102 V.',
          'Định luật Faraday trong điện phân: m = (A · I · t) / (n · F), trong đó F = 96500 C/mol, I là cường độ dòng điện (A), t là thời gian (giây).',
        ],
        keyEquations: [
          'E°_pin = E°(cathode) - E°(anode)',
          'Pin Zn-Cu: Zn + Cu^2+ -> Zn^2+ + Cu   (E°_pin = 1,102 V)',
          'Điện phân dd CuSO4 (điện cực trơ): 2CuSO4 + 2H2O ->(đpdd) 2Cu + O2↑ + 2H2SO4',
        ],
        mindmap: [
          { branch: 'Pin điện Galvani', items: ['Anode (-): E° nhỏ hơn, bị oxi hóa', 'Cathode (+): E° lớn hơn, bị khử', 'Cầu muối cân bằng điện tích ion'] },
          { branch: 'Điện phân', items: ['Cathode (-): khử cation có E° lớn nhất trước', 'Anode (+): oxi hóa Cl-, Br-, I- trước H2O (SO4^2-, NO3- không bị điện phân)'] },
        ],
        videoSummary: 'Mô phỏng hoạt động của pin Galvani Zn-Cu (đo 1,10 V) và điện phân dung dịch CuSO4 với điện cực graphite.',
        examples: [
          {
            title: 'Ví dụ: Tính sức điện động chuẩn của pin Fe–Ag',
            problem: 'Cho E°(Fe^2+/Fe) = -0,44 V và E°(Ag+/Ag) = +0,80 V. Xác định anode, cathode và tính E°_pin(Fe-Ag).',
            solution: 'Vì -0,44 < +0,80 nên thanh Fe là Anode (-), thanh Ag là Cathode (+).\nE°_pin = E°(Ag+/Ag) - E°(Fe^2+/Fe) = 0,80 - (-0,44) = 1,24 V.',
          },
        ],
        practiceExercises: [
          'Điện phân dung dịch CuSO4 với điện cực trơ, cường độ dòng điện I = 5A trong thời gian 1930 giây. Tính khối lượng Cu thu được ở cathode.',
        ],
        quiz: [
          {
            id: 'q12-5-1',
            question: 'Trong pin điện hóa Zn – Cu, quá trình xảy ra ở cực âm (anode) là:',
            options: ['Zn -> Zn^2+ + 2e', 'Zn^2+ + 2e -> Zn', 'Cu -> Cu^2+ + 2e', 'Cu^2+ + 2e -> Cu'],
            correctIndex: 0,
            explanation: 'Cực âm (anode) của pin Zn-Cu là thanh kẽm, xảy ra quá trình oxi hóa Zn -> Zn^2+ + 2e.',
          },
        ],
      },
    ],
  },
  {
    id: 'g12-c6',
    grade: 12,
    order: 6,
    title: 'Chương 6: Đại cương về kim loại',
    summary: 'Cấu tạo tinh thể, tính chất vật lí – hóa học chung, tách kim loại (nhiệt luyện, thủy luyện, điện phân), hợp kim và ăn mòn kim loại.',
    lessons: [
      {
        id: 'g12-c6-l1',
        grade: 12,
        chapterId: 'g12-c6',
        title: 'Bài 6: Tính chất kim loại, Tách kim loại và Ăn mòn điện hóa',
        textbook: 'all',
        durationMinutes: 30,
        objectives: [
          'Giải thích 4 tính chất vật lí chung của kim loại (dẻo, dẫn điện, dẫn nhiệt, ánh kim) đều do electron tự do gây ra.',
          'Chọn đúng phương pháp tách kim loại phù hợp (điện phân nóng chảy, nhiệt luyện, thủy luyện).',
          'Phân biệt ăn mòn hóa học và ăn mòn điện hóa; đề xuất biện pháp chống ăn mòn.',
        ],
        keyPoints: [
          'Dẫn điện tốt nhất: Ag > Cu > Au > Al > Fe; Cứng nhất: Cr; Nhẹ nhất: Li; Nóng chảy cao nhất: W; Thấp nhất: Hg (lỏng).',
          'Tách kim loại: Trước và gồm Al -> Điện phân nóng chảy; Sau Al (Zn, Fe, Cu...) -> Nhiệt luyện (CO, H2, C) hoặc Thủy luyện / Điện phân dung dịch.',
          '3 điều kiện ăn mòn điện hóa: (1) Hai điện cực khác bản chất; (2) Tiếp xúc trực tiếp hoặc qua dây dẫn; (3) Cùng tiếp xúc dung dịch chất điện li.',
        ],
        theory: [
          'Tính chất hóa học đặc trưng của kim loại là tính khử: M -> M^n+ + ne.',
          'Bảo vệ vỏ tàu biển bằng thép (chủ yếu là Fe) khỏi ăn mòn điện hóa bằng phương pháp điện hóa: gắn các tấm kẽm (Zn) ở phần chìm dưới nước biển. Zn có tính khử mạnh hơn Fe đóng vai trò cực âm (anode hy sinh) bị ăn mòn thay cho vỏ thép.',
        ],
        keyEquations: [
          '2Al2O3 ->(đpnc, criolit) 4Al + 3O2↑',
          'Fe2O3 + 3CO ->(t°) 2Fe + 3CO2',
          'Fe + CuSO4 -> FeSO4 + Cu (Thủy luyện)',
        ],
        mindmap: [
          { branch: 'Tách kim loại', items: ['K..Al: Điện phân nóng chảy', 'Zn..Cu: Nhiệt luyện (CO/C/H2)', 'Kim loại yếu (Cu, Ag): Thủy luyện / đpdd'] },
          { branch: 'Ăn mòn kim loại', items: ['Ăn mòn hóa học: không phát sinh dòng điện', 'Ăn mòn điện hóa: có dòng electron, tốc độ nhanh', 'Chống ăn mòn: sơn phủ, mạ, gắn Zn hy sinh'] },
        ],
        videoSummary: 'Minh họa cơ chế ăn mòn điện hóa khi thả lá Zn vào H2SO4 loãng rồi nhỏ vài giọt CuSO4.',
        examples: [
          {
            title: 'Ví dụ: Nhận diện ăn mòn điện hóa',
            problem: 'Thả một miếng hợp kim Fe-C (gang) vào không khí ẩm. Hiện tượng gì xảy ra và cực nào bị ăn mòn?',
            solution: 'Xảy ra ăn mòn điện hóa vì thỏa mãn cả 3 điều kiện (Fe và C tiếp xúc trực tiếp, cùng tiếp xúc lớp màng nước ẩm có hòa tan O2, CO2). Fe có tính khử mạnh hơn đóng vai trò anode (-) bị oxi hóa (gỉ sắt).',
          },
        ],
        practiceExercises: [
          'Vì sao khi sản xuất nhôm bằng điện phân nóng chảy Al2O3 người ta phải thêm criolit (Na3AlF6)?',
        ],
        quiz: [
          {
            id: 'q12-6-1',
            question: 'Phương pháp duy nhất để điều chế kim loại Na, Mg, Al trong công nghiệp là:',
            options: ['Nhiệt luyện', 'Thủy luyện', 'Điện phân dung dịch', 'Điện phân nóng chảy'],
            correctIndex: 3,
            explanation: 'Các kim loại hoạt động mạnh (nhóm IA, IIA, Al) có ion rất khó bị khử trong nước nên phải điện phân nóng chảy.',
          },
        ],
      },
    ],
  },
  {
    id: 'g12-c7',
    grade: 12,
    order: 7,
    title: 'Chương 7: Nguyên tố nhóm IA và IIA',
    summary: 'Kim loại kiềm (Na, K), NaOH, NaHCO3, Na2CO3 (quy trình Solvay), kim loại kiềm thổ (Ca, Mg) và nước cứng.',
    lessons: [
      {
        id: 'g12-c7-l1',
        grade: 12,
        chapterId: 'g12-c7',
        title: 'Bài 7: Kim loại nhóm IA, IIA và làm mềm nước cứng',
        textbook: 'all',
        durationMinutes: 25,
        objectives: [
          'Nêu được màu ngọn lửa đặc trưng của kim loại nhóm IA, IIA và ứng dụng của NaHCO3, Na2CO3.',
          'Phân loại 3 loại nước cứng và lựa chọn hóa chất làm mềm nước cứng phù hợp.',
        ],
        keyPoints: [
          'Màu ngọn lửa: Li (đỏ tía), Na (vàng), K (tím nhạt), Ca (đỏ cam), Ba (lục vàng).',
          'Nước cứng chứa nhiều ion Ca^2+ và Mg^2+: Cứng tạm thời (HCO3-), Cứng vĩnh cửu (Cl-, SO4^2-), Cứng toàn phần.',
          'Na2CO3 và Na3PO4 làm mềm được MỌI loại nước cứng (kết tủa Ca^2+, Mg^2+). Đun sôi chỉ làm mềm nước cứng tạm thời.',
        ],
        theory: [
          'Kim loại kiềm (nhóm IA: Li, Na, K...) có 1 electron lớp ngoài cùng (ns^1), là những kim loại có tính khử mạnh nhất, mềm, nhẹ, phản ứng mãnh liệt với nước ở nhiệt độ thường nên phải bảo quản ngập trong dầu hỏa.',
          'Quy trình Solvay sản xuất soda (Na2CO3) từ nguyên liệu rẻ tiền là đá vôi (CaCO3), muối ăn (NaCl) và ammonia (NH3). NaHCO3 (baking soda) có tính lưỡng tính, dùng làm bột nở, thuốc giảm đau dạ dày do dư acid HCl.',
        ],
        keyEquations: [
          '2Na + 2H2O -> 2NaOH + H2↑',
          'Ca(HCO3)2 ->(t°) CaCO3↓ + CO2↑ + H2O',
          'Ca^2+ + CO3^2- -> CaCO3↓  (Làm mềm nước cứng)',
        ],
        mindmap: [
          { branch: 'Nhóm IA', items: ['Màu ngọn lửa: Na vàng, K tím', 'NaHCO3: lưỡng tính, chữa đau dạ dày', 'Na2CO3: sản xuất thủy tinh, làm mềm nước cứng'] },
          { branch: 'Nhóm IIA & Nước cứng', items: ['Nước cứng tạm thời (HCO3-): đun sôi / Ca(OH)2 vừa đủ', 'Nước cứng vĩnh cửu: Na2CO3, Na3PO4, trao đổi ion'] },
        ],
        videoSummary: 'Thí nghiệm thử màu ngọn lửa muối Na+, K+, Ca2+, Ba2+ và mô phỏng làm mềm nước cứng bằng Na2CO3.',
        examples: [
          {
            title: 'Ví dụ: Chọn chất làm mềm nước cứng vĩnh cửu',
            problem: 'Một mẫu nước chứa các ion Ca^2+, Mg^2+, Cl-, SO4^2-. Hóa chất nào sau đây làm mềm được mẫu nước trên: HCl, Na2CO3, NaCl, Ca(OH)2?',
            solution: 'Đây là nước cứng vĩnh cửu. Chỉ có Na2CO3 cung cấp ion CO3^2- kết tủa được Ca^2+ (CaCO3↓) và Mg^2+ (MgCO3↓), làm giảm nồng độ Ca^2+/Mg^2+.',
          },
        ],
        practiceExercises: [
          'Viết phương trình chứng minh NaHCO3 là chất lưỡng tính khi tác dụng với HCl và NaOH.',
        ],
        quiz: [
          {
            id: 'q12-7-1',
            question: 'Hóa chất nào sau đây làm mềm được cả nước cứng tạm thời và nước cứng vĩnh cửu?',
            options: ['HCl', 'Na2CO3', 'Ca(OH)2', 'KNO3'],
            correctIndex: 1,
            explanation: 'Ion CO3^2- trong Na2CO3 tạo kết tủa CaCO3 và MgCO3 với mọi loại nước cứng.',
          },
        ],
      },
    ],
  },
  {
    id: 'g12-c8',
    grade: 12,
    order: 8,
    title: 'Chương 8: Kim loại chuyển tiếp và phức chất',
    summary: 'Kim loại chuyển tiếp dãy thứ nhất (Sc -> Cu), số oxi hóa đa dạng, chuẩn độ Fe^2+ bằng KMnO4 và cấu tạo phức chất.',
    lessons: [
      {
        id: 'g12-c8-l1',
        grade: 12,
        chapterId: 'g12-c8',
        title: 'Bài 8: Kim loại chuyển tiếp dãy thứ nhất và Phức chất',
        textbook: 'all',
        durationMinutes: 30,
        objectives: [
          'Nêu được đặc điểm cấu hình electron, tính chất vật lí và màu sắc dung dịch ion kim loại chuyển tiếp dãy thứ nhất.',
          'Xác định được nguyên tử trung tâm, phối tử, số phối trí và dạng hình học (tứ diện, vuông phẳng, bát diện) của phức chất đơn giản.',
        ],
        keyPoints: [
          'Kim loại chuyển tiếp dãy thứ nhất (Z = 21 đến 29: Sc -> Cu) có phân lớp 3d chưa bão hòa -> nhiều trạng thái oxi hóa, ion có màu sắc đặc trưng, có hoạt tính xúc tác.',
          'Phức chất gồm nguyên tử trung tâm (cation kim loại chuyển tiếp có AO trống) và phối tử (như H2O, NH3, Cl-, OH-, CN- có cặp e hóa trị riêng cho vào AO trống tạo liên kết cho – nhận).',
          'Dạng hình học phổ biến: [Cu(H2O)6]^2+ (bát diện, xanh lam), [Cu(NH3)4(H2O)2]^2+ (xanh thẫm), [PtCl2(NH3)2] (vuông phẳng, thuốc cisplatin), [CoCl4]^2- (tứ diện, xanh lam).',
        ],
        theory: [
          'Khi hòa tan CuSO4 khan (màu trắng) vào nước tạo phức aqua [Cu(H2O)6]^2+ màu xanh lam. Nhỏ từ từ NH3 vào dung dịch CuSO4 thấy xuất hiện kết tủa xanh nhạt Cu(OH)2, sau đó kết tủa tan tạo dung dịch phức màu xanh lam thẫm [Cu(NH3)4(H2O)2]^2+ (phản ứng thế phối tử).',
          'Trong sinh học, nhân heme của hemoglobin (vận chuyển O2 trong máu) là phức chất của ion Fe^2+, còn chlorophyll (diệp lục tố) là phức chất của Mg^2+.',
        ],
        keyEquations: [
          '[Cu(H2O)6]^2+ (xanh lam) + 4NH3 <-> [Cu(NH3)4(H2O)2]^2+ (xanh thẫm) + 4H2O',
          '5Fe^2+ + MnO4^- + 8H+ -> 5Fe^3+ + Mn^2+ + 4H2O (Chuẩn độ Fe^2+)',
        ],
        mindmap: [
          { branch: 'Kim loại chuyển tiếp dãy 1', items: ['Nhiệt độ nóng chảy, độ cứng, khối lượng riêng cao', 'Nhiều số oxi hóa (Fe +2/+3, Mn +2/+4/+7, Cr +3/+6)', 'Ion có màu: Cu2+ xanh lam, Fe3+ vàng nâu, MnO4- tím'] },
          { branch: 'Phức chất', items: ['Nguyên tử trung tâm + Phối tử (liên kết cho - nhận)', 'Tứ diện (số phối trí 4), Vuông phẳng (Pt2+), Bát diện (số phối trí 6)'] },
        ],
        videoSummary: 'Thí nghiệm phản ứng thế phối tử tạo phức [Cu(NH3)4(H2O)2]^2+ xanh lam thẫm và chuẩn độ FeSO4 bằng KMnO4.',
        examples: [
          {
            title: 'Ví dụ: Xác định nguyên tử trung tâm và phối tử trong [Fe(CN)6]^4-',
            problem: 'Xác định nguyên tử trung tâm, phối tử, số phối trí và số oxi hóa của Fe trong phức chất [Fe(CN)6]^4-.',
            solution: '- Nguyên tử trung tâm: Fe^2+ (vì x + 6×(-1) = -4 => x = +2).\n- Phối tử: CN- (cyanide).\n- Số phối trí: 6 (dạng hình học bát diện).',
          },
        ],
        practiceExercises: [
          'Mô tả hiện tượng khi nhỏ từ từ đến dư dung dịch NH3 vào ống nghiệm chứa dung dịch CuSO4 loãng.',
        ],
        quiz: [
          {
            id: 'q12-8-1',
            question: 'Phức chất [Co(NH3)6]^3+ có dạng hình học nào sau đây?',
            options: ['Đường thẳng', 'Tứ diện', 'Vuông phẳng', 'Bát diện'],
            correctIndex: 3,
            explanation: 'Nguyên tử trung tâm Co^3+ liên kết với 6 phối tử NH3 (số phối trí 6) nên có dạng hình học bát diện.',
          },
        ],
      },
    ],
  },
];

export function getChaptersByGrade(grade: GradeLevel): CurriculumChapter[] {
  return CURRICULUM_CHAPTERS.filter((c) => c.grade === grade);
}

export function getAllBuiltInLessons() {
  return CURRICULUM_CHAPTERS.flatMap((c) => c.lessons);
}
