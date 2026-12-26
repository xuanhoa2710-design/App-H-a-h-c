export interface PeriodicElement {
  z: number;
  symbol: string;
  name: string;
  mass: number;
  period: number;
  group: number; // 1..18
  family:
    | 'alkali'
    | 'alkaline'
    | 'transition'
    | 'post-transition'
    | 'metalloid'
    | 'nonmetal'
    | 'halogen'
    | 'noble';
  config: string;
  electronegativity: number | null;
  properties: string;
  applications: string;
}

export const FAMILY_LABELS: Record<PeriodicElement['family'], { label: string; color: string }> = {
  alkali: { label: 'Kim loại kiềm (IA)', color: 'bg-rose-100 text-rose-900 border-rose-300 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-800' },
  alkaline: { label: 'Kim loại kiềm thổ (IIA)', color: 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800' },
  transition: { label: 'Kim loại chuyển tiếp', color: 'bg-sky-100 text-sky-900 border-sky-300 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-800' },
  'post-transition': { label: 'Kim loại sau chuyển tiếp', color: 'bg-indigo-100 text-indigo-900 border-indigo-300 dark:bg-indigo-950/60 dark:text-indigo-200 dark:border-indigo-800' },
  metalloid: { label: 'Á kim', color: 'bg-teal-100 text-teal-900 border-teal-300 dark:bg-teal-950/60 dark:text-teal-200 dark:border-teal-800' },
  nonmetal: { label: 'Phi kim', color: 'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800' },
  halogen: { label: 'Halogen (VIIA)', color: 'bg-cyan-100 text-cyan-900 border-cyan-300 dark:bg-cyan-950/60 dark:text-cyan-200 dark:border-cyan-800' },
  noble: { label: 'Khí hiếm (VIIIA)', color: 'bg-slate-200 text-slate-900 border-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700' },
};

export const PERIODIC_ELEMENTS: PeriodicElement[] = [
  // Period 1
  { z: 1, symbol: 'H', name: 'Hydrogen', mass: 1.008, period: 1, group: 1, family: 'nonmetal', config: '1s^1', electronegativity: 2.2, properties: 'Khí không màu, nhẹ nhất, dễ cháy tạo H2O, vừa có tính khử vừa có tính oxi hóa.', applications: 'Nhiên liệu xanh (pin nhiên liệu), tổng hợp NH3, tinh chế dầu mỏ.' },
  { z: 2, symbol: 'He', name: 'Helium', mass: 4.003, period: 1, group: 18, family: 'noble', config: '1s^2', electronegativity: null, properties: 'Khí hiếm trơ về mặt hóa học, nhẹ thứ hai sau H2, không cháy.', applications: 'Bơm khinh khí cầu, làm lạnh nam châm siêu dẫn trong máy chụp MRI.' },
  // Period 2
  { z: 3, symbol: 'Li', name: 'Lithium', mass: 6.94, period: 2, group: 1, family: 'alkali', config: '[He] 2s^1', electronegativity: 0.98, properties: 'Kim loại nhẹ nhất, mềm, tính khử mạnh, cháy cho ngọn lửa màu đỏ tía.', applications: 'Chế tạo pin lithium-ion cho điện thoại, laptop, xe điện.' },
  { z: 4, symbol: 'Be', name: 'Beryllium', mass: 9.012, period: 2, group: 2, family: 'alkaline', config: '[He] 2s^2', electronegativity: 1.57, properties: 'Kim loại nhẹ, cứng, tạo hợp chất cộng hóa trị, Be(OH)2 lưỡng tính.', applications: 'Hợp kim hàng không vũ trụ, cửa sổ tia X.' },
  { z: 5, symbol: 'B', name: 'Boron', mass: 10.81, period: 2, group: 13, family: 'metalloid', config: '[He] 2s^2 2p^1', electronegativity: 2.04, properties: 'Á kim cứng, nhiệt độ nóng chảy cao.', applications: 'Thủy tinh borosilicate (dụng cụ thí nghiệm chịu nhiệt), phân bón vi lượng.' },
  { z: 6, symbol: 'C', name: 'Carbon', mass: 12.011, period: 2, group: 14, family: 'nonmetal', config: '[He] 2s^2 2p^2', electronegativity: 2.55, properties: 'Nền tảng hóa học hữu cơ; nhiều dạng thù hình (kim cương, than chì, fullerene).', applications: 'Nhiên liệu, lõi bút chì, sợi carbon siêu nhẹ, luyện thép.' },
  { z: 7, symbol: 'N', name: 'Nitrogen', mass: 14.007, period: 2, group: 15, family: 'nonmetal', config: '[He] 2s^2 2p^3', electronegativity: 3.04, properties: 'Chiếm ~78% không khí; liên kết ba N≡N rất bền nên trơ ở nhiệt độ thường.', applications: 'Sản xuất NH3, phân đạm, bảo quản thực phẩm và mẫu sinh học (N2 lỏng).' },
  { z: 8, symbol: 'O', name: 'Oxygen', mass: 15.999, period: 2, group: 16, family: 'nonmetal', config: '[He] 2s^2 2p^4', electronegativity: 3.44, properties: 'Khí duy trì sự sống và sự cháy, tính oxi hóa mạnh, chiếm ~21% không khí.', applications: 'Hô hấp y tế, luyện thép, hàn cắt kim loại, nhiên liệu tên lửa.' },
  { z: 9, symbol: 'F', name: 'Fluorine', mass: 18.998, period: 2, group: 17, family: 'halogen', config: '[He] 2s^2 2p^5', electronegativity: 3.98, properties: 'Phi kim mạnh nhất bảng tuần hoàn, độ âm điện cao nhất (3,98), luôn có số oxi hóa -1 trong hợp chất.', applications: 'Kem đánh răng (NaF chống sâu răng), sản xuất nhựa chống dính Teflon (PTFE).' },
  { z: 10, symbol: 'Ne', name: 'Neon', mass: 20.18, period: 2, group: 18, family: 'noble', config: '[He] 2s^2 2p^6', electronegativity: null, properties: 'Khí hiếm trơ, phát sáng đỏ cam khi phóng điện.', applications: 'Đèn bảng hiệu quảng cáo, laser khí He-Ne.' },
  // Period 3
  { z: 11, symbol: 'Na', name: 'Sodium', mass: 22.99, period: 3, group: 1, family: 'alkali', config: '[Ne] 3s^1', electronegativity: 0.93, properties: 'Kim loại kiềm mềm, phản ứng mãnh liệt với H2O, ngọn lửa màu vàng đặc trưng.', applications: 'Điều chế NaOH, Na2CO3, đèn hơi natri chiếu sáng đường phố.' },
  { z: 12, symbol: 'Mg', name: 'Magnesium', mass: 24.305, period: 3, group: 2, family: 'alkaline', config: '[Ne] 3s^2', electronegativity: 1.31, properties: 'Kim loại nhẹ, cháy sáng chói trong không khí tạo MgO.', applications: 'Hợp kim siêu nhẹ chế tạo máy bay, pháo sáng, trung tâm phân tử diệp lục.' },
  { z: 13, symbol: 'Al', name: 'Aluminium', mass: 26.982, period: 3, group: 13, family: 'post-transition', config: '[Ne] 3s^2 3p^1', electronegativity: 1.61, properties: 'Kim loại nhẹ, bền trong không khí nhờ màng Al2O3; tan trong cả acid và kiềm.', applications: 'Vỏ máy bay, dây dẫn điện, khung cửa, vật liệu xây dựng.' },
  { z: 14, symbol: 'Si', name: 'Silicon', mass: 28.085, period: 3, group: 14, family: 'metalloid', config: '[Ne] 3s^2 3p^2', electronegativity: 1.9, properties: 'Á kim bán dẫn quan trọng nhất, phổ biến thứ 2 trong vỏ Trái Đất.', applications: 'Vi mạch bán dẫn (chip máy tính), pin năng lượng mặt trời, thủy tinh.' },
  { z: 15, symbol: 'P', name: 'Phosphorus', mass: 30.974, period: 3, group: 15, family: 'nonmetal', config: '[Ne] 3s^2 3p^3', electronegativity: 2.19, properties: 'Có hai dạng thù hình chính: P trắng (độc, tự bốc cháy) và P đỏ (bền hơn).', applications: 'Sản xuất phân lân, diêm an toàn, thành phần cốt lõi của DNA/ATP.' },
  { z: 16, symbol: 'S', name: 'Sulfur', mass: 32.06, period: 3, group: 16, family: 'nonmetal', config: '[Ne] 3s^2 3p^4', electronegativity: 2.58, properties: 'Chất rắn màu vàng, vừa có tính oxi hóa vừa có tính khử.', applications: 'Sản xuất H2SO4, lưu hóa cao su, thuốc trừ nấm nông nghiệp.' },
  { z: 17, symbol: 'Cl', name: 'Chlorine', mass: 35.45, period: 3, group: 17, family: 'halogen', config: '[Ne] 3s^2 3p^5', electronegativity: 3.16, properties: 'Khí màu vàng lục, mùi xốc, rất độc, tính oxi hóa mạnh.', applications: 'Khử trùng nước sinh hoạt, sản xuất PVC, nước Javel, HCl.' },
  { z: 18, symbol: 'Ar', name: 'Argon', mass: 39.948, period: 3, group: 18, family: 'noble', config: '[Ne] 3s^2 3p^6', electronegativity: null, properties: 'Khí hiếm phổ biến nhất trong khí quyển (~0,93%), hoàn toàn trơ.', applications: 'Bơm bóng đèn sợi đốt, khí bảo vệ trong hàn kim loại TIG/MIG.' },
  // Period 4
  { z: 19, symbol: 'K', name: 'Potassium', mass: 39.098, period: 4, group: 1, family: 'alkali', config: '[Ar] 4s^1', electronegativity: 0.82, properties: 'Kim loại kiềm rất hoạt động, phản ứng bốc cháy trên mặt nước, ngọn lửa tím.', applications: 'Phân kali nông nghiệp (KCl, K2SO4), cân bằng điện giải cơ thể.' },
  { z: 20, symbol: 'Ca', name: 'Calcium', mass: 40.078, period: 4, group: 2, family: 'alkaline', config: '[Ar] 4s^2', electronegativity: 1.0, properties: 'Kim loại kiềm thổ tác dụng với nước ở nhiệt độ thường, ngọn lửa đỏ cam.', applications: 'Xi măng, vôi xây dựng (CaCO3, CaO), cấu tạo xương và răng.' },
  { z: 21, symbol: 'Sc', name: 'Scandium', mass: 44.956, period: 4, group: 3, family: 'transition', config: '[Ar] 3d^1 4s^2', electronegativity: 1.36, properties: 'Kim loại chuyển tiếp đầu tiên của dãy 3d, số oxi hóa phổ biến +3.', applications: 'Hợp kim nhôm-scandi siêu nhẹ cho khung xe đạp, hàng không.' },
  { z: 22, symbol: 'Ti', name: 'Titanium', mass: 47.867, period: 4, group: 4, family: 'transition', config: '[Ar] 3d^2 4s^2', electronegativity: 1.54, properties: 'Siêu bền, nhẹ, chống ăn mòn tuyệt vời, tương thích sinh học cao.', applications: 'Khớp nhân tạo, implant nha khoa, thân vỏ máy bay, chất màu trắng TiO2.' },
  { z: 23, symbol: 'V', name: 'Vanadium', mass: 50.942, period: 4, group: 5, family: 'transition', config: '[Ar] 3d^3 4s^2', electronegativity: 1.63, properties: 'Kim loại cứng, tạo các ion có nhiều màu sắc theo số oxi hóa (+2 đến +5).', applications: 'Thép hợp kim đàn hồi cao, V2O5 làm xúc tác sản xuất H2SO4.' },
  { z: 24, symbol: 'Cr', name: 'Chromium', mass: 51.996, period: 4, group: 6, family: 'transition', config: '[Ar] 3d^5 4s^1', electronegativity: 1.66, properties: 'Kim loại cứng nhất, bị thụ động hóa trong HNO3/H2SO4 đặc nguội.', applications: 'Chế tạo thép không gỉ (inox), mạ chrome sáng bóng chống gỉ.' },
  { z: 25, symbol: 'Mn', name: 'Manganese', mass: 54.938, period: 4, group: 7, family: 'transition', config: '[Ar] 3d^5 4s^2', electronegativity: 1.55, properties: 'Nhiều số oxi hóa (+2, +4, +7); KMnO4 có tính oxi hóa rất mạnh.', applications: 'Luyện thép chịu mài mòn, pin khô MnO2, chất khử trùng KMnO4.' },
  { z: 26, symbol: 'Fe', name: 'Iron', mass: 55.845, period: 4, group: 8, family: 'transition', config: '[Ar] 3d^6 4s^2', electronegativity: 1.83, properties: 'Kim loại có tính nhiễm từ, tạo hợp chất Fe(II) và Fe(III) phổ biến.', applications: 'Gang, thép xây dựng, cơ khí, nhân heme vận chuyển O2 trong máu.' },
  { z: 27, symbol: 'Co', name: 'Cobalt', mass: 58.933, period: 4, group: 9, family: 'transition', config: '[Ar] 3d^7 4s^2', electronegativity: 1.88, properties: 'Kim loại từ tính, dễ tạo phức chất nhiều màu (hồng [Co(H2O)6]^2+, xanh [CoCl4]^2-).', applications: 'Cực dương pin lithium-ion, nam châm siêu bền, vitamin B12.' },
  { z: 28, symbol: 'Ni', name: 'Nickel', mass: 58.693, period: 4, group: 10, family: 'transition', config: '[Ar] 3d^8 4s^2', electronegativity: 1.91, properties: 'Bền với kiềm và ăn mòn, xúc tác hydrogen hóa rất tốt.', applications: 'Thép không gỉ, mạ niken, xúc tác cộng H2 vào dầu thực vật.' },
  { z: 29, symbol: 'Cu', name: 'Copper', mass: 63.546, period: 4, group: 11, family: 'transition', config: '[Ar] 3d^10 4s^1', electronegativity: 1.9, properties: 'Màu đỏ, dẫn điện đứng thứ 2 sau Ag, không tan trong HCl/H2SO4 loãng.', applications: 'Dây cáp điện, bảng mạch điện tử, hợp kim đồng thau/đồng thanh.' },
  { z: 30, symbol: 'Zn', name: 'Zinc', mass: 65.38, period: 4, group: 12, family: 'transition', config: '[Ar] 3d^10 4s^2', electronegativity: 1.65, properties: 'Kim loại màu xám xanh, tan trong cả dung dịch acid và kiềm mạnh.', applications: 'Mạ kẽm chống gỉ tôn/thép, cực âm pin khô, bảo vệ vỏ tàu biển.' },
  { z: 31, symbol: 'Ga', name: 'Gallium', mass: 69.723, period: 4, group: 13, family: 'post-transition', config: '[Ar] 3d^10 4s^2 4p^1', electronegativity: 1.81, properties: 'Nóng chảy ở 29,8°C (tan chảy ngay trên lòng bàn tay).', applications: 'Chất bán dẫn GaAs, đèn LED, nhiệt kế nhiệt độ cao.' },
  { z: 32, symbol: 'Ge', name: 'Germanium', mass: 72.63, period: 4, group: 14, family: 'metalloid', config: '[Ar] 3d^10 4s^2 4p^2', electronegativity: 2.01, properties: 'Á kim bán dẫn, độ trong suốt tốt với tia hồng ngoại.', applications: 'Sợi quang học, ống kính camera hồng ngoại, transistor.' },
  { z: 33, symbol: 'As', name: 'Arsenic', mass: 74.922, period: 4, group: 15, family: 'metalloid', config: '[Ar] 3d^10 4s^2 4p^3', electronegativity: 2.18, properties: 'Á kim độc tính cao (thạch tín As2O3).', applications: 'Chất pha tạp bán dẫn GaAs, bảo quản gỗ công nghiệp.' },
  { z: 34, symbol: 'Se', name: 'Selenium', mass: 78.971, period: 4, group: 16, family: 'nonmetal', config: '[Ar] 3d^10 4s^2 4p^4', electronegativity: 2.55, properties: 'Phi kim có tính quang dẫn (dẫn điện mạnh hơn khi chiếu sáng).', applications: 'Máy photocopy, pin mặt trời màng mỏng, vi chất chống oxy hóa.' },
  { z: 35, symbol: 'Br', name: 'Bromine', mass: 79.904, period: 4, group: 17, family: 'halogen', config: '[Ar] 3d^10 4s^2 4p^5', electronegativity: 2.96, properties: 'Phi kim duy nhất ở trạng thái lỏng (màu nâu đỏ, dễ bay hơi, gây bỏng nặng).', applications: 'Thuốc thử nhận biết alkene/phenol, chất chống cháy, dược phẩm.' },
  { z: 36, symbol: 'Kr', name: 'Krypton', mass: 83.798, period: 4, group: 18, family: 'noble', config: '[Ar] 3d^10 4s^2 4p^6', electronegativity: 3.0, properties: 'Khí hiếm nặng, phát sáng trắng rực rỡ khi phóng điện.', applications: 'Đèn flash nhiếp ảnh tốc độ cao, laser y học.' },
  // Essential Period 5-6 high school elements
  { z: 47, symbol: 'Ag', name: 'Silver', mass: 107.87, period: 5, group: 11, family: 'transition', config: '[Kr] 4d^10 5s^1', electronegativity: 1.93, properties: 'Kim loại dẫn điện và dẫn nhiệt tốt nhất, có tính kháng khuẩn.', applications: 'Tráng gương, mạch điện tử cao cấp, trang sức, nano bạc diệt khuẩn.' },
  { z: 50, symbol: 'Sn', name: 'Tin', mass: 118.71, period: 5, group: 14, family: 'post-transition', config: '[Kr] 4d^10 5s^2 5p^2', electronegativity: 1.96, properties: 'Màu trắng bạc, dễ nóng chảy (232°C), chống ăn mòn tốt.', applications: 'Hợp kim hàn mạch điện tử, tráng hộp đựng thực phẩm (sắt tây).' },
  { z: 53, symbol: 'I', name: 'Iodine', mass: 126.9, period: 5, group: 17, family: 'halogen', config: '[Kr] 4d^10 5s^2 5p^5', electronegativity: 2.66, properties: 'Chất rắn tinh thể tím đen, dễ thăng hoa, tạo màu xanh tím với hồ tinh bột.', applications: 'Muối i-ốt phòng bướu cổ, cồn i-ốt sát trùng, nhận biết tinh bột.' },
  { z: 56, symbol: 'Ba', name: 'Barium', mass: 137.33, period: 6, group: 2, family: 'alkaline', config: '[Xe] 6s^2', electronegativity: 0.89, properties: 'Kim loại kiềm thổ mạnh, BaSO4 không tan cả trong nước và acid mạnh.', applications: 'BaSO4 làm thuốc cản quang chụp X-quang tiêu hóa, pháo hoa màu lục.' },
  { z: 78, symbol: 'Pt', name: 'Platinum', mass: 195.08, period: 6, group: 10, family: 'transition', config: '[Xe] 4f^14 5d^9 6s^1', electronegativity: 2.28, properties: 'Kim loại quý cực bền, chỉ tan trong nước cường toan.', applications: 'Xúc tác xử lí khí thải ô tô, điện cực chuẩn, thuốc cisplatin chữa ung thư.' },
  { z: 79, symbol: 'Au', name: 'Gold', mass: 196.97, period: 6, group: 11, family: 'transition', config: '[Xe] 4f^14 5d^10 6s^1', electronegativity: 2.54, properties: 'Kim loại dẻo nhất, không bị oxi hóa trong không khí.', applications: 'Trang sức, dự trữ tài chính, tiếp điểm vi mạch điện tử siêu bền.' },
  { z: 80, symbol: 'Hg', name: 'Mercury', mass: 200.59, period: 6, group: 12, family: 'transition', config: '[Xe] 4f^14 5d^10 6s^2', electronegativity: 2.0, properties: 'Kim loại duy nhất ở thể lỏng ở nhiệt độ thường, hơi rất độc.', applications: 'Nhiệt kế (đang thay thế), áp kế, đèn huỳnh quang (cần xử lí an toàn).' },
  { z: 82, symbol: 'Pb', name: 'Lead', mass: 207.2, period: 6, group: 14, family: 'post-transition', config: '[Xe] 4f^14 5d^10 6s^2 6p^2', electronegativity: 2.33, properties: 'Kim loại nặng, mềm, cản bức xạ tia X tốt, hợp chất chì độc.', applications: 'Ắc quy chì–acid, tấm chắn bức xạ X-quang.' },
];

export const SOLUBILITY_ANIONS = ['OH-', 'Cl-', 'Br-', 'NO3-', 'SO4^2-', 'CO3^2-', 'PO4^3-', 'S^2-'];
export const SOLUBILITY_ROWS: Array<{ cation: string; values: Array<'T' | 'I' | 'K' | '-'> }> = [
  { cation: 'H+', values: ['T', 'T', 'T', 'T', 'T', 'T', 'T', 'T'] },
  { cation: 'K+', values: ['T', 'T', 'T', 'T', 'T', 'T', 'T', 'T'] },
  { cation: 'Na+', values: ['T', 'T', 'T', 'T', 'T', 'T', 'T', 'T'] },
  { cation: 'NH4+', values: ['T', 'T', 'T', 'T', 'T', 'T', 'T', 'T'] },
  { cation: 'Ba^2+', values: ['T', 'T', 'T', 'T', 'K', 'K', 'K', 'T'] },
  { cation: 'Ca^2+', values: ['I', 'T', 'T', 'T', 'I', 'K', 'K', 'I'] },
  { cation: 'Mg^2+', values: ['K', 'T', 'T', 'T', 'T', 'K', 'K', '-'] },
  { cation: 'Al^3+', values: ['K', 'T', 'T', 'T', 'T', '-', 'K', '-'] },
  { cation: 'Zn^2+', values: ['K', 'T', 'T', 'T', 'T', 'K', 'K', 'K'] },
  { cation: 'Fe^2+', values: ['K', 'T', 'T', 'T', 'T', 'K', 'K', 'K'] },
  { cation: 'Fe^3+', values: ['K', 'T', 'T', 'T', 'T', '-', 'K', '-'] },
  { cation: 'Cu^2+', values: ['K', 'T', 'T', 'T', 'T', '-', 'K', 'K'] },
  { cation: 'Ag+', values: ['-', 'K', 'K', 'T', 'I', 'K', 'K', 'K'] },
  { cation: 'Pb^2+', values: ['K', 'I', 'I', 'T', 'K', 'K', 'K', 'K'] },
];

export const ELECTROCHEMICAL_SERIES = [
  { pair: 'Li+/Li', e0: -3.04, note: 'Tính khử mạnh nhất' },
  { pair: 'K+/K', e0: -2.93, note: 'Kim loại kiềm' },
  { pair: 'Ba^2+/Ba', e0: -2.91, note: 'Kim loại kiềm thổ' },
  { pair: 'Ca^2+/Ca', e0: -2.87, note: 'Phản ứng nước thường' },
  { pair: 'Na+/Na', e0: -2.71, note: 'Điện phân nóng chảy' },
  { pair: 'Mg^2+/Mg', e0: -2.37, note: 'Đốt cháy sáng chói' },
  { pair: 'Al^3+/Al', e0: -1.66, note: 'Lớp màng Al2O3 bền' },
  { pair: 'Zn^2+/Zn', e0: -0.76, note: 'Anode hy sinh bảo vệ thép' },
  { pair: 'Fe^2+/Fe', e0: -0.44, note: 'Kim loại phổ biến nhất' },
  { pair: 'Ni^2+/Ni', e0: -0.26, note: 'Bền ăn mòn' },
  { pair: 'Sn^2+/Sn', e0: -0.14, note: 'Hợp kim hàn' },
  { pair: 'Pb^2+/Pb', e0: -0.13, note: 'Ắc quy chì' },
  { pair: '2H+/H2', e0: 0.0, note: 'Điện cực chuẩn hydrogen (Mốc 0 V)' },
  { pair: 'Cu^2+/Cu', e0: 0.34, note: 'Cathode pin Galvani Zn–Cu' },
  { pair: 'Fe^3+/Fe^2+', e0: 0.77, note: 'Cu khử được Fe3+ về Fe2+' },
  { pair: 'Ag+/Ag', e0: 0.8, note: 'Dẫn điện tốt nhất' },
  { pair: 'Hg^2+/Hg', e0: 0.85, note: 'Kim loại lỏng' },
  { pair: 'Pt^2+/Pt', e0: 1.19, note: 'Kim loại quý' },
  { pair: 'Au^3+/Au', e0: 1.5, note: 'Tính oxi hóa ion mạnh nhất' },
];

export const QUICK_FORMULAS = [
  {
    group: 'Đại cương & Mol (Lớp 10–11–12)',
    items: [
      { name: 'Số mol theo khối lượng', formula: 'n = m / M' },
      { name: 'Số mol khí ở đkc (25°C, 1 bar)', formula: 'n = V / 24,79' },
      { name: 'Nồng độ mol & phần trăm', formula: 'C_M = n / V   |   C% = (m_ct / m_dd) × 100%' },
      { name: 'Liên hệ C_M và C%', formula: 'C_M = (10 · D · C%) / M' },
    ],
  },
  {
    group: 'Năng lượng, Tốc độ & Cân bằng (Lớp 10–11)',
    items: [
      { name: 'Enthalpy theo nhiệt tạo thành', formula: 'ΔrH^0_298 = ΣΔfH^0(sp) - ΣΔfH^0(cđ)' },
      { name: 'Enthalpy theo năng lượng liên kết', formula: 'ΔrH^0_298 = ΣEb(cđ) - ΣEb(sp)' },
      { name: 'Quy tắc Van\'t Hoff', formula: 'v2 / v1 = γ^((T2 - T1) / 10)' },
      { name: 'Tính pH dung dịch (25°C)', formula: 'pH = -lg[H+]   |   pH + pOH = 14' },
    ],
  },
  {
    group: 'Hữu cơ & Điện hóa (Lớp 11–12)',
    items: [
      { name: 'Độ bất bão hòa k', formula: 'k = (2C + 2 + N - H - X) / 2' },
      { name: 'Sức điện động chuẩn pin', formula: 'E°_pin = E°(cathode) - E°(anode)' },
      { name: 'Định luật Faraday điện phân', formula: 'm = (A · I · t) / (n · 96500)' },
      { name: 'Bảo toàn electron nhanh', formula: 'Σ(n_khử × số e nhường) = Σ(n_oxi hóa × số e nhận)' },
    ],
  },
];

export interface Molecule3DModel {
  id: string;
  name: string;
  formula: string;
  geometry: string;
  angle: string;
  description: string;
  atoms: Array<{ el: string; color: string; r: number; x: number; y: number; z: number }>;
  bonds: Array<[number, number, number?]>; // [from, to, order]
}

export const MOLECULES_3D: Molecule3DModel[] = [
  {
    id: 'h2o',
    name: 'Nước (Water)',
    formula: 'H2O',
    geometry: 'Gấp khúc (Bent)',
    angle: '104,5°',
    description: '2 cặp electron không liên kết trên O đẩy mạnh hai liên kết O-H khép góc lại còn 104,5°, tạo phân tử phân cực mạnh.',
    atoms: [
      { el: 'O', color: '#dc2626', r: 24, x: 0, y: -18, z: 0 },
      { el: 'H', color: '#e2e8f0', r: 15, x: -58, y: 34, z: 0 },
      { el: 'H', color: '#e2e8f0', r: 15, x: 58, y: 34, z: 0 },
    ],
    bonds: [[0, 1, 1], [0, 2, 1]],
  },
  {
    id: 'ch4',
    name: 'Methane',
    formula: 'CH4',
    geometry: 'Tứ diện đều (Tetrahedral)',
    angle: '109,5°',
    description: 'Carbon lai hóa sp3 nằm ở tâm tứ diện đều, 4 nguyên tử H nằm ở 4 đỉnh nên phân tử đối xứng, không phân cực.',
    atoms: [
      { el: 'C', color: '#334155', r: 24, x: 0, y: 0, z: 0 },
      { el: 'H', color: '#e2e8f0', r: 14, x: 0, y: -72, z: 0 },
      { el: 'H', color: '#e2e8f0', r: 14, x: 68, y: 24, z: 0 },
      { el: 'H', color: '#e2e8f0', r: 14, x: -34, y: 24, z: 59 },
      { el: 'H', color: '#e2e8f0', r: 14, x: -34, y: 24, z: -59 },
    ],
    bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]],
  },
  {
    id: 'nh3',
    name: 'Ammonia',
    formula: 'NH3',
    geometry: 'Chóp tam giác',
    angle: '107°',
    description: 'Nguyên tử N còn 1 cặp electron chưa liên kết ở đỉnh chóp, quyết định tính base và khả năng tạo liên kết phối trí.',
    atoms: [
      { el: 'N', color: '#2563eb', r: 24, x: 0, y: -24, z: 0 },
      { el: 'H', color: '#e2e8f0', r: 14, x: 62, y: 28, z: 0 },
      { el: 'H', color: '#e2e8f0', r: 14, x: -31, y: 28, z: 54 },
      { el: 'H', color: '#e2e8f0', r: 14, x: -31, y: 28, z: -54 },
    ],
    bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]],
  },
  {
    id: 'co2',
    name: 'Carbon dioxide',
    formula: 'CO2',
    geometry: 'Đường thẳng (Linear)',
    angle: '180°',
    description: 'Hai liên kết đôi C=O đối xứng thẳng hàng triệt tiêu momen lưỡng cực, nên CO2 là phân tử không phân cực.',
    atoms: [
      { el: 'C', color: '#334155', r: 23, x: 0, y: 0, z: 0 },
      { el: 'O', color: '#dc2626', r: 21, x: -78, y: 0, z: 0 },
      { el: 'O', color: '#dc2626', r: 21, x: 78, y: 0, z: 0 },
    ],
    bonds: [[0, 1, 2], [0, 2, 2]],
  },
  {
    id: 'c6h6',
    name: 'Benzene',
    formula: 'C6H6',
    geometry: 'Lục giác đều phẳng',
    angle: '120°',
    description: '6 nguyên tử C tạo vòng lục giác đều phẳng với hệ electron π liên hợp giải tỏa đều toàn vòng, tạo độ bền thơm đặc trưng.',
    atoms: [
      { el: 'C', color: '#334155', r: 18, x: 58, y: 0, z: 0 },
      { el: 'C', color: '#334155', r: 18, x: 29, y: 50, z: 0 },
      { el: 'C', color: '#334155', r: 18, x: -29, y: 50, z: 0 },
      { el: 'C', color: '#334155', r: 18, x: -58, y: 0, z: 0 },
      { el: 'C', color: '#334155', r: 18, x: -29, y: -50, z: 0 },
      { el: 'C', color: '#334155', r: 18, x: 29, y: -50, z: 0 },
      { el: 'H', color: '#e2e8f0', r: 11, x: 96, y: 0, z: 0 },
      { el: 'H', color: '#e2e8f0', r: 11, x: 48, y: 83, z: 0 },
      { el: 'H', color: '#e2e8f0', r: 11, x: -48, y: 83, z: 0 },
      { el: 'H', color: '#e2e8f0', r: 11, x: -96, y: 0, z: 0 },
      { el: 'H', color: '#e2e8f0', r: 11, x: -48, y: -83, z: 0 },
      { el: 'H', color: '#e2e8f0', r: 11, x: 48, y: -83, z: 0 },
    ],
    bonds: [
      [0, 1, 2], [1, 2, 1], [2, 3, 2], [3, 4, 1], [4, 5, 2], [5, 0, 1],
      [0, 6, 1], [1, 7, 1], [2, 8, 1], [3, 9, 1], [4, 10, 1], [5, 11, 1],
    ],
  },
  {
    id: 'c2h5oh',
    name: 'Ethanol',
    formula: 'C2H5OH',
    geometry: 'Tứ diện quanh C',
    angle: '109,5° / 104,5°',
    description: 'Nhóm chức -OH giúp ethanol tạo liên kết hydrogen với nước và tan vô hạn trong nước.',
    atoms: [
      { el: 'C', color: '#334155', r: 21, x: -55, y: 12, z: 0 },
      { el: 'C', color: '#334155', r: 21, x: 10, y: -12, z: 0 },
      { el: 'O', color: '#dc2626', r: 20, x: 66, y: 18, z: 0 },
      { el: 'H', color: '#e2e8f0', r: 12, x: 98, y: -6, z: 0 },
      { el: 'H', color: '#e2e8f0', r: 12, x: -95, y: -14, z: 18 },
      { el: 'H', color: '#e2e8f0', r: 12, x: -56, y: 52, z: 32 },
      { el: 'H', color: '#e2e8f0', r: 12, x: -58, y: 14, z: -45 },
      { el: 'H', color: '#e2e8f0', r: 12, x: 14, y: -52, z: 32 },
      { el: 'H', color: '#e2e8f0', r: 12, x: 12, y: -20, z: -46 },
    ],
    bonds: [
      [0, 1, 1], [1, 2, 1], [2, 3, 1],
      [0, 4, 1], [0, 5, 1], [0, 6, 1], [1, 7, 1], [1, 8, 1],
    ],
  },
];

export const DAILY_CHEM_FACTS = [
  {
    title: 'Vì sao nước đá lại nổi trên mặt nước lỏng?',
    summary: 'Nhờ cấu trúc mạng lưới liên kết hydrogen tứ diện rộng rãi ở trạng thái rắn, nước đá có khối lượng riêng nhỏ hơn nước lỏng ở 4°C (~0,917 so với 1,000 g/cm³), bảo vệ sinh vật thủy sinh vào mùa đông.',
    gradeTag: 'Hóa học 10 · Liên kết hydrogen',
  },
  {
    title: 'Mùi thơm đặc trưng của chuối chín đến từ đâu?',
    summary: 'Isoamyl acetate (CH3COOCH2CH2CH(CH3)2) là một ester được tổng hợp từ acetic acid và isoamyl alcohol, tạo nên hương thơm dịu ngọt đặc trưng của quả chuối chín.',
    gradeTag: 'Hóa học 12 · Ester – Lipid',
  },
  {
    title: 'Bí mật màu đỏ tươi của máu động mạch',
    summary: 'Nhân heme trong phân tử hemoglobin là một phức chất của ion kim loại chuyển tiếp Fe^2+. Khi liên kết thuận nghịch với phân tử O2, cấu trúc electron d thay đổi khiến máu chuyển màu đỏ tươi.',
    gradeTag: 'Hóa học 12 · Phức chất',
  },
  {
    title: 'Tại sao trời giông sấm sét lại giúp cây cối xanh tốt hơn?',
    summary: 'Tia lửa điện (≈ 3000°C) giúp khí N2 trơ trong không khí phản ứng với O2 tạo NO -> NO2 -> HNO3 theo nước mưa xuống đất, cung cấp nguồn đạm nitrate tự nhiên cho cây trồng.',
    gradeTag: 'Hóa học 11 · Nitrogen',
  },
];

export const LIFE_APPLICATIONS_MEDIA = [
  {
    title: 'Pin Lithium-ion & Công nghệ xe điện',
    grade: 12,
    category: 'Pin điện hóa',
    summary: 'Cơ chế di chuyển thuận nghịch của ion Li+ giữa cực graphite (anode) và oxide kim loại chuyển tiếp (cathode) khi sạc và xả.',
    keyEquation: 'LiCoO2 + C6 <-> Li1-xCoO2 + LixC6',
  },
  {
    title: 'Quy trình Haber–Bosch nuôi sống hàng tỉ người',
    grade: 11,
    category: 'Cân bằng hóa học',
    summary: 'Ứng dụng nguyên lí Le Chatelier ở 450°C, 200 bar và xúc tác Fe để tổng hợp hàng trăm triệu tấn ammonia mỗi năm làm phân bón.',
    keyEquation: 'N2(g) + 3H2(g) <-> 2NH3(g)  (ΔrH < 0)',
  },
  {
    title: 'Cơ chế chống ăn mòn vỏ tàu biển bằng kẽm hy sinh',
    grade: 12,
    category: 'Ăn mòn điện hóa',
    summary: 'Các khối kẽm (E° = -0,76 V) gắn dưới thân tàu thép (E° = -0,44 V) sẽ tự bị oxi hóa trước để bảo vệ toàn bộ kết cấu thép.',
    keyEquation: 'Anode (-): Zn -> Zn^2+ + 2e',
  },
  {
    title: 'Hóa học của chất tẩy rửa và nước Javel',
    grade: 10,
    category: 'Halogen & Đời sống',
    summary: 'Ion hypochlorite ClO- sinh ra từ phản ứng Cl2 + 2NaOH có tính oxi hóa mạnh, phá vỡ liên kết đôi mang màu của vết bẩn và màng vi khuẩn.',
    keyEquation: 'Cl2 + 2NaOH -> NaCl + NaClO + H2O',
  },
];
