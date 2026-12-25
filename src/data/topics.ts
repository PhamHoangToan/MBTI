export type Topic = { slug: string; img: string; title: string; hook: string; minutes: number; intro: string; sections: { h: string; p: string; list?: string[] }[]; practice: { title: string; steps: string[] }; note?: string; next: { href: string; label: string } }

export const TOPICS: Topic[] = [
  {
    slug: 'kham-pha-ban-than', img: 'self', title: 'Khám phá bản thân', hook: 'Bắt đầu từ ba câu hỏi nhỏ', minutes: 4,
    intro: 'Hiểu mình không có nghĩa là tìm ra một nhãn dán chính xác. Đó là việc để ý xem điều gì khiến bạn hào hứng, điều gì làm bạn mệt và bạn coi trọng điều gì.',
    sections: [
      { h: 'Quan sát mình như quan sát một người bạn', p: 'Trong một tuần, thử ghi lại những lúc bạn quên cả thời gian và những lúc bạn chỉ mong xong. Sau bảy ngày, bạn sẽ thấy vài điểm lặp lại. Những điểm đó đáng tin hơn cảm giác nhất thời.' },
      { h: 'Phân biệt sở thích, năng lực và giá trị', p: 'Ba điều này hay bị lẫn với nhau:', list: ['Sở thích là điều bạn muốn làm, kể cả khi chưa giỏi.', 'Năng lực là điều bạn làm tốt hơn nhờ luyện tập.', 'Giá trị là điều bạn không muốn đánh đổi, ví dụ sự trung thực hay thời gian cho gia đình.'] },
      { h: 'Hỏi người hiểu bạn', p: 'Người khác thấy những điểm mạnh mà bạn coi là bình thường. Hãy hỏi ba người: "Khi nào cậu thấy mình làm tốt nhất?" rồi so sánh các câu trả lời.' },
      { h: 'Dùng MBTI đúng cách', p: 'Kết quả trắc nghiệm là điểm khởi đầu để suy ngẫm. Nếu một đoạn mô tả không giống bạn, hãy tin vào trải nghiệm của chính mình. Bạn còn đang lớn và kết quả có thể thay đổi.' },
    ],
    practice: { title: 'trang nhật ký 5 phút', steps: ['Viết một việc hôm nay làm bạn vui', 'Viết một việc làm bạn mệt', 'Viết một điều bạn học được về mình', 'Lặp lại trong bảy ngày rồi đọc lại'] },
    next: { href: '/trac-nghiem', label: 'Làm trắc nghiệm' },
  },
  {
    slug: 'ky-nang-giao-tiep', img: 'communication', title: 'Kỹ năng giao tiếp', hook: 'Nói để được hiểu, nghe để hiểu', minutes: 5,
    intro: 'Giao tiếp tốt không phải là nói nhiều. Người ít nói vẫn có thể giao tiếp rất hay nếu biết lắng nghe và nói đúng điều cần nói.',
    sections: [
      { h: 'Nghe trọn câu trước khi đáp', p: 'Khi người khác nói, ta thường mải nghĩ câu trả lời. Thử đợi họ nói xong, rồi nhắc lại ý chính: "Ý cậu là… đúng không?" Chỉ một câu này đã tránh được rất nhiều hiểu lầm.' },
      { h: 'Nói về mình thay vì trách người kia', p: 'So sánh hai câu sau:', list: ['"Cậu lúc nào cũng trễ!" khiến người nghe muốn cãi lại.', '"Mình thấy lo khi đợi mà không có tin nhắn. Lần sau cậu báo mình nhé?" cho người nghe biết cần làm gì.'] },
      { h: 'Khi phải nói trước lớp', p: 'Run là bình thường. Chuẩn bị thật kỹ câu mở đầu và câu kết, tập nói thành tiếng ba lần, rồi chọn một gương mặt thân thiện ở cuối lớp để nhìn vào.' },
      { h: 'Giao tiếp trên mạng', p: 'Tin nhắn không có giọng điệu nên dễ bị hiểu sai. Nếu đang giận, hãy viết ra nhưng chưa gửi. Đợi 20 phút rồi đọc lại.' },
    ],
    practice: { title: 'thử thách lắng nghe', steps: ['Chọn một người và hỏi: "Hôm nay của cậu thế nào?"', 'Nghe hai phút, không ngắt lời', 'Nhắc lại ý chính bằng lời của bạn', 'Hỏi thêm một câu bắt đầu bằng "Vì sao" hoặc "Thế nào"'] },
    next: { href: '/kham-pha-mbti', label: 'Xem mỗi nhóm giao tiếp ra sao' },
  },
  {
    slug: 'quan-ly-cam-xuc', img: 'emotion', title: 'Quản lý cảm xúc', hook: 'Cảm xúc nào cũng có lý do để xuất hiện', minutes: 5,
    intro: 'Quản lý cảm xúc không phải là cố không buồn, không giận. Đó là nhận ra mình đang cảm thấy gì và chọn cách phản ứng không làm hại mình hay người khác.',
    sections: [
      { h: 'Gọi tên cảm xúc', p: '"Mình khó chịu" là một câu rất rộng. Có thể bạn đang ghen tị, xấu hổ, lo lắng hay kiệt sức. Gọi đúng tên giúp bạn biết mình cần gì: nghỉ ngơi, một lời xin lỗi hay một kế hoạch.' },
      { h: 'Dừng lại trước khi phản ứng', p: 'Khi thấy nóng mặt hoặc tim đập nhanh, hãy thở theo nhịp 4-4-6: hít vào 4 giây, giữ 4 giây, thở ra 6 giây. Lặp lại năm lần rồi mới nói.' },
      { h: 'Cho cảm xúc một lối ra an toàn', p: 'Mỗi người hợp một cách khác nhau:', list: ['Đi bộ hoặc chơi thể thao 20 phút', 'Viết ra giấy, viết xong có thể xé', 'Nghe nhạc, vẽ, nấu ăn', 'Kể với một người bạn tin'] },
      { h: 'Khi nào cần nhờ giúp đỡ', p: 'Nếu bạn buồn hoặc lo kéo dài hơn hai tuần, mất ngủ, không muốn gặp ai hay có ý nghĩ làm đau mình, hãy nói ngay với cha mẹ, thầy cô hoặc phòng tư vấn học đường. Nhờ giúp đỡ là một việc làm dũng cảm.' },
    ],
    practice: { title: 'nhịp thở 4‑4‑6', steps: ['Ngồi thẳng lưng, thả lỏng vai', 'Hít vào bằng mũi trong 4 giây', 'Giữ hơi trong 4 giây', 'Thở ra chậm trong 6 giây, lặp lại năm lần'] },
    note: 'Cần người lắng nghe ngay? Tổng đài quốc gia bảo vệ trẻ em 111 miễn phí và hoạt động 24/7.',
    next: { href: '/goc-kien-thuc/tu-duy-tich-cuc', label: 'Đọc tiếp: Tư duy tích cực' },
  },
  {
    slug: 'lam-viec-nhom', img: 'teamwork', title: 'Kỹ năng làm việc nhóm', hook: 'Khác nhau mới ghép được với nhau', minutes: 4,
    intro: 'Một nhóm toàn người giống nhau thì dễ hòa thuận nhưng cũng dễ bỏ sót. Nhóm tốt là nhóm biết dùng sự khác nhau đó.',
    sections: [
      { h: 'Mười phút đầu tiên quyết định nhiều thứ', p: 'Trước khi lao vào làm, hãy thống nhất bốn điều:', list: ['Sản phẩm cuối trông như thế nào', 'Ai làm phần nào', 'Hạn của từng phần, sớm hơn hạn nộp ít nhất một ngày', 'Liên lạc ở đâu, bao lâu trả lời'] },
      { h: 'Chia việc theo điểm mạnh', p: 'Bạn thích nói có thể thuyết trình, bạn tỉ mỉ kiểm tra lỗi, bạn nhiều ý tưởng lo phần mở đầu. Thỉnh thoảng hãy đổi vai để ai cũng được học thứ mới.' },
      { h: 'Khi có người không làm', p: 'Hỏi riêng trước khi trách trước cả nhóm. Có thể bạn ấy chưa hiểu việc hoặc đang gặp chuyện. Nếu vẫn không thay đổi, cả nhóm cùng nói rõ và nhờ thầy cô hỗ trợ.' },
      { h: 'Bất đồng mà vẫn là bạn', p: 'Tranh luận về ý tưởng, không nhận xét về con người. "Cách này tốn thời gian" khác hẳn "Cậu chẳng biết gì".' },
    ],
    practice: { title: 'bản thỏa thuận nhóm', steps: ['Viết mục tiêu chung trong một câu', 'Mỗi người nói một điểm mạnh của mình', 'Ghi tên và hạn cạnh từng việc', 'Hẹn một buổi kiểm tra giữa chừng'] },
    next: { href: '/kham-pha-mbti', label: 'Tìm hiểu các nhóm tính cách' },
  },
  {
    slug: 'tu-duy-tich-cuc', img: 'positive', title: 'Tư duy tích cực', hook: 'Chưa làm được, chỉ là chưa thôi', minutes: 4,
    intro: 'Tư duy tích cực không phải là lúc nào cũng vui. Đó là nhìn khó khăn đúng kích thước của nó và tin rằng mình có thể làm được điều gì đó.',
    sections: [
      { h: 'Thêm một chữ "chưa"', p: '"Mình không giỏi Toán" nghe như đã xong. "Mình chưa giỏi Toán" mở ra câu hỏi tiếp theo: vậy cần luyện phần nào trước?' },
      { h: 'Kiểm tra lại suy nghĩ tiêu cực', p: 'Khi trong đầu vang lên "Mình thật kém cỏi", hãy hỏi:', list: ['Bằng chứng là gì? Có bằng chứng ngược lại không?', 'Nếu bạn thân nói câu này, mình sẽ đáp thế nào?', 'Một năm nữa chuyện này còn quan trọng không?'] },
      { h: 'So sánh với chính mình hôm qua', p: 'Trên mạng, bạn thấy khoảnh khắc đẹp nhất của người khác và so với ngày bình thường của mình. Hãy so bài làm tháng này với bài làm tháng trước của bạn.' },
      { h: 'Biết ơn điều cụ thể', p: 'Viết "Mình biết ơn vì Lan đã chờ mình ở cổng trường" có tác dụng hơn viết "Mình biết ơn bạn bè". Càng cụ thể, cảm giác càng thật.' },
    ],
    practice: { title: 'ba điều tốt trước khi ngủ', steps: ['Viết ba điều tốt đã xảy ra hôm nay, nhỏ cũng được', 'Ghi vì sao mỗi điều đó xảy ra', 'Chọn một điều để cảm ơn ai đó vào ngày mai'] },
    next: { href: '/ban-do-uoc-mo', label: 'Vẽ bản đồ ước mơ' },
  },
  {
    slug: 'dinh-huong-nghe-nghiep', img: 'orientation', title: 'Định hướng nghề nghiệp', hook: 'Không cần chọn xong ngay hôm nay', minutes: 6,
    intro: 'Ở tuổi học sinh, việc cần làm là khám phá và loại dần. Nhiều người trưởng thành cũng từng đổi nghề vài lần.',
    sections: [
      { h: 'Tìm điểm gặp nhau của bốn câu hỏi', p: 'Một nghề đáng cân nhắc thường trả lời được phần lớn bốn câu này:', list: ['Mình có thích làm việc đó mỗi ngày không?', 'Mình có thể giỏi lên nếu luyện tập không?', 'Xã hội có cần không?', 'Có thể sống được bằng nghề đó không?'] },
      { h: 'Tìm hiểu nghề thật, không chỉ hình ảnh của nghề', p: 'Phim ảnh thường chỉ chiếu phần hấp dẫn. Hãy hỏi người đang làm: "Phần chán nhất trong công việc của cô chú là gì?" Nếu bạn vẫn chấp nhận được, đó là tín hiệu tốt.' },
      { h: 'Thử nhỏ trước khi chọn lớn', p: 'Tham gia câu lạc bộ, học một khóa miễn phí, làm một sản phẩm nhỏ, xin đi theo quan sát một ngày. Mỗi lần thử cho bạn nhiều thông tin hơn mười giờ đọc mạng.' },
      { h: 'Khi ý kiến của gia đình khác với bạn', p: 'Hãy hỏi cha mẹ lo điều gì, rồi đưa ra thông tin cụ thể: học ở đâu, học phí, cơ hội việc làm. Cuộc nói chuyện sẽ dễ hơn khi hai bên cùng nhìn vào dữ kiện.' },
    ],
    practice: { title: 'phỏng vấn một người đi làm', steps: ['Chọn một người làm nghề bạn tò mò', 'Hỏi một ngày làm việc của họ diễn ra thế nào', 'Hỏi điều họ thích nhất và mệt nhất', 'Ghi lại: mình có muốn tìm hiểu tiếp không?'] },
    next: { href: '/nghe-nghiep', label: 'Khám phá các nghề' },
  },
]
