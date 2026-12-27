/**
 * Shared UI Components & Helpers
 * Header, Footer, Theme Toggle, Toast, and Lightbox Modal
 */
(function () {
  const THEME_KEY = "portfolio-theme";

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);

    const icon = document.querySelector("#theme-toggle i");
    if (icon) {
      icon.className = theme === "dark" ? "ri-sun-line" : "ri-moon-line";
    }
  }

  function renderHeader(options) {
    const mount = document.getElementById("site-header");
    if (!mount || !window.PORTFOLIO_DATA) return;

    const { basePath = "", activePage = "home" } = options || {};
    const { name } = window.PORTFOLIO_DATA.profile;
    const isHome = activePage === "home";
    const sectionPrefix = isHome ? "" : `${basePath}index.html`;

    const links = [
      { label: "Work", href: `${sectionPrefix}#work`, key: "work" },
      { label: "Skills", href: `${sectionPrefix}#skills`, key: "skills" },
      { label: "Projects", href: `${sectionPrefix}#projects`, key: "projects" },
      { label: "Contact", href: `${sectionPrefix}#contact`, key: "contact" },
    ];

    const currentTheme = getPreferredTheme();

    mount.className = "site-header";
    mount.innerHTML = `
      <div class="container nav-inner">
        <a href="${basePath}index.html#home" class="brand">
          <span class="brand-dot" aria-hidden="true"></span>
          <span>${escapeHtml(name)}</span>
        </a>
        <nav aria-label="Primary">
          <ul class="nav-links" id="nav-links">
            ${links
              .map(
                (link) => `
              <li>
                <a href="${link.href}" class="${activePage === link.key ? "active" : ""}">${escapeHtml(link.label)}</a>
              </li>`
              )
              .join("")}
          </ul>
        </nav>
        <div class="nav-actions">
          <button
            type="button"
            class="icon-btn"
            id="theme-toggle"
            aria-label="Toggle color theme"
            title="Toggle theme"
          >
            <i class="${currentTheme === "dark" ? "ri-sun-line" : "ri-moon-line"}"></i>
          </button>
          <button
            type="button"
            class="icon-btn mobile-menu-btn"
            id="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded="false"
            aria-controls="nav-links"
          >
            <i class="ri-menu-line"></i>
          </button>
        </div>
      </div>
    `;

    applyTheme(currentTheme);

    const themeBtn = document.getElementById("theme-toggle");
    themeBtn?.addEventListener("click", () => {
      const next =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "light"
          : "dark";
      applyTheme(next);
    });

    const menuBtn = document.getElementById("mobile-menu-btn");
    const navLinks = document.getElementById("nav-links");
    menuBtn?.addEventListener("click", () => {
      const open = navLinks?.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(Boolean(open)));
      const icon = menuBtn.querySelector("i");
      if (icon) icon.className = open ? "ri-close-line" : "ri-menu-line";
    });

    navLinks?.addEventListener("click", (e) => {
      if (e.target.closest("a") && navLinks.classList.contains("open")) {
        navLinks.classList.remove("open");
        menuBtn?.setAttribute("aria-expanded", "false");
        const icon = menuBtn?.querySelector("i");
        if (icon) icon.className = "ri-menu-line";
      }
    });
  }

  function renderFooter(options) {
    const mount = document.getElementById("site-footer");
    if (!mount || !window.PORTFOLIO_DATA) return;

    const { basePath = "" } = options || {};

    mount.className = "site-footer";
    mount.innerHTML = `
      <div class="container footer-inner">
        <div class="footer-links">
          <a href="${basePath}index.html#home">Home</a>
          <a href="#top">Back to top</a>
        </div>
      </div>
    `;
  }

  let toastTimer = null;
  function showToast(message) {
    let el = document.getElementById("portfolio-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "portfolio-toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  // Lightbox Gallery
  let lbImages = [];
  let lbIndex = 0;
  let lbTitle = "";
  let lbEl = null;

  function ensureLightbox() {
    if (lbEl) return lbEl;
    lbEl = document.createElement("div");
    lbEl.className = "lightbox";
    lbEl.setAttribute("role", "dialog");
    lbEl.setAttribute("aria-modal", "true");
    lbEl.setAttribute("aria-label", "Image preview");
    lbEl.innerHTML = `
      <button type="button" class="lightbox-btn lightbox-close" aria-label="Close preview">
        <i class="ri-close-line"></i>
      </button>
      <div class="lightbox-content">
        <img class="lightbox-img" alt="" />
        <div class="lightbox-bar">
          <button type="button" class="lightbox-btn lb-prev" aria-label="Previous image">
            <i class="ri-arrow-left-s-line"></i>
          </button>
          <span class="lb-caption"></span>
          <button type="button" class="lightbox-btn lb-next" aria-label="Next image">
            <i class="ri-arrow-right-s-line"></i>
          </button>
        </div>
      </div>
    `;

    lbEl.addEventListener("click", (e) => {
      if (e.target === lbEl || e.target.closest(".lightbox-close")) {
        closeLightbox();
      } else if (e.target.closest(".lb-prev")) {
        stepLightbox(-1);
      } else if (e.target.closest(".lb-next")) {
        stepLightbox(1);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (!lbEl?.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });

    document.body.appendChild(lbEl);
    return lbEl;
  }

  function updateLightbox() {
    if (!lbEl || !lbImages.length) return;
    const img = lbEl.querySelector(".lightbox-img");
    const caption = lbEl.querySelector(".lb-caption");
    const prevBtn = lbEl.querySelector(".lb-prev");
    const nextBtn = lbEl.querySelector(".lb-next");

    img.src = lbImages[lbIndex];
    img.alt = `${lbTitle} (${lbIndex + 1} of ${lbImages.length})`;
    caption.textContent =
      lbImages.length > 1
        ? `${lbTitle} · ${lbIndex + 1} / ${lbImages.length}`
        : lbTitle;

    const showNav = lbImages.length > 1;
    prevBtn.style.visibility = showNav ? "visible" : "hidden";
    nextBtn.style.visibility = showNav ? "visible" : "hidden";
  }

  function openLightbox(images, index, title) {
    if (!images || !images.length) return;
    lbImages = images;
    lbIndex = index || 0;
    lbTitle = title || "Preview";
    ensureLightbox();
    updateLightbox();
    lbEl.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function stepLightbox(delta) {
    if (lbImages.length <= 1) return;
    lbIndex = (lbIndex + delta + lbImages.length) % lbImages.length;
    updateLightbox();
  }

  function closeLightbox() {
    if (!lbEl) return;
    lbEl.classList.remove("open");
    document.body.style.overflow = "";
  }

  // Expose minimal shared API
  window.PortfolioUI = {
    escapeHtml,
    getPreferredTheme,
    applyTheme,
    renderHeader,
    renderFooter,
    showToast,
    openLightbox,
  };
})();
