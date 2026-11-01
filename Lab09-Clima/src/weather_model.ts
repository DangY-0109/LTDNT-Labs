// ===== CLASS WEATHERMODEL: LƯU DỮ LIỆU THỜI TIẾT ĐÃ ĐƯỢC LỌC TỪ JSON =====
export class WeatherModel {
  // Tên thành phố và mã quốc gia (ví dụ "Hanoi", "VN")
  cityName: string;
  country: string;
  // Mô tả thời tiết (ví dụ "overcast clouds") và mã icon (ví dụ "04d") để lấy hình từ OpenWeatherMap
  description: string;
  icon: string;
  // Nhiệt độ hiện tại, nhiệt độ cảm nhận, thấp nhất, cao nhất (đơn vị độ C)
  temp: number;
  feelsLike: number;
  tempMin: number;
  tempMax: number;
  // Độ ẩm (phần trăm) và tốc độ gió (mét trên giây)
  humidity: number;
  windSpeed: number;
  // Giờ địa phương của thành phố, dạng chữ (ví dụ "11:24 PM")
  localTime: string;

  // Constructor: nhận đủ các thông tin ở trên và gán vào đối tượng
  constructor(
    cityName: string,
    country: string,
    description: string,
    icon: string,
    temp: number,
    feelsLike: number,
    tempMin: number,
    tempMax: number,
    humidity: number,
    windSpeed: number,
    localTime: string,
  ) {
    this.cityName = cityName;
    this.country = country;
    this.description = description;
    this.icon = icon;
    this.temp = temp;
    this.feelsLike = feelsLike;
    this.tempMin = tempMin;
    this.tempMax = tempMax;
    this.humidity = humidity;
    this.windSpeed = windSpeed;
    this.localTime = localTime;
  }

  // Hàm tĩnh: nhận cục JSON thô từ API rồi tạo ra một WeatherModel (giống factory fromJson bên Flutter)
  static fromJson(json: any): WeatherModel {
    // API trả về "dt" là thời điểm đo (giây, tính theo giờ UTC) và "timezone" là độ lệch múi giờ (giây)
    // Cộng hai số này rồi đổi sang mili giây thì được giờ địa phương của thành phố
    const local = new Date((json.dt + json.timezone) * 1000);
    // Dùng các hàm UTC vì mình đã tự cộng múi giờ ở trên rồi
    let hours = local.getUTCHours();
    const minutes = local.getUTCMinutes();
    // Đổi sang kiểu 12 giờ có AM/PM giống hình thầy
    const suffix = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    const localTime = `${hours}:${String(minutes).padStart(2, '0')} ${suffix}`;

    return new WeatherModel(
      json.name,
      json.sys.country,
      json.weather[0].description,
      json.weather[0].icon,
      json.main.temp,
      json.main.feels_like,
      json.main.temp_min,
      json.main.temp_max,
      json.main.humidity,
      json.wind.speed,
      localTime,
    );
  }
}