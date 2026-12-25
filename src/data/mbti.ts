import type { Axis, Pole } from '../lib/scoring.ts'

export type GroupId = 'analysts' | 'diplomats' | 'sentinels' | 'explorers'

export const GROUPS: Record<GroupId, { id: GroupId; en: string; vi: string; letters: string; line: string; about: string; marks: string[]; place: string; types: string[] }> = {
  analysts: {
    id: 'analysts', en: 'Analysts', vi: 'Nhóm Phân tích', letters: 'N + T',
    line: 'Tò mò về cách mọi thứ vận hành',
    about: 'Các bạn nhóm Phân tích thích đặt câu hỏi "tại sao" và chưa thấy yên khi chưa có câu trả lời hợp lý. Họ độc lập trong suy nghĩ, mê những bài toán khó và không ngại nghĩ khác số đông.',
    marks: ['Suy luận chặt chẽ', 'Thích ý tưởng mới', 'Độc lập'], place: 'Đài quan sát', types: ['INTJ', 'INTP', 'ENTJ', 'ENTP'],
  },
  diplomats: {
    id: 'diplomats', en: 'Diplomats', vi: 'Nhóm Ngoại giao', letters: 'N + F',
    line: 'Quan tâm đến con người và ý nghĩa',
    about: 'Các bạn nhóm Ngoại giao dễ nhận ra cảm xúc của người khác và luôn tìm ý nghĩa trong việc mình làm. Họ giàu trí tưởng tượng, tin vào điều tốt đẹp và thường là người kết nối cả nhóm.',
    marks: ['Đồng cảm', 'Giàu tưởng tượng', 'Sống có lý tưởng'], place: 'Khu vườn trái tim', types: ['INFJ', 'INFP', 'ENFJ', 'ENFP'],
  },
  sentinels: {
    id: 'sentinels', en: 'Sentinels', vi: 'Nhóm Bảo vệ', letters: 'S + J',
    line: 'Đáng tin cậy và chu đáo',
    about: 'Các bạn nhóm Bảo vệ giữ lời hứa, làm đến nơi đến chốn và để ý đến những chi tiết mà người khác bỏ qua. Nhờ có họ, kế hoạch của lớp mới chạy đúng hẹn.',
    marks: ['Trách nhiệm', 'Có tổ chức', 'Thực tế'], place: 'Ngọn hải đăng', types: ['ISTJ', 'ISFJ', 'ESTJ', 'ESFJ'],
  },
  explorers: {
    id: 'explorers', en: 'Explorers', vi: 'Nhóm Khám phá', letters: 'S + P',
    line: 'Học bằng cách bắt tay vào làm',
    about: 'Các bạn nhóm Khám phá thích trải nghiệm trực tiếp hơn là ngồi nghe lý thuyết. Họ nhanh nhạy, khéo léo, bình tĩnh khi có chuyện bất ngờ và biết tận hưởng hiện tại.',
    marks: ['Linh hoạt', 'Khéo léo', 'Yêu trải nghiệm'], place: 'Trại phiêu lưu', types: ['ISTP', 'ISFP', 'ESTP', 'ESFP'],
  },
}

export const groupOf = (code: string) => Object.values(GROUPS).find((g) => g.types.includes(code))!

export const POLES: Record<Pole, { en: string; vi: string }> = {
  E: { en: 'Extraversion', vi: 'Hướng ngoại' }, I: { en: 'Introversion', vi: 'Hướng nội' },
  S: { en: 'Sensing', vi: 'Giác quan' }, N: { en: 'Intuition', vi: 'Trực giác' },
  T: { en: 'Thinking', vi: 'Lý trí' }, F: { en: 'Feeling', vi: 'Cảm xúc' },
  J: { en: 'Judging', vi: 'Nguyên tắc' }, P: { en: 'Perceiving', vi: 'Linh hoạt' },
}

export const PAIRS: { axis: Axis; question: string; scene: string; sides: { pole: Pole; about: string; quote: string; signs: string[] }[] }[] = [
  {
    axis: 'EI', question: 'Bạn lấy năng lượng từ đâu?', scene: 'Chiều thứ Sáu, lớp rủ nhau đi ăn',
    sides: [
      { pole: 'E', about: 'Nạp năng lượng khi được gặp gỡ, trò chuyện và làm việc cùng người khác.', quote: 'Đi chứ! Rủ thêm lớp bên cạnh cho vui.', signs: ['Nói ra để nghĩ rõ hơn', 'Dễ bắt chuyện', 'Thích không khí sôi động'] },
      { pole: 'I', about: 'Nạp năng lượng khi có khoảng yên tĩnh cho riêng mình hoặc ở cạnh vài người thân.', quote: 'Mình đi một lát thôi nhé, tối mình muốn ở nhà đọc nốt truyện.', signs: ['Nghĩ kỹ rồi mới nói', 'Ít bạn nhưng thân', 'Tập trung sâu'] },
    ],
  },
  {
    axis: 'SN', question: 'Bạn chú ý đến điều gì trước?', scene: 'Lớp đi tham quan bảo tàng',
    sides: [
      { pole: 'S', about: 'Tin vào điều nhìn thấy, nghe thấy, chạm được và những gì đã được kiểm chứng.', quote: 'Chiếc trống này có hoa văn hình chim, bên dưới ghi rõ cả năm tìm thấy.', signs: ['Nhớ chi tiết', 'Thích ví dụ thực tế', 'Làm theo từng bước'] },
      { pole: 'N', about: 'Để ý quy luật, mối liên hệ và những khả năng có thể xảy ra.', quote: 'Không biết người làm chiếc trống này ngày xưa đã nghĩ gì nhỉ?', signs: ['Nhìn bức tranh lớn', 'Hay liên tưởng', 'Thích ý tưởng mới'] },
    ],
  },
  {
    axis: 'TF', question: 'Bạn quyết định dựa vào đâu?', scene: 'Bạn cùng nhóm nộp bài muộn',
    sides: [
      { pole: 'T', about: 'Cân nhắc bằng lý lẽ, tính công bằng và kết quả khách quan.', quote: 'Mình chia lại việc và chốt hạn mới để kịp nộp nhé.', signs: ['Phân tích đúng sai', 'Góp ý thẳng thắn', 'Coi trọng công bằng'] },
      { pole: 'F', about: 'Cân nhắc bằng giá trị cá nhân và ảnh hưởng của quyết định đến mọi người.', quote: 'Dạo này cậu ổn không? Có cần mình đỡ một phần không?', signs: ['Nhạy với cảm xúc', 'Góp ý nhẹ nhàng', 'Coi trọng sự hòa hợp'] },
    ],
  },
  {
    axis: 'JP', question: 'Bạn sắp xếp cuộc sống thế nào?', scene: 'Còn hai tuần nữa là thi học kỳ',
    sides: [
      { pole: 'J', about: 'Thích có kế hoạch, thời hạn rõ ràng và mọi việc được chốt sớm.', quote: 'Mình có lịch ôn từng môn rồi, hôm nay là phần Sinh học.', signs: ['Lên danh sách', 'Đúng hẹn', 'Thích sự ổn định'] },
      { pole: 'P', about: 'Thích để ngỏ lựa chọn, ứng biến theo tình hình và khám phá trên đường đi.', quote: 'Hôm nay đang có hứng học Sử, mình học Sử trước vậy.', signs: ['Ứng biến nhanh', 'Thoải mái với thay đổi', 'Làm việc theo hứng'] },
    ],
  },
]
