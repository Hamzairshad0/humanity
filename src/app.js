const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const money = (v) => '$' + v.toLocaleString('en-US');

// Mobile menu
const menu = $('.menu'), nav = $('#nav');
const setMenu = (open) => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });

// Hero slider: autoplay, arrows, dots, swipe, pause
$$('[data-slider]').forEach((root) => {
  const slides = $$('.slide', root), dots = $$('[data-go]', root), pause = $('[data-pause]', root);
  let now = 0, paused = still, held = false, timer, x0 = null;
  const wait = () => { clearTimeout(timer); if (!paused && !held && !document.hidden) timer = setTimeout(() => go(now + 1), 6500); };
  const go = (i) => {
    root.classList.add('moved');
    now = (i + slides.length) % slides.length;
    slides.forEach((s, k) => { s.classList.toggle('on', k === now); s.inert = k !== now; });
    dots.forEach((d, k) => k === now ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'));
    wait();
  };
  const label = () => { pause.textContent = paused ? 'Play' : 'Pause'; };
  $('[data-prev]', root).addEventListener('click', () => go(now - 1));
  $('[data-next]', root).addEventListener('click', () => go(now + 1));
  dots.forEach((d, k) => d.addEventListener('click', () => go(k)));
  pause.addEventListener('click', () => { paused = !paused; label(); wait(); });
  root.addEventListener('focusin', (e) => { held = e.target.matches(':focus-visible'); wait(); });
  root.addEventListener('focusout', () => { held = false; wait(); });
  root.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  addEventListener('pointerup', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 50) go(now + (e.clientX < x0 ? 1 : -1)); x0 = null; });
  addEventListener('pointercancel', () => { x0 = null; });
  root.addEventListener('dragstart', (e) => e.preventDefault());
  document.addEventListener('visibilitychange', wait);
  label(); wait();
});

// Sideways card rows
$$('[data-rail]').forEach((root) => {
  const rail = $('.rail', root), prev = $('[data-prev]', root), next = $('[data-next]', root);
  const step = (d) => rail.scrollBy({ left: d * (rail.children[1].offsetLeft - rail.children[0].offsetLeft), behavior: still ? 'auto' : 'smooth' });
  const ends = () => { prev.disabled = rail.scrollLeft < 8; next.disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 8; };
  prev.addEventListener('click', () => step(-1)); next.addEventListener('click', () => step(1));
  rail.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); ends();
});

// Gift picker: photo and sentence follow the amount
$$('[data-give]').forEach((root) => {
  const box = $('.amounts', root), means = $('.means', root), pic = $('.gpic img', root), link = $('.gform .btn', root);
  let freq = 'monthly', want = '';
  pic.removeAttribute('srcset'); pic.style.backgroundImage = '';
  const pick = (v, text) => {
    $$('button', box).forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === String(v)));
    means.textContent = `${money(v)}${freq === 'monthly' ? ' a month' : ''} ${text}`;
    link.textContent = `Donate ${money(v)}${freq === 'monthly' ? ' a month' : ''}`;
    const url = want = HF.photos[v], load = new Image();
    load.onload = () => { if (want !== url) return; pic.classList.add('out'); setTimeout(() => { if (want === url) { pic.src = url; pic.classList.remove('out'); } }, still ? 0 : 300); };
    load.src = url;
  };
  const draw = () => {
    box.replaceChildren(...HF.gifts[freq].map(([v, text]) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.v = v; b.textContent = money(v); b.addEventListener('click', () => pick(v, text)); return b; }));
    pick(...HF.gifts[freq].find(([v]) => v === (freq === 'monthly' ? 40 : 150)));
  };
  $$('[data-freq]', root).forEach((b) => b.addEventListener('click', () => { freq = b.dataset.freq; $$('[data-freq]', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); draw(); }));
  draw();
});

// Numbers count up and blocks rise when they come into view
if (!still) {
  const run = (e) => {
    const end = +e.dataset.count, t0 = performance.now();
    const tick = (t) => { const k = Math.min(1, Math.max(0, t - t0) / 1600); e.textContent = Math.round(end * (1 - (1 - k) ** 4)).toLocaleString('en-US') + e.dataset.suffix; if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  const seen = new IntersectionObserver((list) => list.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    seen.unobserve(target);
    target.dataset.count ? run(target) : target.classList.remove('wait');
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('[data-count]').forEach((e) => seen.observe(e));
  $$('.rv').forEach((e) => { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add('wait'); seen.observe(e); } });
}

// Story filter
$$('[data-stories]').forEach((root) => $$('[data-filter]', root).forEach((b) => b.addEventListener('click', () => {
  $$('[data-filter]', root).forEach((x) => x.setAttribute('aria-pressed', x === b));
  $$('[data-tag]', root).forEach((s) => { s.hidden = b.dataset.filter !== 'All' && s.dataset.tag !== b.dataset.filter; });
})));

// Mission countdown; the block goes away once the mission is over
$$('[data-event]').forEach((root) => {
  const start = new Date(`${root.dataset.start}T00:00`), end = new Date(`${root.dataset.end}T00:00`), clock = $('.clock', root), out = $$('strong', clock);
  if (Date.now() >= end) { root.hidden = true; return; }
  const tick = () => {
    const s = Math.floor((start - Date.now()) / 1000);
    if (s <= 0) { clock.hidden = true; clearInterval(id); return; }
    [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach((v, i) => { out[i].textContent = v; });
  };
  const id = setInterval(tick, 1000); tick();
});

// Share links
$$('[data-share]').forEach((root) => root.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-to]'); if (!b) return;
  const url = location.href, text = root.dataset.text, q = encodeURIComponent;
  if (b.dataset.to === 'copy') { try { await navigator.clipboard.writeText(url); b.textContent = 'Copied'; } catch { b.textContent = 'Could not copy'; } setTimeout(() => { b.textContent = 'Copy link'; }, 2000); return; }
  open({ whatsapp: `https://wa.me/?text=${q(`${text} ${url}`)}`, facebook: `https://www.facebook.com/sharer/sharer.php?u=${q(url)}`, x: `https://twitter.com/intent/tweet?text=${q(text)}&url=${q(url)}` }[b.dataset.to], '_blank', 'noopener');
}));

// Forms open a ready-written email
$$('[data-mail]').forEach((form) => form.addEventListener('submit', (e) => {
  e.preventDefault();
  const body = [...new FormData(form)].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
  location.href = `mailto:info@humanityfirstusa.org?subject=${encodeURIComponent(form.dataset.subject)}&body=${encodeURIComponent(body)}`;
  $('[role=status]', form).textContent = 'Your email app should open now. If it doesn’t, write to info@humanityfirstusa.org.';
}));
