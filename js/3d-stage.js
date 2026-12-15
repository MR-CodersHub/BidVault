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

  const HERO_PEDESTAL_ITEMS = [
    {
      code: "LOT-01 · Acoustic Heritage",
      title: "1908 Brass-Horn Gramophone",
      description:
        "Hand-embossed floral brass horn paired with a carved mahogany cabinet and original governor.",
      price: "$48,500",
      image: "assets/images/new/music.png",
      alt: "Vintage brass-horn gramophone on mahogany cabinet",
      scale: 1.12,
      offsetY: "-6px",
    },
    {
      code: "LOT-02 · Haute Horlogerie",
      title: "1894 Savoy Hunter Pocket Watch",
      description:
        "Deeply chased bronze-gilt hunter case with an ivory Roman dial and original fob chain.",
      price: "$125,000",
      image: "assets/images/new/pocket_watch.png",
      alt: "Antique engraved bronze hunter-case pocket watch with chain",
      scale: 1.08,
      offsetY: "-8px",
    },
    {
      code: "LOT-03 · High Jewellery",
      title: "14ct Colombian Emerald Ring",
      description:
        "Octagonal Muzo emerald haloed by diamonds atop an 18k yellow gold botanical gallery.",
      price: "$680,000",
      image: "assets/images/new/ring.png",
      alt: "18k yellow gold filigree ring set with emerald-cut green emerald and diamonds",
      scale: 1.62,
      offsetY: "2px",
    },
    {
      code: "LOT-04 · Concours Motorcars",
      title: "1911 Edwardian Brass Tourer",
      description:
        "Coachbuilt mahogany open Phaeton featuring brass radiator, hickory wheels, and period lamps.",
      price: "$340,000",
      image: "assets/images/new/vehicle.png",
      alt: "Early 1910s mahogany and brass-radiator open tourer motorcar",
      scale: 1.16,
      offsetY: "-4px",
    },
  ];

  function buildCylinderWall(wallEl) {
    if (!wallEl) return;
    const facets = 28;
    const radius = 102;
    const step = 360 / facets;
    wallEl.innerHTML = Array.from({ length: facets }, (_, i) => {
      const fluteClass = i % 2 === 1 ? " is-flute" : "";
      return `<span class="cylinder-facet${fluteClass}" style="transform: rotateY(${(i * step).toFixed(3)}deg) translateZ(${radius}px);"></span>`;
    }).join("");
  }

  function applyFaceItem(imgEl, item, isBack) {
    if (!imgEl || !item) return;
    imgEl.src = item.image;
    imgEl.alt = isBack ? "" : item.alt;
    imgEl.style.setProperty("--item-scale", String(item.scale || 1));
    imgEl.style.setProperty("--item-offset-y", item.offsetY || "0px");
  }

  function initHero3DGallery() {
    const viewport = document.getElementById("heroGalleryViewport");
    const stage = document.getElementById("heroGalleryStage");
    const rotor = document.getElementById("heroPedestalRotor");
    const wallEl = document.getElementById("heroCylinderWall");
    const flipper = document.getElementById("heroArtifactFlipper");
    const frontImg = document.getElementById("heroArtifactFrontImg");
    const backImg = document.getElementById("heroArtifactBackImg");
    if (!viewport || !stage || !rotor || !flipper || !frontImg || !backImg) return;

    const items = HERO_PEDESTAL_ITEMS;
    items.forEach((item) => {
      const pre = new Image();
      pre.src = item.image;
    });

    buildCylinderWall(wallEl);

    const cardEl = document.getElementById("heroShowcaseCard");
    const codeEl = document.getElementById("heroStageCode");
    const priceEl = document.getElementById("heroStageBid");
    const titleEl = document.getElementById("heroStageTitle");
    const descEl = document.getElementById("heroStageDesc");
    const dockEl = document.getElementById("heroStageDock");
    const prevBtn = document.getElementById("heroSlidePrev");
    const nextBtn = document.getElementById("heroSlideNext");
    const counterEl = document.getElementById("heroSlideCounter");
    const progressEl = document.getElementById("heroSlideProgress");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    let activeIdx = 0;
    let spinAngle = 14;
    let flipOffset = 0;
    let flipAnim = null;
    let autoElapsed = 0;
    const AUTO_INTERVAL = 5200;
    const SPIN_DEG_PER_SEC = 24;

    const isFrontFacing = (angleDeg) => {
      const norm = ((angleDeg % 360) + 360) % 360;
      return norm <= 90 || norm >= 270;
    };

    const syncMetadata = (idx, animateText) => {
      const item = items[idx];
      if (!item) return;

      const writeCopy = () => {
        if (codeEl) codeEl.textContent = item.code;
        if (priceEl) priceEl.textContent = item.price;
        if (titleEl) titleEl.textContent = item.title;
        if (descEl) descEl.textContent = item.description;
        if (counterEl) {
          counterEl.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;
        }
      };

      if (animateText && cardEl && !reduced) {
        cardEl.classList.add("is-updating");
        setTimeout(() => {
          writeCopy();
          cardEl.classList.remove("is-updating");
        }, 140);
      } else {
        writeCopy();
      }

      dockEl?.querySelectorAll(".showcase-dot-btn").forEach((btn, i) => {
        const active = i === idx;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
    };

    if (dockEl) {
      dockEl.innerHTML = items
        .map(
          (item, i) =>
            `<button type="button" class="showcase-dot-btn ${i === 0 ? "is-active" : ""}" role="tab" aria-selected="${i === 0}" aria-label="Show ${item.title}" data-stage-idx="${i}"></button>`
        )
        .join("");

      dockEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-stage-idx]");
        if (!btn) return;
        const targetIdx = Number(btn.dataset.stageIdx);
        if (targetIdx === activeIdx) return;
        const dir = targetIdx > activeIdx ? 1 : -1;
        goToSlide(targetIdx, dir);
      });
    }

    const goToSlide = (nextIdx, dir = 1) => {
      const targetIdx = ((nextIdx % items.length) + items.length) % items.length;
      if (targetIdx === activeIdx && !flipAnim) return;

      // Finalize any in-flight flip cleanly before starting the next flip
      if (flipAnim) {
        flipOffset = flipAnim.endOffset % 360;
        applyFaceItem(frontImg, items[activeIdx], false);
        applyFaceItem(backImg, items[activeIdx], true);
        flipAnim = null;
      }

      const nextItem = items[targetIdx];
      const currentTotal = spinAngle + flipOffset;
      const startFront = isFrontFacing(currentTotal);

      if (reduced) {
        activeIdx = targetIdx;
        applyFaceItem(frontImg, nextItem, false);
        applyFaceItem(backImg, nextItem, true);
        syncMetadata(activeIdx, false);
        autoElapsed = 0;
        return;
      }

      // Load the incoming item on the face currently facing away from the viewer
      if (startFront) {
        applyFaceItem(backImg, nextItem, true);
      } else {
        applyFaceItem(frontImg, nextItem, false);
      }

      activeIdx = targetIdx;
      autoElapsed = 0;
      if (progressEl) progressEl.style.transform = "scaleX(0)";
      syncMetadata(activeIdx, true);

      flipAnim = {
        startTime: performance.now(),
        duration: 700,
        startOffset: flipOffset,
        endOffset: flipOffset + dir * 360,
        startFront,
        syncedHiddenFace: false,
        item: nextItem,
      };
    };

    prevBtn?.addEventListener("click", () => goToSlide(activeIdx - 1, -1));
    nextBtn?.addEventListener("click", () => goToSlide(activeIdx + 1, 1));

    // Initial state
    applyFaceItem(frontImg, items[0], false);
    applyFaceItem(backImg, items[0], true);
    syncMetadata(0, false);
    rotor.style.transform = `rotateY(${spinAngle}deg)`;
    flipper.style.transform = `rotateY(${reduced ? 0 : spinAngle}deg)`;

    // Subtle pointer-tracked 3D camera gimbal
    if (fine && !reduced) {
      viewport.addEventListener("mousemove", (e) => {
        const r = viewport.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        stage.style.transform = `rotateY(${(nx * 10).toFixed(2)}deg) rotateX(${(ny * -6).toFixed(2)}deg)`;
      });
      viewport.addEventListener("mouseleave", () => {
        stage.style.transform = "rotateY(0deg) rotateX(0deg)";
      });
    }

    if (!reduced) {
      let lastTime = performance.now();
      const frame = (now) => {
        const dt = Math.min(now - lastTime, 100);
        lastTime = now;

        if (!document.hidden) {
          spinAngle = (spinAngle + (SPIN_DEG_PER_SEC * dt) / 1000) % 360;

          let hopY = 0;
          let hopScale = 1;

          if (flipAnim) {
            const p = Math.min(Math.max((now - flipAnim.startTime) / flipAnim.duration, 0), 1);
            const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
            flipOffset = flipAnim.startOffset + (flipAnim.endOffset - flipAnim.startOffset) * eased;
            hopY = -16 * Math.sin(Math.PI * p);
            hopScale = 1 + 0.08 * Math.sin(Math.PI * p);

            // Once rotated past edge-on, sync the outgoing face too so old image never peeks back
            const nowFront = isFrontFacing(spinAngle + flipOffset);
            if (!flipAnim.syncedHiddenFace && nowFront !== flipAnim.startFront) {
              if (flipAnim.startFront) {
                applyFaceItem(frontImg, flipAnim.item, false);
              } else {
                applyFaceItem(backImg, flipAnim.item, true);
              }
              flipAnim.syncedHiddenFace = true;
            }

            if (p >= 1) {
              flipOffset = ((flipAnim.endOffset % 360) + 360) % 360;
              applyFaceItem(frontImg, flipAnim.item, false);
              applyFaceItem(backImg, flipAnim.item, true);
              flipAnim = null;
            }
          } else {
            autoElapsed += dt;
            if (progressEl) {
              progressEl.style.transform = `scaleX(${Math.min(autoElapsed / AUTO_INTERVAL, 1).toFixed(4)})`;
            }
            if (autoElapsed >= AUTO_INTERVAL) {
              goToSlide(activeIdx + 1, 1);
            }
          }

          rotor.style.transform = `rotateY(${spinAngle.toFixed(2)}deg)`;
          flipper.style.transform = `translateY(${hopY.toFixed(2)}px) scale(${hopScale.toFixed(4)}) rotateY(${(spinAngle + flipOffset).toFixed(2)}deg)`;
        }

        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }
  }

  function initCategoryPrism() {
    const carousel = document.getElementById("categoryPrismCarousel");
    if (!carousel) return;
    const faces = carousel.querySelectorAll(".prism-face");
    const count = faces.length;
    if (!count) return;
    const angle = 360 / count;
    const radius = Math.round(155 / Math.tan(Math.PI / count)) + 40;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    faces.forEach((face, i) => {
      face.style.transform = `rotateY(${i * angle}deg) translateZ(${radius}px)`;
    });

    let currentIdx = 0;
    let pitchX = 0;
    let yawOffset = 0;
    let isPaused = false;

    const applyTransform = () => {
      carousel.style.transform = `translateZ(-${radius}px) rotateX(${pitchX}deg) rotateY(${-currentIdx * angle + yawOffset}deg)`;
    };

    const rotate = (idx) => {
      currentIdx = idx;
      applyTransform();
      document.querySelectorAll("[data-prism-target]").forEach((btn, i) => {
        btn.classList.toggle("is-active", i === ((currentIdx % count) + count) % count);
      });
    };

    rotate(0);

    document.getElementById("prismPrev")?.addEventListener("click", () => {
      isPaused = true;
      rotate(currentIdx - 1);
    });
    document.getElementById("prismNext")?.addEventListener("click", () => {
      isPaused = true;
      rotate(currentIdx + 1);
    });
    document.querySelectorAll("[data-prism-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        isPaused = true;
        rotate(Number(btn.dataset.prismTarget));
      });
    });

    const stage = carousel.closest(".prism-stage");
    if (stage && fine && !reduced) {
      stage.addEventListener("mouseenter", () => { isPaused = true; });
      stage.addEventListener("mousemove", (e) => {
        const r = stage.getBoundingClientRect();
        yawOffset = ((e.clientX - r.left) / r.width - 0.5) * 14;
        pitchX = ((e.clientY - r.top) / r.height - 0.5) * -10;
        applyTransform();
      });
      stage.addEventListener("mouseleave", () => {
        yawOffset = 0;
        pitchX = 0;
        isPaused = false;
        applyTransform();
      });
    }

    if (!reduced) {
      setInterval(() => {
        if (!document.hidden && !isPaused) rotate(currentIdx + 1);
      }, 4200);
    }
  }

  function initHeroGimbals() {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    document.querySelectorAll("[data-hero-gimbal]").forEach((viewport) => {
      const stage = viewport.querySelector(".hero-kinetic-stage");
      if (!stage) return;
      viewport.addEventListener("mousemove", (e) => {
        const r = viewport.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        stage.style.transform = `rotateY(${(nx * 14).toFixed(2)}deg) rotateX(${(ny * -10).toFixed(2)}deg)`;
      });
      viewport.addEventListener("mouseleave", () => {
        stage.style.transform = "rotateY(0deg) rotateX(0deg)";
      });
    });
  }

  function initAuctionHeroDeck() {
    const deck = document.getElementById("heroAuctionDeck");
    if (!deck) return;
    const cards = Array.from(deck.querySelectorAll(".deck-card"));
    if (cards.length < 3) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stateClasses = ["is-front", "is-mid", "is-back"];

    let frontIdx = 0;
    const applyOrder = () => {
      cards.forEach((card, i) => {
        card.classList.remove(...stateClasses);
        const rel = (i - frontIdx + cards.length) % cards.length;
        card.classList.add(stateClasses[Math.min(rel, 2)]);
      });
    };

    const advance = () => {
      frontIdx = (frontIdx + 1) % cards.length;
      applyOrder();
    };

    applyOrder();
    deck.addEventListener("click", advance);

    if (!reduced) {
      let paused = false;
      deck.addEventListener("mouseenter", () => { paused = true; });
      deck.addEventListener("mouseleave", () => { paused = false; });
      setInterval(() => {
        if (!document.hidden && !paused) advance();
      }, 3800);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeroGimbals();
    initAuctionHeroDeck();
  });

  global.BidVault3D = {
    initGoldParticles,
    initHero3DGallery,
    initCategoryPrism,
    initHeroGimbals,
    initAuctionHeroDeck,
  };
})(window);
