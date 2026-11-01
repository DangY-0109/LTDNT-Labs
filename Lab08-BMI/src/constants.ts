// Import kiểu TextStyle để TypeScript kiểm tra kiểu chữ cho đúng
import { TextStyle } from 'react-native';

// ===== BẢNG MÀU CỦA ỨNG DỤNG (giống hình thầy: nền xanh đen, nút hồng) =====
export const COLORS = {
  // Màu nền toàn màn hình
  background: '#0A0E21',
  // Màu thẻ khi được chọn (sáng hơn) và khi không được chọn (tối hơn)
  activeCard: '#1D1E33',
  inactiveCard: '#111328',
  // Màu nút phía dưới (CALCULATE, RE-CALCULATE) và màu núm thanh trượt
  bottomButton: '#EB1555',
  // Màu chữ nhãn nhỏ như MALE, HEIGHT, WEIGHT
  label: '#8D8E98',
  // Màu nền nút tròn dấu cộng trừ
  roundButton: '#4C4F5E',
  // Màu chữ trắng và màu xanh lá của dòng kết quả
  white: '#FFFFFF',
  resultGreen: '#24D876',
};

// ===== KIỂU CHỮ DÙNG CHUNG =====
// Chữ nhãn nhỏ màu xám (MALE, FEMALE, HEIGHT, WEIGHT, AGE)
export const labelTextStyle: TextStyle = {
  fontSize: 18,
  color: COLORS.label,
};

// Chữ số lớn màu trắng, đậm (190, 60, 30)
export const numberTextStyle: TextStyle = {
  fontSize: 50,
  fontWeight: '900',
  color: COLORS.white,
};