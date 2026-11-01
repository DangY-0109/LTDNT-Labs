import { ReactNode } from 'react';
import { Pressable, StyleSheet } from 'react-native';

// Các thông tin mà thẻ nhận vào: màu nền, nội dung bên trong, và hàm chạy khi bấm vào thẻ
type Props = {
  color: string;
  children?: ReactNode;
  onPress?: () => void;
};

// ReusableCard: một thẻ bo góc có màu nền, bên trong chứa nội dung tùy ý
// Viết thành component riêng để dùng lại 4 lần mà không phải lặp code
export default function ReusableCard({ color, children, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={[styles.card, { backgroundColor: color }]}>
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // flex 1 để các thẻ chia đều chỗ, margin 15 tạo khoảng cách giữa các thẻ
  card: {
    flex: 1,
    margin: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});