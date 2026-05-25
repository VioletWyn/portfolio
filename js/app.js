"use strict";

const VIEWS = {
  home: { title: "" },
  overview: { title: "" },
  contact: { title: "CONTACT" },
  portfolio: { title: "PORTFOLIO" },
};

const ROUTE = {
  category: "category/",
  project: "project/",
};

const DEFAULT_CATEGORY_LAYOUT = { useScrollLayout: false, useImageGrid: false };

const headerTitle = document.getElementById("header-title");
const menuBtn = document.getElementById("menu-btn");
const portfolioMenu = document.getElementById("portfolio-menu");
const novelsTrack = document.getElementById("novels-track");
const views = document.querySelectorAll(".view[data-view]");
const overviewHero = document.getElementById("overview-hero");
const overviewScroll = document.getElementById("overview-scroll");
const mediaLightbox = document.getElementById("media-lightbox");

const projectCategoryIndex = buildProjectCategoryIndex();

let activeView = "home";
let portfolioOpen = false;
let revealObserver = null;

function buildProjectCategoryIndex() {
  const index = {};
  for (const [catId, cat] of Object.entries(CATEGORIES)) {
    for (const childId of cat.children || []) {
      index[childId] = catId;
    }
  }
  return index;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeCssUrl(url) {
  return `'${String(url).replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
}

function categoryLayout(categoryId) {
  return CATEGORY_LAYOUT[categoryId] || DEFAULT_CATEGORY_LAYOUT;
}

function scrollActiveViewToTop() {
  const behavior = "scrollBehavior" in document.documentElement.style ? "instant" : "auto";
  window.scrollTo({ top: 0, behavior });
}

function setHeader(title) {
  const hasTitle = Boolean(title);
  document.body.classList.toggle("nav-header", hasTitle);

  if (hasTitle) {
    headerTitle.textContent = title;
    headerTitle.classList.remove("header-title--empty");
    headerTitle.removeAttribute("aria-hidden");
  } else {
    headerTitle.textContent = "";
    headerTitle.classList.add("header-title--empty");
    headerTitle.setAttribute("aria-hidden", "true");
  }
}

function openPortfolioMenu() {
  portfolioOpen = true;
  document.body.classList.add("menu-open");
  portfolioMenu.classList.add("is-open");
  portfolioMenu.setAttribute("aria-hidden", "false");
  menuBtn.setAttribute("aria-expanded", "true");
  menuBtn.setAttribute("aria-label", "Close portfolio");
  setHeader(VIEWS.portfolio.title);
  novelsTrack.scrollLeft = 0;
}

function closePortfolioMenu() {
  portfolioOpen = false;
  portfolioMenu.classList.remove("is-open");
  portfolioMenu.setAttribute("aria-hidden", "true");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.setAttribute("aria-label", "Open portfolio");
  document.body.classList.remove("menu-open");
  if (activeView === "overview") {
    setHeader(overviewHero.dataset.headerTitle || "");
  } else {
    setHeader(VIEWS[activeView]?.title || "");
  }
}

function activateView(viewId) {
  activeView = viewId;
  views.forEach((el) => {
    el.classList.toggle("is-active", el.dataset.view === viewId);
  });
  document.body.classList.toggle("is-home", viewId === "home");
}

function updateHash(hash) {
  if (history.replaceState) {
    history.replaceState(null, "", hash || window.location.pathname);
  } else {
    location.hash = hash;
  }
}

function showView(viewId, options = {}) {
  if (viewId !== "overview") {
    document.body.classList.remove("is-project-detail");
  }
  activateView(viewId);
  closePortfolioMenu();

  const header =
    options.header !== undefined ? options.header : VIEWS[viewId]?.title || "";
  setHeader(header);

  if (!options.skipHash) {
    const hash = options.hash !== undefined ? options.hash : viewId === "home" ? "" : viewId;
    updateHash(hash ? `#${hash}` : "");
  }

  if (viewId !== "home") {
    scrollActiveViewToTop();
  }

  requestAnimationFrame(initReveal);
}

function categoryForProject(projectId) {
  return projectCategoryIndex[projectId] || null;
}

function toRomanUpper(n) {
  const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
  return numerals[n - 1] || String(n);
}

function renderMediaImage(block, options = {}) {
  const alt = escapeHtml(block.alt || "");
  const src = escapeHtml(block.src);
  if (options.enlargeable) {
    const label = escapeHtml(block.alt || "image");
    return `<button type="button" class="content-media-enlarge" data-lightbox-src="${src}" data-lightbox-alt="${alt}" aria-label="View larger: ${label}">
      <img src="${src}" alt="${alt}" loading="lazy" draggable="false" />
    </button>`;
  }
  return `<img src="${src}" alt="${alt}" loading="lazy" />`;
}

function renderImageGrid(images) {
  const chunks = [];
  for (let i = 0; i < images.length; i += 4) {
    chunks.push(images.slice(i, i + 4));
  }
  return chunks
    .map((chunk) => {
      const cols = chunk.length;
      return `<div class="content-block content-block--media-grid content-media-grid content-media-grid--${cols}" data-reveal>
    ${chunk
      .map(
        (block) =>
          `<figure class="content-media-grid__item">${renderMediaImage(block, { enlargeable: true })}</figure>`
      )
      .join("")}
  </div>`;
    })
    .join("");
}

function renderBlock(block) {
  switch (block.type) {
    case "text":
      return `<div class="content-block content-block--text" data-reveal><p>${escapeHtml(block.text)}</p></div>`;
    case "bullets":
      return `<div class="content-block content-block--bullets" data-reveal><ul>${block.items
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join("")}</ul></div>`;
    case "image":
      return `<figure class="content-block content-block--media" data-reveal>${renderMediaImage(block)}</figure>`;
    case "video":
      return `<figure class="content-block content-block--media" data-reveal>
        <video controls preload="metadata" ${block.poster ? `poster="${escapeHtml(block.poster)}"` : ""}>
          <source src="${escapeHtml(block.src)}" />
        </video>
      </figure>`;
    case "youtube": {
      const videoId = block.id || "";
      if (!videoId) return "";
      const title = escapeHtml(block.title || "Project video");
      return `<figure class="content-block content-block--media content-block--youtube" data-reveal>
        <div class="youtube-embed">
          <iframe
            src="https://www.youtube-nocookie.com/embed/${escapeHtml(videoId)}"
            title="${title}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
          ></iframe>
        </div>
      </figure>`;
    }
    case "link":
      return `<div class="content-block content-block--link" data-reveal>
        <a class="content-link" href="${escapeHtml(block.href)}" data-route="${escapeHtml(block.href.replace(/^#/, ""))}">${escapeHtml(block.label)}</a>
      </div>`;
    default:
      return "";
  }
}

function renderBlocks(blocks, options = {}) {
  if (!blocks?.length) return "";
  const useImageGrid = options.imageGrid;
  const parts = [];
  let imageRun = [];

  function flushImages() {
    if (!imageRun.length) return;
    if (useImageGrid) {
      parts.push(renderImageGrid(imageRun));
    } else {
      imageRun.forEach((block) => parts.push(renderBlock(block)));
    }
    imageRun = [];
  }

  for (const block of blocks) {
    if (block.type === "image" && useImageGrid) {
      imageRun.push(block);
    } else {
      flushImages();
      parts.push(renderBlock(block));
    }
  }
  flushImages();
  return parts.join("");
}

function renderSections(sections, options = {}) {
  return sections
    .map(
      (phase) => `
    <article class="process-phase is-expanded" data-phase="${escapeHtml(phase.id)}">
      <div class="phase-header phase-header--static">
        <div class="phase-heading">
          <h3 class="phase-title">${phase.roman ? `${escapeHtml(phase.roman)}. ` : ""}${escapeHtml(phase.title)}</h3>
          ${phase.status ? `<p class="phase-status">${escapeHtml(phase.status)}</p>` : ""}
        </div>
      </div>
      <div class="phase-body">
        ${renderBlocks(phase.blocks, options)}
      </div>
    </article>
  `
    )
    .join("");
}

function renderOverviewHero({ label, title, intro, backHref, backLabel }) {
  const back =
    backHref && backLabel
      ? `<a class="overview-back" href="${escapeHtml(backHref)}" data-route="${escapeHtml(backHref.replace(/^#/, ""))}">${escapeHtml(backLabel)}</a>`
      : "";
  overviewHero.innerHTML = `
    ${back}
    ${label ? `<p class="small">${escapeHtml(label)}</p>` : ""}
    <h2 class="display">${escapeHtml(title)}</h2>
    ${intro ? `<p class="overview-intro" data-reveal>${escapeHtml(intro)}</p>` : ""}
  `;
  overviewHero.dataset.headerTitle = title;
}

function categoryPreviewBlocks(project) {
  const blocks = [];
  if (project.cover) {
    blocks.push({
      type: "image",
      src: project.cover,
      alt: project.coverAlt || `${project.title} cover`,
    });
  }
  if (project.youtube) {
    blocks.push({
      type: "youtube",
      id: project.youtube,
      title: `${project.title} gameplay`,
    });
  }
  if (project.summary) {
    blocks.push({ type: "text", text: project.summary });
  }
  return blocks;
}

function sectionsForCategory(categoryId) {
  const cat = CATEGORIES[categoryId];
  if (!cat) return [];
  if (cat.sections) return cat.sections;
  return (cat.children || [])
    .map((childId, i) => {
      const p = PORTFOLIO[childId];
      if (!p) return null;
      return {
        id: childId,
        roman: toRomanUpper(i + 1),
        title: p.title,
        status: p.meta || "",
        blocks: [
          ...categoryPreviewBlocks(p),
          { type: "link", label: "View project", href: `#project/${childId}` },
        ],
      };
    })
    .filter(Boolean);
}

function showCategory(categoryId) {
  const cat = CATEGORIES[categoryId];
  if (!cat) {
    showView("home");
    return;
  }

  renderOverviewHero({
    title: cat.title,
    intro: cat.intro,
    backHref: "#portfolio",
    backLabel: "← All sections",
  });
  overviewScroll.innerHTML = renderSections(sectionsForCategory(categoryId));

  document.body.classList.remove("is-project-detail");
  showView("overview", {
    header: cat.title,
    hash: `category/${categoryId}`,
  });
}

function showProject(projectId) {
  const project = PORTFOLIO[projectId];
  if (!project) {
    showView("home");
    return;
  }

  const catId = categoryForProject(projectId);
  const cat = catId ? CATEGORIES[catId] : null;
  const { useScrollLayout, useImageGrid } = categoryLayout(catId);

  const heroIntro = project.intro || (useScrollLayout ? project.summary || "" : "");
  const showLabel = !heroIntro && !useScrollLayout;

  renderOverviewHero({
    label: showLabel ? project.label || cat?.label || "Project" : "",
    title: project.title,
    intro: heroIntro,
    backHref: catId ? `#category/${catId}` : "#portfolio",
    backLabel: cat ? `← ${cat.title}` : "← All sections",
  });
  overviewScroll.innerHTML = renderSections(project.sections || [], { imageGrid: useImageGrid });

  document.body.classList.toggle("is-project-detail", useImageGrid);
  showView("overview", {
    header: project.title,
    hash: `project/${projectId}`,
  });
}

function navigateRoute(route) {
  const normalized = decodeURIComponent(route || "").trim().toLowerCase();

  if (!normalized || normalized === "home") {
    showView("home");
    return;
  }
  if (normalized === "portfolio" || normalized === "projects") {
    showView("home", { hash: "portfolio" });
    openPortfolioMenu();
    return;
  }
  if (normalized === "contact") {
    showView("contact");
    return;
  }
  if (normalized.startsWith(ROUTE.category)) {
    showCategory(normalized.slice(ROUTE.category.length));
    return;
  }
  if (normalized.startsWith(ROUTE.project)) {
    const projectId = normalized.slice(ROUTE.project.length);
    if (DESIGN_SECTION_IDS.has(projectId)) {
      showCategory("game-design");
      return;
    }
    showProject(projectId);
    return;
  }
  showView("home");
}

function parseRoute() {
  const hash = (location.hash || "").replace(/^#/, "");
  navigateRoute(hash || "home");
}

function renderNovels() {
  if (!novelsTrack) return;

  novelsTrack.innerHTML = NOVELS.map((novel) => {
    const href = novel.href || "#";
    const route = href.replace(/^#/, "");
    const previewStyle = novel.preview
      ? ` style="background-image:url(${escapeCssUrl(novel.preview)})"`
      : "";

    return `
      <a
        class="novel novel--internal"
        role="listitem"
        href="${escapeHtml(href)}"
        data-route="${escapeHtml(route)}"
      >
        <div class="novel__overlay" aria-hidden="true"></div>
        <div class="novel__cover"${previewStyle} aria-hidden="true"></div>
        <h3 class="novel__title">
          <span class="novel__name">${escapeHtml(novel.title)}</span>
        </h3>
        <div class="novel__spine">
          <span class="novel__roman">${escapeHtml(novel.roman)}</span>
          <span class="novel__cta">
            <span class="novel__cta-text">${escapeHtml(novel.cta)}</span>
            <span class="novel__cta-line" aria-hidden="true"></span>
          </span>
        </div>
      </a>
    `;
  }).join("");
}

function openMediaLightbox(src, alt) {
  if (!mediaLightbox) return;
  const img = mediaLightbox.querySelector(".media-lightbox__img");
  img.src = src;
  img.alt = alt;
  mediaLightbox.hidden = false;
  mediaLightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  mediaLightbox.querySelector(".media-lightbox__close")?.focus();
}

function closeMediaLightbox() {
  if (!mediaLightbox || mediaLightbox.hidden) return;
  mediaLightbox.hidden = true;
  mediaLightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
  const img = mediaLightbox.querySelector(".media-lightbox__img");
  img.removeAttribute("src");
  img.alt = "";
}

function initDocumentClickHandlers() {
  document.addEventListener("click", (e) => {
    const lightboxTrigger = e.target.closest("[data-lightbox-src]");
    if (lightboxTrigger) {
      e.preventDefault();
      openMediaLightbox(
        lightboxTrigger.dataset.lightboxSrc,
        lightboxTrigger.dataset.lightboxAlt || ""
      );
      return;
    }
    if (e.target.closest(".media-lightbox__backdrop, .media-lightbox__close")) {
      closeMediaLightbox();
      return;
    }

    const routeEl = e.target.closest("[data-route]");
    if (routeEl?.dataset.route) {
      e.preventDefault();
      navigateRoute(routeEl.dataset.route);
    }
  });
}

function initReveal() {
  const active = document.querySelector(".view.is-active");
  if (!active) return;

  if (revealObserver) {
    revealObserver.disconnect();
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  active.querySelectorAll("[data-reveal]").forEach((el) => {
    el.classList.remove("is-visible");
    revealObserver.observe(el);
  });
}

function onPortfolioWheel(e) {
  if (!portfolioOpen || !novelsTrack) return;
  e.preventDefault();
  novelsTrack.scrollLeft += e.deltaY + e.deltaX;
}

if (menuBtn && portfolioMenu) {
  menuBtn.addEventListener("click", () => {
    if (portfolioOpen) closePortfolioMenu();
    else openPortfolioMenu();
  });

  portfolioMenu.addEventListener("wheel", onPortfolioWheel, { passive: false });
}

document.querySelectorAll("[data-open-portfolio]").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    openPortfolioMenu();
  });
});

document.querySelectorAll("[data-nav]").forEach((el) => {
  el.addEventListener("click", (e) => {
    const view = el.dataset.nav;
    if (!view) return;
    e.preventDefault();
    navigateRoute(view);
  });
});

window.addEventListener("hashchange", parseRoute);
window.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (mediaLightbox && !mediaLightbox.hidden) {
    closeMediaLightbox();
    return;
  }
  if (portfolioOpen) closePortfolioMenu();
});

initDocumentClickHandlers();
renderNovels();
parseRoute();
