(() => {
  const S = window.SITE, P = window.PROJECTS;
  const root = document.documentElement.dataset.root || "./";
  const page = document.documentElement.dataset.page || "home";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (t = "") => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const bySlug = Object.fromEntries(P.map(p => [p.slug, p]));
  const url = slug => `${root}projects/${slug}/`;
  // Framer CDN resizes on the fly; gifs stay as-is so they keep animating
  const sz = (u, w) => /\.gif$/i.test(u) ? u : `${u}?scale-down-to=${w}`;
  const arrow = `<svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1 9L9 1M9 1H2.5M9 1V7.5" stroke="currentColor" stroke-width="1.4"/></svg>`;
  const rollLink = (href, label, attrs = "") => `<a href="${href}" ${attrs}><span>${label}</span><span aria-hidden="true">${label}</span></a>`;

  // wrap each word, optionally inside an overflow mask
  const words = (text, mask) => esc(text).split(/\s+/).filter(Boolean).map(w =>
    mask ? `<span class="line" style="display:inline-block;vertical-align:top"><span class="word">${w}</span></span>` : `<span class="word">${w}</span>`
  ).join(" ");
  const chars = text => text.split(" ").map(w => `<span class="cw">${[...w].map(c => `<span class="word">${esc(c)}</span>`).join("")}</span>`).join(`<span class="sp"> </span>`);

  /* ================= shared chrome ================= */
  const chrome = () => `
    <div class="cursor"></div><div class="view"><span>View ${arrow}</span></div>
    <a class="inq" href="${S.inquire}" target="_blank" rel="noopener">INQUIRE NOW</a>`;

  const footer = (extra = "") => `
    <footer class="foot" id="contacts">
      <div class="card">
        ${extra || `<h2>${words("Looking forward to new projects and opportunities.", true)}</h2>`}
        <div class="bottom">
          <div class="soc mono">${S.socials.map(s => `<a href="${s.url}" target="_blank" rel="noopener">↳ ${s.label}</a>`).join("")}</div>
          <div class="contact">
            <a class="mag" href="mailto:${S.email}">${S.email}</a>
            <a href="tel:${S.phone.replace(/\s/g, "")}">${S.phone}</a>
          </div>
        </div>
        <div class="giant" aria-hidden="true">${chars("RAGHAV GOYAL")}</div>
      </div>
      <div class="legal mono"><span>© ${new Date().getFullYear()} ${S.name}</span><span>${S.handle}</span><a href="#top" class="totop">Back to top ↑</a></div>
    </footer>`;

  /* ================= home ================= */
  const tile = (slug, pic) => {
    const p = bySlug[slug]; if (!p) return "";
    return `<a class="tile" href="${url(slug)}" data-view>
      <div class="ph"><img src="${sz(pic === "wide" ? p.wide : p.thumb, pic === "wide" ? 2048 : 1200)}" alt="${esc(p.title)}, ${esc(p.subtitle)}" loading="lazy"></div>
      <div class="cap"><div><h3>${esc(p.title)}</h3><p class="mono">${esc(p.subtitle)}</p></div><span class="yr mono">${p.year}</span></div>
    </a>`;
  };

  const blocks = {
    pair: (b, i) => `<div class="row pair ${i > 0 ? "land" : ""}">${b.items.map(s => tile(s, i > 0 ? "wide" : "thumb")).join("")}</div>`,
    wide: b => `<div class="row wide">${tile(b.items[0], "wide")}</div>`,
    about: () => `<section class="card about" id="about-text-tracker-in">
        <p class="reveal-text">${words(S.intro)}</p>
        <div class="lists mono">
          <div class="col"><h4>Clients ↴</h4><ul>${S.clients.map(c => `<li><span>${esc(c)}</span></li>`).join("")}</ul></div>
          <div class="col"><h4>Services ↴</h4><ul>${S.services.map(c => `<li><span>${esc(c)}</span></li>`).join("")}</ul></div>
        </div>
      </section>
      <div class="marquee" aria-hidden="true"><div class="track">${[...S.services, ...S.services].map(s => `<span>${esc(s)}</span>`).join("")}</div></div>`,
    index: () => `<section class="index" id="portfolio">
        <div class="head mono"><span>Selected work</span><span>(${String(P.length).padStart(2, "0")})</span></div>
        <div class="strip">
          <div class="bigtitle">All<br><em>work</em></div>
          ${P.map((p, i) => `<a class="it" href="${url(p.slug)}" data-view>
            <div class="pic"><img src="${sz(p.thumb, 800)}" alt="${esc(p.title)}" loading="lazy"></div>
            <h3>${esc(p.title)}</h3>
            <span class="num mono">${String(i + 1).padStart(2, "0")} / ${esc(p.subtitle)}</span>
          </a>`).join("")}
        </div>
        <div class="progress"><i></i></div>
      </section>`,
    experience: () => `<section class="card exp" id="experience">
        <p class="lead reveal-text">${words(S.bio)}</p>
        <ul>${S.experience.map(e => `<li><span>${esc(e.role)}</span><i></i><b>${esc(e.at)}</b><span class="mono">(${e.years})</span></li>`).join("")}</ul>
      </section>`
  };

  const renderHome = () => {
    let pairIdx = 0;
    document.body.innerHTML = `
      ${chrome()}
      <nav class="nav">${rollLink("#top", "Home")}${rollLink("#portfolio", "Portfolio")}${rollLink("#about-text-tracker-in", "About Us")}${rollLink("#contacts", "Contact Us")}</nav>
      <header class="hero" id="top">
        <div class="hero-media"><video src="${S.heroVideo}" autoplay muted loop playsinline preload="auto"></video></div>
        <div class="hero-inner">
          <h1>${words(S.headline, true)}</h1>
          <p class="sub">${esc(S.sub)}</p>
          <div class="ctas"><a class="btn mag" href="#portfolio">See all Work</a><a class="btn ghost mag" href="${S.inquire}" target="_blank" rel="noopener">Inquire now</a></div>
        </div>
        <div class="scroll-hint mono"><i></i>Scroll</div>
        <div class="year mono">Brand designer / ${new Date().getFullYear()}</div>
      </header>
      <main class="main">
        ${S.grid.map(b => b.type === "pair" ? blocks.pair(b, pairIdx++) : blocks[b.type](b)).join("")}
      </main>
      ${footer()}`;
  };

  /* ================= project ================= */
  const renderProject = () => {
    const slug = document.documentElement.dataset.slug;
    const p = bySlug[slug] || P[0];
    const i = P.indexOf(p), nx = P[(i + 1) % P.length];
    document.title = `${p.title} | ${S.name}`;
    document.body.classList.add("ppage");
    const imgs = p.images.slice();
    const big = imgs.shift(), pair = imgs.splice(0, 2), rest = imgs;
    const story = [["The Concept", p.concept], ["The Solution", p.solution], ["The Identity", p.identity]].filter(s => s[1]);
    document.body.innerHTML = `
      ${chrome()}
      <div class="ptop" id="top"><a class="back mono" href="${root}">← Brand designer</a><a class="logo" href="${root}">Raghav Goyal</a><span class="r mono">${S.handle}</span></div>
      <main class="main">
        <div class="phero"><img src="${sz(p.hero, 2048)}" alt="${esc(p.title)}"></div>
        <div class="ptitle"><h1>${chars(p.title)}</h1><p class="mono">${esc(p.subtitle)}</p></div>
        <div class="pinfo">
          <div class="card"><p class="desc">${esc(p.description)}</p></div>
          <div class="card"><dl class="meta mono">
            <div><dt>Client</dt><dd>${esc(p.client)}</dd></div><div><dt>Year</dt><dd>${p.year}</dd></div>
            <div><dt>Deliverables</dt><dd>${esc(p.deliverables)}</dd></div><div><dt>Role</dt><dd>${esc(p.role)}</dd></div>
          </dl></div>
        </div>
        ${big ? `<div class="pimg"><img src="${sz(big, 2048)}" alt="${esc(p.title)} work" loading="lazy"></div>` : ""}
        ${story[0] ? storyBlock(story[0]) : ""}
        ${pair.length ? `<div class="pair2">${pair.map(s => `<div class="pimg"><img src="${sz(s, 1600)}" alt="${esc(p.title)} work" loading="lazy"></div>`).join("")}</div>` : ""}
        ${story.slice(1).map(storyBlock).join("")}
        ${rest.map(s => `<div class="pimg"><img src="${sz(s, 2048)}" alt="${esc(p.title)} work" loading="lazy"></div>`).join("")}
        <a class="next" href="${url(nx.slug)}" data-view>
          <img src="${sz(nx.wide, 2048)}" alt="" loading="lazy">
          <div class="t"><span class="mono">Next project</span><h2>${chars(nx.title)}</h2><span class="mono">${esc(nx.subtitle)}</span></div>
        </a>
      </main>
      ${footer(`<div class="others"><h2>${words("Looking forward to new projects and opportunities.", true)}</h2>
        <div><h4 class="mono" style="margin-bottom:18px">Other projects</h4><ul class="mono">${P.filter(o => o !== p).map(o => `<li><a href="${url(o.slug)}"><span>${esc(o.title)}</span><span>${o.year}</span></a></li>`).join("")}</ul></div></div>`)}`;
  };
  const storyBlock = ([h, t]) => `<section class="story"><h4 class="mono">${h}</h4><p class="reveal-text">${words(t)}</p></section>`;

  /* ================= boot ================= */
  page === "project" ? renderProject() : renderHome();
  // giant footer name always fits edge to edge, whatever font loads
  const fitGiant = () => { const g = $(".giant"); if (!g) return; g.style.fontSize = "100px"; const inner = [...g.children].reduce((a, c) => a + c.getBoundingClientRect().width, 0); g.style.fontSize = (100 * g.clientWidth / inner * .92) + "px"; };
  fitGiant(); addEventListener("resize", fitGiant); document.fonts && document.fonts.ready.then(() => { fitGiant(); window.ScrollTrigger && ScrollTrigger.refresh(); });
  if (!window.gsap) { document.documentElement.classList.add("loaded"); return; }
  gsap.registerPlugin(ScrollTrigger);

  // smooth scroll (Lenis), driven by GSAP's ticker so ScrollTrigger stays in sync
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const scrollTo = target => lenis ? lenis.scrollTo(target, { duration: 1.6, easing: t => 1 - Math.pow(1 - t, 4) }) : (typeof target === "number" ? window.scrollTo({ top: target, behavior: "smooth" }) : target.scrollIntoView({ behavior: "smooth" }));
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href^='#']"); if (!a) return;
    const id = a.getAttribute("href"); e.preventDefault();
    if (id === "#top") return scrollTo(0);
    const el = $(id); if (el) scrollTo(el);
  });

  /* ---------- cursor + magnetic ---------- */
  const fine = matchMedia("(hover:hover) and (min-width:810px)").matches;
  if (fine && !reduce) {
    const cur = $(".cursor"), view = $(".view");
    const cx = gsap.quickTo(cur, "x", { duration: .25, ease: "power3" }), cy = gsap.quickTo(cur, "y", { duration: .25, ease: "power3" });
    const vx = gsap.quickTo(view, "x", { duration: .6, ease: "power3" }), vy = gsap.quickTo(view, "y", { duration: .6, ease: "power3" });
    addEventListener("pointermove", e => { cx(e.clientX); cy(e.clientY); vx(e.clientX); vy(e.clientY); });
    $$("[data-view]").forEach(el => {
      el.addEventListener("pointerenter", () => { gsap.to(view, { scale: 1, duration: .5, ease: "back.out(2)" }); cur.classList.add("hide"); });
      el.addEventListener("pointerleave", () => { gsap.to(view, { scale: 0, duration: .35, ease: "power3.in" }); cur.classList.remove("hide"); });
    });
    $$("a:not([data-view]),button").forEach(el => {
      el.addEventListener("pointerenter", () => cur.classList.add("big"));
      el.addEventListener("pointerleave", () => cur.classList.remove("big"));
    });
    $$(".mag,.inq").forEach(el => {
      const mx = gsap.quickTo(el, "x", { duration: .6, ease: "elastic.out(1,.4)" }), my = gsap.quickTo(el, "y", { duration: .6, ease: "elastic.out(1,.4)" });
      el.addEventListener("pointermove", e => { const r = el.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * .35); my((e.clientY - r.top - r.height / 2) * .35); });
      el.addEventListener("pointerleave", () => { mx(0); my(0); });
    });
  }

  /* ---------- page wipe between pages ---------- */
  const wipe = document.createElement("div");
  wipe.style.cssText = "position:fixed;inset:0;background:#DD7399;z-index:99;pointer-events:none;transform:scaleY(0);transform-origin:bottom";
  document.body.appendChild(wipe);
  document.addEventListener("click", e => {
    const a = e.target.closest("a"); if (!a || reduce) return;
    const href = a.getAttribute("href") || "";
    if (a.target === "_blank" || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || /^https?:/.test(href) || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    sessionStorage.setItem("wipe", "1");
    gsap.to(wipe, { scaleY: 1, duration: .6, ease: "power4.inOut", onComplete: () => location.href = a.href });
  });
  addEventListener("pageshow", e => { if (e.persisted) gsap.set(wipe, { scaleY: 0 }); });

  /* ---------- intro (loader or wipe-out) ---------- */
  const intro = gsap.timeline({ paused: true });
  const startIntro = () => { document.documentElement.classList.add("loaded"); intro.play(); ScrollTrigger.refresh(); };

  if (page === "home") {
    intro.from(".hero-media", { clipPath: "inset(50% 0 50% 0)", duration: 1.3, ease: "expo.inOut" })
      .from(".hero-media video", { scale: 1.5, duration: 2, ease: "expo.out" }, "-=.9")
      .from(".hero h1 .word", { yPercent: 115, rotate: 7, duration: 1.1, stagger: .06, ease: "back.out(1.3)" }, "-=1.5")
      .from(".hero .sub", { y: 10, opacity: 0, duration: .8, ease: "power3.out" }, "-=.7")
      .from(".hero .ctas > *", { y: 16, opacity: 0, duration: .7, stagger: .08, ease: "power3.out" }, "-=.6")
      .from(".nav a, .scroll-hint, .hero .year, .inq", { y: -10, opacity: 0, duration: .6, stagger: .04 }, "-=.6");
  } else {
    intro.from(".phero", { clipPath: "inset(100% 0 0 0 round 8px)", duration: 1.3, ease: "expo.inOut" })
      .from(".phero img", { scale: 1.4, duration: 1.8, ease: "expo.out" }, "-=.8")
      .from(".ptitle h1 .word", { yPercent: 100, opacity: 0, duration: .9, stagger: .035, ease: "expo.out" }, "-=1.2")
      .from(".ptitle p, .ptop > *", { opacity: 0, y: 10, duration: .6, stagger: .05 }, "-=.8");
  }

  const cameByWipe = sessionStorage.getItem("wipe") === "1";
  sessionStorage.removeItem("wipe");
  if (reduce) { intro.progress(1); startIntro(); }
  else if (page === "home" && !cameByWipe && !sessionStorage.getItem("seen")) {
    sessionStorage.setItem("seen", "1");
    const L = document.createElement("div"); L.className = "loader";
    L.innerHTML = `<div class="panel top"></div><div class="panel bot"></div><div class="bar"></div>
      <div class="brand"><span class="mono">${S.name}</span><span class="mono" style="opacity:.5">Brand &amp; identity design</span></div><div class="count">0</div>`;
    document.body.appendChild(L);
    const n = { v: 0 };
    gsap.timeline({ onComplete: () => L.remove() })
      .to(n, { v: 100, duration: 1.8, ease: "power2.inOut", onUpdate: () => $(".count", L).textContent = Math.round(n.v) })
      .to($(".bar", L), { scaleX: 1, duration: 1.8, ease: "power2.inOut" }, 0)
      .to([$(".count", L), $(".brand", L)], { yPercent: 40, opacity: 0, duration: .5, ease: "power3.in" })
      .to($(".bar", L), { opacity: 0, duration: .2 }, "<.3")
      .add(startIntro, "-=.1")
      .to($(".top", L), { yPercent: -100, duration: 1.1, ease: "expo.inOut" }, "<")
      .to($(".bot", L), { yPercent: 100, duration: 1.1, ease: "expo.inOut" }, "<");
  } else {
    if (cameByWipe) { gsap.set(wipe, { scaleY: 1, transformOrigin: "top" }); gsap.to(wipe, { scaleY: 0, duration: .7, ease: "power4.inOut", delay: .05, onComplete: () => gsap.set(wipe, { transformOrigin: "bottom" }) }); }
    startIntro();
  }
  if (reduce) return;

  /* ---------- scroll velocity (skew + marquee) ---------- */
  let vel = 0;
  const skewers = $$(".tile, .pimg");
  const skewSet = skewers.map(el => gsap.quickTo(el, "skewY", { duration: .5, ease: "power3" }));
  ScrollTrigger.create({ onUpdate: s => { vel = s.getVelocity(); const k = gsap.utils.clamp(-3, 3, vel / -500); skewSet.forEach(f => f(k)); } });

  /* ---------- home scroll choreography ---------- */
  if (page === "home") {
    // hero: shrinks into a rounded card, headline words scatter
    const ht = gsap.timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    ht.to(".hero-media", { clipPath: "inset(6% 4% 6% 4% round 28px)", ease: "none" }, 0)
      .to(".hero-media video", { scale: 1, yPercent: 12, ease: "none" }, 0)
      .to(".hero-inner", { yPercent: -30, ease: "none" }, 0)
      .to(".hero .sub, .hero .ctas, .scroll-hint, .hero .year", { opacity: 0, ease: "none", duration: .4 }, 0);
    $$(".hero h1 .word").forEach((w, i) => {
      ht.to(w, { yPercent: gsap.utils.random(-260, -80), xPercent: gsap.utils.random(-40, 40), rotate: gsap.utils.random(-25, 25), opacity: 0, ease: "power1.in" }, 0.05 + (i % 3) * .03);
    });

    // nav hides going down, comes back going up
    let shown = true;
    ScrollTrigger.create({ start: 200, onUpdate: s => {
      const want = s.direction < 0;
      if (want !== shown) { shown = want; gsap.to(".nav", { yPercent: want ? 0 : -120, duration: .5, ease: "power3.out" }); }
    }, onLeaveBack: () => { shown = true; gsap.to(".nav", { yPercent: 0, duration: .5 }); } });

    // marquee: drifts on its own, speeds up and flips with scroll
    const tr = $(".marquee .track");
    if (tr) {
      let x = 0, dir = 1;
      gsap.ticker.add(() => {
        if (vel) dir = vel > 0 ? 1 : -1;
        const sp = 1.2 + Math.min(Math.abs(vel) / 300, 14);
        const half = tr.scrollWidth / 2;
        x -= sp * dir; if (x <= -half) x += half; if (x > 0) x -= half;
        tr.style.transform = `translate3d(${x}px,0,0)`;
        vel *= .92;
      });
    }

    // pinned horizontal index (desktop/tablet only)
    const mm = gsap.matchMedia();
    mm.add("(min-width:810px)", () => {
      const sec = $(".index"), strip = $(".index .strip"); if (!sec) return;
      const dist = () => strip.scrollWidth - innerWidth;
      const tw = gsap.to(strip, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: sec, start: "top top", end: () => "+=" + dist(), pin: true, pinSpacing: true, scrub: 1, invalidateOnRefresh: true,
        onUpdate: s => gsap.set(".index .progress i", { scaleX: s.progress }) } });
      $$(".index .it").forEach((it, i) => {
        gsap.fromTo($("img", it), { xPercent: -10 }, { xPercent: 10, ease: "none", scrollTrigger: { trigger: it, containerAnimation: tw, start: "left right", end: "right left", scrub: true } });
        gsap.from(it, { yPercent: i % 2 ? 18 : -18, rotate: i % 2 ? 3 : -3, ease: "none", scrollTrigger: { trigger: it, containerAnimation: tw, start: "left right", end: "center center", scrub: true } });
        gsap.from($("h3", it), { xPercent: -40, opacity: 0, ease: "none", scrollTrigger: { trigger: it, containerAnimation: tw, start: "left 85%", end: "left 35%", scrub: true } });
      });
      gsap.from(".index .bigtitle", { xPercent: -30, opacity: 0, scrollTrigger: { trigger: sec, start: "top 80%", end: "top top", scrub: true } });
    });

    // about lists slide up line by line
    $$(".lists ul").forEach(ul => gsap.from($$("li span", ul), { yPercent: 110, duration: .9, stagger: .05, ease: "expo.out", scrollTrigger: { trigger: ul, start: "top 85%" } }));
    // experience: rule lines draw in
    $$(".exp li").forEach((li, i) => {
      gsap.from($("i", li), { scaleX: 0, duration: 1.4, ease: "expo.inOut", delay: i * .1, scrollTrigger: { trigger: li, start: "top 90%" } });
      gsap.from(li.children, { opacity: 0, y: 12, duration: .8, stagger: .06, delay: i * .1, scrollTrigger: { trigger: li, start: "top 90%" } });
    });
  }

  /* ---------- shared: tiles / images reveal + parallax ---------- */
  $$(".tile, .pimg").forEach(el => {
    const img = $("img", el);
    gsap.fromTo(el, { clipPath: "inset(16% 10% 16% 10% round 24px)" }, { clipPath: "inset(0% 0% 0% 0% round 8px)", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 35%", scrub: true } });
    if (el.classList.contains("tile")) {
      gsap.fromTo(img, { yPercent: -8, scale: 1.3 }, { yPercent: 8, scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    } else {
      gsap.fromTo(img, { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom 40%", scrub: true } });
    }
  });
  // hover zoom on tiles
  $$(".tile").forEach(t => {
    const img = $("img", t);
    t.addEventListener("pointerenter", () => gsap.to(img, { filter: "brightness(.85)", duration: .5 }));
    t.addEventListener("pointerleave", () => gsap.to(img, { filter: "brightness(1)", duration: .5 }));
  });

  // Revelo-style scrub: words rise 70px and fade in as you scroll
  $$(".reveal-text").forEach(el => {
    gsap.fromTo($$(".word", el), { opacity: .12, y: 18 }, { opacity: 1, y: 0, stagger: .85, ease: "power1.out", scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 55%", scrub: 1 } });
  });

  // project page extras
  if (page === "project") {
    gsap.to(".phero img", { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".phero", start: "top top", end: "bottom top", scrub: true } });
    gsap.from(".pinfo .card", { y: 60, opacity: 0, duration: 1, stagger: .12, ease: "expo.out", scrollTrigger: { trigger: ".pinfo", start: "top 85%" } });
    gsap.fromTo(".next img", { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".next", start: "top bottom", end: "bottom bottom", scrub: true } });
    gsap.from(".next h2 .word", { yPercent: 100, opacity: 0, stagger: .04, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".next", start: "top 60%" } });
  }

  /* ---------- footer ---------- */
  gsap.fromTo(".foot .card", { scale: .92, borderRadius: 40 }, { scale: 1, borderRadius: 8, ease: "none", scrollTrigger: { trigger: ".foot", start: "top bottom", end: "top 30%", scrub: true } });
  gsap.from(".foot h2 .word", { yPercent: 110, duration: 1, stagger: .05, ease: "expo.out", scrollTrigger: { trigger: ".foot", start: "top 70%" } });
  gsap.from(".giant .word", { yPercent: 105, ease: "none", stagger: .05, scrollTrigger: { trigger: ".giant", start: "top bottom", end: "bottom bottom", scrub: true } });

  addEventListener("load", () => ScrollTrigger.refresh());
  let rt; const later = () => { clearTimeout(rt); rt = setTimeout(() => ScrollTrigger.refresh(), 250); };
  $$("img").forEach(i => i.complete || i.addEventListener("load", later, { once: true }));
})();
