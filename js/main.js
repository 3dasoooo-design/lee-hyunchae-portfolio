/**
 * 2026 PROJECT ARCHIVE — Main Application Script
 * Handles shared UI state, SVG visual generation, and page-specific rendering.
 */

(function () {
  "use strict";

  const SITE = window.SITE_CONFIG || {};
  const PROJECTS = Array.isArray(window.PROJECTS_DATA) ? window.PROJECTS_DATA : [];

  /* ------------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    let toast = document.getElementById("site-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "site-toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Project Artwork SVG Generator (Zero external broken image dependencies)
     ------------------------------------------------------------------------ */
  function createProjectVisual(project, variant = 0) {
    const [dark, accent, light] = project.palette || ["#111111", "#111111", "#F5F5F5"];
    const bg = variant === 1 ? dark : light;
    const fg = variant === 1 ? light : dark;
    const uid = `${escapeHtml(project.id)}-${variant}`;

    let shapeMarkup = "";
    switch (project.pattern) {
      case "grid-orbit":
        shapeMarkup =
          variant === 2
            ? `<rect x="70" y="55" width="210" height="290" fill="none" stroke="${fg}" stroke-width="2" opacity="0.25"/>
               <rect x="310" y="55" width="420" height="135" fill="${accent}" opacity="0.9"/>
               <rect x="310" y="210" width="200" height="135" fill="${fg}" opacity="0.12"/>
               <rect x="530" y="210" width="200" height="135" fill="none" stroke="${fg}" stroke-width="2" opacity="0.35"/>`
            : `<rect x="255" y="80" width="290" height="290" fill="none" stroke="${fg}" stroke-width="1.5" opacity="0.25"/>
               <rect x="305" y="130" width="190" height="190" fill="none" stroke="${accent}" stroke-width="2.5"/>
               <rect x="477" y="207" width="36" height="36" fill="${accent}"/>
               <line x1="120" y1="225" x2="680" y2="225" stroke="${fg}" stroke-width="1" stroke-dasharray="6 6" opacity="0.3"/>
               <line x1="400" y1="45" x2="400" y2="405" stroke="${fg}" stroke-width="1" stroke-dasharray="6 6" opacity="0.3"/>`;
        break;

      case "transit-lines":
        shapeMarkup =
          variant === 2
            ? `<rect x="140" y="70" width="520" height="310" fill="${fg}" opacity="0.08" stroke="${fg}" stroke-width="1.5"/>
               <line x1="200" y1="150" x2="600" y2="150" stroke="${accent}" stroke-width="8"/>
               <rect x="226" y="136" width="28" height="28" fill="${bg}" stroke="${accent}" stroke-width="5"/>
               <rect x="406" y="136" width="28" height="28" fill="${accent}"/>
               <rect x="546" y="136" width="28" height="28" fill="${bg}" stroke="${fg}" stroke-width="4"/>
               <rect x="200" y="210" width="240" height="22" fill="${fg}" opacity="0.22"/>
               <rect x="200" y="252" width="160" height="16" fill="${fg}" opacity="0.14"/>`
            : `<polyline points="90,320 250,320 330,120 510,120 590,260 710,140" fill="none" stroke="${accent}" stroke-width="8"/>
               <line x1="90" y1="230" x2="710" y2="230" stroke="${fg}" stroke-width="2" stroke-dasharray="8 8" opacity="0.3"/>
               <rect x="404" y="104" width="32" height="32" fill="${bg}" stroke="${accent}" stroke-width="6"/>
               <rect x="244" y="219" width="22" height="22" fill="${fg}"/>
               <rect x="574" y="204" width="22" height="22" fill="${fg}"/>`;
        break;

      case "type-specimen":
        shapeMarkup =
          variant === 2
            ? `<text x="110" y="275" font-family="Plus Jakarta Sans, sans-serif" font-size="190" font-weight="800" fill="${fg}" opacity="0.9">Aa</text>
               <line x1="95" y1="130" x2="705" y2="130" stroke="${accent}" stroke-width="2"/>
               <line x1="95" y1="275" x2="705" y2="275" stroke="${accent}" stroke-width="2"/>
               <rect x="470" y="150" width="210" height="105" fill="${accent}" opacity="0.18"/>
               <text x="495" y="212" font-family="JetBrains Mono, monospace" font-size="24" fill="${accent}">wght 800</text>`
            : `<text x="90" y="290" font-family="Plus Jakarta Sans, sans-serif" font-size="220" font-weight="800" letter-spacing="-8" fill="${fg}">26</text>
               <rect x="519" y="84" width="152" height="152" fill="${accent}"/>
               <text x="595" y="170" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="24" font-weight="600" fill="${light}">DETAIL</text>
               <line x1="90" y1="335" x2="710" y2="335" stroke="${fg}" stroke-width="1.5" opacity="0.28"/>`;
        break;

      case "sound-waves":
        shapeMarkup = `
          <rect x="235" y="60" width="330" height="330" fill="none" stroke="${fg}" stroke-width="1.2" opacity="0.16"/>
          <rect x="275" y="100" width="250" height="250" fill="none" stroke="${accent}" stroke-width="2" opacity="0.55"/>
          <rect x="315" y="140" width="170" height="170" fill="none" stroke="${accent}" stroke-width="3" opacity="0.85"/>
          <rect x="366" y="191" width="68" height="68" fill="${accent}"/>
          <polyline points="120,225 190,165 260,225 330,285 400,225 470,165 540,225 610,285 680,225" fill="none" stroke="${fg}" stroke-width="2" opacity="0.45"/>
        `;
        break;

      case "trace-blocks":
        shapeMarkup = `
          <rect x="115" y="100" width="175" height="250" fill="${fg}" opacity="0.08" stroke="${fg}" stroke-width="1.5"/>
          <rect x="312" y="100" width="175" height="250" fill="${accent}" opacity="0.9"/>
          <rect x="510" y="100" width="175" height="250" fill="none" stroke="${fg}" stroke-width="2" opacity="0.35"/>
          <rect x="145" y="260" width="115" height="16" fill="${accent}"/>
          <rect x="364" y="164" width="72" height="72" fill="${light}" opacity="0.9"/>
        `;
        break;

      default: // editorial-fold
        shapeMarkup = `
          <rect x="140" y="65" width="260" height="320" fill="${fg}" opacity="0.07" stroke="${fg}" stroke-width="1.5"/>
          <rect x="400" y="65" width="260" height="320" fill="${fg}" opacity="0.14" stroke="${fg}" stroke-width="1.5"/>
          <line x1="400" y1="50" x2="400" y2="400" stroke="${accent}" stroke-width="3"/>
          <rect x="175" y="110" width="180" height="22" fill="${fg}" opacity="0.75"/>
          <rect x="175" y="148" width="140" height="10" fill="${fg}" opacity="0.3"/>
          <rect x="474" y="169" width="112" height="112" fill="${accent}"/>
        `;
        break;
    }

    return `
      <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(project.title)} preview">
        <defs>
          <pattern id="grid-${uid}" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="${fg}" stroke-width="0.6" opacity="0.1"/>
          </pattern>
        </defs>
        <rect width="800" height="450" fill="${bg}"/>
        <rect width="800" height="450" fill="url(#grid-${uid})"/>
        ${shapeMarkup}
        <text x="36" y="416" font-family="JetBrains Mono, monospace" font-size="14" fill="${fg}" opacity="0.55">
          ${escapeHtml(project.number)} // ${escapeHtml(project.categoryLabel.toUpperCase())}
        </text>
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     Shared UI: Brand Hydration, Navigation, Theme, Scroll Reveal
     ------------------------------------------------------------------------ */
  function hydrateSiteMeta() {
    document.querySelectorAll("[data-site-brand]").forEach((el) => {
      el.textContent = SITE.brandName || "STUDIO ARCHIVE";
    });
    document.querySelectorAll("[data-site-major]").forEach((el) => {
      el.textContent = SITE.majorField || "[전공/브랜드명]";
    });
    document.querySelectorAll("[data-site-year]").forEach((el) => {
      el.textContent = SITE.copyrightYear || "2026";
    });
    document.querySelectorAll("[data-site-email]").forEach((el) => {
      el.textContent = SITE.email || "hello@archive2026.studio";
      if (el.tagName === "A") {
        el.setAttribute("href", `mailto:${SITE.email || "hello@archive2026.studio"}`);
      }
    });
  }

  function initTheme() {
    const storageKey = "archive-2026-theme";
    const saved = localStorage.getItem(storageKey);
    if (saved === "dark" || saved === "light") {
      document.documentElement.setAttribute("data-theme", saved);
    }

    const updateButtons = () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
        btn.textContent = isDark ? "LIGHT" : "DARK";
        btn.setAttribute("aria-label", isDark ? "라이트 모드로 전환" : "다크 모드로 전환");
      });
    };

    updateButtons();

    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem(storageKey, next);
        updateButtons();
      });
    });
  }

  function initMobileMenu() {
    const toggleBtn = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggleBtn || !drawer) return;

    const closeDrawer = () => {
      drawer.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.textContent = "MENU";
    };

    toggleBtn.addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      toggleBtn.textContent = isOpen ? "CLOSE" : "MENU";
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  function initActiveNav() {
    const page = document.body.dataset.page;
    const navTarget = page === "project" ? "projects" : page;
    document.querySelectorAll("[data-nav]").forEach((link) => {
      if (link.dataset.nav === navTarget) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function initReveal() {
    const nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;

    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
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

    nodes.forEach((node) => observer.observe(node));
  }

  /* ------------------------------------------------------------------------
     Shared Card Renderer
     ------------------------------------------------------------------------ */
  function renderProjectCard(project) {
    const mediaHtml = project.thumbnail
      ? `<img src="${escapeHtml(project.thumbnail)}" alt="${escapeHtml(project.title)}" loading="lazy" />`
      : createProjectVisual(project, 0);

    return `
      <a class="project-card reveal is-visible" href="project.html?id=${encodeURIComponent(project.id)}">
        <div class="project-thumb">
          ${mediaHtml}
          <span class="project-index-badge">${escapeHtml(project.number)}</span>
        </div>
        <div class="project-body">
          <div class="project-meta-top">
            <span class="tag tag-accent">${escapeHtml(project.categoryLabel)}</span>
            <span class="mono" style="font-size:0.78rem; color:var(--ink-faint);">${escapeHtml(project.year)}</span>
          </div>
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-summary">${escapeHtml(project.summary)}</p>
          <div class="project-footer">
            <span>${escapeHtml(project.role)}</span>
            <span class="project-arrow" aria-hidden="true">View Case →</span>
          </div>
        </div>
      </a>
    `;
  }

  /* ------------------------------------------------------------------------
     Page: index.html (Main)
     ------------------------------------------------------------------------ */
  function renderHomePage() {
    const statCount = document.getElementById("stat-total-projects");
    if (statCount) {
      statCount.textContent = `${String(PROJECTS.length).padStart(2, "0")} Works`;
    }

    const featuredContainer = document.getElementById("featured-projects-grid");
    if (featuredContainer) {
      const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);
      featuredContainer.classList.toggle("is-two-col", featured.length === 2);
      featuredContainer.innerHTML = featured.map(renderProjectCard).join("");
    }

    const disciplinesContainer = document.getElementById("disciplines-grid");
    if (disciplinesContainer && Array.isArray(SITE.disciplines)) {
      disciplinesContainer.innerHTML = SITE.disciplines
        .map(
          (item) => `
          <article class="discipline-card reveal">
            <p class="discipline-num">${escapeHtml(item.num)}</p>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.desc)}</p>
          </article>
        `
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Page: projects.html (Catalog / Archive)
     ------------------------------------------------------------------------ */
  function renderProjectsPage() {
    const container = document.getElementById("projects-archive-container");
    const countLabel = document.getElementById("projects-result-count");
    const searchInput = document.getElementById("project-search");
    const sortSelect = document.getElementById("project-sort");
    const filterButtons = document.querySelectorAll("[data-filter]");
    const viewButtons = document.querySelectorAll("[data-view-mode]");

    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const state = {
      category: params.get("category") || "all",
      query: "",
      sort: "number",
      view: "grid"
    };

    const syncFilterUI = () => {
      filterButtons.forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.filter === state.category);
      });
      viewButtons.forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.viewMode === state.view);
      });
    };

    const applyAndRender = () => {
      const q = state.query.trim().toLowerCase();
      let filtered = PROJECTS.filter((p) => {
        const matchCat = state.category === "all" || p.category === state.category;
        if (!matchCat) return false;
        if (!q) return true;
        const haystack = [p.title, p.subtitle, p.summary, p.categoryLabel, ...(p.tools || [])]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      });

      filtered = [...filtered].sort((a, b) => {
        if (state.sort === "newest") {
          return b.year - a.year || Number(a.number) - Number(b.number);
        }
        return Number(a.number) - Number(b.number);
      });

      if (countLabel) {
        countLabel.textContent = `Showing ${filtered.length} of ${PROJECTS.length} archived works`;
      }

      if (filtered.length === 0) {
        container.className = "";
        container.innerHTML = `
          <div class="empty-state">
            <h3 style="margin-bottom:8px;">조건에 맞는 프로젝트가 없습니다</h3>
            <p style="color:var(--ink-muted); margin-bottom:20px;">다른 카테고리나 검색어로 다시 탐색해 보세요.</p>
            <button type="button" class="btn btn-secondary" id="reset-filters-btn">필터 초기화</button>
          </div>
        `;
        const resetBtn = document.getElementById("reset-filters-btn");
        if (resetBtn) {
          resetBtn.addEventListener("click", () => {
            state.category = "all";
            state.query = "";
            if (searchInput) searchInput.value = "";
            syncFilterUI();
            applyAndRender();
          });
        }
        return;
      }

      if (state.view === "list") {
        container.className = "projects-list-view";
        container.innerHTML = filtered
          .map(
            (p) => `
            <a class="project-list-row" href="project.html?id=${encodeURIComponent(p.id)}">
              <span class="mono" style="color:var(--accent); font-weight:600;">${escapeHtml(p.number)}</span>
              <div>
                <div class="row-title">${escapeHtml(p.title)}</div>
                <div class="row-sub">${escapeHtml(p.subtitle)}</div>
              </div>
              <span class="row-cat"><span class="tag">${escapeHtml(p.categoryLabel)}</span></span>
              <span class="row-year mono" style="color:var(--ink-muted);">${escapeHtml(p.year)}</span>
              <span class="mono" aria-hidden="true">→</span>
            </a>
          `
          )
          .join("");
      } else {
        container.className = "projects-grid";
        container.innerHTML = filtered.map(renderProjectCard).join("");
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.filter || "all";
        syncFilterUI();
        applyAndRender();
      });
    });

    viewButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.viewMode || "grid";
        syncFilterUI();
        applyAndRender();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.query = e.target.value;
        applyAndRender();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        state.sort = e.target.value;
        applyAndRender();
      });
    }

    syncFilterUI();
    applyAndRender();
  }

  /* ------------------------------------------------------------------------
     Page: project.html (Single Project Detail)
     ------------------------------------------------------------------------ */
  function renderProjectDetailPage() {
    const root = document.getElementById("project-detail-root");
    if (!root || !PROJECTS.length) return;

    const params = new URLSearchParams(window.location.search);
    const requestedId = params.get("id");
    const index = requestedId
      ? PROJECTS.findIndex((p) => p.id === requestedId)
      : 0;

    if (requestedId && index === -1) {
      root.innerHTML = `
        <div class="container section">
          <div class="empty-state">
            <p class="eyebrow">404 // NOT FOUND</p>
            <h1 style="margin-bottom:12px;">요청하신 프로젝트를 찾을 수 없습니다</h1>
            <p style="color:var(--ink-muted); margin-bottom:24px;">아카이브 목록으로 돌아가 다른 작업을 확인해 보세요.</p>
            <a href="projects.html" class="btn btn-primary">전체 프로젝트 보기</a>
          </div>
        </div>
      `;
      return;
    }

    const project = PROJECTS[index];
    const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
    const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

    document.title = `${project.title} | ${SITE.archiveTitle || "2026 PROJECT ARCHIVE"}`;

    const toolsMarkup = (project.tools || [])
      .map((tool) => `<span class="tag">${escapeHtml(tool)}</span>`)
      .join("");

    const deliverablesMarkup = (project.deliverables || [])
      .map((item) => `<li style="padding:8px 0; border-bottom:1px solid var(--border);">${escapeHtml(item)}</li>`)
      .join("");

    const metricsMarkup = (project.metrics || [])
      .map(
        (m) => `
        <div class="metric-card">
          <div class="metric-value">${escapeHtml(m.value)}</div>
          <div class="metric-label">${escapeHtml(m.label)}</div>
        </div>
      `
      )
      .join("");

    const captions = project.galleryCaptions || [
      "핵심 시스템 화면 및 아키텍처 구성",
      "디테일 컴포넌트 및 반응형 적용 사례"
    ];

    const heroMediaHtml = project.heroImage
      ? `<img src="${escapeHtml(project.heroImage)}" alt="${escapeHtml(project.title)}" />`
      : createProjectVisual(project, 0);

    const galleryMarkup = Array.isArray(project.gallery) && project.gallery.length
      ? project.gallery
          .map(
            (item, idx) => `
            <figure class="gallery-item" style="margin:0;">
              <div class="gallery-frame ${item.fit === "page" ? "gallery-frame--page" : ""}">
                <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption)}" loading="lazy" ${item.fit ? `data-fit="${escapeHtml(item.fit)}"` : ""} />
              </div>
              <figcaption class="gallery-caption">${item.fit === "page" ? `Page ${String(idx + 1).padStart(2, "0")} / ${String(project.gallery.length).padStart(2, "0")}` : `Fig ${String(idx + 1).padStart(2, "0")}`}. ${escapeHtml(item.caption)}</figcaption>
            </figure>
          `
          )
          .join("")
      : `
        <figure class="gallery-item" style="margin:0;">
          <div class="gallery-frame">${createProjectVisual(project, 1)}</div>
          <figcaption class="gallery-caption">Fig 01. ${escapeHtml(captions[0])}</figcaption>
        </figure>
        <figure class="gallery-item" style="margin:0;">
          <div class="gallery-frame">${createProjectVisual(project, 2)}</div>
          <figcaption class="gallery-caption">Fig 02. ${escapeHtml(captions[1] || captions[0])}</figcaption>
        </figure>
      `;

    const spacesMarkup = Array.isArray(project.spaces) && project.spaces.length
      ? `
        <div class="spaces-section">
          <div style="margin-bottom:24px;">
            <p class="eyebrow">SPATIAL INTERVENTION</p>
            <h2 class="section-title" style="font-size:1.65rem;">공간별 개선 및 가구·소품 구성</h2>
          </div>
          <div class="spaces-grid">
            ${project.spaces
              .map(
                (sp) => `
                <article class="space-card">
                  <div class="space-card-head">
                    <h3>${escapeHtml(sp.zone)}</h3>
                    <span class="tag tag-accent">${escapeHtml(sp.stage)}</span>
                  </div>
                  <p>${escapeHtml(sp.desc)}</p>
                  <div class="space-items">
                    ${(sp.items || []).map((it) => `<span class="tag">${escapeHtml(it)}</span>`).join("")}
                  </div>
                </article>
              `
              )
              .join("")}
          </div>
        </div>
      `
      : "";

    root.innerHTML = `
      <section class="detail-hero">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="index.html">Home</a>
            <span>/</span>
            <a href="projects.html">Projects</a>
            <span>/</span>
            <span>${escapeHtml(project.number)}</span>
          </nav>

          <div style="display:flex; flex-wrap:wrap; gap:10px; margin-bottom:18px;">
            <span class="tag tag-accent">${escapeHtml(project.categoryLabel)}</span>
            <span class="tag">${escapeHtml(project.year)}</span>
          </div>

          <h1 class="detail-title">${escapeHtml(project.title)}</h1>
          <p class="detail-subtitle">${escapeHtml(project.subtitle)}</p>

          <div class="detail-spec-grid">
            <div>
              <div class="spec-label">Role</div>
              <div class="spec-value">${escapeHtml(project.role)}</div>
            </div>
            <div>
              <div class="spec-label">Client / Context</div>
              <div class="spec-value">${escapeHtml(project.client)}</div>
            </div>
            <div>
              <div class="spec-label">Timeline</div>
              <div class="spec-value">${escapeHtml(project.duration)}</div>
            </div>
            <div>
              <div class="spec-label">Archive No.</div>
              <div class="spec-value mono">${escapeHtml(project.number)} / ${escapeHtml(project.year)}</div>
            </div>
          </div>

          <div class="detail-showcase">
            ${heroMediaHtml}
          </div>

          <div class="case-study-grid">
            <aside>
              <p class="eyebrow">SPECIFICATIONS</p>
              <h2 style="font-size:1.15rem; margin-bottom:14px;">Stack &amp; Tools</h2>
              <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:32px;">
                ${toolsMarkup}
              </div>

              <h2 style="font-size:1.15rem; margin-bottom:10px;">Deliverables</h2>
              <ul style="font-size:0.92rem; color:var(--ink-muted);">
                ${deliverablesMarkup}
              </ul>
            </aside>

            <div>
              <div class="case-block">
                <p class="eyebrow">01 / OVERVIEW</p>
                <h2>프로젝트 개요</h2>
                <p>${escapeHtml(project.overview)}</p>
              </div>
              <div class="case-block">
                <p class="eyebrow">02 / CHALLENGE</p>
                <h2>해결하고자 한 문제</h2>
                <p>${escapeHtml(project.challenge)}</p>
              </div>
              <div class="case-block">
                <p class="eyebrow">03 / SOLUTION</p>
                <h2>설계 및 구현 방향</h2>
                <p>${escapeHtml(project.solution)}</p>
              </div>
            </div>
          </div>

          <div class="metrics-grid">
            ${metricsMarkup}
          </div>

          ${spacesMarkup}

          <div class="gallery-grid">
            ${galleryMarkup}
          </div>

          <nav class="project-pager" aria-label="프로젝트 이동">
            <a class="pager-card" href="project.html?id=${encodeURIComponent(prevProject.id)}">
              <span class="mono" style="font-size:0.75rem; color:var(--ink-faint);">← PREVIOUS WORK</span>
              <strong>${escapeHtml(prevProject.number)} · ${escapeHtml(prevProject.title)}</strong>
            </a>
            <a class="pager-card is-next" href="project.html?id=${encodeURIComponent(nextProject.id)}">
              <span class="mono" style="font-size:0.75rem; color:var(--ink-faint);">NEXT WORK →</span>
              <strong>${escapeHtml(nextProject.number)} · ${escapeHtml(nextProject.title)}</strong>
            </a>
          </nav>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     Page: about.html (Profile, Timeline, Contact)
     ------------------------------------------------------------------------ */
  function renderAboutPage() {
    const timelineEl = document.getElementById("about-timeline");
    if (timelineEl && Array.isArray(SITE.timeline)) {
      timelineEl.innerHTML = SITE.timeline
        .map(
          (item) => `
          <div class="timeline-item">
            <div class="timeline-year">${escapeHtml(item.period)}</div>
            <div>
              <div class="timeline-role">${escapeHtml(item.role)}</div>
              <div class="timeline-org">${escapeHtml(item.org)}</div>
            </div>
          </div>
        `
        )
        .join("");
    }

    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const email = SITE.email || "hello@archive2026.studio";
        try {
          await navigator.clipboard.writeText(email);
          showToast(`이메일 주소가 복사되었습니다: ${email}`);
        } catch {
          showToast(`이메일: ${email}`);
        }
      });
    }

    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = contactForm.querySelector("[name='name']")?.value.trim();
        const email = contactForm.querySelector("[name='email']")?.value.trim();
        const message = contactForm.querySelector("[name='message']")?.value.trim();

        if (!name || !email || !message) {
          showToast("모든 입력 항목을 채워주세요.");
          return;
        }

        contactForm.reset();
        showToast("문의 메시지가 임시 저장되었습니다. (정적 템플릿 데모)");
      });
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateSiteMeta();
    initTheme();
    initMobileMenu();
    initActiveNav();

    const page = document.body.dataset.page;
    if (page === "home") renderHomePage();
    if (page === "projects") renderProjectsPage();
    if (page === "project") renderProjectDetailPage();
    if (page === "about") renderAboutPage();

    initReveal();
  });
})();
