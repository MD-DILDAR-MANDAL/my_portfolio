/**
 * Main Portfolio Renderer (index.html)
 */
(function () {
  const data = window.PORTFOLIO_DATA;
  const UI = window.PortfolioUI;
  if (!data || !UI) return;

  const esc = UI.escapeHtml;

  async function copyEmail(email) {
    try {
      await navigator.clipboard.writeText(email);
      UI.showToast(`Copied ${email}`);
    } catch {
      UI.showToast(email);
    }
  }

  function renderHero() {
    const mount = document.getElementById("home");
    if (!mount) return;
    const { name, role, badge, bio, avatar, email, socials } = data.profile;

    mount.innerHTML = `
      <div class="container">
        <div class="hero-grid">
          <div>
            ${
              badge
                ? `<div class="hero-badge">
                    <span class="hero-badge-dot" aria-hidden="true"></span>
                    <span>${esc(badge)}</span>
                  </div>`
                : ""
            }
            <h1 class="hero-title">${esc(role)}</h1>
            <p class="hero-bio">${esc(bio)}</p>
            <div class="social-row">
              ${socials
                .map(
                  (s) => `
                <a class="social-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">
                  <i class="${esc(s.icon)}" aria-hidden="true"></i>
                  <span>${esc(s.label)}</span>
                </a>`
                )
                .join("")}
              <button
                type="button"
                class="social-link"
                id="hero-copy-email-btn"
                aria-label="Copy email address"
                title="Copy ${esc(email)}"
              >
                <i class="ri-file-copy-line" aria-hidden="true"></i>
                <span>${esc(email)}</span>
              </button>
            </div>
          </div>
          <div class="hero-avatar-wrap">
            <img class="hero-avatar" src="${esc(avatar)}" alt="${esc(name)}" width="184" height="184" />
          </div>
        </div>
      </div>
    `;

    document
      .getElementById("hero-copy-email-btn")
      ?.addEventListener("click", () => copyEmail(email));
  }

  function renderExperience() {
    const mount = document.getElementById("experience-list");
    if (!mount) return;

    mount.innerHTML = data.experience
      .map((item) => {
        if (Array.isArray(item.roles) && item.roles.length) {
          return `
            <article class="card">
              <div class="exp-top">
                <div>
                  <h3 class="exp-role">${esc(item.company)}</h3>
                  ${item.location ? `<div class="exp-company">${esc(item.location)}</div>` : ""}
                </div>
                <span class="pill">${esc(item.period)}</span>
              </div>
              <div class="exp-timeline">
                ${item.roles
                  .map(
                    (role) => `
                  <div class="exp-timeline-item">
                    <div class="exp-timeline-row">
                      <span class="exp-timeline-title">${esc(role.title)}</span>
                      <span class="exp-timeline-meta">${esc(role.period)}</span>
                    </div>
                    <div class="exp-timeline-sub">${esc(role.type)}</div>
                    ${role.description ? `<p class="exp-desc">${esc(role.description)}</p>` : ""}
                  </div>`
                  )
                  .join("")}
              </div>
            </article>`;
        }

        return `
          <article class="card">
            <div class="exp-top">
              <div>
                <h3 class="exp-role">${esc(item.role)}</h3>
                <div class="exp-company">${esc(item.company)}</div>
              </div>
              <span class="pill">${esc(item.period)}</span>
            </div>
            ${item.description ? `<p class="exp-desc">${esc(item.description)}</p>` : ""}
          </article>`;
      })
      .join("");
  }

  function renderSkills() {
    const mount = document.getElementById("skills-grid");
    if (!mount) return;

    const items = data.skills.flatMap((entry) =>
      typeof entry === "string" ? [entry] : entry.items || []
    );

    mount.innerHTML = items
      .map((skill) => `<span class="skill-chip">${esc(skill)}</span>`)
      .join("");
  }

  function renderProjects() {
    const mount = document.getElementById("projects-grid");
    if (!mount) return;

    if (!data.projects.length) {
      mount.innerHTML = `<div class="empty-state">No projects listed yet.</div>`;
      return;
    }

    mount.innerHTML = data.projects
      .map((project) => {
        const idx = data.projects.indexOf(project);
        const images = project.images || [];
        const maxThumbs = 3;
        const visibleThumbs = images.slice(0, maxThumbs);
        const extraCount = images.length - maxThumbs;

        const thumbHtml = visibleThumbs.length
          ? `<div class="thumb-strip">
              ${visibleThumbs
                .map((src, imgIdx) => {
                  const isLastWithMore =
                    imgIdx === maxThumbs - 1 && extraCount > 0;
                  return `
                  <button
                    type="button"
                    class="thumb-btn"
                    data-project-index="${idx}"
                    data-image-index="${imgIdx}"
                    aria-label="Preview screenshot ${imgIdx + 1} of ${esc(project.title)}"
                  >
                    <img src="${esc(src)}" alt="${esc(project.title)} screenshot ${imgIdx + 1}" loading="lazy" decoding="async" />
                    ${
                      isLastWithMore
                        ? `<span class="thumb-more-overlay">+${extraCount}</span>`
                        : ""
                    }
                  </button>`;
                })
                .join("")}
            </div>`
          : "";

        return `
        <article class="card project-card">
          <h3 class="project-title">${esc(project.title)}</h3>
          <p class="project-desc">${esc(project.description)}</p>
          ${thumbHtml}
          <div class="tag-list">
            ${project.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
          </div>
          <div class="project-links">
            ${
              project.live
                ? `<a class="project-link" href="${esc(project.live)}" target="_blank" rel="noopener noreferrer" title="Live Demo">
                    <i class="ri-external-link-line" aria-hidden="true"></i>
                    <span>Live</span>
                  </a>`
                : ""
            }
            ${
              project.release
                ? `<a class="project-link" href="${esc(project.release)}" target="_blank" rel="noopener noreferrer" title="Latest Release">
                    <i class="ri-download-2-line" aria-hidden="true"></i>
                    <span>Release</span>
                  </a>`
                : ""
            }
            ${
              project.report
                ? `<a class="project-link" href="${esc(project.report)}" target="_blank" rel="noopener noreferrer" title="Project Report">
                    <i class="ri-file-pdf-2-line" aria-hidden="true"></i>
                    <span>PDF</span>
                  </a>`
                : ""
            }
            ${
              project.github
                ? `<a class="project-link" href="${esc(project.github)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(project.title)} on GitHub">
                    <i class="ri-github-fill" aria-hidden="true"></i>
                    <span>Source</span>
                  </a>`
                : ""
            }
          </div>
        </article>`;
      })
      .join("");
  }

  function bindProjectLightbox() {
    const mount = document.getElementById("projects-grid");
    mount?.addEventListener("click", (e) => {
      const btn = e.target.closest(".thumb-btn");
      if (!btn) return;
      const project = data.projects[Number(btn.dataset.projectIndex)];
      const imageIndex = Number(btn.dataset.imageIndex) || 0;
      if (project?.images?.length) {
        UI.openLightbox(project.images, imageIndex, project.title);
      }
    });
  }

  function renderSimpleLinkList(mountId, items) {
    const mount = document.getElementById(mountId);
    if (!mount) return;

    mount.innerHTML = items
      .map(
        (item) => `
        <li>
          <span>${esc(item.text)}</span>
          ${
            item.url
              ? `<a class="inline-link" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">
                  ${esc(item.linkLabel || "Link")} <i class="ri-external-link-line" aria-hidden="true"></i>
                </a>`
              : ""
          }
        </li>`
      )
      .join("");
  }

  function renderContact() {
    const mount = document.getElementById("contact-card");
    if (!mount) return;
    const { email } = data.profile;

    mount.innerHTML = `
      <span>Want to connect? Say hi at</span>
      <a class="contact-email-link" href="mailto:${esc(email)}">${esc(email)}</a>
      <button type="button" class="copy-inline-btn" id="copy-email-btn" aria-label="Copy email address" title="Copy email">
        <i class="ri-file-copy-line" aria-hidden="true"></i>
      </button>
    `;

    document
      .getElementById("copy-email-btn")
      ?.addEventListener("click", () => copyEmail(email));
  }

  // Initialize page
  UI.renderHeader({ activePage: "home" });
  renderHero();
  renderExperience();
  renderSkills();
  renderProjects();
  bindProjectLightbox();
  renderSimpleLinkList("volunteering-list", data.volunteering);
  renderSimpleLinkList("events-list", data.events);
  renderContact();
  UI.renderFooter();
})();
