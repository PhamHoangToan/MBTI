import type { Axis, Pole } from '../lib/scoring.ts'

export type Question = { id: number; axis: Axis; situation: string; left: Pole; a: string; b: string }

type Row = [situation: string, left: Pole, a: string, b: string]

const BANK: Record<Axis, Row[]> = {
  EI: [
    ['Ra chơi giữa giờ, bạn thường', 'E', 'Tụ tập nói chuyện với cả nhóm', 'Ngồi với một người bạn thân hoặc ở một mình'],
    ['Sau một tuần học căng thẳng, bạn lấy lại năng lượng bằng cách', 'I', 'Ở nhà, làm điều mình thích một mình', 'Rủ bạn bè đi chơi'],
    ['Khi thầy cô đặt câu hỏi, bạn thường', 'E', 'Giơ tay nói luôn, vừa nói vừa nghĩ', 'Nghĩ kỹ trong đầu rồi mới phát biểu'],
    ['Vào một lớp học mới, bạn', 'I', 'Chờ người khác bắt chuyện trước', 'Chủ động làm quen với vài người ngay hôm đầu'],
    ['Bạn thấy thoải mái hơn khi', 'E', 'Quen biết thật nhiều người', 'Có ít bạn nhưng rất thân'],
    ['Gặp chuyện buồn, bạn thường', 'I', 'Tự suy ngẫm một thời gian đã', 'Tìm người để kể ngay'],
    ['Ở buổi sinh nhật đông người, bạn', 'E', 'Càng về cuối càng hào hứng', 'Vui, nhưng một lúc sau là muốn về'],
    ['Khi ôn bài, bạn học vào hơn nếu', 'I', 'Có không gian yên tĩnh cho riêng mình', 'Học cùng bạn và giảng cho nhau nghe'],
    ['Bạn bè thường nhận xét bạn là người', 'E', 'Dễ gần, hay khuấy động không khí', 'Trầm, thân rồi mới nói nhiều'],
    ['Nếu được chọn một hoạt động ngoại khóa, bạn chọn', 'I', 'Một góc đọc sách, vẽ hoặc lập trình', 'Một ngày hội có trò chơi tập thể'],
  ],
  SN: [
    ['Khi nghe thầy cô giảng bài, bạn thích', 'S', 'Ví dụ cụ thể và từng bước làm', 'Ý tưởng lớn đứng sau bài học'],
    ['Đọc một câu chuyện, bạn chú ý nhiều hơn đến', 'N', 'Ẩn ý và điều tác giả muốn gửi gắm', 'Diễn biến và chi tiết thực tế'],
    ['Khi lắp ráp một món đồ mới, bạn', 'S', 'Làm theo hướng dẫn từng bước', 'Nhìn hình tổng thể rồi tự mày mò'],
    ['Bạn hay nghĩ về', 'N', 'Những khả năng có thể xảy ra trong tương lai', 'Những việc đang diễn ra trước mắt'],
    ['Khi kể lại một chuyến đi, bạn thường', 'S', 'Kể theo trình tự, đủ chi tiết', 'Kể cảm nhận chung và những liên tưởng'],
    ['Bạn thấy hứng thú hơn với câu hỏi', 'N', '"Nếu như… thì sao?"', '"Cái này dùng để làm gì?"'],
    ['Khi giải một bài toán, bạn thích', 'S', 'Dùng cách đã học và chắc chắn đúng', 'Thử một cách mới dù chưa biết có ra không'],
    ['Bạn tin tưởng hơn vào', 'N', 'Trực giác của mình', 'Kinh nghiệm và bằng chứng đã có'],
    ['Khi làm bài thuyết trình, bạn chú trọng', 'S', 'Số liệu, ví dụ và thông tin chính xác', 'Thông điệp và cách nhìn mới lạ'],
    ['Trong giờ học, đầu óc bạn thường', 'N', 'Bay sang một ý tưởng khác', 'Bám theo nội dung đang học'],
  ],
  TF: [
    ['Khi bạn thân làm sai, bạn thường', 'T', 'Nói thẳng chỗ sai để bạn ấy sửa', 'Để ý cảm xúc của bạn ấy trước rồi mới góp ý'],
    ['Khi phải đưa ra quyết định khó, bạn dựa vào', 'F', 'Điều mình thấy đúng với mọi người liên quan', 'Lý lẽ và phân tích được mất'],
    ['Trong một cuộc tranh luận, điều quan trọng hơn là', 'T', 'Tìm ra ý kiến hợp lý nhất', 'Mọi người vẫn tôn trọng và hiểu nhau'],
    ['Lời khen khiến bạn vui hơn là', 'F', '"Có bạn ở đây, mình thấy yên tâm hẳn"', '"Bạn giải quyết vấn đề giỏi thật"'],
    ['Khi một bạn trong nhóm không làm phần việc của mình, bạn', 'T', 'Nhắc lại phân công và hạn nộp', 'Hỏi xem bạn ấy có đang gặp chuyện gì không'],
    ['Xem một bộ phim, bạn dễ', 'F', 'Xúc động theo nhân vật', 'Để ý chỗ chưa hợp lý trong cốt truyện'],
    ['Theo bạn, một người lớp trưởng tốt trước hết cần', 'T', 'Công bằng, áp dụng quy định như nhau', 'Thấu hiểu hoàn cảnh của từng bạn'],
    ['Khi bạn bè tâm sự chuyện buồn, bạn thường', 'F', 'Lắng nghe và ở bên cạnh', 'Giúp tìm cách giải quyết'],
    ['Khi nhận góp ý về bài làm, bạn', 'T', 'Xem góp ý đó đúng hay sai', 'Dễ nghĩ ngợi về cách người ta nói'],
    ['Nếu phải chọn, bạn muốn mọi người nhớ đến mình là người', 'F', 'Ấm áp', 'Sáng suốt'],
  ],
  JP: [
    ['Có bài tập nộp vào tuần sau, bạn', 'J', 'Chia nhỏ ra và làm dần từ sớm', 'Đợi có hứng, thường làm dồn gần hạn'],
    ['Khi đi chơi xa, bạn thích', 'P', 'Đến nơi rồi tính, thấy gì hay thì ghé', 'Có lịch trình rõ ràng trước khi đi'],
    ['Góc học tập của bạn thường', 'J', 'Ngăn nắp, món nào có chỗ của món đó', 'Hơi bừa nhưng bạn vẫn biết đồ ở đâu'],
    ['Khi kế hoạch thay đổi vào phút chót, bạn', 'P', 'Thấy bình thường, có khi còn thú vị', 'Thấy khó chịu vì đã chuẩn bị rồi'],
    ['Bạn thấy nhẹ người hơn khi', 'J', 'Mọi việc đã được quyết định xong', 'Vẫn còn nhiều lựa chọn để ngỏ'],
    ['Trong ngày nghỉ, bạn thường', 'P', 'Thích gì làm nấy', 'Có danh sách việc muốn làm'],
    ['Khi làm dự án nhóm, bạn hay là người', 'J', 'Lên thời hạn và nhắc tiến độ', 'Ứng biến khi có việc phát sinh'],
    ['Bạn thường làm việc theo kiểu', 'P', 'Làm song song vài việc, chuyển qua chuyển lại', 'Xong việc này rồi mới sang việc khác'],
    ['Với nội quy và quy định, bạn', 'J', 'Thấy yên tâm khi có quy tắc rõ ràng', 'Thấy nên linh hoạt tùy tình huống'],
    ['Đồ dùng cho ngày mai đi học, bạn', 'P', 'Sáng dậy soạn cũng kịp', 'Soạn sẵn từ tối hôm trước'],
  ],
}

// Trộn xen kẽ bốn cặp để người làm không đoán được câu đang đo điều gì.
export const QUESTIONS: Question[] = BANK.EI.flatMap((_, i) =>
  (['EI', 'SN', 'TF', 'JP'] as const).map((axis, k) => {
    const [situation, left, a, b] = BANK[axis][i]
    return { id: i * 4 + k + 1, axis, situation, left, a, b }
  }),
)
