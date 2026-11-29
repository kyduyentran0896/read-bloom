// Cài đặt chung của trang. Sửa nội dung trong dấu nháy kép, không xóa dấu phẩy hay ngoặc.
var SETTINGS={
 "qr":"assets/qr.png",
 "donateText":"Trang này miễn phí và không quảng cáo. Nếu thấy hữu ích, bạn có thể mời mình một ly cà phê để mình viết thêm bài.",
 "qrNote":"Quét mã bằng ứng dụng ngân hàng. Cảm ơn bạn rất nhiều!",
 "footNote":"Văn bản gốc từ Project Gutenberg (miền công cộng). Chú thích và bản dịch do English with Kristen biên soạn.<br>© 2026 English with Kristen. Bản dịch, ghi chú, bài tập và thiết kế trang thuộc bản quyền của English with Kristen."
};
// Các bậc đọc: [tên bậc, mức CEFR]
var LV=[["Starter", "A1–A2"], ["Elementary", "A2–B1"], ["Intermediate", "B1–B2"], ["Upper-Int.", "B2–C1"], ["Advanced", "C1–C2"]];
// Mẹo đọc theo bậc (số là thứ tự bậc)
var TIPS={"1": ["Đừng dừng lại ở từ lạ. Đọc hết câu, nhìn các từ xung quanh rồi đoán nghĩa trước khi bấm xem.", "Đọc lần 1 để nắm chuyện gì xảy ra, lần 2 mới để ý từ vựng."], "5": ["Tìm câu chủ đề của mỗi đoạn, thường là câu đầu hoặc cuối.", "Câu dài: tách ra chủ ngữ, động từ chính, rồi mới đến phần bổ sung."]};
// Tên và mô tả các mục trên thanh trên cùng
var CATS={"wotd": {"n": "Word of the Day"}, "idiom": {"n": "Idiom", "d": "Mỗi bài nhỏ giải thích một thành ngữ và câu chuyện đằng sau nó. Nhiều nguồn gốc chỉ là giả thuyết, mình sẽ ghi rõ khi chưa chắc chắn."}, "slang": {"n": "Slang", "d": "Tiếng lóng thú vị: nghĩa, nguồn gốc và cách dùng. Slang thay đổi rất nhanh và hợp với văn nói thân mật hơn văn viết."}};
