import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
// Bộ icon FontAwesome5 có sẵn biểu tượng giới tính nam (mars) và nữ (venus)
import { FontAwesome5 } from '@expo/vector-icons';
import { COLORS, labelTextStyle } from '../constants';

// Các thông tin nhận vào: tên icon và chữ nhãn bên dưới
type Props = {
  icon: React.ComponentProps<typeof FontAwesome5>['name'];
  label: string;
};

// IconContent: hiển thị một icon lớn và một dòng chữ nhỏ bên dưới
export default function IconContent({ icon, label }: Props) {
  return (
    <View style={styles.container}>
      <FontAwesome5 name={icon} size={80} color={COLORS.white} />
      <Text style={[labelTextStyle, styles.label]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center' },
  // Cách icon 15 ở phía trên
  label: { marginTop: 15 },
});