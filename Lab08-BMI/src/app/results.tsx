// ===== PHẦN 1: IMPORT THƯ VIỆN =====
import { StyleSheet, Text, View } from 'react-native';
// router để quay lại, useLocalSearchParams để nhận dữ liệu từ màn hình trước gửi sang
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CalculatorBrain } from '../calculator_brain';
import BottomButton from '../components/bottom_button';
import ReusableCard from '../components/reusable_card';
import { COLORS } from '../constants';

// ===== PHẦN 2: COMPONENT CHÍNH (RESULTSPAGE) =====
export default function Results() {
  // Nhận chiều cao và cân nặng do màn hình nhập gửi sang (dưới dạng chữ)
  const { height, weight } = useLocalSearchParams<{ height: string; weight: string }>();

  // Tạo CalculatorBrain với hai con số (đổi từ chữ sang số bằng Number) để tính BMI
  const brain = new CalculatorBrain(Number(height), Number(weight));

  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      {/* Tiêu đề "Your Result" nằm sát phía dưới của khu vực đầu trang */}
      <View style={styles.titleArea}>
        <Text style={styles.title}>Your Result</Text>
      </View>

      {/* Thẻ kết quả chiếm phần lớn màn hình */}
      <View style={styles.cardArea}>
        <ReusableCard color={COLORS.activeCard}>
          {/* Dòng 1: tình trạng sức khỏe (Normal / Overweight / Underweight), chữ xanh lá viết hoa */}
          <Text style={styles.resultText}>{brain.getResult().toUpperCase()}</Text>
          {/* Dòng 2: chỉ số BMI, chữ rất lớn */}
          <Text style={styles.bmiText}>{brain.calculateBMI()}</Text>
          {/* Dòng 3: lời khuyên theo kết quả */}
          <Text style={styles.bodyText}>{brain.getInterpretation()}</Text>
        </ReusableCard>
      </View>

      {/* Nút RE-CALCULATE: quay về màn hình nhập (giống Navigator.pop bên Flutter) */}
      <BottomButton title="RE-CALCULATE" onPress={() => router.back()} />
    </SafeAreaView>
  );
}

// ===== PHẦN 3: STYLE (GIAO DIỆN) =====
const styles = StyleSheet.create({
  // Khung ngoài: chiếm hết màn hình, nền xanh đen
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  // Khu vực tiêu đề: chiếm một phần nhỏ, chữ nằm sát đáy, cách lề trái 15
  titleArea: {
    flex: 1,
    paddingHorizontal: 15,
    justifyContent: 'flex-end',
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  // Khu vực thẻ kết quả: chiếm phần lớn chiều cao
  cardArea: {
    flex: 5,
  },
  // Chữ tình trạng sức khỏe: xanh lá, đậm, cỡ 22
  resultText: {
    color: COLORS.resultGreen,
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  // Chữ BMI cực lớn, trắng, đậm
  bmiText: {
    color: COLORS.white,
    fontSize: 100,
    fontWeight: 'bold',
  },
  // Chữ lời khuyên: căn giữa, cách hai bên 15
  bodyText: {
    color: COLORS.white,
    fontSize: 22,
    textAlign: 'center',
    paddingHorizontal: 15,
  },
});