/* Builds the page from config.js. You shouldn't need to edit this file. */
(function () {
  "use strict";

  const site = window.SITE;
  const $ = (sel) => document.querySelector(sel);

  if (!site) {
    showError("config.js didn't load. Check it for a typo (a missing comma or quote is the usual cause). Open the browser console (F12) to see the line.");
    return;
  }

  // ---------- helpers ----------
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else node.setAttribute(k, v === true ? "" : v);
    }
    for (const child of [].concat(children || [])) {
      if (child) node.append(child);
    }
    return node;
  }

  function isExternal(href) {
    return /^https?:\/\//i.test(href || "");
  }

  function linkAttrs(href) {
    return isExternal(href) ? { href, target: "_blank", rel: "noopener noreferrer" } : { href };
  }

  function showError(message) {
    const box = document.createElement("p");
    box.className = "error-box";
    box.textContent = message;
    document.body.prepend(box);
  }

  function youtubeId(value) {
    const m = String(value).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    return m ? m[1] : String(value).trim();
  }

  // ---------- theme ----------
  function applyTheme(theme) {
    const t = theme || {};
    const root = document.documentElement.style;
    const map = { accent: "--accent", accent2: "--accent-2", background: "--bg", card: "--card", text: "--text", muted: "--muted" };
    for (const [key, cssVar] of Object.entries(map)) {
      if (t[key]) root.setProperty(cssVar, t[key]);
    }
    if (t.background) $('meta[name="theme-color"]').setAttribute("content", t.background);
  }

  // ---------- header, meta, footer ----------
  function fillBasics() {
    const fullTitle = site.title ? `${site.name} | ${site.title}` : site.name;
    document.title = fullTitle;
    $('meta[name="description"]').setAttribute("content", site.intro || "");
    $('meta[property="og:title"]').setAttribute("content", fullTitle);
    $('meta[property="og:description"]').setAttribute("content", site.intro || "");

    $("#brand-name").textContent = site.name;
    $("#hero-name").textContent = site.name;
    $("#hero-tagline").textContent = site.tagline || "";
    $("#hero-intro").textContent = site.intro || "";
    $("#year").textContent = new Date().getFullYear();
    $("#footer-text").textContent = [site.name, site.title].filter(Boolean).join(", ");

    const buttons = $("#hero-buttons");
    for (const b of site.heroButtons || []) {
      buttons.append(el("a", { class: b.style === "secondary" ? "btn secondary" : "btn", ...linkAttrs(b.href), text: b.text }));
    }
  }

  // ---------- section renderers (one per "type") ----------
  const renderers = {
    text(section) {
      return el("div", { class: "prose" },
        (section.paragraphs || []).map((p) => el("p", { text: p })));
    },

    projects(section) {
      const grid = el("div", { class: "projects-grid", role: "list" });
      for (const p of section.items || []) {
        const thumb = p.image
          ? el("img", { src: p.image, alt: "", loading: "lazy", decoding: "async" })
          : el("span", { class: "thumb-fallback", text: p.title });
        const actions = el("div", { class: "actions" }, [
          p.link ? el("a", { class: "btn", ...linkAttrs(p.link), text: p.linkText || "View" }) : null,
          el("a", { class: "btn secondary", href: p.contactHref || "#contact", text: "Contact Me" }),
        ]);
        grid.append(el("article", { class: p.featured ? "card featured" : "card", role: "listitem" }, [
          el("div", { class: "thumb" }, thumb),
          el("div", { class: "card-body" }, [
            p.role ? el("span", { class: "pill", text: p.role }) : null,
            el("h3", { text: p.title }),
            p.description ? el("p", { class: "desc", text: p.description }) : null,
            actions,
          ]),
        ]));
      }
      return grid;
    },

    videos(section) {
      const grid = el("div", { class: "clips-grid", role: "list" });
      for (const v of section.items || []) {
        let media;
        if (v.youtube) {
          media = el("iframe", {
            src: `https://www.youtube-nocookie.com/embed/${youtubeId(v.youtube)}`,
            title: v.title || "Video",
            loading: "lazy",
            allow: "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen",
            allowfullscreen: true,
          });
        } else {
          // preload="none" until it scrolls near the screen (see lazyVideos)
          media = el("video", { controls: true, playsinline: true, preload: "none", "data-src": v.src, poster: v.poster });
        }
        grid.append(el("article", { class: "clip", role: "listitem" }, [
          el("div", { class: "media" }, media),
          el("h3", { text: v.title }),
          v.description ? el("p", { text: v.description }) : null,
        ]));
      }
      return grid;
    },

    list(section) {
      return el("ul", { class: "terms" }, (section.items || []).map((t) => el("li", { text: t })));
    },

    images(section) {
      return el("div", { class: "images-grid" }, (section.items || []).map((img) => {
        const src = typeof img === "string" ? img : img.src;
        const alt = typeof img === "string" ? "" : img.alt || "";
        return el("a", { class: "image-card", href: src, target: "_blank", rel: "noopener" },
          el("img", { src, alt, loading: "lazy", decoding: "async" }));
      }));
    },

    contact() {
      return el("div", { class: "socials" }, (site.socials || []).map((s) =>
        el("a", { class: "social", ...linkAttrs(s.url), "aria-label": s.name, title: s.name }, [
          s.icon ? el("img", { src: s.icon, alt: "" }) : null,
          el("span", { text: s.name }),
        ])));
    },
  };

  function buildSections() {
    const container = $("#sections");
    const nav = $("#nav-links");
    nav.append(el("a", { href: "#home", class: "nav-link", text: "Home" }));

    for (const section of site.sections || []) {
      if (section.hidden) continue;
      const render = renderers[section.type];
      if (!render) {
        console.warn(`Unknown section type "${section.type}" in config.js (section "${section.id}"). Use one of: ${Object.keys(renderers).join(", ")}`);
        continue;
      }
      const id = section.id || section.type;
      const headingId = `${id}-title`;
      container.append(el("section", { id, class: `block block-${section.type}`, "aria-labelledby": headingId }, [
        el("div", { class: "section-header" }, [
          el("h2", { id: headingId, text: section.title || "" }),
          section.subtitle ? el("p", { class: "subtitle", text: section.subtitle }) : null,
        ]),
        render(section),
      ]));
      nav.append(el("a", { href: `#${id}`, class: "nav-link", text: section.nav || section.title }));
    }
  }

  // ---------- behaviour ----------
  function initMenu() {
    const toggle = $("#menu-toggle");
    const links = $("#nav-links");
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
    const setActive = (id) => links.forEach((a) => a.classList.toggle("active", a.hash === `#${id}`));
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let current = targets[0];
      for (const t of targets) if (t.getBoundingClientRect().top <= line) current = t;
      // at the very bottom, light up the last section
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = targets[targets.length - 1];
      if (current) setActive(current.id);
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
    const blocks = document.querySelectorAll(".hero, .block");
    if (!("IntersectionObserver" in window)) {
      blocks.forEach((b) => b.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
    }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });
    blocks.forEach((b) => io.observe(b));
  }

  function lazyVideos() {
    const videos = document.querySelectorAll("video[data-src]");
    const load = (v) => {
      // "#t=0.1" makes browsers show the first frame as a preview
      v.src = v.dataset.src + (v.poster ? "" : "#t=0.1");
      v.preload = "metadata";
      v.removeAttribute("data-src");
    };
    if (!("IntersectionObserver" in window)) return videos.forEach(load);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { load(e.target); io.unobserve(e.target); }
    }, { rootMargin: "300px" });
    videos.forEach((v) => io.observe(v));
    // only one video plays at a time
    document.addEventListener("play", (e) => {
      document.querySelectorAll("video").forEach((v) => { if (v !== e.target) v.pause(); });
    }, true);
  }

  function initParticles(enabled) {
    const canvas = $("#particles");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!enabled || reduceMotion || !canvas.getContext) { canvas.remove(); return; }

    const ctx = canvas.getContext("2d");
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#00d4ff";
    const LINK = 140;
    let w, h, dots = [], running = true;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(60, (w * h) / 22000));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 2 + 1,
      }));
    }

    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = accent;
      ctx.strokeStyle = accent;
      for (const d of dots) {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;
      }
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x, dy = dots[i].y - dots[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK) {
            ctx.globalAlpha = (1 - dist / LINK) * 0.35;
            ctx.beginPath(); ctx.moveTo(dots[i].x, dots[i].y); ctx.lineTo(dots[j].x, dots[j].y); ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 0.7;
      for (const d of dots) { ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill(); }
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    }

    resize();
    let resizeTimer;
    window.addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 150); });
    // pause when the tab is hidden, to save battery
    document.addEventListener("visibilitychange", () => {
      running = !document.hidden;
      if (running) requestAnimationFrame(frame);
    });
    requestAnimationFrame(frame);
  }

  // ---------- go ----------
  try {
    applyTheme(site.theme);
    fillBasics();
    buildSections();
    initMenu();
    initActiveLink();
    initReveal();
    lazyVideos();
    initParticles(!site.theme || site.theme.particles !== false);
  } catch (err) {
    console.error(err);
    showError("Something in config.js isn't right: " + err.message);
  }
})();
