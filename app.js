/* İstanbul Lift — interaktivlik */
(() => {
  const PHONE_WA = '994705914872';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- lent (sonsuz dövr üçün surət) ---------- */
  const track = $('#track');
  track.innerHTML += track.innerHTML.replace(/<div class="titem">/g, '<div class="titem" aria-hidden="true">');

  /* ---------- başlıq kölgəsi ---------- */
  const top = $('#top');
  const onScrollHeader = () => top.classList.toggle('scrolled', scrollY > 8);

  /* ---------- mega menyu ---------- */
  const megaBtn = $('#megaBtn'), mega = $('#mega');
  const closeMega = () => { mega.classList.remove('open'); megaBtn.setAttribute('aria-expanded', 'false'); };
  megaBtn.addEventListener('click', e => {
    e.stopPropagation();
    const open = !mega.classList.contains('open');
    mega.classList.toggle('open', open);
    megaBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', e => { if (!mega.contains(e.target)) closeMega(); });
  mega.addEventListener('click', e => { if (e.target.closest('a')) closeMega(); });

  /* ---------- yan menyu ---------- */
  const drawer = $('#drawer');
  const setDrawer = (open) => {
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  $('#burger').addEventListener('click', () => setDrawer(true));
  $$('[data-close]', drawer).forEach(el => el.addEventListener('click', () => setDrawer(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { setDrawer(false); closeMega(); } });

  /* ---------- hero başlıqlarının dəyişməsi ---------- */
  const heads = $$('#rotator h2');
  let hi = 0, paused = matchMedia('(prefers-reduced-motion: reduce)').matches, timer;
  const next = () => {
    const cur = heads[hi];
    cur.classList.remove('active'); cur.classList.add('leave');
    setTimeout(() => cur.classList.remove('leave'), 600);
    hi = (hi + 1) % heads.length;
    heads[hi].classList.add('active');
  };
  const run = () => { clearInterval(timer); if (!paused) timer = setInterval(next, 4200); };
  const pauseBtn = $('#pauseBtn');
  const syncPause = () => {
    pauseBtn.innerHTML = `<svg><use href="#i-${paused ? 'play' : 'pause'}"/></svg>`;
    pauseBtn.setAttribute('aria-label', paused ? 'Başlıqların dəyişməsini başlat' : 'Başlıqların dəyişməsini dayandır');
  };
  pauseBtn.addEventListener('click', () => { paused = !paused; syncPause(); run(); });
  syncPause(); run();

  /* ---------- avadanlıq tabları ---------- */
  const tabs = $$('.tab'), panels = $$('.tab-panel');
  const showTab = (i) => {
    tabs.forEach((t, j) => { t.classList.toggle('active', i === j); t.setAttribute('aria-selected', String(i === j)); });
    panels.forEach((p, j) => p.classList.toggle('active', i === j));
  };
  tabs.forEach((t, i) => t.addEventListener('click', () => showTab(i)));
  $$('a[data-tab]').forEach(a => a.addEventListener('click', () => showTab(+a.dataset.tab)));

  /* ---------- rayonlar ---------- */
  const SIDES = {
    eu: ['Beşiktaş','Şişli','Beyoğlu','Fatih','Bakırköy','Başakşehir','Esenyurt','Beylikdüzü','Küçükçekmece','Kağıthane','Sarıyer','Eyüpsultan','Bağcılar','Avcılar','Zeytinburnu','Arnavutköy'],
    as: ['Kadıköy','Üsküdar','Ataşehir','Ümraniye','Maltepe','Kartal','Pendik','Tuzla','Çekmeköy','Sancaktepe','Beykoz','Sultanbeyli']
  };
  const regionSel = $('#f-region');
  function buildDistricts() {
    $$('.districts').forEach(box => {
      box.innerHTML = SIDES[box.dataset.side].map(d =>
        `<a href="#sorgu" data-d="${d}">${d}<svg><use href="#i-ne"/></svg></a>`).join('');
    });
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('.districts a');
    if (!a) return;
    regionSel.value = a.dataset.d;
    setTimeout(() => $('#f-addr').focus({ preventScroll: true }), 600);
  });

  /* ---------- suallar akkordeonu ---------- */
  $$('.qa button').forEach(btn => btn.addEventListener('click', () => {
    const qa = btn.parentElement, open = !qa.classList.contains('open');
    qa.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  }));

  /* ---------- sürüşdürdükcə dolan başlıqlar ---------- */
  const fills = $$('.fill');
  function updateFills() {
    const vh = innerHeight;
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    fills.forEach(el => {
      const r = el.getBoundingClientRect();
      const p = atEnd && r.top < vh ? 1 : Math.min(1, Math.max(0, (vh * 0.95 - r.top) / (vh * 0.4)));
      el.style.setProperty('--p', p.toFixed(3));
    });
  }

  /* ---------- görünmə animasiyası ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: 0.15 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + 'ms'; io.observe(el); });

  /* ---------- sorğu forması → WhatsApp ---------- */
  const today = new Date().toISOString().slice(0, 10);
  const [ds, de] = $$('#quoteForm input[type=date]');
  ds.min = today; de.min = today;
  ds.addEventListener('change', () => { de.min = ds.value || today; if (de.value && de.value < ds.value) de.value = ds.value; });
  $('#quoteForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const v = k => (f.get(k) || '').toString().trim();
    const L = ['Salam, İstanbul Lift! Platforma icarəsi üçün qiymət sorğusu:', 'Ad / Şirkət', 'Ünvan', 'Rayon', 'Tarixlər', 'İş hündürlüyü', 'Mühit'];
    const lines = [L[0]];
    if (v('name')) lines.push(`${L[1]}: ${v('name')}`);
    if (v('addr')) lines.push(`${L[2]}: ${v('addr')}`);
    if (v('region')) lines.push(`${L[3]}: ${v('region')}`);
    if (v('start') || v('end')) lines.push(`${L[4]}: ${v('start') || '?'} – ${v('end') || '?'}`);
    if (v('height')) lines.push(`${L[5]}: ${v('height')}`);
    if (v('env')) lines.push(`${L[6]}: ${v('env')}`);
    window.open(`https://wa.me/${PHONE_WA}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  });

  /* ---------- başlanğıc ---------- */
  $('#year').textContent = new Date().getFullYear();
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { onScrollHeader(); updateFills(); ticking = false; });
  }, { passive: true });
  addEventListener('resize', updateFills);
  buildDistricts();
  updateFills();
  onScrollHeader();
})();
