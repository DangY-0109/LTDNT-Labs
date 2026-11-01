// ===== CLASS STORY: DỮ LIỆU MỘT ĐOẠN TRUYỆN =====
// Mỗi đoạn truyện gồm nội dung, hai lựa chọn, và chỉ số đoạn tiếp theo ứng với mỗi lựa chọn
export class Story {
  // Nội dung đoạn truyện hiển thị trên màn hình (storyTitle trong đề)
  storyTitle: string;
  // Chữ hiển thị trên nút lựa chọn 1 (nút đỏ) và lựa chọn 2 (nút xanh)
  choice1: string;
  choice2: string;
  // Chỉ số đoạn truyện tiếp theo trong danh sách nếu người dùng chọn 1 hoặc 2
  nextStory1: number;
  nextStory2: number;

  // Constructor: hàm chạy khi tạo một đoạn truyện mới, nhận vào đủ năm thông tin ở trên
  constructor(
    storyTitle: string,
    choice1: string,
    choice2: string,
    nextStory1: number,
    nextStory2: number,
  ) {
    this.storyTitle = storyTitle;
    this.choice1 = choice1;
    this.choice2 = choice2;
    this.nextStory1 = nextStory1;
    this.nextStory2 = nextStory2;
  }
}