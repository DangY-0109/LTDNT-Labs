// ===== PHẦN 1: IMPORT THƯ VIỆN =====
import { useEffect } from 'react';
// View = hộp chứa (giống Column), Text = chữ,
// Pressable = vùng bấm được (giống TextButton bên Flutter)
import { Pressable, StyleSheet, View } from 'react-native';
// StatusBar của Expo để chỉnh màu chữ thanh trạng thái
import { StatusBar } from 'expo-status-bar';
// SafeAreaView giúp nội dung tránh tai thỏ và thanh home của iPhone
import { SafeAreaView } from 'react-native-safe-area-context';
// expo-audio là thư viện phát âm thanh (tương đương audioplayers bên Flutter)
// useAudioPlayer: tạo một "máy phát" cho một file âm thanh
// setAudioModeAsync: cấu hình chế độ âm thanh của điện thoại
import { setAudioModeAsync, useAudioPlayer } from 'expo-audio';

// ===== PHẦN 2: DANH SÁCH 7 PHÍM ĐÀN =====
// Mỗi phím có một màu, mã màu lấy theo bảng màu Material Design giống hình thầy:
// đỏ, cam, vàng, xanh lá, xanh ngọc, xanh dương, tím
const KEY_COLORS = [
  '#F44336',
  '#FF9800',
  '#FFEB3B',
  '#4CAF50',
  '#009688',
  '#2196F3',
  '#9C27B0',
];

// ===== PHẦN 3: COMPONENT CHÍNH CỦA MÀN HÌNH =====
export default function Index() {
  // Tạo 7 máy phát, mỗi máy gắn với một file nốt nhạc trong assets/sounds.
  // require() phải viết đường dẫn cố định nên mình viết từng dòng một.
  const player1 = useAudioPlayer(require('../../assets/sounds/note1.wav'));
  const player2 = useAudioPlayer(require('../../assets/sounds/note2.wav'));
  const player3 = useAudioPlayer(require('../../assets/sounds/note3.wav'));
  const player4 = useAudioPlayer(require('../../assets/sounds/note4.wav'));
  const player5 = useAudioPlayer(require('../../assets/sounds/note5.wav'));
  const player6 = useAudioPlayer(require('../../assets/sounds/note6.wav'));
  const player7 = useAudioPlayer(require('../../assets/sounds/note7.wav'));

  // Gom 7 máy phát vào một danh sách: vị trí 0 là nốt 1, vị trí 6 là nốt 7
  const players = [player1, player2, player3, player4, player5, player6, player7];

  // Cho phép phát tiếng ngay cả khi iPhone đang gạt nút im lặng
  // (useEffect với [] nghĩa là chỉ chạy một lần khi mở màn hình)
  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true });
  }, []);

  // Hàm phát âm thanh, đầu vào là số thứ tự của phím đàn (từ 1 đến 7)
  // đúng như đề yêu cầu "hàm phát âm thanh với đầu vào là số thứ tự"
  const playSound = (noteNumber: number) => {
    // Lấy máy phát tương ứng, trừ 1 vì danh sách bắt đầu từ vị trí 0
    const player = players[noteNumber - 1];
    // Tua về đầu file để bấm liên tiếp thì nốt vẫn kêu lại từ đầu
    player.seekTo(0);
    // Phát nốt nhạc
    player.play();
  };

  // Hàm tạo ra một phím đàn, nhận vào màu và số thứ tự nốt
  // (giống hàm buildKey của bài Flutter)
  const buildKey = (color: string, noteNumber: number) => (
    <Pressable
      key={noteNumber}
      onPress={() => playSound(noteNumber)}
      // Phím chiếm đều chiều cao (giống Expanded), khi đang nhấn thì mờ đi chút
      style={({ pressed }) => [
        styles.key,
        { backgroundColor: color },
        pressed && styles.keyPressed,
      ]}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Chữ thanh trạng thái màu sáng cho nổi trên nền đen */}
      <StatusBar style="light" />

      {/* Cột chứa 7 phím, xếp từ trên xuống dưới (giống Column) */}
      <View style={styles.column}>
        {KEY_COLORS.map((color, index) => buildKey(color, index + 1))}
      </View>
    </SafeAreaView>
  );
}

// ===== PHẦN 4: STYLE (GIAO DIỆN) =====
const styles = StyleSheet.create({
  // Khung ngoài: chiếm hết màn hình, nền đen
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  // Cột chứa các phím: chiếm hết chỗ còn lại
  column: {
    flex: 1,
  },
  // Mỗi phím flex: 1 nghĩa là 7 phím chia đều chiều cao (giống Expanded),
  // bo góc lớn để thành hình viên thuốc như hình thầy, có lề nhỏ giữa các phím
  key: {
    flex: 1,
    margin: 4,
    marginHorizontal: 10,
    borderRadius: 40,
  },
  // Khi đang nhấn giữ thì phím mờ đi một chút cho có cảm giác bấm
  keyPressed: {
    opacity: 0.6,
  },
});