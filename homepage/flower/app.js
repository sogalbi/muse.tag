(function () {
  var SHOP = "한아름 꽃방";
  // 영업시간: 요일(0=일) → [여는 시각, 닫는 시각] (분). null 이면 쉬는 날.
  var HOURS = { 0: [660, 1080], 1: [540, 1200], 2: [540, 1200], 3: [540, 1200], 4: [540, 1200], 5: [540, 1200], 6: [540, 1200] };
  var DAYS = ["일", "월", "화", "수", "목", "금", "토"];

  function seoulNow() {
    var p = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Seoul", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
    var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
    var wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(o.weekday);
    return { day: wd, min: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
  }
  function clock(m) {
    var h = Math.floor(m / 60), mm = m % 60;
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return (h < 12 ? "오전 " : "오후 ") + h12 + "시" + (mm ? " " + mm + "분" : "");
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
    if (t && now.min >= t[0] && now.min < t[1]) { open = true; msg = "지금 문 열었어요 · " + clock(t[1]) + "까지"; }
    else if (t && now.min < t[0]) msg = "오늘 " + clock(t[0]) + "에 열어요";
    else if (!t) msg = "오늘은 쉬는 날 · " + nextOpen(now.day) + "에 열어요";
    else msg = "오늘 영업 끝 · " + nextOpen(now.day) + "에 열어요";
    st.querySelector("span").textContent = msg;
    if (!open) st.classList.add("closed");
    st.hidden = false;
  }
  var row = document.querySelector('#hours tr[data-day="' + now.day + '"]');
  if (row) row.classList.add("today");

  // 상황별로 보기
  var chips = document.querySelectorAll(".chips button");
  var items = document.querySelectorAll("#goods .item");
  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      var f = c.getAttribute("data-f");
      chips.forEach(function (x) { x.setAttribute("aria-pressed", x === c ? "true" : "false"); });
      items.forEach(function (it) {
        it.hidden = f !== "all" && (" " + it.getAttribute("data-tags") + " ").indexOf(" " + f + " ") < 0;
      });
    });
  });

  // 안내 띄우기
  var toast = document.getElementById("toast"), timer;
  function say(text, ms) {
    toast.textContent = text;
    toast.classList.add("on");
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove("on"); }, ms || 2600);
  }

  // 주문 메모: 손님이 카톡에 붙여 넣을 글을 만들어 복사
  function memo(name, price) {
    return "[" + SHOP + " 주문]\n" +
      "꽃: " + (name ? name + " " + price : "(사진을 같이 보내셔도 돼요)") + "\n" +
      "받는 날짜: \n" +
      "받는 시간: \n" +
      "찾아가기 / 배달 (배달이면 주소): \n" +
      "리본·카드 문구: \n" +
      "주문하시는 분 연락처: ";
  }
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (ok, no) {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? ok() : no(); } catch (e) { no(e); }
      document.body.removeChild(ta);
    });
  }
  function sendMemo(text) {
    copy(text).then(function () {
      say("주문 메모를 복사했어요. 카톡 채팅에 붙여 넣고 빈칸만 채워 보내 주세요.", 3600);
    }, function () {
      say("복사가 안 됐어요. 카톡으로 꽃 이름과 받는 날짜를 보내 주세요.", 3600);
    });
  }
  document.querySelectorAll("#goods .pick").forEach(function (b) {
    b.addEventListener("click", function () {
      var it = b.closest(".item");
      sendMemo(memo(it.getAttribute("data-name"), it.getAttribute("data-price")));
    });
  });
  var blank = document.getElementById("memoBlank");
  if (blank) blank.addEventListener("click", function () { sendMemo(memo("", "")); });

  // 샘플 화면: 전화·카톡·지도 버튼은 실제로 연결하지 않고 안내만
  document.querySelectorAll("[data-demo]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      say("샘플 화면이라 연결되지 않아요. 실제 홈페이지에서는 누르면 바로 " + a.getAttribute("data-demo") + ".");
    });
  });

  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var v = document.querySelector(".hero-media video");
    if (v) { v.removeAttribute("autoplay"); v.pause(); }
  }
})();
