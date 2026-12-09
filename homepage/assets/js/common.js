/* 설정(config.js) 값을 화면의 data-v 자리에 넣습니다. */
(function () {
  var S = window.SITE;
  function get(path) {
    var parts = path.split(".");
    if (parts.length === 1) return S[parts[0]];
    var p = S.plans.filter(function (x) { return x.id === parts[0]; })[0];
    return p ? p[parts[1]] : "";
  }
  document.querySelectorAll("[data-v]").forEach(function (el) {
    var v = get(el.getAttribute("data-v"));
    if (v === undefined || v === null || v === "") return;
    if (el.classList.contains("brand")) { el.firstChild.nodeValue = v; return; }
    el.textContent = v;
  });
  window.SITE_sendWhere = function () {
    var c = S.contact;
    if (c.daangn) return "당근 채팅";
    if (c.kakao) return "카카오톡";
    if (c.phone) return "문자";
    if (c.email) return "메일";
    return "채팅";
  };
})();
