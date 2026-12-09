/* =========================================================
   HAPEXE — interactions
   Everything here is an enhancement: the page is complete without it.
   ========================================================= */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const fmt = n => Math.round(n).toLocaleString('en-US');
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function countTo(el, to, { from = 0, duration = 1200, prefix = '', suffix = '' } = {}) {
    if (reduced) { el.textContent = prefix + fmt(to) + suffix; return; }
    const start = performance.now();
    cancelAnimationFrame(el._raf);
    const tick = now => {
      const p = clamp((now - start) / duration, 0, 1);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + fmt(from + (to - from) * e) + suffix;
      if (p < 1) el._raf = requestAnimationFrame(tick);
    };
    el._raf = requestAnimationFrame(tick);
  }

  /* ---------- Theme (light / dark) ---------- */
  const themeBtn = $('#themeToggle');
  const syncThemeLabel = () => {
    const dark = root.getAttribute('data-theme') === 'dark';
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  };
  const setTheme = (t, save) => {
    root.setAttribute('data-theme', t);
    if (save) { try { localStorage.setItem('hapexe-theme', t); } catch (e) {} }
    syncThemeLabel();
  };
  themeBtn.addEventListener('click', () => setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true));
  // Follow the system setting live, unless the visitor picked a theme themselves
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', e => {
    let saved = null; try { saved = localStorage.getItem('hapexe-theme'); } catch (err) {}
    if (!saved) setTheme(e.matches ? 'dark' : 'light', false);
  });
  syncThemeLabel();

  // Show the right modifier key name for the visitor's computer
  const isMac = /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);
  $$('[data-mod]').forEach(k => (k.textContent = isMac ? 'Cmd' : 'Ctrl'));

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    io.unobserve(e.target);
  }), { threshold: 0.12 });
  $$('.reveal').forEach(el => io.observe(el));

  /* ---------- Header ---------- */
  const header = $('#header');
  const onScrollHeader = () => header.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  const burger = $('#burger'), mobileNav = $('#mobileNav');
  const setMenu = open => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileNav.classList.toggle('is-open', open);
  };
  burger.addEventListener('click', () => setMenu(!mobileNav.classList.contains('is-open')));
  $$('a', mobileNav).forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------- Studio request bar ---------- */
  const stage = $('#paletteStage'), palette = $('#palette');
  const input = $('#paletteInput'), list = $('#paletteList'), empty = $('#paletteEmpty');
  const status = $('#paletteStatus'), foot = $('.palette__foot');
  const items = $$('.palette__item', list);
  let visible = items.slice(), active = 0, userTookOver = false, paletteInView = false;

  const setActive = i => {
    if (!visible.length) return;
    active = (i + visible.length) % visible.length;
    items.forEach(li => { li.classList.remove('is-active'); li.setAttribute('aria-selected', 'false'); });
    const el = visible[active];
    el.classList.add('is-active'); el.setAttribute('aria-selected', 'true');
    // keep the active row in view inside the list only (never scroll the page)
    if (el.offsetTop < list.scrollTop) list.scrollTop = el.offsetTop;
    else if (el.offsetTop + el.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = el.offsetTop + el.offsetHeight - list.clientHeight;
  };
  // extra search words per category, so "shop", "tiktok" or "google" still find the right requests
  const KEYWORDS = {
    'social media': 'instagram tiktok facebook linkedin post posts content calendar stories',
    'branding': 'brand logo identity design graphic packaging print guidelines',
    'video': 'video reel reels tiktok youtube shorts edit editing captions',
    'website': 'web website site landing page webflow wordpress seo speed',
    'e-commerce': 'ecommerce shop store shopify woocommerce products cart checkout',
    'advertising': 'ads ad meta google tiktok campaign paid marketing report'
  };
  items.forEach(li => {
    const cat = ($('.palette__cat', li) || {}).textContent || '';
    li._search = (li.textContent + ' ' + (KEYWORDS[cat.trim().toLowerCase()] || '')).toLowerCase();
  });
  const filter = () => {
    const q = input.value.trim().toLowerCase();
    visible = items.filter(li => {
      const hit = !q || li._search.includes(q);
      li.hidden = !hit; return hit;
    });
    empty.hidden = visible.length > 0;
    list.scrollTop = 0;
    setActive(0);
  };
  const submit = () => {
    const q = input.value.trim();
    let msg;
    if (visible.length) {
      const li = visible[active];
      msg = `Added to your board: ${$('.palette__title', li).textContent} · ready in about ${$('.palette__type', li).textContent}`;
    } else if (q) {
      msg = `Custom request added: "${q}"`;
    } else return;
    status.textContent = msg;
    foot.classList.add('is-done');
    clearTimeout(submit._t);
    submit._t = setTimeout(() => { status.textContent = 'HAPEXE Studio'; foot.classList.remove('is-done'); }, 3200);
  };
  const takeOver = () => { userTookOver = true; };

  input.addEventListener('input', () => { takeOver(); filter(); });
  input.addEventListener('focus', takeOver);
  input.addEventListener('keydown', e => {
    takeOver();
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
    else if (e.key === 'Enter') { e.preventDefault(); submit(); }
    else if (e.key === 'Escape') { input.value = ''; filter(); input.blur(); }
  });
  items.forEach(li => {
    li.addEventListener('mousemove', () => { const i = visible.indexOf(li); if (i !== active) setActive(i); });
    li.addEventListener('click', () => { takeOver(); setActive(visible.indexOf(li)); submit(); });
  });
  palette.addEventListener('pointerdown', takeOver);

  const openPalette = () => {
    takeOver();
    stage.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    setTimeout(() => input.focus({ preventScroll: true }), reduced ? 0 : 450);
  };
  $('#openPalette').addEventListener('click', openPalette);
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); }
  });

  // Self-running demo: types a few requests until the visitor takes over
  async function demo() {
    const queries = ['landing page', 'reel', 'logo', 'ad campaign'];
    for (let n = 0; !userTookOver; n++) {
      if (!paletteInView || document.hidden) { await sleep(400); continue; }
      const q = queries[n % queries.length];
      for (let i = 1; i <= q.length && !userTookOver; i++) { input.value = q.slice(0, i); filter(); await sleep(75); }
      if (userTookOver) break;
      await sleep(650); if (userTookOver) break;
      submit();
      await sleep(2000); if (userTookOver) break;
      input.value = ''; filter();
      await sleep(900);
    }
  }
  if (!reduced) demo();

  // 3D: the bar tilts flat as it scrolls into view, then follows the pointer slightly
  const tilt = { rx: 16, ry: 0, s: .94, y: 40, trx: 0, try_: 0, ts: 1, ty: 0, mx: 0, my: 0 };
  let tiltRunning = false;
  const studio = $('#studio');
  if (finePointer) {
    studio.addEventListener('mousemove', e => {
      const r = stage.getBoundingClientRect();
      tilt.mx = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1, 1);
      tilt.my = clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2), -1, 1);
    });
    studio.addEventListener('mouseleave', () => { tilt.mx = 0; tilt.my = 0; });
  }
  const tiltLoop = () => {
    const r = stage.getBoundingClientRect();
    const p = clamp((innerHeight - r.top) / (innerHeight * 0.75), 0, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    tilt.trx = (1 - ease) * 16 - tilt.my * 3;
    tilt.try_ = tilt.mx * 4;
    tilt.ts = .94 + .06 * ease;
    tilt.ty = (1 - ease) * 40;
    tilt.rx = lerp(tilt.rx, tilt.trx, .12);
    tilt.ry = lerp(tilt.ry, tilt.try_, .12);
    tilt.s = lerp(tilt.s, tilt.ts, .12);
    tilt.y = lerp(tilt.y, tilt.ty, .12);
    palette.style.transform = `translate3d(0, ${tilt.y.toFixed(2)}px, 0) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale(${tilt.s.toFixed(4)})`;
    if (paletteInView) requestAnimationFrame(tiltLoop); else tiltRunning = false;
  };
  new IntersectionObserver(([e]) => {
    paletteInView = e.isIntersecting;
    if (paletteInView && !reduced && !tiltRunning) { tiltRunning = true; requestAnimationFrame(tiltLoop); }
  }, { threshold: 0 }).observe(stage);

  /* ---------- Request board (example, moves on its own) ---------- */
  const TASKS = [
    { t: 'Holiday promo reel, 30s', tag: 'Video', img: 'video-suite' },
    { t: 'Instagram carousel: winter blend', tag: 'Social', img: 'social-apps' },
    { t: 'Packaging label update', tag: 'Branding', img: 'brand-sketch' },
    { t: 'Black Friday landing page', tag: 'Website', img: 'web-code' },
    { t: 'Retargeting ad set', tag: 'Advertising', img: 'ads-digital' },
    { t: 'Gift card checkout flow', tag: 'E-commerce', img: 'shop-card' },
    { t: 'TikTok hook variations', tag: 'Video', img: 'video-timeline' },
  ];
  const lists = $$('#cols .col__list');
  const counts = $$('#cols h4 b');
  const statusText = $('#toastText');
  const makeCard = task => {
    const el = document.createElement('div');
    el.className = 'kcard';
    el.innerHTML = `<div class="kcard__img"><img src="assets/img/${task.img}.jpg" alt="" loading="lazy"></div>
      <span class="kcard__tag">${task.tag}</span><div class="kcard__t">${task.t}</div><div class="kcard__bar"><i></i></div>`;
    el._title = task.t;
    return el;
  };
  const pool = TASKS.map(makeCard);
  const waiting = [pool.pop()];
  [[0, 1], [2, 3], [4, 5]].forEach((ids, col) => ids.forEach(id => lists[col].appendChild(pool[id])));
  const setProgress = () => $$('.kcard', lists[1]).forEach(c => c.style.setProperty('--p', `${30 + Math.random() * 55}%`));
  setProgress();

  function flipMove(mutate) {
    const colsEl = $('#cols');
    const first = new Map($$('.kcard', colsEl).map(c => [c, c.getBoundingClientRect()]));
    mutate();
    $$('.kcard', colsEl).forEach(c => {
      const a = first.get(c), b = c.getBoundingClientRect();
      if (!a) { c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 }); return; }
      const dx = a.left - b.left, dy = a.top - b.top;
      if (dx || dy) c.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.65,0,.35,1)' });
    });
  }
  function boardTick() {
    let delivered;
    flipMove(() => {
      delivered = lists[1].firstElementChild;
      lists[2].prepend(delivered);
      lists[1].appendChild(lists[0].firstElementChild);
      const old = lists[2].lastElementChild;
      old.remove(); waiting.push(old);
      lists[0].appendChild(waiting.shift());
    });
    counts.forEach((b, i) => (b.textContent = lists[i].children.length));
    setTimeout(setProgress, 50);
    statusText.textContent = 'Delivered just now: ' + delivered._title;
  }
  let boardTimer = null;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !reduced) { if (!boardTimer) boardTimer = setInterval(() => !document.hidden && boardTick(), 3200); }
    else { clearInterval(boardTimer); boardTimer = null; }
  }, { threshold: 0.3 }).observe($('#board'));

  const steps = $$('#steps .step');
  let si = 0, stepTimer;
  const setStep = i => { si = i; steps.forEach((s, j) => s.classList.toggle('is-active', j === i)); };
  const runSteps = () => { clearInterval(stepTimer); if (!reduced) stepTimer = setInterval(() => setStep((si + 1) % steps.length), 3500); };
  steps.forEach((s, i) => {
    s.addEventListener('mouseenter', () => { clearInterval(stepTimer); setStep(i); });
    s.addEventListener('mouseleave', runSteps);
  });
  runSteps();

  /* ---------- Work: horizontal scroll on desktop ---------- */
  const work = $('#work'), track = $('#workTrack'), wProg = $('#workProgress');
  const desktop = window.matchMedia('(min-width: 901px)');
  let maxX = 0;
  const headerH = () => header.offsetHeight;
  function onWorkScroll() {
    if (!desktop.matches) return;
    const range = work.offsetHeight - (innerHeight - headerH());
    const p = clamp((scrollY + headerH() - work.offsetTop) / (range || 1), 0, 1);
    track.style.transform = `translate3d(${-p * maxX}px, 0, 0)`;
    wProg.style.width = p * 100 + '%';
  }
  function sizeWork() {
    if (!desktop.matches) { work.style.height = ''; track.style.transform = ''; return; }
    maxX = Math.max(0, track.scrollWidth - innerWidth);
    work.style.height = `${innerHeight - headerH() + maxX}px`;
    onWorkScroll();
  }
  addEventListener('scroll', onWorkScroll, { passive: true });
  addEventListener('resize', sizeWork);
  addEventListener('load', sizeWork);
  sizeWork();

  /* ---------- Pricing ---------- */
  const bBtns = $$('#billing button');
  bBtns.forEach(btn => btn.addEventListener('click', () => {
    bBtns.forEach(b => { b.classList.toggle('is-on', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
    const period = btn.dataset.period;
    $$('.plan .amt').forEach(a => {
      const from = +a.textContent.replace(/[$,]/g, '');
      countTo(a, +a.dataset[period], { from, duration: 500, prefix: '$' });
    });
  }));

  const total = $('#buildTotal'), saving = $('#buildSaving');
  let lastTotal = 0;
  $$('#chips .chip').forEach(chip => chip.addEventListener('click', () => {
    chip.setAttribute('aria-pressed', String(chip.getAttribute('aria-pressed') !== 'true'));
    const on = $$('#chips .chip[aria-pressed="true"]');
    const sum = on.reduce((s, c) => s + +c.dataset.price, 0);
    const n = on.length;
    const disc = n >= 5 ? 0.15 : n >= 3 ? 0.10 : n === 2 ? 0.05 : 0;
    const final = Math.round(sum * (1 - disc) / 10) * 10;
    countTo(total, final, { from: lastTotal, duration: 400 });
    lastTotal = final;
    saving.textContent = !n ? 'Select at least one service'
      : disc ? `Includes ${disc * 100}% bundle discount (you save $${fmt(sum - final)} a month)`
      : 'Add one more service to save 5%';
  }));

  /* ---------- FAQ ---------- */
  const accItems = $$('#faqAcc .acc__item');
  accItems.forEach(item => {
    const q = $('.acc__q', item);
    q.addEventListener('click', () => {
      const open = !item.classList.contains('is-open');
      accItems.forEach(o => { o.classList.remove('is-open'); $('.acc__q', o).setAttribute('aria-expanded', 'false'); });
      item.classList.toggle('is-open', open);
      q.setAttribute('aria-expanded', String(open));
    });
  });

  /* ---------- Contact form ---------- */
  $$('#formChips .chip').forEach(c => c.addEventListener('click', () =>
    c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true'))));
  const range = $('#fBudget'), out = $('#budgetOut');
  const syncRange = () => { out.textContent = '$' + fmt(+range.value) + (+range.value >= +range.max ? '+' : ''); };
  range.addEventListener('input', syncRange); syncRange();

  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#fName'), email = $('#fEmail'), err = $('#formError');
    const okName = name.value.trim().length > 1;
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
    name.closest('.field').classList.toggle('is-error', !okName);
    email.closest('.field').classList.toggle('is-error', !okEmail);
    if (!okName || !okEmail) {
      err.textContent = !okName ? 'Please enter your name.' : 'Please enter a valid email address.';
      (!okName ? name : email).focus();
      return;
    }
    err.textContent = '';
    $('#formFields').hidden = true;
    $('#formDone').hidden = false;
  });

  $('#year').textContent = new Date().getFullYear();
  window.__siteReady = true;
})();
