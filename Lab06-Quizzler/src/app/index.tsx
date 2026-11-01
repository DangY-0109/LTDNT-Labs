// ===== PHẦN 1: IMPORT THƯ VIỆN =====
// useState là hook lưu "trạng thái", khi trạng thái đổi thì giao diện tự vẽ lại
// (tương đương StatefulWidget và setState bên Flutter)
import { useState } from 'react';
// View = hộp chứa (giống Column/Expanded), Text = chữ,
// Pressable = nút bấm (giống TextButton), Alert = hộp thoại thông báo
import { Alert, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
// StatusBar của Expo để chỉnh màu chữ thanh trạng thái
import { StatusBar } from 'expo-status-bar';
// SafeAreaView giúp nội dung tránh tai thỏ và thanh home của iPhone
import { SafeAreaView } from 'react-native-safe-area-context';
// Bộ icon Material Design, dùng cho dấu ✓ và ✗
import { MaterialIcons } from '@expo/vector-icons';
// Import class Question vừa tạo ở file src/question.ts
import { Question } from '../question';

// ===== PHẦN 2: DANH SÁCH CÂU HỎI =====
// Dùng mảng (List bên Flutter) để lưu nhiều câu hỏi, mỗi phần tử là một đối tượng Question
// Tham số thứ hai là đáp án đúng: true = Đúng, false = Sai
const questionBank: Question[] = [
  new Question('Việt Nam có đường biên giới với Campuchia.', true),
  new Question('Hà Nội là thủ đô của Việt Nam.', true),
  new Question('Mặt Trời quay quanh Trái Đất.', false),
  new Question('Nước sôi ở 100 độ C ở điều kiện áp suất thông thường.', true),
  new Question('Cá voi là một loài cá.', false),
  new Question('Sông Mê Kông chảy qua lãnh thổ Việt Nam.', true),
  new Question('Một năm nhuận có 365 ngày.', false),
  new Question('Trái Đất là hành tinh thứ ba tính từ Mặt Trời.', true),
];

// ===== PHẦN 3: COMPONENT CHÍNH CỦA MÀN HÌNH =====
export default function Index() {
  // Biến trạng thái 1: số thứ tự câu hỏi đang hiển thị, bắt đầu từ 0 (câu đầu tiên)
  const [questionNumber, setQuestionNumber] = useState(0);
  // Biến trạng thái 2: danh sách kết quả các câu đã trả lời, true = đúng, false = sai
  // (đây chính là scoreKeeper trong đề bài)
  const [scoreKeeper, setScoreKeeper] = useState<boolean[]>([]);

  // Hàm được gọi khi người dùng bấm nút Đúng hoặc Sai
  // userPickedAnswer là lựa chọn của người dùng: true nếu bấm Đúng, false nếu bấm Sai
  const checkAnswer = (userPickedAnswer: boolean) => {
    // Lấy đáp án đúng của câu hỏi hiện tại
    const correctAnswer = questionBank[questionNumber].questionAnswer;
    // So sánh lựa chọn của người dùng với đáp án đúng
    const isCorrect = userPickedAnswer === correctAnswer;
    // Tạo danh sách kết quả mới bằng cách thêm kết quả vừa rồi vào cuối
    const newScore = [...scoreKeeper, isCorrect];

    // Kiểm tra xem đây có phải câu hỏi cuối cùng không
    if (questionNumber === questionBank.length - 1) {
      // Đếm số câu trả lời đúng để báo kết quả
      const total = newScore.filter((item) => item).length;
      const message = `Bạn trả lời đúng ${total}/${questionBank.length} câu.`;

      // Hết câu hỏi thì thiết lập lại trạng thái: về câu đầu tiên và xóa điểm cũ
      setQuestionNumber(0);
      setScoreKeeper([]);

      // Hiển thị thông báo kết quả. Trên web dùng alert của trình duyệt,
      // trên điện thoại dùng Alert của React Native
      if (Platform.OS === 'web') {
        alert(`Hoàn thành!\n${message}`);
      } else {
        Alert.alert('Hoàn thành!', message);
      }
    } else {
      // Chưa hết câu hỏi thì lưu kết quả và chuyển sang câu tiếp theo
      setScoreKeeper(newScore);
      setQuestionNumber(questionNumber + 1);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      {/* Khu vực câu hỏi: chiếm phần lớn màn hình, chữ lớn căn giữa (giống Expanded flex 5) */}
      <View style={styles.questionArea}>
        <Text style={styles.questionText}>
          {questionBank[questionNumber].questionText}
        </Text>
      </View>

      {/* Nút Đúng màu xanh lá, bấm vào thì gọi checkAnswer(true) */}
      <Pressable
        onPress={() => checkAnswer(true)}
        style={({ pressed }) => [
          styles.button,
          styles.trueButton,
          pressed && styles.buttonPressed,
        ]}
      >
        <Text style={styles.buttonText}>Đúng</Text>
      </Pressable>

      {/* Nút Sai màu đỏ, bấm vào thì gọi checkAnswer(false) */}
      <Pressable
        onPress={() => checkAnswer(false)}
        style={({ pressed }) => [
          styles.button,
          styles.falseButton,
          pressed && styles.buttonPressed,
        ]}
      >
        <Text style={styles.buttonText}>Sai</Text>
      </Pressable>

      {/* Hàng icon kết quả (giống Row bên Flutter), mỗi câu đã trả lời có một icon.
          Đúng thì hiện dấu ✓ xanh, sai thì hiện dấu ✗ đỏ */}
      <View style={styles.scoreRow}>
        {scoreKeeper.map((isCorrect, index) => (
          <MaterialIcons
            key={index}
            name={isCorrect ? 'check' : 'close'}
            size={24}
            color={isCorrect ? '#4CAF50' : '#F44336'}
          />
        ))}
      </View>
    </SafeAreaView>
  );
}

// ===== PHẦN 4: STYLE (GIAO DIỆN) =====
const styles = StyleSheet.create({
  // Khung ngoài: chiếm hết màn hình, nền xám đen, cách mép 12
  container: {
    flex: 1,
    backgroundColor: '#212121',
    paddingHorizontal: 12,
    paddingBottom: 8,
  },
  // Khu vực câu hỏi: flex 5 nghĩa là chiếm phần lớn chiều cao, căn giữa chữ
  questionArea: {
    flex: 5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  // Chữ câu hỏi: trắng, cỡ lớn, căn giữa
  questionText: {
    fontSize: 25,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  // Kiểu chung của hai nút: chiếm một phần chiều cao, chữ căn giữa, bo góc
  button: {
    flex: 1,
    marginVertical: 8,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Màu riêng của nút Đúng (xanh lá) và nút Sai (đỏ)
  trueButton: {
    backgroundColor: '#4CAF50',
  },
  falseButton: {
    backgroundColor: '#F44336',
  },
  // Khi đang nhấn giữ thì nút mờ đi một chút cho có cảm giác bấm
  buttonPressed: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 20,
  },
  // Hàng icon kết quả: xếp ngang, cao cố định để không bị nhảy giao diện khi chưa có icon
  scoreRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    height: 30,
    alignItems: 'center',
  },
});