/* =====================================================================
   Portfolio — core (nav, intro, footer, animations, page renderers)
   Konten diambil dari data/site.js (window.SITE).
   ===================================================================== */
(function () {
  "use strict";

  const S = window.SITE;
  if (!S) { console.error("data/site.js tidak ditemukan"); return; }

  const doc = document;
  const page = doc.body.dataset.page || "";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- helpers ---------------- */
  const $ = (s, r = doc) => r.querySelector(s);
  const $$ = (s, r = doc) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Framer CDN: minta ukuran yang pas supaya ringan
  const img = (u, w) => (!u ? "" : /framerusercontent\.com/.test(u) && u.indexOf("?") === -1 ? `${u}?scale-down-to=${w || 1024}` : u);
  const projectUrl = (slug) => `project.html?p=${encodeURIComponent(slug)}`;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const ext = (u) => /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : "";

  window.PF = Object.assign(window.PF || {}, { S, $, $$, esc, img, projectUrl, clamp, reduced });

  /* ---------------- theme & meta ---------------- */
  (function applyTheme() {
    const t = S.theme || {};
    const r = doc.documentElement.style;
    if (t.background) r.setProperty("--bg", t.background);
    if (t.text) r.setProperty("--text", t.text);
    if (t.muted) r.setProperty("--muted", t.muted);
    if (t.line) r.setProperty("--line", t.line);
    if (t.accent) r.setProperty("--accent", t.accent);
    if (t.font) r.setProperty("--font", `"${t.font}", "Helvetica Neue", Helvetica, Arial, sans-serif`);
    const pageName = doc.body.dataset.title;
    doc.title = pageName ? `${pageName} | ${S.pageTitleSuffix || S.name}` : `${S.name} — ${S.role}`;
    let m = $('meta[name="description"]');
    if (!m) { m = doc.createElement("meta"); m.name = "description"; doc.head.appendChild(m); }
    m.content = S.description || "";
  })();

  /* ---------------- NAV ---------------- */
  function renderNav() {
    // cocok untuk "work.html" (lokal) maupun "/work" (URL bersih di Vercel)
    const norm = (p) => (p.split("/").pop() || "index").toLowerCase().replace(/\.html$/, "") || "index";
    const current = norm(location.pathname);
    const isActive = (href) => norm(href) === current || (page === "project" && /work/.test(href));
    const links = S.nav.map((n) => `<a class="link-fade${isActive(n.href) ? " is-active" : ""}" href="${esc(n.href)}">${esc(n.label)}</a>`).join("");
    const socials = S.socials.map((s) => `<a class="link-fade" href="${esc(s.url)}"${ext(s.url)}>${esc(s.short)}</a>`).join("");

    const nav = doc.createElement("header");
    nav.className = "nav t12";
    nav.innerHTML = `
      <div class="nav__col"><a class="link-fade" href="index.html">${esc(S.name)}</a><span class="grey">${esc(S.role)}</span></div>
      <div class="nav__col nav__where"><span>${esc(S.city)}</span><span class="nav__time"><span class="grey">${esc(S.timeLabel)}</span><span data-clock></span></span></div>
      <nav class="nav__links">${links}</nav>
      <div class="nav__social">${socials}</div>
      <button class="nav__menu-btn" type="button" aria-expanded="false">Menu</button>`;
    doc.body.prepend(nav);

    // mobile menu
    const menu = doc.createElement("div");
    menu.className = "menu t12";
    menu.setAttribute("aria-hidden", "true");
    menu.innerHTML = `
      <div class="menu__top"><div><a href="index.html">${esc(S.name)}</a><div class="muted">${esc(S.role)}</div></div><button class="menu__close" type="button">Close</button></div>
      <nav class="menu__links">${S.nav.map((n) => `<a class="${isActive(n.href) ? "is-active" : ""}" href="${esc(n.href)}">${esc(n.label)}</a>`).join("")}</nav>
      <div class="menu__social">${S.socials.map((s) => `<a href="${esc(s.url)}"${ext(s.url)}>${esc(s.label)}</a>`).join("")}</div>`;
    doc.body.appendChild(menu);
    const btn = $(".nav__menu-btn", nav);
    const toggle = (open) => { menu.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", open); menu.setAttribute("aria-hidden", !open); };
    btn.addEventListener("click", () => toggle(true));
    $(".menu__close", menu).addEventListener("click", () => toggle(false));
  }

  function startClock() {
    const els = $$("[data-clock]");
    if (!els.length) return;
    const opts = { hour: "numeric", minute: "2-digit", hour12: true };
    if (S.timeZone) opts.timeZone = S.timeZone;
    let fmt;
    try { fmt = new Intl.DateTimeFormat("en-US", opts); } catch (e) { delete opts.timeZone; fmt = new Intl.DateTimeFormat("en-US", opts); }
    const tick = () => { const t = fmt.format(new Date()); els.forEach((e) => (e.textContent = t)); };
    tick();
    setInterval(tick, 10000);
  }

  /* ---------------- FOOTER ---------------- */
  function renderMiniFooter() {
    const f = S.footer;
    const el = doc.createElement("footer");
    el.className = "mini-footer t12";
    el.innerHTML = `
      <div>${esc(f.copyright)} ${f.imprint ? `<a class="link-fade" href="${esc(f.imprint.url)}">${esc(f.imprint.label)}</a>` : ""}</div>
      <div class="mini-footer__note">${esc(f.note)}</div>
      <div class="mini-footer__credit">${f.credit ? `<a class="link-fade" href="${esc(f.credit.url)}"${ext(f.credit.url)}>${esc(f.credit.label)}</a>` : ""}</div>`;
    doc.body.appendChild(el);
  }

  /* ---------------- INTRO LOADER ---------------- */
  function introWillRun() {
    const cfg = S.intro || {};
    let seen = false;
    try { seen = cfg.oncePerSession && sessionStorage.getItem("intro-seen"); } catch (e) {}
    return !!(cfg.enabled && !seen && !reduced && !/[?&]nointro/.test(location.search));
  }
  function runIntro() {
    return new Promise((resolve) => {
      const cfg = S.intro || {};
      if (!introWillRun()) { window.__introActive = false; resolve(); return; }
      try { sessionStorage.setItem("intro-seen", "1"); } catch (e) {}

      window.__introActive = true;
      doc.documentElement.classList.add("intro-lock");
      const items = (cfg.items || []).slice(0, 8);
      const el = doc.createElement("div");
      el.className = "intro";
      el.setAttribute("aria-hidden", "true");
      el.innerHTML = `
        <div class="intro__stage">
          <div class="intro__orbit">${items.map((it) => `<img class="intro__item" src="${esc(img(it.image, 512))}" alt="">`).join("")}</div>
          <div class="intro__center"><div class="intro__count">000</div><div class="intro__title"></div></div>
        </div>`;
      doc.body.appendChild(el);

      const count = $(".intro__count", el);
      const title = $(".intro__title", el);
      const pics = $$(".intro__item", el);
      const dur = (cfg.duration || 2.2) * 1000;
      const t0 = performance.now();
      const ease = (x) => 1 - Math.pow(1 - x, 2.2);
      pics.forEach((p, i) => setTimeout(() => (p.style.opacity = 1), 80 + i * 110));

      let raf;
      const frame = (now) => {
        const t = clamp((now - t0) / dur, 0, 1);
        const v = Math.round(ease(t) * 100);
        count.textContent = String(v).padStart(3, "0");
        const vmin = Math.min(innerWidth, innerHeight) / 100;
        const r = 20 * vmin;
        const spin = (now - t0) / 1000 * 75; // derajat per detik
        pics.forEach((p, i) => {
          const a = ((i / pics.length) * 360 + spin - 90) * Math.PI / 180;
          const tilt = (i % 2 ? -1 : 1) * 6;
          p.style.transform = `translate(${(Math.cos(a) * r).toFixed(1)}px, ${(Math.sin(a) * r).toFixed(1)}px) rotate(${tilt}deg)`;
        });
        if (items.length) title.textContent = items[Math.min(items.length - 1, Math.floor(t * items.length))].title || "";
        if (t < 1) raf = requestAnimationFrame(frame);
        else {
          setTimeout(() => {
            el.classList.add("is-leaving");
            window.__introActive = false;
            doc.documentElement.classList.remove("intro-lock");
            resolve();
            setTimeout(() => { cancelAnimationFrame(raf); el.remove(); }, 950);
          }, 250);
          // tetap memutar gambar selama slide keluar
          const keep = (n) => { if (!el.isConnected) return; const vmin2 = Math.min(innerWidth, innerHeight) / 100; const spin2 = (n - t0) / 1000 * 75; pics.forEach((p, i) => { const a = ((i / pics.length) * 360 + spin2 - 90) * Math.PI / 180; p.style.transform = `translate(${(Math.cos(a) * 20 * vmin2).toFixed(1)}px, ${(Math.sin(a) * 20 * vmin2).toFixed(1)}px) rotate(${(i % 2 ? -1 : 1) * 6}deg)`; }); raf = requestAnimationFrame(keep); };
          raf = requestAnimationFrame(keep);
        }
      };
      raf = requestAnimationFrame(frame);
    });
  }

  /* ---------------- APPEAR: line by line ---------------- */
  function splitLines(el) {
    const text = el.dataset.text != null ? el.dataset.text : el.textContent;
    el.dataset.text = text;
    // bungkus kata, ukur baris, kelompokkan
    const parts = text.split(/(\s+)/);
    el.innerHTML = parts.map((p) => (/^\s+$/.test(p) ? (p.indexOf("\n") > -1 ? "<br>" : " ") : `<span class="w">${esc(p)}</span>`)).join("");
    const words = $$(".w", el);
    const lines = [];
    let top = null;
    words.forEach((w) => {
      const y = w.offsetTop;
      if (top === null || Math.abs(y - top) > 2) { lines.push([]); top = y; }
      lines[lines.length - 1].push(w.textContent);
    });
    el.innerHTML = lines.map((l, i) => `<span class="line-mask"><span class="line" style="transition-delay:${(0.2 + i * 0.08).toFixed(2)}s">${esc(l.join(" "))}</span></span>`).join("");
  }
  function appear(root = doc) {
    $$("[data-lines]", root).forEach((el) => {
      if (reduced) { el.classList.add("is-in"); return; }
      splitLines(el);
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("is-in")));
      // kembalikan teks asli setelah animasi (agar tetap rapi saat resize)
      setTimeout(() => { el.style.whiteSpace = "pre-line"; el.textContent = el.dataset.text; }, 2200);
    });
    $$(".fade-up", root).forEach((el, i) => setTimeout(() => el.classList.add("is-in"), 150 + (Number(el.dataset.delay) || i * 60)));
    $$("[data-scramble]", root).forEach((el) => scramble(el));
  }

  /* ---------------- SCRAMBLE heading ---------------- */
  function scramble(el) {
    const text = el.dataset.scramble || el.textContent;
    if (reduced) { el.textContent = text; return; }
    const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    el.innerHTML = Array.from(text).map((c) => (c === "\n" ? "\n" : c === " " ? " " : `<span class="scramble-ch is-scrambling" data-c="${esc(c)}">${glyphs[(Math.random() * glyphs.length) | 0]}</span>`)).join("");
    const chars = $$(".scramble-ch", el);
    const t0 = performance.now();
    const step = 45, start = 150, spinFor = 380;
    let last = 0;
    const frame = (now) => {
      const t = now - t0;
      let done = 0;
      const swap = now - last > 55;
      if (swap) last = now;
      chars.forEach((s, i) => {
        if (t > start + i * step + spinFor) {
          if (s.classList.contains("is-scrambling")) { s.textContent = s.dataset.c; s.classList.remove("is-scrambling"); }
          done++;
        } else if (swap) s.textContent = glyphs[(Math.random() * glyphs.length) | 0];
      });
      if (done < chars.length) requestAnimationFrame(frame);
      else el.textContent = text;
    };
    requestAnimationFrame(frame);
  }

  /* =====================================================================
     PAGES
     ===================================================================== */
  const pages = {};

  /* ---------- HOME ---------- */
  pages.home = function () {
    const H = S.home;
    const lead = doc.createElement("h1");
    lead.className = "home-lead";
    lead.setAttribute("data-lines", "");
    lead.textContent = H.lead;
    const bar = doc.createElement("div");
    bar.className = "home-bar t12";
    const cr = S.footer.credit;
    bar.innerHTML = `<div>${esc(H.scrollLabel)}</div><div class="home-bar__tag">${esc(H.tagline)}</div>
      <div class="home-bar__right">${cr ? `<a class="link-fade" href="${esc(cr.url)}"${ext(cr.url)}>${esc(cr.label)}</a>` : ""}<span>${esc(H.year)}</span></div>`;
    const ringEl = doc.createElement("div");
    ringEl.className = "ring";
    doc.body.append(ringEl, lead, bar);

    let list = (H.ring && H.ring.length ? H.ring.map((s) => S.projects.find((p) => p.slug === s)).filter(Boolean)
      : S.projects.slice().sort((a, b) => a.title.localeCompare(b.title)));
    const items = list.map((p) => ({ src: p.cover, alt: p.coverAlt || p.title, title: p.title, category: p.category, link: projectUrl(p.slug) }));
    if (window.PF.mountRing) window.PF.mountRing(ringEl, items, H.ringSettings || {});
  };

  /* ---------- WORK ---------- */
  pages.work = function () {
    const W = S.work;
    const main = doc.createElement("main");
    main.innerHTML = `
      <div class="work-head"><h1 class="display" data-scramble="${esc(W.title + "\n" + W.subtitle)}">${esc(W.title + "\n" + W.subtitle)}</h1></div>
      <div class="work-strip"><div class="work-track"></div></div>`;
    doc.body.appendChild(main);
    const track = $(".work-track", main);
    const strip = $(".work-strip", main);
    const one = S.projects.map((p) => `
      <a class="work-item fade-up" href="${projectUrl(p.slug)}" draggable="false">
        <span class="work-item__title">${esc(p.title)}</span>
        <img class="work-item__img" src="${esc(img(p.cover, 512))}" alt="${esc(p.coverAlt || p.title)}" style="aspect-ratio:${p.ratio || 0.8}" draggable="false" loading="eager">
      </a>`).join("");
    track.innerHTML = one + one + one; // diulang untuk loop tanpa ujung
    $$(".work-item", track).forEach((a, i) => (a.dataset.delay = 250 + (i % S.projects.length) * 45));

    let x = 0, v = 0, setW = 1, dragging = false, moved = 0, lastX = 0, lastT = 0;
    const drift = reduced ? 0 : (W.driftSpeed != null ? W.driftSpeed : 14);
    const measure = () => { setW = track.scrollWidth / 3 || 1; };
    measure();
    addEventListener("resize", measure);
    $$("img", track).forEach((im) => im.addEventListener("load", measure));
    let prev = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - prev) / 1000); prev = now;
      if (!dragging) { x -= drift * dt; x += v * dt; v *= Math.exp(-dt * 3.2); }
      if (x <= -setW) x += setW;
      if (x > 0) x -= setW;
      track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    addEventListener("wheel", (e) => { v -= (e.deltaY + e.deltaX) * 2.2; }, { passive: true });
    strip.addEventListener("pointerdown", (e) => { dragging = true; moved = 0; lastX = e.clientX; lastT = performance.now(); strip.classList.add("is-drag"); strip.setPointerCapture && strip.setPointerCapture(e.pointerId); });
    strip.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX; const now = performance.now();
      x += dx; moved += Math.abs(dx); v = dx / Math.max(0.008, (now - lastT) / 1000); lastX = e.clientX; lastT = now;
    });
    const end = (e) => {
      if (!dragging) return; dragging = false; strip.classList.remove("is-drag");
      if (moved < 6 && e && e.type === "pointerup") {
        const a = doc.elementFromPoint(e.clientX, e.clientY);
        const link = a && a.closest(".work-item");
        if (link) location.href = link.getAttribute("href");
      }
    };
    strip.addEventListener("pointerup", end);
    strip.addEventListener("pointercancel", end);
    track.addEventListener("click", (e) => e.preventDefault());
    renderMiniFooter();
  };

  /* ---------- ABOUT ---------- */
  pages.about = function () {
    const A = S.about;
    const main = doc.createElement("main");
    main.className = "about";
    const rows = (arr) => arr.map((r) => `<div class="dl__row">${r}</div>`).join("");
    // Setiap baris: array teks; teks terakhir abu-abu jika lebih dari satu (mis. tahun)
    const row = (r) => (Array.isArray(r) ? r : [r]).map((t, i, a) => `<span${a.length > 1 && i === a.length - 1 ? ' class="muted"' : ""}>${esc(t)}</span>`).join("");
    // Kompatibel dengan format lama (clients / experience / recognition)
    const groups = A.groups || [
      { label: "Clients", rows: A.clients || [] },
      { label: "Experience", rows: (A.experience || []).map((e) => [e.role, e.place, e.years]) },
      { label: "Recognition", rows: (A.recognition || []).map((r) => [r.title, r.year]) }
    ];
    main.innerHTML = `
      <img class="about__portrait fade-up" src="${esc(img(A.portrait, 1024))}" alt="${esc(A.portraitAlt || "")}">
      <div class="about__content">
        <p class="about__lead" data-lines>${esc(A.lead)}</p>
        <div class="dl t12 fade-up" data-delay="400">
          ${groups.map((g) => `<div class="dl__label">${esc(g.label)}</div><div class="dl__vals">${rows(g.rows.map(row))}</div>`).join("")}
          <div class="dl__label">Social</div><div class="dl__vals">${rows(S.socials.map((s) => `<a class="link-fade" href="${esc(s.url)}"${ext(s.url)}>${esc(s.label)}</a>`))}</div>
        </div>
      </div>`;
    doc.body.appendChild(main);
    renderMiniFooter();
  };

  /* ---------- SERVICES ---------- */
  pages.services = function () {
    const V = S.services;
    const main = doc.createElement("main");
    main.className = "services";
    main.innerHTML = `
      <h1 class="display" data-scramble="${esc(V.title)}">${esc(V.title)}</h1>
      <div class="services__grid">${V.items.map((it, i) => `
        <div class="service fade-up" data-delay="${300 + i * 80}">
          <div class="service__media">${it.images.map((u, k) => `<img class="${k === 0 ? "is-on" : ""}" src="${esc(img(u, 1024))}" alt="${esc(it.title)}">`).join("")}</div>
          <p class="service__title">${esc(it.title)}</p>
        </div>`).join("")}</div>`;
    doc.body.appendChild(main);
    // hover: gambar berganti cepat seperti flipbook
    $$(".service", main).forEach((card) => {
      const pics = $$(".service__media img", card);
      let i = 0, timer = null;
      const show = (n) => { pics.forEach((p, k) => p.classList.toggle("is-on", k === n)); };
      const start = () => { if (timer || pics.length < 2) return; timer = setInterval(() => { i = (i + 1) % pics.length; show(i); }, 260); };
      const stop = () => { clearInterval(timer); timer = null; i = 0; show(0); };
      card.addEventListener("mouseenter", start);
      card.addEventListener("mouseleave", stop);
      card.addEventListener("touchstart", () => (timer ? stop() : start()), { passive: true });
    });
    renderMiniFooter();
  };

  /* ---------- CONTACT ---------- */
  pages.contact = function () {
    const C = S.contact;
    const main = doc.createElement("main");
    main.className = "contact";
    const detail = (d) => `<div><div class="muted">${esc(d.label)}</div>${(d.lines || []).map((l) => `<div>${esc(l)}</div>`).join("")}${(d.links || []).map((l) => `<div><a class="link-fade" href="${esc(l.url)}"${ext(l.url)}>${esc(l.label)}</a></div>`).join("")}</div>`;
    // susun: baris 1 = 3 item pertama, baris 2 = sisanya
    const details = C.details.slice(0, 3).map(detail).join("") + `<div></div>` + C.details.slice(3).map(detail).join("");
    const F = C.form;
    main.innerHTML = `
      <img class="contact__img fade-up" src="${esc(img(C.image, 512))}" alt="${esc(C.imageAlt || "")}">
      <div class="contact__left">
        <p class="contact__lead" data-lines>${esc(C.lead)}</p>
        <div class="contact__details t12 fade-up" data-delay="350">${details}</div>
        ${C.email ? `<a class="contact__email link-fade fade-up" data-delay="450" href="mailto:${esc(C.email)}">${esc(C.email)}</a>`
          : C.primaryLink ? `<a class="contact__email link-fade fade-up" data-delay="450" href="${esc(C.primaryLink.url)}"${ext(C.primaryLink.url)}>${esc(C.primaryLink.label)}</a>` : ""}
      </div>
      <form class="contact__form t12 fade-up" data-delay="300" novalidate${!C.email && !F.action ? " hidden" : ""}>
        ${F.fields.map((f) => `
          <div class="field"><label for="f-${esc(f.name)}">${esc(f.label)}</label>
          ${f.type === "textarea" ? `<textarea id="f-${esc(f.name)}" name="${esc(f.name)}" placeholder="${esc(f.placeholder)}"></textarea>` : `<input id="f-${esc(f.name)}" name="${esc(f.name)}" type="${esc(f.type)}" placeholder="${esc(f.placeholder)}" ${f.type === "email" ? 'autocomplete="email"' : ""}>`}
          </div>`).join("")}
        <button class="btn" type="submit">${esc(F.button)}</button>
        <p class="form-note" hidden></p>
      </form>`;
    doc.body.appendChild(main);

    const form = $("form", main);
    const note = $(".form-note", form);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = new FormData(form);
      if (!data.get("email") || !/\S+@\S+\.\S+/.test(String(data.get("email")))) { $("#f-email").focus(); return; }
      if (F.action) {
        try {
          const res = await fetch(F.action, { method: "POST", body: data, headers: { Accept: "application/json" } });
          if (!res.ok) throw new Error(res.status);
          form.reset(); note.hidden = false; note.textContent = F.success;
        } catch (err) { note.hidden = false; note.textContent = "Something went wrong. Please email " + C.email; }
      } else {
        const body = F.fields.map((f) => `${f.label}: ${data.get(f.name) || ""}`).join("\n");
        location.href = `mailto:${C.email}?subject=${encodeURIComponent("Project enquiry — " + (data.get("name") || ""))}&body=${encodeURIComponent(body)}`;
      }
    });
    renderMiniFooter();
  };

  /* ---------- PROJECT DETAIL ---------- */
  pages.project = function () {
    const q = new URLSearchParams(location.search);
    const slug = q.get("p") || location.hash.slice(1);
    const idx = Math.max(0, S.projects.findIndex((p) => p.slug === slug));
    const P = S.projects[idx];
    const next = S.projects[idx + 1];
    doc.title = `${P.title} | ${S.pageTitleSuffix || S.name}`;
    const pics = [P.cover].concat(P.gallery || []);
    const main = doc.createElement("main");
    main.className = "case";
    main.innerHTML = `
      <aside class="case__info">
        <div class="case__label t13 fade-up">Project</div>
        <h1 class="case__title" data-lines>${esc(P.title)}</h1>
        <dl class="case__facts t13 fade-up" data-delay="250">
          <dt>Category</dt><dd>${esc(P.category)}</dd>
          <dt>Role</dt><dd>${esc(P.role)}</dd>
          <dt>Year</dt><dd>${esc(P.year)}</dd>
        </dl>
        <div class="case__summary-label t13 fade-up" data-delay="320">Project info</div>
        <p class="case__summary fade-up" data-delay="380">${esc(P.summary)}</p>
        ${next ? `<a class="case__next t13 fade-up" data-delay="450" href="${projectUrl(next.slug)}">
          <div class="muted">Next project</div><div class="case__next-title">${esc(next.title)}</div>
          <img src="${esc(img(next.cover, 512))}" alt="${esc(next.coverAlt || next.title)}"></a>` : ""}
      </aside>
      <div class="case__gallery">${pics.map((u, i) => `<div class="case__slot"><img class="case__img" src="${esc(img(u, 1024))}" alt="${esc(i === 0 ? (P.coverAlt || P.title) : P.title)}" ${i > 1 ? 'loading="lazy"' : ""}></div>`).join("")}</div>`;
    doc.body.appendChild(main);
    const f = S.footer;
    const foot = doc.createElement("footer");
    foot.className = "case-footer t12";
    foot.innerHTML = `<div>${esc(f.copyright)} ${f.imprint ? `<a class="link-fade" href="${esc(f.imprint.url)}">${esc(f.imprint.label)}</a>` : ""}</div><div>${esc(f.noteProject || f.note)}</div><div>${f.credit ? `<a class="link-fade" href="${esc(f.credit.url)}"${ext(f.credit.url)}>${esc(f.credit.label)}</a>` : ""}</div>`;
    doc.body.appendChild(foot);

    // gambar membesar saat berada di tengah layar
    const imgs = $$(".case__img", main);
    const smooth = (x) => x * x * (3 - 2 * x);
    const scales = imgs.map(() => 0.73);
    let prev = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - prev) / 1000); prev = now;
      if (innerWidth >= 1200) {
        const mid = innerHeight / 2;
        imgs.forEach((im, i) => {
          const r = im.parentElement.getBoundingClientRect();
          const d = Math.abs(r.top + r.height / 2 - mid);
          const target = 1 - 0.274 * smooth(clamp(d / (innerHeight * 0.66), 0, 1));
          scales[i] += (target - scales[i]) * (1 - Math.exp(-dt * 9));
          im.style.transform = `scale(${scales[i].toFixed(4)})`;
        });
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);

    // smooth scroll (Lenis) jika tersedia
    if (window.Lenis && !reduced) {
      const lenis = new window.Lenis({ lerp: 0.1 });
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  };

  /* ---------------- boot ---------------- */
  function boot() {
    window.__introActive = introWillRun();
    if (window.__introActive) doc.documentElement.classList.add("intro-lock");
    renderNav();
    startClock();
    if (pages[page]) pages[page]();
    const go = () => runIntro().then(() => appear());
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(go, go); else go();
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", boot); else boot();
})();
