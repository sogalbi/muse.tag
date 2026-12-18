/* ─────────────────────────────────────────────
   샘플 공장 공통 엔진 — 고칠 일이 거의 없습니다.
   하는 일: 가게 내용 파일(shops/가게이름.js)과 디자인 틀(designs/디자인이름/)을 불러와 화면을 그리고,
   샘플 띠·견적함(담기)·복사·움직임 같은 공통 기능을 디자인에 빌려 줍니다.
   ───────────────────────────────────────────── */
(function () {
  "use strict";
  var body = document.body;
  var app = document.getElementById("app");
  var params = new URLSearchParams(location.search);
  var shopId = clean(params.get("shop") || body.getAttribute("data-shop") || "");
  var designId = clean(params.get("design") || body.getAttribute("data-design") || "");
  var verMeta = document.querySelector('meta[name="samples-ver"]');
  var ver = verMeta && verMeta.content && verMeta.content.indexOf("__") !== 0 ? verMeta.content : "";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function clean(s) { return String(s).replace(/[^a-z0-9_-]/gi, ""); }
  function withVer(p) { return ver ? p + (p.indexOf("?") < 0 ? "?" : "&") + "v=" + ver : p; }
  function loadScript(src) {
    return new Promise(function (ok, no) {
      var s = document.createElement("script");
      s.src = withVer(src); s.onload = ok; s.onerror = function () { no(new Error(src)); };
      document.head.appendChild(s);
    });
  }
  function loadCss(href) {
    return new Promise(function (ok, no) {
      var l = document.createElement("link");
      l.rel = "stylesheet"; l.href = withVer(href); l.onload = ok; l.onerror = function () { no(new Error(href)); };
      document.head.appendChild(l);
    });
  }

  /* 가게 내용 파일은 SHOP({...}), 디자인 틀은 DESIGN({...}) 을 부릅니다. */
  window.SHOP = function (d) { window.SHOP.data = d; };
  window.DESIGN = function (d) { window.DESIGN.data = d; };

  function fail(msg) {
    app.className = "sf-fail";
    app.innerHTML = '<p><b>화면을 열지 못했어요.</b><br>' + esc(msg) + '</p><p><a href="./">샘플 모아 보기로 가기 →</a></p>';
  }

  if (!shopId || !designId) { fail("주소에 가게(shop)와 디자인(design) 이름이 없어요."); return; }

  loadScript("shops/" + shopId + ".js")
    .then(function () {
      if (!window.SHOP.data) throw new Error("가게 파일 안에 SHOP({ … }) 이 없어요: shops/" + shopId + ".js");
      return Promise.all([loadCss("designs/" + designId + "/style.css"), loadScript("designs/" + designId + "/design.js")]);
    })
    .then(function () {
      if (!window.DESIGN.data || typeof window.DESIGN.data.render !== "function") throw new Error("디자인 파일 안에 DESIGN({ render }) 이 없어요: designs/" + designId + "/design.js");
      start(window.SHOP.data, window.DESIGN.data);
    })
    .catch(function (e) {
      var m = String(e && e.message || e);
      if (/shops\//.test(m)) m = "가게 파일을 찾지 못했어요: " + m;
      else if (/designs\//.test(m)) m = "디자인을 찾지 못했어요: " + m;
      fail(m);
      if (window.console) console.error(e);
    });

  /* ── 공통 도구 ───────────────────────── */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var toastEl, toastTimer;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "sf-toast"; toastEl.setAttribute("role", "status"); body.appendChild(toastEl); }
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("on"); }, 2600);
  }

  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallback(); });
    }
    return Promise.resolve(fallback());
    function fallback() {
      var t = document.createElement("textarea");
      t.value = text; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
      body.appendChild(t); t.select();
      var ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
      body.removeChild(t);
      return ok;
    }
  }

  /* 견적함(담기). 가게마다 따로 저장됩니다(이 기기 안에만). */
  function makeBasket(shop) {
    var key = "sf-basket:" + shop.id;
    var listeners = [];
    var items = {};
    (shop.items || []).forEach(function (it) { items[it.id] = it; });
    (shop.sets || []).forEach(function (st) { items[st.id] = st; });
    var rows = read();
    function read() {
      try { var r = JSON.parse(localStorage.getItem(key) || "[]"); return Array.isArray(r) ? r.filter(function (x) { return items[x.id]; }) : []; }
      catch (e) { return []; }
    }
    function save() {
      try { localStorage.setItem(key, JSON.stringify(rows)); } catch (e) {}
      listeners.forEach(function (fn) { fn(api); });
    }
    function find(id) { for (var i = 0; i < rows.length; i++) if (rows[i].id === id) return rows[i]; return null; }
    var api = {
      add: function (id, n) { var r = find(id); if (r) r.qty += (n || 1); else rows.push({ id: id, qty: n || 1 }); save(); },
      set: function (id, n) { var r = find(id); if (!r) return; if (n <= 0) rows = rows.filter(function (x) { return x.id !== id; }); else r.qty = n; save(); },
      remove: function (id) { rows = rows.filter(function (x) { return x.id !== id; }); save(); },
      clear: function () { rows = []; save(); },
      has: function (id) { return !!find(id); },
      qty: function (id) { var r = find(id); return r ? r.qty : 0; },
      count: function () { return rows.reduce(function (a, r) { return a + r.qty; }, 0); },
      lines: function () { return rows.length; },
      list: function () { return rows.map(function (r) { return { item: items[r.id], qty: r.qty }; }); },
      on: function (fn) { listeners.push(fn); fn(api); },
      /* 보낼 문구 만들기. fields: [["행사 날짜","12월 24일"], …] */
      message: function (fields) {
        var o = shop.order || {};
        var out = ["[" + shop.name + "] " + (o.title || "문의")];
        if (o.hello) out.push(o.hello);
        out.push("");
        var l = api.list();
        if (l.length) {
          out.push("■ " + (o.basket || "담은 목록"));
          l.forEach(function (x) { out.push("- " + x.item.name + (x.item.size ? " (" + x.item.size + ")" : "") + " × " + x.qty); });
          out.push("");
        }
        (fields || []).forEach(function (f) { out.push("■ " + f[0] + ": " + (f[1] || "")); });
        return out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
      }
    };
    return api;
  }

  /* 보내기: 샘플이면 문구만 복사, 실제 가게면 복사 + 카톡(또는 문자) 열기 */
  function send(shop, text) {
    return copy(text).then(function (ok) {
      var c = shop.contact || {};
      if (shop.sample) { toast(ok ? "샘플이라 실제로 보내지 않아요. 내용은 복사됐어요." : "샘플이라 실제로 보내지 않아요."); return; }
      if (c.kakao) { toast("내용을 복사했어요. 카톡 창에 붙여 넣어 주세요."); setTimeout(function () { location.href = c.kakao; }, 700); }
      else if (c.phone) { location.href = "sms:" + c.phone.replace(/[^0-9]/g, "") + "?body=" + encodeURIComponent(text); }
      else toast(ok ? "내용을 복사했어요." : "복사하지 못했어요. 길게 눌러 복사해 주세요.");
    });
  }

  /* 화면에 들어오면 나타나기: data-reveal 붙은 것 */
  function reveal(root) {
    var els = [].slice.call((root || document).querySelectorAll("[data-reveal]"));
    if (reduce || !("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* 스크롤에 맞춰 움직이기: data-scroll 붙은 것에 --p(0~1)를 매깁니다. 디자인 CSS가 이 값으로 움직임을 정합니다. */
  function scroller(root) {
    if (reduce) return;
    var els = [].slice.call((root || document).querySelectorAll("[data-scroll]"));
    if (!els.length) return;
    var pending = false;
    function tick() {
      pending = false;
      var vh = window.innerHeight;
      for (var i = 0; i < els.length; i++) {
        var r = els[i].getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        var p = (vh - r.top) / (vh + r.height);
        els[i].style.setProperty("--p", Math.max(0, Math.min(1, p)).toFixed(4));
      }
    }
    window.addEventListener("scroll", function () { if (!pending) { pending = true; requestAnimationFrame(tick); } }, { passive: true });
    window.addEventListener("resize", tick);
    tick();
  }

  /* 담은 목록 서랍(모든 디자인이 같이 씀). 디자인은 버튼에 아래 표시만 붙이면 됩니다.
     data-add="품목id" data-label="버튼 글씨"  → 담기(이미 담았으면 서랍 열기)
     data-open-basket                         → 서랍 열기
     data-count                               → 담은 개수가 들어감
     담은 것이 있으면 root 에 class "has-basket" 이 붙어요. 모양은 core.css 의 .sf-dr… */
  function orderPanel(shop, kit, root, opt) {
    opt = opt || {};
    var o = shop.order || {}, e = esc, basket = kit.basket;
    var DAYS = ["일", "월", "화", "수", "목", "금", "토"];
    var img = function (src) { return src ? '<img src="' + e(src) + '" alt="" decoding="async">' : ""; };
    var fields = (o.ask || []).map(function (f, i) {
      var id = "sf-f" + i, lab = '<label for="' + id + '">' + e(f.label) + "</label>";
      if (f.type === "select") return "<div>" + lab + '<select id="' + id + '" data-field="' + e(f.label) + '"><option value="">선택해 주세요</option>' + (f.options || []).map(function (x) { return "<option>" + e(x) + "</option>"; }).join("") + "</select></div>";
      if (f.type === "textarea") return '<div class="wide">' + lab + '<textarea id="' + id + '" rows="2" data-field="' + e(f.label) + '" placeholder="' + e(f.hint || "") + '"></textarea></div>';
      return "<div>" + lab + '<input id="' + id + '" type="' + (f.type === "date" ? "date" : "text") + '" data-field="' + e(f.label) + '" placeholder="' + e(f.hint || "") + '"></div>';
    }).join("");
    var wrap = document.createElement("div");
    wrap.className = "sf-dr";
    wrap.hidden = true;
    wrap.innerHTML = '<div class="sf-dr-bg" data-close></div>' +
      '<div class="sf-dr-panel" role="dialog" aria-modal="true" aria-labelledby="sf-dh">' +
        '<div class="sf-dr-head"><h2 id="sf-dh">' + e(o.basket || "담은 목록") + ' <b data-count>0</b></h2><button type="button" class="sf-dr-x" data-close aria-label="닫기">✕</button></div>' +
        '<ul class="sf-dr-list"></ul><p class="sf-dr-empty">아직 담은 것이 없어요. 마음에 드는 것에서 「담기」를 눌러 주세요.</p>' +
        '<form class="sf-dr-form" autocomplete="off" onsubmit="return false">' + fields + "</form>" +
        '<details class="sf-dr-pre"><summary>카톡으로 보낼 내용 미리 보기</summary><pre></pre></details>' +
        '<div class="sf-dr-btns"><button type="button" class="sf-dr-line" data-copy>내용 복사</button><button type="button" class="sf-dr-send" data-send>' + e(o.send || "보내기") + "</button></div>" +
      "</div>";
    root.appendChild(wrap);
    var $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
    var list = wrap.querySelector(".sf-dr-list"), pre = wrap.querySelector("pre");

    function nice(f) {
      var v = f.value.trim(), m = f.type === "date" && /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
      if (!m) return v;
      return +m[1] + "년 " + +m[2] + "월 " + +m[3] + "일 (" + DAYS[new Date(+m[1], m[2] - 1, +m[3]).getDay()] + ")";
    }
    function msg() { return basket.message([].slice.call(wrap.querySelectorAll("[data-field]")).map(function (f) { return [f.getAttribute("data-field"), nice(f)]; })); }
    function paint() {
      var n = basket.count();
      $$("[data-count]").forEach(function (b) { b.textContent = n; });
      root.classList.toggle("has-basket", n > 0);
      $$("[data-add]").forEach(function (b) {
        var q = basket.qty(b.getAttribute("data-add"));
        b.classList.toggle("on", q > 0);
        b.textContent = q > 0 ? "✓ " + (o.added || "담았어요") + (q > 1 ? " " + q : "") : b.getAttribute("data-label");
      });
      var l = basket.list();
      list.innerHTML = l.map(function (x) {
        var it = x.item;
        return '<li><span class="sf-dr-pic">' + img(it.img) + "</span><div><b>" + e(it.name) + "</b><small>" + e(it.size || (it.list || []).join(" · ")) + "</small><small>" + e(it.price) + "</small></div>" +
          '<div class="sf-dr-qty"><button type="button" data-dec="' + e(it.id) + '" aria-label="하나 빼기">−</button><span>' + x.qty + '</span><button type="button" data-inc="' + e(it.id) + '" aria-label="하나 더">+</button></div>' +
          '<button type="button" class="sf-dr-del" data-del="' + e(it.id) + '" aria-label="빼기">✕</button></li>';
      }).join("");
      wrap.querySelector(".sf-dr-empty").hidden = l.length > 0;
      pre.textContent = msg();
    }
    function open() { wrap.hidden = false; document.documentElement.classList.add("sf-lock"); void wrap.offsetWidth; wrap.classList.add("on"); }
    function close() { wrap.classList.remove("on"); document.documentElement.classList.remove("sf-lock"); setTimeout(function () { wrap.hidden = true; }, 260); }

    root.addEventListener("click", function (ev) {
      var b = ev.target.closest && ev.target.closest("button, a, [data-close]");
      if (!b || !root.contains(b)) return;
      var id;
      if ((id = b.getAttribute("data-add"))) {
        if (basket.has(id)) { open(); return; }
        basket.add(id);
        toast("「" + (kit.item(id) || {}).name + "」 담았어요");
        return;
      }
      if (b.hasAttribute("data-open-basket")) { open(); return; }
      if (b.hasAttribute("data-close")) { close(); return; }
      if ((id = b.getAttribute("data-inc"))) { basket.add(id); return; }
      if ((id = b.getAttribute("data-dec"))) { basket.set(id, basket.qty(id) - 1); return; }
      if ((id = b.getAttribute("data-del"))) { basket.remove(id); return; }
      if (b.hasAttribute("data-copy")) { copy(msg()).then(function (ok) { toast(ok ? "내용을 복사했어요." : "복사하지 못했어요."); }); return; }
      if (b.hasAttribute("data-send")) { if (!basket.count()) { toast("먼저 하나 이상 담아 주세요."); return; } kit.send(msg()); }
    });
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && !wrap.hidden) close(); });
    wrap.querySelector("form").addEventListener("input", function () { pre.textContent = msg(); });
    basket.on(paint);
    return { open: open, close: close };
  }

  /* 샘플 띠 */
  function sampleBar(shop) {
    if (!shop.sample) return;
    var bar = document.createElement("div");
    bar.className = "sf-bar";
    bar.innerHTML = '<span>샘플 화면 · 가상의 가게예요</span><a href="../">이런 홈페이지 만들기 →</a><a href="./">다른 샘플</a>';
    body.insertBefore(bar, body.firstChild);
  }

  /* 샘플이면 전화·문자·카톡 링크를 막고 안내만 */
  function guardDemo(shop) {
    if (!shop.sample) return;
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="tel:"], a[href^="sms:"], a[data-demo]');
      if (!a) return;
      e.preventDefault();
      toast(a.getAttribute("data-demo") || "샘플이라 실제로 연결되지 않아요.");
    });
  }

  function setMeta(shop) {
    document.title = shop.name + " | " + (shop.tagline || shop.kind || "") + (shop.sample ? " (샘플 화면)" : "");
    var d = document.querySelector('meta[name="description"]');
    if (d && shop.intro) d.setAttribute("content", shop.intro + (shop.sample ? " 뮤즈태그가 만든 샘플 화면이에요(가상의 가게)." : ""));
    var t = document.querySelector('meta[name="theme-color"]');
    if (!t) { t = document.createElement("meta"); t.name = "theme-color"; document.head.appendChild(t); }
    t.content = (shop.colors && (shop.colors.top || shop.colors.main)) || "#ffffff";
    var r = document.documentElement.style;
    Object.keys(shop.colors || {}).forEach(function (k) { r.setProperty("--c-" + k, shop.colors[k]); });
  }

  function start(shop, design) {
    setMeta(shop);
    sampleBar(shop);
    guardDemo(shop);
    var kit = {
      esc: esc, toast: toast, copy: copy, reduce: reduce,
      basket: makeBasket(shop),
      send: function (text) { return send(shop, text); },
      reveal: reveal, scroller: scroller,
      item: function (id) { return (shop.items || []).filter(function (x) { return x.id === id; })[0] || (shop.sets || []).filter(function (x) { return x.id === id; })[0]; },
      tel: function () { var p = (shop.contact || {}).phone || ""; return "tel:" + p.replace(/[^0-9+]/g, ""); }
    };
    kit.order = function (root, opt) { return orderPanel(shop, kit, root, opt); };
    app.className = "";
    app.innerHTML = "";
    design.render(shop, app, kit);
    reveal(app);
    scroller(app);
    if (location.hash) { var el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
  }
})();
