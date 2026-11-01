// ===== PHẦN 1: IMPORT THƯ VIỆN =====
// useState là hook lưu "trạng thái", khi trạng thái đổi thì giao diện tự vẽ lại
// (tương đương StatefulWidget và setState bên Flutter)
import React, { useState } from 'react';
// View = hộp chứa (giống Container/Column), Text = chữ,
// Image = hiển thị ảnh (giống Image.asset), Pressable = nút bấm (giống ElevatedButton)
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
// StatusBar của Expo để chỉnh màu chữ thanh trạng thái
import { StatusBar } from 'expo-status-bar';
// SafeAreaView giúp nội dung tránh tai thỏ và thanh home của iPhone
import { SafeAreaView } from 'react-native-safe-area-context';

// ===== PHẦN 2: KHAI BÁO ẢNH XÚC XẮC TỪ THƯ MỤC ASSETS =====
// require() bắt buộc phải viết đường dẫn cố định, không được ghép chuỗi,
// nên mình gom 6 ảnh vào một danh sách: vị trí 0 là mặt 1, vị trí 5 là mặt 6
const DICE_IMAGES = [
  require('../../assets/images/image1.png'),
  require('../../assets/images/image2.png'),
  require('../../assets/images/image3.png'),
  require('../../assets/images/image4.png'),
  require('../../assets/images/image5.png'),
  require('../../assets/images/image6.png'),
];

// ===== PHẦN 3: COMPONENT CHÍNH CỦA MÀN HÌNH =====
export default function Index() {
  // Hai biến trạng thái lưu số mặt xúc xắc trái và phải, ban đầu là 4 và 3
  // Component này có trạng thái thay đổi nên nó giống StatefulWidget bên Flutter
  const [leftDice, setLeftDice] = useState(4);
  const [rightDice, setRightDice] = useState(3);

  // Hàm được gọi khi bấm nút Roll Dice
  const rollDice = () => {
    // Math.random() cho số thập phân từ 0 đến 1 (giống dart:math Random),
    // nhân 6 rồi làm tròn xuống, cộng 1 để ra số nguyên từ 1 đến 6
    setLeftDice(Math.floor(Math.random() * 6) + 1);
    setRightDice(Math.floor(Math.random() * 6) + 1);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      {/* Thanh tiêu đề giống AppBar, chữ Dice ở giữa */}
      <View style={styles.appBar}>
        <Text style={styles.appBarText}>Dice</Text>
      </View>

      {/* Phần thân: căn giữa, xếp dọc giống Center + Column bên Flutter */}
      <View style={styles.body}>
        {/* Hàng chứa hai viên xúc xắc, hiển thị bằng Image từ assets */}
        <View style={styles.diceRow}>
          {/* Số mặt trừ 1 để ra vị trí trong danh sách ảnh (mặt 1 nằm ở vị trí 0) */}
          <Image source={DICE_IMAGES[leftDice - 1]} style={styles.diceImage} />
          <Image source={DICE_IMAGES[rightDice - 1]} style={styles.diceImage} />
        </View>

        {/* Nút Roll Dice, bấm vào thì gọi hàm rollDice */}
        <Pressable
          onPress={rollDice}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Roll Dice</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

// ===== PHẦN 4: STYLE (GIAO DIỆN) =====
const styles = StyleSheet.create({
  // Khung ngoài: chiếm hết màn hình, nền trắng
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  // Thanh tiêu đề: cao 56, chữ căn giữa
  appBar: {
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appBarText: {
    fontSize: 20,
    color: '#1C1B1F',
  },
  // Phần thân: chiếm hết chỗ còn lại, căn giữa theo cả chiều ngang và dọc
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Hàng chứa hai viên xúc xắc, cách nhau 30
  diceRow: {
    flexDirection: 'row',
    gap: 30,
  },
  // Kích thước mỗi ảnh xúc xắc 110x110
  diceImage: {
    width: 110,
    height: 110,
  },
  // Nút Roll Dice màu cam, bo góc
  button: {
    marginTop: 50,
    backgroundColor: '#FF6D00',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  // Khi đang nhấn giữ thì nút mờ đi một chút cho có cảm giác bấm
  buttonPressed: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});