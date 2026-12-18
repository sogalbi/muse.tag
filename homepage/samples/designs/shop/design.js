/* ─────────────────────────────────────────────
   디자인 「꽉 찬 쇼핑몰형」 (shop)
   꾸까·자이언트플라워처럼 첫 화면부터 상품 사진을 빽빽하게 보여 주는 모양.
   흰 머리글(투명 아님) + 분류 메뉴 줄 + 사진 배너 + 4칸 상품 진열.
   가게 내용은 shops/가게.js 에서 읽고, 담은 목록 서랍은 core 의 kit.order 를 씁니다.
   ───────────────────────────────────────────── */
DESIGN({
  id: "shop",
  name: "꽉 찬 쇼핑몰형",
  render: function (shop, root, kit) {
    var e = kit.esc, o = shop.order || {}, c = shop.contact || {}, h = shop.hero || {};
    var items = shop.items || [], cats = shop.categories || [], sets = shop.sets || [];
    var hasOrder = !!shop.order, tel = kit.tel();
    var L = {
      items: "상품", itemsTitle: "전체 상품", itemsNote: "", catsTitle: "무엇을 찾으세요?",
      featuredTitle: "많이 찾아요", setsTitle: "세트 상품", setsNote: "", howTitle: "이용 방법",
      galleryTitle: "가게 사진", hoursTitle: "영업 시간", placeTitle: "주소"
    };
    Object.keys(shop.labels || {}).forEach(function (k) { if (shop.labels[k] !== "") L[k] = shop.labels[k]; });
    var img = function (src, alt, eager) {
      return src ? '<img src="' + e(src) + '" alt="' + e(alt || "") + '"' + (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">' : "";
    };
    var catName = {}; cats.forEach(function (x) { catName[x.id] = x.name; });
    var count = function (id) { return items.filter(function (it) { return it.cat === id; }).length; };
    var addBtn = function (id, cls, label) {
      if (!hasOrder) return "";
      label = label || "담기";
      return '<button type="button" class="' + cls + '" data-add="' + e(id) + '" data-label="' + e(label) + '">' + e(label) + "</button>";
    };
    var priceTag = function (it) { return '<p class="sp-price"><b>' + e(it.price) + "</b>" + (it.unit ? "<small>" + e(it.unit) + "</small>" : "") + "</p>"; };
    var feats = (shop.featured || []).map(function (f) { return { f: f, it: kit.item(f.id) }; }).filter(function (x) { return x.it; });
    var pl = shop.priceList;

    /* ── 머리글 + 분류 메뉴 줄 ── */
    var nav = '<a href="#items" data-go-cat="">전체</a>' +
      cats.map(function (x) { return '<a href="#items" data-go-cat="' + e(x.id) + '">' + e(x.name) + "</a>"; }).join("") +
      (sets.length ? '<a href="#sets">세트</a>' : "") +
      (pl ? '<a href="#menu">' + e(pl.title || "가격표") + "</a>" : "") +
      ((shop.steps || []).length ? '<a href="#how">' + e(L.howTitle) + "</a>" : "") +
      '<a href="#contact">' + e(L.placeTitle) + "</a>";
    var head =
      '<header class="sp-top">' +
        '<div class="sp-wrap sp-top-in">' +
          '<a class="sp-logo" href="#top">' + e(shop.name) + "</a>" +
          '<div class="sp-top-r"><a class="sp-call" href="' + e(tel) + '">전화</a>' +
          (hasOrder ? '<button type="button" class="sp-cart" data-open-basket>' + e(o.basket || "담은 목록") + " <b data-count>0</b></button>" : "") + "</div>" +
        "</div>" +
        '<nav class="sp-nav" aria-label="메뉴"><div class="sp-wrap sp-nav-in">' + nav + "</div></nav>" +
      "</header>" +
      (shop.tagline ? '<p class="sp-notice">' + e(shop.tagline) + "</p>" : "");

    /* ── 첫 화면: 큰 배너 + 작은 배너 2개 ── */
    var t = h.title || [shop.name];
    var side = feats.slice(0, 2).map(function (x) {
      return '<a class="sp-banner sp-banner-sm" href="#f-' + e(x.it.id) + '">' + img(x.it.img, x.it.name) +
        '<span class="sp-banner-txt"><span class="sp-kicker">' + e(x.f.word || catName[x.it.cat] || "") + "</span><b>" + e(x.it.name) + "</b><em>" + e(x.it.price) + "</em></span></a>";
    }).join("");
    var hero =
      '<section class="sp-hero" id="top"><div class="sp-wrap sp-hero-grid' + (side ? "" : " solo") + '">' +
        '<a class="sp-banner sp-banner-main" href="#items">' + img(h.img, h.alt, true) +
          '<span class="sp-banner-txt"><span class="sp-kicker">' + e(h.kicker || shop.kind || "") + "</span>" +
          "<h1>" + e(t[0]) + (t[1] ? "<br>" + e(t[1]) : "") + "</h1>" +
          (shop.intro ? "<span class=\"sp-intro\">" + e(shop.intro) + "</span>" : "") +
          '<span class="sp-banner-btn">' + e(L.items) + " 보기 →</span></span></a>" +
        (side ? '<div class="sp-hero-side">' + side + "</div>" : "") +
      "</div></section>";

    /* ── 좋은 점 ── */
    var points = (shop.points || []).length ?
      '<section class="sp-points"><div class="sp-wrap"><ul>' + shop.points.map(function (p) {
        return "<li><b>" + e(p.big) + "</b><span>" + e(p.text) + "</span></li>";
      }).join("") + "</ul></div></section>" : "";

    /* ── 분류 바둑판 ── */
    var catTiles = cats.length ?
      '<section class="sp-cats"><div class="sp-wrap"><h2>' + e(L.catsTitle) + '</h2><div class="sp-cats-row">' +
      cats.map(function (x) {
        return '<button type="button" class="sp-cat" data-go-cat="' + e(x.id) + '"><span class="sp-cat-pic">' + img(x.img, "") + "</span><b>" + e(x.name) + "</b><small>" + count(x.id) + "가지</small></button>";
      }).join("") + "</div></div></section>" : "";

    /* ── 전체 상품 진열 ── */
    var tabs = cats.length ? '<div class="sp-tabs" role="tablist"><button type="button" role="tab" class="on" aria-selected="true" data-cat="">전체 <i>' + items.length + "</i></button>" +
      cats.map(function (x) { return '<button type="button" role="tab" aria-selected="false" data-cat="' + e(x.id) + '">' + e(x.name) + " <i>" + count(x.id) + "</i></button>"; }).join("") + "</div>" : "";
    var cards = items.map(function (it) {
      return '<li class="sp-card" data-cat="' + e(it.cat) + '">' +
        "<figure>" + img(it.img, it.name) + (it.badge ? '<span class="sp-badge">' + e(it.badge) + "</span>" : "") + "</figure>" +
        '<div class="sp-card-b"><span class="sp-card-cat">' + e(catName[it.cat] || "") + "</span><h3>" + e(it.name) + "</h3>" +
        (it.size ? '<p class="sp-size">' + e(it.size) + "</p>" : "") + priceTag(it) +
        (it.desc ? '<p class="sp-desc">' + e(it.desc) + "</p>" : "") +
        addBtn(it.id, "sp-add") + "</div></li>";
    }).join("");
    var grid =
      '<section class="sp-items" id="items"><div class="sp-wrap">' +
        '<div class="sp-head"><h2>' + e(L.itemsTitle) + "</h2>" + (L.itemsNote ? "<p>" + e(L.itemsNote) + "</p>" : "") + "</div>" +
        tabs + '<ul class="sp-grid">' + cards + "</ul>" +
      "</div></section>";

    /* ── 많이 찾는 것: 사진 크게 + 설명 ── */
    var featured = feats.length ?
      '<section class="sp-feat"><div class="sp-wrap"><div class="sp-head"><h2>' + e(L.featuredTitle) + "</h2></div>" +
      feats.map(function (x, i) {
        var it = x.it;
        return '<article class="sp-feat-card' + (i % 2 ? " rev" : "") + '" id="f-' + e(it.id) + '">' +
          "<figure>" + img(it.img, it.name) + "</figure>" +
          '<div class="sp-feat-txt"><span class="sp-kicker">' + e(x.f.word || catName[it.cat] || "") + "</span><h3>" + e(it.name) + "</h3>" +
          (it.desc ? "<p>" + e(it.desc) + "</p>" : "") +
          (it.size ? '<p class="sp-size">' + e(it.size) + "</p>" : "") + priceTag(it) +
          addBtn(it.id, "sp-btn sp-btn-point", o.add || "담기") + "</div></article>";
      }).join("") + "</div></section>" : "";

    /* ── 세트 ── */
    var setBox = sets.length ?
      '<section class="sp-sets" id="sets"><div class="sp-wrap"><div class="sp-head"><h2>' + e(L.setsTitle) + "</h2>" + (L.setsNote ? "<p>" + e(L.setsNote) + "</p>" : "") + "</div>" +
      '<div class="sp-set-row">' + sets.map(function (s) {
        return '<article class="sp-set tone-' + e(s.tone || "blue") + '"><figure>' + img(s.img, s.name) + "</figure>" +
          '<div class="sp-set-txt">' + (s.note ? '<span class="sp-set-note">' + e(s.note) + "</span>" : "") + "<h3>" + e(s.name) + "</h3>" +
          "<ul>" + (s.list || []).map(function (l) { return "<li>" + e(l) + "</li>"; }).join("") + "</ul>" +
          '<p class="sp-set-price">' + e(s.price) + "</p>" + addBtn(s.id, "sp-btn sp-btn-dark", "세트 담기") + "</div></article>";
      }).join("") + "</div></div></section>" : "";

    /* ── 가격표(사진 없는 메뉴까지) ── */
    var menu = pl && (pl.groups || []).length ?
      '<section class="sp-menu" id="menu"><div class="sp-wrap"><div class="sp-head"><h2>' + e(pl.title || "가격표") + "</h2>" + (pl.note ? "<p>" + e(pl.note) + "</p>" : "") + "</div>" +
      '<div class="sp-menu-cols">' + pl.groups.map(function (g) {
        return "<div><h3>" + e(g.name) + "</h3><dl>" + (g.rows || []).map(function (r) { return "<div><dt>" + e(r[0]) + "</dt><dd>" + e(r[1]) + "</dd></div>"; }).join("") + "</dl></div>";
      }).join("") + "</div></div></section>" : "";

    /* ── 이용 방법 ── */
    var how = (shop.steps || []).length ?
      '<section class="sp-how" id="how"><div class="sp-wrap"><div class="sp-head"><h2>' + e(L.howTitle) + '</h2></div><ol>' +
      shop.steps.map(function (s, i) { return "<li><b>" + (i + 1) + "</b><div><h3>" + e(s.title) + "</h3><p>" + e(s.text) + "</p></div></li>"; }).join("") +
      "</ol></div></section>" : "";

    /* ── 사진 바둑판 ── */
    var gal = shop.gallery || [];
    var gallery = gal.length ?
      '<section class="sp-gal"><div class="sp-wrap"><div class="sp-head"><h2>' + e(L.galleryTitle) + '</h2></div><ul class="sp-gal-grid">' +
      gal.map(function (g) { return "<li>" + img(g.img, g.alt) + "</li>"; }).join("") + "</ul></div></section>" : "";

    /* ── 자주 묻는 질문 ── */
    var faq = (shop.faq || []).length ?
      '<section class="sp-faq" id="faq"><div class="sp-wrap sp-faq-in"><div class="sp-head"><h2>자주 묻는 질문</h2></div><div>' +
      shop.faq.map(function (f) { return "<details><summary>" + e(f.q) + "</summary><p>" + e(f.a) + "</p></details>"; }).join("") +
      "</div></div></section>" : "";

    /* ── 가게 정보(맨 아래) ── */
    var foot =
      '<footer class="sp-foot" id="contact"><div class="sp-wrap">' +
        '<div class="sp-foot-grid">' +
          '<div><p class="sp-foot-name">' + e(shop.name) + "</p><h3>" + e(L.placeTitle) + "</h3><p>" + e(c.address || "") + "</p>" + (c.area ? "<p class=\"sp-foot-sub\">" + e(c.area) + "</p>" : "") + "</div>" +
          "<div><h3>" + e(L.hoursTitle) + "</h3><dl>" + (c.hours || []).map(function (r) { return "<div><dt>" + e(r[0]) + "</dt><dd>" + e(r[1]) + "</dd></div>"; }).join("") + "</dl></div>" +
          '<div class="sp-foot-btns"><h3>바로 연락</h3><a class="sp-btn sp-btn-point" href="' + e(tel) + '">전화 ' + e(c.phone || "") + "</a>" +
            (hasOrder ? '<button type="button" class="sp-btn sp-btn-line" data-open-basket>' + e(o.send || "문의하기") + "</button>" : "") + "</div>" +
        "</div>" +
        '<p class="sp-foot-note">' + e(shop.name) + (shop.sample ? " · 이 화면은 뮤즈태그가 만든 샘플이에요. 가게 이름·가격·연락처는 모두 지어낸 것이고, 사진은 Pexels 무료 사진이에요." : "") + "</p>" +
      "</div></footer>";

    /* ── 휴대폰 아래 고정 띠 ── */
    var bar = '<div class="sp-bar' + (hasOrder ? "" : " no-order") + '"><a class="sp-bar-call" href="' + e(tel) + '">전화</a>' +
      (hasOrder ? '<button type="button" class="sp-bar-basket" data-open-basket>' + e(o.basket || "담은 목록") + ' <b data-count>0</b></button><button type="button" class="sp-bar-send" data-open-basket>' + e(o.send || "문의하기") + "</button>" : "") + "</div>";

    root.innerHTML = '<div class="sp-page">' + head + "<main>" + hero + points + catTiles + grid + featured + setBox + menu + how + gallery + faq + "</main>" + foot + bar + "</div>";
    var page = root.firstChild;
    if (hasOrder) kit.order(page);

    /* 분류 탭이 머리글 바로 아래에 붙도록 머리글 높이를 재 둡니다 */
    var topEl = page.querySelector(".sp-top");
    function fit() { page.style.setProperty("--sp-h", topEl.offsetHeight + "px"); }
    fit();
    window.addEventListener("resize", fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);

    /* ── 분류 거르기 ── */
    var $$ = function (s) { return [].slice.call(page.querySelectorAll(s)); };
    function filter(cat) {
      $$(".sp-tabs [data-cat]").forEach(function (b) { var on = b.getAttribute("data-cat") === cat; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
      $$(".sp-card").forEach(function (card) { card.hidden = !!cat && card.getAttribute("data-cat") !== cat; });
    }
    page.addEventListener("click", function (ev) {
      var b = ev.target.closest && ev.target.closest("[data-go-cat], [data-cat]");
      if (!b || !page.contains(b)) return;
      if (b.hasAttribute("data-go-cat")) {
        ev.preventDefault();
        filter(b.getAttribute("data-go-cat"));
        page.querySelector("#items").scrollIntoView({ behavior: kit.reduce ? "auto" : "smooth" });
        return;
      }
      if (b.closest(".sp-tabs")) filter(b.getAttribute("data-cat"));
    });
  }
});
