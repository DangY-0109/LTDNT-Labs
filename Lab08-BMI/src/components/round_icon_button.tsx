import { FontAwesome5 } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { COLORS } from '../constants';

// Các thông tin nhận vào: tên icon và hàm chạy khi bấm nút
type Props = {
  icon: React.ComponentProps<typeof FontAwesome5>['name'];
  onPress: () => void;
};

// RoundIconButton: nút hình tròn chứa một icon, dùng cho các nút + và -
export default function RoundIconButton({ icon, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      // Khi đang nhấn giữ thì nút mờ đi một chút cho có cảm giác bấm
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <FontAwesome5 name={icon} size={20} color={COLORS.white} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // Rộng = cao = 56 và bo góc 28 (một nửa) thì thành hình tròn
  button: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.roundButton,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.7 },
});