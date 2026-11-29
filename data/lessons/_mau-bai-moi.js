// FILE MẪU: sao chép file này, đổi tên (ví dụ the-selfish-giant.js), sửa nội dung rồi thêm tên file vào data/manifest.js
// File này bắt đầu bằng "_" nên trang không đọc nó.
addLesson({
 "id":"ten-bai-khong-dau",          // viết thường, dùng dấu gạch ngang, không trùng bài khác
 "lv":1,                             // bậc: 1 Starter, 2 Elementary, 3 Intermediate, 4 Upper-Int., 5 Advanced
 "title":"Tên bài bằng tiếng Anh",
 "author":"Tên tác giả",
 "by":"Tên tác giả, năm · ghi chú ngắn",
 "m":3,                              // số phút đọc
 // Mỗi đoạn là một nhóm []. Mỗi câu là ["câu tiếng Anh","bản dịch","ghi chú ngữ pháp"].
 // Bọc từ vựng trong [[ ]] để người đọc bấm vào xem nghĩa.
 "P":[
  [["Once upon a time there was a [[fox]].","Ngày xửa ngày xưa có một con cáo.","“there was” dùng để giới thiệu ai/cái gì tồn tại."]]
 ],
 // Từ vựng: viết thường, khớp với từ trong [[ ]]
 "V":{
  "fox":"con cáo"
 },
 // Bài tập: ["Tiêu đề","Câu hỏi",["lựa chọn A","lựa chọn B"],số thứ tự đáp án đúng (bắt đầu từ 0),"giải thích (không bắt buộc)"]
 "EX":[
  ["Đúng hay sai?","The fox was a dog.",["True","False"],1]
 ],
 // Chú thích văn hóa: ["Tiêu đề","Nội dung"]
 "CU":[
  ["Cáo trong truyện cổ","Trong truyện ngụ ngôn, cáo thường tượng trưng cho sự khôn ngoan."]
 ]
});
