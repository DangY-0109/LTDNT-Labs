// Stack = kiểu điều hướng xếp chồng màn hình (giống Navigator.push/pop bên Flutter)
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { COLORS } from '../constants';

// Layout gốc của app: khai báo hai màn hình và kiểu thanh tiêu đề của chúng
export default function RootLayout() {
  return (
    <>
      {/* Thanh tiêu đề sáng nên chữ thanh trạng thái để màu tối */}
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          // Thanh tiêu đề màu sáng, chữ và nút quay lại màu tối giống hình thầy
          headerStyle: { backgroundColor: '#F3EDF7' },
          headerTintColor: '#1C1B1F',
          headerTitleStyle: { fontWeight: 'normal', fontSize: 16 },
          // Nền của phần thân mọi màn hình
          contentStyle: { backgroundColor: COLORS.background },
        }}
      >
        {/* Màn hình 1: nhập thông tin, ứng với file index.tsx */}
        <Stack.Screen name="index" options={{ title: 'BMI CALCULATOR' }} />
        {/* Màn hình 2: kết quả, ứng với file results.tsx */}
        <Stack.Screen name="results" options={{ title: 'BMI CALCULATOR RESULTS' }} />
      </Stack>
    </>
  );
}