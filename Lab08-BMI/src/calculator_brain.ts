// ===== CLASS CALCULATORBRAIN: "BỘ NÃO" TÍNH CHỈ SỐ BMI =====
export class CalculatorBrain {
  // Chỉ số BMI đã tính, lưu lại để các hàm bên dưới dùng chung
  private bmi: number;

  // Constructor: nhận chiều cao (cm) và cân nặng (kg), tính BMI ngay khi tạo đối tượng
  // Công thức: BMI = cân nặng / (chiều cao / 100)^2, chia 100 để đổi cm sang mét
  constructor(height: number, weight: number) {
    this.bmi = weight / Math.pow(height / 100, 2);
  }

  // Trả về BMI dưới dạng chữ, làm tròn một chữ số thập phân (ví dụ "16.6")
  calculateBMI(): string {
    return this.bmi.toFixed(1);
  }

  // Phân loại theo BMI: từ 25 trở lên là Overweight, trên 18.5 là Normal, còn lại là Underweight
  getResult(): string {
    if (this.bmi >= 25) {
      return 'Overweight';
    } else if (this.bmi > 18.5) {
      return 'Normal';
    } else {
      return 'Underweight';
    }
  }

  // Lời khuyên tương ứng với từng nhóm
  getInterpretation(): string {
    if (this.bmi >= 25) {
      return 'You have a higher than normal body weight. Try to exercise more.';
    } else if (this.bmi > 18.5) {
      return 'You have a normal body weight. Good job!';
    } else {
      return 'You have a lower than normal body weight. You can eat a bit more.';
    }
  }
}