// ===== PHẦN 1: IMPORT THƯ VIỆN =====
// useState lưu trạng thái, khi trạng thái đổi thì giao diện tự vẽ lại (giống setState bên Flutter)
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
// router dùng để chuyển màn hình (giống Navigator bên Flutter)
import { router } from 'expo-router';
// SafeAreaView chỉ cần tránh thanh home ở phía dưới nên mình chọn edges bottom
import { SafeAreaView } from 'react-native-safe-area-context';
// Thanh trượt để chọn chiều cao
import Slider from '@react-native-community/slider';
// Các widget và hằng số tự viết ở các file khác
import BottomButton from '../components/bottom_button';
import IconContent from '../components/icon_content';
import ReusableCard from '../components/reusable_card';
import RoundIconButton from '../components/round_icon_button';
import { COLORS, labelTextStyle, numberTextStyle } from '../constants';

// Kiểu dữ liệu cho giới tính: nam, nữ, hoặc chưa chọn (null)
type Gender = 'male' | 'female' | null;

// ===== PHẦN 2: COMPONENT CHÍNH (INPUTPAGE) =====
export default function Index() {
  // Bốn biến trạng thái: giới tính, chiều cao (cm), cân nặng (kg), tuổi
  const [gender, setGender] = useState<Gender>(null);
  const [height, setHeight] = useState(180);
  const [weight, setWeight] = useState(60);
  const [age, setAge] = useState(30);

  // Hàm chạy khi bấm CALCULATE: chuyển sang màn hình kết quả (giống Navigator.push)
  // Gửi kèm chiều cao và cân nặng qua params, màn hình kết quả sẽ nhận và tính BMI
  const onCalculate = () => {
    router.push({
      pathname: '/results',
      params: { height: String(height), weight: String(weight) },
    });
  };

  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      {/* Hàng 1: hai thẻ chọn giới tính nằm ngang */}
      <View style={styles.row}>
        <ReusableCard
          // Thẻ nào đang được chọn thì dùng màu sáng, ngược lại dùng màu tối
          color={gender === 'male' ? COLORS.activeCard : COLORS.inactiveCard}
          onPress={() => setGender('male')}
        >
          <IconContent icon="mars" label="MALE" />
        </ReusableCard>
        <ReusableCard
          color={gender === 'female' ? COLORS.activeCard : COLORS.inactiveCard}
          onPress={() => setGender('female')}
        >
          <IconContent icon="venus" label="FEMALE" />
        </ReusableCard>
      </View>

      {/* Hàng 2: thẻ chiều cao với thanh trượt */}
      <View style={styles.row}>
        <ReusableCard color={COLORS.activeCard}>
          <Text style={labelTextStyle}>HEIGHT</Text>
          {/* Số chiều cao lớn và đơn vị cm nhỏ nằm cùng một dòng */}
          <View style={styles.heightRow}>
            <Text style={numberTextStyle}>{height}</Text>
            <Text style={labelTextStyle}>cm</Text>
          </View>
          {/* Thanh trượt từ 120 đến 220 cm, mỗi bước 1 cm */}
          <Slider
            style={styles.slider}
            minimumValue={120}
            maximumValue={220}
            step={1}
            value={height}
            // Khi kéo thanh trượt thì cập nhật chiều cao, làm tròn thành số nguyên
            onValueChange={(value) => setHeight(Math.round(value))}
            // Phần đã kéo màu trắng, phần chưa kéo màu xám, núm tròn màu hồng
            minimumTrackTintColor={COLORS.white}
            maximumTrackTintColor={COLORS.label}
            thumbTintColor={COLORS.bottomButton}
          />
        </ReusableCard>
      </View>

      {/* Hàng 3: hai thẻ cân nặng và tuổi nằm ngang */}
      <View style={styles.row}>
        <ReusableCard color={COLORS.activeCard}>
          <Text style={labelTextStyle}>WEIGHT</Text>
          <Text style={numberTextStyle}>{weight}</Text>
          <View style={styles.buttonRow}>
            {/* Nút trừ giảm cân nặng, Math.max giữ cho cân nặng không xuống dưới 1 */}
            <RoundIconButton icon="minus" onPress={() => setWeight(Math.max(1, weight - 1))} />
            <RoundIconButton icon="plus" onPress={() => setWeight(weight + 1)} />
          </View>
        </ReusableCard>
        <ReusableCard color={COLORS.activeCard}>
          <Text style={labelTextStyle}>AGE</Text>
          <Text style={numberTextStyle}>{age}</Text>
          <View style={styles.buttonRow}>
            <RoundIconButton icon="minus" onPress={() => setAge(Math.max(1, age - 1))} />
            <RoundIconButton icon="plus" onPress={() => setAge(age + 1)} />
          </View>
        </ReusableCard>
      </View>

      {/* Nút CALCULATE ở cuối màn hình */}
      <BottomButton title="CALCULATE" onPress={onCalculate} />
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
  // Mỗi hàng chiếm một phần chiều cao bằng nhau, các thẻ bên trong xếp ngang
  row: {
    flex: 1,
    flexDirection: 'row',
  },
  // Dòng chứa số chiều cao và chữ cm, căn theo đường chân chữ cho đẹp
  heightRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  // Thanh trượt chiếm gần hết chiều ngang của thẻ
  slider: {
    width: '90%',
    height: 40,
  },
  // Hai nút tròn xếp ngang, cách nhau 10
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },
});