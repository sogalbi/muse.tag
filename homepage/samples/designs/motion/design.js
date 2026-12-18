/* ─────────────────────────────────────────────
   디자인 ② 움직이는 상품 페이지 (motion)
   큰 글씨 + 대표 품목을 한 화면에 하나씩 크게, 스크롤하면 글씨·사진이 부드럽게 움직입니다.
   그 아래는 꽉 찬 품목 진열 + 세트(기획전) + 견적함(담기).
   가게 내용은 shops/*.js 에서 읽습니다. 여기에는 가게 글을 쓰지 않습니다.
   ───────────────────────────────────────────── */
DESIGN({
  id: "motion",
  name: "움직이는 상품 페이지",
  render: function (shop, root, kit) {
    var e = kit.esc;
    var o = shop.order || {};
    var c = shop.contact || {};
    var items = shop.items || [];
    var cats = shop.categories || [];
    var tel = kit.tel();
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    var img = function (src, alt, extra) { return '<img src="' + e(src) + '" alt="' + e(alt || "") + '"' + (extra || ' loading="lazy" decoding="async"') + ">"; };
    var catName = {}; cats.forEach(function (x) { catName[x.id] = x.name; });
    /* 화면 제목 글씨. 가게 파일의 labels 가 있으면 그걸 쓰고, 없으면 아래 기본값 */
    var L = {
      items: "상품", itemsTitle: "전체 상품", itemsNote: "", tickerLabel: "",
      catsTitle: "무엇을 찾으세요?", setsTitle: "세트 상품", setsNote: "",
      howTitle: "이용 방법", galleryTitle: "가게 사진", hoursTitle: "영업 시간", placeTitle: "주소"
    };
    Object.keys(shop.labels || {}).forEach(function (k) { L[k] = shop.labels[k]; });
    var addBtn = function (id, cls, label) { return '<button type="button" class="' + cls + '" data-add="' + e(id) + '" data-label="' + e(label) + '">' + e(label) + "</button>"; };

    /* ── 머리 ── */
    var head =
      '<header class="mo-top"><div class="mo-wrap mo-top-in">' +
        '<a class="mo-logo" href="#top">' + e(shop.name) + "</a>" +
        '<nav class="mo-nav" aria-label="메뉴"><a href="#items">' + e(L.items) + "</a>" +
          ((shop.sets || []).length ? '<a href="#sets">세트</a>' : "") + (shop.priceList ? '<a href="#menu">' + e(shop.priceList.title || "가격표") + "</a>" : "") + ((shop.steps || []).length ? '<a href="#how">' + e(L.howTitle) + "</a>" : "") +
          ((shop.faq || []).length ? '<a href="#faq">자주 묻는 질문</a>' : "") + '<a href="#contact">연락처</a></nav>' +
        '<a class="mo-call" href="' + e(tel) + '">전화</a>' +
        '<button type="button" class="mo-cart" data-open-basket>' + e(o.basket || "담은 목록") + ' <b data-count>0</b></button>' +
      "</div></header>";

    /* ── 첫 화면 ── */
    var h = shop.hero || {};
    var t = h.title || [shop.name];
    var hero =
      '<section class="mo-hero" id="top" data-scroll><div class="mo-wrap mo-hero-in">' +
        '<div class="mo-hero-txt">' +
          '<p class="mo-kicker">' + e(h.kicker || shop.kind) + "</p>" +
          '<h1 class="mo-title"><span class="l1">' + e(t[0]) + "</span>" + (t[1] ? '<span class="l2">' + e(t[1]) + "</span>" : "") + "</h1>" +
          '<p class="mo-hero-intro">' + e(shop.intro) + "</p>" +
          '<div class="mo-btns"><a class="mo-btn mo-btn-point" href="#items">' + e(L.items) + ' 보기</a>' +
          '<button type="button" class="mo-btn mo-btn-ghost" data-open-basket>' + e(o.send || "문의하기") + "</button></div>" +
        "</div>" +
        '<figure class="mo-hero-pic">' + img(h.img, h.alt, ' fetchpriority="high" decoding="async"') + "</figure>" +
      "</div></section>";

    /* ── 흐르는 글씨 띠 ── */
    var words = (h.words || []).map(function (w) { return "<span>" + e(w) + "</span><i aria-hidden=\"true\">✦</i>"; }).join("");
    var ticker = words ? '<div class="mo-ticker" aria-label="' + e(L.tickerLabel || L.items) + '"><div class="mo-ticker-track">' + words + words + "</div></div>" : "";

    /* ── 좋은 점 ── */
    var points = (shop.points || []).length ?
      '<section class="mo-points"><div class="mo-wrap"><ul>' + shop.points.map(function (p, i) {
        return '<li data-reveal style="--d:' + i * 90 + 'ms"><b>' + e(p.big) + "</b><span>" + e(p.text) + "</span></li>";
      }).join("") + "</ul></div></section>" : "";

    /* ── 분류 동그라미 ── */
    var chips = cats.length ?
      '<section class="mo-cats" aria-label="품목 분류"><div class="mo-wrap"><h2 class="mo-cats-h">' + e(L.catsTitle) + '</h2><div class="mo-cats-row">' +
      cats.map(function (x) {
        var n = items.filter(function (it) { return it.cat === x.id; }).length;
        return '<button type="button" class="mo-chip" data-go-cat="' + e(x.id) + '"><span class="mo-chip-pic">' + img(x.img, "") + "</span><b>" + e(x.name) + "</b><small>" + n + "가지</small></button>";
      }).join("") + "</div></div></section>" : "";

    /* ── 대표 품목 크게 ── */
    var feats = (shop.featured || []).map(function (f) { return { f: f, it: kit.item(f.id) }; }).filter(function (x) { return x.it; });
    var featured = feats.map(function (x, i) {
      var it = x.it, w = e(x.f.word || it.name);
      return '<section class="mo-feat mo-feat-' + (i % 3) + '" data-scroll>' +
        '<div class="mo-feat-word" aria-hidden="true"><span>' + w + "</span><span>" + w + "</span><span>" + w + "</span></div>" +
        '<div class="mo-wrap mo-feat-in">' +
          '<figure class="mo-feat-pic" data-reveal>' + img(it.img, it.name) + (it.badge ? '<span class="mo-badge">' + e(it.badge) + "</span>" : "") + "</figure>" +
          '<div class="mo-feat-info" data-reveal style="--d:120ms">' +
            '<span class="mo-feat-num">' + pad(i + 1) + " / " + pad(feats.length) + " · " + e(catName[it.cat] || "") + "</span>" +
            "<h2>" + e(it.name) + "</h2><p>" + e(it.desc) + "</p>" +
            '<dl><div><dt>크기</dt><dd>' + e(it.size) + '</dd></div><div><dt>가격</dt><dd>' + e(it.price) + (it.unit ? " <small>" + e(it.unit) + "</small>" : "") + "</dd></div></dl>" +
            addBtn(it.id, "mo-btn mo-btn-point", o.add || "담기") +
          "</div>" +
        "</div></section>";
    }).join("");

    /* ── 전체 품목 진열 ── */
    var tabs = '<div class="mo-tabs" role="tablist"><button type="button" role="tab" class="on" data-cat="">전체 <i>' + items.length + "</i></button>" +
      cats.map(function (x) {
        return '<button type="button" role="tab" data-cat="' + e(x.id) + '">' + e(x.name) + " <i>" + items.filter(function (it) { return it.cat === x.id; }).length + "</i></button>";
      }).join("") + "</div>";
    var cards = items.map(function (it, i) {
      return '<li class="mo-card" data-cat="' + e(it.cat) + '" data-reveal style="--d:' + (i % 4) * 70 + 'ms">' +
        "<figure>" + img(it.img, it.name) + (it.badge ? '<span class="mo-badge">' + e(it.badge) + "</span>" : "") + "</figure>" +
        '<div class="mo-card-b"><span class="mo-card-cat">' + e(catName[it.cat] || "") + "</span><h3>" + e(it.name) + "</h3>" +
        '<p class="mo-size">' + e(it.size) + "</p>" +
        '<p class="mo-price">' + e(it.price) + (it.unit ? "<small>" + e(it.unit) + "</small>" : "") + "</p>" +
        '<p class="mo-desc">' + e(it.desc) + "</p>" +
        addBtn(it.id, "mo-add", "+ 담기") + "</div></li>";
    }).join("");
    var grid =
      '<section class="mo-items" id="items"><div class="mo-wrap">' +
        '<div class="mo-head"><h2>' + e(L.itemsTitle) + "</h2>" + (L.itemsNote ? "<p>" + e(L.itemsNote) + "</p>" : "") + "</div>" +
        tabs + '<ul class="mo-grid">' + cards + "</ul>" +
      "</div></section>";

    /* ── 가격표(사진 없는 메뉴까지, 가게 파일 priceList 가 있을 때만) ── */
    var pl = shop.priceList;
    var menu = pl && (pl.groups || []).length ?
      '<section class="mo-menu" id="menu"><div class="mo-wrap"><div class="mo-head"><h2>' + e(pl.title || "가격표") + "</h2>" + (pl.note ? "<p>" + e(pl.note) + "</p>" : "") + "</div>" +
      '<div class="mo-menu-cols">' + pl.groups.map(function (g, i) {
        return '<div data-reveal style="--d:' + i * 90 + 'ms"><h3>' + e(g.name) + "</h3><dl>" + (g.rows || []).map(function (r) { return "<div><dt>" + e(r[0]) + "</dt><dd>" + e(r[1]) + "</dd></div>"; }).join("") + "</dl></div>";
      }).join("") + "</div></div></section>" : "";

    /* ── 세트(기획전) ── */
    var sets = (shop.sets || []).length ?
      '<section class="mo-sets" id="sets"><div class="mo-wrap">' +
        '<div class="mo-head"><h2>' + e(L.setsTitle) + "</h2>" + (L.setsNote ? "<p>" + e(L.setsNote) + "</p>" : "") + "</div>" +
        '<div class="mo-set-row">' + shop.sets.map(function (s, i) {
          return '<article class="mo-set tone-' + e(s.tone || "blue") + '" data-reveal style="--d:' + (i % 2) * 90 + 'ms">' +
            '<div class="mo-set-txt"><span class="mo-set-note">' + e(s.note || "") + "</span><h3>" + e(s.name) + "</h3>" +
            "<ul>" + (s.list || []).map(function (l) { return "<li>" + e(l) + "</li>"; }).join("") + "</ul>" +
            '<p class="mo-set-price">' + e(s.price) + "</p>" + addBtn(s.id, "mo-btn mo-btn-dark", "세트 담기") + "</div>" +
            "<figure>" + img(s.img, s.name) + "</figure></article>";
        }).join("") + "</div></div></section>" : "";

    /* ── 이용 방법 ── */
    var how = (shop.steps || []).length ?
      '<section class="mo-how" id="how"><div class="mo-wrap"><h2>' + e(L.howTitle) + '</h2><ol>' +
      shop.steps.map(function (s, i) { return '<li data-reveal style="--d:' + i * 90 + 'ms"><b>' + pad(i + 1) + "</b><h3>" + e(s.title) + "</h3><p>" + e(s.text) + "</p></li>"; }).join("") +
      "</ol></div></section>" : "";

    /* ── 움직이는 사진 줄 ── */
    var g = shop.gallery || [];
    var half = Math.ceil(g.length / 2);
    var strip = function (list) { var s = list.map(function (x) { return "<figure>" + img(x.img, x.alt) + "</figure>"; }).join(""); return s + s.replace(/alt="[^"]*"/g, 'alt=""'); };
    var gallery = g.length ?
      '<section class="mo-gal" aria-label="' + e(L.galleryTitle) + '"><div class="mo-wrap"><h2>' + e(L.galleryTitle) + "</h2></div>" +
        '<div class="mo-gal-row"><div class="mo-gal-track">' + strip(g.slice(0, half)) + "</div></div>" +
        '<div class="mo-gal-row rev"><div class="mo-gal-track">' + strip(g.slice(half)) + "</div></div>" +
      "</section>" : "";

    /* ── 자주 묻는 질문 ── */
    var faq = (shop.faq || []).length ?
      '<section class="mo-faq" id="faq"><div class="mo-wrap mo-faq-in"><h2>자주 묻는 질문</h2><div>' +
      shop.faq.map(function (f, i) { return "<details" + (i === 0 ? " open" : "") + "><summary>" + e(f.q) + "</summary><p>" + e(f.a) + "</p></details>"; }).join("") +
      "</div></div></section>" : "";

    /* ── 연락처 ── */
    var foot =
      '<footer class="mo-foot" id="contact"><div class="mo-wrap">' +
        '<p class="mo-foot-big" aria-hidden="true">' + e(shop.short || shop.name) + "</p>" +
        '<div class="mo-foot-grid">' +
          "<div><h3>" + e(L.hoursTitle) + "</h3><dl>" + (c.hours || []).map(function (r) { return "<div><dt>" + e(r[0]) + "</dt><dd>" + e(r[1]) + "</dd></div>"; }).join("") + "</dl></div>" +
          "<div><h3>" + e(L.placeTitle) + "</h3><p>" + e(c.address || "") + "</p><p>" + e(c.area || "") + "</p></div>" +
          '<div><h3>바로 연락</h3><a class="mo-btn mo-btn-point" href="' + e(tel) + '">전화 ' + e(c.phone || "") + "</a>" +
          '<button type="button" class="mo-btn mo-btn-ghost" data-open-basket>' + e(o.send || "문의하기") + "</button></div>" +
        "</div>" +
        '<p class="mo-foot-note">' + e(shop.name) + (shop.sample ? " · 이 화면은 뮤즈태그가 만든 샘플이에요. 가게 이름·가격·연락처는 모두 지어낸 것이고, 사진은 Pexels 무료 사진이에요." : "") + "</p>" +
      "</div></footer>";

    /* ── 아래 고정 띠 + 견적함 ── */
    var bar =
      '<div class="mo-bar"><a class="mo-bar-call" href="' + e(tel) + '">전화</a>' +
      '<button type="button" class="mo-bar-basket" data-open-basket>' + e(o.basket || "담은 목록") + " <b data-count>0</b></button>" +
      '<button type="button" class="mo-bar-send" data-open-basket>' + e(o.send || "문의하기") + "</button></div>";
    var fields = (o.ask || []).map(function (f, i) {
      var id = "mo-f" + i, lab = '<label for="' + id + '">' + e(f.label) + "</label>";
      if (f.type === "select") return "<div>" + lab + '<select id="' + id + '" data-field="' + e(f.label) + '"><option value="">선택해 주세요</option>' + (f.options || []).map(function (x) { return "<option>" + e(x) + "</option>"; }).join("") + "</select></div>";
      if (f.type === "textarea") return '<div class="wide">' + lab + '<textarea id="' + id + '" rows="2" data-field="' + e(f.label) + '" placeholder="' + e(f.hint || "") + '"></textarea></div>';
      return "<div>" + lab + '<input id="' + id + '" type="' + (f.type === "date" ? "date" : "text") + '" data-field="' + e(f.label) + '" placeholder="' + e(f.hint || "") + '"></div>';
    }).join("");
    var drawer =
      '<div class="mo-drawer" hidden><div class="mo-drawer-bg" data-close></div>' +
      '<div class="mo-drawer-panel" role="dialog" aria-modal="true" aria-labelledby="mo-dh">' +
        '<div class="mo-drawer-head"><h2 id="mo-dh">' + e(o.basket || "담은 목록") + ' <b data-count>0</b></h2><button type="button" class="mo-x" data-close aria-label="닫기">✕</button></div>' +
        '<ul class="mo-dlist"></ul><p class="mo-dempty">아직 담은 것이 없어요. 마음에 드는 것에서 「+ 담기」를 눌러 주세요.</p>' +
        '<form class="mo-form" autocomplete="off" onsubmit="return false">' + fields + "</form>" +
        '<details class="mo-preview"><summary>카톡으로 보낼 내용 미리 보기</summary><pre></pre></details>' +
        '<div class="mo-dbtns"><button type="button" class="mo-btn mo-btn-line" data-copy>내용 복사</button><button type="button" class="mo-btn mo-btn-point" data-send>' + e(o.send || "보내기") + "</button></div>" +
      "</div></div>";

    root.innerHTML = '<div class="mo-page">' + head + "<main>" + hero + ticker + points + chips + featured + grid + menu + sets + how + gallery + faq + "</main>" + foot + bar + drawer + "</div>";

    /* ── 움직임·버튼 연결 ── */
    var $ = function (s, r) { return (r || root).querySelector(s); };
    var $$ = function (s, r) { return [].slice.call((r || root).querySelectorAll(s)); };
    var basket = kit.basket;
    var drawerEl = $(".mo-drawer"), list = $(".mo-dlist"), pre = $(".mo-preview pre");

    var DAYS = ["일", "월", "화", "수", "목", "금", "토"];
    function nice(f) {
      var v = f.value.trim();
      var m = f.type === "date" && /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
      if (!m) return v;
      var d = new Date(+m[1], m[2] - 1, +m[3]);
      return +m[1] + "년 " + +m[2] + "월 " + +m[3] + "일 (" + DAYS[d.getDay()] + ")";
    }
    function fieldsNow() { return $$("[data-field]").map(function (f) { return [f.getAttribute("data-field"), nice(f)]; }); }
    function msg() { return basket.message(fieldsNow()); }
    function paint() {
      var n = basket.count();
      $$("[data-count]").forEach(function (b) { b.textContent = n; });
      root.classList.toggle("has-basket", n > 0);
      $$("[data-add]").forEach(function (b) {
        var id = b.getAttribute("data-add"), q = basket.qty(id);
        b.classList.toggle("on", q > 0);
        b.textContent = q > 0 ? "✓ " + (o.added || "담았어요") + (q > 1 ? " " + q : "") : b.getAttribute("data-label");
      });
      var l = basket.list();
      list.innerHTML = l.map(function (x) {
        var it = x.item;
        return '<li><span class="mo-dpic">' + img(it.img, "") + '</span><div><b>' + e(it.name) + "</b><small>" + e(it.size || (it.list || []).join(" · ")) + "</small><small>" + e(it.price) + "</small></div>" +
          '<div class="mo-qty"><button type="button" data-dec="' + e(it.id) + '" aria-label="하나 빼기">−</button><span>' + x.qty + '</span><button type="button" data-inc="' + e(it.id) + '" aria-label="하나 더">+</button></div>' +
          '<button type="button" class="mo-del" data-del="' + e(it.id) + '" aria-label="빼기">✕</button></li>';
      }).join("");
      $(".mo-dempty").hidden = l.length > 0;
      pre.textContent = msg();
    }
    basket.on(paint);

    function open() { drawerEl.hidden = false; document.documentElement.classList.add("mo-lock"); void drawerEl.offsetWidth; drawerEl.classList.add("on"); }
    function close() { drawerEl.classList.remove("on"); document.documentElement.classList.remove("mo-lock"); setTimeout(function () { drawerEl.hidden = true; }, 260); }

    root.addEventListener("click", function (ev) {
      var b = ev.target.closest("button, a");
      if (!b || !root.contains(b)) return;
      var id;
      if ((id = b.getAttribute("data-add"))) {
        var it = kit.item(id);
        if (basket.has(id)) { open(); return; }
        basket.add(id);
        kit.toast("「" + it.name + "」 담았어요");
        return;
      }
      if (b.hasAttribute("data-open-basket")) { open(); return; }
      if (b.hasAttribute("data-close")) { close(); return; }
      if ((id = b.getAttribute("data-inc"))) { basket.add(id); return; }
      if ((id = b.getAttribute("data-dec"))) { basket.set(id, basket.qty(id) - 1); return; }
      if ((id = b.getAttribute("data-del"))) { basket.remove(id); return; }
      if (b.hasAttribute("data-copy")) { kit.copy(msg()).then(function (ok) { kit.toast(ok ? "내용을 복사했어요." : "복사하지 못했어요."); }); return; }
      if (b.hasAttribute("data-send")) {
        if (!basket.count()) { kit.toast("먼저 하나 이상 담아 주세요."); return; }
        kit.send(msg()); return;
      }
      if ((id = b.getAttribute("data-go-cat")) !== null && b.hasAttribute("data-go-cat")) { filter(id); $("#items").scrollIntoView({ behavior: kit.reduce ? "auto" : "smooth" }); return; }
      if (b.hasAttribute("data-cat")) { filter(b.getAttribute("data-cat")); return; }
    });
    $(".mo-drawer-bg").addEventListener("click", close);
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && !drawerEl.hidden) close(); });
    $(".mo-form").addEventListener("input", function () { pre.textContent = msg(); });

    function filter(cat) {
      $$(".mo-tabs [data-cat]").forEach(function (t) { var on = t.getAttribute("data-cat") === cat; t.classList.toggle("on", on); t.setAttribute("aria-selected", on); });
      $$(".mo-card").forEach(function (card) { card.hidden = !!cat && card.getAttribute("data-cat") !== cat; if (!card.hidden) card.classList.add("in"); });
    }
  }
});
