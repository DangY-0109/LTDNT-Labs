// Import API key và class WeatherModel vừa tạo
import { API_KEY } from './constants';
import { WeatherModel } from './weather_model';

// Địa chỉ API "thời tiết hiện tại" của OpenWeatherMap
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Hàm chung gọi API: nhận phần điều kiện tìm kiếm (theo tên thành phố hoặc theo tọa độ)
// rồi trả về một WeatherModel. Dùng "async/await" để chờ kết quả từ mạng
async function fetchWeather(query: string): Promise<WeatherModel> {
  // Chưa dán API key thì báo lỗi rõ ràng, khỏi mất công đoán nguyên nhân
  if (API_KEY.startsWith('DÁN')) {
    throw new Error('Bạn chưa dán API key vào file src/constants.ts.');
  }

  // Ghép địa chỉ đầy đủ: units=metric để lấy nhiệt độ theo độ C, appid là API key
  const url = `${BASE_URL}?${query}&units=metric&appid=${API_KEY}`;

  // Gọi API bằng fetch (tương đương http.get bên Flutter). Mất mạng thì fetch sẽ báo lỗi
  let response: Response;
  try {
    response = await fetch(url);
  } catch {
    throw new Error('Không kết nối được mạng. Hãy kiểm tra Wi-Fi.');
  }

  // Kiểm tra mã trạng thái: 404 là không có thành phố, 401 là API key chưa đúng hoặc chưa kích hoạt
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Không tìm thấy thành phố này. Hãy kiểm tra lại tên.');
    }
    if (response.status === 401) {
      throw new Error('API key chưa hợp lệ hoặc chưa kích hoạt (có thể mất vài giờ sau khi đăng ký).');
    }
    throw new Error(`Lỗi từ máy chủ (mã ${response.status}).`);
  }

  // Đọc nội dung trả về dạng JSON rồi đổi thành WeatherModel
  const json = await response.json();
  return WeatherModel.fromJson(json);
}

// Lấy thời tiết theo tên thành phố. encodeURIComponent giúp tên có dấu hoặc khoảng trắng không làm hỏng địa chỉ
export function getWeatherByCity(city: string): Promise<WeatherModel> {
  return fetchWeather(`q=${encodeURIComponent(city)}`);
}

// Lấy thời tiết theo tọa độ GPS (vĩ độ lat, kinh độ lon)
export function getWeatherByLocation(lat: number, lon: number): Promise<WeatherModel> {
  return fetchWeather(`lat=${lat}&lon=${lon}`);
}