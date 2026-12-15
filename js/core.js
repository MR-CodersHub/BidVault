/* ==========================================================================
   BidVault — Core Chrome, Navigation, Theme, Countdowns, Reveals & UI Helpers
   ========================================================================== */

(function (global) {
  function renderCrest(uid, size = 40) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="bvGold-${uid}" x1="12%" y1="8%" x2="88%" y2="92%">
          <stop offset="0%" stop-color="#F6E8CC"/>
          <stop offset="50%" stop-color="#DEC18E"/>
          <stop offset="100%" stop-color="#A88956"/>
        </linearGradient>
        <radialGradient id="bvBg-${uid}" cx="42%" cy="34%" r="74%">
          <stop offset="0%" stop-color="#332E28"/>
          <stop offset="60%" stop-color="#1A1714"/>
          <stop offset="100%" stop-color="#0D0C0A"/>
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="29.5" fill="url(#bvBg-${uid})" stroke="url(#bvGold-${uid})" stroke-width="2.2"/>
      <circle cx="32" cy="32" r="24" fill="none" stroke="url(#bvGold-${uid})" stroke-width="0.9" stroke-opacity="0.45"/>
      <circle cx="32" cy="8" r="1.6" fill="#F6E8CC"/>
      <circle cx="32" cy="56" r="1.6" fill="#F6E8CC"/>
      <polygon points="27,13.5 37,13.5 40.5,18.2 32,25.5 23.5,18.2" fill="url(#bvGold-${uid})"/>
      <path d="M23.5 18.2 H40.5 M27 13.5 L29.2 18.2 L32 25.5 L34.8 18.2 L37 13.5" stroke="#1A1714" stroke-width="1" stroke-linejoin="round" fill="none" opacity="0.7"/>
      <g transform="translate(29.5, 34.5) rotate(-38)">
        <rect x="-8" y="-4" width="16" height="8" rx="1.8" fill="url(#bvGold-${uid})"/>
        <rect x="-10.2" y="-5" width="2.8" height="10" rx="1.1" fill="#F6E8CC"/>
        <rect x="7.4" y="-5" width="2.8" height="10" rx="1.1" fill="#F6E8CC"/>
        <rect x="-1.7" y="4" width="3.4" height="14.2" rx="1.7" fill="url(#bvGold-${uid})"/>
      </g>
      <rect x="17" y="44.8" width="15.5" height="2.8" rx="1.4" fill="url(#bvGold-${uid})"/>
      <rect x="14.8" y="47.8" width="20" height="2.2" rx="1.1" fill="#A88956"/>
    </svg>`;
  }

  const ICONS = {
    sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>`,
    moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>`,
    menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h12"/></svg>`,
    close: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>`,
    arrowUp: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 19V5m0 0l-6 6m6-6l6 6"/></svg>`,
    arrowRight: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m0 0l-6-6m6 6l-6 6"/></svg>`,
    heart: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>`,
    plus: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`,
    eye: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
    eyeOff: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
    chevronDown: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,
    user: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0114 0"/></svg>`,
    instagram: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>`,
    facebook: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
    x: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>`,
    youtube: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
    location: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1116 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    phone: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0122 16.92z"/></svg>`,
    mail: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 6L2 7"/></svg>`,
    clock: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>`,
  };

  function getCurrentFile() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    return path === "" ? "index.html" : path;
  }

  function renderHeader() {
    const header = document.getElementById("siteHeader");
    if (!header) return;
    const current = getCurrentFile();

    const primaryLinks = [
      { href: "index.html", label: "Home" },
      { href: "about.html", label: "About" },
      { href: "auctions.html", label: "Auctions" },
      { href: "categories.html", label: "Categories" },
      { href: "valuation.html", label: "Valuation" },
      { href: "contact.html", label: "Contact" },
    ];

    const isActive = (href) => (current === href ? "is-active" : "");

    header.innerHTML = `
      <div class="header-inner">
        <a href="index.html" class="brand-mark" aria-label="BidVault Home">
          <span class="brand-crest">${renderCrest("header", 42)}</span>
          <span class="brand-wordmark">
            <span class="brand-name">Bid<span class="brand-name-accent">Vault</span></span>
            <span class="brand-sub">Auction &amp; Valuation House</span>
          </span>
        </a>

        <nav class="nav-desktop" aria-label="Primary Navigation">
          ${primaryLinks
            .map(
              (l) =>
                `<a href="${l.href}" class="nav-link ${isActive(l.href)}">${l.label}</a>`
            )
            .join("")}
        </nav>

        <div class="header-actions">
          <button type="button" class="icon-btn" id="themeToggleBtn" aria-label="Toggle Light and Dark Mode" title="Toggle Theme">
            <span id="themeIconSlot" class="icon-btn-slot">${ICONS.sun}</span>
          </button>

          <div class="nav-dropdown" id="profileDropdown">
            <button type="button" class="icon-btn" id="profileMenuBtn" aria-label="Account &amp; Dashboards" aria-haspopup="true" aria-expanded="false" title="Profile &amp; Dashboards">
              <span class="icon-btn-slot">${ICONS.user}</span>
            </button>
            <div class="nav-dropdown-menu" role="menu" aria-label="Account Menu">
              <a href="login.html" role="menuitem" class="${current === "login.html" || current === "signup.html" ? "is-active" : ""}">Login/Signup</a>
              <a href="user-dashboard.html" role="menuitem" class="${current === "user-dashboard.html" ? "is-active" : ""}">User Dashboard</a>
              <a href="admin-dashboard.html" role="menuitem" class="${current === "admin-dashboard.html" ? "is-active" : ""}">Admin Dashboard</a>
            </div>
          </div>

          <a href="registration.html" class="btn btn-primary btn-sm header-cta">Register Paddle</a>
          <button type="button" class="icon-btn mobile-menu-toggle" id="mobileMenuBtn" aria-label="Open Navigation Menu" aria-expanded="false">
            <span class="icon-btn-slot">${ICONS.menu}</span>
          </button>
        </div>
      </div>
    `;

    // Mobile Drawer
    let drawer = document.getElementById("mobileDrawer");
    if (!drawer) {
      drawer = document.createElement("aside");
      drawer.id = "mobileDrawer";
      drawer.className = "mobile-drawer";
      drawer.setAttribute("aria-label", "Mobile Navigation");
      document.body.appendChild(drawer);
    }

    const mobileLinks = [
      ...primaryLinks,
      { href: "login.html", label: "Login/Signup" },
      { href: "user-dashboard.html", label: "User Dashboard" },
      { href: "admin-dashboard.html", label: "Admin Dashboard" },
      { href: "registration.html", label: "Register Paddle" },
    ];

    drawer.innerHTML = `
      <button type="button" class="icon-btn mobile-drawer-close" id="mobileCloseBtn" aria-label="Close Navigation Menu">
        <span class="icon-btn-slot">${ICONS.close}</span>
      </button>
      <div>
        <a href="index.html" class="brand-mark mb-2" aria-label="BidVault Home">
          <span class="brand-crest">${renderCrest("drawer", 42)}</span>
          <span class="brand-wordmark">
            <span class="brand-name">Bid<span class="brand-name-accent">Vault</span></span>
            <span class="brand-sub">Auction &amp; Valuation House</span>
          </span>
        </a>
        <nav class="mobile-nav-list mt-2">
          ${mobileLinks
            .map(
              (l) =>
                `<a href="${l.href}" class="${isActive(l.href)}"><span>${l.label}</span><span class="num-mono muted-copy">→</span></a>`
            )
            .join("")}
        </nav>
      </div>
      <div class="flex-wrap-gap">
        <a href="registration.html" class="btn btn-primary">Register Paddle</a>
        <a href="valuation.html" class="btn btn-outline">Request Valuation</a>
      </div>
    `;

    // Bind Header Interactions
    const menuBtn = document.getElementById("mobileMenuBtn");
    const closeBtn = document.getElementById("mobileCloseBtn");
    const closeDrawer = () => {
      drawer.classList.remove("is-open");
      menuBtn?.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };
    menuBtn?.addEventListener("click", () => {
      drawer.classList.add("is-open");
      menuBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    });
    closeBtn?.addEventListener("click", closeDrawer);
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));

    const dropdown = document.getElementById("profileDropdown");
    const dropBtn = document.getElementById("profileMenuBtn");
    dropBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = dropdown.classList.toggle("is-open");
      dropBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", () => {
      dropdown?.classList.remove("is-open");
      dropBtn?.setAttribute("aria-expanded", "false");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        dropdown?.classList.remove("is-open");
        dropBtn?.setAttribute("aria-expanded", "false");
        closeDrawer();
      }
    });

    initThemeToggle();
  }

  function renderFooter() {
    const footer = document.getElementById("siteFooter");
    if (!footer) return;

    const quickLinks = [
      { href: "index.html", label: "Home" },
      { href: "about.html", label: "About" },
      { href: "auctions.html", label: "Auctions" },
      { href: "categories.html", label: "Categories" },
      { href: "valuation.html", label: "Valuation" },
      { href: "contact.html", label: "Contact" },
    ];

    const socialLinks = [
      { href: "https://www.instagram.com/", label: "Instagram", icon: ICONS.instagram },
      { href: "https://www.facebook.com/", label: "Facebook", icon: ICONS.facebook },
      { href: "https://x.com/", label: "X", icon: ICONS.x },
      { href: "https://www.youtube.com/", label: "YouTube", icon: ICONS.youtube },
    ];

    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <section class="footer-col footer-col--company" aria-labelledby="footerCompanyTitle">
            <h2 id="footerCompanyTitle" class="sr-only">BidVault</h2>
            <a href="index.html" class="brand-mark" aria-label="BidVault Home">
              <span class="brand-crest brand-crest--lg">${renderCrest("footer", 48)}</span>
              <span class="brand-wordmark">
                <span class="brand-name">Bid<span class="brand-name-accent">Vault</span></span>
                <span class="brand-sub">Auction &amp; Valuation House</span>
              </span>
            </a>
            <p class="footer-description">An international auction institution and private valuation atelier dedicated to architectural estates, museum-grade fine art, haute horlogerie and sovereign rarities.</p>
            <ul class="footer-social" aria-label="BidVault on social media">
              ${socialLinks
                .map(
                  (s) =>
                    `<li><a href="${s.href}" class="footer-social-link" aria-label="BidVault on ${s.label}" target="_blank" rel="noopener noreferrer">${s.icon}</a></li>`
                )
                .join("")}
            </ul>
          </section>

          <nav class="footer-col" aria-labelledby="footerQuickLinksTitle">
            <h3 id="footerQuickLinksTitle" class="footer-col-title">Quick Links</h3>
            <ul class="footer-links">
              ${quickLinks.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join("")}
            </ul>
          </nav>

          <section class="footer-col" aria-labelledby="footerContactTitle">
            <h3 id="footerContactTitle" class="footer-col-title">Contact Us</h3>
            <ul class="footer-contact-list">
              <li class="footer-contact-item">
                <span class="footer-contact-icon">${ICONS.location}</span>
                <a href="https://www.google.com/maps/search/?api=1&amp;query=Rue+du+Rh%C3%B4ne+42%2C+1204+Gen%C3%A8ve%2C+Switzerland" target="_blank" rel="noopener noreferrer">Rue du Rhône 42, 1204 Genève, Switzerland</a>
              </li>
              <li class="footer-contact-item">
                <span class="footer-contact-icon">${ICONS.phone}</span>
                <a href="tel:+41225180940">+41 22 518 0940</a>
              </li>
              <li class="footer-contact-item">
                <span class="footer-contact-icon">${ICONS.mail}</span>
                <a href="mailto:concierge@bidvault-vault.example">concierge@bidvault-vault.example</a>
              </li>
              <li class="footer-contact-item">
                <span class="footer-contact-icon">${ICONS.clock}</span>
                <span>Mon – Sat · 09:30 – 19:00 CET</span>
              </li>
            </ul>
          </section>

          <section class="footer-col" aria-labelledby="footerNewsletterTitle">
            <h3 id="footerNewsletterTitle" class="footer-col-title">Newsletter</h3>
            <p class="footer-newsletter-copy">Subscribe for auction highlights, valuation insights and private-sale invitations from our Geneva saleroom.</p>
            <form id="footerNewsletterForm" class="footer-newsletter-form">
              <label for="footerNewsletterEmail" class="sr-only">Email address for newsletter subscription</label>
              <div class="footer-newsletter-field">
                <input id="footerNewsletterEmail" type="email" name="email" class="footer-newsletter-input" placeholder="Your email address" autocomplete="email" required>
                <button type="submit" class="footer-newsletter-submit" aria-label="Subscribe to the newsletter">${ICONS.arrowRight}</button>
              </div>
            </form>
          </section>
        </div>

        <div class="footer-bottom">
          <p class="footer-copyright">© ${new Date().getFullYear()} BidVault International Auction House. All rights reserved.</p>
          <p class="footer-tagline">Geneva · London · New York · Hong Kong</p>
        </div>
      </div>
    `;

    const newsletterForm = document.getElementById("footerNewsletterForm");
    newsletterForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("footerNewsletterEmail");
      const email = input?.value.trim();
      if (!email || !email.includes("@")) {
        showToast("Enter a valid email address to subscribe.", "error");
        input?.focus();
        return;
      }
      newsletterForm.reset();
      showToast(`Subscribed ${email} to the BidVault newsletter.`, "success");
    });
  }

  function initThemeToggle() {
    const btn = document.getElementById("themeToggleBtn");
    const slot = document.getElementById("themeIconSlot");
    const applyIcon = (theme) => {
      if (slot) slot.innerHTML = theme === "light" ? ICONS.moon : ICONS.sun;
    };
    const current = global.BidVaultState.setTheme(global.BidVaultState.getTheme());
    applyIcon(current);

    btn?.addEventListener("click", () => {
      const next = global.BidVaultState.getTheme() === "dark" ? "light" : "dark";
      global.BidVaultState.setTheme(next);
      applyIcon(next);
      document.dispatchEvent(new CustomEvent("bidvault:themeChanged", { detail: { theme: next } }));
      showToast(`Switched to ${next === "light" ? "Parian Alabaster (Light)" : "Obsidian Atelier (Dark)"} palette`);
    });
  }

  function initSectionDotRail() {
    const sections = Array.from(document.querySelectorAll("main > section"));
    if (sections.length < 2) return;
    let rail = document.getElementById("sectionDotRail");
    if (!rail) {
      rail = document.createElement("nav");
      rail.id = "sectionDotRail";
      rail.className = "section-dot-rail";
      rail.setAttribute("aria-label", "Page section indicator");
      document.body.appendChild(rail);
    }

    rail.innerHTML = sections
      .map(
        (_, i) =>
          `<button type="button" class="rail-dot ${i === 0 ? "is-active" : ""}" data-rail-idx="${i}" aria-label="Scroll to section ${i + 1}"></button>`
      )
      .join("");

    const dots = Array.from(rail.querySelectorAll(".rail-dot"));
    rail.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-rail-idx]");
      if (!btn) return;
      const target = sections[Number(btn.dataset.railIdx)];
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const idx = sections.indexOf(entry.target);
            if (idx >= 0) {
              dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
            }
          });
        },
        { threshold: 0.35 }
      );
      sections.forEach((s) => io.observe(s));
    }

    const footer = document.getElementById("siteFooter");
    let ticking = false;
    const updateVisibility = () => {
      const vh = window.innerHeight;
      const hero = sections[0].getBoundingClientRect();
      const heroInView = hero.bottom > vh * 0.35 && hero.top < vh * 0.35;
      const footerRect = footer?.getBoundingClientRect();
      const footerInView = !!footerRect && footerRect.top < vh * 0.75 && footerRect.bottom > 0;
      const hidden = heroInView || footerInView;
      rail.classList.toggle("is-hidden", hidden);
      rail.setAttribute("aria-hidden", String(hidden));
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateVisibility);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateVisibility();
  }

  function initStickyHeaderAndBackToTop() {
    const header = document.getElementById("siteHeader");
    if (!header) return;
    let progress = document.getElementById("scrollProgressBar");
    if (!progress) {
      progress = document.createElement("div");
      progress.id = "scrollProgressBar";
      progress.className = "scroll-progress-bar";
      progress.setAttribute("aria-hidden", "true");
      document.body.appendChild(progress);
    }

    let btt = document.getElementById("backToTopBtn");
    if (!btt) {
      btt = document.createElement("button");
      btt.id = "backToTopBtn";
      btt.className = "back-to-top";
      btt.setAttribute("aria-label", "Return to top");
      btt.innerHTML = ICONS.arrowUp;
      document.body.appendChild(btt);
    }

    const onScroll = () => {
      const y = window.scrollY;
      header?.classList.toggle("is-scrolled", y > 28);
      btt.classList.toggle("is-visible", y > 420);
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progress.style.width = Math.min(100, (y / maxScroll) * 100).toFixed(1) + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    btt.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function initPageTransitions() {
    let veil = document.getElementById("pageVeil");
    if (!veil) {
      veil = document.createElement("div");
      veil.id = "pageVeil";
      veil.className = "page-veil";
      document.body.appendChild(veil);
    }
    window.addEventListener("pageshow", () => veil.classList.remove("is-active"));

    document.addEventListener("click", (e) => {
      const link = e.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        link.target === "_blank" ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey
      ) {
        return;
      }
      if (href.endsWith(".html") || href.includes(".html?")) {
        e.preventDefault();
        veil.classList.add("is-active");
        setTimeout(() => {
          window.location.href = href;
        }, 210);
      }
    });
  }

  function initRevealAndCounters() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveals = document.querySelectorAll("[data-reveal]");
    if (reduced) {
      reveals.forEach((el) => el.classList.add("is-revealed"));
    } else if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-revealed"));
    }

    const counters = document.querySelectorAll("[data-counter]");
    const animateCounter = (el) => {
      if (el.dataset.counted) return;
      el.dataset.counted = "1";
      const target = parseFloat(el.dataset.counter || "0");
      const prefix = el.dataset.prefix || "";
      const suffix = el.dataset.suffix || "";
      const decimals = Number(el.dataset.decimals || 0);
      if (reduced) {
        el.textContent = prefix + target.toFixed(decimals) + suffix;
        return;
      }
      const duration = 1250;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min(Math.max((now - start) / duration, 0), 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = target * eased;
        el.textContent = prefix + (decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString("en-US")) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if ("IntersectionObserver" in window) {
      const cio = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              cio.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      counters.forEach((el) => cio.observe(el));
    } else {
      counters.forEach(animateCounter);
    }
  }

  function initMagneticAndTilt() {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    document.querySelectorAll("[data-magnetic]").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });

    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -7;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 9;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });

    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".luxe-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--foil-x", `${e.clientX - r.left}px`);
      card.style.setProperty("--foil-y", `${e.clientY - r.top}px`);
    });
  }

  function initAccordions() {
    document.querySelectorAll(".accordion-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".accordion-item");
        const panel = item?.querySelector(".accordion-panel");
        const isOpen = item?.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(Boolean(isOpen)));
        if (panel) {
          panel.style.maxHeight = isOpen ? panel.scrollHeight + "px" : "0px";
        }
      });
    });
  }

  function initCountdowns() {
    const updateAll = () => {
      const now = Date.now();
      document.querySelectorAll("[data-countdown]").forEach((el) => {
        const targetMs = new Date(el.dataset.countdown).getTime();
        const diff = Math.max(0, targetMs - now);
        const days = Math.floor(diff / 86400000);
        const hrs = Math.floor((diff % 86400000) / 3600000);
        const mins = Math.floor((diff % 3600000) / 60000);
        const secs = Math.floor((diff % 60000) / 1000);
        const pad = (n) => String(n).padStart(2, "0");

        if (el.dataset.countdownStyle === "boxes") {
          el.innerHTML = `
            <div class="countdown-box"><strong>${pad(days)}</strong><span>Days</span></div>
            <div class="countdown-box"><strong>${pad(hrs)}</strong><span>Hrs</span></div>
            <div class="countdown-box"><strong>${pad(mins)}</strong><span>Min</span></div>
            <div class="countdown-box"><strong>${pad(secs)}</strong><span>Sec</span></div>
          `;
        } else {
          el.textContent = diff <= 0 ? "Hammer Closing" : `${days}d : ${pad(hrs)}h : ${pad(mins)}m : ${pad(secs)}s`;
        }
      });
    };
    updateAll();
    setInterval(updateAll, 1000);
  }

  function showToast(message, type = "info") {
    let stack = document.getElementById("toastStack");
    if (!stack) {
      stack = document.createElement("div");
      stack.id = "toastStack";
      stack.className = "toast-stack";
      stack.setAttribute("aria-live", "polite");
      document.body.appendChild(stack);
    }
    const toast = document.createElement("div");
    toast.className = `toast ${type === "error" ? "is-error" : type === "success" ? "is-success" : ""}`;
    toast.innerHTML = `<span>${message}</span><button type="button" aria-label="Dismiss notification" style="color: var(--gold);">✕</button>`;
    toast.querySelector("button").addEventListener("click", () => toast.remove());
    stack.appendChild(toast);
    setTimeout(() => toast.remove(), 4200);
  }

  function renderLotCard(lot) {
    const saved = global.BidVaultState.isWatchlisted(lot.id);
    const fmt = global.BidVaultState.formatCurrency;
    const statusClass =
      lot.status === "Live" ? "badge-live" : lot.status === "Completed" ? "badge-completed" : "badge-upcoming";
    const statusLabel = lot.status === "Live" ? "Live Saleroom" : lot.status === "Completed" ? "Realized" : "Upcoming";

    return `
      <article class="luxe-card" data-tilt data-lot-id="${lot.id}">
        <div class="art-frame aspect-editorial">
          <img src="${lot.image}" alt="${lot.title}" loading="lazy">
        </div>
        <div class="lot-card-body">
          <div class="lot-meta-row">
            <span class="num-mono">${lot.lotCode} · ${lot.saleroom}</span>
            <span class="badge ${statusClass}">${statusLabel}</span>
          </div>
          <h3 class="lot-title"><a href="auction-detail.html?lot=${encodeURIComponent(lot.id)}">${lot.title}</a></h3>
          <p class="muted-copy">${lot.category} · Est. ${fmt(lot.estimateLow)} – ${fmt(lot.estimateHigh)}</p>
          <div class="lot-price-band">
            <div>
              <span class="muted-copy" style="display:block;font-size:0.68rem;text-transform:uppercase;letter-spacing:0.12em;">
                ${lot.status === "Completed" ? "Hammer Realized" : "Current Simulated Bid"}
              </span>
              <span class="lot-price-value">${fmt(lot.currentBid)}</span>
            </div>
            <span class="num-mono muted-copy" style="font-size:0.78rem;" ${lot.status !== "Completed" ? `data-countdown="${lot.endsAt}"` : ""}>
              ${lot.status === "Completed" ? lot.completedDate : "Live"}
            </span>
          </div>
          <div class="lot-card-actions">
            <a href="auction-detail.html?lot=${encodeURIComponent(lot.id)}" class="btn btn-outline btn-sm" style="flex:1;">Inspect Lot</a>
            <button type="button" class="lot-watchlist-btn ${saved ? "is-saved" : ""}" data-watchlist-toggle="${lot.id}" aria-label="Toggle Watchlist for ${lot.title}" aria-pressed="${saved}">
              ${ICONS.heart}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function bindWatchlistDelegation() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-watchlist-toggle]");
      if (!btn) return;
      const lotId = btn.dataset.watchlistToggle;
      const saved = global.BidVaultState.toggleWatchlist(lotId);
      document.querySelectorAll(`[data-watchlist-toggle="${lotId}"]`).forEach((b) => {
        b.classList.toggle("is-saved", saved);
        b.setAttribute("aria-pressed", String(saved));
      });
      showToast(saved ? "Added lot to your Private Watchlist" : "Removed lot from Watchlist", "success");
      document.dispatchEvent(new CustomEvent("bidvault:watchlistChanged", { detail: { lotId, saved } }));
    });
  }

  function initHeroConstellations() {
    const firstSec = document.querySelector("main > section:first-of-type");
    if (!firstSec || firstSec.querySelector(".hero-constellation-svg")) return;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "hero-constellation-svg");
    svg.setAttribute("viewBox", "0 0 1440 760");
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = `
      <g stroke="rgba(222,193,142,0.22)" stroke-width="1">
        <path d="M90 610 L260 660 L410 540" />
        <path d="M960 110 L1140 80 L1320 205 L1360 400" />
        <circle cx="1100" cy="370" r="265" stroke-dasharray="3 8" opacity="0.5" />
      </g>
      <g fill="#f2dfb9">
        <circle cx="90" cy="610" r="2.8" />
        <circle cx="260" cy="660" r="2.2" />
        <circle cx="410" cy="540" r="3.2" />
        <circle cx="960" cy="110" r="2.4" />
        <circle cx="1140" cy="80" r="3.2" />
        <circle cx="1320" cy="205" r="2.8" />
        <circle cx="1360" cy="400" r="2.2" />
      </g>
    `;
    firstSec.insertBefore(svg, firstSec.firstChild);
  }

  function boot() {
    global.BidVaultState.init();
    if (!document.getElementById("siteHeader")) {
      global.BidVaultState.setTheme(global.BidVaultState.getTheme());
    }
    renderHeader();
    renderFooter();
    initStickyHeaderAndBackToTop();
    initSectionDotRail();
    initHeroConstellations();
    initPageTransitions();
    initRevealAndCounters();
    initMagneticAndTilt();
    initAccordions();
    initCountdowns();
    bindWatchlistDelegation();
  }

  global.BidVaultUI = {
    ICONS,
    boot,
    showToast,
    renderLotCard,
    initCountdowns,
    initMagneticAndTilt,
    initRevealAndCounters,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(window);
