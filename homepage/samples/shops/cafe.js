/* ─────────────────────────────────────────────
   가게 내용 파일 — 「볕들 커피」(가상의 가게, 샘플)
   예전 카페 샘플(../cafe/)의 글과 사진을 샘플 공장 틀에 옮긴 것입니다.
   priceList(메뉴판)는 사진이 없는 메뉴까지 가격표로 보여 주는 칸이에요. 없는 가게는 빼면 됩니다.
   ───────────────────────────────────────────── */
SHOP({
  id: "cafe",
  sample: true,
  kind: "카페",
  name: "볕들 커피",
  short: "볕들",
  tagline: "오후 볕이 길게 드는 2층 창가 자리",
  intro: "매주 화요일에 직접 볶은 원두로 커피를 내리고, 크루아상을 매일 구워요.",

  colors: { main: "#9c4f1c", deep: "#2a2018", soft: "#f7efe4", point: "#d0612a", top: "#9c4f1c" },

  hero: {
    title: ["볕 드는", "2층 창가"],
    img: "img/cafe/space1.jpg",
    alt: "큰 창과 화분이 있는 창가 자리",
    kicker: "핸드드립 · 라떼 · 구운 과자 · 원두",
    words: ["오늘의 핸드드립", "볕들 라떼", "바스크 치즈케이크", "버터 크루아상", "원두 200g", "창가 12석"]
  },

  points: [
    { big: "화–일 10시–밤 9시", text: "월요일은 쉬어요. 마지막 주문은 저녁 8시 30분" },
    { big: "주차 2대", text: "자리가 없으면 50m 앞 공영주차장을 써 주세요" },
    { big: "콘센트 10자리", text: "창가와 벽 쪽에 있어요. 자리는 창가 12석, 안쪽 16석이에요" }
  ],

  labels: {
    items: "대표 메뉴",
    itemsTitle: "대표 메뉴",
    itemsNote: "사진이 있는 메뉴만 모았어요. 전체 메뉴와 가격은 아래 메뉴판에 있어요.",
    tickerLabel: "볕들 커피 메뉴",
    catsTitle: "무엇을 드릴까요?",
    setsTitle: "같이 드시면 좋아요",
    setsNote: "따로 시키는 것보다 조금 싸요.",
    howTitle: "포장 주문은 이렇게 해요",
    galleryTitle: "오래 앉아 계셔도 괜찮아요",
    hoursTitle: "영업 시간",
    placeTitle: "찾아오는 길"
  },

  categories: [
    { id: "coffee", name: "커피", img: "img/cafe/latte.jpg" },
    { id: "tea", name: "차와 음료", img: "img/cafe/matcha.jpg" },
    { id: "dessert", name: "디저트", img: "img/cafe/cheesecake.jpg" },
    { id: "beans", name: "원두", img: "img/cafe/beans.jpg" }
  ],

  items: [
    { id: "latte", cat: "coffee", name: "볕들 라떼", size: "따뜻하게 · 차갑게", price: "5,500원", unit: "", badge: "대표",
      img: "img/cafe/latte.jpg", desc: "고소한 원두에 우유를 넉넉히 넣었어요. 처음 오신 분께 먼저 권해요." },
    { id: "drip", cat: "coffee", name: "오늘의 핸드드립", size: "원두 두 가지 중 고르기", price: "6,000원부터", unit: "", badge: "",
      img: "img/cafe/drip.jpg", desc: "그날 준비한 원두 맛을 적은 카드가 같이 나가요." },
    { id: "iced", cat: "coffee", name: "아이스 크림라떼", size: "차갑게", price: "6,000원", unit: "", badge: "",
      img: "img/cafe/iced.jpg", desc: "커피는 진하게, 단맛은 위에 올린 우유 크림에만 넣었어요." },
    { id: "matcha", cat: "tea", name: "말차 라떼", size: "따뜻하게 · 차갑게", price: "6,000원", unit: "", badge: "",
      img: "img/cafe/matcha.jpg", desc: "말차를 곱게 풀어 쌉쌀한 맛을 살렸어요. 덜 달게도 만들어 드려요." },
    { id: "cheesecake", cat: "dessert", name: "바스크 치즈케이크", size: "한 조각", price: "6,500원", unit: "", badge: "하루 12조각",
      img: "img/cafe/cheesecake.jpg", desc: "겉은 진하게 굽고 속은 부드럽게 남겼어요. 오후에는 다 나갈 때가 많아요." },
    { id: "croissant", cat: "dessert", name: "버터 크루아상", size: "1개", price: "4,200원", unit: "", badge: "11시에 나와요",
      img: "img/cafe/croissant.jpg", desc: "오전 11시에 오븐에서 나와요. 갓 구운 걸 원하시면 이 시간에 맞춰 오세요." },
    { id: "beans200", cat: "beans", name: "볕들 원두 200g", size: "200g", price: "15,000원", unit: "", badge: "",
      img: "img/cafe/beans.jpg", desc: "매주 화요일 오전에 볶아요. 집에서 쓰는 커피 도구에 맞게 굵기를 무료로 갈아 드려요." },
    { id: "beans500", cat: "beans", name: "볕들 원두 500g", size: "500g", price: "32,000원", unit: "", badge: "",
      img: "img/cafe/beans.jpg", desc: "집이나 회사에서 넉넉히 드실 분께 맞아요. 갈아 드리는 것도 무료예요." }
  ],

  featured: [
    { id: "latte", word: "라떼" },
    { id: "cheesecake", word: "치즈케이크" },
    { id: "beans200", word: "원두" }
  ],

  sets: [
    { id: "set-cake", name: "라떼와 치즈케이크", tone: "yellow", price: "11,000원", img: "img/cafe/cheesecake.jpg",
      list: ["볕들 라떼", "바스크 치즈케이크 한 조각"], note: "케이크가 남아 있을 때까지" },
    { id: "set-morning", name: "아메리카노와 크루아상", tone: "green", price: "8,000원", img: "img/cafe/croissant.jpg",
      list: ["아메리카노", "버터 크루아상"], note: "오전 11시부터" }
  ],

  /* 메뉴판: 사진 없는 메뉴까지 가격표로 */
  priceList: {
    title: "메뉴판",
    note: "디카페인으로 바꾸면 +500원 · 진하게(커피 한 번 더) +500원",
    groups: [
      { name: "커피", rows: [["아메리카노", "4,500"], ["카페라떼", "5,000"], ["볕들 라떼", "5,500"], ["바닐라 라떼", "5,800"], ["아이스 크림라떼", "6,000"], ["오늘의 핸드드립", "6,000부터"]] },
      { name: "차와 음료", rows: [["말차 라떼", "6,000"], ["밀크티", "5,800"], ["유자차", "5,500"], ["자몽에이드", "6,000"], ["캐모마일", "5,000"]] },
      { name: "디저트", rows: [["바스크 치즈케이크", "6,500"], ["버터 크루아상", "4,200"], ["소금빵", "3,500"], ["스콘 (플레인·얼그레이)", "3,800"], ["휘낭시에", "2,800"]] }
    ]
  },

  steps: [
    { title: "포장 주문에 담기", text: "포장할 메뉴를 「포장 주문에 담기」로 담아요." },
    { title: "카톡으로 보내기", text: "찾으러 오실 시간을 적어 카톡으로 보내 주세요." },
    { title: "찾으러 오기", text: "그 시간에 맞춰 만들어 둘게요. 2층 계산대에서 이름을 말씀하시고 값은 그때 내 주세요." }
  ],

  gallery: [
    { img: "img/cafe/space1.jpg", alt: "큰 창과 화분이 있는 창가 자리" },
    { img: "img/cafe/latte.jpg", alt: "하트 모양 라떼아트가 올라간 라떼" },
    { img: "img/cafe/space2.jpg", alt: "나무 의자와 식물이 놓인 밝은 안쪽 자리" },
    { img: "img/cafe/croissant.jpg", alt: "식힘망 위의 버터 크루아상들" },
    { img: "img/cafe/space3.jpg", alt: "계단 옆 아늑한 소파 자리" },
    { img: "img/cafe/beans.jpg", alt: "두 손에 담긴 볶은 원두" }
  ],

  faq: [
    { q: "주차할 수 있나요?", a: "건물 뒤에 2대 세울 수 있어요. 자리가 없으면 50m 앞 공영주차장을 써 주세요." },
    { q: "와이파이와 콘센트가 있나요?", a: "콘센트는 창가와 벽 쪽 10자리에 있어요. 와이파이 비밀번호는 영수증에 적혀 있어요." },
    { q: "여럿이 가도 앉을 수 있나요?", a: "8명까지 앉는 자리가 있어요. 전화로 예약해 주세요." },
    { q: "아이와 같이 가도 되나요?", a: "네. 아기 의자가 2개 있어요." },
    { q: "명절에도 여나요?", a: "명절에 쉬는 날은 인스타그램에 먼저 알려 드려요." }
  ],

  contact: {
    phone: "02-1234-5678",
    kakao: "",
    address: "볕들길 12, 2층",
    area: "큰길에서 볕들길로 들어와 50m, 건물 오른쪽 계단",
    hours: [["화–일", "오전 10시 – 밤 9시"], ["마지막 주문", "저녁 8시 30분"], ["쉬는 날", "월요일"]]
  },

  order: {
    basket: "포장 주문",
    add: "포장 주문에 담기",
    added: "담았어요",
    send: "카톡으로 보내기",
    title: "포장 주문",
    hello: "안녕하세요, 포장으로 주문할게요.",
    ask: [
      { label: "찾으러 오실 시간", type: "text", hint: "예: 오후 2시" },
      { label: "주문하시는 분", type: "text", hint: "이름이나 전화번호 끝 4자리" },
      { label: "요청 사항", type: "textarea", hint: "예: 덜 달게, 얼음 적게" }
    ]
  }
});
