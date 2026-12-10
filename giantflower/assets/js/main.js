// 자이언트플라워 — 연락처는 여기만 채우면 모든 버튼에 들어간다.
// 비어 있으면 버튼에 '준비 중'이 보이고 눌러도 아무 데도 가지 않는다.
const CONTACT = {
  phone: '',      // 예: '010-1234-5678' (전화·문자 둘 다 이 번호)
  kakao: '',      // 예: 'https://pf.kakao.com/_abcd'
  instagram: '',  // 예: 'giantflower_kr' (@ 빼고)
  email: '',      // 예: 'hello@giantflower.kr'
};

(function () {
  const qtext = document.getElementById('qtext');
  const toast = document.getElementById('toast');
  const digits = CONTACT.phone.replace(/[^0-9]/g, '');

  // 받침이 있으면 '을', 없으면 '를'
  function josa(word) {
    const c = word.charCodeAt(word.length - 1) - 0xAC00;
    return c >= 0 && c <= 11171 && c % 28 !== 0 ? '을' : '를';
  }

  function show(msg) {
    toast.textContent = msg;
    clearTimeout(show.t);
    show.t = setTimeout(() => { toast.textContent = ''; }, 4000);
  }

  // 연락처 버튼
  const targets = {
    phone: () => digits && { href: 'tel:' + digits, label: CONTACT.phone },
    sms: () => digits && { href: 'sms:' + digits, label: CONTACT.phone, sms: true },
    kakao: () => CONTACT.kakao && { href: CONTACT.kakao, label: '채널 열기', blank: true },
    instagram: () => CONTACT.instagram && { href: 'https://instagram.com/' + CONTACT.instagram, label: '@' + CONTACT.instagram, blank: true },
    email: () => CONTACT.email && { href: 'mailto:' + CONTACT.email, label: CONTACT.email, mail: true },
  };
  document.querySelectorAll('[data-contact]').forEach((a) => {
    const t = targets[a.dataset.contact] && targets[a.dataset.contact]();
    const v = a.querySelector('.contact__v');
    if (!t) {
      a.classList.add('is-empty');
      a.setAttribute('aria-disabled', 'true');
      a.addEventListener('click', (e) => e.preventDefault());
      return;
    }
    a.href = t.href;
    if (v) v.textContent = t.label;
    if (t.blank) { a.target = '_blank'; a.rel = 'noopener'; }
    if (t.sms) a.addEventListener('click', () => { a.href = 'sms:' + digits + '?body=' + encodeURIComponent(qtext.value); });
    if (t.mail) a.addEventListener('click', () => { a.href = 'mailto:' + CONTACT.email + '?subject=' + encodeURIComponent('견적 문의') + '&body=' + encodeURIComponent(qtext.value); });
  });

  // 문의 내용 복사
  document.getElementById('copyBtn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(qtext.value);
    } catch (e) {
      qtext.select();
      document.execCommand('copy');
    }
    show('복사했어요. 카톡이나 문자 창에 붙여 넣으세요.');
  });

  // 컬렉션 탭 필터: 눌린 탭에 맞는 꽃만 보인다 (JS가 없으면 전부 보인다)
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const f = tab.dataset.filter;
      tabs.forEach((t) => t.setAttribute('aria-pressed', String(t === tab)));
      document.querySelectorAll('#grid > li').forEach((li) => { li.hidden = f !== 'all' && li.dataset.cat !== f; });
    });
  });

  // 크게 보기
  const viewer = document.getElementById('viewer');
  const vImg = document.getElementById('vImg');
  const vName = document.getElementById('vName');
  const vDesc = document.getElementById('vDesc');
  let current = '';
  let opener = null;
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('click', () => {
      opener = card;
      current = card.querySelector('.card__name').textContent;
      vImg.src = card.dataset.img;
      vImg.style.maxWidth = '';
      vImg.alt = current;
      vName.textContent = current;
      vDesc.textContent = card.querySelector('.card__desc').textContent;
      if (viewer.showModal) viewer.showModal(); else viewer.setAttribute('open', '');
    });
  });
  // 작은 사진을 늘려 흐리게 보이지 않도록 원래 크기의 1.1배까지만 보여 준다
  vImg.addEventListener('load', () => { if (vImg.naturalWidth) vImg.style.maxWidth = Math.round(vImg.naturalWidth * 1.1) + 'px'; });
  function close() {
    if (viewer.close) viewer.close(); else viewer.removeAttribute('open');
  }
  viewer.addEventListener('close', () => { if (opener) opener.focus(); });
  document.getElementById('vClose').addEventListener('click', close);
  viewer.addEventListener('click', (e) => { if (e.target === viewer) close(); });

  // 이 꽃으로 견적 문의: '마음에 드는 꽃' 줄에 이름을 더한다
  document.getElementById('vAsk').addEventListener('click', () => {
    const lines = qtext.value.split('\n');
    const i = lines.findIndex((l) => l.startsWith('- 마음에 드는 꽃:'));
    if (i > -1) {
      const have = lines[i].replace('- 마음에 드는 꽃:', '').split(',').map((s) => s.trim()).filter(Boolean);
      if (!have.includes(current)) have.push(current);
      lines[i] = '- 마음에 드는 꽃: ' + have.join(', ');
      qtext.value = lines.join('\n');
    }
    opener = null;
    close();
    document.getElementById('quote').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    show('「' + current + '」' + josa(current) + ' 문의 내용에 넣었어요.');
    qtext.focus({ preventScroll: true });
  });
})();
