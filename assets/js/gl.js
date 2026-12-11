/* Bottom-of-screen bend, like the Framer template's canvas effect.
   Tiles, project images and grey cards are redrawn in one WebGL canvas.
   Anything in the lower part of the viewport gets pulled outward from the
   screen center, so edges swoop out to the sides and straighten as they rise.
   The DOM stays in place underneath for layout, clicks and text. */
(() => {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) return;

  // tuning
  const START = 0.6;   // where the bend begins (fraction of viewport height)
  const POWER = 3.0;   // how sharply it curves
  const AMOUNT = 0.12; // how far out it pulls at the very bottom (fraction of half width)
  const ROWS = 240;    // mesh rows (bend only depends on y); fine so curves stay smooth

  const vs = `
    attribute vec2 a;
    uniform vec4 r;       // x, y, w, h in css px (viewport)
    uniform vec2 v;       // viewport w, h
    uniform float k;
    varying vec2 lp;      // local px inside the element
    void main(){
      vec2 p = r.xy + a * r.zw;
      lp = a * r.zw;
      float t = clamp((p.y - v.y * ${START.toFixed(3)}) / (v.y * ${(1 - START).toFixed(3)}), 0.0, 1.0);
      float f = pow(t, ${POWER.toFixed(1)});
      float c = v.x * 0.5;
      p.x = c + (p.x - c) * (1.0 + k * f);
      vec2 clip = (p / v) * 2.0 - 1.0;
      gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
    }`;
  const fs = `
    precision highp float;
    varying vec2 lp;
    uniform vec4 r;
    uniform float rad;
    uniform sampler2D tex;
    uniform float useTex;
    uniform vec4 col;
    uniform vec4 uvr;     // uv offset (xy) and scale (zw) for cover fit
    uniform float dim;
    void main(){
      vec2 hs = r.zw * 0.5;
      vec2 q = abs(lp - hs) - (hs - rad);
      float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - rad;
      float a = 1.0 - smoothstep(-0.75, 0.75, d);
      vec4 c = col;
      if (useTex > 0.5) {
        vec2 uv = uvr.xy + (lp / r.zw) * uvr.zw;
        c = texture2D(tex, uv);
        c.rgb *= (1.0 - dim);
      }
      gl_FragColor = vec4(c.rgb * a * c.a, c.a * a);
    }`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(s); return s; };
  let prog;
  try {
    prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw gl.getProgramInfoLog(prog);
  } catch (e) { console.warn("bend effect off:", e); return; }
  gl.useProgram(prog);
  const U = n => gl.getUniformLocation(prog, n);
  const u = { r: U("r"), v: U("v"), k: U("k"), rad: U("rad"), tex: U("tex"), useTex: U("useTex"), col: U("col"), uvr: U("uvr"), dim: U("dim") };

  // strip mesh: 2 columns x ROWS rows
  const verts = [];
  for (let i = 0; i < ROWS; i++) {
    const y0 = i / ROWS, y1 = (i + 1) / ROWS;
    verts.push(0, y0, 1, y0, 0, y1, 1, y0, 1, y1, 0, y1);
  }
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "a");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);

  // collect items
  const rgba = s => { const m = (s.match(/[\d.]+/g) || [0, 0, 0, 1]).map(Number); return [m[0] / 255, m[1] / 255, m[2] / 255, m[3] === undefined ? 1 : m[3]]; };
  const items = [];
  document.querySelectorAll(".tile, .pimg").forEach(el => {
    const img = el.querySelector("img"); if (!img) return;
    const it = { el, img, kind: el.classList.contains("tile") ? "cover" : "fit", tex: null, gif: /\.gif/i.test(img.src), dim: 0, dimTo: 0, rad: 8, col: [0.1, 0.1, 0.1, 1] };
    const ready = () => {
      try {
        const t = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        it.tex = t;
        el.classList.add("gl-on");
      } catch (e) { it.dead = true; el.classList.remove("gl-on"); } // image blocked for webgl: keep the normal image
    };
    if (img.complete && img.naturalWidth) ready(); else img.addEventListener("load", ready, { once: true });
    img.addEventListener("error", () => { it.dead = true; }, { once: true });
    el.addEventListener("pointerenter", () => it.dimTo = 0.15);
    el.addEventListener("pointerleave", () => it.dimTo = 0);
    items.push(it);
  });
  document.querySelectorAll(".card.about, .card.exp, .pinfo .card").forEach(el => {
    const cs = getComputedStyle(el);
    items.push({ el, kind: "solid", col: rgba(cs.backgroundColor), rad: parseFloat(cs.borderTopLeftRadius) || 8 });
    el.classList.add("gl-on");
  });
  if (!items.length) return;

  canvas.className = "gl-canvas";
  document.body.appendChild(canvas);
  document.documentElement.classList.add("gl");

  let W = 0, H = 0, dpr = 1;
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  size(); addEventListener("resize", size);

  let lastY = scrollY, vel = 0;
  const frame = () => {
    // a touch of extra bend while scrolling fast, settles back when you stop
    const y = scrollY; vel += ((y - lastY) - vel) * 0.15; lastY = y;
    const k = AMOUNT + Math.min(Math.abs(vel) / 900, 0.06);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(u.v, W, H);
    gl.uniform1f(u.k, k);
    for (const it of items) {
      if (it.dead) continue;
      const b = it.el.getBoundingClientRect();
      if (b.bottom < 0 || b.top > H || b.width === 0) continue;
      gl.uniform4f(u.r, b.left, b.top, b.width, b.height);
      gl.uniform1f(u.rad, it.rad);
      if (it.kind === "solid" || !it.tex) {
        gl.uniform1f(u.useTex, 0); gl.uniform4f(u.col, ...it.col);
      } else {
        it.dim += (it.dimTo - it.dim) * 0.15;
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, it.tex);
        if (it.gif) try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, it.img); } catch (e) {}
        gl.uniform1i(u.tex, 0); gl.uniform1f(u.useTex, 1); gl.uniform1f(u.dim, it.dim);
        let ox = 0, oy = 0, sx = 1, sy = 1;
        if (it.kind === "cover") {
          const iw = it.img.naturalWidth, ih = it.img.naturalHeight;
          const s = Math.max(b.width / iw, b.height / ih);
          sx = b.width / (iw * s); sy = b.height / (ih * s);
          ox = (1 - sx) / 2; oy = (1 - sy) / 2;
        }
        gl.uniform4f(u.uvr, ox, oy, sx, sy);
      }
      gl.drawArrays(gl.TRIANGLES, 0, ROWS * 6);
    }
  };
  (window.gsap ? f => gsap.ticker.add(f) : f => { const l = () => { f(); requestAnimationFrame(l); }; l(); })(frame);
})();
