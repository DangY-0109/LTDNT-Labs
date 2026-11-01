// ===== PHẦN 1: IMPORT THƯ VIỆN =====
// useState là hook lưu "trạng thái", khi trạng thái đổi thì giao diện tự vẽ lại
// (tương đương StatefulWidget và setState bên Flutter)
import { useState } from 'react';
// View = hộp chứa (giống Container/Column), Text = chữ,
// Image = hiển thị ảnh (giống Image.asset), Pressable = nút bấm (giống TextButton)
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
// StatusBar của Expo để chỉnh màu chữ thanh trạng thái
import { StatusBar } from 'expo-status-bar';
// SafeAreaView giúp nội dung tránh tai thỏ và thanh home của iPhone
import { SafeAreaView } from 'react-native-safe-area-context';

// ===== PHẦN 2: KHAI BÁO ẢNH QUẢ CẦU TỪ THƯ MỤC ASSETS =====
// require() bắt buộc phải viết đường dẫn cố định, không được ghép chuỗi,
// nên mình gom 5 ảnh vào một danh sách: vị trí 0 là ball1, vị trí 4 là ball5
const BALL_IMAGES = [
  require('../../assets/images/ball1.png'),
  require('../../assets/images/ball2.png'),
  require('../../assets/images/ball3.png'),
  require('../../assets/images/ball4.png'),
  require('../../assets/images/ball5.png'),
];

// ===== PHẦN 3: COMPONENT CHÍNH CỦA MÀN HÌNH =====
export default function Index() {
  // Biến trạng thái lưu số thứ tự ảnh quả cầu đang hiển thị (từ 1 đến 5), ban đầu là 1
  const [ballNumber, setBallNumber] = useState(1);

  // Hàm được gọi khi người dùng bấm vào quả cầu để nhận câu trả lời mới
  const askBall = () => {
    // Math.random() cho số thập phân từ 0 đến 1 (giống dart:math Random),
    // nhân 5 rồi làm tròn xuống, cộng 1 để ra số nguyên từ 1 đến 5
    setBallNumber(Math.floor(Math.random() * 5) + 1);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      {/* Thanh tiêu đề giống AppBar, màu tím nhạt, chữ nằm bên trái */}
      <View style={styles.appBar}>
        <Text style={styles.appBarText}>Ask Me Anything</Text>
      </View>

      {/* Phần thân: căn giữa theo cả chiều ngang và dọc giống Center bên Flutter */}
      <View style={styles.body}>
        {/* Bấm vào quả cầu thì gọi askBall, giống TextButton bọc quanh Image */}
        <Pressable onPress={askBall}>
          {/* Hiển thị ảnh theo số thứ tự, trừ 1 để ra vị trí trong danh sách */}
          <Image source={BALL_IMAGES[ballNumber - 1]} style={styles.ballImage} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

// ===== PHẦN 4: STYLE (GIAO DIỆN) =====
const styles = StyleSheet.create({
  // Khung ngoài: chiếm hết màn hình, nền tím rất nhạt giống hình thầy
  container: {
    flex: 1,
    backgroundColor: '#FEF7FF',
  },
  // Thanh tiêu đề: cao 56, màu tím nhạt, chữ canh trái
  appBar: {
    height: 56,
    backgroundColor: '#D0BCFF',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  appBarText: {
    fontSize: 20,
    color: '#1C1B1F',
  },
  // Phần thân: chiếm hết chỗ còn lại, căn giữa quả cầu
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Kích thước ảnh quả cầu 260x260
  ballImage: {
    width: 260,
    height: 260,
  },
});