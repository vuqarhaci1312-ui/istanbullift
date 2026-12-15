/* İstanbul Lift — etkileşimler */
(() => {
  const PHONE_WA = '994705914872';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- AZ çevirileri (TR metinler HTML'de) ---------- */
  const AZ = {
    'nav.equip':'Avadanlıqlar','nav.how':'Necə işləyir','nav.faq':'Tez-tez verilən suallar','nav.area':'Xidmət ərazisi','nav.about':'Haqqımızda','nav.contact':'Əlaqə',
    'mega0':'Qapalı məkan işləri','mega1':'Tikinti sahəsi və açıq ərazi','mega2':'Qapı və dəhliz keçidi','mega3':'Material və komanda yükü','mega4':'İcarə prosesi','mega5':'İcarədən əvvəl',
    'tab0':'Qapalı məkan','tab1':'Açıq məkan','tab2':'Dar sahələr','tab3':'Ağır işlər',
    'cta.quote':'Təklif al','cta.request':'Qiymət sorğusu','cta.call':'İndi zəng et',
    'hero.eyebrow':'İstanbulda qayçı tipli platforma icarəsi',
    'hero.h1':'Hündürlükdə işlər üçün<br>doğru platforma.',
    'hero.h2':'Qayçı tipli platforma icarəsi.<br>Bütün İstanbulda.',
    'hero.h3':'Çatdırılma, dəstək, geri götürmə.<br>Bir yerdən.',
    'hero.lead':'İşinizə uyğun platformanı birlikdə seçirik, iş sahənizə çatdırırıq, icarə müddətində dəstək veririk. Siz işinizə fokuslanın.',
    'form.eyebrow':'Qiymət sorğusunu başladın','form.addr':'İş sahəsinin ünvanı','form.addrPh':'Sahənin ünvanını yazın','form.region':'Rayon','form.regionAll':'İstanbul — rayon seçin',
    'form.dates':'İcarə tarixləri','form.height':'İş hündürlüyü','form.heightPh':'məs. 10 m — bilmirsinizsə boş saxlayın','form.env':'İş mühiti','form.envBoth':'Qapalı + açıq məkan','form.envUnsure':'Əmin deyiləm',
    'form.name':'Ad soyad / Şirkət','form.namePh':'Sizə necə müraciət edək?','form.hint':'Sorğunuz WhatsApp vasitəsilə bizə göndərilir.','form.submit':'Sorğu göndər',
    'form.note':'Növbəti addım: uyğun platformanı birlikdə seçirik. Sorğu göndərmək qəti rezervasiya demək deyil.',
    'side.eu':'Avropa tərəfi','side.as':'Anadolu tərəfi',
    'equip.eyebrow':'İşinizə uyğun platforma','equip.all':'Təklif al','equip.giant':'Platforma',
    'p0.t':'Qapalı məkanlar üçün qayçı tipli platforma','p0.d':'Fabrik, anbar, ticarət mərkəzi və ofis kimi qapalı məkanlarda tavan, işıqlandırma və quraşdırma işləri üçün. Döşəmənin həssaslığı və qapı ölçüləri nəzərə alınaraq seçim edilir.',
    'p0.l1':'Tavan, işıqlandırma və quraşdırma işləri','p0.l2':'Zəmin və keçid ölçülərinə görə seçim','p0.l3':'Çatdırılma və geri götürmə daxildir',
    'p1.t':'Tikinti və açıq sahələr üçün','p1.d':'Tikinti sahələri, fasad işləri və açıq ərazidə montaj üçün. Zəminin vəziyyəti və sahəyə giriş əvvəlcədən qiymətləndirilir.',
    'p1.l1':'Fasad, dam altı və xarici montaj işləri','p1.l2':'Zəmin şəraitinə uyğun seçim','p1.l3':'İcarə müddətində texniki dəstək',
    'p2.t':'Dar dəhliz və qapılar üçün','p2.d':'Keçidin məhdud olduğu binalarda qapı və dəhliz ölçüləri əvvəlcədən alınır; platforma buna görə seçilir ki, iş günü sahədə sürpriz olmasın.',
    'p2.l1':'Qapı və dəhliz ölçüsünə görə seçim','p2.l2':'Ofis, mağaza və anbar daxili işlər','p2.l3':'Əvvəlcədən sahə məlumatı ilə planlama',
    'p3.t':'Komanda və material yükü olan işlər','p3.d':'Platformada bir neçə nəfər və ya ağır material olacaqsa, tələb olunan yük tutumu nəzərə alınır və uyğun platforma təklif edilir.',
    'p3.l1':'Yük tutumuna görə seçim','p3.l2':'Montaj və sənaye işləri','p3.l3':'İşin müddətinə görə planlama',
    'tick.eyebrow':'İstifadə sahələri',
    'u1':'Tikinti işləri','u1s':'Tikinti sahəsi','u2':'Montaj','u2s':'Polad konstruksiya','u3':'Elektrik xətləri','u3s':'Kabel və panel','u4':'İşıqlandırma','u4s':'Tavan və armatur','u5':'Anbar və rəflər','u5s':'Logistika sahələri',
    'u6':'Fasad və şüşə','u6s':'Xarici səth işləri','u7':'Lövhə və reklam','u7s':'Quraşdırma və sökmə','u8':'Təmir və baxım','u8s':'Sənaye obyektləri','u9':'Boya və dekor','u9s':'Hündür divar və tavan','u10':'Ventilyasiya','u10s':'Kanal və kondisioner',
    'how.eyebrow':'İstanbul Lift necə işləyir','how.title':'Tək əlaqə nöqtəsi.<br>Başdan sona.',
    's1.t':'İşi təsvir edin','s1.d':'Sahə ünvanı, tarixlər və tələb olunan iş hündürlüyü. Nəyin lazım olduğundan əmin deyilsinizsə, görüləcək işi danışın, uyğun platformanı təklif edək.',
    's2.t':'Doğru platformanı seçək','s2.d':'Hündürlük, yük tutumu, zəminin vəziyyəti və keçid ölçüləri birlikdə qiymətləndirilir; işə uyğun platforma və qiymət təklifi hazırlanır.',
    's3.t':'Sahənizə çatdırılma','s3.d':'Platforma iş sahənizə gətirilir. İcarə müddətində problem yaranarsa, texniki dəstək bir zəng uzaqlığındadır.',
    's4.t':'İş bitəndə geri götürmə','s4.d':'İşiniz tamamlandıqda xəbər verin. Platformanı sahədən biz geri götürürük; sizə yalnız işinizi bitirmək qalır.',
    'band.eyebrow':'Çatdırılma daxildir','band.title':'Anbardan<br>sahənizə.','band.d':'Qayçı tipli platformalar bütün İstanbul üzrə iş sahənizə çatdırılır, iş bitəndə geri götürülür.',
    'intro.eyebrow':'İstanbul Lift · İstanbul','intro.title':'Hündürlükdə iş üçün qayçı tipli platforma icarəsi',
    'intro.p1':'İstanbul Lift Türkiyənin İstanbul şəhərində hündürlükdə aparılan işlər üçün qayçı tipli qaldırıcı platformaların icarəsi xidmətini təqdim edir. Tikinti, montaj, təmir və sənaye şirkətlərinə işlərinə uyğun platformanı təmin edir.',
    'intro.p2':'Müştərinin iş sahəsinin xüsusiyyətlərini, tələb olunan hündürlüyü, yük tutumunu, zəminin vəziyyətini və keçid ölçülərini nəzərə alaraq uyğun avadanlığın seçilməsinə kömək edirik.',
    'intro.p3':'Platformaların iş sahəsinə çatdırılması, icarə müddətində texniki dəstək və iş tamamlandıqdan sonra geri götürülməsi xidmətin tərkib hissəsidir.',
    'area.eyebrow':'Xidmət ərazisi','area.active':'Aktiv','area.desc':'Bütün İstanbul üzrə qayçı tipli platforma icarəsi','area.tap':'Rayonunuza toxunun, sorğu forması açılsın',
    'faq.eyebrow':'Qayçı tipli platforma icarəsi sualları','faq.title':'İcarədən əvvəl bilməli olduqlarınız.','faq.d':'Qiymət, hündürlük seçimi, çatdırılma və sahədə problem yaranarsa nə olacağı barədə aydın cavablar.','faq.ask':'WhatsApp-da soruşun',
    'q1':'Qiymət necə müəyyən edilir?','a1a':'Qiymət tələb olunan platformaya, icarə müddətinə və iş sahəsinin yerləşdiyi yerə görə müəyyən edilir. Formu doldurun və ya zəng edin, işinizə uyğun təklif hazırlayaq.','a1b':'Sorğu göndərmək qəti rezervasiya demək deyil; şərtlər təkliflə birlikdə dəqiqləşdirilir.',
    'q2':'Sorğunu göndərdikdən sonra nə olur?','a2':'Sorğunuzu nəzərdən keçirib sizinlə əlaqə saxlayırıq. Lazım olsa sahə, hündürlük və zəmin barədə bir neçə sual verir, sonra uyğun platforma və təklifi paylaşırıq.',
    'q3':'Mənə hansı hündürlükdə platforma lazımdır?','a3':'Çatmalı olduğunuz ən yüksək nöqtəni ölçün və bizə bildirin. İş hündürlüyü platformanın qalxdığı səviyyəyə əlavə olaraq insanın uzana bildiyi məsafəni də əhatə edir. Əmin deyilsinizsə, işi danışın, birlikdə hesablayaq.',
    'q4':'Zəmin və keçid ölçüləri niyə vacibdir?','a4':'Platformanın sahəyə girə bilməsi və təhlükəsiz işləməsi üçün qapı, dəhliz eni və zəminin quruluşu vacibdir. Bu məlumatları əvvəlcədən aldıqda iş günü sahədə sürpriz olmur.',
    'q5':'Çatdırılma və geri götürmə necə işləyir?','a5':'Platforma razılaşdırılmış tarixdə iş sahənizə gətirilir. İşiniz bitəndə xəbər verirsiniz, platformanı sahədən geri götürürük. Çatdırılma və geri götürmə xidmətin bir hissəsidir.',
    'q6':'Platforma sahədə nasaz olarsa nə olur?','a6':'İcarə müddətində texniki dəstək veririk. Problem olduqda bizə zəng edin; məsələni həll etmək üçün dərhal məşğul oluruq.',
    'q7':'Təklif üçün hansı məlumatlar lazımdır?','a7':'Sahə ünvanı, icarə tarixləri, tələb olunan iş hündürlüyü, qapalı və ya açıq məkan məlumatı və varsa keçid ölçüləri. Bilmədiyiniz hissələri boş saxlaya bilərsiniz.',
    'seo.title':'Qayçı tipli platforma icarəsi','chip1':'Qapalı məkan üçün platforma icarəsi','chip2':'Tikinti üçün platforma icarəsi','chip3':'Dar sahə üçün platforma icarəsi','chip4':'Avropa tərəfində platforma icarəsi','chip5':'Anadolu tərəfində platforma icarəsi','chip6':'Çatdırılma və geri götürmə',
    'split.eyebrow':'Hündürlükdə iş','split.title':'Yuxarı qalxın.<br>İşi bitirin.','split.d':'Bizə hündürlüyü, yükü və zəmini deyin; İstanbul Lift işə uyğun qayçı tipli platformanı seçsin.',
    'split.l1':'Hündürlük və yük tutumuna görə seçim','split.l2':'Qapalı və açıq məkan işləri üçün qiymətləndirmə','split.l3':'Çatdırılma, dəstək və geri götürmə daxildir','split.cta':'Platforma icarə et',
    'why.eyebrow':'Niyə İstanbul Lift?','why.title':'Platforma icarəsi, əziyyətsiz.',
    'w1.t':'İşə uyğun platforma.','w1.d':'Görüləcək işi danışın. Hündürlük, yük, zəmin və keçid ölçülərinə görə doğru platformanı birlikdə müəyyən edək.','w.more':'Platformalara baxın',
    'w2.t':'Sahəyə çatdırılma.','w2.d':'Platformanı iş sahənizə biz gətiririk. Daşınmanı ayrıca təşkil etməklə məşğul olmursunuz.',
    'w3.t':'İcarə boyu dəstək.','w3.d':'Sahədə problem olduqda bir zənglə bizə çatırsınız; komandanız işləməyə davam edir.',
    'w4.t':'İş bitəndə geri götürmə.','w4.d':'İşiniz bitdikdə xəbər verin, platformanı sahədən geri götürək. Siz növbəti işə keçin.',
    'w5.t':'Tək əlaqə nöqtəsi.','w5.d':'Seçimdən çatdırılmaya, dəstəkdən geri götürməyə qədər bütün prosesdə qarşınızda bir komanda var.',
    'w6.t':'Sürətli təklif.','w6.d':'Formu doldurun, WhatsApp-da yazın və ya zəng edin. Ehtiyacınızı dinləyib sizə xüsusi təklif hazırlayaq.',
    'hd.title':'Bir icarə. Tam xidmət.',
    'hd1.t':'Bizdən soruşun','hd1.d':'Nəyin lazım olduğundan əmin deyilsiniz? İşdən başlayın. Görüləcək işi danışın, sizə uyğun qayçı tipli platformanı təklif edək.',
    'hd1.l1':'İşi danışın, platforma təklifi alın','hd1.l2':'Çatdırılma tarixini birlikdə planlayın','hd1.l3':'Sahədəki problemləri dərhal bildirin',
    'hd2.t':'Kimlər üçün?','hd2.d':'Hündürlükdə iş tələb edən hər layihə üçün; xüsusilə bu sahələrdəki şirkətlərlə işləyirik.',
    'hd2.l1':'Tikinti şirkətləri','hd2.l2':'Montaj və quraşdırma komandaları','hd2.l3':'Təmir, baxım və sənaye şirkətləri',
    'foot.d':'İstanbulda hündürlükdə aparılan işlər üçün qayçı tipli platforma icarəsi. Seçim, çatdırılma, texniki dəstək və geri götürmə bir yerdən.',
    'foot.services':'Xidmətlər','foot.company':'Şirkət','foot.cta':'Növbəti işiniz.<br>Buradan başlayır.','foot.rights':'Bütün hüquqlar qorunur.','foot.tag':'Qayçı tipli platforma icarəsi · İstanbul'
  };

  /* ---------- ticker (sonsuz döngü için kopya) ---------- */
  const track = $('#track');
  track.innerHTML += track.innerHTML.replace(/<div class="titem">/g, '<div class="titem" aria-hidden="true">');

  /* ---------- dil değiştirme ---------- */
  const textEls = $$('[data-i18n]');
  textEls.forEach(el => { el.dataset.tr = el.innerHTML; });
  const phEls = $$('[data-i18n-ph]');
  phEls.forEach(el => { el.dataset.trPh = el.placeholder; });
  const lblEls = $$('[data-i18n-label]');
  lblEls.forEach(el => { el.dataset.trLbl = el.label; });
  let lang = 'tr';
  const setLang = (l) => {
    lang = l;
    document.documentElement.lang = l;
    textEls.forEach(el => { const k = el.dataset.i18n; el.innerHTML = (l === 'az' && AZ[k]) ? AZ[k] : el.dataset.tr; });
    phEls.forEach(el => { const k = el.dataset.i18nPh; el.placeholder = (l === 'az' && AZ[k]) ? AZ[k] : el.dataset.trPh; });
    lblEls.forEach(el => { const k = el.dataset.i18nLabel; el.label = (l === 'az' && AZ[k]) ? AZ[k] : el.dataset.trLbl; });
    $$('[data-lang]').forEach(b => b.classList.toggle('active', b.dataset.lang === l));
    try { localStorage.setItem('il-lang', l); } catch (e) {}
    buildDistricts();
    updateFills();
  };
  $$('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  /* ---------- header gölgesi ---------- */
  const top = $('#top');
  const onScrollHeader = () => top.classList.toggle('scrolled', scrollY > 8);

  /* ---------- mega menü ---------- */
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

  /* ---------- çekmece menü ---------- */
  const drawer = $('#drawer');
  const setDrawer = (open) => {
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  $('#burger').addEventListener('click', () => setDrawer(true));
  $$('[data-close]', drawer).forEach(el => el.addEventListener('click', () => setDrawer(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { setDrawer(false); closeMega(); } });

  /* ---------- hero başlık döngüsü ---------- */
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
    pauseBtn.setAttribute('aria-label', paused ? 'Başlık dönüşünü başlat' : 'Başlık dönüşünü durdur');
  };
  pauseBtn.addEventListener('click', () => { paused = !paused; syncPause(); run(); });
  syncPause(); run();

  /* ---------- ekipman sekmeleri ---------- */
  const tabs = $$('.tab'), panels = $$('.tab-panel');
  const showTab = (i) => {
    tabs.forEach((t, j) => { t.classList.toggle('active', i === j); t.setAttribute('aria-selected', String(i === j)); });
    panels.forEach((p, j) => p.classList.toggle('active', i === j));
  };
  tabs.forEach((t, i) => t.addEventListener('click', () => showTab(i)));
  $$('a[data-tab]').forEach(a => a.addEventListener('click', () => showTab(+a.dataset.tab)));

  /* ---------- ilçeler ---------- */
  const SIDES = {
    eu: ['Beşiktaş','Şişli','Beyoğlu','Fatih','Bakırköy','Başakşehir','Esenyurt','Beylikdüzü','Küçükçekmece','Kağıthane','Sarıyer','Eyüpsultan','Bağcılar','Avcılar','Zeytinburnu','Arnavutköy'],
    as: ['Kadıköy','Üsküdar','Ataşehir','Ümraniye','Maltepe','Kartal','Pendik','Tuzla','Çekmeköy','Sancaktepe','Beykoz','Sultanbeyli']
  };
  const regionSel = $('#f-region');
  function buildDistricts() {
    $$('.districts').forEach(box => {
      box.innerHTML = SIDES[box.dataset.side].map(d =>
        `<a href="#teklif" data-d="${d}">${d}<svg><use href="#i-ne"/></svg></a>`).join('');
    });
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('.districts a');
    if (!a) return;
    regionSel.value = a.dataset.d;
    setTimeout(() => $('#f-addr').focus({ preventScroll: true }), 600);
  });

  /* ---------- SSS akordeon ---------- */
  $$('.qa button').forEach(btn => btn.addEventListener('click', () => {
    const qa = btn.parentElement, open = !qa.classList.contains('open');
    qa.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  }));

  /* ---------- kaydırınca dolan başlıklar ---------- */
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

  /* ---------- görünürlük animasyonu ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: 0.15 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + 'ms'; io.observe(el); });

  /* ---------- teklif formu → WhatsApp ---------- */
  const today = new Date().toISOString().slice(0, 10);
  const [ds, de] = $$('#quoteForm input[type=date]');
  ds.min = today; de.min = today;
  ds.addEventListener('change', () => { de.min = ds.value || today; if (de.value && de.value < ds.value) de.value = ds.value; });
  $('#quoteForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const v = k => (f.get(k) || '').toString().trim();
    const az = lang === 'az';
    const L = az
      ? ['Salam, İstanbul Lift! Qiymət sorğusu:', 'Ad / Şirkət', 'Ünvan', 'Rayon', 'Tarixlər', 'İş hündürlüyü', 'Mühit']
      : ['Merhaba İstanbul Lift, platform kiralama teklifi istiyorum:', 'Ad / Firma', 'Adres', 'İlçe', 'Tarihler', 'Çalışma yüksekliği', 'Ortam'];
    const lines = [L[0]];
    if (v('name')) lines.push(`${L[1]}: ${v('name')}`);
    if (v('addr')) lines.push(`${L[2]}: ${v('addr')}`);
    if (v('region')) lines.push(`${L[3]}: ${v('region')}`);
    if (v('start') || v('end')) lines.push(`${L[4]}: ${v('start') || '?'} – ${v('end') || '?'}`);
    if (v('height')) lines.push(`${L[5]}: ${v('height')}`);
    if (v('env')) lines.push(`${L[6]}: ${v('env')}`);
    window.open(`https://wa.me/${PHONE_WA}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  });

  /* ---------- başlat ---------- */
  $('#year').textContent = new Date().getFullYear();
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { onScrollHeader(); updateFills(); ticking = false; });
  }, { passive: true });
  addEventListener('resize', updateFills);
  let saved = 'tr';
  try { saved = localStorage.getItem('il-lang') || 'tr'; } catch (e) {}
  setLang(saved);
  onScrollHeader();
})();
