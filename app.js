// Mã chạy của trang. Thông thường không cần sửa file này.
var PLANTS = [
  // Level 1: Búp hoa thân thiện
  '<svg class="plant" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 36v20" fill="none" stroke="#2d4628" stroke-width="2.6" stroke-linecap="round"/><path d="M32 49c-7-4-11-2-12 2 5 2 9 1 12-2z" fill="#4d6b53" stroke="#1f2421" stroke-width="1.8"/><path d="M22 31c0-8 5-14 10-14s10 6 10 14c0 6-4 9-10 9s-10-3-10-9z" fill="#fffdf9" stroke="#1f2421" stroke-width="2"/><circle cx="32" cy="28" r="5" fill="#f2c94c" stroke="#1f2421" stroke-width="1.8"/></svg>',
  // Level 2: Nụ hoa hé nở
  '<svg class="plant" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 38v18" fill="none" stroke="#2d4628" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="22" cy="27" rx="6" ry="11" transform="rotate(-28 22 27)" fill="#fffdf9" stroke="#1f2421" stroke-width="2"/><ellipse cx="42" cy="27" rx="6" ry="11" transform="rotate(28 42 27)" fill="#fffdf9" stroke="#1f2421" stroke-width="2"/><ellipse cx="32" cy="22" rx="6" ry="11" fill="#fffdf9" stroke="#1f2421" stroke-width="2"/><circle cx="32" cy="30" r="7" fill="#f2c94c" stroke="#1f2421" stroke-width="2"/><circle cx="30" cy="29" r="1.1" fill="#1f2421"/><circle cx="34" cy="29" r="1.1" fill="#1f2421"/></svg>',
  // Level 3: Hoa 5 cánh thân thiện
  '<svg class="plant" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 41v15" fill="none" stroke="#2d4628" stroke-width="2.6" stroke-linecap="round"/><g stroke="#1f2421" stroke-width="2" fill="#fffdf9"><ellipse cx="32" cy="17" rx="5.5" ry="9"/><ellipse cx="44" cy="25" rx="5.5" ry="9" transform="rotate(72 44 25)"/><ellipse cx="40" cy="38" rx="5.5" ry="9" transform="rotate(144 40 38)"/><ellipse cx="24" cy="38" rx="5.5" ry="9" transform="rotate(216 24 38)"/><ellipse cx="20" cy="25" rx="5.5" ry="9" transform="rotate(288 20 25)"/></g><circle cx="32" cy="29" r="7.5" fill="#f2c94c" stroke="#1f2421" stroke-width="2"/><circle cx="29.5" cy="28" r="1.1" fill="#1f2421"/><circle cx="34.5" cy="28" r="1.1" fill="#1f2421"/><path d="M29.5 31c1.3 1.5 3.7 1.5 5 0" fill="none" stroke="#1f2421" stroke-width="1.5" stroke-linecap="round"/></svg>',
  // Level 4: Hoa 6 cánh thân thiện
  '<svg class="plant" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 42v14" fill="none" stroke="#2d4628" stroke-width="2.6" stroke-linecap="round"/><g stroke="#1f2421" stroke-width="2" fill="#fffdf9"><ellipse cx="32" cy="15" rx="5" ry="9"/><ellipse cx="43" cy="21" rx="5" ry="9" transform="rotate(60 43 21)"/><ellipse cx="43" cy="34" rx="5" ry="9" transform="rotate(120 43 34)"/><ellipse cx="32" cy="40" rx="5" ry="9"/><ellipse cx="21" cy="34" rx="5" ry="9" transform="rotate(240 21 34)"/><ellipse cx="21" cy="21" rx="5" ry="9" transform="rotate(300 21 21)"/></g><circle cx="32" cy="27.5" r="8" fill="#f2c94c" stroke="#1f2421" stroke-width="2"/><circle cx="29.5" cy="26.5" r="1.1" fill="#1f2421"/><circle cx="34.5" cy="26.5" r="1.1" fill="#1f2421"/><path d="M29.5 29.5c1.4 1.6 3.6 1.6 5 0" fill="none" stroke="#1f2421" stroke-width="1.5" stroke-linecap="round"/></svg>',
  // Level 5: Bông cúc nở rộ 7 cánh
  '<svg class="plant" viewBox="0 0 64 64" aria-hidden="true"><g stroke="#1f2421" stroke-width="2" fill="#fffdf9"><ellipse cx="32" cy="14" rx="5.5" ry="10"/><ellipse cx="44" cy="19" rx="5.5" ry="10" transform="rotate(51 44 19)"/><ellipse cx="47" cy="33" rx="5.5" ry="10" transform="rotate(103 47 33)"/><ellipse cx="39" cy="45" rx="5.5" ry="10" transform="rotate(154 39 45)"/><ellipse cx="25" cy="45" rx="5.5" ry="10" transform="rotate(206 25 45)"/><ellipse cx="17" cy="33" rx="5.5" ry="10" transform="rotate(257 17 33)"/><ellipse cx="20" cy="19" rx="5.5" ry="10" transform="rotate(309 20 19)"/></g><circle cx="32" cy="30" r="9.5" fill="#f2c94c" stroke="#1f2421" stroke-width="2"/><circle cx="29" cy="28.5" r="1.3" fill="#1f2421"/><circle cx="35" cy="28.5" r="1.3" fill="#1f2421"/><path d="M28.5 32.5c1.8 2 5.2 2 7 0" fill="none" stroke="#1f2421" stroke-width="1.7" stroke-linecap="round"/></svg>'
];
window.onerror=function(m,u,l){document.getElementById("app").innerHTML="<pre style='color:red;white:pre-wrap;padding:12px'>"+m+"\n"+u+":"+l+"</pre>"};
var VER="22",CATS=window.CATS||{idiom:{n:"Idiom",d:"Những thành ngữ tiếng Anh phổ biến và cách dùng tự nhiên trong đời sống."},slang:{n:"Slang",d:"Tiếng lóng tiếng Anh hiện đại kèm ngữ cảnh sử dụng thực tế."}},LV=window.LV||[["Sprout","A1–A2"],["Bud","A2–B1"],["Bloom","B1–B2"],["Flourish","B2–C1"],["Harbor","C1–C2"]],SETTINGS=window.SETTINGS||{donateText:"",qr:"",qrNote:"",footNote:""},LS={},BK=[],PR=null;function addLesson(o){LS[o.id]=o}
function assetImg(folder, src) {
  if (!src) return "";
  if (/^(assets\/|https?:\/\/|\/)/.test(src)) return src;
  return "assets/" + folder + "/" + src;
}
CATS.idiom=CATS.idiom||{};if(!CATS.idiom.n)CATS.idiom.n="Idiom";if(!CATS.idiom.d)CATS.idiom.d="Những thành ngữ tiếng Anh phổ biến và cách dùng tự nhiên trong đời sống.";
CATS.slang=CATS.slang||{};if(!CATS.slang.n)CATS.slang.n="Slang";if(!CATS.slang.d)CATS.slang.d="Tiếng lóng tiếng Anh hiện đại kèm ngữ cảnh sử dụng thực tế.";
function getDaySerialVn() {
  var vn = new Date(Date.now() + 7 * 3600000);
  var todayUtc = Date.UTC(vn.getUTCFullYear(), vn.getUTCMonth(), vn.getUTCDate());
  var anchorUtc = Date.UTC(2026, 0, 1); // Mốc 01/01/2026
  return Math.floor((todayUtc - anchorUtc) / 86400000);
}

function wtd() {
  if (!Array.isArray(WOTD) || !WOTD.length) return null;
  var serial = getDaySerialVn();
  var idx = ((serial % WOTD.length) + WOTD.length) % WOTD.length;
  return WOTD[idx];
}
function wcard() {
  var w = wtd();
  if (!w) return "";
  return '<div class="wc">' +
    '<p class="wd"><b>Word of the Day:</b> ' + new Date().toLocaleDateString("en-US", {month: "long", day: "numeric"}) + '</p>' +
    '<div class="ww"><span class="wword2">' + w.w + '</span>' +
    '<button class="spk" id="hsay" type="button" aria-label="Nghe phát âm"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8a5 5 0 0 1 0 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>' +
    '</div>' +
    '<p class="wmeta">' + w.pos + '<span class="bar"></span><i>' + w.pron + '</i></p>' +
    '<p class="wdef">' + w.en + '</p>' +
    '<p class="wex"><span class="sl">Ex:</span> ' + w.ex + '</p>' +
    '<a href="#wotd" style="text-decoration:none"><small>Xem đầy đủ ›</small></a>' +
    '</div>';
}
function nav(h) {
  var base = h.split("/")[0];
  var L = [["home", "Practice Reading"], ["wotd", "Word of the Day"]];
  var R = [["idiom", "Idiom"], ["slang", "Slang"]];
  function f(a) {
    return a.map(function(c) {
      var on = (c[0] === "home" && !CATS[base] && base !== "search") || base === c[0];
      return '<a href="#' + c[0] + '"' + (on ? ' class="on"' : '') + '>' + c[1] + '</a>';
    }).join("");
  }
  document.getElementById("catsL").innerHTML = f(L);
  document.getElementById("catsR").innerHTML = f(R);
}
var WIMG='<svg viewBox="0 0 220 150" aria-hidden="true"><rect class="pg" x="10" y="20" width="95" height="110" rx="6"/><rect class="pg" x="115" y="20" width="95" height="110" rx="6"/><path class="ln2" d="M24 48h66M24 66h66M24 84h50M130 48h66M130 66h66M130 84h50"/><path class="bk" d="M178 20v34l8-7 8 7V20z"/><path class="sp" d="M110 4l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/></svg>';
function wotd(idx) {
  var todayWord = wtd();
  var w = (idx !== undefined && WOTD[idx]) ? WOTD[idx] : todayWord;
  if (!w) return;
  var isToday = (w === todayWord);
  var h = '<div class="wh">' +
    (isToday
      ? '<p class="wd"><b>Word of the Day:</b> ' + new Date().toLocaleDateString("en-US", {month: "long", day: "numeric", year: "numeric"}) + '</p>'
      : '<p class="note" style="margin-top:26px"><a href="#wotd">← Quay lại Word of the Day hôm nay</a></p>') +
    '<div class="ww"><h1 class="wword">' + w.w + '</h1>' +
    '<button class="spk" id="wsay" aria-label="Nghe phát âm"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a9 9 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>' +
    '</div><p class="wmeta">' + w.pos + '<span class="bar"></span><i>' + w.pron + '</i><span class="bar"></span>' + w.lv + '</p></div>' +
    '<h2>What it Means</h2><div class="wg"><div>' +
    '<p class="wdef">' + w.en + '</p><p class="wvi">' + w.vi + '</p>' +
    '<p class="wex"><span class="sl">Ex:</span> ' + w.ex + '</p><p class="wexvi">' + w.exvi + '</p>' +
    '<p class="note">' + w.note + '</p>' +
    '<a class="seebtn" target="_blank" rel="noopener" href="https://dictionary.cambridge.org/dictionary/english/' + w.w + '">Xem trên Cambridge Dictionary ›</a>' +
    '</div><div class="wimg">' + (assetImg("wotd", w.img) ? '<img src="' + assetImg("wotd", w.img) + '" alt="' + esc(w.w) + '">' : WIMG) + '</div></div>' +
    (w.dyk ? '<h2>Did You Know?</h2><p class="dyk">' + w.dyk + '</p><p class="note">Nguồn gốc từ theo từ nguyên học, bạn nên đối chiếu thêm với từ điển.</p>' : '') +
    '<h2>More Words</h2><div class="list">';

WOTD.forEach(function(x, i) {
  if (x !== w) {
    h += '<a class="item" href="#wotd/' + i + '"><div><strong>' + x.w + '</strong> <span>' + x.pos + ' · ' + x.lv + '</span><br><span>' + x.vi + '</span></div><span>Xem ›</span></a>';
  }
});
  app.innerHTML = h + '</div>' + donate();
  document.getElementById("wsay").onclick = function() {
    if (window.speechSynthesis) {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(w.w);
      u.lang = "en-US";
      u.rate = 0.8;
      speechSynthesis.speak(u);
    }
  };
}
function arts(k, idx) {
  var c = CATS[k];
  var list = ARTS[k];
  if (idx !== undefined && list[idx]) {
    var a = list[idx];
    var h = '<p class="note" style="margin-top:26px"><a href="#' + k + '">← Tất cả ' + c.n + '</a></p>' +
      '<article><div class="wg"><div>' +
      '<div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">' +
      '<h1 style="margin:0">' + a.t + '</h1>' +
      '<button class="spk" id="asay" aria-label="Nghe phát âm"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a9 9 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>' +
      '</div>' +
      '<p><b>' + a.vi + '</b></p>' +
      '<p>' + a.story + '</p>' +
      '<p class="para" style="font-size:18px"><span class="sl">Ex:</span> ' + a.ex + '</p>' +
      '<p class="note"><b>Ngữ cảnh:</b> ' + a.note + '</p>' +
      '</div><div class="wimg">' + (assetImg(k, a.img) ? '<img src="' + assetImg(k, a.img) + '" alt="' + esc(a.t) + '">' : BUB) + '</div></div></article>' +
      '<h2>More ' + c.n + 's</h2><div class="list">';
    list.forEach(function(x, i) {
      if (i !== idx) {
        h += '<a class="item" href="#' + k + '/' + i + '"><div class="ilf">' +
          (assetImg(k, x.img) ? '<img class="thumb" src="' + assetImg(k, x.img) + '" alt="' + esc(x.t) + '">' : '<div class="thumb">' + BUB + '</div>') +
          '<div><strong>' + x.t + '</strong><br><span>' + x.vi + '</span></div></div><span>Đọc ›</span></a>';
      }
    });
    app.innerHTML = h + '</div>' + donate();
    document.getElementById("asay").onclick = function() {
      if (window.speechSynthesis) {
        speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(a.t);
        u.lang = "en-US";
        u.rate = 0.85;
        speechSynthesis.speak(u);
      }
    };
    return;
  }
  var h = '<h1>' + c.n + '</h1><p class="lead">' + c.d + '</p><div class="list">';
  list.forEach(function(a, i) {
    h += '<a class="item" href="#' + k + '/' + i + '"><div class="ilf">' +
      (assetImg(k, a.img) ? '<img class="thumb" src="' + assetImg(k, a.img) + '" alt="' + esc(a.t) + '">' : '<div class="thumb">' + BUB + '</div>') +
      '<div><strong>' + a.t + '</strong><br><span>' + a.vi + '</span></div></div><span>Đọc ›</span></a>';
  });
  app.innerHTML = h + '</div>' + donate();
}
function norm(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d")}
function esc(s){return s.replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function IDX(){var r=[];BK.forEach(function(b){r.push({t:b.t,s:b.a+" · bài đọc",h:b.ok?"#"+b.id:null,k:b.a})});
 Object.keys(LS).forEach(function(id){var L=LS[id],txt=L.P.map(function(p){return p.map(function(s){return s[0].replace(/\[\[|\]\]/g,"")+" "+s[1]}).join(" ")}).join(" ");r.push({t:L.title,s:"có trong nội dung bài đọc",h:"#"+id,k:txt});Object.keys(L.V).forEach(function(w){r.push({t:w,s:"từ vựng · "+L.V[w]+" · "+L.title,h:"#"+id,k:L.V[w]})})});
WOTD.forEach(function(w, i) { r.push({t: w.w, s: "Word of the Day · " + w.vi, h: "#wotd/" + i, k: w.vi + " " + w.en}); });
["idiom","slang"].forEach(function(k){ARTS[k].forEach(function(a,i){r.push({t:a.t,s:CATS[k].n+" · "+a.vi,h:"#"+k+"/"+i,k:a.vi+" "+a.story})})});return r}
function results(q){var n=norm(q),c=0,h='<h1>Kết quả tìm kiếm</h1><p class="lead">Từ khóa: “'+esc(q)+'”</p><div class="list">';IDX().forEach(function(x){if(norm(x.t+" "+x.k).indexOf(n)>=0){c++;h+=(x.h?'<a class="item" href="'+x.h+'">':'<div class="item lock">')+'<div><strong>'+x.t+'</strong><br><span>'+x.s+'</span></div>'+(x.h?'</a>':'<span>Sắp có</span></div>')}});if(!c)h+='<p class="note">Chưa thấy kết quả. Thử từ khóa ngắn hơn hoặc viết bằng tiếng Anh.</p>';app.innerHTML=h+'</div>'+donate();nav("search");scrollTo(0,0)}
var app=document.getElementById("app"),T0=0,state={};
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function J(k,d){try{return JSON.parse(ls(k))||d}catch(e){return d}}
function ds(d){return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}function today(){return ds(new Date())}
function days(){return J("days",[])}
function streak(){var d=days(),n=0,c=new Date();if(d.indexOf(today())<0)c.setDate(c.getDate()-1);while(d.indexOf(ds(c))>=0){n++;c.setDate(c.getDate()-1)}return n}
function isDone(id){return ls("done:"+id)==="1"}
function words(){return PR.P.map(function(p){return p.map(function(s){return s[0]}).join(" ")}).join(" ").replace(/\[\[|\]\]/g,"")}
function chips(){var d=days().indexOf(today())>=0;return '<div class="goal"><span class="chip">🔥 Chuỗi '+streak()+' ngày</span><span class="chip">'+(d?'✅ Hôm nay đã đọc':'🎯 Mục tiêu hôm nay: đọc 1 bài')+'</span></div>'}
function bookItem(b){var tg=b.ok?(isDone(b.id)?'<span class="done">Đã đọc ✓</span>':'<span>'+b.m+' phút</span>'):'<span>Sắp có</span>';return (b.ok?'<a class="item" href="#'+b.id+'">':'<div class="item lock">')+'<div><strong>'+b.t+'</strong><br><span>'+b.a+'</span></div>'+tg+(b.ok?'</a>':'</div>')}
function recentBooks(limit) {
  limit = limit || 5;
  return BK.filter(function (b) { return b.ok; })
    .slice()
    .reverse()
    .slice(0, limit);
}

function popularBooks(limit) {
  limit = limit || 5;
  var hist = J("wpm", []);
  var counts = {};
  hist.forEach(function (item) {
    if (item && item.id) counts[item.id] = (counts[item.id] || 0) + 1;
  });

  return BK.filter(function (b) { return b.ok; })
    .slice()
    .sort(function (a, b) {
      var scoreA = (counts[a.id] || 0) * 100 + (Number(a.reads) || Number(a.lv) || 0);
      var scoreB = (counts[b.id] || 0) * 100 + (Number(b.reads) || Number(b.lv) || 0);
      if (scoreB !== scoreA) return scoreB - scoreA;
      return (Number(b.lv) || 0) - (Number(a.lv) || 0);
    })
    .slice(0, limit);
}

function renderSideCol(title, list, metaBuilder, extraClass) {
  var rows = list.map(function (b) {
    var lvLabel = (LV && LV[b.lv - 1]) ? LV[b.lv - 1][0] : ("Lv " + b.lv);
    var extra = metaBuilder ? metaBuilder(b, lvLabel) : lvLabel;
    return '<a class="side-link" href="#' + b.id + '">' +
      '<div class="side-t">' + esc(b.t) + '</div>' +
      '<div class="side-m">' + esc(b.a || "") + (extra ? ' · ' + esc(extra) : '') + '</div>' +
      '</a>';
  }).join("");

  return '<aside class="side-box' + (extraClass ? ' ' + extraClass : '') + '">' +
    '<h3 class="side-h">' + esc(title) + '</h3>' +
    '<div class="side-list">' + (rows || '<p class="note">Chưa có bài đọc.</p>') + '</div>' +
    '</aside>';
}

function home() {
  var leftRail = renderSideCol("Bài mới thêm", recentBooks(5), function (b, lvLabel) {
    return lvLabel + (b.m ? " · " + b.m + " phút" : "");
  }, "rail-left");

  var rightRail = renderSideCol("Đọc nhiều nhất", popularBooks(5), function (b, lvLabel) {
    var hist = J("wpm", []);
    var times = hist.filter(function (x) { return x && x.id === b.id; }).length;
    return lvLabel + (times ? " · đã đọc " + times + " lần" : (b.m ? " · " + b.m + " phút" : ""));
  }, "rail-right");

  var centerHtml =
    '<h1 class="ctr">Your daily space to read, discover, and grow.</h1>' +
    '<p class="lead ctr">Bạn hãy chọn bậc đọc phù hợp với bản thân. Khi đọc, bạn có thể bấm vào câu hoặc từ để xem gợi ý. Nếu thấy dễ hoặc đã có tiến bộ, hãy bước lên bậc tiếp theo nhé!</p>' +
    '<div class="wcw">' + wcard() + '</div>' +
    '<div class="goalc">' + chips() + '</div>' +
    '<div class="hm"><nav class="stairs">';

  LV.forEach(function (l, i) {
    centerHtml += '<a class="step" href="#level-' + (i + 1) + '" style="--c:var(--s' + (i + 1) + ');--tc:var(--t' + (i + 1) + ')">' + PLANTS[i] + '<span class="pot"><b>' + l[0] + '</b><small>' + l[1] + '</small></span></a>';
  });
  centerHtml += '</nav>';

  LV.forEach(function (l, i) {
    var bs = BK.filter(function (b) { return b.lv === i + 1; });
    centerHtml += '<div class="fold" style="--c:var(--s' + (i + 1) + ');--tc:var(--t' + (i + 1) + ')"><h2 class="lvh"><span>' + l[0] + '</span><span class="bead">' + l[1] + '</span></h2><div class="fbody"><div class="list">';
    bs.slice(0, 3).forEach(function (b) { centerHtml += bookItem(b); });
    centerHtml += '</div><p class="more"><a class="seebtn" href="#level-' + (i + 1) + '">Xem tất cả bài ' + l[0] + ' ›</a></p></div></div>';
  });
  centerHtml += '</div>';

  app.innerHTML =
    '<div class="home-rails">' +
      leftRail +
      '<div class="home-main">' + centerHtml + '</div>' +
      rightRail +
    '</div>' +
    donate();

  var btn = document.getElementById("hsay");
  if (btn) {
    btn.onclick = function () {
      var cur = wtd();
      if (cur && window.speechSynthesis) {
        speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(cur.w);
        u.lang = "en-US";
        u.rate = 0.8;
        speechSynthesis.speak(u);
      }
    };
  }
}
function level(n){var l=LV[n-1],bs=BK.filter(function(b){return b.lv===n}),h='<p class="note" style="margin-top:26px"><a href="#home">← Trang chủ</a></p><h1 style="margin-top:8px">'+l[0]+' <span class="bead">'+l[1]+'</span></h1><p class="note">'+bs.length+' bài đọc</p><div class="list">';bs.forEach(function(b){h+=bookItem(b)});app.innerHTML=h+'</div>'+donate()}
var CUP='<svg class="cup" viewBox="0 0 48 48" aria-hidden="true"><path d="M16 6c-2 3 2 4 0 8M24 4c-2 3 2 4 0 9"/><path class="f" d="M9 21h26v9c0 6-5 11-13 11S9 36 9 30z"/><path d="M35 24h3a5 5 0 0 1 0 10h-4"/></svg>';function donate(){return '<section class="donate">'+CUP+'<p>'+SETTINGS.donateText+'</p><details class="qrbox"><summary class="btn">Ủng hộ tác giả</summary><img class="qr" src="'+SETTINGS.qr+'" alt="Mã QR ủng hộ ReadBloom" width="260" height="260"><p class="note">'+SETTINGS.qrNote+'</p></details><p class="note" style="margin-top:12px">'+SETTINGS.footNote+'</p></section>'}
function body(ch){
  var n=0, h="";
  PR.P.forEach(function(p, pi){
    var cls = (PR.moral && pi === PR.P.length - 1) ? 'para moral-outro' : 'para';
    h += '<p class="' + cls + '">';
    p.forEach(function(s, si){
      var t = s[0];
      if(ch){
        t = t.replace(/\[\[|\]\]/g,"").split(" ").map(function(w){
          n++;
          var c = w.replace(/[^A-Za-z-]/g,"");
          return (n%6===0 && c.length>3) ? '<input class="cl" data-a="'+c.toLowerCase()+'" aria-label="điền từ">'+w.replace(c,"") : w;
        }).join(" ");
      } else {
        t = t.replace(/\[\[(.+?)\]\]/g,'<button class="v" data-w="$1">$1</button>');
      }
      h += '<span class="s" data-p="'+pi+'" data-s="'+si+'" tabindex="0">'+t+'</span> ';
    });
    h += '</p>';
  });
  return h;
}
function read() {
  state = { ch: 0, fc: 0, flip: 0 };
  T0 = Date.now();
  var keys = Object.keys((PR && PR.V) || {});
  var lv = (LV && LV[PR.lv - 1]) || [PR.lv || "", ""];
  var tipList = (typeof TIPS !== "undefined" && TIPS && TIPS[PR.lv]) || [];
  var tipText = Array.isArray(tipList) ? tipList.join(" ") : (tipList || "");
  var cuHtml = (PR.CU || []).map(function (c) {
    return '<details><summary>' + c[0] + '</summary><p>' + c[1] + '</p></details>';
  }).join("");
  var exHtml = (PR.EX || []).map(function (q, i) {
    var ans = (q[2] && q[3] != null) ? q[2][q[3]] : "";
    return '<p><b>' + (i + 1) + '.</b> ' + q[1] + ' → <b>' + ans + '</b>' + (q[4] ? '<br><span class="note">' + q[4] + '</span>' : '') + '</p>';
  }).join("");
  var byText = PR.by || PR.author || "";

  var h =
    '<p class="note" style="margin-top:26px"><a href="#home">← Tất cả bài</a> · ' + lv[0] + ' ' + lv[1] + '</p>' +
    '<h1 style="margin-top:8px">' + PR.title + '</h1>' +
    '<p class="lead" style="margin:0">' + byText + ' · ' + words().split(" ").length + ' từ</p>' +
    chips() +
    '<div class="tip"><b>Mẹo đọc ở bậc ' + lv[0] + ':</b> ' + tipText + '</div>' +
    '<div class="tools"><button id="tts" class="pri">Nghe đọc</button><button id="chb" class="pri">Chế độ thử thách</button></div>' +
    '<p class="note" id="hint">Bấm vào một câu để thử đoán nghĩa trước, rồi mới xem bản dịch. Bấm từ tô vàng để xem nghĩa.</p>' +
    '<article id="art">' + (assetImg("lv" + PR.lv, PR.img) ? '<img class="pimg" src="' + assetImg("lv" + PR.lv, PR.img) + '" alt="' + esc(PR.title) + '">' : '') + '<div id="txt">' + body(0) + '</div></article>' +
    '<div class="panel" id="pn" role="status"></div>' +
    '<div id="chk" style="display:none;margin-top:10px"><button id="ckb">Kiểm tra đáp án</button> <span id="ckr" class="note"></span></div>' +
    '<button id="fin" class="btn pri" style="margin-top:18px">Mình đọc xong rồi</button><div id="rw"></div>' +
    '<h2>Thẻ từ vựng</h2><button class="fc" id="fc"></button><div class="tools"><button id="fp">← Trước</button><button id="fn">Tiếp →</button><span class="note" id="fcn"></span></div>' +
    '<h2>Bài tập nhỏ</h2><div id="ex"></div><p id="exr" class="done"></p>' +
    '<h2>Chú thích văn hóa</h2>' + cuHtml +
    '<h2>Đáp án bài tập nhỏ</h2><details><summary>Bấm để xem đáp án</summary>' + exHtml + '</details>' +
    donate();

  app.innerHTML = h;
  wire(keys);
}
function wire(keys){
 var pn=document.getElementById("pn"),art=document.getElementById("art");
 function card(){var w=keys[state.fc];var im=PR.IMG&&PR.IMG[w]?'<img src="'+PR.IMG[w]+'" alt="'+w+'" style="max-height:90px;max-width:100%;border-radius:8px;display:block;margin:0 auto 6px">':"";document.getElementById("fc").innerHTML=im+(state.flip?w+'<small>'+PR.V[w]+'</small>':w+'<small>Bấm để lật thẻ</small>');document.getElementById("fcn").textContent=(state.fc+1)+"/"+keys.length}
 card();document.getElementById("fc").onclick=function(){state.flip^=1;card()};
 document.getElementById("fn").onclick=function(){state.fc=(state.fc+1)%keys.length;state.flip=0;card()};
 document.getElementById("fp").onclick=function(){state.fc=(state.fc+keys.length-1)%keys.length;state.flip=0;card()};
 function pick(e){if(state.ch)return;var w=e.target.getAttribute&&e.target.getAttribute("data-w");
  if(w){pn.innerHTML='<b>'+w+'</b> — '+PR.V[w.toLowerCase()];pn.className="panel on";return}
  var s=e.target.closest&&e.target.closest(".s");if(!s)return;var d=PR.P[s.dataset.p][s.dataset.s];
  [].forEach.call(art.querySelectorAll(".s.on"),function(x){x.className="s"});s.className="s on";
  pn.innerHTML='Bạn đoán câu này nghĩa là gì? Thử nghĩ trước, rồi bấm xem.<br><button data-a="vi">Xem bản dịch</button><button data-a="gr">Giải thích ngữ pháp</button><p id="ans"></p>';pn.className="panel on";pn._d=d}
 art.addEventListener("click",pick);
 art.addEventListener("keydown",function(e){if(e.key==="Enter")pick(e)});
 pn.addEventListener("click",function(e){var a=e.target.getAttribute("data-a");if(a&&pn._d)document.getElementById("ans").textContent=a==="vi"?pn._d[1]:pn._d[2]});
 document.getElementById("chb").onclick=function(){state.ch^=1;this.textContent=state.ch?"Thoát thử thách":"Chế độ thử thách";pn.className="panel";
  document.getElementById("txt").innerHTML=body(state.ch);document.getElementById("chk").style.display=state.ch?"block":"none";art.className=state.ch?"ch":"";
  document.getElementById("hint").textContent=state.ch?"Điền các từ còn thiếu, không có bản dịch hay gợi ý. Đồng hồ vẫn chạy.":"Bấm vào một câu để thử đoán nghĩa trước, rồi mới xem bản dịch. Bấm từ tô vàng để xem nghĩa."};
 document.getElementById("ckb").onclick=function(){var ins=art.querySelectorAll(".cl"),ok=0;[].forEach.call(ins,function(i){var g=i.value.trim().toLowerCase()===i.dataset.a;i.className="cl "+(g?"ok":"no");if(g)ok++;else i.placeholder=i.dataset.a});document.getElementById("ckr").textContent="Đúng "+ok+"/"+ins.length};
 document.getElementById("tts").onclick=function(){if(!window.speechSynthesis)return;if(speechSynthesis.speaking){speechSynthesis.cancel();this.textContent="Nghe đọc";return}var u=new SpeechSynthesisUtterance(words());u.lang="en-GB";u.rate=.85;speechSynthesis.speak(u);this.textContent="Dừng"};
 var ex=document.getElementById("ex"),sc=0,n=0;PR.EX.forEach(function(q){var d=document.createElement("div");d.className="q";d.innerHTML='<p>'+q[0]+': '+q[1]+'</p><div class="opts"></div>';var o=d.lastChild;
  q[2].forEach(function(t,i){var b=document.createElement("button");b.textContent=t;b.onclick=function(){if(o.dataset.a)return;o.dataset.a=1;n++;if(i===q[3]){b.className="ok";sc++}else{b.className="no";o.children[q[3]].className="ok"}
   if(n===PR.EX.length)document.getElementById("exr").textContent="Bạn đúng "+sc+"/"+PR.EX.length+"."};o.appendChild(b)});ex.appendChild(d)});
 document.getElementById("fin").onclick=finish}
function finish(){var mins=Math.max((Date.now()-T0)/60000,.1),wc=words().split(" ").length,wpm=Math.round(wc/mins);
 var hist=J("wpm",[]),prev=hist.length?hist[hist.length-1].wpm:null;hist.push({id:PR.id,wpm:wpm,d:today()});ls("wpm",JSON.stringify(hist.slice(-30)));
 var d=days();if(d.indexOf(today())<0){d.push(today());ls("days",JSON.stringify(d.slice(-400)))}ls("done:"+PR.id,"1");
 var avail=BK.filter(function(b){return b.ok&&b.id!==PR.id});
 var sameLv=avail.filter(function(b){return b.lv===PR.lv&&!isDone(b.id)});
 var anyUnread=avail.filter(function(b){return !isDone(b.id)});
 var pool=sameLv.length?sameLv:(anyUnread.length?anyUnread:avail);
 var nx=pool.length?pool[Math.floor(Math.random()*pool.length)]:null,stk=streak(),msg=["Giỏi quá, thỏ con vỗ tay!","Một trang nữa đã xong!","Đọc đều mỗi ngày là bí quyết đó!"][stk%3];
 var cmp=prev?(wpm>=prev?" Nhanh hơn lần trước ("+prev+" từ/phút).":" Lần trước là "+prev+" từ/phút, cứ từ từ nhé."):" Đây là mốc đầu tiên của bạn.";
 document.getElementById("rw").innerHTML='<div class="reward"><div class="big">🐰🎉</div><h2 style="margin:8px 0">'+msg+'</h2><p>Chuỗi hiện tại: '+stk+' ngày. Tốc độ đọc: <b>'+wpm+' từ/phút</b>.'+cmp+'</p><p class="note">Mục tiêu nhỏ cho lần sau: thêm 5 từ/phút.</p><p>'+(nx?'Gợi ý bài tiếp theo: <a href="#'+nx.id+'">'+nx.t+'</a>':'Bài tiếp theo cùng cấp sắp có. Quay lại <a href="#home">trang chủ</a> xem bài mới nhé.')+'</p></div>';
 document.getElementById("rw").scrollIntoView({behavior:"smooth"})}
function route() {
  var h = location.hash.slice(1);
  if (window.speechSynthesis) speechSynthesis.cancel();
  nav(h);
  if (LS[h]) {
    PR = LS[h];
    read();
    scrollTo(0, 0);
  } else if (h === "wotd") {
    wotd();
    scrollTo(0, 0);
  } else if (/^wotd\/\d+$/.test(h)) {
    wotd(+h.split("/")[1]);
    scrollTo(0, 0);
  } else if (ARTS[h]) {
    arts(h);
    scrollTo(0, 0);
  } else if (/^(idiom|slang)\/\d+$/.test(h)) {
    var p = h.split("/");
    arts(p.shift(), +p.shift());
    scrollTo(0, 0);
  } else if (/^level-\d$/.test(h)) {
    level(+h.slice(6));
    scrollTo(0, 0);
  } else {
    home();
    var el = h && document.getElementById(h);
    if (el) el.scrollIntoView();
    else scrollTo(0, 0);
  }
}
document.getElementById("sform").onsubmit=function(e){e.preventDefault();var q=document.getElementById("q").value.trim();if(q)results(q)};function boot(){var names=MANIFEST.lessons||[],left=names.length;
 function done(){if(typeof buildAutoWotdPool==="function"&&!window._wotdMerged){window._wotdMerged=true;WOTD=WOTD.concat(buildAutoWotdPool(LS,WOTD))}BK=names.filter(function(x){return LS[x]}).map(function(x){var L=LS[x];return {id:L.id,lv:L.lv,t:L.title,a:L.author,m:L.m,ok:1}}).concat((MANIFEST.soon||[]).map(function(x,i){return {id:"soon-"+i,lv:x.lv,t:x.t,a:x.a,m:x.m}}));route()}
 if(window.BUNDLED||!left){done();return}
 names.forEach(function(x){var s=document.createElement("script");s.src="data/lessons/"+x+".js?v="+VER;s.onload=s.onerror=function(){if(--left===0)done()};document.head.appendChild(s)})}
addEventListener("hashchange",route);if(!window.BUNDLED)boot();
document.getElementById("theme").onclick=function(){var r=document.documentElement,d=r.getAttribute("data-theme")==="dark"||(!r.getAttribute("data-theme")&&matchMedia("(prefers-color-scheme:dark)").matches);r.setAttribute("data-theme",d?"light":"dark")};
