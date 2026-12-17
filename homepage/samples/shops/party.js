/* ─────────────────────────────────────────────
   가게 내용 파일 — 「둥실 행사렌탈」(가상의 가게, 샘플)
   이 파일 하나에 가게 이름·소개·품목·사진·연락처가 다 들어 있습니다.
   디자인은 이 내용을 읽어서 그리기만 합니다. 디자인을 바꿔도 이 파일은 그대로예요.
   새 가게를 만들 때는 shops/_빈칸.js 를 복사해서 채우세요.
   사진 주소는 samples 폴더 기준입니다(예: "img/party/arch-door.jpg").
   ───────────────────────────────────────────── */
SHOP({
  id: "party",                 // 파일 이름과 같게
  sample: true,                // 가상의 가게면 true → 맨 위 「샘플 화면」 띠, 전화·카톡은 안내만. 실제 가게는 false
  kind: "행사·렌탈·설치",
  name: "둥실 행사렌탈",
  short: "둥실",               // 큰 글씨로 쓸 짧은 이름
  tagline: "풍선 아치부터 천막까지, 행사장을 하루 만에",
  intro: "풍선 아치, 포토존, 에어바운스, 천막, 의자와 테이블을 빌려 드려요. 행사 전에 와서 설치하고, 끝나면 걷어 가요.",

  /* 가게 색. main=대표색, deep=진한 바탕, soft=옅은 바탕, point=버튼·강조, top=휴대폰 주소창 색 */
  colors: { main: "#2d55f0", deep: "#121a33", soft: "#f6efe3", point: "#ff6a3d", top: "#2d55f0" },

  /* 첫 화면 */
  hero: {
    title: ["행사장을", "하루 만에"],   // 큰 글씨 두 줄
    img: "img/party/arch-door.jpg",
    alt: "나무 문 앞을 감싼 흰색·베이지 풍선 아치",
    kicker: "풍선 아치 · 포토존 · 에어바운스 · 천막",
    words: ["생일", "돌잔치", "가게 개업", "야외 결혼식", "운동회", "동네 축제", "회사 행사", "학교 축제"]
  },

  /* 우리 가게가 좋은 점 3가지 (짧게) */
  points: [
    { big: "설치까지", text: "무거운 천막도 저희가 와서 세워 드려요" },
    { big: "끝나면 걷기", text: "행사가 끝나면 걷어 가고 쓰레기도 가져가요" },
    { big: "빠른 답장", text: "상담 시간에는 보통 1시간 안에 가격을 알려 드려요" }
  ],

  /* 화면 제목 글씨(업종에 맞게). 빼면 디자인의 기본 글씨가 나옵니다 */
  labels: {
    items: "대여 품목",
    itemsTitle: "전체 대여 품목",
    itemsNote: "가격은 하루 기준이에요. 담아서 보내 주시면 날짜와 장소에 맞는 금액을 알려 드려요.",
    tickerLabel: "이런 행사에 빌려요",
    catsTitle: "무엇을 빌리세요?",
    setsTitle: "세트로 빌리면 더 쉬워요",
    setsNote: "행사마다 많이 쓰는 것끼리 묶었어요. 빼고 더하는 건 견적 받을 때 말씀해 주세요.",
    howTitle: "이렇게 빌려요",
    galleryTitle: "이렇게 꾸밀 수 있어요",
    hoursTitle: "상담·설치 시간",
    placeTitle: "창고·설치 지역"
  },

  /* 품목 분류 */
  categories: [
    { id: "balloon", name: "풍선 아치", img: "img/party/balloons-blue.jpg" },
    { id: "zone", name: "포토존", img: "img/party/zone-tunnel.jpg" },
    { id: "bounce", name: "에어바운스", img: "img/party/bounce-slide.jpg" },
    { id: "tent", name: "천막", img: "img/party/tent-peak.jpg" },
    { id: "furniture", name: "의자·테이블", img: "img/party/chairs-garden.jpg" },
    { id: "light", name: "조명·장식", img: "img/party/lights-sea.jpg" }
  ],

  /* 품목. price 는 보이는 그대로 씁니다. badge 는 사진 위 작은 표시(없으면 빈칸) */
  items: [
    { id: "arch-white", cat: "balloon", name: "화이트 풍선 아치", size: "폭 3m · 높이 2.4m", price: "18만 원부터", unit: "하루, 설치 포함", badge: "인기",
      img: "img/party/arch-door.jpg", desc: "흰색·베이지 풍선 300개로 입구를 둥글게 감싸요. 풍선 색은 두 가지까지 바꿀 수 있어요." },
    { id: "arch-pastel", cat: "balloon", name: "분홍·하늘 풍선 벽", size: "폭 3.5m · 높이 2.6m", price: "22만 원부터", unit: "하루, 설치 포함", badge: "",
      img: "img/party/arch-pastel.jpg", desc: "둥근 판 세 장에 분홍·하늘 풍선을 붙여 벽처럼 세워요. 백일·돌잔치·생일에 많이 써요." },
    { id: "arch-flower", cat: "balloon", name: "꽃 풍선 포토존", size: "폭 2.4m · 높이 2.2m", price: "25만 원부터", unit: "하루, 설치 포함", badge: "새 상품",
      img: "img/party/arch-flower.jpg", desc: "흰 아치 모양 판에 풍선과 꽃을 함께 붙여요. 이름이나 날짜 글씨를 더할 수 있어요." },
    { id: "balloon-pole", cat: "balloon", name: "풍선 기둥 한 쌍", size: "높이 1.8m × 2개", price: "6만 원부터", unit: "하루, 설치 포함", badge: "",
      img: "img/party/balloons-pink.jpg", desc: "입구 양쪽에 세우는 풍선 기둥이에요. 가게 개업 날 길 안내로도 좋아요." },

    { id: "zone-tunnel", cat: "zone", name: "아치 터널 포토존", size: "폭 2m · 높이 2.6m · 길이 3m", price: "35만 원부터", unit: "하루, 설치 포함", badge: "인기",
      img: "img/party/zone-tunnel.jpg", desc: "흰 아치를 여러 겹 세워 걸어 들어가는 길을 만들어요. 들어오는 순간 사진이 잘 나와요." },
    { id: "zone-green", cat: "zone", name: "초록 잎 아치", size: "폭 2.5m · 높이 2.5m", price: "26만 원부터", unit: "하루, 설치 포함", badge: "",
      img: "img/party/arch-green.jpg", desc: "조화 잎과 마른 풀로 감싼 큰 아치예요. 야외 결혼식 입장 길에 세워요." },
    { id: "zone-white", cat: "zone", name: "흰 천 꽃 아치", size: "폭 2.2m · 높이 2.4m", price: "24만 원부터", unit: "하루, 설치 포함", badge: "",
      img: "img/party/arch-white.jpg", desc: "나무 틀에 흰 천을 늘어뜨리고 꽃을 달아요. 잔디밭 작은 결혼식에 맞아요." },
    { id: "zone-sofa", cat: "zone", name: "흰 천 벽과 의자", size: "폭 3m · 높이 2.4m", price: "30만 원부터", unit: "하루, 설치 포함", badge: "",
      img: "img/party/zone-geo.jpg", desc: "흰 천을 엇갈려 건 벽 앞에 둥근 의자 두 개를 놓아요. 신부 사진 자리, 행사 사진 자리로 좋아요." },
    { id: "fringe", cat: "zone", name: "반짝이 커튼 배경", size: "폭 2m · 높이 2m", price: "4만 원부터", unit: "하루, 설치 포함", badge: "",
      img: "img/party/fringe-gold.jpg", desc: "금색·은색·분홍 중에 골라요. 생일 파티 뒷벽에 걸면 바로 사진 자리가 돼요." },

    { id: "bounce-big", cat: "bounce", name: "대형 미끄럼 에어바운스", size: "가로 8m · 세로 4m · 높이 5m", price: "45만 원부터", unit: "하루, 안전 요원 1명 포함", badge: "인기",
      img: "img/party/bounce-slide.jpg", desc: "한 번에 10명 안팎이 놀 수 있어요. 바람 넣는 기계와 바닥 매트, 안전 요원 1명이 같이 가요." },
    { id: "bounce-mini", cat: "bounce", name: "작은 에어바운스", size: "가로 4m · 세로 4m · 높이 2.5m", price: "20만 원부터", unit: "하루, 설치 포함", badge: "",
      img: "img/party/bounce-lawn.jpg", desc: "마당이나 잔디밭에 놓기 좋은 크기예요. 만 6세 이하 아이들에게 맞고, 노는 동안 어른 한 분이 옆에 있어 주세요." },

    { id: "tent-peak", cat: "tent", name: "뾰족 지붕 큰 천막", size: "10m × 15m · 앉아서 80명", price: "상담 후 견적", unit: "", badge: "",
      img: "img/party/tent-peak.jpg", desc: "지붕이 뾰족한 큰 흰 천막이에요. 축제나 회사 행사에서 멀리서도 눈에 띄어요." },
    { id: "tent-frame", cat: "tent", name: "흰 천막", size: "6m × 9m · 앉아서 40명", price: "40만 원부터", unit: "하루, 설치 포함", badge: "인기",
      img: "img/party/tent-frame.jpg", desc: "비와 햇볕을 막는 흰 천막이에요. 옆 천을 내리면 바람도 막아요." },
    { id: "tent-party", cat: "tent", name: "작은 천막", size: "3m × 3m · 1개", price: "1개 7만 원부터", unit: "하루, 설치 포함", badge: "",
      img: "img/party/tent-party.jpg", desc: "여러 개를 이어 세울 수도 있어요. 플리마켓, 시식대, 접수대로 많이 써요." },

    { id: "chair-garden", cat: "furniture", name: "흰 나무 의자", size: "1개", price: "3,000원", unit: "하루, 배달 포함", badge: "",
      img: "img/party/chairs-garden.jpg", desc: "야외 결혼식에 많이 쓰는 흰 나무 의자예요. 50개 이상 빌릴 수 있어요." },
    { id: "chair-ribbon", cat: "furniture", name: "리본 장식 의자", size: "1개", price: "6,000원", unit: "하루, 배달 포함", badge: "",
      img: "img/party/chairs-ribbon.jpg", desc: "의자 등받이에 흰 천과 꽃을 달아 드려요. 천 색은 고를 수 있어요." },
    { id: "chair-fold", cat: "furniture", name: "접이식 의자", size: "1개", price: "1,500원", unit: "하루, 배달 포함", badge: "",
      img: "img/party/chairs-folding.jpg", desc: "설명회처럼 사람이 많은 행사에 맞아요. 100개 이상은 값을 상담해 드려요." },
    { id: "table-round", cat: "furniture", name: "둥근 테이블 세트", size: "지름 1.8m · 8명", price: "5만 원부터", unit: "하루, 배달 포함", badge: "",
      img: "img/party/table-round.jpg", desc: "테이블보, 접시 받침, 가운데 꽃까지 놓아 드려요." },
    { id: "table-long", cat: "furniture", name: "긴 테이블 세트", size: "2.4m × 0.9m · 8명", price: "6만 원부터", unit: "하루, 배달 포함", badge: "",
      img: "img/party/table-long.jpg", desc: "긴 테이블에 테이블보와 유리잔, 금색 접시 받침을 놓아요." },

    { id: "light-line", cat: "light", name: "전구 줄 조명 20m", size: "20m · 전구 30개", price: "8만 원부터", unit: "하루, 설치 포함", badge: "",
      img: "img/party/lights-sea.jpg", desc: "기둥과 함께 세워요. 해가 지면 행사장이 따뜻하게 밝아져요." },
    { id: "light-tree", cat: "light", name: "나무 전구 장식", size: "나무 1그루", price: "5만 원부터", unit: "하루, 설치 포함", badge: "",
      img: "img/party/lights-trees.jpg", desc: "행사장 나무에 전구를 감아요. 저녁 행사에 잘 어울려요." },
    { id: "light-flag", cat: "light", name: "색깔 깃발 줄 + 조명", size: "30m", price: "10만 원부터", unit: "하루, 설치 포함", badge: "",
      img: "img/party/lights-night.jpg", desc: "알록달록한 깃발 줄과 전구를 같이 걸어요. 동네 축제, 야시장에 맞아요." }
  ],

  /* 큰 화면으로 하나씩 보여 줄 대표 품목 (items 의 id, 2~4개) */
  featured: [
    { id: "arch-white", word: "풍선" },
    { id: "bounce-big", word: "에어바운스" },
    { id: "tent-frame", word: "천막" }
  ],

  /* 세트(묶음) 상품 — 기획전처럼 크게 보여 줍니다 */
  sets: [
    { id: "set-dol", name: "돌잔치 세트", tone: "pink", price: "48만 원부터", img: "img/party/arch-pastel.jpg",
      list: ["분홍·하늘 풍선 벽", "꽃 풍선 포토존", "둥근 테이블 세트 2개"], note: "실내 연회장 기준" },
    { id: "set-open", name: "가게 개업 세트", tone: "yellow", price: "26만 원부터", img: "img/party/fringe-gold.jpg",
      list: ["화이트 풍선 아치", "풍선 기둥 한 쌍", "반짝이 커튼 배경"], note: "가게 앞 하루 설치 기준" },
    { id: "set-wedding", name: "야외 결혼식 세트", tone: "green", price: "55만 원부터", img: "img/party/chairs-garden.jpg",
      list: ["초록 잎 아치", "흰 나무 의자 80개", "전구 줄 조명 20m"], note: "잔디밭 80명 기준" },
    { id: "set-festival", name: "운동회·축제 세트", tone: "blue", price: "95만 원부터", img: "img/party/tent-party.jpg",
      list: ["대형 미끄럼 에어바운스", "작은 천막 6개", "접이식 의자 100개"], note: "운동장 하루 설치 기준" }
  ],

  /* 이용 방법 */
  steps: [
    { title: "담기", text: "필요한 품목을 견적함에 담아요. 개수는 대략 적어도 괜찮아요." },
    { title: "보내기", text: "행사 날짜와 장소를 적어 카톡으로 보내 주세요. 가격과 설치 시간을 알려 드려요." },
    { title: "설치", text: "행사 전날 저녁이나 당일 아침에 와서 세워요. 설치비는 견적에 들어 있어요." },
    { title: "걷기", text: "행사가 끝나면 다시 와서 걷어 가요. 행사장은 처음처럼 비워 드려요." }
  ],

  /* 꾸민 모습 사진 (움직이는 사진 줄) */
  gallery: [
    { img: "img/party/table-outdoor.jpg", alt: "야외 결혼식 테이블과 의자" },
    { img: "img/party/zone-tunnel.jpg", alt: "흰 아치 터널 포토존" },
    { img: "img/party/lights-night.jpg", alt: "밤 행사장의 깃발 줄과 전구" },
    { img: "img/party/arch-green.jpg", alt: "초록 잎 아치" },
    { img: "img/party/tent-frame.jpg", alt: "잔디밭 흰 천막" },
    { img: "img/party/fringe-pink.jpg", alt: "분홍 반짝이 커튼과 유리잔" },
    { img: "img/party/chairs-ribbon.jpg", alt: "흰 천을 단 의자 줄" },
    { img: "img/party/tent-sail.jpg", alt: "바닷가 뾰족 천막" },
    { img: "img/party/table-long.jpg", alt: "긴 테이블 세트" },
    { img: "img/party/arch-flower.jpg", alt: "꽃 풍선 포토존" }
  ],

  /* 자주 묻는 질문 */
  faq: [
    { q: "얼마나 전에 예약해야 하나요?", a: "주말은 2주 전, 평일은 3일 전이면 대부분 돼요. 급하면 카톡으로 먼저 물어봐 주세요." },
    { q: "비가 오면 어떻게 하나요?", a: "야외 행사는 전날 오후 6시까지 한 번 날짜를 바꿀 수 있어요. 천막을 같이 빌리면 비를 피할 수 있어요. 바람이 세거나 비가 많이 오면 안전 때문에 설치하지 못할 수 있고, 에어바운스는 비가 오면 쓸 수 없어요." },
    { q: "어디까지 설치하러 오나요?", a: "○○시와 가까운 시·군은 출장비가 없어요. 먼 곳은 거리에 따라 견적에 더해요." },
    { q: "풍선 색을 바꿀 수 있나요?", a: "네. 풍선 아치는 두 가지 색까지 고를 수 있어요. 색 견본은 카톡으로 보내 드려요." },
    { q: "에어바운스는 어디에 놓을 수 있나요?", a: "큰 에어바운스는 평평한 땅 10m × 6m와 콘센트 하나가 필요해요. 큰 에어바운스에는 안전 요원이 함께 가요." }
  ],

  /* 연락처. 샘플(sample: true)이면 눌러도 연결되지 않고 안내만 나옵니다 */
  contact: {
    phone: "010-0000-0000",
    kakao: "",                                  // 카톡 채널·오픈채팅 주소
    address: "경기 ○○시 ○○로 12 (창고)",
    area: "○○시와 가까운 시·군 출장비 없음",
    hours: [["상담", "매일 오전 9시 – 밤 9시"], ["설치", "행사 전날 저녁 또는 당일 아침"], ["쉬는 날", "설 · 추석 당일"]]
  },

  /* 견적함(담기) 문구 */
  order: {
    basket: "견적함",
    add: "견적함에 담기",
    added: "담았어요",
    send: "카톡으로 견적 받기",
    title: "견적 문의",
    hello: "안녕하세요, 아래 품목으로 견적 부탁드려요.",
    ask: [
      { label: "행사 날짜", type: "date" },
      { label: "행사 장소(주소)", type: "text", hint: "예: ○○구 ○○공원" },
      { label: "실내 / 실외", type: "select", options: ["실외", "실내", "아직 몰라요"] },
      { label: "참석 인원", type: "text", hint: "예: 80명" },
      { label: "요청 사항", type: "textarea", hint: "원하는 색, 설치 시간 등" }
    ]
  }
});
