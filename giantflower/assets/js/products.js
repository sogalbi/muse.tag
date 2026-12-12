// 자이언트플라워 상품 목록 — 상품을 더하거나 빼려면 여기만 고친다.
// no    : 상품 번호. 한 번 정하면 바꾸지 않는다(손님이 번호로 문의한다). 새 상품은 마지막 번호 다음으로.
// kind  : 사진 위 꼬리표(종이꽃 / 오간자 / 움직이는 꽃 / 장미)
// use   : 어울리는 곳 — wedding(웨딩) · popup(팝업·쇼윈도) · photo(포토존·행사). 여러 개 가능
// color : white(화이트·크림) · pink(핑크) · red(레드) · multi(옐로·여러 색)
// rec   : true 면 「추천」 줄에 나온다
// first : (THEMES) 그 용도 줄에서 맨 앞에 보일 상품 번호
// pos   : 네모 칸에 넣을 때 사진의 어느 쪽을 보일지(세로로 긴 사진에서 꽃이 잘리지 않게)
// hide  : true 면 홈페이지에 안 나온다(사진이 흐려서 뺀 것. 원본 사진을 구하면 hide 를 지운다)
window.THEMES = [
  { key: 'wedding', name: '웨딩', title: '웨딩 꽃', desc: '버진로드 양옆, 포토월, 웨딩 아치에 세워요.', tags: ['버진로드', '포토월', '웨딩 아치'], thumb: 'organza-arch.jpg', first: ['GF-018', 'GF-020', 'GF-006', 'GF-005'] },
  { key: 'popup', name: '팝업·쇼윈도', title: '팝업·쇼윈도 꽃', desc: '매장 입구와 로비, 유리 진열장 안에 세워요.', tags: ['팝업스토어', '쇼윈도', '백화점·쇼핑몰'], thumb: 'organza-window.jpg', first: ['GF-008', 'GF-009', 'GF-025', 'GF-027'] },
  { key: 'photo', name: '포토존·행사', title: '포토존·행사 꽃', desc: '축제와 행사장에서 사진 찍는 자리를 만들어요.', tags: ['포토존', '축제', '행사장'], thumb: 'red-pair.jpg', first: ['GF-012', 'GF-011', 'GF-016', 'GF-002'] },
];
// 온라인 쇼룸의 공간 목록. no = 그 사진의 상품 번호, space = 공간 이름, cap = 사진 설명(보이는 그대로만 쓴다), theme = 「어울리는 다른 꽃」을 고를 용도
window.SCENES = [
  { no: 'GF-001', space: '전시 공간', cap: '흰 곡선 벽 앞, 둥근 받침에 세운 크림 양귀비 세 송이', theme: 'popup' },
  { no: 'GF-008', space: '매장 입구', cap: '쇼핑몰 유리문 앞에 화단과 함께 놓은 양귀비', theme: 'popup' },
  { no: 'GF-018', space: '야외 웨딩', cap: '잔디밭 웨딩 아치 위에 얹은 핑크 오간자 꽃', theme: 'wedding' },
  { no: 'GF-019', space: '쇼윈도', cap: '유리 진열장 안에 세운 색색의 오간자 꽃', theme: 'popup' },
  { no: 'GF-014', space: '포토월', cap: '빨간 포토월 옆에 세운 레드 꽃 한 송이', theme: 'photo' },
  { no: 'GF-010', space: '아치 포토존', cap: '금색 아치에 건 연핑크 주름꽃', theme: 'wedding' },
  { no: 'GF-025', space: '로비', cap: '크리스마스트리 옆에 세운 흰 꽃', theme: 'popup' },
  { no: 'GF-004', space: '실내 정원', cap: '풀과 갈대를 섞은 둥근 화단 위로 올라온 양귀비', theme: 'photo' },
];
window.COLORS = [
  { key: 'white', name: '화이트·크림', thumb: 'cream-crepe.jpg' },
  { key: 'pink', name: '핑크', thumb: 'pink-wide.jpg' },
  { key: 'red', name: '레드', thumb: 'red-single.jpg' },
  { key: 'multi', name: '옐로·여러 색', thumb: 'yellow-rose.jpg' },
];

window.PRODUCTS = [
  { no: 'GF-001', kind: '종이꽃', name: '크림 양귀비 세 송이', desc: '둥근 받침 하나에 높이가 다른 세 송이', img: 'cream-poppy-trio.jpg', w: 1200, h: 1200, use: ['wedding', 'popup'], color: 'white', rec: true },
  { no: 'GF-002', kind: '종이꽃', name: '옐로·핑크 양귀비', desc: '줄기가 길게 올라온 양귀비', img: 'poppy-tall.jpg', w: 540, h: 800, use: ['photo', 'popup'], color: 'multi' },
  { no: 'GF-003', kind: '종이꽃', name: '활짝 핀 핑크 꽃', desc: '넓은 꽃잎을 활짝 펼친 한 송이', img: 'pink-wide.jpg', w: 1200, h: 1200, use: ['photo', 'popup'], color: 'pink', rec: true },
  { no: 'GF-004', kind: '종이꽃', name: '갈대 양귀비 꽃밭 세트', desc: '갈대와 풀을 섞은 둥근 화단 위 양귀비', img: 'poppy-garden.jpg', w: 808, h: 1200, use: ['popup', 'photo'], color: 'multi', rec: true },
  { no: 'GF-005', kind: '종이꽃', name: '아이보리 양귀비', desc: '연노랑이 도는 양귀비 세 송이', img: 'ivory-poppy.jpg', w: 800, h: 800, use: ['wedding'], color: 'white' },
  { no: 'GF-006', kind: '종이꽃', name: '화이트 주름꽃', desc: '흰 주름 종이를 크게 펼친 꽃', img: 'champagne-crepe.jpg', w: 800, h: 800, use: ['wedding'], color: 'white' },
  { no: 'GF-007', kind: '종이꽃', name: '크림 주름꽃', desc: '주름이 크게 살아 있는 크림색 꽃', img: 'cream-crepe.jpg', w: 800, h: 800, use: ['wedding', 'popup'], color: 'white' },
  { no: 'GF-008', kind: '종이꽃', name: '양귀비 꽃밭 세트', desc: '색이 다른 양귀비 여러 송이를 화단과 함께 놓은 세트', img: 'poppy-mall.jpg', w: 800, h: 800, use: ['popup'], color: 'multi' },
  { no: 'GF-009', kind: '종이꽃', name: '핑크 양귀비 꽃밭', desc: '작은 꽃을 심은 화단 위로 핑크 양귀비가 올라온 세트', img: 'pink-poppy-bed.jpg', w: 800, h: 800, use: ['popup', 'photo'], color: 'pink' },
  { no: 'GF-010', kind: '종이꽃', name: '연핑크 주름꽃', desc: '구김을 살린 연한 핑크 꽃', img: 'blush-arch.jpg', w: 1200, h: 1200, use: ['wedding'], color: 'pink', rec: true },
  { no: 'GF-011', kind: '종이꽃', name: '레드 대형 꽃', desc: '꽃잎을 겹겹이 겹친 진한 빨강 꽃', img: 'red-single.jpg', w: 800, h: 800, use: ['photo'], color: 'red' },
  { no: 'GF-012', kind: '종이꽃', name: '레드 대형 꽃 두 송이', desc: '높이가 다른 두 송이가 나란히', img: 'red-pair.jpg', w: 750, h: 750, use: ['photo'], color: 'red' },
  { no: 'GF-013', kind: '종이꽃', name: '레드 주름꽃', desc: '종이 주름이 크게 보이는 꽃송이', img: 'red-crepe.jpg', w: 600, h: 600, use: ['photo'], color: 'red' },
  { no: 'GF-014', kind: '종이꽃', name: '레드 웨딩꽃', desc: '포토월 옆에 세우는 빨강 꽃', img: 'red-wedding.jpg', w: 603, h: 800, pos: '50% 25%', use: ['wedding', 'photo'], color: 'red' },
  { no: 'GF-015', kind: '종이꽃', name: '오렌지·옐로 모란', desc: '주황과 노랑, 따뜻한 색 두 송이', img: 'orange-peony.jpg', w: 490, h: 384, use: ['photo'], color: 'multi', hide: true },
  { no: 'GF-016', kind: '종이꽃', name: '해바라기', desc: '노란 해바라기와 꽃봉오리', img: 'sunflower.jpg', w: 754, h: 554, use: ['photo'], color: 'multi' },
  { no: 'GF-017', kind: '종이꽃', name: '라벤더 아가판서스', desc: '긴 잎 위로 둥근 보라 꽃', img: 'agapanthus.jpg', w: 514, h: 460, use: ['popup'], color: 'multi', hide: true },
  { no: 'GF-018', kind: '오간자', name: '핑크 오간자 아치', desc: '웨딩 아치 위에 얹은 큰 오간자 꽃', img: 'organza-arch.jpg', w: 800, h: 800, use: ['wedding'], color: 'pink', rec: true },
  { no: 'GF-019', kind: '오간자', name: '오간자 쇼윈도 세트', desc: '색이 다른 오간자 꽃을 진열장 안에 놓은 세트', img: 'organza-window.jpg', w: 1200, h: 1200, use: ['popup'], color: 'multi', rec: true },
  { no: 'GF-020', kind: '오간자', name: '오간자 양귀비 세트', desc: '비치는 꽃잎에 색을 입힌 양귀비', img: 'organza-poppy.jpg', w: 1194, h: 955, use: ['wedding', 'popup'], color: 'multi' },
  { no: 'GF-021', kind: '오간자', name: '핑크·블루 작약', desc: '핑크와 블루 오간자 작약 세 송이', img: 'peony-pink-blue.jpg', w: 960, h: 1200, pos: '50% 25%', use: ['wedding', 'photo'], color: 'pink', rec: true },
  { no: 'GF-022', kind: '오간자', name: '핑크 오간자 모란', desc: '비치는 얇은 천을 겹친 꽃잎', img: 'pink-organza.jpg', w: 514, h: 460, use: ['wedding'], color: 'pink', hide: true },
  { no: 'GF-023', kind: '오간자', name: '아이보리 웨딩꽃', desc: '쇼윈도에 세우는 아이보리 한 송이', img: 'ivory-wedding.jpg', w: 490, h: 375, use: ['wedding', 'popup'], color: 'white', hide: true },
  { no: 'GF-024', kind: '오간자', name: '화이트 레이스 나비꽃', desc: '레이스 꽃과 나비를 엮은 웨딩 장식', img: 'white-lace.jpg', w: 490, h: 384, use: ['wedding'], color: 'white', hide: true },
  { no: 'GF-025', kind: '종이꽃', name: '화이트 대형 꽃', desc: '트리 옆에 두는 겨울 장식', img: 'white-xmas.jpg', w: 1080, h: 1000, use: ['popup'], color: 'white' },
  { no: 'GF-026', kind: '오간자', name: '실버 펄 꽃', desc: '은빛 펄이 도는 꽃을 아치처럼', img: 'silver-eva.jpg', w: 490, h: 394, use: ['wedding'], color: 'white', hide: true },
  { no: 'GF-027', kind: '움직이는 꽃', name: '열리고 닫히는 모란 세트', desc: '전원을 연결하면 꽃잎이 열리고 닫히는 모란 여러 송이', img: 'opening-peony.jpg', w: 800, h: 595, use: ['popup', 'photo'], color: 'multi' },
  { no: 'GF-028', kind: 'LED', name: 'LED 동백', desc: '꽃잎 테두리에 불이 들어와요', img: 'led-camellia.jpg', w: 514, h: 460, use: ['photo'], color: 'red', hide: true },
  { no: 'GF-029', kind: 'LED', name: 'LED 모란', desc: '여러 색 모란에 테두리 조명', img: 'led-peony.jpg', w: 490, h: 375, use: ['photo'], color: 'multi', hide: true },
  { no: 'GF-030', kind: 'LED', name: 'LED 모란 꽃밭', desc: '불 켜지는 모란을 한 무더기로', img: 'led-peony-bed.jpg', w: 514, h: 460, use: ['photo'], color: 'multi', hide: true },
  { no: 'GF-031', kind: '움직이는 꽃', name: '열리고 닫히는 꽃', desc: '전원을 연결하면 꽃잎이 열리고 닫혀요', img: 'opening-flower.jpg', w: 490, h: 394, use: ['popup'], color: 'pink', hide: true },
  { no: 'GF-032', kind: '장미', name: '옐로 대형 장미', desc: '겹겹이 말린 노란 꽃잎', img: 'yellow-rose.jpg', w: 1200, h: 1200, use: ['photo', 'popup'], color: 'multi', rec: true },
  { no: 'GF-033', kind: '장미', name: '벨벳 장미 꽃밭', desc: '벨벳 천으로 만든 빨간 장미', img: 'velvet-rose.jpg', w: 490, h: 389, use: ['photo'], color: 'red', hide: true },
  { no: 'GF-034', kind: '장미', name: '주름 종이 장미', desc: '구겨진 종이 결이 보이는 큰 장미', img: 'crepe-rose.jpg', w: 490, h: 384, use: ['photo'], color: 'pink', hide: true },
  { no: 'GF-035', kind: '종이꽃', name: '양귀비와 나비', desc: '빨간 양귀비 사이에 나비를 얹은 세트', img: 'poppy-butterfly.jpg', w: 514, h: 460, use: ['photo'], color: 'red', hide: true },
  { no: 'GF-036', kind: '나비', name: '대형 나비 장식', desc: '꽃 사이에 꽂는, 날개가 비치는 나비', img: 'butterflies.jpg', w: 514, h: 460, use: ['photo'], color: 'multi', hide: true },
];
