// Danh sách bài đọc. Thêm bài mới: tải file bài vào thư mục data/lessons/ rồi thêm tên file (không có .js) vào "lessons".
var MANIFEST = {
  lessons: [
    "peter-rabbit",
    "fox-and-grapes",
    "frogs-and-the-ox"
  ],
  // Các bài "Sắp có" hiện mờ trên trang, xóa dòng khi bài đã có thật
  soon: [
    { lv: 2, t: "The Wonderful Wizard of Oz", a: "L. Frank Baum", m: 5 },
    { lv: 3, t: "Alice’s Adventures in Wonderland", a: "Lewis Carroll", m: 8 },
    { lv: 4, t: "The Selfish Giant", a: "Oscar Wilde", m: 6 },
    { lv: 5, t: "Monday or Tuesday", a: "Virginia Woolf", m: 4 }
  ]
};
