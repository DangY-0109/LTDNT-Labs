// import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
// import * as SplashScreen from 'expo-splash-screen';
// import { useColorScheme } from 'react-native';

// import { AnimatedSplashOverlay } from '@/components/animated-icon';
// import AppTabs from '@/components/app-tabs';

// SplashScreen.preventAutoHideAsync();

// export default function TabLayout() {
//   const colorScheme = useColorScheme();
//   return (
//     <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
//       <AnimatedSplashOverlay />
//       <AppTabs />
//     </ThemeProvider>
//   );
// }
// Stack = kiểu điều hướng xếp chồng màn hình (giống Navigator bên Flutter)
import { Stack } from 'expo-router';

// Layout gốc của app: chỉ một màn hình, ẩn thanh tiêu đề mặc định
export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}