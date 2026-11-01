// ===== PHẦN 1: IMPORT THƯ VIỆN =====
import React from 'react';
// View = hộp chứa (giống Container/Column của Flutter)
// Text = hiển thị chữ, Image = hiển thị ảnh, StyleSheet = nơi viết style
import { View, Text, Image, StyleSheet } from 'react-native';
// StatusBar của Expo để chỉnh màu chữ thanh trạng thái (giờ, pin, sóng)
import { StatusBar } from 'expo-status-bar';
// SafeAreaView giúp nội dung tránh tai thỏ và thanh home của iPhone
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
// Bộ icon Material Design (tương đương Icons.phone, Icons.email của Flutter)
import { MaterialIcons } from '@expo/vector-icons';
// useFonts dùng để tải font, Pacifico_400Regular là font chữ viết tay
import { useFonts, Pacifico_400Regular } from '@expo-google-fonts/pacifico';

// ===== PHẦN 2: COMPONENT CHÍNH CỦA ỨNG DỤNG =====
export default function App() {
  // Tải font Pacifico, biến fontsLoaded sẽ là true khi font tải xong
  const [fontsLoaded] = useFonts({ Pacifico_400Regular });

  // Nếu font chưa tải xong thì chưa vẽ gì cả, tránh bị nháy chữ sai font
  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      {/* SafeAreaView là khung ngoài cùng, nền màu cam */}
      <SafeAreaView style={styles.container}>
        {/* Chữ thanh trạng thái màu sáng cho nổi trên nền cam */}
        <StatusBar style="light" />

        {/* Ảnh đại diện lấy từ thư mục assets/images */}
        <Image
          source={require('./assets/images/avatar.png')}
          style={styles.avatar}
        />

        {/* Tên hiển thị bằng font chữ viết tay Pacifico */}
        <Text style={styles.name}>Đỗ Đặng Ý</Text>

        {/* Nghề nghiệp, viết hoa và giãn cách chữ */}
        <Text style={styles.title}>FLUTTER DEVELOPER</Text>

        {/* Thẻ 1: số điện thoại */}
        <View style={styles.card}>
          <MaterialIcons name="phone" size={20} color="#FF5722" />
          <Text style={styles.cardText}>+84 394 281 107</Text>
        </View>

        {/* Thẻ 2: email */}
        <View style={styles.card}>
          <MaterialIcons name="email" size={20} color="#FF5722" />
          <Text style={styles.cardText}>flutter.developer@gmail.com</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

// ===== PHẦN 3: STYLE (GIAO DIỆN) =====
const styles = StyleSheet.create({
  // Khung ngoài: chiếm hết màn hình, nền cam, căn giữa mọi thứ
  container: {
    flex: 1,
    backgroundColor: '#FF5722',
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Ảnh tròn: rộng = cao = 100 và bo góc 50 (một nửa) thì thành hình tròn
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFFFFF',
  },
  // Tên: font Pacifico, cỡ chữ lớn, màu trắng
  name: {
    fontFamily: 'Pacifico_400Regular',
    fontSize: 32,
    color: '#FFFFFF',
    marginTop: 12,
  },
  // Nghề nghiệp: chữ nhỏ, đậm, giãn cách chữ cho giống mẫu
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 3,
    color: '#FFE0D1',
    marginTop: 4,
    marginBottom: 24,
  },
  // Thẻ trắng: nằm ngang (row), bo góc, canh lề hai bên 30
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginHorizontal: 30,
    marginVertical: 8,
    alignSelf: 'stretch',
  },
  // Chữ trong thẻ: màu cam, cách icon một khoảng 12
  cardText: {
    fontSize: 16,
    color: '#FF5722',
    marginLeft: 12,
  },
});