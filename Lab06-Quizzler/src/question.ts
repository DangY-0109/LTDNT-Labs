// ===== CLASS QUESTION: ĐỊNH NGHĨA DỮ LIỆU MỘT CÂU HỎI =====
// Mỗi câu hỏi gồm hai thông tin: nội dung câu hỏi và đáp án đúng (true = Đúng, false = Sai)
export class Question {
  // Nội dung câu hỏi hiển thị trên màn hình
  questionText: string;
  // Đáp án đúng của câu hỏi, kiểu boolean chỉ nhận true hoặc false
  questionAnswer: boolean;

  // Constructor: hàm chạy khi tạo một câu hỏi mới, nhận vào hai thông tin ở trên
  constructor(questionText: string, questionAnswer: boolean) {
    this.questionText = questionText;
    this.questionAnswer = questionAnswer;
  }
}