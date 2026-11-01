// Import class Story vừa tạo ở file story.ts
import { Story } from './story';

// ===== CLASS STORYBRAIN: "BỘ NÃO" XỬ LÝ LOGIC ĐIỀU HƯỚNG CÂU CHUYỆN =====
export class StoryBrain {
  // Danh sách toàn bộ đoạn truyện (storyData trong đề).
  // Vị trí trong danh sách chính là chỉ số: đoạn đầu là 0, đoạn tiếp là 1, 2, 3...
  private storyData: Story[] = [
    // Đoạn 0: mở đầu. Chọn 1 sang đoạn 2, chọn 2 sang đoạn 1
    new Story(
      'Xe của bạn bị xẹp lốp trên một con đường vắng. Bạn quyết định đi nhờ xe. Một chiếc xe tải màu gỉ sét dừng lại bên cạnh bạn. Một người đàn ông với đôi mắt vô hồn mở cửa xe và hỏi: "Cần đi nhờ không?"',
      'Đồng ý đi nhờ. Cảm ơn vì sự giúp đỡ!',
      'Khoan đã, tốt hơn là tôi nên hỏi anh ta trước xem anh ta có phải là kẻ giết người không.',
      2,
      1,
    ),
    // Đoạn 1: chọn 1 sang đoạn 2, chọn 2 sang đoạn 3
    new Story(
      'Anh ta chậm rãi gật đầu, không hề tỏ ra khó chịu trước câu hỏi của bạn.',
      'Ít ra anh ta cũng thật thà. Tôi sẽ leo lên xe.',
      'Khoan, tôi biết cách tự thay lốp xe.',
      2,
      3,
    ),
    // Đoạn 2: chọn 1 sang đoạn 5, chọn 2 sang đoạn 4
    new Story(
      'Xe chạy được một lúc thì người lạ bắt đầu kể về mẹ của anh ta. Anh ta càng kể càng tức giận. Bỗng nhiên anh ta quay sang bạn và hỏi: "Bạn có nghĩ tôi là đứa con tệ không?"',
      'Tôi nghĩ anh là một người con tốt. Hãy cùng nghe nhạc cho thư giãn nhé.',
      'Hoặc là anh, hoặc là tôi! Bạn rút con dao ra tự vệ.',
      5,
      4,
    ),
    // Đoạn 3: kết thúc. Chỉ còn một lựa chọn "Bắt đầu lại", lựa chọn 2 để rỗng
    new Story(
      'Bạn từ chối và tự thay lốp xe. Người đàn ông nhún vai rồi lái xe đi mất. Bạn vá xong lốp, tiếp tục hành trình và đến nơi an toàn. Kết thúc.',
      'Bắt đầu lại',
      '',
      0,
      0,
    ),
    // Đoạn 4: kết thúc, chỉ còn nút "Bắt đầu lại"
    new Story(
      'Xe lao qua rào chắn và rơi xuống vực đá lởm chởm bên dưới. Trước giờ phút cuối, bạn mới nhận ra đâm dao vào người đang lái chiếc xe mà mình ngồi trên đó không phải ý hay. Kết thúc.',
      'Bắt đầu lại',
      '',
      0,
      0,
    ),
    // Đoạn 5: kết thúc, chỉ còn nút "Bắt đầu lại"
    new Story(
      'Hai người vừa hát vừa trò chuyện vui vẻ suốt quãng đường. Anh ta thả bạn xuống thị trấn kế tiếp, còn hỏi xem bạn có biết chỗ nào tốt để giấu đồ không. Bạn chỉ cười và vội vã rời đi. Kết thúc.',
      'Bắt đầu lại',
      '',
      0,
      0,
    ),
  ];

  // Chỉ số đoạn truyện hiện tại, bắt đầu từ đoạn 0
  private storyNumber = 0;

  // Lấy nội dung đoạn truyện hiện tại
  getStory(): string {
    return this.storyData[this.storyNumber].storyTitle;
  }

  // Lấy chữ của lựa chọn 1 ở đoạn hiện tại
  getChoice1(): string {
    return this.storyData[this.storyNumber].choice1;
  }

  // Lấy chữ của lựa chọn 2 ở đoạn hiện tại
  getChoice2(): string {
    return this.storyData[this.storyNumber].choice2;
  }

  // Chuyển sang đoạn tiếp theo tùy người dùng chọn 1 hay 2
  nextStory(choiceNumber: number): void {
    // Lấy đoạn hiện tại
    const current = this.storyData[this.storyNumber];
    // Chọn 1 thì nhảy tới nextStory1, chọn 2 thì nhảy tới nextStory2
    this.storyNumber = choiceNumber === 1 ? current.nextStory1 : current.nextStory2;
  }

  // Nút lựa chọn 2 chỉ hiện khi nó có chữ. Đoạn kết thúc để rỗng nên sẽ bị ẩn
  buttonShouldBeVisible(): boolean {
    return this.storyData[this.storyNumber].choice2 !== '';
  }
}