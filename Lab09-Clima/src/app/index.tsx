// ===== PHẦN 1: IMPORT THƯ VIỆN =====
// useState lưu trạng thái, useEffect chạy một việc khi màn hình vừa mở (giống initState bên Flutter)
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// Bộ icon Material Design: tìm kiếm, vị trí, giọt nước, gió, nhiệt kế
import { MaterialIcons } from '@expo/vector-icons';
// Các file tự viết ở các bước trước
import { getCurrentLocation } from '../location';
import { getWeatherByCity, getWeatherByLocation } from '../networking';
import { WeatherModel } from '../weather_model';

// ===== PHẦN 2: COMPONENT NHỎ HIỂN THỊ MỘT Ô THÔNG TIN (Humidity, Wind Speed...) =====
// Nhận vào tên icon, nhãn và giá trị, trả về một ô bo góc
function InfoTile({
  icon,
  label,
  value,
}: {
  icon: React.ComponentProps<typeof MaterialIcons>['name'];
  label: string;
  value: string;
}) {
  return (
    <View style={styles.tile}>
      <MaterialIcons name={icon} size={22} color="#2196F3" />
      <View style={styles.tileTextBox}>
        <Text style={styles.tileLabel}>{label}</Text>
        <Text style={styles.tileValue}>{value}</Text>
      </View>
    </View>
  );
}

// ===== PHẦN 3: COMPONENT CHÍNH CỦA MÀN HÌNH =====
export default function Index() {
  // Biến trạng thái: chữ đang gõ trong ô tìm kiếm
  const [cityInput, setCityInput] = useState('');
  // Dữ liệu thời tiết đang hiển thị, ban đầu là null (chưa có)
  const [weather, setWeather] = useState<WeatherModel | null>(null);
  // Đang tải dữ liệu hay không, dùng để hiện vòng xoay tải
  const [loading, setLoading] = useState(true);
  // Thông báo lỗi, rỗng nghĩa là không có lỗi
  const [error, setError] = useState('');

  // Chạy một lần khi mở app: lấy thời tiết theo vị trí GPS, nếu không được thì dùng Hà Nội
  useEffect(() => {
    const loadInitialWeather = async () => {
      setLoading(true);
      setError('');
      try {
        // Thử lấy vị trí GPS rồi gọi API theo tọa độ
        const { latitude, longitude } = await getCurrentLocation();
        setWeather(await getWeatherByLocation(latitude, longitude));
      } catch {
        // Không lấy được vị trí (bị từ chối quyền, v.v.) thì dùng Hà Nội như hình thầy
        try {
          setWeather(await getWeatherByCity('Hanoi'));
        } catch (e) {
          setError(e instanceof Error ? e.message : 'Đã có lỗi xảy ra.');
        }
      } finally {
        // Dù thành công hay lỗi cũng tắt vòng xoay tải
        setLoading(false);
      }
    };
    loadInitialWeather();
  }, []);

  // Hàm chạy khi bấm nút Search (hoặc bấm Enter trên bàn phím)
  const handleSearch = async () => {
    const city = cityInput.trim();
    // Ô trống thì không làm gì cả
    if (city === '') {
      return;
    }
    // Ẩn bàn phím cho gọn
    Keyboard.dismiss();
    setLoading(true);
    setError('');
    try {
      // Gọi API theo tên thành phố rồi cập nhật dữ liệu, giao diện tự vẽ lại
      setWeather(await getWeatherByCity(city));
    } catch (e) {
      // Tìm không thấy hoặc lỗi mạng thì hiện thông báo, dữ liệu cũ vẫn được giữ lại
      setError(e instanceof Error ? e.message : 'Đã có lỗi xảy ra.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Thẻ lớn chứa toàn bộ nội dung, nền trắng bo góc */}
        <View style={styles.card}>
          {/* Tiêu đề ứng dụng */}
          <Text style={styles.title}>Weather App</Text>

          {/* Hàng tìm kiếm: ô nhập tên thành phố và nút Search */}
          <View style={styles.searchRow}>
            <View style={styles.inputBox}>
              <MaterialIcons name="search" size={20} color="#777" />
              <TextInput
                style={styles.input}
                placeholder="Enter city name (e.g. London)"
                placeholderTextColor="#999"
                value={cityInput}
                // Mỗi lần gõ chữ thì cập nhật biến cityInput
                onChangeText={setCityInput}
                // Bấm Enter trên bàn phím cũng tìm kiếm
                onSubmitEditing={handleSearch}
                returnKeyType="search"
              />
            </View>
            <Pressable
              onPress={handleSearch}
              style={({ pressed }) => [styles.searchButton, pressed && styles.pressed]}
            >
              <MaterialIcons name="search" size={18} color="#FFFFFF" />
              <Text style={styles.searchButtonText}>Search</Text>
            </Pressable>
          </View>

          {/* Đang tải thì hiện vòng xoay (tương đương flutter_spinkit) */}
          {loading && <ActivityIndicator size="large" color="#2196F3" style={styles.loader} />}

          {/* Có lỗi thì hiện chữ đỏ */}
          {error !== '' && <Text style={styles.errorText}>{error}</Text>}

          {/* Có dữ liệu thời tiết thì hiển thị. Dấu && nghĩa là chỉ vẽ khi weather khác null */}
          {weather && (
            <>
              {/* Tên thành phố kèm icon vị trí và giờ địa phương */}
              <View style={styles.cityRow}>
                <MaterialIcons name="location-on" size={20} color="#2196F3" />
                <Text style={styles.cityText}>
                  {weather.cityName}, {weather.country}
                </Text>
              </View>
              <Text style={styles.timeText}>{weather.localTime} local time</Text>

              {/* Khối thời tiết chính: icon, mô tả, nhiệt độ */}
              <View style={styles.mainBox}>
                {/* Icon thời tiết lấy trực tiếp từ OpenWeatherMap theo mã icon trong dữ liệu API,
                    nên icon tự đổi theo thời tiết (nắng, mây, mưa...) */}
                <Image
                  source={{ uri: `https://openweathermap.org/img/wn/${weather.icon}@4x.png` }}
                  style={styles.weatherIcon}
                />
                <Text style={styles.descriptionText}>{weather.description}</Text>
                {/* Math.round làm tròn nhiệt độ thành số nguyên */}
                <Text style={styles.tempText}>{Math.round(weather.temp)}°C</Text>
                <Text style={styles.feelsText}>Feels like {Math.round(weather.feelsLike)}°C</Text>

                {/* Lưới 2x2 các ô thông tin chi tiết */}
                <View style={styles.tileRow}>
                  <InfoTile icon="water-drop" label="Humidity" value={`${weather.humidity}%`} />
                  <InfoTile icon="air" label="Wind Speed" value={`${weather.windSpeed} m/s`} />
                </View>
                <View style={styles.tileRow}>
                  <InfoTile icon="thermostat" label="Min Temp" value={`${Math.round(weather.tempMin)}°C`} />
                  <InfoTile icon="thermostat" label="Max Temp" value={`${Math.round(weather.tempMax)}°C`} />
                </View>
              </View>
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ===== PHẦN 4: STYLE (GIAO DIỆN) =====
const styles = StyleSheet.create({
  // Khung ngoài: nền xanh nhạt giống hình thầy
  container: {
    flex: 1,
    backgroundColor: '#E8EEFF',
  },
  // Cho phép cuộn khi nội dung dài hơn màn hình (màn hình nhỏ hoặc có bàn phím)
  scrollContent: {
    padding: 14,
  },
  // Thẻ lớn nền trắng mờ, bo góc
  card: {
    backgroundColor: '#F6F8FF',
    borderRadius: 20,
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1C1B1F',
    marginBottom: 14,
  },
  // Hàng tìm kiếm: ô nhập chiếm phần lớn, nút Search bên phải
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  inputBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#BBB',
    borderRadius: 10,
    paddingHorizontal: 8,
    backgroundColor: '#FFFFFF',
  },
  input: {
    flex: 1,
    height: 44,
    marginLeft: 6,
    fontSize: 14,
    color: '#1C1B1F',
  },
  // Nút Search màu xanh dương
  searchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    height: 44,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: '#2196F3',
  },
  pressed: { opacity: 0.7 },
  searchButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  loader: { marginTop: 20 },
  errorText: {
    marginTop: 14,
    color: '#D32F2F',
    textAlign: 'center',
    fontSize: 14,
  },
  // Dòng tên thành phố, căn giữa
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
  },
  cityText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1C1B1F',
    marginLeft: 4,
  },
  timeText: {
    textAlign: 'center',
    color: '#999',
    fontSize: 12,
    marginTop: 2,
  },
  // Khối thời tiết chính, nền trắng bo góc
  mainBox: {
    marginTop: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
  },
  weatherIcon: {
    width: 110,
    height: 110,
  },
  descriptionText: {
    fontSize: 14,
    color: '#444',
  },
  tempText: {
    fontSize: 44,
    fontWeight: 'bold',
    color: '#1C1B1F',
    marginTop: 4,
  },
  feelsText: {
    fontSize: 12,
    color: '#999',
    marginBottom: 12,
  },
  // Mỗi hàng chứa hai ô thông tin nằm ngang, cách nhau 10
  tileRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  tile: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    borderRadius: 10,
    padding: 10,
  },
  tileTextBox: { marginLeft: 8 },
  tileLabel: {
    fontSize: 11,
    color: '#777',
  },
  tileValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1C1B1F',
  },
});