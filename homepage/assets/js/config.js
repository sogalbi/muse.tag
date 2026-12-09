/* ─────────────────────────────────────────────
   여기만 고치면 제안서·입력 페이지 둘 다 바뀝니다.
   가격, 수정 횟수, 시안 날짜, 연락처, 사례 공개 여부.
   ───────────────────────────────────────────── */
window.SITE = {
  brand: "뮤즈태그",
  service: "동네 가게 홈페이지 제작",

  /* 고객이 입력 내용을 보낼 곳.
     daangn: true 이면 "복사해서 당근 채팅에 붙여 넣기" 안내가 기본으로 나옵니다.
     kakao: 오픈채팅·카톡 채널 주소를 넣으면 "카톡으로 보내기" 버튼이 생깁니다.
     phone: 번호를 넣으면 "문자로 보내기" 버튼이 생깁니다(예: "010-0000-0000").
     입금 계좌는 여기에 넣지 마세요. 계약이 확정된 뒤 채팅으로만 안내합니다. */
  contact: {
    daangn: true,
    kakao: "",
    phone: "",
    email: ""
  },

  /* 계약금 비율 (0.5 = 50%) */
  deposit: 0.5,

  /* 추가 수정 비용 (정해진 횟수를 넘길 때) */
  extraRevision: "1회 1만 원",

  plans: [
    {
      id: "basic",
      name: "사진형 원페이지",
      short: "사진형",
      price: 50000,
      priceText: "5만 원",
      fits: "사진과 가게 정보만 있을 때",
      pages: "1페이지",
      days: 3,
      revisions: 1,
      badge: "처음이라면",
      items: [
        "매장 사진 5~10장으로 만드는 한 페이지",
        "가게 소개, 메뉴·서비스와 가격, 영업시간, 오시는 길",
        "전화·문자·길찾기 버튼",
        "휴대폰과 PC 화면에 맞춤"
      ]
    },
    {
      id: "custom",
      name: "블로그·인스타 맞춤형",
      short: "맞춤형",
      price: 150000,
      priceText: "15만 원",
      fits: "블로그·인스타에 사진과 글이 쌓여 있을 때",
      pages: "최대 5페이지",
      days: 7,
      revisions: 2,
      badge: "",
      items: [
        "블로그·인스타 글과 사진에서 쓸 것을 골라 정리",
        "원하시는 분위기, 색, 참고 사이트대로 디자인",
        "소개, 메뉴·서비스, 사진첩·사례, 오시는 길, 문의",
        "휴대폰과 PC 화면에 맞춤"
      ]
    },
    {
      id: "large",
      name: "큰 사이트",
      short: "큰 사이트",
      price: 0,
      priceText: "상담 후 견적",
      fits: "제품이나 시공 사례가 수십 개 넘을 때",
      pages: "페이지 수에 따라",
      days: 0,
      revisions: 0,
      badge: "",
      items: [
        "제품·사례마다 페이지 하나씩",
        "분류별 진열 화면",
        "옛 홈페이지 주소 그대로 이어 받기 (검색에 걸린 페이지가 끊기지 않게)",
        "예: 에어스토리 제품 148종, 카블리스 시공 사례 31건"
      ]
    }
  ],

  /* 제작 사례. 고객 허락을 못 받았으면 show 를 false 로 바꾸세요. */
  cases: [
    {
      show: true,
      name: "카블리스",
      kind: "자동차 PPF·랩핑 시공점",
      from: "네이버 블로그 시공 글 50개",
      did: "블로그 글을 읽고 시공 사례 31건, 서비스 6종 페이지로 나눠 정리했습니다. 사진과 설명 한두 줄을 올리면 사례 페이지가 만들어지는 관리 화면도 붙였습니다.",
      img: "assets/img/case-car.jpg",
      url: "https://musetag.kr/car/"
    },
    {
      show: true,
      name: "에어스토리",
      kind: "에어바운스 주문제작·렌탈",
      from: "옛 홈페이지(윅스)",
      did: "옛 홈페이지의 제품 148종을 옮겨 쇼핑몰처럼 분류별로 진열했습니다. 옛 주소 104개를 그대로 쓰도록 만들어, 옮긴 뒤에도 검색에 걸려 있던 페이지가 끊기지 않게 했습니다.",
      img: "assets/img/case-airstory.jpg",
      url: "https://musetag.kr/airstory/"
    }
  ],

  /* 샘플 화면 (가상의 가게, 무료 사진·영상). 실제 고객 사례처럼 쓰지 않는다. */
  samples: [
    {
      show: true,
      name: "볕들 커피",
      kind: "카페 샘플 · 가상의 가게",
      from: "사진 10장 + 영상 1개 + 메뉴판",
      did: "지금 영업 중인지 바로 보이고, 대표 메뉴 사진과 전체 메뉴판, 원두 판매, 좌석 안내, 길찾기·전화 버튼을 한 페이지에 담았습니다.",
      img: "assets/img/sample-cafe.jpg",
      url: "cafe/"
    },
    {
      show: true,
      name: "한아름 꽃방",
      kind: "꽃집 샘플 · 가상의 가게",
      from: "사진 11장 + 영상 1개 + 가격표",
      did: "생일·개업처럼 상황별로 꽃을 골라 보고, 버튼 하나로 주문 메모(날짜·시간·리본 문구 빈칸)를 복사해 카톡에 붙여 넣게 했습니다.",
      img: "assets/img/sample-flower.jpg",
      url: "flower/"
    }
  ]
};

window.SITE.won = function (n) {
  if (!n) return "";
  var man = Math.floor(n / 10000), rest = n % 10000;
  if (!rest) return man + "만 원";
  if (rest % 1000 === 0) return (man ? man + "만 " : "") + (rest / 1000) + "천 원";
  return n.toLocaleString("ko-KR") + "원";
};
