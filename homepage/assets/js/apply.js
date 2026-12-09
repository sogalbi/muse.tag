/* 가게 정보 입력 페이지: 자동 저장, 필수 칸 확인, 한 장으로 정리, 복사·보내기 */
(function () {
  var S = window.SITE;
  var KEY = "musetag-apply-v1";
  var form = document.getElementById("f");
  var $ = function (id) { return document.getElementById(id); };

  /* ── 설정에서 그리기 ── */
  $("plan-choices").innerHTML = S.plans.map(function (p) {
    return '<div class="choice"><input type="radio" name="plan" id="pl-' + p.id + '" value="' + p.id + '">' +
      '<label for="pl-' + p.id + '">' + p.name + ' · ' + p.priceText + '<small>' + p.fits + '</small></label></div>';
  }).join("");

  var MOODS = ["깔끔한", "따뜻한", "고급스러운", "귀여운", "활기찬", "자연스러운", "전통적인", "잘 모르겠어요 (맡길게요)"];
  $("moods").innerHTML = MOODS.map(function (m, i) {
    return '<div class="choice"><input type="checkbox" name="mood" id="m' + i + '" value="' + m + '"><label for="m' + i + '">' + m + '</label></div>';
  }).join("");

  var where = window.SITE_sendWhere();
  document.querySelectorAll(".send-where").forEach(function (el) { el.textContent = where; });
  var dep = Math.round(S.deposit * 100);
  $("termsTxt").firstChild.nodeValue = "계약금 " + dep + "%로 시작하고 잔금은 시안을 보고 냅니다. 시안 전에 취소하면 계약금 전액 환불. ";

  /* ── 저장·불러오기 ── */
  function collect() {
    var d = {};
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name) return;
      if (el.type === "radio") { if (el.checked) d[el.name] = el.value; }
      else if (el.type === "checkbox") { d[el.name] = d[el.name] || []; if (el.checked) d[el.name].push(el.value); }
      else d[el.name] = el.value;
    });
    return d;
  }
  function restore(d) {
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || !(el.name in d)) return;
      var v = d[el.name];
      if (el.type === "radio") el.checked = (el.value === v);
      else if (el.type === "checkbox") el.checked = Array.isArray(v) && v.indexOf(el.value) > -1;
      else el.value = v;
    });
  }
  var saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
  if (saved) restore(saved);
  var qp = new URLSearchParams(location.search).get("plan");
  if (qp && $("pl-" + qp)) {
    $("pl-" + qp).checked = true;           // 제안서에서 고른 상품이 먼저
    history.replaceState(null, "", location.pathname);  // 새로고침해도 다시 덮어쓰지 않게
  }

  var saveTimer;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try {
        localStorage.setItem(KEY, JSON.stringify(collect()));
        var t = new Date();
        $("saved").textContent = "자동 저장됨 " + ("0" + t.getHours()).slice(-2) + ":" + ("0" + t.getMinutes()).slice(-2);
      } catch (e) {}
    }, 300);
  }

  /* ── 고른 것에 따라 칸 보이기 ── */
  function val(name) { var d = collect(); return d[name]; }
  function needLinks() { var p = val("plan"); return p === "custom" || p === "large"; }
  function toggles() {
    $("photoLinkField").hidden = val("photoWay") !== "link";
    $("hostEtcField").hidden = val("host") !== "other";
    $("domainField").hidden = val("domain") !== "have";
    $("uploaderField").hidden = val("uploader") !== "other";
    var nl = needLinks();
    $("linkNeed").hidden = !nl;
    document.querySelectorAll("[data-linkopt]").forEach(function (el) {
      el.textContent = nl ? "셋 중 하나 필수" : "선택";
      el.className = nl ? "req" : "opt";
    });
    if (!nl) $("linkErr").style.display = "none";
  }

  /* ── 필수 칸 확인 ── */
  function fieldValues(field) {
    var out = [];
    field.querySelectorAll("input,select,textarea").forEach(function (el) {
      if (el.type === "radio" || el.type === "checkbox") {
        if (!el.checked) return;
        if (el.closest(".agree")) { out.push("예"); return; }
        var lab = field.querySelector('label[for="' + el.id + '"]');
        var txt = "";
        if (lab) lab.childNodes.forEach(function (n) { if (n.nodeName !== "SMALL") txt += n.textContent; });
        out.push(txt.trim());
      } else if (el.value.trim()) out.push(el.value.trim());
    });
    return out;
  }
  function filled(field) {
    var v = fieldValues(field);
    if (!v.length) return false;
    if (field.querySelector("#phone")) return v[0].replace(/\D/g, "").length >= 9;
    return true;
  }
  function linksOk() {
    var d = collect();
    return ["blog", "insta", "oldsite"].some(function (k) { return (d[k] || "").trim() !== ""; });
  }
  function reqFields() {
    return Array.prototype.filter.call(form.querySelectorAll(".field[data-req]"), function (f) { return !f.hidden; });
  }
  function progress() {
    var req = reqFields(), done = req.filter(filled).length, total = req.length;
    if (needLinks()) { total++; if (linksOk()) done++; }
    $("count").textContent = "꼭 적을 칸 " + done + " / " + total;
    $("bar").style.width = (total ? done / total * 100 : 0) + "%";
    return total - done;
  }

  form.addEventListener("input", function (e) {
    var f = e.target.closest(".field");
    if (f && f.classList.contains("has-err") && filled(f)) f.classList.remove("has-err");
    toggles(); progress(); save();
  });
  form.addEventListener("change", function () { toggles(); progress(); save(); });
  toggles(); progress();

  /* ── 한 장으로 정리 ── */
  function pad(n) { return ("0" + n).slice(-2); }
  function build() {
    var t = new Date();
    var lines = ["[홈페이지 제작 신청서]", "작성: " + t.getFullYear() + "-" + pad(t.getMonth() + 1) + "-" + pad(t.getDate()) + " " + pad(t.getHours()) + ":" + pad(t.getMinutes())];
    form.querySelectorAll("fieldset").forEach(function (fs) {
      var block = [];
      fs.querySelectorAll(".field").forEach(function (f) {
        if (f.hidden) return;
        var v = fieldValues(f);
        if (!v.length) return;
        var label = f.getAttribute("data-label");
        var multi = f.querySelectorAll("input[type=text]").length > 1;
        var chips = f.querySelector("#moods");
        if (chips) { block.push("· " + label + ": " + v.join(", ")); return; }
        if (multi) { block.push("· " + label + ":"); v.forEach(function (x, i) { block.push("  " + (i + 1) + ") " + x); }); return; }
        var s = v.join(", ");
        if (s.indexOf("\n") > -1) { block.push("· " + label + ":"); s.split("\n").forEach(function (x) { if (x.trim()) block.push("  " + x.trim()); }); }
        else block.push("· " + label + ": " + s);
      });
      if (block.length) { lines.push(""); lines.push("■ " + fs.getAttribute("data-sec")); lines = lines.concat(block); }
    });
    lines.push("");
    if (val("photoWay") === "chat") lines.push("※ 사진은 " + where + "으로 따로 보냅니다.");
    return lines.join("\n");
  }

  /* ── 보내기 ── */
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var first = null;
    reqFields().forEach(function (f) {
      var ok = filled(f);
      f.classList.toggle("has-err", !ok);
      if (!ok && !first) first = f;
    });
    var le = $("linkErr");
    if (needLinks() && !linksOk()) { le.style.display = "block"; if (!first) first = $("linkNeed"); }
    else le.style.display = "none";
    var left = progress();
    if (first) {
      $("missing").textContent = "꼭 적을 칸 " + left + "개가 비어 있습니다. 빨간 글씨가 있는 곳을 채워 주세요.";
      first.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    $("missing").textContent = "";
    var text = build();
    $("out").textContent = text;
    setupSend(text);
    form.hidden = true;
    document.querySelector(".progress").hidden = true;
    document.querySelector(".form-head").hidden = true;
    $("result").hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  function toast(msg) {
    var el = $("toast"); el.textContent = msg; el.classList.add("on");
    setTimeout(function () { el.classList.remove("on"); }, 2200);
  }
  function copy(text, done) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(true); } catch (e) { done(false); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    else fallback();
  }
  function setupSend(text) {
    var c = S.contact;
    var step3 = $("howList").children[2];
    step3.textContent = val("photoWay") === "link"
      ? "사진은 적어 주신 링크에서 받겠습니다. 링크가 열리는지 한 번 확인해 주세요."
      : "같은 채팅방에 매장 사진을 보냅니다.";
    $("copyBtn").onclick = function () {
      copy(text, function (ok) { toast(ok ? "복사됐습니다. " + where + "에 붙여 넣어 주세요." : "복사가 안 됐습니다. 아래 글을 길게 눌러 복사해 주세요."); });
    };
    if (c.kakao) {
      $("kakaoBtn").hidden = false; $("kakaoBtn").href = c.kakao;
      $("kakaoBtn").onclick = function () { copy(text, function () { toast("복사됐습니다. 카톡 채팅방에 붙여 넣어 주세요."); }); };
      $("kakaoBtn").target = "_blank";
    }
    if (c.phone) {
      var num = c.phone.replace(/[^\d+]/g, "");
      var ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
      $("smsBtn").hidden = false;
      $("smsBtn").href = "sms:" + num + (ios ? "&" : "?") + "body=" + encodeURIComponent(text);
    }
    if (c.email) {
      $("mailBtn").hidden = false;
      $("mailBtn").href = "mailto:" + c.email + "?subject=" + encodeURIComponent("홈페이지 제작 신청서 - " + (val("shop") || "")) + "&body=" + encodeURIComponent(text);
    }
    $("saveBtn").onclick = function () {
      var blob = new Blob([text], { type: "text/plain;charset=utf-8" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "홈페이지신청서_" + (val("shop") || "가게").replace(/[\\/:*?"<>|\s]/g, "") + ".txt";
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    };
  }

  $("editBtn").onclick = function () {
    $("result").hidden = true;
    form.hidden = false;
    document.querySelector(".progress").hidden = false;
    document.querySelector(".form-head").hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  $("resetBtn").onclick = function () {
    if (!confirm("입력한 내용을 모두 지울까요? 되돌릴 수 없습니다.")) return;
    try { localStorage.removeItem(KEY); } catch (e) {}
    location.href = location.pathname;
  };
})();
