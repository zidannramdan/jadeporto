/* =====================================================================
   3D project ring (Home)
   Kartu-kartu proyek tersusun di lingkaran miring dalam ruang 3D.
   Ring berputar sendiri; scroll / swipe memutarnya. Setelah intro,
   ring kecil di tengah lalu "zoom in" ke posisi akhirnya.
   Pengaturan: data/site.js → home.ringSettings
   ===================================================================== */
(function () {
  "use strict";
  const TAU = Math.PI * 2;
  const TICKS = 9, TICK_GAP = 9, TICK_W = 44;

  // ease in-out cubic di dalam setiap langkah (gerak "push": jeda tiap kartu)
  const pushEase = (x) => { const i = Math.floor(x), f = x - i; return i + (f < 0.5 ? 4 * f * f * f : 1 - Math.pow(-2 * f + 2, 3) / 2); };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  window.PF = window.PF || {};
  window.PF.mountRing = function (root, items, opt) {
    const o = Object.assign({
      cards: 18, cardWidth: 400, cardHeight: 280, corners: 70, gap: 72, depth: 50,
      motion: "push", speed: 1, scrollTurn: true, sound: true, tone: "dial", volume: 60, edgeBlur: 64
    }, opt || {});
    if (!items.length) return;
    const PF = window.PF;
    const q = Math.max(6, o.cards | 0);
    const depth = clamp(o.depth / 100, 0, 1);
    const corner = clamp(o.corners / 100, 0, 1);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- DOM ---------- */
    const cards = [];
    for (let i = 0; i < q; i++) {
      const it = items[i % items.length];
      const a = document.createElement("a");
      a.className = "ring__card";
      a.href = it.link || "#";
      a.setAttribute("aria-label", it.title || "Project");
      const im = document.createElement("img");
      im.src = PF.img ? PF.img(it.src, 1024) : it.src;
      im.alt = it.alt || "";
      im.draggable = false;
      a.appendChild(im);
      root.appendChild(a);
      cards.push(a);
    }
    if (o.edgeBlur > 0) {
      const edge = document.createElement("div");
      edge.className = "ring__edge";
      edge.style.height = o.edgeBlur + "px";
      root.appendChild(edge);
    }
    const ind = document.createElement("div");
    ind.className = "ring__indicator";
    const ticks = [];
    for (let i = 0; i < TICKS; i++) { const t = document.createElement("div"); t.className = "ring__tick"; ind.appendChild(t); ticks.push(t); }
    const titleEl = document.createElement("div");
    titleEl.className = "ring__title";
    ind.appendChild(titleEl);
    root.appendChild(ind);

    /* ---------- Sound (Web Audio, tanpa file) ---------- */
    let ac = null, muted = false, soundBtn = null;
    const soundLabel = () => {
      if (!soundBtn) return;
      const on = ac && ac.state === "running" && !muted;
      soundBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6h2.2L8 3.3v9.4L4.7 10H2.5z" fill="currentColor"/>${on ? '<path d="M10.3 6.2a2.5 2.5 0 0 1 0 3.6"/><path d="M12 4.6a4.8 4.8 0 0 1 0 6.8"/>' : '<path d="M10.5 6l3 4M13.5 6l-3 4"/>'}</svg>${on ? "Sound on" : "Sound off"}`;
      soundBtn.setAttribute("aria-pressed", on ? "true" : "false");
    };
    const unlock = (e) => {
      if (!o.sound || (e && soundBtn && soundBtn.contains(e.target))) return;
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      ac = ac || new Ctx();
      ac.resume().then(soundLabel).catch(() => {});
    };
    if (o.sound) {
      soundBtn = document.createElement("button");
      soundBtn.type = "button";
      soundBtn.className = "ring__sound";
      root.appendChild(soundBtn);
      soundLabel();
      soundBtn.addEventListener("click", () => {
        const on = ac && ac.state === "running" && !muted;
        if (on) { muted = true; soundLabel(); }
        else { muted = false; const Ctx = window.AudioContext || window.webkitAudioContext; if (Ctx) { ac = ac || new Ctx(); ac.resume().then(soundLabel); } }
      });
      ["pointerdown", "keydown", "touchstart", "touchend"].forEach((ev) => window.addEventListener(ev, unlock, { capture: true, passive: true }));
    }
    const notes = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
    let noteIx = 0;
    const tick = () => {
      if (!ac || ac.state !== "running" || muted) return;
      const t = ac.currentTime, vol = clamp(o.volume / 100, 0, 1);
      const out = ac.createGain(); out.connect(ac.destination);
      const noise = (len, pow) => {
        const n = Math.floor(ac.sampleRate * len), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, pow);
        const s = ac.createBufferSource(); s.buffer = b; return s;
      };
      if (o.tone === "click") {
        const s = noise(0.012, 3), f = ac.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 2600; f.Q.value = 1.2;
        out.gain.value = vol * 0.9; s.connect(f).connect(out); s.start(t); return;
      }
      if (o.tone === "wood" || o.tone === "glass") {
        noteIx = (noteIx + 1 + (Math.random() * 2 | 0)) % notes.length;
        const base = o.tone === "glass" ? 2300 * (0.97 + Math.random() * 0.06) : notes[noteIx];
        const parts = o.tone === "glass" ? [[1, 1, .45], [2.76, .35, .25], [5.4, .12, .12]] : [[1, 1, .35], [4, .18, .06], [10, .05, .02]];
        out.gain.value = vol * (o.tone === "glass" ? 0.22 : 0.3);
        parts.forEach(([m, g, d]) => {
          const osc = ac.createOscillator(), gn = ac.createGain();
          osc.frequency.setValueAtTime(base * m, t);
          gn.gain.setValueAtTime(1e-4, t); gn.gain.exponentialRampToValueAtTime(g, t + 0.004); gn.gain.exponentialRampToValueAtTime(1e-4, t + d);
          osc.connect(gn).connect(out); osc.start(t); osc.stop(t + d + 0.02);
        });
        return;
      }
      // "dial": klik mekanis kecil
      const s = noise(0.006, 4), hp = ac.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 3200;
      const osc = ac.createOscillator(), g = ac.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1300, t); osc.frequency.exponentialRampToValueAtTime(500, t + 0.012);
      g.gain.setValueAtTime(1e-4, t); g.gain.exponentialRampToValueAtTime(0.5, t + 0.001); g.gain.exponentialRampToValueAtTime(1e-4, t + 0.016);
      out.gain.value = vol * 0.55;
      s.connect(hp).connect(out); osc.connect(g).connect(out);
      s.start(t); osc.start(t); osc.stop(t + 0.03);
    };

    /* ---------- State ---------- */
    let W = root.clientWidth || innerWidth, H = root.clientHeight || innerHeight;
    if (window.ResizeObserver) new ResizeObserver(([e]) => { W = e.contentRect.width; H = e.contentRect.height; }).observe(root);
    else addEventListener("resize", () => { W = root.clientWidth; H = root.clientHeight; });

    const scroll = { target: 0, pos: 0, touchY: 0 };
    let elapsed = 0, lastStep = null, hovered = -1, lastTitle = -1;
    const pop = new Array(q).fill(0);

    const updateIndicator = (base) => {
      const t = base + q / 4;
      const frac = t - Math.floor(t);
      for (let k = 0; k < TICKS; k++) {
        const r = k - 4 - frac, i = Math.min(1, Math.abs(r) / 4.5);
        ticks[k].style.transform = `translateY(${(r * TICK_GAP).toFixed(2)}px)`;
        ticks[k].style.width = Math.round(TICK_W * (1 - 0.7 * i)) + "px";
        ticks[k].style.opacity = Math.max(0, 1 - i * i).toFixed(3);
      }
      const ix = (((Math.round(t) % q) + q) % q) % items.length;
      if (ix !== lastTitle) { lastTitle = ix; titleEl.textContent = items[ix].title || ""; }
    };

    const render = (e, dt) => {
      scroll.pos += (scroll.target - scroll.pos) * (1 - Math.exp(-dt * 2.5));
      const r = e * 0.25 * o.speed;
      const base = (o.motion === "linear" ? r : pushEase(r)) + scroll.pos - q / 4;

      if (o.sound && Math.abs(scroll.target - scroll.pos) > 0.02) {
        const s = Math.floor(base);
        if (lastStep !== null && s !== lastStep) tick();
        lastStep = s;
      } else lastStep = Math.floor(base);
      updateIndicator(base);

      // zoom intro: 0 = ring kecil di tengah, 1 = posisi akhir
      // di ponsel (< 810px) ring tetap kecil di tengah, seperti template asli
      const z0 = W < 810 ? 0 : clamp((e - 0.5) / 0.75, 0, 1);
      const c = z0 * z0 * (3 - 2 * z0);
      const fit = Math.min(1, (W * (W < 600 ? 0.34 : W < 1100 ? 0.4 : 0.45)) / o.cardWidth, (H * 0.32) / o.cardHeight);
      const circ = (q * (o.cardHeight + Math.max(0, o.gap))) / TAU;
      const small = Math.min(fit * 0.5, (Math.min(W, H) * 0.42) / Math.max(1, circ)) * (W < 810 ? 0.84 : 1);
      const k = small + (fit - small) * c;
      const ry = circ * k, cw = o.cardWidth * k, ch = o.cardHeight * k;
      const rotY = (-30 + 14 * c) * (0.5 + depth);
      const rotX = 8 - 4 * c;
      const rx = ry * 0.9;
      const cx = W * 0.5 * (1 - c) + (W * (W < 1100 ? 0.7 : 0.62) - rx) * c;
      const cy = H / 2;
      const sY = Math.sin(rotY * Math.PI / 180), sX = Math.sin(rotX * Math.PI / 180);
      const radius = Math.round(corner * Math.min(cw, ch) * 0.1) + "px";

      for (let i = 0; i < q; i++) {
        const el = cards[i];
        const ang = ((i - base) / q) * TAU - Math.PI / 2;
        const ax = Math.cos(ang) * rx, ay = Math.sin(ang) * ry;
        const zs = -ax * sY + ay * sX;
        el.style.width = cw + "px";
        el.style.height = ch + "px";
        // kartu yang di-hover berputar menghadap layar
        const want = hovered === i && c > 0.9 ? 1 : 0;
        pop[i] = dt ? pop[i] + (want - pop[i]) * (1 - Math.exp(-dt * 12)) : want;
        const d = pop[i];
        const face = d > 0.001 ? ` translate3d(${cw / 2}px, ${ch / 2}px, 0) rotateX(${-rotX * d}deg) rotateY(${-rotY * d}deg) translate3d(${-cw / 2}px, ${-ch / 2}px, 0)` : "";
        el.style.transform = `translate3d(${cx}px, ${cy}px, 0) rotateY(${rotY}deg) rotateX(${rotX}deg) translate3d(${ax - cw / 2}px, ${ay - ch / 2}px, 0)${face}`;
        el.style.zIndex = String(10 + Math.round(1000 + zs) + (d > 0.01 ? 2000 : 0));
        const vis = clamp((Math.cos(ang) + 0.15) / 0.45, 0, 1);
        el.style.opacity = String(1 - c * (1 - vis));
        el.style.pointerEvents = vis > 0.15 || c < 0.5 ? "auto" : "none";
        el.style.borderRadius = radius;
      }
    };

    /* ---------- Loop ---------- */
    if (reduced) { render(2.6, 0); }
    else {
      let visible = true, prev = performance.now();
      if (window.IntersectionObserver) new IntersectionObserver(([en]) => (visible = en.isIntersecting)).observe(root);
      const frame = (now) => {
        const dt = Math.min(0.05, (now - prev) / 1000); prev = now;
        if (visible && !document.hidden && !window.__introActive) elapsed += dt;
        render(elapsed, dt);
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }

    /* ---------- Input ---------- */
    root.addEventListener("wheel", (e) => { if (!o.scrollTurn) return; e.preventDefault(); scroll.target += (e.deltaY || e.deltaX) * 0.006; }, { passive: false });
    root.addEventListener("touchstart", (e) => { scroll.touchY = e.touches[0] ? e.touches[0].clientY : 0; }, { passive: true });
    root.addEventListener("touchmove", (e) => {
      const y = e.touches[0] ? e.touches[0].clientY : 0;
      if (o.scrollTurn) scroll.target += (scroll.touchY - y) * 0.012;
      scroll.touchY = y;
      e.preventDefault();
    }, { passive: false });
    // klik vs geser: abaikan klik jika jari/mouse bergerak jauh
    let down = null;
    cards.forEach((el, i) => {
      el.addEventListener("pointerdown", (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
      el.addEventListener("click", (e) => {
        if (down && (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 12 || performance.now() - down.t > 800)) e.preventDefault();
        down = null;
      });
      el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") hovered = i; });
      el.addEventListener("pointerleave", () => { if (hovered === i) hovered = -1; });
      el.addEventListener("dragstart", (e) => e.preventDefault());
    });
  };
})();
