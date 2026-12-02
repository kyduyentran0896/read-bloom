// Word of the Day: mỗi ngày hiện một từ, lần lượt theo thứ tự. Thêm từ mới ở cuối danh sách.
var WOTD=[
{"w": "mischief", "pos": "noun", "pron": "/ˈmɪstʃɪf/", "lv": "B1", "en": "playful behavior that causes minor trouble, especially from children or pets", "vi": "sự nghịch ngợm, trò quậy phá", "ex": "The little rabbit was always getting into mischief.", "exvi": "Chú thỏ nhỏ lúc nào cũng nghịch ngợm gây chuyện.", "note": "Có trong bài Peter Rabbit. Sắc thái nhẹ nhàng, không quá xấu.", "dyk": "Ngày xưa “mischief” không nhẹ nhàng như bây giờ. Từ này đến từ tiếng Pháp cổ, ban đầu nghĩa là điều bất hạnh hay tai họa, rồi dần dần mới chuyển thành “trò nghịch ngợm”."},
{"w": "resilient", "pos": "adjective", "pron": "/rɪˈzɪliənt", "lv": "C1", "en": "able to recover quickly after difficulty or change", "vi": "kiên cường, mau phục hồi sau khó khăn", "ex": "Children are often more resilient than we think.", "exvi": "Trẻ em thường kiên cường hơn chúng ta nghĩ.", "note": "Danh từ là resilience. Hay gặp trong bài đọc về tâm lý và giáo dục.", "dyk": "“Resilient” bắt nguồn từ tiếng Latin “resilire”, nghĩa là “nhảy bật lại”. Hãy hình dung quả bóng nảy lên sau khi rơi. Từ này cũng được dùng cho vật liệu có thể trở lại hình dạng cũ sau khi bị ép hoặc uốn cong."},
{"w": "curious", "pos": "adjective", "pron": "/ˈkjʊəriəs/", "lv": "A2", "en": "wanting to learn or know about something", "vi": "tò mò, muốn tìm hiểu", "ex": "She was curious about how the machine worked.", "exvi": "Cô ấy tò mò muốn biết cái máy hoạt động thế nào.", "note": "Danh từ là curiosity. Thường đi với about: curious about something.", "dyk": "“Curious” bắt nguồn từ tiếng Latin “curiosus”, từ “cura” nghĩa là sự chăm sóc, quan tâm. Từ này cùng họ với “cure” (chữa trị) và “curator” (người phụ trách bảo tàng)."},
{"w": "ripe", "pos": "adjective", "pron": "/raɪp", "lv": "B1", "en": "fully grown and ready to be eaten, used for fruit", "vi": "chín (trái cây)", "ex": "These avocados are not ripe yet.", "exvi": "Những quả bơ này chưa chín.", "note": "Có trong truyện The Fox and the Grapes. Trái nghĩa là unripe.", "dyk": "“Ripe” và “reap” (gặt hái) có chung nguồn gốc trong tiếng Anh cổ. Quả chín nghĩa là quả đã đến lúc để thu hoạch.", "img": "ripe.jpg"},,
{
  "w": "serendipity",
  "pos": "noun",
  "pron": "/ˌserənˈdɪpəti/",
  "lv": "C1",
  "en": "the happy chance of finding something good without looking for it",
  "vi": "sự tình cờ may mắn",
  "ex": "Finding that old book was pure serendipity.",
  "exvi": "Tìm thấy cuốn sách cũ đó hoàn toàn là một sự tình cờ may mắn.",
  "note": "Tính từ là serendipitous. Từ khá trang trọng, nghe rất hay trong văn viết.",
  "img": "assets/serendipity.jpg"
},
{
  "w": "procrastinate",
  "pos": "verb",
  "pron": "/prəʊˈkræstɪneɪt/",
  "lv": "C1",
  "en": "to keep delaying something that you should do",
  "vi": "trì hoãn, để đến phút chót mới làm",
  "ex": "I always procrastinate before exams.",
  "exvi": "Tôi lúc nào cũng trì hoãn trước kỳ thi.",
  "note": "Danh từ là procrastination. Hay gặp trong bài về thói quen học tập.",
  "dyk": "Từ này đến từ tiếng Latin: “pro” (về phía trước) và “crastinus” (thuộc về ngày mai). Nghĩa gốc là “để sang ngày mai”.",
  "img": "assets/wotd-procrastinate.jpeg"
},
{"w": "grateful", "pos": "adjective", "pron": "GRAYT-ful", "lv": "B1", "en": "feeling thankful for something that someone has done or given", "vi": "biết ơn", "ex": "I’m grateful for your help.", "exvi": "Tôi biết ơn sự giúp đỡ của bạn.", "note": "Thường đi với for hoặc to: grateful to someone for something.", "dyk": "“Grateful” cùng họ với “gratitude” (lòng biết ơn), “grace” (ân huệ) và “gratis” (miễn phí). Tất cả đều liên quan đến chữ “gratus” trong tiếng Latin, nghĩa là dễ chịu, đáng quý."},
{"w": "persevere", "pos": "verb", "pron": "pur-suh-VEER", "lv": "C1", "en": "to keep trying to do something even though it is difficult", "vi": "kiên trì, bền bỉ theo đuổi", "ex": "She persevered despite many failures.", "exvi": "Cô ấy vẫn kiên trì dù thất bại nhiều lần.", "note": "Danh từ là perseverance.", "dyk": "“Persevere” đến từ tiếng Latin “perseverare”, ghép từ “per” (suốt, hoàn toàn) và “severus” (nghĩa là nghiêm khắc, nghiêm túc), nghĩa là kiên quyết theo đuổi đến cùng."}
];
