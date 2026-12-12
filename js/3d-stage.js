/* ==========================================================================
   BidVault — Interactive 3D Gallery Stage, Gold Particle Field & 3D Prism
   ========================================================================== */

(function (global) {
  function initGoldParticles(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);
    const count = window.innerWidth < 768 ? 22 : 48;
    const motes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.9 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.15 - Math.random() * 0.35,
      alpha: 0.2 + Math.random() * 0.65,
    }));

    const onResize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", onResize);

    let rafId = null;
    const draw = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(draw);
        return;
      }
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -10) {
          m.y = h + 10;
          m.x = Math.random() * w;
        }
        if (m.x < -10) m.x = w + 10;
        if (m.x > w + 10) m.x = -10;

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        const isLight = document.documentElement.getAttribute("data-theme") === "light";
        ctx.fillStyle = isLight ? `rgba(166, 133, 80, ${m.alpha * 0.72})` : `rgba(222, 193, 142, ${m.alpha})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }

  function initHero3DGallery() {
    const viewport = document.getElementById("heroGalleryViewport");
    const stage = document.getElementById("heroGalleryStage");
    if (!viewport || !stage) return;

    const lots = (global.BidVaultState?.getLots() || []).slice(0, 4);
    if (!lots.length) return;

    const imgEl = document.getElementById("heroStageImg");
    const titleEl = document.getElementById("heroStageTitle");
    const bidEl = document.getElementById("heroStageBid");
    const codeEl = document.getElementById("heroStageCode");
    const linkEl = document.getElementById("heroStageLink");
    const dockEl = document.getElementById("heroStageDock");

    let activeIdx = 0;

    const setStageLot = (idx) => {
      activeIdx = idx % lots.length;
      const lot = lots[activeIdx];
      if (!lot) return;
      if (imgEl) {
        imgEl.style.opacity = "0.2";
        setTimeout(() => {
          imgEl.src = lot.image;
          imgEl.alt = lot.title;
          imgEl.style.opacity = "1";
        }, 160);
      }
      if (titleEl) titleEl.textContent = lot.title;
      if (bidEl) bidEl.textContent = global.BidVaultState.formatCurrency(lot.currentBid);
      if (codeEl) codeEl.textContent = `${lot.lotCode} · ${lot.saleroom}`;
      if (linkEl) linkEl.href = `auction-detail.html?lot=${encodeURIComponent(lot.id)}`;

      dockEl?.querySelectorAll(".stage-dot-btn").forEach((b, i) => {
        b.classList.toggle("is-active", i === activeIdx);
      });
    };

    if (dockEl) {
      dockEl.innerHTML = lots
        .map(
          (lot, i) =>
            `<button type="button" class="stage-dot-btn ${i === 0 ? "is-active" : ""}" data-stage-idx="${i}">${lot.lotCode}</button>`
        )
        .join("");

      dockEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-stage-idx]");
        if (!btn) return;
        setStageLot(Number(btn.dataset.stageIdx));
      });
    }

    setStageLot(0);

    // Subtle Pointer 3D Camera Gimbal
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (fine && !reduced) {
      viewport.addEventListener("mousemove", (e) => {
        const r = viewport.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        stage.style.transform = `rotateY(${nx * 14}deg) rotateX(${ny * -10}deg)`;
      });
      viewport.addEventListener("mouseleave", () => {
        stage.style.transform = "rotateY(0deg) rotateX(0deg)";
      });
    }

    // Gentle auto-cycle every 6.5s unless reduced motion
    if (!reduced) {
      setInterval(() => {
        if (!document.hidden) setStageLot((activeIdx + 1) % lots.length);
      }, 6500);
    }
  }

  function initCategoryPrism() {
    const carousel = document.getElementById("categoryPrismCarousel");
    if (!carousel) return;
    const faces = carousel.querySelectorAll(".prism-face");
    const count = faces.length;
    if (!count) return;
    const angle = 360 / count;
    const radius = Math.round(165 / Math.tan(Math.PI / count)) + 45;

    faces.forEach((face, i) => {
      face.style.transform = `rotateY(${i * angle}deg) translateZ(${radius}px)`;
    });

    let currentIdx = 0;
    const rotate = (idx) => {
      currentIdx = idx;
      carousel.style.transform = `translateZ(-${radius}px) rotateY(${-currentIdx * angle}deg)`;
      document.querySelectorAll("[data-prism-target]").forEach((btn, i) => {
        btn.classList.toggle("is-active", i === ((currentIdx % count) + count) % count);
      });
    };

    rotate(0);

    document.getElementById("prismPrev")?.addEventListener("click", () => rotate(currentIdx - 1));
    document.getElementById("prismNext")?.addEventListener("click", () => rotate(currentIdx + 1));
    document.querySelectorAll("[data-prism-target]").forEach((btn) => {
      btn.addEventListener("click", () => rotate(Number(btn.dataset.prismTarget)));
    });
  }

  global.BidVault3D = {
    initGoldParticles,
    initHero3DGallery,
    initCategoryPrism,
  };
})(window);
