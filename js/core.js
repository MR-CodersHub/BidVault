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
    heart: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>`,
    plus: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`,
    eye: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
    eyeOff: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
    chevronDown: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`,
  };

  function getCurrentFile() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    return path === "" ? "index.html" : path;
  }

  function renderHeader() {
    const header = document.getElementById("siteHeader");
    if (!header) return;
    const current = getCurrentFile();
    const session = global.BidVaultState.getSession();

    const primaryLinks = [
      { href: "index.html", label: "Saleroom" },
      { href: "auctions.html", label: "Auctions" },
      { href: "categories.html", label: "Categories" },
      { href: "valuation.html", label: "Valuation" },
      { href: "about.html", label: "Heritage" },
      { href: "contact.html", label: "Concierge" },
    ];

    const isActive = (href) => (current === href ? "is-active" : "");

    header.innerHTML = `
      <div class="header-inner">
        <a href="index.html" class="brand-mark" aria-label="BidVault Home">
          <span class="brand-crest">${renderCrest("header", 42)}</span>
          <span class="brand-wordmark">
            <span class="brand-name">Bid<span class="brand-name-accent">Vault</span></span>
            <span class="brand-sub">Geneva · London · New York</span>
          </span>
        </a>

        <nav class="nav-desktop" aria-label="Primary Navigation">
          ${primaryLinks
            .map(
              (l) =>
                `<a href="${l.href}" class="nav-link ${isActive(l.href)}">${l.label}</a>`
            )
            .join("")}
          <div class="nav-dropdown" id="portalDropdown">
            <button type="button" class="nav-link" aria-haspopup="true" aria-expanded="false">
              Client Portal ${ICONS.chevronDown}
            </button>
            <div class="nav-dropdown-menu" role="menu">
              <a href="user-dashboard.html" role="menuitem">Bidder Dashboard</a>
              <a href="admin-dashboard.html" role="menuitem">Executive Admin</a>
              <a href="registration.html" role="menuitem">Paddle Registration</a>
              <a href="auction-detail.html" role="menuitem">Flagship Lot Room</a>
              <a href="login.html" role="menuitem">${session ? "Switch Account" : "Sign In"}</a>
              <a href="signup.html" role="menuitem">Create Account</a>
            </div>
          </div>
        </nav>

        <div class="header-actions">
          <button type="button" class="icon-btn" id="themeToggleBtn" aria-label="Toggle Light and Dark Mode" title="Toggle Theme">
            <span id="themeIconSlot">${ICONS.sun}</span>
          </button>
          <a href="${session ? (session.role === "admin" ? "admin-dashboard.html" : "user-dashboard.html") : "login.html"}" class="btn btn-outline btn-sm header-cta">
            ${session ? (session.role === "admin" ? "Admin Vault" : "My Vault") : "Client Sign In"}
          </a>
          <a href="registration.html" class="btn btn-primary btn-sm header-cta">Register Paddle</a>
          <button type="button" class="icon-btn mobile-menu-toggle" id="mobileMenuBtn" aria-label="Open Navigation Menu" aria-expanded="false">
            ${ICONS.menu}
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
      { href: "auction-detail.html", label: "Flagship Lot Detail" },
      { href: "registration.html", label: "Bidder Registration" },
      { href: "user-dashboard.html", label: "User Dashboard" },
      { href: "admin-dashboard.html", label: "Admin Dashboard" },
      { href: "login.html", label: "Client Sign In" },
      { href: "signup.html", label: "Create Account" },
    ];

    drawer.innerHTML = `
      <button type="button" class="icon-btn mobile-drawer-close" id="mobileCloseBtn" aria-label="Close Navigation Menu">
        ${ICONS.close}
      </button>
      <div>
        <a href="index.html" class="brand-mark mb-2" aria-label="BidVault Home">
          <span class="brand-crest">${renderCrest("drawer", 42)}</span>
          <span class="brand-wordmark">
            <span class="brand-name">Bid<span class="brand-name-accent">Vault</span></span>
            <span class="brand-sub">Private Saleroom Directory</span>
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

    const dropdown = document.getElementById("portalDropdown");
    const dropBtn = dropdown?.querySelector("button");
    dropBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = dropdown.classList.toggle("is-open");
      dropBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", () => {
      dropdown?.classList.remove("is-open");
      dropBtn?.setAttribute("aria-expanded", "false");
    });

    initThemeToggle();
  }

  function renderFooter() {
    const footer = document.getElementById("siteFooter");
    if (!footer) return;
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="index.html" class="brand-mark">
              <span class="brand-crest brand-crest--lg">${renderCrest("footer", 48)}</span>
              <span class="brand-wordmark">
                <span class="brand-name">Bid<span class="brand-name-accent">Vault</span></span>
                <span class="brand-sub">Auction &amp; Valuation House</span>
              </span>
            </a>
            <p class="muted-copy mt-2" style="max-width: 34ch;">
              An international auction institution & private valuation atelier dedicated to architectural estates, museum-grade fine art, haute horlogerie and sovereign rarities.
            </p>
            <div class="mt-2">
              <span class="badge badge-sim">Simulated Demo Platform · No Real Financial Transactions</span>
            </div>
          </div>

          <div>
            <h3 class="footer-col-title">Auctions & Assets</h3>
            <ul class="footer-links">
              <li><a href="auctions.html">Live & Upcoming Lots</a></li>
              <li><a href="categories.html">Asset Categories</a></li>
              <li><a href="auction-detail.html">Flagship Lot Room</a></li>
              <li><a href="valuation.html">Valuation Services</a></li>
            </ul>
          </div>

          <div>
            <h3 class="footer-col-title">The House</h3>
            <ul class="footer-links">
              <li><a href="about.html">Heritage & Specialists</a></li>
              <li><a href="contact.html">Global Salerooms</a></li>
              <li><a href="registration.html">Paddle Registration</a></li>
              <li><a href="maintenance.html">Vault Status Notice</a></li>
            </ul>
          </div>

          <div>
            <h3 class="footer-col-title">Client Vault</h3>
            <ul class="footer-links">
              <li><a href="login.html">Bidder Sign In</a></li>
              <li><a href="signup.html">Collector Membership</a></li>
              <li><a href="user-dashboard.html">User Dashboard</a></li>
              <li><a href="admin-dashboard.html">Admin Console</a></li>
            </ul>
          </div>

          <div>
            <h3 class="footer-col-title">Geneva Flagship</h3>
            <p class="muted-copy">Rue du Rhône 42, 1204 Genève<br>concierge@bidvault-vault.example<br>+41 22 518 0940</p>
            <p class="muted-copy mt-1"><a href="404.html" style="text-decoration: underline;">Archive Lookup (404 Demo)</a></p>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} BidVault International Auction House. Portfolio Showcase Experience.</span>
          <span>Simulated bids & demo valuations persist locally in your browser.</span>
        </div>
      </div>
    `;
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
  }

  function initStickyHeaderAndBackToTop() {
    const header = document.getElementById("siteHeader");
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
        const progress = Math.min((now - start) / duration, 1);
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
