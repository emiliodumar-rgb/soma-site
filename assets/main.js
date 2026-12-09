/* ===========================================================
   SOMA: behaviour
   =========================================================== */
(function () {
  const S = window.SOMA;
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = matchMedia("(hover: hover)").matches;
  const sm = (f) => "images/sm/" + f;
  const lg = (f) => "images/" + f;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const FLICK_MS = 600; // "every 1 to half second"

  const shuffle = (a) => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const clientOf = (file) => S.CLIENTS.find((c) => c.images.includes(file));
  const projectUrl = (c) => "project.html?c=" + encodeURIComponent(c.slug);
  const shootOf = (f) => (clientOf(f) || {}).slug || f;

  // A looping strip of `len` photos where no two from the same shoot sit within `gap` places
  // of each other, counting round the join (the hero rows loop forever).
  function spacedLoop(pool, len, gap) {
    for (let tries = 0; tries < 300; tries++) {
      const left = shuffle(pool), out = [];
      for (let i = 0; i < len; i++) {
        const near = new Set();
        for (let k = 1; k <= gap; k++) {
          if (i - k >= 0) near.add(shootOf(out[i - k]));
          if (i + k >= len) near.add(shootOf(out[i + k - len])); // wraps back to the start
        }
        const j = left.findIndex((f) => !near.has(shootOf(f)));
        if (j < 0) break;
        out.push(left.splice(j, 1)[0]);
      }
      if (out.length === len) return out;
    }
    return shuffle(pool).slice(0, len);
  }

  /* light / dark (remembered for the browser session) */
  const setTheme = (t) => {
    root.dataset.theme = t;
    try { sessionStorage.setItem("soma-theme", t); } catch (e) {}
    $$(".theme-dot").forEach((b) => {
      const label = t === "light" ? "Lights off (dark mode)" : "Lights on (light mode)";
      b.setAttribute("aria-label", label);
      b.title = label;
    });
  };
  setTheme(root.dataset.theme === "light" ? "light" : "dark");
  $$(".theme-dot").forEach((b) =>
    b.addEventListener("click", () => setTheme(root.dataset.theme === "light" ? "dark" : "light"))
  );

  /* instagram + email links from data.js */
  $$("[data-ig]").forEach((a) => { a.href = S.instagramUrl; a.target = "_blank"; a.rel = "noopener"; });
  $$("[data-fb]").forEach((a) => { if (!S.facebookUrl) { a.hidden = true; return; } a.href = S.facebookUrl; a.target = "_blank"; a.rel = "noopener"; });
  // the handle's run of underscores is drawn tight so it reads as one unbroken line
  $$("[data-ig-handle]").forEach((el) => (el.innerHTML = "@" + S.instagramHandle.replace(/_+/g, (u) => `<span class="ig-us">${u}</span>`)));
  $$("[data-email]").forEach((a) => { a.href = "mailto:" + S.email; if (!a.children.length) a.textContent = S.email; });

  /* logo: three marks that hard-cut between each other */
  const logos = $$("[data-logo]");
  logos.forEach((el) => {
    el.classList.add("logo");
    el.setAttribute("role", "img");
    el.setAttribute("aria-label", "SOMA");
    el.innerHTML =
      '<span class="v-a is-on" aria-hidden="true">SOMA</span>' +
      '<span class="v-b" aria-hidden="true">soma</span>' +
      '<span class="v-c" aria-hidden="true">soma</span>';
  });
  if (!reduce && logos.length) {
    let li = 0;
    setInterval(() => {
      li = (li + 1) % 3;
      logos.forEach((el) => [...el.children].forEach((c, i) => c.classList.toggle("is-on", i === li)));
    }, 1100);
  }

  /* flicker frames: swap photo every ~0.6s while on screen */
  const visible = new WeakSet();
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target))),
    { threshold: 0.15 }
  );
  function flicker(el, list, ms = FLICK_MS, src = sm) {
    const img = document.createElement("img");
    img.alt = "";
    img.decoding = "async";
    el.prepend(img);
    let i = Math.floor(Math.random() * list.length);
    const show = () => { img.src = src(list[i]); i = (i + 1) % list.length; };
    show();
    io.observe(el);
    if (reduce) return;
    let warmed = false;
    setInterval(() => {
      if (!visible.has(el)) return;
      if (!warmed) { list.forEach((f) => { const p = new Image(); p.src = src(f); }); warmed = true; }
      show();
    }, ms);
  }

  /* hero: rows sliding opposite ways (2 or 4, set in data.js or with ?rows=) */
  const heroRows = $("[data-hero-rows]");
  if (heroRows) {
    const N = S.heroRows || 2;
    const speeds = N <= 2 ? [34, 28] : [26, 22, 24, 20]; // px per second, per row
    // a random 48 so the page stays light, never two from the same shoot within 4 places in a row
    const per = Math.ceil(48 / N);
    let unused = S.ALL.slice();
    const sets = Array.from({ length: N }, () => {
      const set = spacedLoop(unused, per, 4);
      unused = unused.filter((f) => !set.includes(f));
      return set;
    });
    let builtFor = 0;
    // Each half of a track must be wider than the screen, otherwise gaps show while it slides.
    const build = () => {
      // Never trust a 0 width (background tabs report one), so assume at least a big desktop screen.
      const vw = Math.max(innerWidth || 0, (screen && screen.width) || 0, 1920);
      if (vw <= builtFor) return;
      builtFor = vw;
      const gap = parseFloat(getComputedStyle(heroRows).gap) || 8;
      const h = heroRows.clientHeight || innerHeight || 800;
      const rowH = Math.max(90, (h - gap * (N + 1)) / N);
      const imgW = rowH * (2 / 3) + gap; // images are cropped to 2:3 in CSS
      const need = Math.ceil((vw * 1.25) / imgW);
      heroRows.innerHTML = "";
      sets.forEach((base, r) => {
        let set = base.slice();
        while (set.length < need) set = set.concat(base);
        const html = set.map((f) => `<img src="${sm(f)}" alt="" decoding="async">`).join("");
        const row = document.createElement("div");
        row.className = "hero__row";
        // keep speed constant (px per second) however long the track is
        const dur = Math.round((set.length * imgW) / speeds[r % speeds.length]);
        row.innerHTML = `<div class="hero__track" style="--dur:${dur}s">${html}${html}</div>`;
        heroRows.appendChild(row);
      });
    };
    build();
    let rt;
    addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(build, 250); });
  }

  /* brands strip: one row of client logos sliding left forever */
  const brands = $("[data-brands]");
  if (brands && S.BRANDS && S.BRANDS.length) {
    const esc = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
    // wide logos get shorter and tall ones taller, so they all look about the same size
    const logo = (b, hidden) => {
      const k = Math.min(1.4, Math.max(0.36, Math.pow(b.w / b.h, -0.45))) * (b.scale || 1);
      return `<img src="images/logos/${b.logo}" alt="${hidden ? "" : esc(b.name)}" width="${b.w}" height="${b.h}" style="--k:${k.toFixed(3)}" decoding="async">`;
    };
    let builtFor = 0;
    const build = () => {
      const vw = Math.max(innerWidth || 0, (screen && screen.width) || 0, 1920);
      if (vw <= builtFor) return;
      builtFor = vw;
      brands.innerHTML = S.BRANDS.map((b) => logo(b)).join("");
      const one = brands.scrollWidth || 3000;
      const reps = Math.max(1, Math.ceil((vw * 1.25) / one));
      const half = S.BRANDS.map((b) => logo(b)).join("") + Array.from({ length: reps - 1 }, () => S.BRANDS.map((b) => logo(b, true)).join("")).join("");
      const copy = Array.from({ length: reps }, () => S.BRANDS.map((b) => logo(b, true)).join("")).join("");
      brands.innerHTML = half + `<span class="brands__copy" aria-hidden="true">${copy}</span>`;
      brands.style.setProperty("--dur", Math.round((one * reps) / 45) + "s"); // ~45px per second
    };
    build();
    let bt;
    addEventListener("resize", () => { clearTimeout(bt); bt = setTimeout(build, 250); });
  }

  /* flicker frame in "shoot with us" */
  // upright photos only: the frame is 4:5, so wide ones get blown up to fill it and go soft
  const upright = S.ALL.filter((f) => { const [w, h] = sizeOf(f); return h > w; });
  // sharp screens get the full-size files (so 16 photos, not 30, to keep it light)
  const sharp = devicePixelRatio > 1.3;
  $$("[data-flicker]").forEach((el) =>
    flicker(el, shuffle(upright).slice(0, sharp ? 16 : 30), FLICK_MS, sharp ? lg : sm)
  );

  /* client tiles */
  const clientsEl = $("[data-clients]");
  if (clientsEl) {
    clientsEl.innerHTML = S.CLIENTS.map(
      (c) => `
      <a class="client" data-slug="${c.slug}" href="${projectUrl(c)}">
        <div class="client__img"><img src="${sm(c.cover)}" alt="${c.name} photography by SOMA" loading="lazy" decoding="async"></div>
        <div class="client__name"><span>${c.name}.</span><small>View →</small></div>
      </a>`
    ).join("");

    // flick through each client's shots on hover (or when scrolled into view on phones)
    $$(".client", clientsEl).forEach((tile, idx) => {
      const c = S.CLIENTS[idx];
      const img = $("img", tile);
      if (c.images.length < 2 || reduce) return;
      let t = null, i = 0;
      const start = () => {
        if (t) return;
        c.images.forEach((f) => { const p = new Image(); p.src = sm(f); });
        t = setInterval(() => { i = (i + 1) % c.images.length; img.src = sm(c.images[i]); }, FLICK_MS - 100);
      };
      const stop = () => { clearInterval(t); t = null; i = 0; img.src = sm(c.cover); };
      // hover only: on phones the tiles stay on their cover photo (no cycling while scrolling)
      if (canHover) {
        tile.addEventListener("mouseenter", start);
        tile.addEventListener("mouseleave", stop);
      }
    });
  }

  /* mosaic of everything, with CTA tiles mixed in */
  const mosaic = $("[data-mosaic]");
  if (mosaic) {
    // a random 30 photos (12 on phones), different on every page load
    const phone = matchMedia("(max-width: 640px)").matches;
    const order = shuffle(S.ALL).slice(0, phone ? 12 : 30);
    const ctas = [
      { at: phone ? 2 : 4, html: `<a class="cta-tile" href="#book"><strong>Your brand here.</strong><span>Book now →</span></a>` },
      { at: phone ? 7 : 13, html: `<a class="cta-tile cta-tile--ink" href="#book"><strong>We don't bite. Promise.</strong><span>Book now →</span></a>` },
    ];
    const frag = document.createDocumentFragment();
    const addCta = (x) => {
      if (x.flicker) {
        const d = document.createElement("div");
        d.className = "flicker";
        frag.appendChild(d);
        flicker(d, shuffle(S.ALL), FLICK_MS + 150);
      } else {
        const t = document.createElement("template");
        t.innerHTML = x.html.trim();
        frag.appendChild(t.content.firstChild);
      }
    };
    const addPhoto = (f, colBreak) => {
      const a = document.createElement("a");
      a.innerHTML = `<img src="" alt="" loading="lazy" decoding="async"><span class="tagline"></span>`;
      if (colBreak) a.classList.add("col-break");
      setTile(a, f);
      frag.appendChild(a);
    };
    if (phone) {
      // Phones (2 columns): the two CTA cards never touch. "Your brand here" closes the left
      // column (low left), "We don't bite" is second in the right column (high right).
      // The split is picked from the photo shapes so both columns come out about even.
      const tall = (f) => { const [w, h] = sizeOf(f); return h / w; };
      const total = order.reduce((s, f) => s + tall(f), 0) + 2 * 1.25;
      let k = 1, best = Infinity;
      for (let i = 1, left = 1.25 + tall(order[0]); i < order.length - 1; left += tall(order[i++])) {
        const diff = Math.abs(total - 2 * left);
        if (diff < best) { best = diff; k = i; }
      }
      order.slice(0, k).forEach((f) => addPhoto(f));
      addCta(ctas[0]);
      addPhoto(order[k], true);
      addCta(ctas[1]);
      order.slice(k + 1).forEach((f) => addPhoto(f));
    } else {
      order.forEach((f, i) => {
        ctas.filter((x) => x.at === i).forEach(addCta);
        addPhoto(f);
      });
    }
    mosaic.appendChild(frag);
    // run once the grid has a real size (background tabs start at 0 wide), and again if the column count changes
    let cols = 0, mt;
    const respread = () => {
      if (!mosaic.clientWidth) return;
      const n = mosaicCols();
      if (n !== cols) { cols = n; spreadShoots(); }
    };
    respread();
    new ResizeObserver(() => { clearTimeout(mt); mt = setTimeout(respread, 200); }).observe(mosaic);
  }

  function setTile(a, f) {
    const c = clientOf(f), img = a.firstChild;
    a.dataset.file = f;
    a.href = projectUrl(c);
    // real width/height let the browser hold the space before the photo loads (stops the page jumping)
    const [w, h] = sizeOf(f);
    img.width = w; img.height = h;
    img.alt = `${c.name} photography by SOMA`;
    img.src = sm(f);
    a.lastChild.textContent = `${c.name} →`;
  }
  function sizeOf(f) { return (S.SIZES && S.SIZES[f]) || [1000, 1500]; }
  function mosaicCols() {
    return new Set([...mosaic.children].map((t) => Math.round(t.offsetLeft))).size;
  }

  // Shuffle the mosaic so no two photos from the same shoot sit within 2 tiles of each other,
  // in any direction. Photos only swap with others of the same shape, so the layout never moves.
  // With a few shoots that only have 1 to 3 photos it can't always be perfect, so touching
  // neighbours count 10x and get cleared first.
  function spreadShoots() {
    const tiles = [...mosaic.children];
    const shape = (f) => { const [w, h] = sizeOf(f); return (w / h).toFixed(1); };
    for (let round = 0; round < 3; round++) {
      const box = tiles.map((t) => t.getBoundingClientRect());
      const lefts = [...new Set(box.map((b) => Math.round(b.left)))].sort((x, y) => x - y);
      const col = box.map((b) => lefts.indexOf(Math.round(b.left)));
      const hs = box.map((b) => b.height).sort((x, y) => x - y);
      const med = hs[hs.length >> 1] || 300;
      // who counts as a neighbour, and how much a clash with them hurts
      const near = tiles.map(() => []);
      for (let i = 0; i < tiles.length; i++)
        for (let j = i + 1; j < tiles.length; j++) {
          const dc = Math.abs(col[i] - col[j]);
          const gapY = Math.max(0, box[j].top - box[i].bottom, box[i].top - box[j].bottom);
          if (dc > 2 || gapY >= med * 1.5) continue;
          const w = dc <= 1 && gapY < med * 0.5 ? 10 : 1;
          near[i].push([j, w]);
          near[j].push([i, w]);
        }
      const file = tiles.map((t) => t.dataset.file || null);
      const slots = file.map((f, i) => (f ? i : -1)).filter((i) => i >= 0);
      let spare = S.ALL.filter((f) => !file.includes(f));
      const cost = (i) =>
        near[i].reduce((s, [j, w]) => s + (file[j] && shootOf(file[j]) === shootOf(file[i]) ? w : 0), 0);
      const total = () => slots.reduce((s, i) => s + cost(i), 0) / 2;
      for (let it = 0; it < 6000 && total() > 0; it++) {
        const i = slots[Math.floor(Math.random() * slots.length)];
        if (!cost(i)) continue;
        const k = shape(file[i]);
        if (Math.random() < 0.5) {
          // swap with another tile of the same shape
          const j = slots[Math.floor(Math.random() * slots.length)];
          if (j === i || shape(file[j]) !== k) continue;
          const before = cost(i) + cost(j);
          [file[i], file[j]] = [file[j], file[i]];
          if (cost(i) + cost(j) > before) [file[i], file[j]] = [file[j], file[i]];
        } else {
          // or bring in a photo that isn't showing yet
          const opts = spare.filter((f) => shape(f) === k);
          if (!opts.length) continue;
          const f = opts[Math.floor(Math.random() * opts.length)];
          const old = file[i], before = cost(i);
          file[i] = f;
          if (cost(i) > before) file[i] = old;
          else spare = spare.filter((x) => x !== f).concat(old);
        }
      }
      tiles.forEach((t, i) => { if (file[i] && file[i] !== t.dataset.file) setTile(t, file[i]); });
      mosaic.dataset.clashes = total(); // left for checking in dev tools
      if (!total()) break; // otherwise re-measure: near-identical shapes can nudge the columns
    }
  }

  /* mobile side menu */
  const drawer = $("#drawer");
  const burger = $(".nav__burger");
  if (drawer && burger) {
    const setMenu = (open) => {
      document.body.classList.toggle("drawer-open", open);
      burger.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
      if (open) $(".drawer__close", drawer).focus();
    };
    burger.addEventListener("click", () => setMenu(true));
    $$("[data-drawer-close]").forEach((b) => b.addEventListener("click", () => setMenu(false)));
    $$(".drawer__links a", drawer).forEach((a) =>
      a.addEventListener("click", (e) => {
        const hash = a.getAttribute("href");
        const target = hash.startsWith("#") && $(hash);
        setMenu(false);
        // the page is scroll-locked while the menu is open, so unlock first, then jump
        if (target) {
          e.preventDefault();
          setTimeout(() => {
            target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
            history.replaceState(null, "", hash);
          }, 30);
        }
      })
    );
    addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
    matchMedia("(min-width: 641px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });
  }

  /* services: tap-to-open dropdowns on phones (desktop shows everything) */
  const svcTitles = $$(".svc__title");
  if (svcTitles.length) {
    const phoneMq = matchMedia("(max-width: 640px)");
    const toggle = (t) => {
      if (!phoneMq.matches) return;
      const open = t.parentElement.classList.toggle("is-open");
      t.setAttribute("aria-expanded", String(open));
    };
    const sync = () => svcTitles.forEach((t) => {
      if (phoneMq.matches) {
        t.setAttribute("role", "button");
        t.tabIndex = 0;
        t.setAttribute("aria-expanded", String(t.parentElement.classList.contains("is-open")));
      } else {
        t.removeAttribute("role"); t.removeAttribute("tabindex"); t.removeAttribute("aria-expanded");
      }
    });
    svcTitles.forEach((t) => {
      t.addEventListener("click", () => toggle(t));
      t.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(t); } });
    });
    sync();
    phoneMq.addEventListener("change", sync);
  }

  /* floating "book a shoot" pill */
  const float = $(".float-cta");
  if (float) {
    const hero = $(".hero");
    const book = $("#book");
    let pastHero = !hero, nearBook = false;
    const update = () => float.classList.toggle("is-on", pastHero && !nearBook);
    if (hero) new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; update(); }).observe(hero);
    else addEventListener("scroll", () => { pastHero = scrollY > 300; update(); }, { passive: true });
    if (book) new IntersectionObserver(([e]) => { nearBook = e.isIntersecting; update(); }, { threshold: 0.05 }).observe(book);
    update();
  }

  /* booking form */
  const form = $("#book-form");
  // links like "Ask about retainers" tick the matching chip in the form
  $$("[data-pick]").forEach((a) => a.addEventListener("click", () => {
    const box = form && $$("[data-shooting]", form).find((x) => x.value === a.dataset.pick);
    if (box) box.checked = true;
  }));
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      // collapse the "what are we shooting" chips into one hidden field
      $("[name=what_are_we_shooting]", form).value = $$("[data-shooting]:checked", form).map((x) => x.value).join(", ");
      if (!form.reportValidity()) return;
      const btn = $(".form__submit", form);
      btn.disabled = true;
      btn.textContent = "Sending…";
      const data = new FormData(form);
      try {
        if (data.get("bot-field")) throw new Error("bot");
        if (S.formEndpoint) {
          // Google Apps Script (same setup as emiliodumar.com): emails the enquiry to Gmail.
          const payload = { source: "SOMA website" };
          data.forEach((v, k) => { if (k !== "form-name" && k !== "bot-field") payload[k] = v; });
          await fetch(S.formEndpoint, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload),
          });
          if (window.fbq) fbq("track", "Lead", { content_name: "Book a shoot" });
        } else {
          // No endpoint yet: try Netlify Forms, otherwise fall back to email.
          const res = await fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(data).toString(),
          });
          if (!res.ok) throw new Error(res.status);
        }
      } catch (err) {
        const lines = [];
        data.forEach((v, k) => { if (v && k !== "form-name" && k !== "bot-field") lines.push(`${k.replace(/_/g, " ")}: ${v}`); });
        $(".form__done p").innerHTML = `<strong>Almost there!</strong><br>Your email app should have opened with everything filled in. Just hit send. Nothing opened? Email us at <a href="mailto:${S.email}" style="text-decoration:underline">${S.email}</a>.`;
        location.href = `mailto:${S.email}?subject=${encodeURIComponent("Shoot enquiry: " + (data.get("business") || data.get("first_name") || ""))}&body=${encodeURIComponent(lines.join("\n"))}`;
      }
      form.classList.add("hidden");
      const done = $(".form__done");
      // only the thank-you stays: hide the "Book a shoot." heading and intro line too
      $$(".book__inner > .h-lg, .book__sub").forEach((el) => el.classList.add("hidden"));
      done.classList.remove("hidden");
      // the form is tall, so bring the thank-you message into view once it collapses
      done.scrollIntoView({ block: "center" });
    });
  }

  /* project page */
  const proj = $("[data-project]");
  if (proj) {
    const slug = new URLSearchParams(location.search).get("c");
    const found = S.CLIENTS.findIndex((c) => c.slug === slug);
    // an old or mistyped client link goes to the "Wrong turn." page instead of a random client
    if (found < 0 && slug) { location.replace("404.html"); return; }
    const idx = Math.max(0, found);
    const c = S.CLIENTS[idx];
    const prev = S.CLIENTS[(idx - 1 + S.CLIENTS.length) % S.CLIENTS.length];
    const next = S.CLIENTS[(idx + 1) % S.CLIENTS.length];
    document.title = `${c.name} | SOMA Creative Studio`;
    // per-client description + canonical, so Google sees each project as its own page
    const setMeta = (sel, make) => { let el = document.head.querySelector(sel); if (!el) { el = make(); document.head.appendChild(el); } return el; };
    setMeta('meta[name="description"]', () => Object.assign(document.createElement("meta"), { name: "description" }))
      .content = `${c.name}: photography by SOMA, a Melbourne studio shooting brands, food, venues and events.`;
    if (found >= 0) setMeta('link[rel="canonical"]', () => Object.assign(document.createElement("link"), { rel: "canonical" }))
      .href = `${S.siteUrl}/project.html?c=${c.slug}`;
    $("[data-proj-title]").textContent = c.name + ".";
    $("[data-proj-crumb]").textContent = c.name;
    const grid = $("[data-proj-grid]");
    // Photos keep their own shape. Each one goes into whichever column is shortest so far,
    // which keeps the columns even and the order roughly left to right.
    const tile = (f, i) => {
      const [w, h] = sizeOf(f);
      return `<button type="button" data-i="${i}" aria-label="Open photo ${i + 1}"><img src="${lg(f)}" alt="${c.name}, photo ${i + 1}" width="${w}" height="${h}" loading="${i < 8 ? "eager" : "lazy"}" decoding="async"></button>`;
    };
    const colsFor = () => (matchMedia("(max-width: 640px)").matches ? 2 : matchMedia("(max-width: 1000px)").matches ? 3 : 4);
    let builtCols = 0;
    const layout = () => {
      const n = colsFor();
      if (n === builtCols) return;
      builtCols = n;
      const cols = Array.from({ length: n }, () => ({ h: 0, html: "" }));
      c.images.forEach((f, i) => {
        const [w, h] = sizeOf(f);
        const col = cols.reduce((a, b) => (b.h < a.h - 0.01 ? b : a));
        col.html += tile(f, i);
        col.h += h / w;
      });
      grid.innerHTML = cols.map((col) => `<div class="proj-col">${col.html}</div>`).join("");
    };
    layout();
    addEventListener("resize", layout);
    $("[data-proj-prev]").innerHTML = `<small>← Previous</small>${prev.name}.`;
    $("[data-proj-prev]").href = projectUrl(prev);
    $("[data-proj-next]").innerHTML = `<small>Next →</small>${next.name}.`;
    $("[data-proj-next]").href = projectUrl(next);

    // lightbox
    let cur = 0, box = null;
    const show = (i) => { cur = (i + c.images.length) % c.images.length; $("img", box).src = lg(c.images[cur]); };
    const close = () => { box.remove(); box = null; };
    const open = (i) => {
      box = document.createElement("div");
      box.className = "lightbox";
      box.innerHTML = `<img alt="${c.name}"><button class="lb-close" type="button">Close ✕</button>${c.images.length > 1 ? '<button class="lb-prev" type="button" aria-label="Previous">←</button><button class="lb-next" type="button" aria-label="Next">→</button>' : ""}`;
      document.body.appendChild(box);
      box.addEventListener("click", (e) => {
        if (e.target.closest(".lb-prev")) show(cur - 1);
        else if (e.target.closest(".lb-next")) show(cur + 1);
        else close();
      });
      show(i);
    };
    grid.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) open(+b.dataset.i); });
    addEventListener("keydown", (e) => {
      if (!box) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(cur - 1);
      if (e.key === "ArrowRight") show(cur + 1);
    });
  }
})();
