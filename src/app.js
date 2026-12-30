const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Mobile menu
const menu = $('.menu'), nav = $('#nav');
const setMenu = (open) => { nav.classList.toggle('open', open); $('.top').classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });

// Header: see-through over the top photo, white once the photo has scrolled past
const over = $('.over') && $('.hero, .banner');
if (over) {
  const top = $('.top'), words = $$('.say > *, .bars, .arrows button, .banner > .wrap > *'), cards = $('.trio');
  const draw = () => {
    const h = top.offsetHeight, end = (cards || over).getBoundingClientRect(), line = top.getBoundingClientRect().top + h;
    top.classList.toggle('solid', (cards ? end.top : end.bottom) <= line);
    // the headline and buttons fade out before they reach the menu, so text never sits on text
    words.forEach((el) => { const gap = el.getBoundingClientRect().top - line; el.style.opacity = gap >= 50 ? '' : Math.max(0, gap / 50).toFixed(2); });
  };
  addEventListener('scroll', draw, { passive: true }); addEventListener('resize', draw); draw();
}

// Dropdowns: open on hover on a computer, or with the arrow button
const items = $$('.item', nav).filter((x) => $('.car', x));
const openItem = (it) => items.forEach((x) => { const on = x === it && !x.classList.contains('open'); x.classList.toggle('open', on); $('.car', x).setAttribute('aria-expanded', on); });
items.forEach((x) => {
  $('.car', x).addEventListener('click', () => openItem(x));
  x.addEventListener('focusout', (e) => { if (x.classList.contains('open') && e.relatedTarget && !x.contains(e.relatedTarget)) openItem(null); });
});
document.addEventListener('click', (e) => { if (!e.target.closest('.item')) openItem(null); });
addEventListener('keydown', (e) => { const x = e.key === 'Escape' && items.find((y) => y.classList.contains('open')); if (x) { openItem(null); $('.car', x).focus(); } });

// Get Involved tabs; links such as /get-involved#partner open the right form
const ways = $('[data-ways]');
if (ways) {
  const tabs = $$('[role=tab]', ways), panels = $$('.way', ways);
  const show = (id, focus) => tabs.forEach((t, i) => { const on = panels[i].id === id; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; panels[i].hidden = !on; if (on) { if (focus) t.focus(); } });
  const fromHash = () => { const id = location.hash.slice(1); if (panels.some((p) => p.id === id)) { show(id); ways.scrollIntoView(); return true; } };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => { show(panels[i].id); history.replaceState(null, '', `#${panels[i].id}`); });
    t.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); show(panels[(i + d + tabs.length) % tabs.length].id, true); } });
  });
  addEventListener('hashchange', fromHash);
  if (!fromHash()) { show(panels[0].id); }
}

// Preselect a topic or fund from the link, e.g. /donate?fund=education
const query = new URLSearchParams(location.search);
['topic', 'fund'].forEach((k) => { const s = $(`select[name=${k}]`), o = s && [...s.options].find((x) => x.value === query.get(k)); if (o) s.value = o.value; });

// Forms: check required fields, then say plainly that nothing is sent until a form service is connected
$$('[data-form]').forEach((form) => {
  const out = $('.result', form), say = (t, bad) => { out.textContent = t; out.classList.toggle('bad', !!bad); };
  form.addEventListener('input', (e) => { if (e.target.validity.valid) e.target.removeAttribute('aria-invalid'); });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (form.elements.website.value) return; // spam trap
    const wrong = [...form.elements].filter((x) => x.willValidate && !x.validity.valid);
    [...form.elements].forEach((x) => x.removeAttribute('aria-invalid'));
    if (wrong.length) { wrong.forEach((x) => x.setAttribute('aria-invalid', 'true')); say(wrong[0].type === 'checkbox' ? 'Please tick the box to agree.' : wrong[0].validity.typeMismatch ? 'Please check the email address.' : 'Please fill in the highlighted fields.', true); wrong[0].focus(); return; }
    const cv = form.elements.cv?.files[0];
    if (cv && cv.size > 5 * 1024 * 1024) { say('That file is over 5 MB. Please choose a smaller one.', true); return; }
    say('This is a design preview, so nothing was sent. The form will work once the site is connected.');
  });
});

// Donation form. Stripe Checkout takes over from the button once the client's account is connected
const give = $('[data-give]');
if (give) {
  const f = give.elements, btn = $('.btn', give), out = $('.result', give);
  const amount = () => f.custom.value.trim() ? Number(f.custom.value.replace(/[$,\s]/g, '')) : Number(f.amount.value);
  const valid = (v) => Number.isFinite(v) && v >= 1 && Math.round(v * 100) === +(v * 100).toFixed(6);
  const fund = () => { const o = f.fund.selectedOptions[0]; $('[data-fundnote]', give).textContent = o.dataset.note; $$('[data-pic]').forEach((x) => { x.hidden = x.dataset.pic !== o.value; }); };
  const draw = () => { const v = amount(); btn.textContent = valid(v) ? `Donate $${v.toLocaleString('en-US', { minimumFractionDigits: v % 1 ? 2 : 0 })}${f.freq.value === 'monthly' ? ' a month' : ''}` : 'Donate'; out.textContent = ''; f.custom.removeAttribute('aria-invalid'); };
  f.custom.addEventListener('input', () => { $$('[name=amount]', give).forEach((r) => { r.checked = false; }); if (!f.custom.value.trim()) $$('[name=amount]', give)[1].checked = true; draw(); });
  give.addEventListener('change', (e) => { if (e.target.name === 'amount') f.custom.value = ''; if (e.target.name === 'fund') fund(); if (e.target.name !== 'custom') draw(); });
  give.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = valid(amount()); out.classList.toggle('bad', !ok);
    if (!ok) { f.custom.setAttribute('aria-invalid', 'true'); f.custom.focus(); }
    out.textContent = ok ? 'Donations aren’t open yet. Secure checkout will start here once Humanity Accord’s Stripe account is connected.' : 'Please enter an amount of $1 or more.';
  });
  // Choices carried over from the "Give today" bar, e.g. /donate?freq=monthly&amount=100
  ['freq', 'amount'].forEach((k) => $$(`[name=${k}]`, give).forEach((r) => { if (r.value === query.get(k)) r.checked = true; }));
  draw(); fund();
}

// Filter on Stories & Impact
$$('[data-kinds]').forEach((root) => $$('[data-show]', root).forEach((b) => b.addEventListener('click', () => {
  $$('[data-show]', root).forEach((x) => x.setAttribute('aria-pressed', x === b));
  $$('[data-kind]', root).forEach((c) => { c.hidden = b.dataset.show !== 'All' && c.dataset.kind !== b.dataset.show; });
})));

// Home slider: photo and words change together. The bar under the current slide is the timer (7 seconds, in style.css)
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const reel = $('[data-reel]');
if (reel) {
  const pics = $$('figure', reel), sets = [pics, $$('.say', reel), $$('[data-bar]', reel)], pause = $('[data-pause]', reel); let now = 0;
  const wrap = (n) => (n + pics.length) % pics.length;
  const ready = (n) => { const f = pics[wrap(n)], im = $('img', f); f.hidden = false; im.loading = 'eager'; return im; }; // start downloading a photo
  const go = (n) => {
    now = wrap(n); ready(now); void pics[now].offsetWidth;
    sets.forEach((set) => set.forEach((x, i) => x.classList.toggle('on', i === now)));
    sets[2].forEach((x, i) => (i === now ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current')));
    ready(now + 1);
  };
  const play = (on) => { reel.classList.toggle('auto', on); pause.textContent = on ? 'Pause' : 'Play'; };
  $$('.arrows, .bars', reel).forEach((x) => { x.hidden = false; });
  $$('[data-go]', reel).forEach((b) => b.addEventListener('click', () => { play(false); go(now + Number(b.dataset.go)); }));
  sets[2].forEach((b, i) => {
    b.addEventListener('click', () => { play(false); go(i); });
    b.addEventListener('animationend', () => { // wait for the next photo if it is still loading
      const im = ready(now + 1), from = now, on = () => { if (reel.classList.contains('auto') && now === from) go(now + 1); };
      if (im.complete) on(); else im.addEventListener('load', on, { once: true });
    });
  });
  pause.addEventListener('click', () => play(!reel.classList.contains('auto')));
  if (still) pause.hidden = true;
  play(!still);
  dispatchEvent(new Event('scroll')); // the arrows and bars have just appeared, so work out their fading again
}

// How a project runs: opening a step changes the photo beside it
$$('[data-how]').forEach((root) => {
  const steps = $$('.hlist li', root), pics = $$('.hpics > div', root);
  const open = (n) => steps.forEach((li, i) => { const on = i === n; li.classList.toggle('on', on); pics[i].classList.toggle('on', on); $('button', li).setAttribute('aria-expanded', on); });
  steps.forEach((li, i) => $('button', li).addEventListener('click', () => open(i)));
  open(0);
});

// World figures count up once when they come into view
const counts = $$('[data-count]');
if (counts.length && !still && 'IntersectionObserver' in window) {
  const run = (el) => { const [n, unit] = el.textContent.split(' '), d = n.includes('.') ? 1 : 0, t0 = performance.now(); const step = (t) => { const k = Math.min((t - t0) / 1200, 1); el.textContent = `${(n * (1 - (1 - k) ** 3)).toFixed(d)} ${unit}`; if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); run(e.target); } }), { threshold: 0.6 });
  counts.forEach((el) => io.observe(el));
}
