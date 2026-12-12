// 자이언트플라워 v5 — 연락처는 여기만 채우면 모든 버튼에 들어간다.
// 비어 있으면 버튼이 흐리게 보이고, 누르면 '준비 중' 안내만 나온다.
const CONTACT = {
  phone: '',      // 예: '010-1234-5678' (전화·문자 둘 다 이 번호)
  kakao: '',      // 예: 'https://pf.kakao.com/_abcd'
  instagram: '',  // 예: 'giantflower_kr' (@ 빼고)
  email: '',      // 예: 'hello@giantflower.kr'
};

(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const P = (window.PRODUCTS || []).filter((p) => !p.hide);   // 홈페이지에 보이는 상품
  const THEMES = window.THEMES || [];
  const COLORS = window.COLORS || [];
  const IMG = 'assets/img/p/';
  const byNo = Object.fromEntries(P.map((p) => [p.no, p]));
  const posOf = Object.fromEntries(P.filter((p) => p.pos).map((p) => [p.img, ` style="object-position:${p.pos}"`]));
  const pos = (img) => posOf[img] || '';
  const themeName = Object.fromEntries(THEMES.map((t) => [t.key, t.name]));
  const digits = CONTACT.phone.replace(/[^0-9]/g, '');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // 받침이 있으면 '을', 없으면 '를'
  function josa(word) {
    const c = word.charCodeAt(word.length - 1) - 0xAC00;
    return c >= 0 && c <= 11171 && c % 28 !== 0 ? '을' : '를';
  }

  const toast = $('#toast');
  function show(msg) {
    // 창(견적함·크게 보기)이 열려 있으면 그 안으로 옮겨야 창 위에 보인다
    const host = $('dialog[open]') || document.body;
    if (toast.parentNode !== host) host.appendChild(toast);
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(show.t);
    show.t = setTimeout(() => toast.classList.remove('is-on'), 2800);
  }

  // ---------- 저장 (이 기기 브라우저에만 남는다) ----------
  const KEY = 'gf-basket-v1';
  const FKEY = 'gf-form-v1';
  function load(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 저장 못 해도 화면은 그대로 쓴다 */ } }
  let basket = load(KEY, []).filter((i) => i && byNo[i.no]).map((i) => ({ no: i.no, qty: Math.min(99, Math.max(1, i.qty | 0 || 1)) }));
  const has = (no) => basket.some((i) => i.no === no);

  // ---------- 거르기 기준: 전체 · 추천 · 용도 3 · 색 4 ----------
  const FILTERS = [
    { key: 'all', name: '전체', test: () => true },
    { key: 'rec', name: '추천', test: (p) => !!p.rec, thumb: 'peony-pink-blue.jpg' },
    ...THEMES.map((t) => ({ key: t.key, name: t.name, test: (p) => (p.use || []).includes(t.key), thumb: t.thumb })),
    ...COLORS.map((c) => ({ key: c.key, name: c.name, test: (p) => p.color === c.key, thumb: c.thumb, color: true })),
  ];
  const fmap = Object.fromEntries(FILTERS.map((f) => [f.key, f]));
  const count = (key) => P.filter(fmap[key].test).length;

  // 바로 가기 (동그란 사진)
  $('#cuts').innerHTML = FILTERS.filter((f) => f.key !== 'all').map((f) =>
    `<li><button class="cut" type="button" data-filter="${f.key}"><span class="cut__img"><img src="${IMG + f.thumb}" alt="" loading="lazy" width="96" height="96"${pos(f.thumb)}></span><span class="cut__name">${esc(f.name)}</span></button></li>`).join('');

  // 상품 카드
  function tagsOf(p) { return (p.use || []).map((u) => '#' + themeName[u]).join(' '); }
  function card(p, flag) {
    return `<li class="pcard" data-no="${p.no}">` +
      `<button class="pcard__photo" type="button" data-view="${p.no}" aria-label="${esc(p.name)} 크게 보기"><img src="${IMG + p.img}" alt="" loading="lazy" width="${p.w}" height="${p.h}"${pos(p.img)}>` +
        `<span class="kind">${esc(p.kind)}</span>${flag && p.rec ? '<span class="flag">추천</span>' : ''}</button>` +
      `<div class="pcard__body"><span class="pno">${p.no}</span><strong class="pcard__name">${esc(p.name)}</strong><p class="pcard__desc">${esc(p.desc)}</p><p class="ptags">${esc(tagsOf(p))}</p></div>` +
      `<button class="add" type="button" data-add="${p.no}" aria-pressed="false"><span class="add__t">견적함에 담기</span><span class="sr-only"> ${esc(p.name)}</span></button>` +
      `</li>`;
  }

  // 추천 + 용도별 색 띠
  function block(o) {
    return `<section class="tblock ${o.cls}" id="${o.id}" aria-labelledby="${o.id}-t">` +
      `<div class="tblock__band"><div class="wrap tblock__head">` +
        `<h2 class="tblock__title" id="${o.id}-t">${esc(o.title)}</h2>` +
        `<div><p class="tblock__desc">${esc(o.desc)}</p><p class="tblock__tags">${o.tags.map((t) => '#' + esc(t)).join(' ')}</p></div>` +
        `<button class="tblock__more" type="button" data-filter="${o.filter}">전체 보기 (${o.total}개)</button>` +
      `</div></div>` +
      `<div class="wrap"><ul class="row ${o.rowCls}">${o.items.map((p) => card(p, false)).join('')}</ul></div>` +
    `</section>`;
  }
  const bandCls = { wedding: 'tblock--blush', popup: 'tblock--cream', photo: 'tblock--coral' };
  const blocks = [block({
    id: 'rec', cls: '', rowCls: '', filter: 'rec', total: count('rec'),
    title: '추천 꽃', desc: '처음 보신다면 여기부터 보세요.', tags: ['종이꽃', '오간자', '장미'],
    items: P.filter((p) => p.rec).slice(0, 8),
  })].concat(THEMES.map((t) => {
    const all = P.filter(fmap[t.key].test);
    const first = (t.first || []).map((no) => byNo[no]).filter(Boolean);
    const items = first.concat(all.filter((p) => !first.includes(p))).slice(0, 8);
    return block({ id: 't-' + t.key, cls: bandCls[t.key] || '', rowCls: 'row--4', filter: t.key, total: all.length, title: t.title, desc: t.desc, tags: t.tags, items });
  }));
  $('#blocks').insertAdjacentHTML('beforeend', blocks.join(''));

  // 전체 상품 + 칩
  $('#grid').innerHTML = P.map((p) => card(p, true)).join('');
  $('#chips').innerHTML = FILTERS.map((f, i) =>
    (f.color && !FILTERS[i - 1].color ? '<span class="chips__sep" aria-hidden="true"></span>' : '') +
    `<button class="chip" type="button" data-filter="${f.key}" aria-pressed="${f.key === 'all'}">${esc(f.name)}<small>${count(f.key)}</small></button>`).join('');

  function setFilter(key, scroll) {
    const f = fmap[key] || fmap.all;
    $$('#chips .chip').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === f.key)));
    $$('#grid > li').forEach((li) => { li.hidden = !f.test(byNo[li.dataset.no]); });
    $('#shopSum').textContent = f.key === 'all' ? `${P.length}개 · 가격은 견적으로 안내해요` : `${f.name} ${count(f.key)}개`;
    const on = $(`#chips .chip[data-filter="${f.key}"]`);
    if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest', inline: 'center' });
    if (scroll) $('#shop').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }
  setFilter('all', false);

  // ---------- 큰 배너 넘기기 ----------
  (function slider() {
    const track = $('#heroTrack');
    const slides = $$('.slide', track);
    const pos = $('#heroPos');
    const n = slides.length;
    let idx = 0;
    let timer = null;
    const go = (i) => { idx = (i + n) % n; track.scrollTo({ left: idx * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' }); };
    track.addEventListener('scroll', () => {
      idx = Math.min(n - 1, Math.max(0, Math.round(track.scrollLeft / track.clientWidth)));
      pos.textContent = `${idx + 1} / ${n}`;
    }, { passive: true });
    const stop = () => { clearInterval(timer); timer = null; };
    $('#heroPrev').addEventListener('click', () => { stop(); go(idx - 1); });
    $('#heroNext').addEventListener('click', () => { stop(); go(idx + 1); });
    ['pointerdown', 'keydown', 'focusin', 'wheel', 'touchstart'].forEach((ev) => $('.hero').addEventListener(ev, stop, { passive: true }));
    // 손대기 전까지만 6초마다 넘어간다 (움직임 줄이기 설정이면 안 넘어간다)
    if (!reduce) timer = setInterval(() => { if (!document.hidden && !$('dialog[open]')) go(idx + 1); }, 6000);
  })();

  // ---------- 온라인 쇼룸: 공간별 큰 사진 ----------
  const SCENES = (window.SCENES || []).filter((sc) => byNo[sc.no]);
  let renderRoom = () => {};
  (function showroom() {
    const sec = $('#showroom');
    if (!SCENES.length) { sec.hidden = true; return; }
    const track = $('#roomTrack');
    const tabs = $('#roomTabs');
    const info = $('#roomInfo');
    const n = SCENES.length;
    let idx = 0;
    track.innerHTML = SCENES.map((sc, i) => {
      const p = byNo[sc.no];
      return `<figure class="rslide" aria-roledescription="slide" aria-label="${i + 1} / ${n} ${esc(sc.space)}">` +
        `<img class="rslide__bg" src="${IMG + p.img}" alt="" aria-hidden="true" loading="lazy">` +
        `<img class="rslide__img" src="${IMG + p.img}" alt="${esc(sc.space)}: ${esc(sc.cap)}" width="${p.w}" height="${p.h}"${i ? ' loading="lazy"' : ''}></figure>`;
    }).join('');
    tabs.innerHTML = SCENES.map((sc, i) => {
      const p = byNo[sc.no];
      return `<button class="rtab" type="button" data-room="${i}" aria-pressed="${i === 0}"><img src="${IMG + p.img}" alt="" width="38" height="38" loading="lazy"${pos(p.img)}>${esc(sc.space)}</button>`;
    }).join('');

    // 같은 용도의 다른 꽃 4개. 공간마다 시작 위치를 달리해 매번 같은 꽃만 나오지 않게 한다.
    function others(sc, i) {
      const pool = P.filter((p) => p.no !== sc.no && (p.use || []).includes(sc.theme));
      const start = pool.length ? (i * 3) % pool.length : 0;
      return pool.slice(start).concat(pool.slice(0, start)).slice(0, 4);
    }
    renderRoom = function () {
      const sc = SCENES[idx];
      const p = byNo[sc.no];
      const on = has(p.no);
      $('#roomPos').textContent = `${idx + 1} / ${n}`;
      $('#roomOn').textContent = sc.space;
      $$('.rtab', tabs).forEach((b, i) => b.setAttribute('aria-pressed', String(i === idx)));
      info.innerHTML =
        `<p class="room__space">${esc(sc.space)}</p><p class="room__cap">${esc(sc.cap)}</p>` +
        `<span class="room__label">이 사진 속 꽃</span>` +
        `<div class="room__item">` +
          `<button class="room__thumb" type="button" data-view="${p.no}" aria-label="${esc(p.name)} 크게 보기"><img src="${IMG + p.img}" alt="" width="92" height="92"${pos(p.img)}></button>` +
          `<div><span class="pno">${p.no} · ${esc(p.kind)}</span><strong class="room__name">${esc(p.name)}</strong><p class="room__desc">${esc(p.desc)}</p></div>` +
          `<button class="add add--main" type="button" data-add="${p.no}" aria-pressed="${on}"><span class="add__t">${on ? '담았어요 ✓' : '견적함에 담기'}</span><span class="sr-only"> ${esc(p.name)}</span></button>` +
        `</div>` +
        `<div class="room__more"><span class="room__label">이 공간에 어울리는 다른 꽃</span>` +
          `<ul class="room__list">${others(sc, idx).map((o) => `<li><button type="button" data-view="${o.no}"><img src="${IMG + o.img}" alt="" width="120" height="120" loading="lazy"${pos(o.img)}><span>${esc(o.name)}</span></button></li>`).join('')}</ul>` +
          `<button class="room__all" type="button" data-filter="${sc.theme}">${esc(themeName[sc.theme])} 꽃 전체 보기 (${count(sc.theme)}개)</button></div>`;
    };

    const go = (i) => { const k = (i + n) % n; track.scrollTo({ left: k * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' }); };
    track.addEventListener('scroll', () => {
      const k = Math.min(n - 1, Math.max(0, Math.round(track.scrollLeft / track.clientWidth)));
      if (k !== idx) { idx = k; renderRoom(); }
    }, { passive: true });
    $('#roomPrev').addEventListener('click', () => go(idx - 1));
    $('#roomNext').addEventListener('click', () => go(idx + 1));
    tabs.addEventListener('click', (e) => { const b = e.target.closest('[data-room]'); if (b) go(Number(b.dataset.room)); });
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1); }
    });
    // 창 크기가 바뀌면 지금 보던 공간에 다시 맞춘다
    addEventListener('resize', () => { track.scrollLeft = idx * track.clientWidth; });
  })();

  // ---------- 견적함 ----------
  const drawer = $('#basket');
  const form = $('#bForm');

  function toggle(no) {
    const p = byNo[no];
    if (!p) return;
    if (has(no)) {
      basket = basket.filter((i) => i.no !== no);
      show(`「${p.name}」${josa(p.name)} 견적함에서 뺐어요`);
    } else {
      basket.push({ no, qty: 1 });
      show(`「${p.name}」${josa(p.name)} 견적함에 담았어요`);
    }
    sync();
  }

  function sync() {
    const k = basket.length;
    $$('[data-count]').forEach((el) => { el.textContent = k; el.hidden = k === 0; });
    $$('.basket-btn,.fab').forEach((b) => b.setAttribute('aria-label', `견적함 열기, 담은 꽃 ${k}개`));
    $$('[data-add]').forEach((b) => {
      const on = has(b.dataset.add);
      b.setAttribute('aria-pressed', String(on));
      b.querySelector('.add__t').textContent = on ? '담았어요 ✓' : '견적함에 담기';
    });
    $('#bN').textContent = k ? k + '개' : '';
    $('#bEmpty').hidden = k > 0;
    $('#bItems').innerHTML = basket.map((i) => {
      const p = byNo[i.no];
      return `<li><img src="${IMG + p.img}" alt="" width="64" height="64" loading="lazy"${pos(p.img)}>` +
        `<div><span class="pno">${p.no}</span><strong class="bitems__name">${esc(p.name)}</strong><button class="bitems__del" type="button" data-del="${p.no}">빼기<span class="sr-only"> ${esc(p.name)}</span></button></div>` +
        `<div class="qty" role="group" aria-label="${esc(p.name)} 수량"><button type="button" data-qty="${p.no}" data-d="-1" aria-label="하나 줄이기"${i.qty <= 1 ? ' disabled' : ''}>−</button><output>${i.qty}</output><button type="button" data-qty="${p.no}" data-d="1" aria-label="하나 늘리기"${i.qty >= 99 ? ' disabled' : ''}>+</button></div></li>`;
    }).join('');
    syncViewer();
    updateText();
    store(KEY, basket);
  }

  // 문의 내용 칸: 저장해 둔 값을 되살린다
  const saved = load(FKEY, {});
  if (Array.isArray(saved.want)) $$('input[name=want]', form).forEach((c) => { c.checked = saved.want.includes(c.value); });
  ['place', 'date', 'height', 'memo'].forEach((n) => { if (typeof saved[n] === 'string') form.elements[n].value = saved[n]; });
  function formData() {
    return {
      want: $$('input[name=want]:checked', form).map((c) => c.value),
      place: form.elements.place.value.trim(),
      date: form.elements.date.value.trim(),
      height: form.elements.height.value,
      memo: form.elements.memo.value.trim(),
    };
  }
  function formChanged() { store(FKEY, formData()); updateText(); }
  ['input', 'change'].forEach((ev) => form.addEventListener(ev, formChanged));
  form.addEventListener('submit', (e) => e.preventDefault());

  function message() {
    const f = formData();
    const L = ['[자이언트플라워 견적 문의]'];
    if (basket.length) {
      L.push('■ 고른 꽃');
      basket.forEach((i) => { const p = byNo[i.no]; L.push(`- ${p.no} ${p.name} × ${i.qty}`); });
    } else {
      L.push('■ 고른 꽃: 아직 못 골랐어요. 추천해 주세요');
    }
    L.push('■ 원하는 것: ' + f.want.join(', '));
    L.push('■ 놓을 곳: ' + f.place);
    L.push('■ 날짜: ' + f.date);
    L.push('■ 원하는 높이: ' + f.height);
    if (f.memo) L.push('■ 전할 말: ' + f.memo);
    L.push('※ 놓을 곳 사진도 같이 보낼게요.');
    return L.join('\n');
  }
  function updateText() { $('#bText').textContent = message(); }

  // 복사: 누른 순간 바로(동기로) 복사해야 카톡 창을 열어도 안 끊긴다
  function copyText(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
    ($('dialog[open]') || document.body).appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    if (!ok && navigator.clipboard) { navigator.clipboard.writeText(text).catch(() => {}); ok = true; }
    return ok;
  }

  const sendTo = {
    kakao: () => CONTACT.kakao || '',
    sms: () => (digits ? 'sms:' + digits + '?body=' + encodeURIComponent(message()) : ''),
    email: () => (CONTACT.email ? 'mailto:' + CONTACT.email + '?subject=' + encodeURIComponent('견적 문의') + '&body=' + encodeURIComponent(message()) : ''),
  };
  $$('[data-send]').forEach((b) => {
    const k = b.dataset.send;
    if (k === 'copy') {
      b.addEventListener('click', () => { copyText(message()); show('보낼 내용을 복사했어요. 카톡이나 문자 창에 붙여 넣으세요.'); });
      return;
    }
    if (!sendTo[k]()) {
      b.classList.add('is-empty');
      b.setAttribute('aria-disabled', 'true');
      if (k === 'kakao') b.textContent = '카톡 채널 준비 중';
    }
    b.addEventListener('click', (e) => {
      const href = sendTo[k]();
      if (!href) { e.preventDefault(); show('연락처를 준비하고 있어요. 「내용 복사」를 눌러 두세요.'); return; }
      if (k === 'kakao') {
        e.preventDefault();
        copyText(message());
        window.open(href, '_blank', 'noopener');
        show('내용을 복사했어요. 카톡 채널 대화창에 붙여 넣으세요.');
        return;
      }
      b.href = href;
    });
  });

  $('#bClear').addEventListener('click', () => {
    if (!basket.length) return;
    if (confirm('견적함을 비울까요?')) { basket = []; sync(); show('견적함을 비웠어요'); }
  });

  // ---------- 창 열고 닫기 ----------
  const viewer = $('#viewer');
  function openDialog(d) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); }
  function closeDialog(d) { if (d.close) d.close(); else d.removeAttribute('open'); }
  $$('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d) closeDialog(d); }));
  $$('dialog [data-close]').forEach((b) => b.addEventListener('click', () => closeDialog(b.closest('dialog'))));
  let basketOpener = null;
  function openBasket(opener) {
    basketOpener = opener || null;
    if (viewer.open) closeDialog(viewer);
    openDialog(drawer);
  }
  $$('[data-open-basket]').forEach((b) => b.addEventListener('click', () => {
    // 「주문제작 문의하기」처럼 원하는 것을 미리 골라 주는 버튼
    if (b.dataset.want) {
      const c = $(`input[name=want][value="${b.dataset.want}"]`, form);
      if (c && !c.checked) { c.checked = true; formChanged(); }
    }
    openBasket(b);
  }));
  drawer.addEventListener('close', () => { if (basketOpener) basketOpener.focus(); basketOpener = null; });

  // 크게 보기
  const vImg = $('#vImg');
  let vNo = null;
  let vOpener = null;
  function openViewer(no, opener) {
    const p = byNo[no];
    if (!p) return;
    vNo = no;
    vOpener = opener;
    vImg.src = IMG + p.img;
    vImg.alt = p.name;
    vImg.width = p.w;
    vImg.height = p.h;
    // 작은 사진을 늘려 흐리게 보이지 않도록 원래 크기의 1.1배까지만
    vImg.style.maxWidth = Math.round(p.w * 1.1) + 'px';
    $('#vNo').textContent = `${p.no} · ${p.kind}`;
    $('#vName').textContent = p.name;
    $('#vDesc').textContent = p.desc;
    $('#vTags').textContent = tagsOf(p);
    syncViewer();
    openDialog(viewer);
  }
  function syncViewer() {
    if (!vNo) return;
    const on = has(vNo);
    const b = $('#vAdd');
    b.setAttribute('aria-pressed', String(on));
    b.textContent = on ? '담았어요 ✓' : '견적함에 담기';
  }
  $('#vAdd').addEventListener('click', () => toggle(vNo));
  viewer.addEventListener('close', () => { if (vOpener && !drawer.open) vOpener.focus(); vOpener = null; });

  // ---------- 누르기 (한곳에서 처리) ----------
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-filter],[data-add],[data-view],[data-del],[data-qty],[data-height]');
    if (!t) return;
    if (t.dataset.filter) setFilter(t.dataset.filter, true);
    else if (t.dataset.add) toggle(t.dataset.add);
    else if (t.dataset.view) openViewer(t.dataset.view, t);
    else if (t.dataset.height) {
      // 크기 안내에서 높이를 누르면 견적함의 「원하는 높이」에 적는다
      form.elements.height.value = t.dataset.height;
      formChanged();
      openBasket(t);
      show(`원하는 높이를 「${t.dataset.height}」으로 적었어요`);
    } else if (t.dataset.del) {
      basket = basket.filter((i) => i.no !== t.dataset.del);
      sync();
      ($('#bItems button') || $('#basket .x')).focus();
    } else if (t.dataset.qty) {
      const no = t.dataset.qty;
      const d = Number(t.dataset.d);
      const it = basket.find((i) => i.no === no);
      if (!it) return;
      it.qty = Math.min(99, Math.max(1, it.qty + d));
      sync();
      const same = $(`[data-qty="${no}"][data-d="${d}"]`);
      const other = $(`[data-qty="${no}"][data-d="${-d}"]`);
      (same && !same.disabled ? same : other).focus();
    }
  });

  // ---------- 연락처 버튼 (문의 구역 · 아래 고정 줄) ----------
  const targets = {
    phone: () => digits && { href: 'tel:' + digits, label: CONTACT.phone },
    sms: () => digits && { href: 'sms:' + digits + '?body=' + encodeURIComponent(message()), label: CONTACT.phone },
    kakao: () => CONTACT.kakao && { href: CONTACT.kakao, label: '채널 열기', blank: true },
    instagram: () => CONTACT.instagram && { href: 'https://instagram.com/' + CONTACT.instagram, label: '@' + CONTACT.instagram, blank: true },
    email: () => CONTACT.email && { href: 'mailto:' + CONTACT.email, label: CONTACT.email },
  };
  $$('[data-contact]').forEach((a) => {
    const t = targets[a.dataset.contact] && targets[a.dataset.contact]();
    const v = a.querySelector('.contact__v');
    if (!t) {
      a.classList.add('is-empty');
      a.setAttribute('aria-disabled', 'true');
      a.addEventListener('click', (e) => { e.preventDefault(); show('연락처를 준비하고 있어요'); });
      return;
    }
    a.href = t.href;
    if (v) v.textContent = t.label;
    if (t.blank) { a.target = '_blank'; a.rel = 'noopener'; }
    if (a.dataset.contact === 'sms') a.addEventListener('click', () => { a.href = targets.sms().href; });
  });

  renderRoom();
  sync();
})();
