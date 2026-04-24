const WORKS = [
  {
    id: "neon-brand-kit",
    title: "Neon Brand Kit",
    category: "branding",
    desc: "Logo refresh + typography + social templates.",
    colors: ["#ff2d2d", "#2f6bff"],
  },
  {
    id: "product-shoot",
    title: "Product Studio Shoot",
    category: "photo",
    desc: "Clean lighting, crisp textures, hero shots.",
    colors: ["#ffffff", "#2f6bff"],
  },
  {
    id: "campaign-motion",
    title: "Campaign Motion Edit",
    category: "photo",
    desc: "Short-form edit for reels + ads (punchy cuts).",
    colors: ["#ff2d2d", "#ffffff"],
  },
  {
    id: "landing-page",
    title: "Launch Landing Page",
    category: "digital",
    desc: "Modern one-page web experience with strong CTA.",
    colors: ["#2f6bff", "#ffffff"],
  },
  {
    id: "editorial-layout",
    title: "Editorial Layout System",
    category: "branding",
    desc: "Grid-based layout rules for consistent content.",
    colors: ["#ffffff", "#ff2d2d"],
  },
  {
    id: "ui-components",
    title: "UI Component Set",
    category: "digital",
    desc: "Reusable components for a fast build pipeline.",
    colors: ["#2f6bff", "#ff2d2d"],
  },
  {
    id: "event-poster",
    title: "Event Poster Series",
    category: "branding",
    desc: "Bold typography + minimal shapes (print + web).",
    colors: ["#ff2d2d", "#2f6bff"],
  },
  {
    id: "short-doc",
    title: "Short Documentary Cut",
    category: "photo",
    desc: "Sound design + pacing for a cinematic feel.",
    colors: ["#ffffff", "#2f6bff"],
  },
  {
    id: "portfolio-web",
    title: "Portfolio Website",
    category: "digital",
    desc: "Simple, fast, polished layout with smooth UX.",
    colors: ["#2f6bff", "#ff2d2d"],
  },
];

const CONTACT_TO_EMAIL = "hello@uncutstudiox.com";

function $(sel, root = document) {
  return root.querySelector(sel);
}

function $all(sel, root = document) {
  return Array.from(root.querySelectorAll(sel));
}

function setYear() {
  const y = new Date().getFullYear();
  $all("[data-year]").forEach((el) => (el.textContent = String(y)));
}

function initMobileNav() {
  const btn = $("[data-nav-toggle]");
  const nav = $("[data-site-nav]");
  if (!btn || !nav) return;

  const close = () => {
    nav.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "Open menu");
  };

  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  document.addEventListener("click", (e) => {
    if (!nav.classList.contains("is-open")) return;
    const t = e.target;
    if (!(t instanceof Element)) return;
    if (nav.contains(t) || btn.contains(t)) return;
    close();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

function makeThumbStyle(colors) {
  const [a, b] = colors || ["#ff2d2d", "#2f6bff"];
  return `linear-gradient(135deg, ${a}, ${b})`;
}

function renderWorksInto(gridEl, { limit } = {}) {
  if (!gridEl) return;
  const max = typeof limit === "number" ? limit : null;
  const items = max ? WORKS.slice(0, max) : WORKS;

  gridEl.innerHTML = items
    .map((w) => {
      const label = w.category === "photo" ? "Photo/Video" : w.category[0].toUpperCase() + w.category.slice(1);
      return `
        <article class="card" tabindex="0" role="button"
          data-work-id="${w.id}" data-category="${w.category}" data-title="${escapeHtml(w.title)}">
          <div class="thumb" style="background: ${makeThumbStyle(w.colors)}">
            <span class="badge">${label}</span>
          </div>
          <div class="card-body">
            <h3 class="card-title">${escapeHtml(w.title)}</h3>
            <p class="card-desc">${escapeHtml(w.desc)}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function initLightbox() {
  const root = $("[data-lightbox]");
  if (!root) return;

  const media = $("[data-lightbox-media]", root);
  const title = $("[data-lightbox-title]", root);
  const desc = $("[data-lightbox-desc]", root);
  const closeBtns = $all("[data-lightbox-close]", root);

  const close = () => {
    root.hidden = true;
    root.dataset.open = "false";
    media && (media.style.background = "");
    title && (title.textContent = "");
    desc && (desc.textContent = "");
  };

  const open = (work) => {
    if (!work) return;
    root.hidden = false;
    root.dataset.open = "true";
    if (media) media.style.background = makeThumbStyle(work.colors);
    if (title) title.textContent = work.title;
    if (desc) desc.textContent = work.desc;
  };

  closeBtns.forEach((b) => b.addEventListener("click", close));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && root.dataset.open === "true") close();
  });

  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    const card = t.closest("[data-work-id]");
    if (!card) return;
    const id = card.getAttribute("data-work-id");
    const work = WORKS.find((w) => w.id === id);
    open(work);
  });

  document.addEventListener("keydown", (e) => {
    const active = document.activeElement;
    if (!(active instanceof Element)) return;
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = active.closest?.("[data-work-id]");
    if (!card) return;
    e.preventDefault();
    const id = card.getAttribute("data-work-id");
    const work = WORKS.find((w) => w.id === id);
    open(work);
  });
}

function initWorksPageFiltering() {
  const grid = $("[data-works-grid]");
  if (!grid) return;

  // If HTML has data-limit, respect it (Home page preview)
  const limitAttr = grid.getAttribute("data-limit");
  const limit = limitAttr ? Number(limitAttr) : undefined;
  renderWorksInto(grid, { limit: Number.isFinite(limit) ? limit : undefined });

  // Works page controls exist only on works.html
  const search = $("[data-search]");
  const buttons = $all("[data-filter]");
  if (!search || buttons.length === 0) return;

  let activeFilter = "all";
  let q = "";

  const apply = () => {
    const cards = $all("[data-work-id]", grid);
    cards.forEach((c) => {
      const cat = c.getAttribute("data-category") || "";
      const title = (c.getAttribute("data-title") || "").toLowerCase();
      const okCat = activeFilter === "all" ? true : cat === activeFilter;
      const okQ = q ? title.includes(q) : true;
      c.style.display = okCat && okQ ? "" : "none";
    });
  };

  buttons.forEach((b) => {
    b.addEventListener("click", () => {
      activeFilter = b.getAttribute("data-filter") || "all";
      buttons.forEach((x) => {
        const on = x === b;
        x.classList.toggle("is-active", on);
        x.setAttribute("aria-selected", on ? "true" : "false");
      });
      apply();
    });
  });

  search.addEventListener("input", () => {
    q = (search.value || "").trim().toLowerCase();
    apply();
  });
}

function initContactForm() {
  const form = $("[data-contact-form]");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = String(fd.get("name") || "");
    const email = String(fd.get("email") || "");
    const type = String(fd.get("type") || "");
    const message = String(fd.get("message") || "");

    const subject = encodeURIComponent(`[UNCUTSTUDIOX] ${type} inquiry — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nProject type: ${type}\n\nMessage:\n${message}\n`
    );

    window.location.href = `mailto:${encodeURIComponent(CONTACT_TO_EMAIL)}?subject=${subject}&body=${body}`;
  });
}

function initThemeToggle() {
  const root = document.documentElement;
  const btn = $("[data-theme-toggle]");
  const label = $("[data-theme-text]");

  const key = "uncutstudiox-theme";

  const getPreferred = () => {
    const saved = localStorage.getItem(key);
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  };

  const apply = (theme) => {
    root.setAttribute("data-theme", theme);
    if (label) label.textContent = theme === "light" ? "Light" : "Dark";
    if (btn) btn.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
  };

  apply(getPreferred());

  if (!btn) return;
  btn.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "light" ? "dark" : "light";
    localStorage.setItem(key, next);
    apply(next);
  });
}

setYear();
initThemeToggle();
initMobileNav();
initWorksPageFiltering();
initLightbox();
initContactForm();

