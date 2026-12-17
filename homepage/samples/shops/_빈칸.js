/* ─────────────────────────────────────────────
   새 가게 내용 파일 — 빈 틀
   1) 이 파일을 복사해 shops/가게이름.js 로 저장 (영문·숫자, 예: hana-flower.js)
   2) 아래 id 를 파일 이름과 같게 바꾸고, 따옴표 안을 채웁니다.
   3) 사진은 samples/img/가게이름/ 폴더에 넣고 "img/가게이름/사진.jpg" 처럼 적습니다.
   4) 브라우저에서 view.html?shop=가게이름&design=motion 으로 엽니다.
   쓰지 않는 칸은 [] 나 "" 로 비워 두면 그 구역이 화면에서 빠집니다.
   다 채운 예시는 shops/party.js 를 보세요.
   ───────────────────────────────────────────── */
SHOP({
  id: "가게이름",
  sample: false,               // 실제 가게는 false. 가상의 샘플이면 true(맨 위 「샘플 화면」 띠, 전화는 안내만)
  kind: "업종",                // 예: 꽃집, 카페, 행사·렌탈·설치
  name: "가게 이름",
  short: "짧은 이름",          // 맨 아래 큰 글씨
  tagline: "한 줄 소개",
  intro: "두세 문장 소개",

  colors: { main: "#2d55f0", deep: "#121a33", soft: "#f6efe3", point: "#ff6a3d", top: "#2d55f0" },

  hero: {
    title: ["큰 글씨", "두 줄"],
    img: "img/가게이름/대표사진.jpg",
    alt: "사진 설명",
    kicker: "대표 품목 · 품목 · 품목",
    words: ["흐르는 글씨 1", "흐르는 글씨 2", "흐르는 글씨 3"]
  },

  points: [
    { big: "좋은 점", text: "한 줄 설명" },
    { big: "좋은 점", text: "한 줄 설명" },
    { big: "좋은 점", text: "한 줄 설명" }
  ],

  /* 화면 제목 글씨(업종에 맞게, 빼면 기본 글씨). 예: 꽃집이면 items:"꽃다발", catsTitle:"어떤 꽃을 찾으세요?" */
  labels: {
    items: "상품", itemsTitle: "전체 상품", itemsNote: "",
    catsTitle: "무엇을 찾으세요?", setsTitle: "세트 상품", setsNote: "",
    howTitle: "이용 방법", galleryTitle: "가게 사진", hoursTitle: "영업 시간", placeTitle: "주소"
  },

  categories: [
    { id: "cat1", name: "분류 이름", img: "img/가게이름/분류사진.jpg" }
  ],

  items: [
    { id: "item1", cat: "cat1", name: "품목 이름", size: "크기", price: "가격", unit: "하루, 설치 포함", badge: "인기",
      img: "img/가게이름/품목사진.jpg", desc: "한두 문장 설명" }
  ],

  featured: [ { id: "item1", word: "큰 글씨 낱말" } ],   // 크게 보여 줄 품목 2~4개

  sets: [],                    // 묶음 상품. 예: { id:"set1", name:"세트 이름", tone:"pink|yellow|green|blue", price:"", img:"", list:["", ""], note:"" }

  steps: [
    { title: "담기", text: "" },
    { title: "보내기", text: "" }
  ],

  gallery: [ { img: "img/가게이름/사진.jpg", alt: "사진 설명" } ],

  faq: [ { q: "질문", a: "답" } ],

  contact: {
    phone: "010-0000-0000",
    kakao: "",                 // 카톡 채널·오픈채팅 주소 (있으면 보내기 버튼이 카톡을 엽니다)
    address: "주소",
    area: "배달·설치 지역",
    hours: [["영업", "오전 10시 – 오후 8시"], ["쉬는 날", "월요일"]]
  },

  order: {
    basket: "견적함", add: "견적함에 담기", added: "담았어요", send: "카톡으로 견적 받기",
    title: "견적 문의", hello: "안녕하세요, 아래 품목으로 견적 부탁드려요.",
    ask: [
      { label: "날짜", type: "date" },
      { label: "장소", type: "text", hint: "예: ○○구 ○○동" },
      { label: "더 할 말", type: "textarea", hint: "" }
    ]
  }
});
