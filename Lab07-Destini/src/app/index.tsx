// ===== PHẦN 1: IMPORT THƯ VIỆN =====
// useState là hook lưu "trạng thái", useRef giữ một đối tượng không bị tạo lại mỗi lần vẽ
// (tương đương StatefulWidget và setState bên Flutter)
import { useRef, useState } from 'react';
// ImageBackground = ảnh nền có thể đặt nội dung lên trên (giống DecorationImage bên Flutter),
// View = hộp chứa (giống Container/Expanded), Text = chữ, Pressable = nút bấm (giống TextButton)
import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
// StatusBar của Expo để chỉnh màu chữ thanh trạng thái
import { StatusBar } from 'expo-status-bar';
// SafeAreaView giúp nội dung tránh tai thỏ và thanh home của iPhone
import { SafeAreaView } from 'react-native-safe-area-context';
// Import StoryBrain vừa tạo ở file src/story_brain.ts
import { StoryBrain } from '../story_brain';

// ===== PHẦN 2: COMPONENT CHÍNH CỦA MÀN HÌNH =====
export default function Index() {
  // Tạo một StoryBrain duy nhất và giữ lại qua các lần vẽ lại giao diện
  const storyBrain = useRef(new StoryBrain()).current;
  // Biến trạng thái "tick" chỉ để ép giao diện vẽ lại sau khi StoryBrain đổi đoạn truyện
  // (giống gọi setState(() {}) bên Flutter)
  const [, setTick] = useState(0);

  // Hàm được gọi khi người dùng bấm một nút lựa chọn (1 hoặc 2)
  const onChoose = (choiceNumber: number) => {
    // Nhờ StoryBrain chuyển sang đoạn truyện tiếp theo
    storyBrain.nextStory(choiceNumber);
    // Tăng tick lên một để React Native vẽ lại giao diện với đoạn mới
    setTick((t) => t + 1);
  };

  return (
    // Ảnh nền lấy từ assets/images/background.png, phủ kín toàn màn hình
    <ImageBackground
      source={require('../../assets/images/background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar style="light" />
      <SafeAreaView style={styles.container}>
        {/* Khu vực nội dung truyện: chiếm phần lớn màn hình (giống Expanded flex 12) */}
        <View style={styles.storyArea}>
          <Text style={styles.storyText}>{storyBrain.getStory()}</Text>
        </View>

        {/* Nút lựa chọn 1 màu đỏ, luôn hiện */}
        <View style={styles.buttonArea}>
          <Pressable
            onPress={() => onChoose(1)}
            style={({ pressed }) => [
              styles.button,
              styles.redButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>{storyBrain.getChoice1()}</Text>
          </Pressable>
        </View>

        {/* Nút lựa chọn 2 màu xanh, chỉ hiện khi buttonShouldBeVisible() trả về true.
            Đây là cách làm tương đương widget Visibility bên Flutter:
            điều kiện false thì không vẽ nút này nữa, ở đoạn kết chỉ còn nút "Bắt đầu lại" */}
        <View style={styles.buttonArea}>
          {storyBrain.buttonShouldBeVisible() && (
            <Pressable
              onPress={() => onChoose(2)}
              style={({ pressed }) => [
                styles.button,
                styles.blueButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.buttonText}>{storyBrain.getChoice2()}</Text>
            </Pressable>
          )}
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

// ===== PHẦN 3: STYLE (GIAO DIỆN) =====
const styles = StyleSheet.create({
  // Ảnh nền chiếm hết màn hình
  background: {
    flex: 1,
  },
  // Khung nội dung nằm trên ảnh nền, cách mép 15
  container: {
    flex: 1,
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  // Khu vực truyện: flex 12 chiếm phần lớn, nội dung nằm ở giữa
  storyArea: {
    flex: 12,
    justifyContent: 'center',
  },
  // Chữ truyện: trắng, cỡ 25, canh trái giống hình thầy
  storyText: {
    fontSize: 25,
    color: '#FFFFFF',
    lineHeight: 34,
  },
  // Khu vực chứa một nút: flex 2 để hai nút cao bằng nhau (giống Expanded flex 2)
  buttonArea: {
    flex: 2,
    justifyContent: 'center',
  },
  // Kiểu chung của hai nút: bo góc, chữ căn giữa
  button: {
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Nút lựa chọn 1 màu đỏ, nút lựa chọn 2 màu xanh dương
  redButton: {
    backgroundColor: '#F44336',
  },
  blueButton: {
    backgroundColor: '#2196F3',
  },
  // Khi đang nhấn giữ thì nút mờ đi một chút cho có cảm giác bấm
  buttonPressed: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 20,
    textAlign: 'center',
  },
});