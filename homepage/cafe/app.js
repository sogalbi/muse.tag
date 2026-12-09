(function () {
  // 영업시간: 요일(0=일) → [여는 시각, 닫는 시각] (분). null 이면 쉬는 날.
  var HOURS = { 0: [600, 1260], 1: null, 2: [600, 1260], 3: [600, 1260], 4: [600, 1260], 5: [600, 1260], 6: [600, 1260] };
  var DAYS = ["일", "월", "화", "수", "목", "금", "토"];

  function seoulNow() {
    var p = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Seoul", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
    var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
    var wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(o.weekday);
    return { day: wd, min: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
  }
  function clock(m) {
    var h = Math.floor(m / 60), mm = m % 60;
    var ap = h < 12 ? "오전 " : "오후 ";
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return ap + h12 + "시" + (mm ? " " + mm + "분" : "");
  }
  function nextOpen(day) {
    for (var i = 1; i <= 7; i++) {
      var d = (day + i) % 7;
      if (HOURS[d]) return (i === 1 ? "내일 " : DAYS[d] + "요일 ") + clock(HOURS[d][0]);
    }
    return "";
  }

  var now = seoulNow();
  var st = document.getElementById("status");
  if (st) {
    var t = HOURS[now.day], msg, open = false;
    if (t && now.min >= t[0] && now.min < t[1]) { open = true; msg = "지금 영업 중 · " + clock(t[1]) + "까지"; }
    else if (t && now.min < t[0]) msg = "오늘 " + clock(t[0]) + "에 열어요";
    else if (!t) msg = "오늘은 쉬는 날 · " + nextOpen(now.day) + "에 열어요";
    else msg = "오늘 영업 끝 · " + nextOpen(now.day) + "에 열어요";
    st.querySelector("span").textContent = msg;
    if (!open) st.classList.add("closed");
    st.hidden = false;
  }
  var row = document.querySelector('#hours tr[data-day="' + now.day + '"]');
  if (row) row.classList.add("today");

  // 메뉴판 탭
  var tabs = document.querySelectorAll('.tabs [role="tab"]');
  tabs.forEach(function (b) {
    b.addEventListener("click", function () {
      tabs.forEach(function (x) {
        var on = x === b;
        x.setAttribute("aria-selected", on ? "true" : "false");
        document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
      });
    });
  });

  // 샘플 화면: 전화·지도·인스타 버튼은 실제로 연결하지 않고 안내만
  var toast = document.getElementById("toast"), timer;
  function say(text) {
    toast.textContent = text;
    toast.classList.add("on");
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove("on"); }, 2600);
  }
  document.querySelectorAll("[data-demo]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      say("샘플 화면이라 연결되지 않아요. 실제 홈페이지에서는 누르면 바로 " + a.getAttribute("data-demo") + ".");
    });
  });

  // 움직임 줄이기 설정이면 영상 멈춤
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var v = document.querySelector(".hero-media video");
    if (v) { v.removeAttribute("autoplay"); v.pause(); }
  }
})();
