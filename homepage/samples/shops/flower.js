/* ─────────────────────────────────────────────
   가게 내용 파일 — 「한아름 꽃방」(가상의 가게, 샘플)
   예전 꽃집 샘플(../flower/)의 글과 사진을 샘플 공장 틀에 옮긴 것입니다.
   ───────────────────────────────────────────── */
SHOP({
  id: "flower",
  sample: true,
  kind: "꽃집",
  name: "한아름 꽃방",
  short: "한아름",
  tagline: "내일 필요한 꽃, 오늘 저녁 7시까지 주문하세요",
  intro: "원하는 시간에 맞춰 만들어 둬요. 가게에서 찾아가시면 포장까지 무료, 가게에서 가까운 동네 배달은 5,000원이에요.",

  colors: { main: "#b8325a", deep: "#2b1a20", soft: "#fbf1ee", point: "#b8325a", top: "#b8325a" },

  hero: {
    title: ["오늘 주문,", "내일 꽃다발"],
    img: "img/flower/shop.jpg",
    alt: "여러 꽃병에 꽃이 꽂힌 꽃집 안",
    kicker: "꽃다발 · 꽃바구니 · 꽃상자 · 개업 화분",
    words: ["생일", "기념일", "고백", "졸업", "입학", "개업", "승진", "어버이날"]
  },

  points: [
    { big: "3만 원부터", text: "예산을 말씀하시면 그 안에서 만들어요" },
    { big: "전날 7시까지", text: "당일 주문은 오후 2시까지, 꽃이 있는지 확인한 뒤 받아요" },
    { big: "사진 먼저", text: "다 만들면 완성 사진을 카톡으로 먼저 보내 드려요" }
  ],

  labels: {
    items: "꽃",
    itemsTitle: "전체 꽃",
    itemsNote: "꽃은 그날 들어온 것으로 만들어요. 고르신 꽃이 없으면 같은 색의 다른 꽃으로 바꾸고, 바꾸기 전에 먼저 연락드려요.",
    tickerLabel: "이런 날 꽃을 보내요",
    catsTitle: "어떤 꽃을 찾으세요?",
    setsTitle: "",
    howTitle: "꽃 주문은 이렇게 해요",
    galleryTitle: "꽃방 이야기",
    hoursTitle: "영업 시간",
    placeTitle: "찾아오는 길"
  },

  categories: [
    { id: "bouquet", name: "꽃다발", img: "img/flower/pink.jpg" },
    { id: "basket", name: "꽃바구니·꽃상자", img: "img/flower/peony.jpg" },
    { id: "plant", name: "화분", img: "img/flower/orchid3.jpg" }
  ],

  items: [
    { id: "pink", cat: "bouquet", name: "분홍 장미 꽃다발", size: "M · 품에 안기는 크기", price: "45,000원", unit: "", badge: "추천",
      img: "img/flower/pink.jpg", desc: "분홍 장미를 흰 포장지에 싸요. 생일 선물로 많이 찾아요." },
    { id: "rosewhite", cat: "bouquet", name: "장미와 흰 꽃 꽃다발", size: "L · 넉넉한 크기", price: "65,000원", unit: "", badge: "",
      img: "img/flower/rosewhite.jpg", desc: "분홍 장미 사이에 흰 꽃을 넉넉히 넣어 둥글게 만들어요. 기념일에 좋아요." },
    { id: "redrose", cat: "bouquet", name: "빨간 장미 30송이", size: "안개꽃 포함", price: "89,000원", unit: "", badge: "",
      img: "img/flower/redrose.jpg", desc: "고백하는 날 많이 찾아요. 송이 수를 바꿀 수 있고, 값은 송이 수에 따라 달라져요." },
    { id: "season", cat: "bouquet", name: "계절 꽃다발", size: "S · 손에 쥐는 크기", price: "30,000원", unit: "", badge: "예산에 맞춰",
      img: "img/flower/season.jpg", desc: "색만 정해 주시면 그날 들어온 좋은 꽃으로 만들어요." },
    { id: "tulip", cat: "bouquet", name: "흰 튤립 한 다발", size: "튤립 15송이", price: "38,000원", unit: "", badge: "",
      img: "img/flower/tulip.jpg", desc: "졸업식과 입학식에 많이 가져가요." },
    { id: "peony", cat: "basket", name: "작약 꽃바구니", size: "손잡이 바구니", price: "75,000원", unit: "", badge: "",
      img: "img/flower/peony.jpg", desc: "작약은 5~6월에만 나와요. 다른 달에는 비슷한 꽃으로 만들어요." },
    { id: "box", cat: "basket", name: "장미 꽃상자", size: "나무 상자 · 장미 두 묶음", price: "55,000원", unit: "", badge: "",
      img: "img/flower/box.jpg", desc: "물에 꽂지 않아도 되는 상자라서 들고 가기 편해요. 병문안 선물로 좋아요." },
    { id: "orchid3", cat: "plant", name: "개업 호접란", size: "화분 1개 · 꽃대 3개", price: "120,000원", unit: "", badge: "",
      img: "img/flower/orchid3.jpg", desc: "나비처럼 생긴 꽃이 줄줄이 피는 난이에요. 리본 문구는 무료로 넣어 드려요." },
    { id: "orchidmini", cat: "plant", name: "작은 호접란", size: "꽃대 1개", price: "35,000원", unit: "", badge: "",
      img: "img/flower/orchidmini.jpg", desc: "개업 호접란의 작은 크기예요. 책상 위에 두기 좋아서 승진이나 이사 선물로 좋아요." }
  ],

  featured: [
    { id: "pink", word: "꽃다발" },
    { id: "peony", word: "꽃바구니" },
    { id: "orchid3", word: "개업 화분" }
  ],

  sets: [],

  steps: [
    { title: "꽃 고르기", text: "마음에 드는 꽃을 「주문 메모에 담기」로 담아요. 원하는 꽃 사진을 보내 주셔도 돼요." },
    { title: "카톡으로 보내기", text: "주문 메모에서 받는 날짜와 시간, 찾아가실지 배달할지, 리본·카드 문구를 적고 카톡으로 보내 주세요." },
    { title: "완성 사진 보기", text: "다 만들면 사진을 먼저 보내 드려요. 괜찮다고 하시면 포장해 드려요. 값은 계좌로 보내 주시거나 찾아가실 때 내 주세요." }
  ],

  gallery: [
    { img: "img/flower/work.jpg", alt: "작업대 위에서 포장지로 꽃다발을 싸는 모습" },
    { img: "img/flower/pink.jpg", alt: "흰 포장지에 싼 분홍 장미 꽃다발" },
    { img: "img/flower/shop.jpg", alt: "여러 꽃병에 꽃이 꽂힌 꽃집 안" },
    { img: "img/flower/tulip.jpg", alt: "갈색 종이에 싼 흰 튤립" },
    { img: "img/flower/box.jpg", alt: "나무 상자에 담긴 장미" },
    { img: "img/flower/season.jpg", alt: "갈색 종이에 싼 노란 꽃다발" }
  ],

  faq: [
    { q: "배달도 되나요?", a: "네, 배달해요. 가게에서 가까운 동네는 5,000원, 그 밖은 거리에 따라 8,000원부터예요. 직접 찾아가시면 무료예요." },
    { q: "당일 주문도 되나요?", a: "오후 2시까지 주시면 꽃이 있는지 확인하고 만들어 드려요. 내일 필요한 꽃은 오늘 저녁 7시까지 주문해 주세요." },
    { q: "고른 꽃이 없으면 어떻게 하나요?", a: "같은 색의 다른 꽃으로 바꿔 만들어요. 바꾸기 전에 꼭 먼저 연락드려요." },
    { q: "리본이나 카드 문구도 넣어 주나요?", a: "네. 주문하실 때 문구를 적어 주세요. 리본과 카드 문구는 모두 무료예요." },
    { q: "꽃은 언제 들여오나요?", a: "월요일과 목요일 새벽에 꽃시장에 다녀와요. 받으시는 날 가장 예쁜 모습이 되도록 맞춰 만들어 둬요." }
  ],

  contact: {
    phone: "02-9876-5432",
    kakao: "",
    address: "한아름로 8, 1층",
    area: "버스 정류장에서 한아름로를 따라 2분, 가게 앞 5분 정차 가능",
    hours: [["월–토", "오전 9시 – 오후 8시"], ["일", "오전 11시 – 오후 8시"], ["2월 졸업식 철", "미리 주문해 주세요"]]
  },

  order: {
    basket: "주문 메모",
    add: "주문 메모에 담기",
    added: "담았어요",
    send: "카톡으로 보내기",
    title: "꽃 주문",
    hello: "안녕하세요, 아래 꽃으로 주문하고 싶어요.",
    ask: [
      { label: "받는 날짜", type: "date" },
      { label: "받는 시간", type: "text", hint: "예: 오후 3시" },
      { label: "받는 방법", type: "select", options: ["가게에서 찾아가기", "배달"] },
      { label: "배달 주소", type: "text", hint: "배달일 때만 적어 주세요" },
      { label: "리본·카드 문구", type: "textarea", hint: "예: 생일 축하해, 사랑해" }
    ]
  }
});
