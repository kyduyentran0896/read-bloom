// Cài đặt chung của trang. Sửa nội dung trong dấu nháy kép, không xóa dấu phẩy hay ngoặc.
var SETTINGS={
 "qr":"assets/qr.png",
 "donateText":"Trang này miễn phí và không quảng cáo. Nếu thấy hữu ích, bạn có thể mời mình một ly cà phê để duy trì và viết thêm bài mới.",
 "qrNote":"Quét mã bằng ứng dụng ngân hàng. Cảm ơn bạn rất nhiều!",
 "footNote":"Văn bản gốc từ Project Gutenberg (miền công cộng). Chú thích và bản dịch do ReadBloom biên soạn.<br>© 2026 ReadBloom. Bản dịch, ghi chú, bài tập và thiết kế trang thuộc bản quyền của ReadBloom."
};
// Các bậc đọc: [tên bậc, mức CEFR]
var LV=[["Starter", "A1–A2"], ["Elementary", "A2–B1"], ["Intermediate", "B1–B2"], ["Upper-Int.", "B2–C1"], ["Advanced", "C1–C2"]];
// Mẹo đọc theo bậc (số là thứ tự bậc)
var TIPS={
 "1": ["Đừng dừng lại ở từ lạ. Đọc hết câu, nhìn các từ xung quanh rồi đoán nghĩa trước khi bấm xem.", "Đọc lần 1 để nắm chuyện gì xảy ra, lần 2 mới để ý từ vựng."],
 "2": ["Đọc hết một câu trọn vẹn trước khi dịch từng từ, chú ý các từ nối chỉ thời gian và nguyên nhân.", "Đánh dấu từ khóa chính rồi đoán nghĩa theo ngữ cảnh trước khi mở ghi chú."],
 "3": ["Đọc lướt qua đoạn để nắm mạch ý chính, sau đó đọc kỹ từng câu dài và các cụm từ cố định.", "Chú ý sắc thái cảm xúc, ẩn dụ hoặc chi tiết tương phản giữa các đoạn để hiểu sâu hơn."],
 "4": ["Tách câu phức thành mệnh đề chính và mệnh đề phụ để nắm rõ cấu trúc lập luận.", "Ghi nhớ cách dùng từ trong ngữ cảnh cụ thể thay vì dịch sát từng chữ."],
 "5": ["Tìm câu chủ đề của mỗi đoạn, thường là câu đầu hoặc cuối.", "Câu dài: tách ra chủ ngữ, động từ chính, rồi mới đến phần bổ sung."]
};
// Tên và mô tả các mục trên thanh trên cùng
var CATS={"wotd": {"n": "Word of the Day"}, "idiom": {"n": "Idiom", "d": "Mỗi bài nhỏ giải thích một thành ngữ và câu chuyện đằng sau nó. Nhiều nguồn gốc chỉ là giả thuyết, mình sẽ ghi rõ khi chưa chắc chắn."}, "slang": {"n": "Slang", "d": "Tiếng lóng thú vị: nghĩa, nguồn gốc và cách dùng. Slang thay đổi rất nhanh và hợp với văn nói thân mật hơn văn viết."}};
