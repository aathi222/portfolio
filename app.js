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
  const toast = document.getElementById("toast");
  let toastTimer;

  document.getElementById("copy-email-btn").addEventListener("click", async () => {
    const email = PORTFOLIO_DATA.profile.email;
    try {
      await navigator.clipboard.writeText(email);
      toast.textContent = `Copied ${email}`;
    } catch {
      toast.textContent = `Email: ${email}`;
    }
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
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
  renderLiveWebsites();
  renderCapabilities();
  renderBrandWorks();
  setupFilters();
  setupMobileDrawer();
  setupInteractions();
  setupScrollReveal();
}

init();
