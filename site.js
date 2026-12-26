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
  <div class="pic" data-c="1"><img data-later="img/portrait-s.webp 800w, img/portrait.webp 1500w" data-sizes="(max-width:760px) 90vw, 40vw" alt="Raghav Goyal"><span class="mono">Strategic brand designer</span></div></div>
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
   Each tile owns a plain rect {x,y,w,h,r}. Everything (folder, grid, filter, hover) is just a new set of target rects.
   The pictures are painted on one canvas, so moving them never makes the browser lay out or repaint the page.
   The real buttons sit on top, invisible apart from their name labels, and take the clicks and the keyboard. */
const layer = $('#tiles'), cv = $('#prints'), cx = cv.getContext('2d'), tiles = PROJECTS.map(p => {
  const n = el('button', 'tile', `<span class="chip" style="background:${p.bg};color:${p.ink}"><b>${p.name}</b><span>${p.facts.Client || p.facts.About}</span></span>`);
  n.setAttribute('aria-label', `Open ${p.name}`); layer.append(n);
  const t = { p, n, chip: $('.chip', n), x: 0, y: 0, w: 100, h: 100, r: 0, s: 1, e: 1, th: 100, on: true }; n.onclick = () => hash(p.id); n.onfocus = () => ready(p); return t; });
let filter = 'All', hot = null, dpr = 1, dirty = false, crisp = false, last = 0, tabs = false, cardArt = null;
let rad = 16;
/* draw() only notes the new place, paint() draws everything once per frame */
const draw = t => { t.n.style.transform = `translate(${t.x + t.w * (1 - t.s) / 2}px,${t.y + t.h * (1 - t.s) / 2}px) scale(${t.s})`; t.chip.style.translate = `0 ${t.h - t.th}px`; dirty = true; crisp = false; last = gsap.ticker.frame; };
function paint() {
  if (!crisp && gsap.ticker.frame - last > 4) crisp = dirty = true; /* standing still: one more pass at the best quality */
  if (!dirty) return; dirty = false;
  cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height); cx.imageSmoothingEnabled = true; cx.imageSmoothingQuality = crisp ? 'high' : 'medium';
  for (const t of tiles) {
    if (t.s < .004) continue;
    /* a print in the folder keeps its angle, so it is one ready-made picture that only slides */
    if (t.card && t.e === 1 && t.s === 1 && t.card.r === t.r && t.card.w === t.w) { const k = t.card, q = crisp ? Math.round : v => v; cx.setTransform(1, 0, 0, 1, 0, 0); cx.drawImage(k.b, q((t.x + t.w / 2) * dpr - k.b.width / 2), q((t.y + t.h / 2) * dpr - k.b.height / 2)); continue; }
    const { w, h, e } = t, a = t.r * Math.PI / 180, c = Math.cos(a) * dpr * t.s, s = Math.sin(a) * dpr * t.s, i = 7 * e, R = Math.max(0, rad + (4 - rad) * e - i), l = -w / 2, o = -h / 2;
    cx.setTransform(c, s, -s, c, (t.x + w / 2) * dpr, (t.y + h / 2) * dpr);
    if (e > .01 && cardArt) { const f = cardArt, k = w / f.w, q = h / f.h; cx.globalAlpha = Math.min(1, e); cx.drawImage(f.c, l - f.m * k, o - f.m * q, (f.w + f.m * 2) * k, (f.h + f.m * 2) * q); cx.globalAlpha = 1; }
    const b = t.flip || (e > .5 ? t.thumb : crisp && !hot && t.rest || t.big || t.thumb); if (!b) continue;
    const k = Math.max(w / b.width, h / b.height); let sw = w / k, sh = h / k, sx = (b.width - sw) / 2, sy = (b.height - sh) / 2;
    if (!e && Math.abs(k * dpr - 1) < .006) { sw = Math.min(b.width, Math.round(w * dpr)); sh = Math.min(b.height, Math.round(h * dpr)); sx = Math.round((b.width - sw) / 2); sy = Math.round((b.height - sh) / 2); } /* pixel for pixel */
    cx.save(); cx.beginPath();
    if (tabs && !e) { /* photo and name label meet without a sliver of photo around the label's corner */
      const x1 = -l, y1 = -o, g = rad + 2; cx.moveTo(l + R, o); cx.arcTo(x1, o, x1, y1, R); cx.arcTo(x1, y1, l, y1, R); cx.lineTo(l + g, y1); cx.lineTo(l + g, y1 - g); cx.lineTo(l, y1 - g); cx.arcTo(l, o, x1, o, R); cx.closePath();
    } else cx.roundRect ? cx.roundRect(l + i, o + i, w - i * 2, h - i * 2, R) : cx.rect(l + i, o + i, w - i * 2, h - i * 2);
    cx.clip(); cx.drawImage(b, sx, sy, sw, sh, l, o, w, h); cx.restore();
  }
}
gsap.ticker.add(paint);

/* pictures for the canvas, decoded and resized away from the main thread */
async function art(url, w, ar) {
  try { const b = await (await (window.early?.[url] || fetch(url))).clone().blob(); try { return await createImageBitmap(b, w ? { resizeWidth: w, resizeHeight: Math.round(w / ar), resizeQuality: 'high' } : {}); } catch (e) { return await createImageBitmap(b); } }
  catch (e) { const i = new Image(); i.src = url; await i.decode(); return i; }
}
const photo = (n, w) => { const [s, l, ar] = IMG[n], px = Math.min(Math.ceil(w * dpr), Math.max(s, l)); return art(px > s && l > s ? src(n) : small(n), px, ar); };
const THUMBS = [240, 360, 540, 800];
function fitCanvas() {
  dpr = Math.min(devicePixelRatio || 1, 3); rad = css('--r'); const W = Math.round(innerWidth * dpr), H = Math.round(innerHeight * dpr);
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; cv.style.width = W / dpr + 'px'; cv.style.height = H / dpr + 'px'; }
  /* a blank print with its shadow */
  const { w, h } = folderRects()[0], m = 30, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = Math.ceil((w + m * 2) * dpr); c.height = Math.ceil((h + m * 2) * dpr);
  x.scale(dpr, dpr); x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = 18 * dpr; x.shadowOffsetY = 6 * dpr; x.fillStyle = '#f4f1ea'; x.beginPath(); x.roundRect ? x.roundRect(m, m, w, h, 4) : x.rect(m, m, w, h); x.fill();
  cardArt = { c, w, h, m }; dirty = true;
}
/* small prints for the folder */
const thumbs = () => { const { w, h } = folderRects()[0]; return Promise.all(tiles.map(async t => { const ar = IMG[t.p.tile][2], px = Math.max(w, h * ar) * dpr * 2;
  if (!(t.tpx >= px * .98)) { t.tpx = px; t.thumb = await art(`img/cover/${t.p.tile}-${THUMBS.find(s => s >= px) || 800}.webp`); dirty = true; } await card(t); }).map(p => p.catch(() => {}))); };
/* each print with its frame and shadow, turned to its angle at three times the size and shrunk once, which keeps it crisp.
   Runs in a background worker, so it can't hold up the entrance. Has to stand on its own: the worker gets a copy of just this function */
async function bake(b, w, h, r, dpr, canvas) {
  const S = 3, a = r * Math.PI / 180, W = Math.ceil((w * Math.cos(a) + h * Math.abs(Math.sin(a)) + 64) * dpr), H = Math.ceil((h * Math.cos(a) + w * Math.abs(Math.sin(a)) + 72) * dpr), c = canvas(W * S, H * S), x = c.getContext('2d', { willReadFrequently: true });
  const box = (i, q) => { x.beginPath(); x.roundRect ? x.roundRect(i - w / 2, i - h / 2, w - i * 2, h - i * 2, q) : x.rect(i - w / 2, i - h / 2, w - i * 2, h - i * 2); };
  x.imageSmoothingQuality = 'high'; x.translate(c.width / 2, c.height / 2); x.scale(dpr * S, dpr * S); x.rotate(a);
  x.save(); x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = 18 * dpr * S; x.shadowOffsetX = 6 * Math.sin(-a) * dpr * S; x.shadowOffsetY = 6 * Math.cos(a) * dpr * S; x.fillStyle = '#f4f1ea'; box(0, 4); x.fill(); x.restore();
  const k = Math.max(w / b.width, h / b.height), sw = w / k, sh = h / k; box(7, 0); x.clip(); x.drawImage(b, (b.width - sw) / 2, (b.height - sh) / 2, sw, sh, -w / 2, -h / 2, w, h);
  /* shrinking and turning softens a photo a touch, this gives the detail back */
  const z = canvas(W, H), y = z.getContext('2d', { willReadFrequently: true }), g = .1, R = W * 4; y.drawImage(await createImageBitmap(c, { resizeWidth: W, resizeHeight: H, resizeQuality: 'high' }), 0, 0);
  const d = y.getImageData(0, 0, W, H), o = d.data, s = new Uint8ClampedArray(o);
  for (let v = 1; v < H - 1; v++) for (let i = v * R + 4, e = i + R - 8; i < e; i += 4) { if (s[i + 3] + s[i - 1] + s[i + 7] + s[i + 3 - R] + s[i + 3 + R] < 1275) continue; for (let j = i; j < i + 3; j++) o[j] = s[j] * (1 + 4 * g) - g * (s[j - 4] + s[j + 4] + s[j - R] + s[j + R]); }
  y.putImageData(d, 0, 0); return createImageBitmap(z);
}
const here = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
let helpers = null, turn = 0; const asked = new Map();
function helped(...job) { /* two helpers share the prints. If workers aren't allowed here, the page does it itself */
  if (helpers === null) try {
    const url = URL.createObjectURL(new Blob([`const bake=${bake};onmessage=async e=>{const[n,job]=e.data;try{const b=await bake(...job,(w,h)=>new OffscreenCanvas(w,h));postMessage([n,b],[b])}catch(x){postMessage([n])}}`], { type: 'text/javascript' }));
    helpers = [0, 1].map(() => { const k = new Worker(url); k.onmessage = e => { const [n, b] = e.data, q = asked.get(n); asked.delete(n); b ? q.ok(b) : bake(...q.job, here).then(q.ok, q.no); };
      k.onerror = () => { helpers = []; asked.forEach(q => bake(...q.job, here).then(q.ok, q.no)); asked.clear(); }; return k; });
  } catch (e) { helpers = []; }
  if (!helpers.length) return bake(...job, here);
  return new Promise((ok, no) => { const n = turn++; asked.set(n, { job, ok, no }); try { helpers[n % 2].postMessage([n, job]); } catch (e) { asked.delete(n); bake(...job, here).then(ok, no); } });
}
async function card(t) {
  const { w, h, r } = folderRects()[tiles.indexOf(t)]; if (!t.thumb || t.card && t.card.w === w && t.card.r === r && t.card.d === dpr) return;
  const d = dpr, b = await helped(t.thumb, w, h, r, d).catch(() => null); if (b && d === dpr) { t.card = { b, w, r, d }; dirty = true; }
}
/* full-quality pictures for the grid: one at the widest a tile gets, one made exactly for the resting grid */
let filled = false;
function fill(gently) {
  filled = true; const was = [hot, filter]; filter = 'All'; hot = null; const g = gridRects(), todo = tiles.map(t => { const n = t.p.tile; hot = t.p.id; const b = gridRects()[hot]; return [t, need(n, g[hot].w, g[hot].h), need(n, b.w, b.h)]; }); [hot, filter] = was;
  const one = async () => { while (gently && state.page === 'cover' && (intro || tiles.some(t => gsap.isTweening(t)))) await new Promise(r => setTimeout(r, 150)); const j = todo.shift(); if (!j) return; const [t, r, b] = j;
    if (!(t.bw >= b * .98)) { t.bw = b; t.big = await photo(t.p.tile, b).catch(() => t.big); }
    if (t.rw !== r) { t.rw = r; t.rest = null; t.rest = await photo(t.p.tile, r).catch(() => null); }
    dirty = true; return one(); };
  return Promise.all(gently ? [one()] : [one(), one()]);
}
/* the filtered grids show fewer, larger tiles, which need a larger picture */
const widen = () => tiles.forEach(async t => { const r = spots?.[t.p.id], b = r && need(t.p.tile, r.w, r.h) * (filter === 'All' ? 1 : 1.25); if (!r || b <= t.bw * 1.02) return; t.bw = b; const f = await photo(t.p.tile, b).catch(() => null); if (f && t.bw === b) { t.big = f; dirty = true; crisp = false; } });
/* a loose copy of a tile's picture, for the trip into a project and back */
const copyOf = t => { const b = t.big || t.thumb, c = document.createElement('canvas'); if (b) { c.width = b.width; c.height = b.height; c.getContext('2d').drawImage(b, 0, 0); } return c; };
const rectOf = t => ({ left: t.x, top: t.y, right: t.x + t.w, bottom: t.y + t.h, width: t.w, height: t.h });

function gridRects() {
  const top = css('--strip'), pad = css('--pad'), gap = css('--gap'), bar = phone() ? 46 : 42;
  const L = GRIDS[phone() ? 'phone' : 'desktop'][filter], X = pad, Y = top + pad + bar - 6, W = innerWidth - pad * 2, H = innerHeight - Y - pad;
  const cw = Array(L.c).fill(1), rh = Array(L.r).fill(1), h = hot && L.at[hot];
  if (h) { const k = .62; for (let i = 0; i < h[2]; i++) cw[h[0] - 1 + i] += k / h[2]; for (let i = 0; i < h[3]; i++) rh[h[1] - 1 + i] += k / h[3]; }
  const track = (a, size) => { const u = (size - gap * (a.length - 1)) / a.reduce((x, y) => x + y); let p = 0; return a.map(f => { const o = [p, f * u]; p += f * u + gap; return o; }); };
  const C = track(cw, W), R = track(rh, H), out = {};
  for (const id in L.at) { const [c, r, w, hh] = L.at[id], a = C[c - 1], b = C[c + w - 2], d = R[r - 1], e = R[r + hh - 2];
    const q = v => Math.round(v * dpr) / dpr, x = q(X + a[0]), y = q(Y + d[0]); out[id] = { x, y, w: q(X + b[0] + b[1]) - x, h: q(Y + e[0] + e[1]) - y, r: 0, s: 1, e: 0 }; }
  return out;
}
function folderRects(lift = 0) {
  const fw = css('--fw'), fh = css('--fh'), x0 = innerWidth / 2 - fw / 2, y0 = innerHeight / 2 - fh * .36, w = fw * .235, h = w * 1.22;
  return tiles.map((t, i) => { const k = i / (tiles.length - 1), up = [.17, .27, .2, .32, .22, .3, .18, .26, .2][i];
    return { x: x0 + fw * (phone() ? .2 + k * .54 : .12 + k * .4), y: y0 - fh * (up + lift) + Math.abs(k - .5) * fh * .06, w, h, r: (k - .45) * 15 + (i % 2 ? 2 : -2), s: 1, e: 1 }; });
}
const move = (t, to, o = {}) => { if (to.w && t.th !== to.h) { t.th = to.h; t.n.style.height = to.h + 'px'; } if (to.w) t.n.style.width = to.w + 'px'; draw(t);
  return gsap.to(t, { ...to, duration: .75, ease: 'expo.out', overwrite: true, onUpdate: draw, onUpdateParams: [t], ...o }); };
/* put a tile somewhere at once */
const place = (t, r) => { gsap.killTweensOf(t); Object.assign(t, r); t.th = t.h; t.n.style.width = t.w + 'px'; t.n.style.height = t.h + 'px'; draw(t); };
function settle(o = {}) {
  const g = spots = gridRects();
  tiles.forEach((t, i) => { const r = g[t.p.id]; const back = r && !t.on; t.on = !!r; t.n.style.visibility = '';
    t.n.tabIndex = r ? 0 : -1; t.n.style.pointerEvents = r ? '' : 'none';
    if (r) { if (back) place(t, { ...r, s: 0 }); move(t, r, { ...o, delay: (o.each || 0) * i }); }
    else move(t, { s: 0 }, { duration: .4, ease: 'power3.in', onComplete: () => t.n.style.visibility = 'hidden' }); });
}

/* hover: tracks widen, then the tile flips through the project.
   The tile is found from where the tiles are heading, and only when the mouse itself moves, so tiles sliding under a
   still mouse can't set each other off */
let peek, dwell, cooling, spots = null;
function unpeek() { clearInterval(peek); clearTimeout(dwell); tiles.forEach(t => { if (t.flip) { t.flip = null; dirty = true; } }); }
function heat(id) {
  if (hot === id || touch) return; unpeek();
  hot = id; tiles.forEach(t => t.n.classList.toggle('hot', t.p.id === id)); settle({ duration: .8 });
  const t = tiles.find(t => t.p.id === id); if (!t) return;
  dwell = setTimeout(async () => { /* only once the mouse has rested here */
    ready(t.p); heroArt(t); if (calm) return;
    t.pk ??= Promise.all(t.p.peek.map(n => photo(n, need(n, t.w, t.h)).catch(() => null))); const pk = (await t.pk).filter(Boolean); if (hot !== id || !P.hidden || state.page !== 'work') return;
    let k = 0; const flip = () => { t.flip = pk[k++ % (pk.length + 1)] || null; dirty = true; }; clearInterval(peek); peek = setInterval(flip, 750);
  }, 850);
}
let mouse = null;
addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; if (!mouse) requestAnimationFrame(() => { const m = mouse; mouse = null; seek(m.clientX, m.clientY, m.target); }); mouse = e; }, { passive: true });
function seek(x, y, over) {
  if (state.page !== 'work' || state.busy || !P.hidden || !Z.hidden) return;
  const g = spots, m = css('--gap') / 2 + 1; let id = null; if (g && !over.closest?.('#strip,.filters')) for (const k in g) { const r = g[k]; if (x >= r.x - m && x <= r.x + r.w + m && y >= r.y - m && y <= r.y + r.h + m) { id = k; break; } }
  clearTimeout(cooling); if (id) heat(id); else if (hot) cooling = setTimeout(heat, 120, null);
}
document.addEventListener('mouseleave', () => { clearTimeout(cooling); if (state.page === 'work' && !state.busy) cooling = setTimeout(heat, 120, null); });
$$('[data-f]').forEach(b => b.onclick = () => { unpeek(); filter = b.dataset.f; hot = null; tiles.forEach(t => t.n.classList.remove('hot')); $$('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b)); settle({ duration: .9, each: .02 }); widen(); });

/* ------------------------------------------------ cover */
function size() {
  const W = innerWidth, H = innerHeight, fw = phone() ? Math.min(W * .84, H * .62) : Math.min(W * .56, H * (W <= 1100 ? .85 : 1.05), (H / 2 - 86) / .3712, 1000); /* leaves room for the button below */
  document.documentElement.style.setProperty('--fw', fw + 'px'); document.documentElement.style.setProperty('--fh', fw * (phone() ? .92 : .58) + 'px');
}
const pol = $('#polaroid'), front = $('.front'), fF = $('#f-front'), fB = $('#f-back'), work = $('#work');
let intro = null;
function toCover(first) {
  state.page = 'cover'; document.body.classList.add('at-cover'); unpeek(); tabs = false; hot = null; filter = 'All'; tiles.forEach(t => t.n.classList.remove('hot'));
  $$('[data-f]').forEach(x => x.setAttribute('aria-pressed', x.dataset.f === 'All'));
  tiles.forEach(t => { t.on = true; t.n.tabIndex = -1; t.n.style.visibility = ''; });
  [fF, fB, pol].forEach(n => n.hidden = false); $('#open').tabIndex = 0;
  const R = folderRects(); if (first) { intro = { kill() { leave?.(); } }; tiles.forEach((t, i) => place(t, R[i])); gsap.set(work, { yPercent: 101 }); gsap.set(pol, { rotation: -5 }); entrance(R); return; }
  gsap.set(front, { rotationX: 0 }); gsap.set(pol, { rotation: -5 });
  const tl = intro = gsap.timeline({ onComplete: landed });
  tl.to(work, { yPercent: 101, duration: .8, ease: 'expo.inOut' }, 0)
    .fromTo([fB, fF], { y: innerHeight }, { y: 0, duration: .9, ease: 'expo.out' }, .15)
    .fromTo(pol, { y: -innerHeight }, { y: 0, duration: .9, ease: 'expo.out' }, .4);
  tiles.forEach((t, i) => move(t, R[i], { duration: .9, delay: .1 + i * .025, ease: 'expo.inOut' }));
}
const landed = () => { intro = null; if (!touch && fF.matches(':hover')) peekFolder(.09); };
/* the entrance. Every piece is a finished picture that the browser slides by itself, so nothing else going on while the page loads can hold it up.
   The first time anything is drawn the graphics card also has to set itself up, so the cover is first drawn in place behind a veil that looks
   like the empty desk, and the entrance starts once frames arrive evenly */
let leave = null; /* ends the entrance at once, wherever it is */
const steady = (cap, off) => new Promise(ok => { const gaps = []; let last = 0, t0 = 0, even = 0;
  const tick = now => { t0 ||= now; if (last) gaps.push(now - last); last = now; const usual = [...gaps].sort((a, b) => a - b)[gaps.length >> 1] || 0;
    even = gaps.length > 2 && gaps.at(-1) < Math.min(usual * 1.5 + 1, 26) ? even + 1 : 0; even > 5 || now - t0 > cap || off() ? ok() : requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
function entrance(R) {
  const veil = el('div', 'veil'), shaking = [], going = [], prints = [], q = calm ? 0 : 1, low = css('--fh') * .6, parts = [fB, fF, pol]; let over = false;
  document.body.append(veil); cv.style.opacity = 0;
  const run = (n, k, o) => { const a = n.animate(k, { fill: 'backwards', ...o }); going.push(a); return a; }, down = n => new DOMMatrix(getComputedStyle(n).transform).m42;
  parts.forEach(n => { const turn = n === pol ? 'rotate(-5deg)' : ''; shaking.push(n.animate([{ transform: `translate3d(0,.4px,0) ${turn}` }, { transform: `translate3d(0,0,0) ${turn}` }], { duration: 120, iterations: Infinity })); });
  leave = () => { if (over) return; over = true; leave = null; veil.remove();
    const dy = parts.map(down), py = tiles.map((t, i) => !prints[i] || getComputedStyle(prints[i]).opacity < 1 ? low : down(prints[i]));
    [...shaking, ...going].forEach(a => a.cancel()); cv.style.opacity = ''; /* opened halfway: carry on from where things are */
    parts.forEach((n, i) => { if (Math.abs(dy[i]) >= 1) gsap.set(n, { y: dy[i] }); }); tiles.forEach((t, i) => { if (Math.abs(py[i]) >= 1) place(t, { ...R[i], y: R[i].y + py[i] }); });
    dirty = true; requestAnimationFrame(() => prints.forEach(c => c.remove())); };
  /* prints that are ready in time are laid out before anything moves. On a slow connection the folder doesn't wait for them:
     they are handed over one per frame once it has landed */
  const pause = ms => new Promise(r => setTimeout(r, ms));
  const lay = async spread => { await printed; for (const [i, t] of tiles.entries()) { if (over) return; if (!t.card) continue;
    const { b } = t.card, r = R[i], c = document.createElement('canvas'); c.className = 'print'; c.width = b.width; c.height = b.height; c.getContext('2d').drawImage(b, 0, 0);
    c.style.cssText = `opacity:.004;width:${b.width / dpr}px;height:${b.height / dpr}px;left:${Math.round((r.x + r.w / 2) * dpr - b.width / 2) / dpr}px;top:${Math.round((r.y + r.h / 2) * dpr - b.height / 2) / dpr}px`;
    prints[i] = c; layer.append(c); if (spread) await new Promise(requestAnimationFrame); } };
  (async () => { const inTime = await Promise.race([printed.then(() => true), pause(700)]); if (inTime) await lay(); await steady(500, () => over); if (over) return; const H = innerHeight, out = 'cubic-bezier(.16,1,.3,1)', t0 = performance.now();
    [fB, fF].forEach(n => run(n, [{ transform: `translate3d(0,${H * .9}px,0)` }, { transform: 'translate3d(0,0,0)' }], { duration: 1100 * q, easing: out }));
    run(pol, [{ transform: `translate3d(0,${-H}px,0) rotate(14deg)` }, { transform: 'translate3d(0,0,0) rotate(-5deg)' }], { duration: 900 * q, delay: 350 * q, easing: out });
    shaking.forEach(a => a.cancel()); veil.remove(); if (!inTime) { await pause(480 * q); await lay(true); } if (over) return;
    const wait = Math.max(0, 750 - (performance.now() - t0));
    prints.forEach((c, i) => { const o = { duration: 900 * q, delay: (wait + i * 45) * q }; c.style.opacity = '';
      run(c, [{ transform: `translate3d(0,${low}px,0)` }, { transform: 'translate3d(0,0,0)' }], { ...o, easing: 'cubic-bezier(.34,1.42,.5,1)' }); run(c, [{ opacity: .004 }, { opacity: 1 }], { ...o, easing: 'step-start' }); });
    Promise.all(going.map(a => a.finished)).then(() => { leave?.(); landed(); }, () => {}); })();
}
function openFolder(quick) {
  state.page = 'work'; const done = () => { [fF, fB, pol].forEach(n => n.hidden = true); gsap.set([fF, fB, pol], { y: 0 }); state.busy = false; };
  intro?.kill(); intro = null; gsap.killTweensOf([fF, fB, pol, work, front]); $('#open').tabIndex = -1;
  if (quick) { document.body.classList.remove('at-cover'); gsap.set(work, { yPercent: 0 }); const g = spots = gridRects(); tiles.forEach(t => { place(t, g[t.p.id]); t.n.tabIndex = 0; }); tabs = true; if (!filled) fill(); return done(); }
  state.busy = true; if (!filled) fill(); gsap.delayedCall(1.75, () => { if (state.page !== 'cover') { tabs = true; dirty = true; } });
  tiles.forEach((t, i) => { const up = folderRects(.28)[i]; gsap.to(t, { y: up.y, duration: .4, delay: i * .015, ease: 'power3.out', overwrite: true, onUpdate: draw, onUpdateParams: [t] }); });
  gsap.timeline({ onComplete: done })
    .to(front, { rotationX: -72, duration: .55, ease: 'power3.in' }, .05)
    .to(pol, { y: innerHeight, rotation: -24, duration: .7, ease: 'power3.in' }, .1)
    .to([fF, fB], { y: innerHeight * 1.1, duration: .65, ease: 'power3.in' }, .45)
    .add(() => { document.body.classList.remove('at-cover'); settle({ duration: 1.05, ease: 'expo.inOut', each: .035 }); }, .42)
    .fromTo(work, { yPercent: 101 }, { yPercent: 0, duration: .95, ease: 'expo.out' }, .62);
}
fF.onclick = () => hash('work');
let away; if (!touch) { fF.onmouseenter = () => { clearTimeout(away); peekFolder(.09); }; fF.onmouseleave = () => { clearTimeout(away); away = setTimeout(peekFolder, 90, 0); }; }
const peekFolder = l => state.page === 'cover' && !intro && folderRects(l).forEach((r, i) => move(tiles[i], r, { duration: .6, ease: 'back.out(2)', delay: i * .012 }));

/* ------------------------------------------------ sheets */
let z = 20;
const portrait = () => $$('img[data-later]').forEach(i => { i.sizes = i.dataset.sizes; i.srcset = i.dataset.later; i.removeAttribute('data-later'); });
function show(name) {
  const from = state.page; if (from === name) return;
  const cur = $('#' + from), next = $('#' + name);
  if (from === 'cover') { openFolder(true); if (name === 'work') return; }
  unpeek(); clearTimeout(cooling);
  state.page = name;
  if (name === 'work') { hot = null; tiles.forEach(t => t.n.classList.remove('hot')); settle({ duration: .01 }); gsap.to(cur, { yPercent: 101, duration: .7, ease: 'expo.inOut', onComplete: () => { cur.hidden = true; } }); return; }
  next.hidden = false; next.scrollTop = 0; next.style.zIndex = Math.min(++z, 29); if (z > 28) { z = 21; if (cur && cur.id !== 'cover') cur.style.zIndex = 20; next.style.zIndex = 21; }
  gsap.fromTo(next, { yPercent: 101 }, { yPercent: 0, duration: .85, ease: 'expo.out', overwrite: true, onComplete: () => { $$('.sheet').forEach(s => { if (s !== next && s.id !== 'work') s.hidden = true; }); } });
  if (name === 'about') { portrait();
    abSet(0);
    gsap.fromTo('.ab1 .pic img', { scale: 1.2 }, { scale: 1, duration: 1.5, delay: .1, ease: 'expo.out' });
    gsap.fromTo('.ab1 .hi>*', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: .8, delay: .25, stagger: .06, ease: 'expo.out', clearProps: 'transform,opacity' });
  }
  if (name === 'contact') { portrait();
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
const wake = (b, soft) => Promise.all([...$$('img[data-w-src]', b).map(i => {
  for (const k of ['sizes', 'srcset', 'src']) { const v = i.getAttribute('data-w-' + k); i.removeAttribute('data-w-' + k); if (v) i[k] = v; }
  return (soft ? new Promise(r => { if (i.complete) r(); i.onload = i.onerror = r; }) : i.decode()).catch(() => {}).then(() => { i.style.background = ''; });
}), ...$$('video[data-poster]', b).map(v => { v.poster = v.dataset.poster; v.removeAttribute('data-poster'); v.preload = 'auto'; })]);
/* the size a cell will be drawn at, known before it exists */
const room = (c, single) => { const s = phone(), a = s ? c.m : c.d; return a && (single && !s ? [innerWidth, innerHeight] : [innerWidth * a[2] / (s ? 4 : 12), innerHeight * a[3] / (s ? 8 : 6)]); };
const single = b => b.cells.filter(c => c.d).length === 1;
/* fetch pictures of projects nobody has opened yet, most likely first. Steps aside when a project is pointed at or opened */
const kept = new Map(), thrifty = navigator.connection?.saveData; let line = [], going = [], hold = false;
const fetchAhead = () => { if (state.busy) return setTimeout(fetchAhead, 400); while (!hold && going.length < 4 && line.length) { const job = line.shift(), [k, start] = job; if (kept.has(k)) continue;
  const i = new Image(); i.fetchPriority = 'low'; kept.set(k, i); start(i); going.push(job); new Promise(r => { i.onload = i.onerror = r; }).then(() => { if (job[2]) i.decode().catch(() => {}); if (going.includes(job)) { going = going.filter(g => g !== job); fetchAhead(); } }); } };
const makeWay = keep => { const off = going.filter(([k]) => !keep.includes(k)); going = going.filter(g => !off.includes(g));
  off.forEach(([k]) => { const i = kept.get(k); kept.delete(k); i.removeAttribute('srcset'); i.removeAttribute('src'); }); line.push(...off); };
const sized = (n, sizes) => [n, i => { i.sizes = sizes; i.srcset = /srcset="([^"]*)"/.exec(set(n))[1]; i.src = small(n); }], whole = n => [n, i => { i.src = src(n); }];
const shots = (p, upto = 9) => [sized(p.hero, p.out ? OUT : BIG), ...(p.out ? [whole(p.out.over)] : []), ...p.boards.slice(0, upto).flatMap(b => b.cells.flatMap(c => { const r = room(c, single(b)); if (!r) return [];
  return c.i ? [sized(c.i, need(c.i, ...r) + 'px')] : c.f ? [...(c.beside ? [whole(c.beside)] : []), ...Array.from({ length: c.n }, (_, k) => whole(c.f + '_f' + k))] : c.pop || c.disc ? [whole(c.pop || c.disc)] : []; }))];
const ready = (p, upto) => { if (thrifty) return; const s = shots(p, upto); if (s.every(([k]) => kept.has(k))) return; s[0][2] = true; makeWay(s.map(([k]) => k)); line = [...s, ...line]; fetchAhead(); };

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
  gsap.timeline({ delay: .95 }).to(b, { strokeDashoffset: 0, duration: 1.7, ease: 'power2.inOut' }).to(b, { fillOpacity: 1, duration: .35 }, '-=.15').to(d, { opacity: 1, duration: .4, stagger: { amount: .6 } }, '<.1');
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
  /* everything else loads once the opening has played, and never while screens are sliding */
  const calmly = () => new Promise(r => { const ask = () => boards !== mine || !lock ? r() : setTimeout(ask, 120); ask(); }), mineStill = f => () => boards === mine && f();
  const steps = [() => Promise.all($$('.hero img', P).map(i => i.decode().catch(() => {}))), () => warm(at + 1), ...mine.slice(2).map(b => () => wake(b, true))];
  steps.reduce((done, f) => done.then(calmly).then(mineStill(f)), Promise.resolve()).then(calmly)
    .then(() => { if (boards !== mine) return; hold = false; ready(next, phone() ? 1 : 9); fetchAhead(); });
}
/* the screen next to this one is painted ahead of time, all but invisible, so it only has to slide */
const chill = keep => boards.forEach(b => { if (!keep.includes(b)) { b.classList.remove('warm'); b.inert = false; } });
async function warm(i) {
  const b = boards[i], mine = boards; if (!b) return; await wake(b);
  if (boards !== mine || lock || Math.abs(i - at) !== 1 || b.classList.contains('on')) return; b.style.zIndex = ''; b.inert = true; b.classList.add('warm');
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
  chill([]); a.style.zIndex = 1; b.style.zIndex = 2; b.classList.add('on'); wake(b);
  const run = (list, inn) => { const cols = [...new Set(list.map(n => Math.round(n.getBoundingClientRect().left)))].sort((x, y) => x - y);
    list.forEach(n => { const c = cols.indexOf(Math.round(n.getBoundingClientRect().left)), s = (c % 2 ? -1 : 1) * dir;
      gsap.killTweensOf(n); gsap.fromTo(n, { y: inn ? s * H : 0 }, { y: inn ? 0 : -s * H, duration: 1, delay: c * .045, ease: 'expo.inOut' }); }); };
  gsap.set(pieces(b), { y: 0 }); const A = pieces(a), B = pieces(b); run(A); run(B, true);
  $$('[data-svg]', b).forEach(ink);
  if (!calm) $$('video', b).forEach(v => { v.currentTime = 0; gsap.delayedCall(1.15, () => boards[at] === b && v.play().catch(() => {})); }); /* films start as their board lands */
  const pop = $('.pop img', b); if (pop) gsap.fromTo(pop, { yPercent: 60, rotation: -8 }, { yPercent: 0, rotation: 0, duration: 1.1, delay: .65, ease: 'back.out(1.4)' });
  gsap.delayedCall(.35, ui); gsap.delayedCall(1.2, () => { a.classList.remove('on'); $$('video', a).forEach(v => v.pause()); gsap.set(A, { y: 0 }); lock = false; warm(i + dir); warm(i - dir); });
}
function go(d) { if (lock) return; if (d > 0 && at === boards.length - 1) return hash(P.dataset.next); if (d < 0 && !at) return hash('work'); to(at + d); }

/* the picture on a project's cover, made at the size it is shown */
const heroArt = t => t.hero ??= photo(t.p.hero, need(t.p.hero, innerWidth * (phone() ? 1 : t.p.out ? .45 : t.p.wide ? .7 : .55), innerHeight * .85)).then(b => t.heroB = b).catch(() => null);
const asCanvas = (b, w = b.naturalWidth, h = b.naturalHeight) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(b, 0, 0, w, h); return c; };
const full = () => ({ left: 0, top: 0, width: innerWidth, height: innerHeight }), box = r => ({ left: r.left, top: r.top, width: r.width ?? r.right - r.left, height: r.height ?? r.bottom - r.top });
/* the moving panel and the picture on it are drawn on one canvas, so opening and closing cost the same on every frame */
const st = document.createElement('canvas'), sx = st.getContext('2d'); st.className = 'stage';
function stage(o) { const W = Math.round(innerWidth * dpr), H = Math.round(innerHeight * dpr); if (st.width !== W || st.height !== H) { st.width = W; st.height = H; } st.style.width = W / dpr + 'px'; st.style.height = H / dpr + 'px';
  P.prepend(st); return o; }
function frameOf({ bg, pics, a, b, pa, pb, k, back }) {
  const mix = (p, q) => ({ left: p.left + (q.left - p.left) * k, top: p.top + (q.top - p.top) * k, width: p.width + (q.width - p.width) * k, height: p.height + (q.height - p.height) * k });
  const path = (r, c) => { sx.beginPath(); sx.roundRect(r.left, r.top, r.width, r.height, c); }, r = mix(a, b);
  sx.setTransform(dpr, 0, 0, dpr, 0, 0); sx.clearRect(0, 0, innerWidth, innerHeight); sx.fillStyle = bg; path(r, rad * (back ? k : 1 - k)); sx.fill();
  if (!pics.length) return; const q = mix(pa, pb); sx.save(); path(q, rad); sx.clip(); sx.imageSmoothingQuality = 'high';
  for (const { img, o } of pics) { const s = Math.max(q.width / img.width, q.height / img.height), w = img.width * s, h = img.height * s; sx.globalAlpha = Math.max(o, .004); sx.drawImage(img, q.left + (q.width - w) / 2, q.top + (q.height - h) / 2, w, h); }
  sx.restore();
}
const soon = f => requestAnimationFrame(() => requestAnimationFrame(f));
let trip = 0;
const frame = () => $('.hero .frame', P) || $('.hero', P);
function openFrom(id, r) { origin = r; hash(id); }
function openProject(id) {
  const p = byId[id], t = tiles.find(t => t.p.id === id), swap = !P.hidden, my = ++trip; let r = origin; origin = null;
  gsap.killTweensOf(P); lock = true;
  let ghost; if (swap) { /* next project rises over the last one, which is moved aside as it is, not copied */
    $$('.board', P).forEach(b => { if (!b.classList.contains('on')) b.remove(); }); $$('.warm', P).forEach(b => b.remove()); $$('video', P).forEach(v => v.pause());
    ghost = el('div', 'ghost'); ghost.style.background = P.style.background; ghost.append(...P.childNodes); document.body.append(ghost);
  } else if (!r) r = state.page === 'work' && t.on ? rectOf(t) : { top: innerHeight, right: innerWidth, bottom: innerHeight, left: 0 };
  state.project = id; unpeek(); clearTimeout(cooling); P.hidden = false; build(p); lock = true;
  document.title = `${p.name}, Raghav Goyal`;
  const hero = $('.hero', P), facts = $('.b0 .facts', P), letters = $$('.b0 h2 i', P), bars = $$('.p-ui', P), over = $('.over', hero);
  gsap.set(letters, { yPercent: 108 }); gsap.set(facts, { opacity: 0 }); if (over) gsap.set(over, { opacity: 0 });
  const done = () => { if (trip !== my) return; P.style.background = p.bg; lock = false; heroArt(t); if (keys) $('.x', P)?.focus({ preventScroll: true }); };
  const words = d => { gsap.to(letters, { yPercent: 0, duration: .9, stagger: .03, delay: d, ease: 'expo.out' }); gsap.to(facts, { opacity: 1, duration: .5, delay: d + .25 });
    if (over) gsap.fromTo(over, { clipPath: 'inset(0% 8.46% 0% 4.17%)', opacity: 0 }, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: .9, delay: d + .7, ease: 'expo.out' }); }; /* they slide out past the frame */
  if (swap) { /* built below the window, picture unpacked, then the whole page slides up in one piece */
    gsap.set(P, { y: innerHeight });
    Promise.race([Promise.all($$('img', hero).map(i => i.decode().catch(() => {}))), new Promise(r => setTimeout(r, 450))]).then(() => soon(() => {
      if (trip !== my) return ghost.remove();
      gsap.to(ghost, { y: -innerHeight * .3, duration: .95, ease: 'expo.inOut', onComplete: () => ghost.remove() });
      gsap.to(P, { y: 0, duration: .95, ease: 'expo.inOut', onComplete: () => { gsap.set(P, { clearProps: 'transform' }); done(); } }); words(.5);
    }));
    return;
  }
  /* a plain panel in the project's colour grows from the tile, the picture flies along on top, the words follow */
  gsap.set(P, { clearProps: 'transform,opacity' }); P.style.background = 'none'; gsap.set(bars, { opacity: 0 }); hero.style.visibility = 'hidden';
  const flying = t.on && state.page === 'work', a = box(r), s = stage({ bg: p.bg, pics: flying ? [{ img: copyOf(t), o: 1 }] : [], a, b: full(), pa: a, pb: flying ? box(frame().getBoundingClientRect()) : a, k: 0 });
  const add = img => { const n = { img, o: 0 }; s.pics.push(n); return n; }, other = flying && p.tile !== p.hero, n = other && t.heroB && add(t.heroB); frameOf(s); heroArt(t);
  soon(() => { if (trip !== my) return; const t0 = performance.now();
    if (n) gsap.to(n, { o: 1, duration: .28, delay: .33 }); else if (other) t.hero.then(b => { if (b && s.k < 1 && trip === my) gsap.to(add(b), { o: 1, duration: .28, delay: Math.max(0, .33 - (performance.now() - t0) / 1000) }); });
    gsap.to(s, { k: 1, duration: .95, ease: 'expo.inOut', onUpdate: () => trip === my && frameOf(s), onComplete: () => { if (trip !== my) return; done();
      if (flying) Promise.all($$('.frame>span img, :scope>img', hero).map(i => i.decode().catch(() => {}))).then(() => { hero.style.visibility = ''; soon(() => soon(() => trip === my && st.remove())); }); else st.remove(); } });
    gsap.to(bars, { opacity: 1, duration: .3, delay: .65 }); words(.58);
    if (!flying) { const m = $('img', hero); m.decode().catch(() => {}).then(() => { if (trip !== my) return; hero.style.visibility = ''; gsap.fromTo(hero, { opacity: 0 }, { opacity: 1, duration: .4, delay: .5 }); gsap.fromTo(m, { scale: 1.2 }, { scale: 1, duration: 1.1, delay: .5, ease: 'expo.out' }); }); }
  });
}
function closeProject() {
  if (P.hidden) return; const id = state.project, p = byId[id], t = tiles.find(t => t.p.id === id), my = ++trip; state.project = null; hot = null; document.title = 'Raghav Goyal, brand identity and packaging';
  tiles.forEach(t => t.n.classList.remove('hot')); settle({ duration: .01 }); lock = true; const g = gridRects()[id], home = state.page === 'work' && g;
  gsap.killTweensOf(P); $$('.ghost').forEach(n => n.remove()); chill([]);
  const end = () => { if (trip !== my) return; P.hidden = true; P.innerHTML = ''; boards = []; gsap.set(P, { clearProps: 'transform,opacity' }); lock = false; };
  if (!home) { gsap.to(P, { y: innerHeight, duration: .75, ease: 'expo.inOut', onComplete: end }); return; }
  gsap.set(P, { clearProps: 'transform' });
  const b = { left: g.x, top: g.y, width: g.w, height: g.h }, tile = { img: copyOf(t), o: 0 }, pics = [tile]; let from = b;
  if (!at) { const hero = $('.hero', P), m = $('img', hero); from = box(frame().getBoundingClientRect()); if (t.heroB) pics.unshift({ img: t.heroB, o: 1 }); else if (m.complete && m.naturalWidth) pics.unshift({ img: asCanvas(m), o: 1 }); else tile.o = 1; hero.style.visibility = 'hidden'; }
  const s = stage({ bg: p.bg, pics, a: full(), b, pa: from, pb: b, k: 0, back: true }); frameOf(s); P.style.background = 'none';
  soon(() => { if (trip !== my) return;
    gsap.to($$('.board,.p-ui', P), { opacity: 0, duration: .22 }); gsap.to(tile, { o: 1, duration: .28, delay: at ? .15 : .3 });
    gsap.to(s, { k: 1, duration: .75, ease: 'expo.inOut', onUpdate: () => trip === my && frameOf(s), onComplete: () => { if (trip !== my) return; gsap.to(P, { opacity: 0, duration: .18, onComplete: end }); keys && t.n.focus({ preventScroll: true }); } });
  });
}

/* ------------------------------------------------ enlarge a picture */
const Z = $('#zoom'); let zb;
function zoom(b) {
  const r = ($('.frame', b) || b).getBoundingClientRect(), im = new Image(), t = $('img', b); im.src = src(b.dataset.zoom); im.alt = t.alt; zb = b;
  const ar = $('.over', b) ? 5151 / 5625 : t.naturalWidth / t.naturalHeight || 1, m = phone() ? 10 : 56, w = Math.min(innerWidth - m * 2, (innerHeight - 120) * ar), h = w / ar;
  $('.fly', Z)?.remove(); const f = el('div', 'fly'); f.append(im); Z.append(f); Z.hidden = false; gsap.killTweensOf(Z); gsap.fromTo(Z, { opacity: 0 }, { opacity: 1, duration: .25 });
  /* laid out once at its final size, then only scaled up from where it was */
  gsap.set(f, { left: (innerWidth - w) / 2, top: (innerHeight - h) / 2, width: w, height: h, opacity: 0, x: r.left + r.width / 2 - innerWidth / 2, y: r.top + r.height / 2 - innerHeight / 2, scale: Math.min(1, Math.max(r.width / w, r.height / h)) });
  im.decode().catch(() => {}).then(() => soon(() => { gsap.to(f, { opacity: 1, duration: .2 }); gsap.to(f, { x: 0, y: 0, scale: 1, duration: .7, ease: 'expo.out' }); })); $('button', Z).focus();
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
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { size(); fitCanvas(); fit(); thumbs(); if (filled) fill().then(widen); if (state.page === 'cover') folderRects().forEach((r, i) => move(tiles[i], r, { duration: .3 })); else settle({ duration: .3 }); }, 80); });

size(); fitCanvas();
const start = () => { const to = byId[location.hash.slice(1)] ? location.hash.slice(1) : ''; plain('replaceState', to); /* only links to one project skip the cover */
  size(); document.body.classList.remove('wait'); route(to, true); setTimeout(() => filled || fill(!to), to ? 0 : 1500);
  const ahead = () => setTimeout(() => { portrait(); line.push(...PROJECTS.flatMap(p => shots(p, 1)), ...PROJECTS.flatMap(p => shots(p))); fetchAhead(); }, 5000);
  if (!thrifty && !phone()) document.readyState === 'complete' ? ahead() : addEventListener('load', ahead); };
/* the folder and the portrait come in as soon as they can be drawn. The prints get ready meanwhile and rise out of the folder once it has landed */
const printed = thumbs();
const grains = ['folder', 'desk'].map(n => { const i = new Image(); i.src = `img/grain-${n}.png`; return i; });
Promise.race([Promise.all([...['40px "League Gothic"', 'italic 20px "Instrument Serif"', '14px "PT Mono"', '16px "Inter Tight"', '500 16px "Inter Tight"'].map(f => document.fonts.load(f)), ...[$('#polaroid img'), ...grains].map(i => i.decode().catch(() => {}))]), new Promise(r => setTimeout(r, 4000))]).then(start);
/* add ?fps to the address to see how smoothly this computer draws the page */
if (/[?&]fps/.test(location.search)) { const o = el('div', 'fps'); document.body.append(o); let f = [], g = ''; try { const w = document.createElement('canvas').getContext('webgl'), x = w.getExtension('WEBGL_debug_renderer_info'); g = w.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : w.RENDERER); } catch (e) { g = 'no graphics card in use'; }
  let q = performance.now(), low = 999, bad = 0; const tick = n => { f.push(n - q); q = n; requestAnimationFrame(tick); }; requestAnimationFrame(tick);
  setInterval(() => { if (!f.length) return; const s = f.reduce((a, b) => a + b), v = Math.round(1000 * f.length / s), m = Math.round(Math.max(...f)); f = []; low = Math.min(low, v); bad = Math.max(bad, m); o.textContent = `${v} frames a second, longest ${m} ms | lowest ${low}, longest so far ${bad} ms | ${innerWidth}x${innerHeight} at ${devicePixelRatio} | ${g}`; }, 500); }
})();
