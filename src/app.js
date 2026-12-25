const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const money = (v) => '$' + v.toLocaleString('en-US');
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };

// Mobile menu
const menu = $('.menu'), nav = $('#nav');
const setMenu = (open) => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });

// Hero slider: autoplay, arrows, tabs, swipe, keyboard, pause
$$('[data-slider]').forEach((root) => {
  const slides = $$('.slide', root), tabs = $$('[data-go]', root), pauseBtn = $('[data-pause]', root), DELAY = 6500;
  let now = 0, paused = still, held = false, elapsed = 0, last = performance.now(), x0 = null;
  const go = (i) => {
    now = (i + slides.length) % slides.length; elapsed = 0;
    slides.forEach((s, k) => { s.classList.toggle('on', k === now); s.inert = k !== now; });
    tabs.forEach((t, k) => { k === now ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current'); t.firstChild.style.transform = 'scaleX(0)'; });
  };
  const setPaused = (p) => { paused = p; root.classList.toggle('paused', p); pauseBtn.setAttribute('aria-label', p ? 'Play slides' : 'Pause slides'); };
  const tick = () => {
    const t = performance.now();
    if (!paused && !held && !document.hidden) { elapsed += Math.min(t - last, 1500); if (elapsed >= DELAY) go(now + 1); }
    last = t; tabs[now].firstChild.style.transform = `scaleX(${paused ? 1 : elapsed / DELAY})`;
  };
  tabs.forEach((t, i) => t.addEventListener('click', () => go(i)));
  $('[data-prev]', root).addEventListener('click', () => go(now - 1));
  $('[data-next]', root).addEventListener('click', () => go(now + 1));
  pauseBtn.addEventListener('click', () => setPaused(!paused));
  root.addEventListener('focusin', (e) => { held = e.target.matches(':focus-visible'); }); root.addEventListener('focusout', () => { held = false; });
  root.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') go(now - 1); if (e.key === 'ArrowRight') go(now + 1); });
  root.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  root.addEventListener('touchend', (e) => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) go(now + (d < 0 ? 1 : -1)); });
  setPaused(paused); setInterval(tick, 50);
  addEventListener('load', () => $$('.slide>img', root).forEach((i) => { i.loading = 'eager'; }));
});

// Gift picker
$$('[data-give]').forEach((card) => {
  const box = $('.amounts', card), means = $('.means', card), go = $('a.btn', card);
  let freq = 'monthly';
  const pick = (amount, text) => {
    $$('button', box).forEach((b) => b.setAttribute('aria-pressed', b.value === String(amount)));
    const label = money(amount) + (freq === 'monthly' ? ' a month' : '');
    means.replaceChildren(el('strong', { textContent: label }), ' ' + text + '.'); go.textContent = 'Donate ' + label;
  };
  const draw = () => {
    box.replaceChildren(...HF.gifts[freq].map(([a, t]) => el('button', { type: 'button', value: a, textContent: money(a), onclick: () => pick(a, t) })));
    pick(...HF.gifts[freq][freq === 'monthly' ? 2 : 1]);
  };
  $$('[data-freq]', card).forEach((b) => b.addEventListener('click', () => { freq = b.dataset.freq; $$('[data-freq]', card).forEach((x) => x.setAttribute('aria-pressed', x === b)); draw(); }));
  draw();
});

// Impact calculator, using the prices published by the charity
$$('[data-calc]').forEach((root) => {
  const steps = [25, 40, 100, 150, 300, 500, 1000, 1500, 2400], range = $('input', root), out = $('output', root), list = $('ul', root), go = $('a.btn', root);
  const items = [[40, 'month of food for a family', 'months of food for a family'], [150, 'cataract surgery', 'cataract surgeries'], [25, 'month of vocational training', 'months of vocational training'], [30, 'month towards an orphan’s education', 'months towards an orphan’s education'], [2400, 'hand pump refurbished', 'hand pumps refurbished']];
  const draw = () => {
    const a = steps[range.value]; out.textContent = money(a); go.textContent = 'Donate ' + money(a);
    range.setAttribute('aria-valuetext', money(a)); range.style.setProperty('--p', range.value / (steps.length - 1) * 100 + '%');
    list.replaceChildren(...items.map(([cost, one, many]) => { const k = Math.floor(a / cost); return el('li', { className: k ? '' : 'off' }, el('strong', { textContent: k || Math.round(a / cost * 100) + '%' }), k ? (k === 1 ? one : many) : `of one ${one}`); }));
  };
  range.addEventListener('input', draw); draw();
});

// Numbers count up the first time they are seen
if (!still && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => es.forEach(({ isIntersecting, target: t }) => {
    if (!isIntersecting) return; io.unobserve(t);
    const end = +t.dataset.count, t0 = performance.now(), finish = () => { t.textContent = end.toLocaleString('en-US') + t.dataset.suffix; };
    const step = (now) => { const p = Math.min((now - t0) / 1400, 1); if (p === 1) return finish(); t.textContent = Math.round(end * (1 - (1 - p) ** 3)).toLocaleString('en-US'); requestAnimationFrame(step); };
    requestAnimationFrame(step); setTimeout(finish, 1700);
  }), { threshold: .4 });
  $$('[data-count]').forEach((t) => io.observe(t));
}

// Stories: filter and scroll
$$('[data-stories]').forEach((root) => {
  const rail = $('.rail', root), cards = $$('.story', root);
  $$('[data-filter]', root).forEach((b) => b.addEventListener('click', () => {
    $$('[data-filter]', root).forEach((x) => x.setAttribute('aria-pressed', x === b));
    cards.forEach((c) => { c.hidden = b.dataset.filter !== 'All' && c.dataset.tag !== b.dataset.filter; }); rail?.scrollTo({ left: 0 });
  }));
  if (rail) for (const [s, d] of [['[data-prev]', -1], ['[data-next]', 1]]) $(s, root).addEventListener('click', () => rail.scrollBy({ left: d * rail.clientWidth * .7, behavior: still ? 'auto' : 'smooth' }));
});

// Sharing
const shareTo = async (to, text, btn) => {
  const url = location.origin + location.pathname, u = encodeURIComponent(url), t = encodeURIComponent(text);
  if (to === 'copy') { try { await navigator.clipboard.writeText(url); btn.textContent = 'Link copied'; } catch { btn.textContent = 'Couldn’t copy'; } setTimeout(() => { btn.textContent = 'Copy link'; }, 2500); return; }
  open({ whatsapp: `https://wa.me/?text=${t}%20${u}`, facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}`, x: `https://twitter.com/intent/tweet?text=${t}&url=${u}` }[to], '_blank', 'noopener');
};
document.addEventListener('click', (e) => { const b = e.target.closest('[data-to]'); if (b) shareTo(b.dataset.to, b.closest('[data-share]').dataset.text, b); });

// Map tabs: pins and lines follow the open place
$$('[data-tabs]').forEach((root) => {
  const tabs = $$('[role=tab]', root), panels = $$('[role=tabpanel]', root), marks = $$('[data-k]', root);
  const go = (i, focus) => {
    const k = (i + tabs.length) % tabs.length;
    tabs.forEach((t, n) => { t.setAttribute('aria-selected', n === k); t.tabIndex = n === k ? 0 : -1; panels[n].hidden = n !== k; });
    marks.forEach((m) => m.classList.toggle('on', +m.dataset.k === k)); if (focus) tabs[k].focus();
  };
  tabs.forEach((t, i) => { t.addEventListener('click', () => go(i)); t.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(i + 1, true); if (e.key === 'ArrowLeft') go(i - 1, true); }); });
  marks.forEach((m) => m.addEventListener('click', () => go(+m.dataset.k)));
});

// Lines fly out from Virginia the first time the map is seen
$$('[data-lands] .map').forEach((m) => {
  if (still || !('IntersectionObserver' in window)) return m.classList.add('seen');
  new IntersectionObserver((es, io) => { if (es.some((e) => e.isIntersecting)) { m.classList.add('seen'); io.disconnect(); } }, { threshold: .3 }).observe(m);
});

// Photo gallery: rows drift until paused; a photo opens full size
$$('[data-gallery]').forEach((root) => {
  const box = $('dialog', root), pic = $('img', box), cap = $('p', box), link = $('a', box), hold = $('.hold', root), items = $$('.shot:not([aria-hidden])', root).sort((p, q) => p.dataset.n - q.dataset.n);
  let now = 0;
  const show = (n) => {
    now = (n + items.length) % items.length; const d = items[now].dataset;
    pic.style.backgroundImage = `url(${$('img', items[now]).currentSrc})`; pic.src = d.full; pic.alt = d.text; cap.textContent = d.text; link.textContent = d.program; link.href = d.toProgram;
  };
  root.addEventListener('click', (e) => { const s = e.target.closest('.shot'); if (s) { show(+s.dataset.n); box.showModal(); } });
  $('.bp', box).addEventListener('click', () => show(now - 1)); $('.bn', box).addEventListener('click', () => show(now + 1)); $('.bx', box).addEventListener('click', () => box.close());
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  box.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(now - 1); if (e.key === 'ArrowRight') show(now + 1); });
  hold.addEventListener('click', () => { const p = root.classList.toggle('held'); hold.setAttribute('aria-pressed', p); hold.textContent = p ? 'Play' : 'Pause'; });
  if ('IntersectionObserver' in window) new IntersectionObserver((es, io) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); $$('.shot img', root).forEach((i) => { i.loading = 'eager'; }); } }, { rootMargin: '600px' }).observe(root);
});

// Event countdown; past events remove themselves
$$('[data-event]').forEach((s) => {
  const day = (d) => new Date(d + 'T00:00:00'), days = Math.ceil((day(s.dataset.start) - new Date()) / 864e5);
  if (day(s.dataset.end) <= new Date()) return s.remove();
  $('.left', s).textContent = days > 1 ? `Starts in ${days} days` : days === 1 ? 'Starts tomorrow' : 'Happening now';
});

// No server yet: forms open a pre-filled email. Swap for a form endpoint when one exists.
$$('[data-mail]').forEach((f) => f.addEventListener('submit', (e) => {
  e.preventDefault();
  const body = [...new FormData(f)].filter(([, v]) => v).map(([k, v]) => k + ': ' + v).join('\n');
  location.href = 'mailto:info@humanityfirstusa.org?subject=' + encodeURIComponent(f.dataset.subject) + '&body=' + encodeURIComponent(body);
  $('[role=status]', f).textContent = 'Your email app should now be open. If it isn’t, write to info@humanityfirstusa.org.';
}));
