// 자이언트플라워 v3 — 연락처는 여기만 채우면 모든 버튼에 들어간다.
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
  const P = window.PRODUCTS || [];
  const C = window.CATS || [];
  const IMG = 'assets/img/p/';
  const byNo = Object.fromEntries(P.map((p) => [p.no, p]));
  const counts = Object.fromEntries(C.map((c) => [c.key, P.filter((p) => p.cat === c.key).length]));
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

  // ---------- 분류 아이콘 · 칩 · 상품 진열 ----------
  $('#catIcons').innerHTML =
    '<li><button class="cat" type="button" data-filter="all" aria-pressed="true"><span class="cat__img"><span class="cat__all">ALL</span></span><span class="cat__name">전체 보기</span></button></li>' +
    C.map((c) => `<li><button class="cat" type="button" data-filter="${c.key}" aria-pressed="false"><span class="cat__img"><img src="${IMG + c.thumb}" alt="" loading="lazy" width="96" height="96"></span><span class="cat__name">${esc(c.name)}</span></button></li>`).join('');

  $('#chips').innerHTML =
    `<button class="chip" type="button" data-filter="all" aria-pressed="true">전체<small>${P.length}</small></button>` +
    C.map((c) => `<button class="chip" type="button" data-filter="${c.key}" aria-pressed="false">${esc(c.name)}<small>${counts[c.key]}</small></button>`).join('');

  $('#shopSum').textContent = `전체 ${P.length}개 · 가격은 견적으로 안내해요`;

  function card(p) {
    return `<li class="pcard">` +
      `<button class="pcard__photo" type="button" data-view="${p.no}" aria-label="${esc(p.name)} 크게 보기"><img src="${IMG + p.img}" alt="" loading="lazy" width="${p.w}" height="${p.h}"></button>` +
      `<div class="pcard__body"><span class="pno">${p.no}</span><strong class="pcard__name">${esc(p.name)}</strong><p class="pcard__desc">${esc(p.desc)}</p></div>` +
      `<button class="add" type="button" data-add="${p.no}" aria-pressed="false"><span class="add__t">견적 담기</span><span class="sr-only"> ${esc(p.name)}</span></button>` +
      `</li>`;
  }
  $('#groups').insertAdjacentHTML('beforeend', C.map((c) =>
    `<section class="group" id="g-${c.key}" data-cat="${c.key}" aria-labelledby="gt-${c.key}">` +
      `<div class="group__head"><h3 class="group__title" id="gt-${c.key}">${esc(c.name)}</h3><span class="group__n">${counts[c.key]}개</span><p class="group__desc">${esc(c.desc)}</p></div>` +
      `<ul class="grid">${P.filter((p) => p.cat === c.key).map(card).join('')}</ul>` +
    `</section>`).join(''));

  function setFilter(f) {
    $$('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === f)));
    $$('.group').forEach((g) => { g.hidden = f !== 'all' && g.dataset.cat !== f; });
    $('#shop').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }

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
    $$('.basket-btn').forEach((b) => b.setAttribute('aria-label', `견적함 열기, 담은 꽃 ${k}개`));
    $$('[data-add]').forEach((b) => {
      const on = has(b.dataset.add);
      b.setAttribute('aria-pressed', String(on));
      b.querySelector('.add__t').textContent = on ? '담았어요 ✓' : '견적 담기';
    });
    $('#bN').textContent = k ? k + '개' : '';
    $('#bEmpty').hidden = k > 0;
    $('#bItems').innerHTML = basket.map((i) => {
      const p = byNo[i.no];
      return `<li><img src="${IMG + p.img}" alt="" width="64" height="64" loading="lazy">` +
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
  ['input', 'change'].forEach((ev) => form.addEventListener(ev, () => { store(FKEY, formData()); updateText(); }));
  form.addEventListener('submit', (e) => e.preventDefault());

  function message() {
    const f = formData();
    const L = ['[자이언트플라워 견적 문의]'];
    if (basket.length) {
      L.push('■ 고른 꽃');
      basket.forEach((i) => { const p = byNo[i.no]; L.push(`- ${p.no} ${p.name} × ${i.qty}`); });
    } else {
      L.push('■ 고른 꽃: 아직 못 골랐어요(추천 부탁드려요)');
    }
    L.push('■ 원하는 것: ' + f.want.join(', '));
    L.push('■ 놓을 곳: ' + f.place);
    L.push('■ 날짜: ' + f.date);
    L.push('■ 원하는 높이: ' + f.height);
    if (f.memo) L.push('■ 더 할 말: ' + f.memo);
    L.push('※ 놓을 자리 사진도 같이 보낼게요.');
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
      if (!href) { e.preventDefault(); show('연락처를 준비하고 있어요. 「내용 복사」로 복사해 두세요.'); return; }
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
  function openDialog(d) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); }
  function closeDialog(d) { if (d.close) d.close(); else d.removeAttribute('open'); }
  $$('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d) closeDialog(d); }));
  $$('dialog [data-close]').forEach((b) => b.addEventListener('click', () => closeDialog(b.closest('dialog'))));
  let basketOpener = null;
  $$('[data-open-basket]').forEach((b) => b.addEventListener('click', () => {
    basketOpener = b;
    if (viewer.open) closeDialog(viewer);
    openDialog(drawer);
  }));
  drawer.addEventListener('close', () => { if (basketOpener) basketOpener.focus(); basketOpener = null; });

  // 크게 보기
  const viewer = $('#viewer');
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
    $('#vNo').textContent = p.no;
    $('#vName').textContent = p.name;
    $('#vDesc').textContent = p.desc;
    syncViewer();
    openDialog(viewer);
  }
  function syncViewer() {
    if (!vNo) return;
    const on = has(vNo);
    const b = $('#vAdd');
    b.setAttribute('aria-pressed', String(on));
    b.textContent = on ? '견적함에 담았어요 ✓' : '견적함에 담기';
  }
  $('#vAdd').addEventListener('click', () => toggle(vNo));
  viewer.addEventListener('close', () => { if (vOpener && !drawer.open) vOpener.focus(); vOpener = null; });

  // ---------- 누르기 (한곳에서 처리) ----------
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-filter],[data-add],[data-view],[data-del],[data-qty]');
    if (!t) return;
    if (t.dataset.filter) setFilter(t.dataset.filter);
    else if (t.dataset.add) toggle(t.dataset.add);
    else if (t.dataset.view) openViewer(t.dataset.view, t);
    else if (t.dataset.del) {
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

  sync();
})();
