var WOTD_STOP = new Set([
  "the","and","for","are","but","not","you","all","can","her","was","one",
  "our","out","day","get","has","him","his","how","man","new","now","old",
  "see","two","way","who","boy","did","its","let","put","say","she","too",
  "use","with","have","this","that","from","they","been","were","said",
  "each","which","their","there","will","would","could","should","into"
]);

function buildAutoWotdPool(lsMap, manualWotd) {
  var existing = new Set((manualWotd || []).map(function (x) {
    return String(x.w || "").toLowerCase().trim();
  }));
  var poolMap = new Map();
  var lvNames = ["A1–A2", "A2–B1", "B1–B2", "B2–C1", "C1–C2"];

  Object.keys(lsMap || {}).forEach(function (id) {
    var L = lsMap[id];
    if (!L || !Array.isArray(L.P)) return;

    // Gom toàn bộ câu [en, vi] đã làm sạch dấu [[ ]]
    var sentences = [];
    L.P.forEach(function (para) {
      (para || []).forEach(function (s) {
        if (!s || !s[0]) return;
        sentences.push({
          en: String(s[0]).replace(/\[\[|\]\]/g, "").trim(),
          vi: String(s[1] || "").trim()
        });
      });
    });

    // 1. Ưu tiên từ đã chú giải trong L.V (có sẵn nghĩa tiếng Việt & câu ví dụ song ngữ)
    var vocabObj = L.V || {};
    Object.keys(vocabObj).forEach(function (rawKey) {
      var clean = rawKey.toLowerCase().trim();
      if (!clean || existing.has(clean) || WOTD_STOP.has(clean)) return;
      if (clean.indexOf(" ") >= 0 || clean.length < 4) return; // Bỏ qua cụm nhiều từ (thuộc Idiom/Phrase)

      var found = sentences.find(function (st) {
        return new RegExp("\\b" + clean.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i").test(st.en);
      }) || sentences[0] || { en: "", vi: "" };

      var score = 50 + Number(L.lv || 1) * 5;
      var prev = poolMap.get(clean);
      if (!prev || score > prev._score) {
        poolMap.set(clean, {
          w: clean,
          pos: "vocab",
          pron: "",
          lv: lvNames[(L.lv || 1) - 1] || "B1",
          en: "Featured vocabulary from “" + (L.title || id) + "”.",
          vi: vocabObj[rawKey],
          ex: found.en,
          exvi: found.vi,
          note: "Xuất hiện trong bài đọc “" + (L.title || id) + "”.",
          dyk: "",
          img: "",
          _lessonId: id,
          _score: score
        });
      }
    });
  });

  return Array.from(poolMap.values()).sort(function (a, b) {
    return b._score - a._score;
  });
}
