/* Builds the page from config.js. You shouldn't need to edit this file. */
(function () {
  "use strict";

  const site = window.SITE;
  const $ = (sel) => document.querySelector(sel);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!site) {
    showError("config.js didn't load. Check it for a typo (usually a missing comma or quote). Press F12 > Console to see the line.");
    return;
  }

  // ---------- helpers ----------
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k === "style") node.style.cssText = v;
      else node.setAttribute(k, v === true ? "" : v);
    }
    for (const child of [].concat(children || [])) if (child) node.append(child);
    return node;
  }
  const isExternal = (href) => /^https?:\/\//i.test(href || "");
  const linkAttrs = (href) => (isExternal(href) ? { href, target: "_blank", rel: "noopener noreferrer" } : { href });

  function showError(message) {
    const box = document.createElement("p");
    box.className = "error-box";
    box.textContent = message;
    document.body.prepend(box);
  }

  function compact(n) {
    if (n == null || isNaN(n)) return "—";
    if (n >= 1e9) return (n / 1e9).toFixed(n >= 1e10 ? 0 : 1).replace(/\.0$/, "") + "B";
    if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, "") + "M";
    if (n >= 1e4) return (n / 1e3).toFixed(0) + "K";
    return n.toLocaleString("en-US");
  }

  // count a number up to its new value
  function animateNumber(node, to, format) {
    const fmt = format || ((n) => n.toLocaleString("en-US"));
    const from = Number(node.dataset.value || 0);
    node.dataset.value = to;
    if (reduceMotion || from === to) { node.textContent = fmt(to); return; }
    const start = performance.now(), dur = 1100;
    const step = (t) => {
      const p = Math.min(1, (t - start) / dur), e = 1 - Math.pow(1 - p, 3);
      node.textContent = fmt(Math.round(from + (to - from) * e));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const tilt = (i) => [-3, 2, -1.5, 3, -2.5, 1.5][i % 6];

  // ---------- theme ----------
  function applyTheme(t = {}) {
    const root = document.documentElement.style;
    const map = { pink: "--pink", yellow: "--yellow", orange: "--orange", background: "--bg" };
    for (const [k, v] of Object.entries(map)) if (t[k]) root.setProperty(v, t[k]);
    if (t.background) $('meta[name="theme-color"]').setAttribute("content", t.background);
  }

  // ---------- hero ----------
  function polaroid(w, i, extraClass) {
    return el("figure", { class: `polaroid ${extraClass || ""}`, style: `--tilt:${tilt(i)}deg` }, [
      el("span", { class: "tape-strip", "aria-hidden": "true" }),
      el("img", { src: w.src, alt: w.name || "", loading: i < 3 ? "eager" : "lazy", decoding: "async" }),
      el("figcaption", { text: w.name ? `${w.name} ♡` : "" }),
    ]);
  }

  function fillHero() {
    const fullTitle = site.title ? `${site.name} | ${site.title}` : site.name;
    document.title = fullTitle;
    $('meta[name="description"]').setAttribute("content", site.intro || "");
    $('meta[property="og:title"]').setAttribute("content", fullTitle);
    $('meta[property="og:description"]').setAttribute("content", site.intro || "");

    $("#brand-name").textContent = site.name;
    $("#brand-kana").textContent = site.kana || "";
    $("#hero-name").textContent = site.name;
    $("#hero-kana").textContent = site.kana || "";
    $("#hero-tagline").textContent = site.tagline || "";
    $("#hero-title").textContent = site.title || "";
    $("#hero-intro").textContent = site.intro || "";
    $("#year").textContent = new Date().getFullYear();
    $("#footer-text").textContent = [site.name, site.title].filter(Boolean).join(" ✦ ");

    for (const b of site.heroButtons || []) {
      $("#hero-buttons").append(el("a", { class: b.style === "secondary" ? "btn secondary" : "btn", ...linkAttrs(b.href), text: b.text }));
    }

    const art = $("#hero-art");
    const girls = (site.waifus || []).slice(0, 3);
    girls.forEach((w, i) => art.append(polaroid(w, i, `stack-${i}`)));
    if (site.bubble && girls.length) art.append(el("p", { class: "bubble", text: site.bubble }));
    art.append(el("div", { class: "me-badge", id: "me-badge", hidden: true }, [el("img", { alt: "My Roblox avatar", id: "me-avatar" }), el("span", { text: "ME" })]));

    const words = site.ticker || [];
    if (words.length) {
      const run = () => words.flatMap((w) => [el("span", { text: w }), el("span", { class: "star", text: "✦" })]);
      $("#ticker").append(...run(), ...run(), ...run(), ...run());
    } else {
      $(".ticker").remove();
    }
  }

  // ---------- sections ----------
  const gameCards = []; // filled by the games renderer, updated by live stats

  const renderers = {
    stats() {
      const wrap = el("div", { class: "stats" });
      const big = el("div", { class: "stat-grid" });
      (site.stats || []).forEach((s, i) => big.append(el("div", { class: "stat", style: `--tilt:${tilt(i) / 2}deg` }, [
        el("strong", { class: "flame-text", text: s.value }),
        el("span", { text: s.label }),
      ])));
      const live = el("div", { class: "live-grid", id: "live-grid" }, [
        liveTile("live-playing", "playing right now", true),
        liveTile("live-visits", "total visits (live)"),
        liveTile("live-favs", "favorites"),
        liveTile("live-games", "games tracked"),
      ]);
      wrap.append(big, live, el("p", { class: "updated", id: "live-updated", text: "Connecting to Roblox…" }));
      return wrap;
    },

    games(section) {
      const grid = el("div", { class: "games-grid", role: "list" });
      (section.items || []).forEach((g, i) => {
        const placeId = (String(g.link || "").match(/games\/(\d+)/) || [])[1];
        const slug = (String(g.link || "").match(/games\/\d+\/([^/?#]+)/) || [])[1];
        const fallbackName = g.title || (slug ? decodeURIComponent(slug).replace(/-/g, " ") : "Game");
        const img = el("img", { alt: "", loading: "lazy", decoding: "async", src: g.image || undefined });
        const name = el("h3", { text: fallbackName });
        const playing = el("b", { text: "—" });
        const visits = el("b", { text: "—" });
        const favs = el("b", { text: "—" });
        const card = el("article", { class: `game${g.featured ? " featured" : ""}`, role: "listitem", style: `--tilt:${tilt(i) / 3}deg` }, [
          el("div", { class: "game-icon" }, img),
          el("div", { class: "game-body" }, [
            g.role ? el("span", { class: "sticker", text: g.role }) : null,
            name,
            g.note ? el("p", { class: "note", text: g.note }) : null,
            el("dl", { class: "game-stats" }, [
              el("div", { class: "is-live" }, [el("dt", { text: "playing" }), el("dd", {}, playing)]),
              el("div", {}, [el("dt", { text: "visits" }), el("dd", {}, visits)]),
              el("div", {}, [el("dt", { text: "favs" }), el("dd", {}, favs)]),
            ]),
            g.link ? el("a", { class: "btn small", ...linkAttrs(g.link), text: "▶ Play" }) : null,
          ]),
        ]);
        grid.append(card);
        if (placeId) gameCards.push({ placeId, config: g, img, name, playing, visits, favs, card });
      });
      return grid;
    },

    text(section) {
      const prose = el("div", { class: "prose" }, (section.paragraphs || []).map((p) => el("p", { text: p })));
      const wall = el("div", { class: "waifu-wall" }, (site.waifus || []).map((w, i) => polaroid(w, i + 1)));
      return el("div", { class: "about-grid" }, [prose, (site.waifus || []).length ? wall : null]);
    },

    list(section) {
      return el("ol", { class: "terms" }, (section.items || []).map((t) => el("li", { text: t })));
    },

    contact() {
      return el("div", { class: "socials" }, (site.socials || []).map((s, i) =>
        el("a", { class: "social", ...linkAttrs(s.url), style: `--tilt:${tilt(i)}deg` }, [
          s.icon ? el("img", { src: s.icon, alt: "" }) : null,
          el("span", { text: s.name }),
        ])));
    },
  };

  function liveTile(id, label, hot) {
    return el("div", { class: `live-tile${hot ? " hot" : ""}` }, [
      el("strong", { id, text: "—" }),
      el("span", {}, [hot ? el("i", { class: "dot" }) : null, label]),
    ]);
  }

  function buildSections() {
    const container = $("#sections");
    const nav = $("#nav-links");
    let n = 0;
    for (const section of site.sections || []) {
      if (section.hidden) continue;
      const render = renderers[section.type];
      if (!render) {
        console.warn(`Unknown section type "${section.type}" in config.js. Use one of: ${Object.keys(renderers).join(", ")}`);
        continue;
      }
      n++;
      const id = section.id || section.type;
      container.append(el("section", { id, class: `block block-${section.type}`, "aria-labelledby": `${id}-title` }, [
        el("div", { class: "section-header" }, [
          section.kanji ? el("span", { class: "kanji-bg", "aria-hidden": "true", text: section.kanji }) : null,
          el("span", { class: "section-num", text: String(n).padStart(2, "0") }),
          el("h2", { id: `${id}-title`, text: section.title || "" }),
          section.subtitle ? el("p", { class: "subtitle", text: section.subtitle }) : null,
        ]),
        render(section),
      ]));
      nav.append(el("a", { href: `#${id}`, class: "nav-link", text: section.nav || section.title }));
    }
  }

  // ---------- live Roblox stats ----------
  const proxy = (site.liveStats && site.liveStats.proxy) || "roproxy.com";
  const CACHE = "tin-portfolio-live-v1";

  async function getJSON(url) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 12000);
    try {
      const res = await fetch(url, { signal: ctrl.signal });
      if (!res.ok) throw new Error(res.status);
      return await res.json();
    } finally { clearTimeout(timer); }
  }

  function loadCache() {
    try { return JSON.parse(localStorage.getItem(CACHE)) || {}; } catch { return {}; }
  }
  function saveCache(c) {
    try { localStorage.setItem(CACHE, JSON.stringify(c)); } catch { /* private mode */ }
  }

  async function resolveUniverses(cache) {
    cache.universes = cache.universes || {};
    await Promise.all(gameCards.map(async (g) => {
      if (cache.universes[g.placeId]) { g.universeId = cache.universes[g.placeId]; return; }
      try {
        const r = await getJSON(`https://apis.${proxy}/universes/v1/places/${g.placeId}/universe`);
        if (r.universeId) g.universeId = cache.universes[g.placeId] = r.universeId;
      } catch (e) { console.warn("Couldn't look up game", g.placeId, e); }
    }));
  }

  function paint(data) {
    let playing = 0, visits = 0, favs = 0, counted = 0;
    const seen = new Set();
    for (const g of gameCards) {
      const d = data.games && data.games[g.universeId];
      if (!d) continue;
      if (!g.config.title) g.name.textContent = d.name;
      if (!g.config.image && data.icons && data.icons[g.universeId]) g.img.src = data.icons[g.universeId];
      animateNumber(g.playing, d.playing);
      animateNumber(g.visits, d.visits, compact);
      animateNumber(g.favs, d.favoritedCount, compact);
      g.card.classList.toggle("on-fire", d.playing > 0);
      if (seen.has(g.universeId)) continue;
      seen.add(g.universeId);
      playing += d.playing; visits += d.visits; favs += d.favoritedCount; counted++;
    }
    if (!counted) return;
    const set = (id, v, f) => { const n = document.getElementById(id); if (n) animateNumber(n, v, f); };
    set("live-playing", playing);
    set("live-visits", visits);
    set("live-favs", favs, compact);
    set("live-games", counted);
    const pill = $("#live-pill");
    pill.hidden = false;
    animateNumber($("#live-pill-count"), playing);
    if (data.avatar) { $("#me-avatar").src = data.avatar; $("#me-badge").hidden = false; }
    const up = $("#live-updated");
    if (up) {
      const t = new Date(data.time || Date.now());
      up.textContent = `Live from Roblox ✦ updated ${t.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
    }
  }

  async function refreshLive(cache) {
    const ids = [...new Set(gameCards.map((g) => g.universeId).filter(Boolean))];
    if (!ids.length) throw new Error("no games resolved");
    const [games, icons, avatar] = await Promise.allSettled([
      getJSON(`https://games.${proxy}/v1/games?universeIds=${ids.join(",")}`),
      cache.icons ? Promise.resolve(null) : getJSON(`https://thumbnails.${proxy}/v1/games/icons?universeIds=${ids.join(",")}&size=512x512&format=Png&isCircular=false`),
      cache.avatar || !site.robloxUserId ? Promise.resolve(null) : getJSON(`https://thumbnails.${proxy}/v1/users/avatar-headshot?userIds=${site.robloxUserId}&size=420x420&format=Png&isCircular=false`),
    ]);
    if (games.status !== "fulfilled") throw games.reason;
    cache.games = {};
    for (const g of games.value.data || []) cache.games[g.id] = { name: g.name, playing: g.playing || 0, visits: g.visits || 0, favoritedCount: g.favoritedCount || 0 };
    if (icons.status === "fulfilled" && icons.value) {
      cache.icons = {};
      for (const i of icons.value.data || []) if (i.imageUrl) cache.icons[i.targetId] = i.imageUrl;
    }
    if (avatar.status === "fulfilled" && avatar.value) {
      const a = (avatar.value.data || [])[0];
      if (a && a.imageUrl) cache.avatar = a.imageUrl;
    }
    cache.time = Date.now();
    saveCache(cache);
    paint(cache);
  }

  async function initLive() {
    if (!gameCards.length) return;
    const cache = loadCache();
    // icon/avatar links expire, so refetch them once a day
    if (!cache.time || Date.now() - cache.time > 864e5) { delete cache.icons; delete cache.avatar; }
    await resolveUniverses(cache);
    if (cache.games) paint(cache); // show last known numbers instantly
    const tick = async () => {
      if (document.hidden) return;
      try { await refreshLive(cache); }
      catch (e) {
        console.warn("Live stats unavailable:", e);
        const up = $("#live-updated");
        if (up) up.textContent = cache.time ? `Roblox didn't answer ✦ showing numbers from ${new Date(cache.time).toLocaleString()}` : "Roblox didn't answer. Live numbers will show up on the next try.";
      }
    };
    await tick();
    const every = Math.max(30, (site.liveStats && site.liveStats.refreshSeconds) || 60) * 1000;
    setInterval(tick, every);
    document.addEventListener("visibilitychange", () => { if (!document.hidden && Date.now() - (cache.time || 0) > every) tick(); });
  }

  // ---------- behaviour ----------
  function initMenu() {
    const toggle = $("#menu-toggle"), links = $("#nav-links");
    const setOpen = (open) => {
      links.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    toggle.addEventListener("click", () => setOpen(!links.classList.contains("open")));
    links.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  }

  function initActiveLink() {
    const links = [...document.querySelectorAll(".nav-link")];
    const targets = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
    const onScroll = () => {
      let current = null;
      for (const t of targets) if (t.getBoundingClientRect().top <= window.innerHeight * 0.35) current = t;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = targets[targets.length - 1];
      links.forEach((a) => a.classList.toggle("active", !!current && a.hash === `#${current.id}`));
    };
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { onScroll(); ticking = false; });
    }, { passive: true });
    onScroll();
  }

  function initReveal() {
    const blocks = document.querySelectorAll(".block");
    if (reduceMotion || !("IntersectionObserver" in window)) { blocks.forEach((b) => b.classList.add("visible")); return; }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
    }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });
    blocks.forEach((b) => io.observe(b));
  }

  // Retro pixel fire (the classic "Doom fire" effect)
  function initFire() {
    const PALETTE = [
      [7,7,7],[31,7,7],[47,15,7],[71,15,7],[87,23,7],[103,31,7],[119,31,7],[143,39,7],[159,47,7],[175,63,7],[191,71,7],[199,71,7],
      [223,79,7],[223,87,7],[223,87,7],[215,95,7],[215,103,15],[207,111,15],[207,119,15],[207,127,15],[207,135,23],[199,135,23],
      [199,143,23],[199,151,31],[191,159,31],[191,159,31],[191,167,39],[191,167,39],[191,175,47],[183,175,47],[183,183,47],
      [183,183,55],[207,207,111],[223,223,159],[239,239,199],[255,255,255],
    ];
    document.querySelectorAll("canvas.fire").forEach((canvas) => {
      const W = 200, H = 72;
      canvas.width = W; canvas.height = H;
      const ctx = canvas.getContext("2d");
      const img = ctx.createImageData(W, H);
      const px = new Uint8Array(W * H);
      for (let x = 0; x < W; x++) px[(H - 1) * W + x] = PALETTE.length - 1;
      let visible = false, last = 0, t = Math.random() * 10;
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) requestAnimationFrame(loop); }).observe(canvas);
      function spread() {
        // wavy heat along the base makes flame tongues
        t += 0.05;
        for (let x = 0; x < W; x++) {
          const wave = (Math.sin(x * 0.09 + t) + Math.sin(x * 0.23 - t * 1.7)) * 0.5;
          px[(H - 1) * W + x] = Math.max(0, PALETTE.length - 1 - ((Math.random() * 5) | 0) - Math.round((1 - wave) * 10));
        }
        for (let x = 0; x < W; x++) {
          for (let y = 1; y < H; y++) {
            const src = y * W + x, p = px[src];
            if (p === 0) { px[src - W] = 0; continue; }
            const r = (Math.random() * 3.4) | 0;
            const dst = src - r + 1;
            px[dst - W < 0 ? 0 : dst - W] = Math.max(0, p - ((Math.random() * 2.1) | 0));
          }
        }
      }
      function draw() {
        for (let i = 0; i < px.length; i++) {
          const c = PALETTE[px[i]], o = i * 4;
          img.data[o] = c[0]; img.data[o + 1] = c[1]; img.data[o + 2] = c[2];
          img.data[o + 3] = px[i] === 0 ? 0 : 255;
        }
        ctx.putImageData(img, 0, 0);
      }
      function loop(t) {
        if (!visible || document.hidden) return;
        if (t - last > 45) { spread(); draw(); last = t; }
        requestAnimationFrame(loop);
      }
      // start already burning instead of growing from nothing
      for (let i = 0; i < 120; i++) spread();
      draw();
    });
  }

  // Embers drifting up the whole page
  function initEmbers() {
    const canvas = $("#embers");
    if (reduceMotion || !canvas.getContext) { canvas.remove(); return; }
    const ctx = canvas.getContext("2d");
    const colors = ["#ff6a00", "#ffb000", "#ff2e88", "#f5ff3b"];
    let w, h, sparks = [];
    const spawn = (y) => ({ x: Math.random() * w, y: y ?? h + 10, r: Math.random() * 2.2 + 0.6, vy: Math.random() * 0.8 + 0.35, sway: Math.random() * 2 * Math.PI, life: 1, c: colors[(Math.random() * colors.length) | 0] });
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sparks = Array.from({ length: Math.round(Math.min(70, w / 18)) }, () => spawn(Math.random() * h));
    }
    function frame() {
      if (document.hidden) return requestAnimationFrame(frame);
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        s.y -= s.vy; s.sway += 0.03; s.x += Math.sin(s.sway) * 0.4; s.life -= 0.0016;
        if (s.y < -10 || s.life <= 0) { sparks[i] = spawn(); continue; }
        ctx.globalAlpha = Math.max(0, s.life) * 0.85;
        ctx.fillStyle = s.c;
        ctx.shadowColor = s.c; ctx.shadowBlur = 8;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    resize();
    let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(resize, 150); });
    requestAnimationFrame(frame);
  }

  // ---------- go ----------
  try {
    applyTheme(site.theme);
    fillHero();
    buildSections();
    initMenu();
    initActiveLink();
    initReveal();
    if (!site.theme || site.theme.fire !== false) { initFire(); initEmbers(); }
    else document.querySelectorAll(".fire-strip, #embers").forEach((n) => n.remove());
    initLive();
  } catch (err) {
    console.error(err);
    showError("Something in config.js isn't right: " + err.message);
  }
})();
