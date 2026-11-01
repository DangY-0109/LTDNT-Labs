import { Pressable, StyleSheet, Text } from 'react-native';
import { COLORS } from '../constants';

// Các thông tin nhận vào: chữ trên nút và hàm chạy khi bấm
type Props = {
  title: string;
  onPress: () => void;
};

// BottomButton: nút hồng chạy hết chiều ngang ở cuối màn hình,
// dùng chung cho cả nút CALCULATE và RE-CALCULATE
export default function BottomButton({ title, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.bottomButton,
    height: 80,
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.7 },
  text: {
    color: COLORS.white,
    fontSize: 25,
    fontWeight: 'bold',
  },
});