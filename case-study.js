import { PORTFOLIO_DATA } from "/data/portfolio.js";

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function renderNumberedList(id, items) {
  const list = document.getElementById(id);
  list.innerHTML = "";
  items.forEach((item, i) => {
    const row = createEl("div", "dr-delivered-row");
    row.append(
      createEl("span", "dr-deliv-num", String(i + 1).padStart(2, "0")),
      createEl("p", "", item)
    );
    list.appendChild(row);
  });
}

function getSlugFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const querySlug = params.get("slug");
  if (querySlug) return querySlug;

  const parts = window.location.pathname.split("/").filter(Boolean);
  if (parts[0] === "work" && parts[1]) {
    return parts[1];
  }
  return PORTFOLIO_DATA.uiuxCaseStudies[0].slug;
}

function renderCaseStudy() {
  const studies = PORTFOLIO_DATA.uiuxCaseStudies;
  const slug = getSlugFromUrl();
  const foundIdx = studies.findIndex((item) => item.slug === slug || item.id === slug);
  const idx = foundIdx >= 0 ? foundIdx : 0;

  const study = studies[idx];
  const nextStudy = studies[(idx + 1) % studies.length];
  const prevStudy = studies[(idx - 1 + studies.length) % studies.length];

  document.title = `${study.title} — Aathidyavarman R`;
  document.getElementById("cs-kicker").textContent = `${study.category.toUpperCase()} · CASE STUDY`;
  document.getElementById("cs-title").textContent = study.title;
  document.getElementById("cs-summary").textContent = study.summary;

  document.getElementById("cs-role").textContent = study.role;
  document.getElementById("cs-scope").textContent = study.scope;
  document.getElementById("cs-tools").textContent = (study.toolsUsed || ["Figma"]).join(" · ");
  document.getElementById("cs-top-impact").textContent = study.impact[0] || "";

  const heroImg = document.getElementById("cs-hero-image");
  heroImg.src = study.image;
  heroImg.alt = `${study.title} showcase`;

  const solShot = document.getElementById("cs-solution-shot");
  const solImg = document.getElementById("cs-solution-image");
  const hasGallery = Array.isArray(study.gallery) && study.gallery.length > 0;
  if (solShot && solImg) {
    if (hasGallery || study.video) {
      solShot.hidden = true;
    } else {
      solShot.hidden = false;
      solImg.src = study.image;
      solImg.alt = `${study.title} interface overview`;
    }
  }

  const pdfWrap = document.getElementById("cs-pdf-wrap");
  const pdfLink = document.getElementById("cs-pdf-link");
  if (pdfWrap && pdfLink) {
    if (study.pdfUrl) {
      pdfWrap.hidden = false;
      pdfLink.href = study.pdfUrl;
    } else {
      pdfWrap.hidden = true;
    }
  }

  const videoWrap = document.getElementById("cs-video-wrap");
  const videoEl = document.getElementById("cs-video");
  const videoCaption = document.getElementById("cs-video-caption");
  if (videoWrap && videoEl && videoCaption) {
    if (study.video && study.video.src) {
      videoWrap.hidden = false;
      videoEl.src = study.video.src;
      if (study.video.poster) videoEl.poster = study.video.poster;
      videoCaption.textContent = study.video.caption || "";
    } else {
      videoWrap.hidden = true;
      videoEl.removeAttribute("src");
    }
  }

  const galleryEl = document.getElementById("cs-gallery");
  if (galleryEl) {
    galleryEl.innerHTML = "";
    if (hasGallery) {
      galleryEl.hidden = false;
      study.gallery.forEach((item) => {
        const fig = createEl("figure", "dr-gallery-card");
        const img = createEl("img", "");
        img.src = item.src;
        img.alt = item.caption || study.title;
        img.loading = "lazy";
        fig.appendChild(img);
        if (item.caption) {
          fig.appendChild(createEl("figcaption", "dr-gallery-caption", item.caption));
        }
        galleryEl.appendChild(fig);
      });
    } else {
      galleryEl.hidden = true;
    }
  }

  document.getElementById("cs-brief-heading").textContent =
    study.inBriefHeadline || study.summary;
  document.getElementById("cs-ux-approach").textContent = study.uxApproach;
  document.getElementById("cs-problem").textContent = study.problem;

  // Pain points
  const painWrap = document.getElementById("cs-pain-points");
  painWrap.innerHTML = "";
  (study.painPoints || []).forEach((pt, i) => {
    const row = createEl("div", "dr-pain-row");
    row.append(
      createEl("span", "dr-pain-num", String(i + 1).padStart(2, "0")),
      createEl("p", "", pt)
    );
    painWrap.appendChild(row);
  });

  // Principles (3 columns)
  const principlesGrid = document.getElementById("cs-principles-grid");
  principlesGrid.innerHTML = "";
  (study.principles || []).forEach((p, i) => {
    const card = createEl("article", "dr-principle-col");
    card.append(
      createEl("div", "dr-col-num", String(i + 1).padStart(2, "0")),
      createEl("h3", "dr-col-title", p.title),
      createEl("span", "dr-col-sub", p.subtitle),
      createEl("p", "dr-col-text", p.detail)
    );
    principlesGrid.appendChild(card);
  });

  // Process (4 columns)
  const processGrid = document.getElementById("cs-process-grid");
  processGrid.innerHTML = "";
  (study.architectureSteps || []).forEach((step) => {
    const card = createEl("article", "dr-process-col");
    card.append(
      createEl("h3", "dr-process-title", step.step),
      createEl("p", "dr-col-text", step.detail)
    );
    processGrid.appendChild(card);
  });

  document.getElementById("cs-solution").textContent = study.solution;

  const delivUl = document.getElementById("cs-deliverables");
  delivUl.innerHTML = "";
  study.deliverables.forEach((d) => delivUl.appendChild(createEl("li", "", d)));

  // Outcome: numbered delivered list, then next steps and/or a reflection
  if (study.outcomeHeadline) {
    document.getElementById("cs-outcome-heading").textContent = study.outcomeHeadline;
  }
  renderNumberedList("cs-outcomes-detail", study.outcomesDetail || study.impact);

  const nextSteps = study.nextSteps || [];
  document.getElementById("cs-next-steps-wrap").hidden = nextSteps.length === 0;
  renderNumberedList("cs-next-steps", nextSteps);

  document.getElementById("cs-reflection-box").hidden = !study.reflection;
  document.getElementById("cs-reflection").textContent = study.reflection || "";

  // Next / Previous project navigation
  const nextLink = document.getElementById("cs-next-link");
  nextLink.href = `/work/${nextStudy.slug}`;
  document.getElementById("cs-next-title").textContent = nextStudy.title;
  document.getElementById("cs-next-summary").textContent = nextStudy.summary;
  const nextImg = document.getElementById("cs-next-image");
  nextImg.src = nextStudy.image;
  nextImg.alt = nextStudy.title;

  const prevLink = document.getElementById("cs-prev-link");
  prevLink.href = `/work/${prevStudy.slug}`;
  prevLink.textContent = `← Previous: ${prevStudy.title.split(" — ")[0]}`;
}

function setupScrollTracking() {
  const bar = document.getElementById("dr-progress");
  const tocLinks = [...document.querySelectorAll(".dr-toc-link")];
  const sections = [...document.querySelectorAll("[data-toc-section]")];

  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
    if (bar) bar.style.transform = `scaleX(${ratio})`;
  };

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.dataset.tocSection;
            tocLinks.forEach((link) => {
              link.classList.toggle("is-active", link.dataset.section === id);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
}

function setupMobileDrawer() {
  const btn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (!btn || !drawer) return;

  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!expanded));
    drawer.hidden = expanded;
  });

  drawer.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      btn.setAttribute("aria-expanded", "false");
      drawer.hidden = true;
    }
  });
}

renderCaseStudy();
setupScrollTracking();
setupMobileDrawer();
