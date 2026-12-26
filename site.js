(() => {
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const touch = matchMedia('(hover:none)').matches;
const phone = () => innerWidth <= 760;
const css = n => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(n));
const el = (tag, cls = '', html = '') => { const n = document.createElement(tag); if (cls) n.className = cls; n.innerHTML = html; return n; };
const src = n => `img/${n}.webp`, small = n => `img/${n}-s.webp`;
const BIG = '(max-width:760px) 100vw, 67vw', OUT = '(max-width:760px) 90vw, 45vw'; /* OUT: a cover picture whose parts reach past its frame */
const set = (n, sizes = BIG) => { const [s, l] = IMG[n]; return `src="${small(n)}" srcset="${small(n)} ${s}w${l > s ? `, ${src(n)} ${l}w` : ''}" sizes="${sizes}" data-n="${n}"`; };
const pic = (n, alt = '', sizes, lazy = '') => `<img ${set(n, sizes)} alt="${alt}" ${lazy} draggable="false" decoding="async">`;
const later = (attrs, extra) => `<img ${attrs.replace(/(srcset|src|sizes)=/g, 'data-w-$1=')} ${extra} draggable="false" decoding="async">`;
/* pictures are cropped to fill their box, so ask for the size they are really drawn at */
const need = (n, w, h) => Math.ceil(Math.max(w, h * IMG[n][2]));
const sharp = new ResizeObserver(es => es.forEach(({ target: i, contentRect: c }) => {
  if (!i.isConnected || !/-s\.webp$/.test(i.currentSrc)) return sharp.unobserve(i);
  const n = need(i.dataset.n, c.width, c.height); if (n > (i.need || 0) * 1.1) { i.need = n; i.sizes = n + 'px'; } }));
document.addEventListener('load', e => e.target.dataset?.n && sharp.observe(e.target), true);
if (calm) gsap.globalTimeline.timeScale(50);
const state = { page: 'cover', busy: false, project: null };
let keys = false; const byId = Object.fromEntries(PROJECTS.map(p => [p.id, p]));

/* ------------------------------------------------ smooth pictures
   A picture in a box that changes size is laid out once, uncropped, at the largest size it will need, and then only
   scaled. Same crop as object-fit:cover, without repainting a big photo on every frame. */
const lay = (i, w, h) => { i.ar = i.dataset.n ? IMG[i.dataset.n][2] : i.ar0 || i.naturalWidth / i.naturalHeight || w / h; const n = Math.max(w, h * i.ar);
  if (!(i.bw >= n * .98 && i.bw <= n * 2.5)) { i.bw = n; i.style.width = n + 'px'; i.style.height = n / i.ar + 'px'; } };
const scale = (i, w, h) => i.style.transform = `translate(-50%,-50%) scale(${Math.max(w, h * i.ar) / i.bw})`;
/* a loose picture box travels from rect a to rect b */
function grow(f, a, b, o) {
  const ims = $$('img', f), r = { ...a }, put = () => { f.style.width = r.width + 'px'; f.style.height = r.height + 'px'; f.style.transform = `translate(${r.left}px,${r.top}px)`; ims.forEach(i => scale(i, r.width, r.height)); };
  ims.forEach(i => { lay(i, a.width, a.height); lay(i, b.width, b.height); }); put(); return gsap.to(r, { ...b, ...o, onUpdate: put });
}

/* ------------------------------------------------ static sheets */
const count = g => PROJECTS.filter(p => g === 'All' || p.group === g).length;
$('.filters').innerHTML = ['All', 'Branding', 'Packaging'].map(g => `<button data-f="${g}" aria-pressed="${g === 'All'}">${g}<sup>${count(g)}</sup></button>`).join('');

/* about: three screens laid out like the About, Experience and Kind words pages of the PDF.
   data-c marks a column, columns slide past each other between screens */
$('#about').innerHTML = `
<div class="ab ab1 on"><div class="hi" data-c="0"><p class="mono">About me</p><h2>Hi, I'm <em>Raghav.</em></h2>
    <p class="serif">A strategic brand designer building identities that people remember, pick up and come back to.</p>
    <p>Independent, based in India, working with founder-led brands in Italy, France, the US and Thailand for the last three years.</p>
    <p>Strategy first, then the whole system: logo, type, colour, illustration, packaging and guidelines.</p></div>
  <div class="pic" data-c="1"><img src="img/portrait-s.webp" srcset="img/portrait-s.webp 800w, img/portrait.webp 1500w" sizes="(max-width:760px) 90vw, 40vw" alt="Raghav Goyal"><span class="mono">Strategic brand designer</span></div></div>
<div class="ab ab2"><div class="me2" data-c="0">
    <section><h3 class="mono">Toolkit</h3><ul class="kit">${TOOLKIT.map(([a, b]) => `<li><i aria-hidden="true">${a}</i>${b}</li>`).join('')}</ul></section>
    <section><h3 class="mono">At a glance</h3><ul class="gl">${GLANCE.map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('')}</ul></section>
    <section><h3 class="mono">Find me</h3><div class="find"><a href="mailto:raghavgoyal572@gmail.com">raghavgoyal572@gmail.com</a><a href="https://www.instagram.com/raghavvv.design/" target="_blank" rel="noopener">instagram.com/raghavvv.design</a><a href="https://contra.com/raghav_goyal_v0wog1r4" target="_blank" rel="noopener">contra.com/raghav_goyal_v0wog1r4</a></div></section></div>
  <div class="cv" data-c="1"><h3 class="mono">Experience</h3><ul>${EXPERIENCE.map(([a, b, c, id]) => { const t = `<span><b>${a}</b><span class="mono">${b}</span></span><span class="mono">${c}</span>`; return `<li>${id ? `<button data-p="${id}">${t}</button>` : `<div>${t}</div>`}</li>`; }).join('')}</ul></div></div>
<div class="ab ab3"><div class="kw" data-c="1"><h2>Kind <em>words</em></h2><p class="mono">From clients</p></div>
  ${QUOTES.map(([q, n, r, bg, ink], i) => `<figure data-c="${i}" style="background:${bg};color:${ink}"><blockquote class="serif">${q}</blockquote><figcaption><b>${n}</b><span class="mono">${r}</span></figcaption></figure>`).join('')}</div>
<div class="ab-ui"><div class="segs">${['About me', 'Experience', 'Kind words'].map(t => `<button aria-label="${t}"></button>`).join('')}</div><button class="nx">Next</button></div>`;
$('#services').innerHTML = `<div class="wrap"><div class="s-top"><h2>What I do</h2><p class="serif">End-to-end brand identity for founders.</p></div>
  <div class="svcs">${SERVICES.map(([a, b, i, p]) => `<button class="card svc" data-p="${p}" aria-label="${a}. See ${byId[p].name}">${pic(i, '', '(max-width:760px) 60vw, 45vw', 'loading="lazy"')}<h3>${a}</h3><p>${b}</p></button>`).join('')}</div>
  <ol class="steps">${STEPS.map(([a, b], i) => `<li><h3><em>${i + 1}</em>${a}</h3><p>${b}</p></li>`).join('')}</ol></div>`;

/* about: one screen at a time on wide windows, a short stacked page on phones */
const ab = { at: 0, busy: false, all: $$('.ab'), paged: () => matchMedia('(min-width:761px) and (min-height:600px) and (min-aspect-ratio:1/1)').matches };
function abSet(i) {
  ab.at = i; ab.busy = false; ab.all.forEach((s, k) => { s.classList.toggle('on', k === i); $$('[data-c]', s).forEach(n => { gsap.killTweensOf(n); gsap.set(n, { clearProps: 'transform' }); }); }); abUi();
}
function abUi() {
  $$('.ab-ui .segs button').forEach((b, i) => i === ab.at ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  $('.ab-ui .nx').textContent = ab.at === 2 ? 'Next: Services' : 'Next';
}
function abTo(i) {
  if (ab.busy || i === ab.at || !ab.all[i]) return; ab.busy = true;
  const a = ab.all[ab.at], b = ab.all[i], dir = i > ab.at ? 1 : -1, H = innerHeight; ab.at = i; b.classList.add('on');
  const run = (s, inn) => $$('[data-c]', s).forEach(n => { const c = +n.dataset.c, y = (c % 2 ? -1 : 1) * dir * H; gsap.killTweensOf(n); gsap.fromTo(n, { y: inn ? y : 0 }, { y: inn ? 0 : -y, duration: 1, delay: c * .045, ease: 'expo.inOut' }); });
  run(a); run(b, true); gsap.delayedCall(.35, abUi);
  if (i === 1) $$('.gl b').forEach(n => { const v = parseInt(n.textContent), s = n.textContent.replace(/\d+/, ''), o = { v: 0 }; gsap.to(o, { v, duration: 1.1, delay: .75, ease: 'power2.out', onUpdate: () => n.textContent = Math.round(o.v) + s, onInterrupt: () => n.textContent = v + s }); });
  gsap.delayedCall(1.2, () => { if (ab.busy) abSet(i); });
}
const abGo = d => { if (d > 0 && ab.at === 2) return; abTo(ab.at + d); };
$$('.ab-ui .segs button').forEach((b, i) => b.onclick = () => abTo(i));
$('.ab-ui .nx').onclick = () => ab.at === 2 ? hash('services') : abTo(ab.at + 1);
$$('.cv [data-p]').forEach(b => { b.setAttribute('aria-label', `Open ${byId[b.dataset.p].name}`); b.onclick = () => openFrom(b.dataset.p, b.getBoundingClientRect()); });
abUi();

/* services: the hovered cell pushes the others back */
{ const g = $('.svcs'), s = $$('.svc');
  const focus = i => { s.forEach((n, k) => n.classList.toggle('on', k === i));
    const f = (n, a) => Array.from({ length: n }, (_, k) => i < 0 ? '1fr' : k === a ? '1.6fr' : '.8fr').join(' ');
    g.style.setProperty('--c', f(3, i % 3)); g.style.setProperty('--w', f(2, i / 3 | 0)); };
  s.forEach((n, i) => {
    if (!touch) { n.onmouseenter = () => focus(i); n.onfocus = () => focus(i); }
    n.onclick = () => { if (touch && !n.classList.contains('on')) focus(i); else openFrom(n.dataset.p, n.getBoundingClientRect()); }; });
  g.onmouseleave = () => focus(-1); }

/* ------------------------------------------------ work tiles
   Each tile owns a plain rect {x,y,w,h,r}. Everything (folder, grid,
   filter, hover) is just a new set of target rects. */
/* in the folder the prints are small, so they use copies made for that size (img/cover, make_cover_thumbs.py) */
const cover = n => `<img class="thumbpic" src="img/cover/${n}-360.webp" srcset="${[240, 360, 540, 800].map(w => `img/cover/${n}-${w}.webp ${w}w`).join(', ')}" sizes="(max-width:760px) 26vw, 18vw" alt="" draggable="false">`;
const layer = $('#tiles'), tiles = PROJECTS.map(p => {
  const n = el('button', 'tile', later(set(p.tile), 'alt=""') + cover(p.tile) + `<span class="chip" style="background:${p.bg};color:${p.ink}"><b>${p.name}</b><span>${p.facts.Client || p.facts.About}</span></span>`);
  n.setAttribute('aria-label', `Open ${p.name}`); layer.append(n);
  const t = { p, n, x: 0, y: 0, w: 100, h: 100, r: 0, s: 1, on: true }; n.onclick = () => hash(p.id); n.onpointerenter = n.onfocus = () => ready(p); return t; });
const draw = t => { if (t.dw !== t.w) t.n.style.width = (t.dw = t.w) + 'px'; if (t.dh !== t.h) t.n.style.height = (t.dh = t.h) + 'px'; if (t.fast) t.ims.forEach(i => scale(i, t.w, t.h)); t.n.style.transform = `translate(${t.x}px,${t.y}px) rotate(${t.r}deg) scale(${t.s})`; };
let filter = 'All', hot = null;
/* get a tile ready to move from its size now to its next size */
function glide(t, to) {
  t.cool?.kill(); const sized = to.w && (Math.abs(to.w - t.w) > .5 || Math.abs(to.h - t.h) > .5);
  if (!sized && !t.fast) return t.n.classList.add('mv');
  t.fast = true; t.ims = $$('img', t.n); const w = to.w || t.w, h = to.h || t.h;
  t.ims.forEach(i => { lay(i, t.w, t.h); lay(i, w, h); }); t.n.classList.add('fast'); draw(t);
}
const rest = t => { t.n.classList.remove('mv', 'fast'); if (!t.fast) return; t.fast = false; t.ims.forEach(i => { i.style.width = i.style.height = i.style.transform = ''; i.bw = 0; }); };
const cool = t => { t.cool?.kill(); t.cool = gsap.delayedCall(.3, rest, [t]); };
/* the full-size grid pictures load once the opening has played, and are decoded before they show */
let filled = false;
function fill() {
  if (filled) return; filled = true; const g = gridRects(), todo = tiles.slice();
  const one = () => { const t = todo.shift(); if (!t) return; const i = $('img', t.n), b = g[t.p.id]; if (b) i.setAttribute('data-w-sizes', need(t.p.tile, b.w * 1.25, b.h * 1.25) + 'px');
    return wake(t.n).then(() => { t.n.classList.add('got'); return one(); }); };
  return Promise.all([one(), one(), one()]);
}

function gridRects() {
  const top = css('--strip'), pad = css('--pad'), gap = css('--gap'), bar = phone() ? 46 : 42;
  const L = GRIDS[phone() ? 'phone' : 'desktop'][filter], X = pad, Y = top + pad + bar - 6, W = innerWidth - pad * 2, H = innerHeight - Y - pad;
  const cw = Array(L.c).fill(1), rh = Array(L.r).fill(1), h = hot && L.at[hot];
  if (h) { const k = .62; for (let i = 0; i < h[2]; i++) cw[h[0] - 1 + i] += k / h[2]; for (let i = 0; i < h[3]; i++) rh[h[1] - 1 + i] += k / h[3]; }
  const track = (a, size) => { const u = (size - gap * (a.length - 1)) / a.reduce((x, y) => x + y); let p = 0; return a.map(f => { const o = [p, f * u]; p += f * u + gap; return o; }); };
  const C = track(cw, W), R = track(rh, H), out = {};
  for (const id in L.at) { const [c, r, w, hh] = L.at[id], a = C[c - 1], b = C[c + w - 2], d = R[r - 1], e = R[r + hh - 2];
    out[id] = { x: X + a[0], y: Y + d[0], w: b[0] + b[1] - a[0], h: e[0] + e[1] - d[0], r: 0, s: 1 }; }
  return out;
}
function folderRects(lift = 0) {
  const fw = css('--fw'), fh = css('--fh'), x0 = innerWidth / 2 - fw / 2, y0 = innerHeight / 2 - fh * .36, w = fw * .235, h = w * 1.22;
  return tiles.map((t, i) => { const k = i / (tiles.length - 1), up = [.17, .27, .2, .32, .22, .3, .18, .26, .2][i];
    return { x: x0 + fw * (phone() ? .2 + k * .54 : .12 + k * .4), y: y0 - fh * (up + lift) + Math.abs(k - .5) * fh * .06, w, h, r: (k - .45) * 15 + (i % 2 ? 2 : -2), s: 1 }; });
}
const move = (t, to, o = {}) => { glide(t, to); return gsap.to(t, { ...to, duration: .75, ease: 'expo.out', overwrite: true, onUpdate: draw, onUpdateParams: [t], ...o, onComplete: () => { o.onComplete?.(); cool(t); } }); };
function settle(o = {}) {
  const g = gridRects();
  tiles.forEach((t, i) => { const r = g[t.p.id]; const back = r && !t.on; t.on = !!r; t.n.style.visibility = '';
    t.n.tabIndex = r ? 0 : -1; t.n.style.pointerEvents = r ? '' : 'none';
    if (r) { if (back) { Object.assign(t, r, { s: 0 }); } move(t, r, { ...o, delay: (o.each || 0) * i }); }
    else move(t, { s: 0 }, { duration: .4, ease: 'power3.in', onComplete: () => t.n.style.visibility = 'hidden' }); });
}

/* hover: tracks widen, then the tile flips through the project */
let peek;
function heat(id) {
  if (hot === id || touch) return; clearInterval(peek); $$('.pk.on').forEach(i => i.classList.remove('on'));
  hot = id; tiles.forEach(t => t.n.classList.toggle('hot', t.p.id === id)); settle({ duration: .9 });
  const t = tiles.find(t => t.p.id === id); if (!t || calm) return;
  if (!t.pk) t.pk = t.p.peek.map(n => { $('.chip', t.n).insertAdjacentHTML('beforebegin', pic(n, '', need(n, t.n.offsetWidth * 1.3, t.n.offsetHeight * 1.3) + 'px')); const i = $('.chip', t.n).previousElementSibling; i.className = 'pk'; return i; }), t.fast && glide(t, gridRects()[id]);
  let k = 0; peek = setInterval(() => { const c = k++ % (t.pk.length + 1); t.pk.forEach((i, j) => i.classList.toggle('on', j === c && i.complete)); }, 750);
}
tiles.forEach(t => { t.n.addEventListener('mouseenter', () => state.page === 'work' && !state.busy && heat(t.p.id)); });
$('#work').addEventListener('mouseenter', e => heat(null));
document.addEventListener('mouseleave', () => heat(null));
$$('[data-f]').forEach(b => b.onclick = () => { filter = b.dataset.f; hot = null; $$('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b)); settle({ duration: .9, each: .02 }); });

/* ------------------------------------------------ cover */
function size() {
  const W = innerWidth, H = innerHeight, fw = phone() ? Math.min(W * .84, H * .62) : Math.min(W * .56, H * (W <= 1100 ? .85 : 1.05), (H / 2 - 86) / .3712, 1000); /* leaves room for the button below */
  document.documentElement.style.setProperty('--fw', fw + 'px'); document.documentElement.style.setProperty('--fh', fw * (phone() ? .92 : .58) + 'px');
}
const pol = $('#polaroid'), front = $('.front'), fF = $('#f-front'), fB = $('#f-back'), work = $('#work');
function toCover(first) {
  state.page = 'cover'; document.body.classList.add('at-cover'); hot = null; filter = 'All';
  $$('[data-f]').forEach(x => x.setAttribute('aria-pressed', x.dataset.f === 'All'));
  tiles.forEach(t => { t.on = true; t.n.tabIndex = -1; t.n.style.visibility = ''; });
  [fF, fB, pol].forEach(n => n.hidden = false); $('#open').tabIndex = 0;
  const R = folderRects(), tl = gsap.timeline();
  if (first) {
    tiles.forEach((t, i) => { Object.assign(t, R[i], { y: R[i].y + css('--fh') * .6 }); draw(t); t.n.classList.add('mv'); });
    gsap.set(work, { yPercent: 101 }); gsap.set(pol, { rotation: -5 }); layer.style.visibility = 'hidden'; /* the prints wait inside until the folder has landed */
    tl.set(layer, { visibility: '' }, .72).from([fB, fF], { y: innerHeight * .9, duration: 1.1, ease: 'expo.out' }, 0)
      .from(pol, { y: -innerHeight, rotation: 14, duration: .9, ease: 'expo.out' }, .35);
    tiles.forEach((t, i) => tl.to(t, { y: R[i].y, duration: .9, ease: 'back.out(1.5)', onUpdate: draw, onUpdateParams: [t], onComplete: cool, onCompleteParams: [t] }, .75 + i * .045));
  } else {
    gsap.set(front, { rotationX: 0 }); gsap.set(pol, { rotation: -5 });
    tl.to(work, { yPercent: 101, duration: .8, ease: 'expo.inOut' }, 0)
      .fromTo([fB, fF], { y: innerHeight }, { y: 0, duration: .9, ease: 'expo.out' }, .15)
      .fromTo(pol, { y: -innerHeight }, { y: 0, duration: .9, ease: 'expo.out' }, .4);
    tiles.forEach((t, i) => move(t, R[i], { duration: .9, delay: .1 + i * .025, ease: 'expo.inOut' }));
  }
}
function openFolder(quick) {
  state.page = 'work'; const done = () => { [fF, fB, pol].forEach(n => n.hidden = true); gsap.set([fF, fB, pol], { y: 0 }); state.busy = false; };
  gsap.killTweensOf([fF, fB, pol, work, front]); $('#open').tabIndex = -1;
  if (quick) { document.body.classList.remove('at-cover'); gsap.set(work, { yPercent: 0 }); const g = gridRects(); tiles.forEach(t => { gsap.killTweensOf(t); rest(t); Object.assign(t, g[t.p.id]); draw(t); t.n.tabIndex = 0; }); return done(); }
  state.busy = true; fill();
  tiles.forEach((t, i) => { const up = folderRects(.28)[i]; t.cool?.kill(); t.n.classList.add('mv'); gsap.to(t, { y: up.y, duration: .4, delay: i * .015, ease: 'power3.out', overwrite: true, onUpdate: draw, onUpdateParams: [t] }); });
  gsap.timeline({ onComplete: done })
    .to(front, { rotationX: -72, duration: .55, ease: 'power3.in' }, .05)
    .to(pol, { y: innerHeight, rotation: -24, duration: .7, ease: 'power3.in' }, .1)
    .to([fF, fB], { y: innerHeight * 1.1, duration: .65, ease: 'power3.in' }, .45)
    .add(() => { document.body.classList.remove('at-cover'); settle({ duration: 1.05, ease: 'expo.inOut', each: .035 }); }, .42)
    .fromTo(work, { yPercent: 101 }, { yPercent: 0, duration: .95, ease: 'expo.out' }, .62);
}
fF.onclick = () => hash('work');
if (!touch) { fF.onmouseenter = () => peekFolder(.09); fF.onmouseleave = () => peekFolder(0); }
const peekFolder = l => state.page === 'cover' && folderRects(l).forEach((r, i) => move(tiles[i], r, { duration: .6, ease: 'back.out(2)', delay: i * .012 }));

/* ------------------------------------------------ sheets */
let z = 20;
function show(name) {
  const from = state.page; if (from === name) return;
  const cur = $('#' + from), next = $('#' + name);
  if (from === 'cover') { openFolder(true); if (name === 'work') return; }
  $$('.pk.on').forEach(i => i.classList.remove('on')); clearInterval(peek);
  state.page = name;
  if (name === 'work') { hot = null; settle({ duration: .01 }); gsap.to(cur, { yPercent: 101, duration: .7, ease: 'expo.inOut', onComplete: () => { cur.hidden = true; } }); return; }
  next.hidden = false; next.scrollTop = 0; next.style.zIndex = Math.min(++z, 29); if (z > 28) { z = 21; if (cur && cur.id !== 'cover') cur.style.zIndex = 20; next.style.zIndex = 21; }
  gsap.fromTo(next, { yPercent: 101 }, { yPercent: 0, duration: .85, ease: 'expo.out', overwrite: true, onComplete: () => { $$('.sheet').forEach(s => { if (s !== next && s.id !== 'work') s.hidden = true; }); } });
  if (name === 'about') {
    abSet(0);
    gsap.fromTo('.ab1 .pic img', { scale: 1.2 }, { scale: 1, duration: 1.5, delay: .1, ease: 'expo.out' });
    gsap.fromTo('.ab1 .hi>*', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: .8, delay: .25, stagger: .06, ease: 'expo.out', clearProps: 'transform,opacity' });
  }
  if (name === 'contact') {
    gsap.fromTo('.c-pic', { clipPath: 'inset(100% 0 0 0 round 24px)' }, { clipPath: 'inset(0% 0 0 0 round 24px)', duration: 1, delay: .2, ease: 'expo.inOut', clearProps: 'clipPath' });
    gsap.fromTo('.c-pic img', { scale: 1.25 }, { scale: 1, duration: 1.4, delay: .3, ease: 'expo.out' });
    gsap.fromTo('.links>*', { '--l': 0 }, { '--l': 1, duration: .9, delay: .45, stagger: .07, ease: 'expo.inOut' });
  }
}

/* ------------------------------------------------ project */
const P = $('#project'); let boards = [], at = 0, lock = false, origin = null;
const area = a => a ? `${a[1]}/${a[0]}/span ${a[3]}/span ${a[2]}` : 'auto';
const svgCache = {};
const svg = async n => svgCache[n] ??= await (await fetch(`img/${n}.svg`)).text();

/* loading, always at full quality: a project loads screen by screen, then the next project gets ready.
   later() writes a picture that waits, wake() loads every picture on one screen */
const wake = b => Promise.all([...$$('img[data-w-src]', b).map(i => {
  for (const k of ['sizes', 'srcset', 'src']) { const v = i.getAttribute('data-w-' + k); i.removeAttribute('data-w-' + k); if (v) i[k] = v; }
  return i.decode().catch(() => {}).then(() => { i.style.background = ''; });
}), ...$$('video[data-poster]', b).map(v => { v.poster = v.dataset.poster; v.removeAttribute('data-poster'); v.preload = 'auto'; })]);
/* the size a cell will be drawn at, known before it exists */
const room = (c, single) => { const s = phone(), a = s ? c.m : c.d; return a && (single && !s ? [innerWidth, innerHeight] : [innerWidth * a[2] / (s ? 4 : 12), innerHeight * a[3] / (s ? 8 : 6)]); };
const single = b => b.cells.filter(c => c.d).length === 1;
/* fetch pictures of projects nobody has opened yet, most likely first. Steps aside when a project is pointed at or opened */
const kept = new Map(), thrifty = navigator.connection?.saveData; let line = [], going = [], hold = false;
const fetchAhead = () => { if (state.busy) return setTimeout(fetchAhead, 400); while (!hold && going.length < 4 && line.length) { const job = line.shift(), [k, start] = job; if (kept.has(k)) continue;
  const i = new Image(); i.fetchPriority = 'low'; kept.set(k, i); start(i); going.push(job); i.decode().catch(() => {}).then(() => { if (going.includes(job)) { going = going.filter(g => g !== job); fetchAhead(); } }); } };
const makeWay = keep => { const off = going.filter(([k]) => !keep.includes(k)); going = going.filter(g => !off.includes(g));
  off.forEach(([k]) => { const i = kept.get(k); kept.delete(k); i.removeAttribute('srcset'); i.removeAttribute('src'); }); line.push(...off); };
const sized = (n, sizes) => [n, i => { i.sizes = sizes; i.srcset = /srcset="([^"]*)"/.exec(set(n))[1]; i.src = small(n); }], whole = n => [n, i => { i.src = src(n); }];
const shots = (p, upto = 9) => [sized(p.hero, p.out ? OUT : BIG), ...(p.out ? [whole(p.out.over)] : []), ...p.boards.slice(0, upto).flatMap(b => b.cells.flatMap(c => { const r = room(c, single(b)); if (!r) return [];
  return c.i ? [sized(c.i, need(c.i, ...r) + 'px')] : c.f ? [...(c.beside ? [whole(c.beside)] : []), ...Array.from({ length: c.n }, (_, k) => whole(c.f + '_f' + k))] : c.pop || c.disc ? [whole(c.pop || c.disc)] : []; }))];
const ready = (p, upto) => { if (thrifty) return; const s = shots(p, upto); if (s.every(([k]) => kept.has(k))) return; makeWay(s.map(([k]) => k)); line = [...s, ...line]; fetchAhead(); };

function cell(c, alone) {
  const r = room(c, alone) || [0, 0];
  const n = el('div', 'cell' + (c.d ? '' : ' only-m') + (c.m ? '' : ' only-d') + (c.fit ? ' fit' : ''));
  n.style.cssText = `--d:${area(c.d)};--m:${area(c.m)};background:${c.bg || 'transparent'};color:${c.ink || 'inherit'};--pos:${c.pos || 'center'}`;
  if (c.i) n.innerHTML = `<button class="in" data-zoom="${c.i}" aria-label="Enlarge: ${c.alt}">${later(set(c.i, need(c.i, ...r) + 'px'), `alt="${c.alt}" style="background:${IMG[c.i][3]}"`)}</button>`;
  else if (c.f) { const fr = Array.from({ length: c.n }, (_, k) => later(`src="${src(c.f + '_f' + k)}"`, `class="fr f${k}" alt=""${c.tints ? ` style="--tint:${c.tints[k]}"` : ''}`)).join('');
    n.innerHTML = c.beside ? `<div class="in half" role="img" aria-label="${c.alt}">${later(`src="${src(c.beside)}"`, 'alt=""')}<div class="n${c.n}">${fr}</div></div>` : `<div class="in n${c.n}" role="img" aria-label="${c.alt}">${fr}</div>`; }
  else if (c.svg) { n.innerHTML = `<div class="in" role="img" aria-label="${c.alt}"></div>`; svg(c.svg).then(s => { $('.in', n).innerHTML = s; if (n.closest('.on')) ink(n); }); n.dataset.svg = 1; }
  else if (c.disc) { n.classList.add('disc'); n.innerHTML = `<h3>${c.t}</h3><video src="img/${c.disc}.mp4" data-poster="${src(c.disc)}" role="img" aria-label="${c.alt}" muted loop playsinline disablepictureinpicture preload="none"></video><p>${c.p}</p>`; const v = $('video', n); v.muted = true; }
  else if (c.pop) { n.classList.add('pop'); n.innerHTML = later(`src="${src(c.pop)}"`, `alt="${c.alt}"`); }
  else { n.classList.add('txt'); n.innerHTML = `<h3>${c.t}</h3><p>${c.p}</p>`; }
  return n;
}
/* logos draw themselves */
function ink(n) {
  const b = $$('.base', n), d = $$('.det', n); if (!b.length) return;
  gsap.killTweensOf([...b, ...d]);
  gsap.set(b, { fillOpacity: 0, strokeDasharray: 1, strokeDashoffset: 1 }); gsap.set(d, { opacity: 0 });
  gsap.timeline({ delay: .55 }).to(b, { strokeDashoffset: 0, duration: 1.7, ease: 'power2.inOut' }).to(b, { fillOpacity: 1, duration: .35 }, '-=.15').to(d, { opacity: 1, duration: .4, stagger: { amount: .6 } }, '<.1');
}
function build(p) {
  P.innerHTML = ''; P.style.background = p.bg;
  const b0 = el('div', 'board b0', `<h2 aria-label="${p.name}">${[...p.name].map(c => c === ' ' ? ' ' : `<i aria-hidden="true">${c}</i>`).join('')}</h2>
    <div class="low"><div class="facts"><p class="serif">${p.line}</p><div><dl>${Object.entries(p.facts).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl><div class="sw">${p.swatches.map(s => `<i style="background:${s}"></i>`).join('')}</div></div></div>
    <button class="hero${p.out ? ' out' : ''}" data-zoom="${p.out?.full || p.hero}" aria-label="Enlarge: ${p.alt}">${p.out ? `<span class="frame"><span>${pic(p.hero, p.alt, OUT)}</span><img class="over" src="${src(p.out.over)}" alt="" draggable="false"></span>` : pic(p.hero, p.alt, BIG)}</button></div>`);
  if (p.wide) b0.classList.add('wide'); b0.style.color = p.ink; b0.dataset.ui = p.ink; P.append(b0);
  p.boards.forEach((b, i) => { const one = single(b);
    const n = el('div', 'board' + (one ? ' bleed' : '') + (one && b.cells[0].i ? ' photo' : '')), g = el('div', 'bgrid'); b.cells.forEach(c => g.append(cell(c, one))); n.append(g); n.style.color = p.ink;
    n.dataset.ui = one && !phone() ? b.ui || p.ink : p.ink; P.append(n); });
  boards = $$('.board', P);
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
  P.append(el('div', 'p-ui top', `<button class="x">All work</button><span class="nm"></span>`), el('div', 'p-ui bot', `<div class="segs">${boards.map((_, i) => `<button aria-label="Screen ${i + 1} of ${boards.length}"></button>`).join('')}</div><button class="nx"></button>`));
  $('.x', P).onclick = () => hash('work'); $('.nx', P).onclick = () => go(1);
  $$('.segs button', P).forEach((b, i) => b.onclick = () => to(i));
  $$('[data-zoom]', P).forEach(b => b.onclick = () => zoom(b));
  P.dataset.next = next.id; at = 0; boards[0].classList.add('on'); fit(p); ui();
  const mine = boards; hold = true; makeWay(shots(p).map(([k]) => k));
  mine.slice(2).reduce((done, b) => done.then(() => boards === mine && wake(b)), Promise.all([...$$('.hero img', P).map(i => i.decode().catch(() => {})), wake(boards[1])]))
    .then(() => { if (boards !== mine) return; hold = false; ready(next, phone() ? 1 : 9); fetchAhead(); });
}
function fit() {
  const h = $('.b0 h2', P); if (!h) return; h.style.fontSize = '100px'; h.style.width = 'max-content'; const w = h.offsetWidth; h.style.width = '';
  const side = !phone() && innerWidth > innerHeight * 1.1 && !h.getAttribute('aria-label').includes(' '), room = innerWidth - css('--pad') * 2;
  h.parentNode.classList.toggle('side', side); /* one-word names share the screen with a tall picture */
  h.style.fontSize = Math.min((side ? room * .5 - 30 : room) / w * 99, innerHeight * (phone() ? .3 : .42)) + 'px'; h.parentNode.style.setProperty('--nh', h.offsetHeight + 'px');
}
function ui() {
  const c = boards[at].dataset.ui; $$('.p-ui', P).forEach(u => u.style.color = c);
  $$('.segs button', P).forEach((b, i) => i === at ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  $('.nm', P).textContent = at ? byId[state.project].name : '';
  $('.nx', P).textContent = at === boards.length - 1 ? 'Next project: ' + byId[P.dataset.next].name : 'Next';
}
const pieces = b => b.classList.contains('b0') ? [$('h2', b), $('.facts', b), $('.hero', b)] : $$('.cell', b).filter(c => c.offsetParent);
/* columns slide past each other in opposite directions */
function to(i) {
  if (lock || i === at || !boards[i]) return; lock = true;
  const a = boards[at], b = boards[i], dir = i > at ? 1 : -1, H = innerHeight; at = i;
  a.style.zIndex = 1; b.style.zIndex = 2; b.classList.add('on'); wake(b);
  const run = (list, inn) => { const cols = [...new Set(list.map(n => Math.round(n.getBoundingClientRect().left)))].sort((x, y) => x - y);
    list.forEach(n => { const c = cols.indexOf(Math.round(n.getBoundingClientRect().left)), s = (c % 2 ? -1 : 1) * dir;
      gsap.killTweensOf(n); gsap.fromTo(n, { y: inn ? s * H : 0 }, { y: inn ? 0 : -s * H, duration: 1, delay: c * .045, ease: 'expo.inOut' }); }); };
  gsap.set(pieces(b), { y: 0 }); const A = pieces(a), B = pieces(b); run(A); run(B, true);
  $$('[data-svg]', b).forEach(ink);
  if (!calm) $$('video', b).forEach(v => { v.currentTime = 0; gsap.delayedCall(.7, () => v.play().catch(() => {})); }); /* films start as their board lands */
  const pop = $('.pop img', b); if (pop) gsap.fromTo(pop, { yPercent: 60, rotation: -8 }, { yPercent: 0, rotation: 0, duration: 1.1, delay: .65, ease: 'back.out(1.4)' });
  gsap.delayedCall(.35, ui); gsap.delayedCall(1.2, () => { a.classList.remove('on'); $$('video', a).forEach(v => v.pause()); gsap.set(A, { y: 0 }); lock = false; });
}
function go(d) { if (lock) return; if (d > 0 && at === boards.length - 1) return hash(P.dataset.next); if (d < 0 && !at) return hash('work'); to(at + d); }

const clip = r => `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 16px)`;
const frame = () => $('.hero .frame', P) || $('.hero', P);
function openFrom(id, r) { origin = r; hash(id); }
function openProject(id) {
  const p = byId[id], t = tiles.find(t => t.p.id === id), swap = !P.hidden; let r = origin; origin = null;
  if (swap) { /* next project rises over the last one */
    const ghost = P.cloneNode(true); ghost.id = ''; ghost.style.cssText += ';position:fixed;inset:0;z-index:39;overflow:hidden'; document.body.append(ghost);
    $$('.board', ghost).forEach(b => { if (!b.classList.contains('on')) b.remove(); }); gsap.to(ghost, { y: -innerHeight * .3, duration: .95, ease: 'expo.inOut', onComplete: () => ghost.remove() });
    r = { top: innerHeight, right: innerWidth, bottom: innerHeight, left: 0 };
  } else if (!r) r = state.page === 'work' && t.on ? t.n.getBoundingClientRect() : { top: innerHeight, right: innerWidth, bottom: innerHeight, left: 0 };
  state.project = id; clearInterval(peek); P.hidden = false; P.classList.add('mv'); build(p); lock = true;
  document.title = `${p.name}, Raghav Goyal`;
  gsap.killTweensOf(P); const m = $('.hero img', P);
  if (!swap && t.on && state.page === 'work') fly(p, r, frame().getBoundingClientRect(), .95);
  else gsap.fromTo(m, { scale: 1.35 }, { scale: 1, duration: p.out ? .95 : 1.5, ease: 'expo.out', delay: .25 });
  if (p.out) gsap.fromTo($('.hero .over', P), { clipPath: 'inset(0% 8.46% 0% 4.17%)', opacity: 0 }, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: .9, delay: 1.15, ease: 'expo.out' }); /* they slide out past the frame */
  gsap.fromTo($('.b0 .facts', P), { opacity: 0 }, { opacity: 1, duration: .5, delay: .7 });
  gsap.fromTo(P, { clipPath: clip(r) }, { clipPath: `inset(0px 0px 0px 0px round 0px)`, duration: .95, ease: 'expo.inOut', onComplete: () => { gsap.set(P, { clearProps: 'clipPath' }); P.classList.remove('mv'); lock = false; if (keys) $('.x', P)?.focus({ preventScroll: true }); } });
  gsap.fromTo($$('.b0 h2 i', P), { yPercent: 108 }, { yPercent: 0, duration: .9, stagger: .03, delay: .45, ease: 'expo.out' });
}
/* the tile picture travels to its place in the project, and back */
function fly(p, a, b, d, back) {
  const h = $('.hero', P), f = el('div', 'fly', pic(p.hero) + (p.tile === p.hero ? '' : pic(p.tile))), i2 = $$('img', f)[1]; P.append(f); h.style.visibility = 'hidden';
  const box = r => ({ left: r.left, top: r.top, width: r.width ?? r.right - r.left, height: r.height ?? r.bottom - r.top });
  grow(f, box(a), box(b), { duration: d, ease: 'expo.inOut', onComplete: () => { if (!back) { h.style.visibility = ''; f.remove(); } } });
  if (i2) gsap.fromTo(i2, { opacity: back ? 0 : 1 }, { opacity: back ? 1 : 0, duration: d * .3, delay: d * .4 });
}
function closeProject() {
  if (P.hidden) return; const id = state.project; state.project = null; hot = null; document.title = 'Raghav Goyal, brand identity and packaging';
  tiles.forEach(t => t.n.classList.remove('hot')); settle({ duration: .01 }); lock = true; const g = gridRects()[id], home = state.page === 'work' && g;
  const r = home ? { left: g.x, top: g.y, right: g.x + g.w, bottom: g.y + g.h } : { top: innerHeight, right: innerWidth, bottom: innerHeight, left: 0 };
  if (home && !at) fly(byId[id], frame().getBoundingClientRect(), r, .75, true); else if (home) { const c = el('div', 'fly', pic(byId[id].tile)); P.append(c); const q = { left: r.left, top: r.top, width: g.w, height: g.h }; grow(c, q, q, { duration: .01 }); gsap.fromTo(c, { opacity: 0 }, { opacity: 1, duration: .3, delay: .2 }); }
  P.classList.add('mv'); gsap.killTweensOf(P); gsap.fromTo(P, { clipPath: `inset(0px 0px 0px 0px round 0px)` }, { clipPath: clip(r), duration: .75, ease: 'expo.inOut', onComplete: () => {
    const end = () => { P.hidden = true; P.classList.remove('mv'); P.innerHTML = ''; gsap.set(P, { clearProps: 'clipPath,opacity' }); lock = false; };
    home ? gsap.to(P, { opacity: 0, duration: .18, onComplete: end }) : end(); keys && tiles.find(t => t.p.id === id).n.focus({ preventScroll: true }); } });
}

/* ------------------------------------------------ enlarge a picture */
const Z = $('#zoom'); let zb;
function zoom(b) {
  const r = ($('.frame', b) || b).getBoundingClientRect(), im = new Image(), t = $('img', b); im.src = src(b.dataset.zoom); im.alt = t.alt; zb = b;
  const ar = $('.over', b) ? 5151 / 5625 : t.naturalWidth / t.naturalHeight || 1, m = phone() ? 10 : 56, w = Math.min(innerWidth - m * 2, (innerHeight - 120) * ar), h = w / ar;
  $('.fly', Z)?.remove(); const f = el('div', 'fly'); f.append(im); Z.append(f); Z.hidden = false; gsap.killTweensOf(Z); gsap.fromTo(Z, { opacity: 0 }, { opacity: 1, duration: .25 });
  im.ar0 = ar; grow(f, { left: r.left, top: r.top, width: r.width, height: r.height }, { left: (innerWidth - w) / 2, top: (innerHeight - h) / 2, width: w, height: h }, { duration: .7, ease: 'expo.out' }); $('button', Z).focus();
}
const unzoom = () => { if (Z.hidden) return; gsap.to(Z, { opacity: 0, duration: .22, onComplete: () => { Z.hidden = true; } }); keys && zb?.focus({ preventScroll: true }); };
Z.onclick = unzoom;

/* ------------------------------------------------ input */
let idle = 0, sum = 0; addEventListener('pointerdown', () => keys = false, true); addEventListener('keydown', () => keys = true, true);
addEventListener('wheel', e => {
  if (e.ctrlKey) return; const now = performance.now(), fresh = now - idle > 140; idle = now; if (fresh) sum = 0;
  if (!Z.hidden) return unzoom();
  if (state.page === 'cover') { if (e.deltaY > 8) hash('work'); return; }
  const about = P.hidden && state.page === 'about' && ab.paged();
  if (about ? ab.busy : P.hidden || lock) { sum = NaN; return; }              /* swallow trackpad inertia until it stops */
  if (Number.isNaN(sum)) return; sum += Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
  if (Math.abs(sum) > 40) { const d = Math.sign(sum); sum = NaN; about ? abGo(d) : go(d); }
}, { passive: true });
let ts; addEventListener('touchstart', e => ts = e.touches.length === 1 && [e.touches[0].clientX, e.touches[0].clientY], { passive: true });
addEventListener('touchend', e => { if (!ts) return; const dx = ts[0] - e.changedTouches[0].clientX, dy = ts[1] - e.changedTouches[0].clientY, d = Math.abs(dx) > Math.abs(dy) ? dx : dy; ts = null; if (Math.abs(d) < 45) return;
  if (!Z.hidden) return unzoom(); if (state.page === 'cover' && P.hidden) return hash('work'); if (!P.hidden) go(Math.sign(d)); else if (state.page === 'about' && ab.paged()) abGo(Math.sign(d)); });
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key;
  if (!Z.hidden) { if (k === 'Escape' || k === 'Enter' || k === ' ') { e.preventDefault(); unzoom(); } else if (k === 'Tab') e.preventDefault(); return; }
  if (P.hidden) { if (state.page === 'about' && ab.paged()) { if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(k)) { e.preventDefault(); abGo(1); } if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(k)) { e.preventDefault(); abGo(-1); } } return; }
  if (k === 'Escape') hash('work');
  if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(k)) { e.preventDefault(); go(1); } if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(k)) { e.preventDefault(); go(-1); } });

/* ------------------------------------------------ routes */
let now = null;
/* the address always stays the plain link, so a copied link opens on the cover. Back and Forward use history entries */
const plain = (how, h) => { try { history[how]({ h }, '', location.pathname + location.search); } catch (e) {} };
function hash(h) { if (h === now) return; route(h); plain('pushState', h); }
function route(h, first) {
  now = h; const id = byId[h] ? h : '', page = id ? 'work' : h; unzoom();
  const base = ['work', 'about', 'services', 'contact'].includes(page) ? page : '';
  if (id) { if (state.page === 'cover') { openFolder(true); } if (state.project !== id) openProject(id); mark(state.page); return; }
  if (!P.hidden) {
    if (base === 'work' && state.page !== 'work') { $('#' + state.page).hidden = true; state.page = 'work'; }
    closeProject();
  }
  if (!base) { if (first) toCover(true); else if (state.page !== 'cover') { if (state.page !== 'work') show('work'); toCover(); } }
  else if (first) show(base); else if (state.page === 'cover' && base === 'work') openFolder(); else show(base);
  mark(base);
}
const mark = p => $$('.tab').forEach(t => t.dataset.go === p ? t.setAttribute('aria-current', 'page') : t.removeAttribute('aria-current'));
$$('[data-go]').forEach(b => b.onclick = () => hash(b.dataset.go));
addEventListener('popstate', e => { const typed = location.hash.slice(1), h = typed || e.state?.h || ''; if (typed) plain('replaceState', h); if (h !== now) route(h); });
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { size(); fit(); if (state.page === 'cover') folderRects().forEach((r, i) => move(tiles[i], r, { duration: .3 })); else settle({ duration: .3 }); }, 80); });

size();
const start = () => { const to = byId[location.hash.slice(1)] ? location.hash.slice(1) : ''; plain('replaceState', to); /* only links to one project skip the cover */
  size(); document.body.classList.remove('wait'); route(to, true); setTimeout(fill, to ? 0 : 2200);
  const ahead = () => setTimeout(() => { line.push(...PROJECTS.flatMap(p => shots(p, 1)), ...PROJECTS.flatMap(p => shots(p))); fetchAhead(); }, 3500);
  if (!thrifty && !phone()) document.readyState === 'complete' ? ahead() : addEventListener('load', ahead); };
/* the opening waits until everything in it is ready to draw, so nothing pops in halfway */
const grains = ['folder', 'desk'].map(n => { const i = new Image(); i.src = `img/grain-${n}.png`; return i; });
Promise.race([Promise.all([...['40px "League Gothic"', 'italic 20px "Instrument Serif"', '14px "PT Mono"', '16px "Inter Tight"', '500 16px "Inter Tight"'].map(f => document.fonts.load(f)), ...[...tiles.map(t => $('.thumbpic', t.n)), $('#polaroid img'), ...grains].map(i => i.decode().catch(() => {}))]), new Promise(r => setTimeout(r, 4000))]).then(start);
})();
