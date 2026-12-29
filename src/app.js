const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
document.documentElement.classList.add('js');

// Mobile menu
const menu = $('.menu'), nav = $('#nav');
const setMenu = (open) => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });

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
  const draw = () => { const v = amount(); btn.textContent = valid(v) ? `Donate $${v.toLocaleString('en-US', { minimumFractionDigits: v % 1 ? 2 : 0 })}${f.freq.value === 'monthly' ? ' a month' : ''}` : 'Donate'; out.textContent = ''; f.custom.removeAttribute('aria-invalid'); };
  f.custom.addEventListener('input', () => { $$('[name=amount]', give).forEach((r) => { r.checked = false; }); if (!f.custom.value.trim()) $$('[name=amount]', give)[1].checked = true; draw(); });
  give.addEventListener('change', (e) => { if (e.target.name === 'amount') f.custom.value = ''; if (e.target.name !== 'custom') draw(); });
  give.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = valid(amount()); out.classList.toggle('bad', !ok);
    if (!ok) { f.custom.setAttribute('aria-invalid', 'true'); f.custom.focus(); }
    out.textContent = ok ? 'Donations aren’t open yet. Secure checkout will start here once Humanity Accord’s Stripe account is connected.' : 'Please enter an amount of $1 or more.';
  });
  // Choices carried over from the "Give today" bar, e.g. /donate?freq=monthly&amount=100
  ['freq', 'amount'].forEach((k) => $$(`[name=${k}]`, give).forEach((r) => { if (r.value === query.get(k)) r.checked = true; }));
  draw();
}

// Filter on Stories & Impact
$$('[data-kinds]').forEach((root) => $$('[data-show]', root).forEach((b) => b.addEventListener('click', () => {
  $$('[data-show]', root).forEach((x) => x.setAttribute('aria-pressed', x === b));
  $$('[data-kind]', root).forEach((c) => { c.hidden = b.dataset.show !== 'All' && c.dataset.kind !== b.dataset.show; });
})));

// Home photos: change every 6 seconds until someone takes over
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const reel = $('[data-show-reel]');
if (reel) {
  const pics = $$('figure', reel), pause = $('[data-pause]', reel); let now = 0, timer;
  const go = (n) => { pics[now].classList.remove('on'); now = (n + pics.length) % pics.length; pics[now].classList.add('on'); $('img', pics[(now + 1) % pics.length]).loading = 'eager'; };
  const play = (on) => { clearInterval(timer); timer = on ? setInterval(() => go(now + 1), 6000) : 0; pause.textContent = on ? 'Pause' : 'Play'; };
  $('.ctl', reel).hidden = false;
  $$('[data-go]', reel).forEach((b) => b.addEventListener('click', () => { play(false); go(now + Number(b.dataset.go)); }));
  pause.addEventListener('click', () => play(!timer));
  $$('figcaption a', reel).forEach((a) => a.addEventListener('focus', () => play(false)));
  play(!still);
}

// The 1,000-patch quilt. Funded patches are in color; the rest color in under the pointer, then fade
$$('[data-patches]').forEach((cv) => {
  const g = cv.getContext('2d'), filled = Number(cv.dataset.patches), glow = new Float32Array(1000), tones = ['#12453d', '#e9a820', '#8fbdae', '#2f7466'];
  let cols, size, busy = false;
  const patch = (i, a) => {
    const c = i % cols, r = Math.floor(i / cols), x = c * size, y = r * size, s = size - 2, k = (c * 7 + r * 5 + ((c * r) % 3)) % 4, turn = (c + r) % 2;
    g.fillStyle = '#fff'; g.fillRect(x, y, size, size); g.fillStyle = '#eee3c8'; g.fillRect(x, y, s, s);
    const shape = () => { g.beginPath(); if (k === 3) { g.moveTo(x + s / 2, y); g.lineTo(x + s, y + s / 2); g.lineTo(x + s / 2, y + s); g.lineTo(x, y + s / 2); } else if (turn) { g.moveTo(x, y); g.lineTo(x + s, y); g.lineTo(x, y + s); } else { g.moveTo(x, y); g.lineTo(x + s, y + s); g.lineTo(x, y + s); } g.closePath(); g.fill(); };
    g.fillStyle = '#e0d1ab'; shape();
    if (a > 0) { g.globalAlpha = Math.min(1, a); g.fillStyle = k % 2 ? '#dcebe4' : '#fbf5e6'; g.fillRect(x, y, s, s); g.fillStyle = tones[k]; shape(); g.globalAlpha = 1; }
  };
  const lit = (i) => (i < filled ? 1 : glow[i]);
  const all = () => { const w = cv.clientWidth, d = Math.min(2, devicePixelRatio || 1); cols = innerWidth <= 600 ? 25 : 50; size = w / cols; cv.width = w * d; cv.height = cv.width * (1000 / cols) / cols; g.setTransform(d, 0, 0, d, 0, 0); for (let i = 0; i < 1000; i++) patch(i, lit(i)); };
  const fade = () => { let live = false; for (let i = 0; i < 1000; i++) if (glow[i] > 0) { glow[i] = Math.max(0, glow[i] - 0.012); patch(i, lit(i)); live = true; } if (live) requestAnimationFrame(fade); else busy = false; };
  cv.addEventListener('pointermove', (e) => {
    const b = cv.getBoundingClientRect(), px = (e.clientX - b.left) / size, py = (e.clientY - b.top) / size;
    for (let i = 0; i < 1000; i++) { const far = Math.hypot(i % cols + 0.5 - px, Math.floor(i / cols) + 0.5 - py); if (far < 2.4) glow[i] = 1.6; }
    if (!busy) { busy = true; requestAnimationFrame(fade); }
  });
  // One sweep of color the first time it comes into view
  if (!still) { const once = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; once.disconnect(); let d = 0; const span = cols + 1000 / cols, sweep = () => { for (let i = 0; i < 1000; i++) if (Math.abs(i % cols + Math.floor(i / cols) - d) < 1) glow[i] = 1.6; d += 0.9; if (!busy) { busy = true; requestAnimationFrame(fade); } if (d < span) requestAnimationFrame(sweep); }; sweep(); }, { threshold: 0.35 }); once.observe(cv); }
  let last = 0; new ResizeObserver(() => { if (cv.clientWidth !== last) { last = cv.clientWidth; all(); } }).observe(cv);
});
