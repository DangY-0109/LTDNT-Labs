// expo-location là thư viện lấy vị trí GPS (tương đương geolocator bên Flutter)
import * as Location from 'expo-location';

// Hàm lấy vị trí hiện tại, trả về vĩ độ và kinh độ
export async function getCurrentLocation(): Promise<{ latitude: number; longitude: number }> {
  // Xin quyền truy cập vị trí. Lần đầu sẽ có hộp thoại hỏi người dùng cho phép hay không
  const { status } = await Location.requestForegroundPermissionsAsync();

  // Người dùng từ chối thì báo lỗi để nơi gọi hàm xử lý tiếp (ở đây là chuyển sang Hà Nội)
  if (status !== 'granted') {
    throw new Error('Bạn chưa cấp quyền truy cập vị trí.');
  }

  // Lấy vị trí hiện tại, độ chính xác vừa phải cho nhanh
  const position = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });

  // Chỉ trả về hai con số cần dùng
  return {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
  };
}