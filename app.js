import { PORTFOLIO_DATA } from "./data/portfolio.js";
import { initGradientWaves } from "./gradient-waves.js";

let activeFilter = "All";

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function buildBrandArt(brand) {
  if (brand.coverImage) {
    const img = document.createElement("img");
    img.src = brand.coverImage;
    img.alt = `${brand.title} brand presentation`;
    img.loading = "lazy";
    return img;
  }

  const art = createEl("div", `brand-spec-art ${brand.brandSpecVariant || "planytics"}`);
  const top = createEl("div", "brand-spec-swatches");
  brand.palette.forEach((hex) => {
    const dot = createEl("span");
    dot.style.backgroundColor = hex;
    top.appendChild(dot);
  });

  const bottom = createEl("div");
  bottom.append(
    createEl("span", "mono-label", brand.year),
    createEl("div", "brand-spec-wordmark", brand.brandMarkText || brand.title)
  );
  art.append(top, bottom);
  return art;
}

function renderHero() {
  const { profile } = PORTFOLIO_DATA;
  const brandEl = document.getElementById("brand-name");
  if (brandEl) brandEl.textContent = profile.name;
  const availEl = document.getElementById("hero-availability");
  if (availEl) availEl.textContent = profile.availability;
  const roleEl = document.getElementById("hero-role");
  if (roleEl) roleEl.textContent = `${profile.role} · ${profile.experienceYears} Experience`;
  document.getElementById("hero-headline").textContent = profile.headline;
  document.getElementById("hero-subheadline").textContent = profile.subheadline;
  document.getElementById("hero-behance-cta").href = profile.behanceUrl;
}

function setupLoader() {
  const loader = document.getElementById("page-loader");
  if (!loader) return;

  const dismiss = () => {
    if (loader.classList.contains("is-done")) return;
    loader.classList.add("is-done");
    setTimeout(() => {
      loader.hidden = true;
    }, 680);
  };

  const minDisplayMs = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 150 : 880;
  const start = performance.now();

  const finishWhenReady = () => {
    const elapsed = performance.now() - start;
    const wait = Math.max(0, minDisplayMs - elapsed);
    setTimeout(dismiss, wait);
  };

  if (document.readyState === "complete") {
    finishWhenReady();
  } else {
    window.addEventListener("load", finishWhenReady, { once: true });
    setTimeout(dismiss, 1800);
  }
}

function buildHueFontMark() {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("width", "32");
  svg.setAttribute("height", "32");
  svg.setAttribute("viewBox", "0 0 32 32");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add("huefont-mark-svg");

  const bg = document.createElementNS(ns, "rect");
  bg.setAttribute("x", "0.75");
  bg.setAttribute("y", "0.75");
  bg.setAttribute("width", "30.5");
  bg.setAttribute("height", "30.5");
  bg.setAttribute("rx", "8");
  bg.setAttribute("fill", "#0a0a0a");
  svg.appendChild(bg);

  const bars = [
    { x: "6", y: "6", height: "20", fill: "#ffffff" },
    { x: "11.5", y: "9", height: "17", fill: "#bdbdbd" },
    { x: "17", y: "12", height: "14", fill: "#7a7a7a" },
    { x: "22.5", y: "15", height: "11", fill: "#4a4a4a" },
  ];

  bars.forEach((b) => {
    const rect = document.createElementNS(ns, "rect");
    rect.setAttribute("x", b.x);
    rect.setAttribute("y", b.y);
    rect.setAttribute("width", "4");
    rect.setAttribute("height", b.height);
    rect.setAttribute("rx", "1");
    rect.setAttribute("fill", b.fill);
    svg.appendChild(rect);
  });

  return svg;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

function renderHueFont() {
  const container = document.getElementById("huefont-showcase");
  const hf = PORTFOLIO_DATA.huefont;
  if (!container || !hf) return;

  container.innerHTML = "";

  const topCta = document.getElementById("huefont-top-cta");
  if (topCta) topCta.href = hf.url;

  const card = createEl("div", "huefont-card reveal");

  // Left column: Product story, features, stack & CTA
  const story = createEl("div", "huefont-story");

  const brandRow = createEl("div", "huefont-brand-row");
  const logoWrap = createEl("div", "huefont-logo-lockup");
  const wordmark = createEl("span", "huefont-wordmark");
  const wHue = createEl("strong", "", "Hue");
  const wFont = createEl("span", "", "Font");
  wordmark.append(wHue, wFont);
  logoWrap.append(buildHueFontMark(), wordmark);

  const livePill = createEl("span", "huefont-live-pill");
  livePill.append(createEl("span", "live-dot"), createEl("span", "", hf.domain));
  brandRow.append(logoWrap, livePill);

  const headline = createEl("h3", "huefont-headline", hf.headline);
  const sub = createEl("p", "huefont-sub", hf.subheadline);

  const stackList = createEl("div", "huefont-stack-list");
  hf.stack.forEach((tech) => stackList.appendChild(createEl("span", "huefont-stack-chip", tech)));

  const featureGrid = createEl("div", "huefont-features-grid");
  hf.features.forEach((feat) => {
    const item = createEl("div", "huefont-feature-item");
    item.append(
      createEl("h4", "huefont-feature-title", feat.title),
      createEl("p", "huefont-feature-desc", feat.detail)
    );
    featureGrid.appendChild(item);
  });

  const actions = createEl("div", "huefont-actions");
  const visitBtn = createEl("a", "btn btn-primary", "Try HueFont Live ↗");
  visitBtn.href = hf.url;
  visitBtn.target = "_blank";
  visitBtn.rel = "noopener noreferrer";
  actions.append(
    visitBtn,
    createEl("span", "huefont-role-note", hf.role)
  );

  story.append(brandRow, headline, sub, stackList, featureGrid, actions);

  // Right column: Interactive dark inspector window mockup
  const preview = createEl("div", "huefont-preview");

  const bar = createEl("div", "huefont-preview-bar");
  const dots = createEl("div", "huefont-dots");
  dots.setAttribute("aria-hidden", "true");
  dots.append(createEl("span"), createEl("span"), createEl("span"));
  const urlBar = createEl("span", "huefont-url-pill", "huefont.in/inspect");
  const modeTag = createEl("span", "huefont-mode-tag", "COMPUTED DOM");
  bar.append(dots, urlBar, modeTag);

  const bento = createEl("div", "huefont-bento");

  // Fonts mini card
  const fontsCard = createEl("div", "huefont-mini-card");
  fontsCard.append(
    createEl("span", "huefont-mini-label", "Fonts"),
    createEl("div", "huefont-specimen-name", hf.previewFonts.family),
    createEl("div", "huefont-mini-meta", hf.previewFonts.source)
  );
  const weightsRow = createEl("div", "huefont-weights-row");
  hf.previewFonts.weights.forEach((w) => {
    const aa = createEl("span", "", "Aa");
    aa.style.fontWeight = String(w);
    weightsRow.appendChild(aa);
  });
  fontsCard.appendChild(weightsRow);

  // Type scale mini card
  const scaleCard = createEl("div", "huefont-mini-card");
  scaleCard.appendChild(createEl("span", "huefont-mini-label", "Type scale"));
  const scaleList = createEl("ul", "huefont-scale-list");
  hf.previewTypeScale.forEach((row) => {
    const li = createEl("li", "huefont-scale-row");
    const sample = createEl("span", "huefont-scale-role", row.role);
    sample.style.fontSize = `${row.px}px`;
    sample.style.fontWeight = row.role === "Body" ? "400" : "700";
    li.append(sample, createEl("span", "huefont-scale-spec", row.spec));
    scaleList.appendChild(li);
  });
  scaleCard.appendChild(scaleList);

  bento.append(fontsCard, scaleCard);

  // Proportional palette card
  const paletteCard = createEl("div", "huefont-mini-card huefont-palette-card");
  const palHead = createEl("div", "huefont-mini-head");
  palHead.append(
    createEl("span", "huefont-mini-label", "Coverage-Weighted Palette"),
    createEl("span", "huefont-mini-meta", "5 merged tokens")
  );
  const swatchStrip = createEl("div", "huefont-palette-strip");
  const swatchMeta = createEl("div", "huefont-palette-legend");
  hf.previewPalette.forEach((c) => {
    const seg = createEl("span", "huefont-palette-seg");
    seg.style.backgroundColor = c.hex;
    seg.style.flexGrow = String(c.flex);
    seg.title = `${c.hex} (${c.share}%)`;
    swatchStrip.appendChild(seg);

    const legendItem = createEl("span", "huefont-legend-chip");
    const dot = createEl("span", "huefont-legend-dot");
    dot.style.backgroundColor = c.hex;
    legendItem.append(dot, createEl("span", "", `${c.hex} · ${c.share}%`));
    swatchMeta.appendChild(legendItem);
  });
  paletteCard.append(palHead, swatchStrip, swatchMeta);

  // Interactive code export card
  const exportCard = createEl("div", "huefont-mini-card huefont-export-card");
  const exportHead = createEl("div", "huefont-export-head");
  const tabList = createEl("div", "huefont-export-tabs");
  tabList.setAttribute("role", "tablist");
  tabList.setAttribute("aria-label", "HueFont export format preview");

  const copyBtn = createEl("button", "huefont-copy-btn", "Copy");
  copyBtn.type = "button";

  const codePre = createEl("pre", "huefont-export-code");
  const codeEl = createEl("code", "", hf.exportSamples[0].code);
  codePre.appendChild(codeEl);

  let currentSample = hf.exportSamples[0];

  hf.exportSamples.forEach((sample, idx) => {
    const tabBtn = createEl("button", `huefont-export-tab${idx === 0 ? " is-active" : ""}`, sample.label);
    tabBtn.type = "button";
    tabBtn.setAttribute("role", "tab");
    tabBtn.setAttribute("aria-selected", String(idx === 0));
    tabBtn.addEventListener("click", () => {
      currentSample = sample;
      codeEl.textContent = sample.code;
      tabList.querySelectorAll(".huefont-export-tab").forEach((btn) => {
        const active = btn === tabBtn;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
    });
    tabList.appendChild(tabBtn);
  });

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(currentSample.code);
      showToast(`Copied ${currentSample.label} snippet`);
    } catch {
      showToast(`Selected ${currentSample.label}`);
    }
  });

  exportHead.append(tabList, copyBtn);
  exportCard.append(exportHead, codePre);

  preview.append(bar, bento, paletteCard, exportCard);
  card.append(story, preview);
  container.appendChild(card);
}

function renderCaseStudies() {
  const grid = document.getElementById("case-studies-grid");
  grid.innerHTML = "";

  const items =
    activeFilter === "All"
      ? PORTFOLIO_DATA.uiuxCaseStudies
      : PORTFOLIO_DATA.uiuxCaseStudies.filter((item) => item.category === activeFilter);

  items.forEach((item) => {
    const [shortTitle] = item.title.split(" — ");
    const card = createEl("a", "lusion-project-item reveal is-visible");
    card.href = `/work/${item.slug}`;
    card.setAttribute("aria-label", `Read ${item.title} case study`);

    const main = createEl("div", "lusion-item-main");
    const media = createEl("div", "lusion-item-image-wrap");
    const img = document.createElement("img");
    img.className = "lusion-item-image";
    img.src = item.image;
    img.alt = item.title;
    img.loading = "lazy";
    media.appendChild(img);
    main.appendChild(media);

    const footer = createEl("div", "lusion-item-footer");
    const scopeText = (item.scope || item.category).replace(/\s*·\s*/g, " • ");
    const line1 = createEl("div", "lusion-item-line-1", scopeText);

    const line2 = createEl("div", "lusion-item-line-2");
    const arrow = createEl("span", "lusion-item-line-2-icon");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    const titleInner = createEl("div", "lusion-item-line-2-inner", shortTitle || item.title);
    line2.append(arrow, titleInner);

    footer.append(line1, line2);
    card.append(main, footer);
    grid.appendChild(card);
  });
}

function renderLiveWebsites() {
  const grid = document.getElementById("live-sites-grid");
  grid.innerHTML = "";

  PORTFOLIO_DATA.liveWebsites.forEach((site) => {
    const card = createEl("article", "live-card reveal");

    const frame = createEl("div", "live-mockup-frame");
    const img = document.createElement("img");
    img.src = site.mockupImage;
    img.alt = `${site.name} website mockup`;
    img.loading = "lazy";
    frame.appendChild(img);

    const badge = createEl("span", "live-badge-overlay");
    badge.append(createEl("span", "live-dot"), createEl("span", "", "LIVE"));
    frame.appendChild(badge);

    const body = createEl("div", "live-card-body");
    const highlights = createEl("div", "live-highlights");
    site.highlights.forEach((tag) => highlights.appendChild(createEl("span", "", tag)));

    const footer = createEl("div", "live-footer");
    const visit = createEl("a", "btn btn-sm btn-primary", "Visit Live Site ↗");
    visit.href = site.url;
    visit.target = "_blank";
    visit.rel = "noopener noreferrer";
    footer.append(createEl("span", "", `${site.domain} · ${site.role}`), visit);

    body.append(
      createEl("span", "live-sector", site.sector),
      createEl("h3", "live-title", site.name),
      createEl("p", "live-desc", site.description),
      highlights,
      footer
    );

    card.append(frame, body);
    grid.appendChild(card);
  });
}

function renderCapabilities() {
  const stack = document.getElementById("capabilities-grid");
  stack.innerHTML = "";

  const total = String(PORTFOLIO_DATA.capabilities.length).padStart(2, "0");

  PORTFOLIO_DATA.capabilities.forEach((cap, idx) => {
    const card = createEl("article", "nikola-card reveal");
    card.dataset.index = String(idx);

    const list = createEl("ul", "nikola-card-list");
    (cap.items || []).forEach((item) => list.appendChild(createEl("li", "", item)));

    card.append(
      createEl("span", "nikola-kicker", cap.tag || ""),
      createEl("h3", "nikola-card-title", `${cap.number}. ${cap.title}`),
      createEl("p", "nikola-card-desc", cap.description),
      list
    );

    card.addEventListener("mouseenter", () => setActiveSkill(idx, total));
    stack.appendChild(card);
  });

  const stickyTools = document.getElementById("sticky-tools-list");
  if (stickyTools) {
    stickyTools.innerHTML = "";
    PORTFOLIO_DATA.tools.forEach((tool) => stickyTools.appendChild(createEl("li", "", tool)));
  }

  if ("IntersectionObserver" in window) {
    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.index || 0);
            setActiveSkill(idx, total);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
    );
    stack.querySelectorAll(".nikola-card").forEach((el) => skillObserver.observe(el));
  }
}

function setActiveSkill(idx, total) {
  const cap = PORTFOLIO_DATA.capabilities[idx];
  if (!cap) return;
  const counterEl = document.getElementById("active-skill-counter");
  const titleEl = document.getElementById("active-skill-title");
  if (counterEl) counterEl.textContent = `${cap.number} / ${total}`;
  if (titleEl) titleEl.textContent = `${cap.number}. ${cap.title}`;

  document.querySelectorAll(".nikola-card").forEach((el, i) => {
    el.classList.toggle("is-active", i === idx);
  });
}

function renderBrandWorks() {
  const grid = document.getElementById("brand-grid");
  grid.innerHTML = "";

  PORTFOLIO_DATA.brandWorks.forEach((brand) => {
    const card = createEl("article", "brand-card reveal");

    const thumb = createEl("div", "brand-thumb");
    thumb.appendChild(buildBrandArt(brand));

    const body = createEl("div", "brand-card-body");

    const swatches = createEl("div", "swatch-row");
    swatches.style.marginBottom = "0.9rem";
    brand.palette.forEach((hex) => {
      const chip = createEl("span", "swatch-chip");
      const dot = createEl("span", "swatch-dot");
      dot.style.backgroundColor = hex;
      chip.append(dot, createEl("span", "", hex));
      swatches.appendChild(chip);
    });

    const actions = createEl("div", "brand-actions");

    if (brand.pdfUrl) {
      const pLink = createEl("a", "btn btn-sm btn-primary", "View Brand PDF ↗");
      pLink.href = brand.pdfUrl;
      pLink.target = "_blank";
      pLink.rel = "noopener noreferrer";
      actions.appendChild(pLink);
    }

    if (brand.behanceUrl) {
      const bLink = createEl("a", "btn btn-sm btn-outline", "Behance ↗");
      bLink.href = brand.behanceUrl;
      bLink.target = "_blank";
      bLink.rel = "noopener noreferrer";
      actions.appendChild(bLink);
    }

    body.append(
      createEl("span", "mono-label", brand.category),
      createEl("h3", "brand-card-title", brand.title),
      createEl("p", "brand-card-summary", brand.summary),
      swatches,
      actions
    );

    card.append(thumb, body);
    grid.appendChild(card);
  });
}

function setupFilters() {
  const bar = document.getElementById("case-filters");
  bar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    bar.querySelectorAll(".filter-pill").forEach((pill) => {
      const active = pill === btn;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-selected", String(active));
    });
    renderCaseStudies();
  });
}

function setupMobileDrawer() {
  const btn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-drawer");

  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!expanded));
    drawer.hidden = expanded;
  });

  drawer.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      btn.setAttribute("aria-expanded", "false");
      drawer.hidden = true;
    }
  });
}

function setupInteractions() {
  document.getElementById("copy-email-btn").addEventListener("click", async () => {
    const email = PORTFOLIO_DATA.profile.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email}`);
    } catch {
      showToast(`Email: ${email}`);
    }
  });
}

function setupScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  items.forEach((el) => observer.observe(el));
}

function init() {
  setupLoader();
  initGradientWaves(document.getElementById("hero-waves-bg"), {
    horizonColor: "#191b6b",
    waveColor: "#0268b3",
    crestColor: "#93c5fd",
    lightMode: false,
    opacity: 0.1,
    brightness: 1.05,
    speed: 0.18,
    amplitude: 2.5,
  });
  renderHero();
  renderCaseStudies();
  renderHueFont();
  renderLiveWebsites();
  renderCapabilities();
  renderBrandWorks();
  setupFilters();
  setupMobileDrawer();
  setupInteractions();
  setupScrollReveal();
}

init();
