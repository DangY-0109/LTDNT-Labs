// Stack = kiểu điều hướng xếp chồng màn hình (giống Navigator bên Flutter)
import { Stack } from 'expo-router';

// Layout gốc của app: chỉ một màn hình, ẩn thanh tiêu đề mặc định
export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}