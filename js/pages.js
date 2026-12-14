/* ==========================================================================
   BidVault — Page-Specific Interactive Controllers (ES6 Vanilla JS)
   ========================================================================== */

(function (global) {
  const S = () => global.BidVaultState;
  const UI = () => global.BidVaultUI;
  const D = () => global.BIDVAULT_DATA;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     HOME PAGE
     ------------------------------------------------------------------------ */
  function initHome() {
    global.BidVault3D?.initGoldParticles("heroParticles");
    global.BidVault3D?.initHero3DGallery();

    const rail = document.getElementById("homeFeaturedRail");
    if (rail) {
      const lots = S().getLots().filter((l) => l.status !== "Completed").slice(0, 6);
      rail.innerHTML = lots
        .map((lot) => `<div class="cinema-slide">${UI().renderLotCard(lot)}</div>`)
        .join("");
      UI().initCountdowns();
      UI().initMagneticAndTilt();

      document.getElementById("railPrev")?.addEventListener("click", () => {
        rail.scrollBy({ left: -390, behavior: "smooth" });
      });
      document.getElementById("railNext")?.addEventListener("click", () => {
        rail.scrollBy({ left: 390, behavior: "smooth" });
      });
    }

    // Mini Valuation Estimate Preview Widget
    const estForm = document.getElementById("homeEstimatorForm");
    const estOut = document.getElementById("homeEstimatorResult");
    estForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const cat = document.getElementById("homeEstCategory")?.value || "Fine Art";
      const val = Number(document.getElementById("homeEstBase")?.value || 0);
      const prov = Number(document.getElementById("homeEstProvenance")?.value || 1);
      if (!val || val < 1000) {
        UI().showToast("Enter a baseline asset value of at least $1,000.", "error");
        return;
      }
      const multMap = {
        "Fine Art": [1.08, 1.38],
        "Luxury Estates": [1.02, 1.22],
        "Haute Horlogerie & Jewellery": [1.12, 1.45],
        "Rare Antiques": [1.05, 1.32],
        "Collectible Motorcars": [1.1, 1.42],
      };
      const [lo, hi] = multMap[cat] || [1.05, 1.3];
      const lowEst = Math.round(val * lo * prov);
      const highEst = Math.round(val * hi * prov);
      if (estOut) {
        estOut.innerHTML = `
          <div class="glass-panel" style="padding:1.25rem;">
            <span class="eyebrow">Indicative Simulated Range (${escapeHtml(cat)})</span>
            <p class="display-sm num-mono mt-1 text-gold-gradient">${S().formatCurrency(lowEst)} — ${S().formatCurrency(highEst)}</p>
            <p class="muted-copy mt-1">Preliminary algorithmic range only. Formal USPAP-aligned appraisals require physical inspection.</p>
          </div>
        `;
      }
    });
  }

  /* ------------------------------------------------------------------------
     ABOUT PAGE
     ------------------------------------------------------------------------ */
  function initAbout() {
    const timeline = document.getElementById("heritageTimeline");
    const stageImg = document.getElementById("heritageStageImg");
    const stageYear = document.getElementById("heritageStageYear");
    const stageTitle = document.getElementById("heritageStageTitle");
    const stageBody = document.getElementById("heritageStageBody");

    const milestones = D()?.heritageMilestones || [];
    if (timeline && milestones.length) {
      const selectMilestone = (idx) => {
        const m = milestones[idx];
        if (!m) return;
        timeline.querySelectorAll(".timeline-milestone").forEach((el, i) => {
          el.classList.toggle("is-active", i === idx);
        });
        if (stageImg) stageImg.src = m.image;
        if (stageYear) stageYear.textContent = m.year;
        if (stageTitle) stageTitle.textContent = m.title;
        if (stageBody) stageBody.textContent = m.description;
      };

      timeline.addEventListener("click", (e) => {
        const card = e.target.closest("[data-milestone-idx]");
        if (!card) return;
        selectMilestone(Number(card.dataset.milestoneIdx));
      });
      selectMilestone(0);
    }

    // Methodology Pillar Tabs
    const tabBtns = document.querySelectorAll("[data-method-tab]");
    const methodBody = document.getElementById("methodologyTabContent");
    const pillars = D()?.methodologyPillars || {};
    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.methodTab;
        tabBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        const p = pillars[key];
        if (p && methodBody) {
          methodBody.innerHTML = `
            <span class="eyebrow">${escapeHtml(p.tag)}</span>
            <h3 class="display-md mt-1">${escapeHtml(p.title)}</h3>
            <p class="lead-copy mt-1">${escapeHtml(p.summary)}</p>
            <ul class="mt-2" style="display:grid;gap:0.65rem;">
              ${p.points.map((pt) => `<li class="muted-copy">✦ <strong style="color:var(--text-primary);">${escapeHtml(pt)}</strong></li>`).join("")}
            </ul>
          `;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     AUCTION LISTINGS PAGE
     ------------------------------------------------------------------------ */
  function initAuctions() {
    const liveContainer = document.getElementById("liveShowcaseGrid");
    const upcomingContainer = document.getElementById("upcomingCollectionsGrid");
    const completedContainer = document.getElementById("completedAuctionsGrid");
    const catalogContainer = document.getElementById("filteredCatalogGrid");
    const countLabel = document.getElementById("catalogResultsCount");

    const allLots = S().getLots();

    if (liveContainer) {
      liveContainer.innerHTML = allLots
        .filter((l) => l.status === "Live")
        .slice(0, 3)
        .map(UI().renderLotCard)
        .join("");
    }
    if (upcomingContainer) {
      upcomingContainer.innerHTML = allLots
        .filter((l) => l.status === "Upcoming")
        .slice(0, 3)
        .map(UI().renderLotCard)
        .join("");
    }
    if (completedContainer) {
      completedContainer.innerHTML = allLots
        .filter((l) => l.status === "Completed")
        .slice(0, 3)
        .map(UI().renderLotCard)
        .join("");
    }

    const searchInput = document.getElementById("auctionSearchInput");
    const categorySelect = document.getElementById("auctionCategoryFilter");
    const statusSelect = document.getElementById("auctionStatusFilter");
    const sortSelect = document.getElementById("auctionSortSelect");
    const resetBtn = document.getElementById("auctionFilterReset");

    const params = new URLSearchParams(window.location.search);
    if (params.get("category") && categorySelect) {
      categorySelect.value = params.get("category");
    }
    if (params.get("search") && searchInput) {
      searchInput.value = params.get("search");
    }

    const renderFiltered = () => {
      if (!catalogContainer) return;
      const q = (searchInput?.value || "").trim().toLowerCase();
      const cat = categorySelect?.value || "All";
      const status = statusSelect?.value || "All";
      const sort = sortSelect?.value || "featured";

      let list = S().getLots().filter((lot) => {
        const matchesQ =
          !q ||
          lot.title.toLowerCase().includes(q) ||
          lot.lotCode.toLowerCase().includes(q) ||
          lot.saleroom.toLowerCase().includes(q) ||
          lot.category.toLowerCase().includes(q);
        const matchesCat = cat === "All" || lot.category === cat;
        const matchesStatus = status === "All" || lot.status === status;
        return matchesQ && matchesCat && matchesStatus;
      });

      if (sort === "bid-desc") list.sort((a, b) => b.currentBid - a.currentBid);
      else if (sort === "bid-asc") list.sort((a, b) => a.currentBid - b.currentBid);
      else if (sort === "ending") list.sort((a, b) => new Date(a.endsAt) - new Date(b.endsAt));

      if (countLabel) countLabel.textContent = `${list.length} Lot${list.length === 1 ? "" : "s"} Catalogued`;

      catalogContainer.innerHTML = list.length
        ? list.map(UI().renderLotCard).join("")
        : `<div class="glass-panel" style="padding:2.5rem;grid-column:1/-1;text-align:center;">
             <h3 class="display-sm">No Matching Lots Found</h3>
             <p class="muted-copy mt-1">Adjust your category or keyword criteria to explore our active vault.</p>
           </div>`;

      UI().initCountdowns();
      UI().initMagneticAndTilt();
    };

    [searchInput, categorySelect, statusSelect, sortSelect].forEach((ctrl) => {
      ctrl?.addEventListener("input", renderFiltered);
      ctrl?.addEventListener("change", renderFiltered);
    });

    resetBtn?.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      if (categorySelect) categorySelect.value = "All";
      if (statusSelect) statusSelect.value = "All";
      if (sortSelect) sortSelect.value = "featured";
      renderFiltered();
    });

    renderFiltered();
  }

  /* ------------------------------------------------------------------------
     CATEGORIES PAGE
     ------------------------------------------------------------------------ */
  function initCategories() {
    global.BidVault3D?.initCategoryPrism();

    const switcherBtns = document.querySelectorAll("[data-collection-filter]");
    const collectionGrid = document.getElementById("categoryFeaturedLots");

    const renderCollection = (cat) => {
      if (!collectionGrid) return;
      const lots = S().getLots().filter((l) => cat === "All" || l.category === cat).slice(0, 6);
      collectionGrid.innerHTML = lots.map(UI().renderLotCard).join("");
      UI().initCountdowns();
      UI().initMagneticAndTilt();
    };

    switcherBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        switcherBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderCollection(btn.dataset.collectionFilter);
      });
    });
    renderCollection("All");
  }

  /* ------------------------------------------------------------------------
     VALUATION SERVICES PAGE
     ------------------------------------------------------------------------ */
  function drawMarketChart(canvasId, seriesKey = "all") {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.offsetWidth || 640;
    const h = canvas.offsetHeight || 280;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    const seriesMap = {
      all: [100, 114, 129, 141, 158, 179, 196],
      art: [100, 118, 134, 149, 172, 191, 218],
      watches: [100, 122, 148, 165, 192, 210, 238],
      estates: [100, 108, 119, 128, 142, 156, 171],
    };
    const years = ["2020", "2021", "2022", "2023", "2024", "2025", "2026"];
    const pts = seriesMap[seriesKey] || seriesMap.all;

    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const useDarkCanvasPalette = !isLight || Boolean(canvas.closest("main > section:first-of-type"));
    const gridColor = useDarkCanvasPalette ? "rgba(222,193,142,0.14)" : "rgba(49,49,51,0.09)";
    const textColor = useDarkCanvasPalette ? "#d4d3cf" : "#535356";
    const lineColor = useDarkCanvasPalette ? "#dec18e" : "#8d7b59";

    ctx.clearRect(0, 0, w, h);
    const padL = 48;
    const padR = 24;
    const padT = 24;
    const padB = 34;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const minV = 90;
    const maxV = 250;

    ctx.font = "11px monospace";
    for (let i = 0; i <= 4; i++) {
      const y = padT + (plotH * i) / 4;
      const val = Math.round(maxV - ((maxV - minV) * i) / 4);
      ctx.strokeStyle = gridColor;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(w - padR, y);
      ctx.stroke();
      ctx.fillStyle = textColor;
      ctx.fillText(val + "", 8, y + 4);
    }

    const coords = pts.map((v, idx) => ({
      x: padL + (plotW * idx) / (pts.length - 1),
      y: padT + plotH - ((v - minV) / (maxV - minV)) * plotH,
      v,
    }));

    const grad = ctx.createLinearGradient(0, padT, 0, h - padB);
    grad.addColorStop(0, useDarkCanvasPalette ? "rgba(222,193,142,0.28)" : "rgba(177,163,130,0.28)");
    grad.addColorStop(1, "rgba(222,193,142,0)");

    ctx.beginPath();
    ctx.moveTo(coords[0].x, h - padB);
    coords.forEach((c) => ctx.lineTo(c.x, c.y));
    ctx.lineTo(coords[coords.length - 1].x, h - padB);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    coords.forEach((c, i) => (i === 0 ? ctx.moveTo(c.x, c.y) : ctx.lineTo(c.x, c.y)));
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    coords.forEach((c, idx) => {
      ctx.beginPath();
      ctx.arc(c.x, c.y, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = lineColor;
      ctx.fill();
      ctx.fillStyle = textColor;
      ctx.fillText(years[idx], c.x - 14, h - 10);
    });
  }

  function initValuation() {
    let activeSeries = "all";
    drawMarketChart("valuationIndexChart", activeSeries);
    document.querySelectorAll("[data-chart-series]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSeries = btn.dataset.chartSeries;
        document.querySelectorAll("[data-chart-series]").forEach((b) => b.classList.toggle("is-active", b === btn));
        drawMarketChart("valuationIndexChart", activeSeries);
      });
    });
    document.addEventListener("bidvault:themeChanged", () => drawMarketChart("valuationIndexChart", activeSeries));

    // Valuation Type Comparator Tabs
    const valModes = {
      auction: {
        title: "Saleroom Auction Estimate (Low / High)",
        desc: "Calibrated from recent international hammer realizations, active collector demand curves, and reserve strategy to optimize competitive saleroom bidding.",
        turnaround: "5–7 Business Days",
        standard: "IVS / RICS Comparative Hammer Index",
      },
      insurance: {
        title: "Insurance Replacement Valuation",
        desc: "Establishes full retail replacement coverage value reflecting bespoke artisan reconstruction, provenance scarcity, and current gallery acquisition costs.",
        turnaround: "7–10 Business Days",
        standard: "USPAP Private Underwriting Standard",
      },
      probate: {
        title: "Fair Market & Fiduciary Estate Valuation",
        desc: "Legally defensible archival valuation tailored for estate trustees, cross-border tax planning, family offices, and museum philanthropic endowments.",
        turnaround: "10–14 Business Days",
        standard: "USPAP & IRS / HMRC Estate Compliance",
      },
    };
    const modeOutput = document.getElementById("valuationModeOutput");
    document.querySelectorAll("[data-val-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-val-mode]").forEach((b) => b.classList.toggle("is-active", b === btn));
        const info = valModes[btn.dataset.valMode];
        if (info && modeOutput) {
          modeOutput.innerHTML = `
            <h3 class="display-sm">${escapeHtml(info.title)}</h3>
            <p class="lead-copy mt-1">${escapeHtml(info.desc)}</p>
            <div class="flex-wrap-gap mt-2">
              <span class="badge badge-upcoming">Turnaround: ${escapeHtml(info.turnaround)}</span>
              <span class="badge">${escapeHtml(info.standard)}</span>
            </div>
          `;
        }
      });
    });

    // Valuation Enquiry Form
    const form = document.getElementById("valuationRequestForm");
    const statusBox = document.getElementById("valuationFormFeedback");
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const ownerName = document.getElementById("valOwnerName")?.value.trim();
      const email = document.getElementById("valOwnerEmail")?.value.trim();
      const assetTitle = document.getElementById("valAssetTitle")?.value.trim();
      const category = document.getElementById("valCategory")?.value;
      const estimatedValue = document.getElementById("valEstValue")?.value.trim();
      const conditionNotes = document.getElementById("valConditionNotes")?.value.trim();

      if (!ownerName || !email || !email.includes("@") || !assetTitle) {
        UI().showToast("Please complete owner name, valid email, and asset title.", "error");
        return;
      }

      const rec = S().addValuation({
        ownerName,
        email,
        assetTitle,
        category,
        estimatedValue: estimatedValue || "Requested Appraisal",
        conditionNotes,
      });

      if (statusBox) {
        statusBox.innerHTML = `
          <div class="glass-panel" style="padding:1.35rem;border-color:var(--status-success);">
            <span class="badge badge-completed">Dossier Logged · ${escapeHtml(rec.id)}</span>
            <h4 class="display-sm mt-1">Valuation Request Received</h4>
            <p class="muted-copy mt-1">Assigned to ${escapeHtml(rec.assignedSpecialist)}. You can track or modify this demo appraisal inside the Admin Dashboard.</p>
          </div>
        `;
      }
      form.reset();
      UI().showToast(`Appraisal request ${rec.id} logged.`, "success");
    });
  }

  /* ------------------------------------------------------------------------
     AUCTION DETAIL PAGE
     ------------------------------------------------------------------------ */
  function initAuctionDetail() {
    const params = new URLSearchParams(window.location.search);
    const lotId = params.get("lot");
    const lot = S().getLotById(lotId);
    if (!lot) return;

    const fmt = S().formatCurrency;
    const setTxt = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };

    setTxt("detailCrumbTitle", lot.title);
    setTxt("detailLotCode", `${lot.lotCode} · ${lot.saleroom}`);
    setTxt("detailTitle", lot.title);
    setTxt("detailSubtitle", `${lot.maker} · ${lot.era}`);
    setTxt("detailCategoryBadge", lot.category);
    setTxt("detailDescription", lot.description);
    setTxt("detailDimensions", lot.dimensions);
    setTxt("detailCondition", lot.condition);
    setTxt("detailEstimateRange", `${fmt(lot.estimateLow)} — ${fmt(lot.estimateHigh)}`);
    setTxt("detailInsuranceValue", fmt(Math.round(lot.estimateHigh * 1.28)));
    setTxt("detailReserveStatus", lot.currentBid >= lot.estimateLow ? "Reserve Surpassed" : "Reserve Active");
    setTxt("detailCurrentBid", fmt(lot.currentBid));
    setTxt("detailBidCount", `${lot.bidCount} Simulated Bids`);
    setTxt("detailIncrement", fmt(lot.increment || 5000));

    const cdEl = document.getElementById("detailCountdown");
    if (cdEl) {
      if (lot.status === "Completed") {
        cdEl.innerHTML = `<span class="badge badge-completed">Hammer Realized · ${escapeHtml(lot.completedDate || "Archive")}</span>`;
      } else {
        cdEl.setAttribute("data-countdown", lot.endsAt);
        UI().initCountdowns();
      }
    }

    const provList = document.getElementById("detailProvenanceList");
    if (provList && lot.provenance) {
      provList.innerHTML = lot.provenance
        .map((p) => `<li class="timeline-milestone is-active"><strong>${escapeHtml(p)}</strong></li>`)
        .join("");
    }

    // 3D Asset Inspector Gallery & Zoom Loupe
    const mainImg = document.getElementById("detailMainImg");
    const frame = document.getElementById("detailInspectorFrame");
    const thumbs = document.getElementById("detailThumbStrip");
    const galleryImages = lot.gallery && lot.gallery.length ? lot.gallery : [lot.image];

    if (mainImg) {
      mainImg.src = galleryImages[0];
      mainImg.alt = lot.title;
    }

    if (thumbs) {
      thumbs.innerHTML = galleryImages
        .map(
          (src, idx) =>
            `<button type="button" class="inspector-thumb ${idx === 0 ? "is-active" : ""}" data-thumb-idx="${idx}" aria-label="View angle ${idx + 1}">
               <img src="${src}" alt="${escapeHtml(lot.title)} view ${idx + 1}">
             </button>`
        )
        .join("");

      thumbs.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-thumb-idx]");
        if (!btn || !mainImg) return;
        const idx = Number(btn.dataset.thumbIdx);
        mainImg.src = galleryImages[idx];
        thumbs.querySelectorAll(".inspector-thumb").forEach((t, i) => t.classList.toggle("is-active", i === idx));
      });
    }

    let angleDeg = 0;
    document.getElementById("inspectorRotateLeft")?.addEventListener("click", () => {
      angleDeg -= 12;
      if (frame) frame.style.transform = `perspective(1200px) rotateY(${angleDeg}deg)`;
    });
    document.getElementById("inspectorRotateRight")?.addEventListener("click", () => {
      angleDeg += 12;
      if (frame) frame.style.transform = `perspective(1200px) rotateY(${angleDeg}deg)`;
    });
    document.getElementById("inspectorResetView")?.addEventListener("click", () => {
      angleDeg = 0;
      frame?.classList.remove("is-zoomed");
      if (frame) frame.style.transform = "";
      if (mainImg) mainImg.style.transformOrigin = "center center";
    });

    const zoomBtn = document.getElementById("inspectorZoomToggle");
    const toggleZoom = () => {
      const z = frame?.classList.toggle("is-zoomed");
      if (zoomBtn) zoomBtn.textContent = z ? "Exit Magnifier" : "Magnify 1.75×";
    };
    zoomBtn?.addEventListener("click", toggleZoom);
    frame?.addEventListener("click", toggleZoom);
    frame?.addEventListener("mousemove", (e) => {
      if (!frame.classList.contains("is-zoomed") || !mainImg) return;
      const r = frame.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      mainImg.style.transformOrigin = `${x}% ${y}%`;
    });

    // Watchlist Sync
    const watchBtn = document.getElementById("detailWatchlistBtn");
    if (watchBtn) {
      watchBtn.setAttribute("data-watchlist-toggle", lot.id);
      const saved = S().isWatchlisted(lot.id);
      watchBtn.classList.toggle("is-saved", saved);
      watchBtn.setAttribute("aria-pressed", String(saved));
    }

    // Simulated Bid Ledger & Form
    const ledgerEl = document.getElementById("detailBidLedger");
    const customInput = document.getElementById("detailBidAmount");
    const minNext = () => Number(S().getLotById(lot.id).currentBid) + Number(lot.increment || 5000);

    const renderLedger = () => {
      const freshLot = S().getLotById(lot.id);
      setTxt("detailCurrentBid", fmt(freshLot.currentBid));
      setTxt("detailBidCount", `${freshLot.bidCount} Simulated Bids`);
      if (customInput) customInput.value = minNext();

      const bids = S().getBids(lot.id);
      if (ledgerEl) {
        ledgerEl.innerHTML = bids.length
          ? bids
              .map(
                (b, idx) => `
              <div class="bid-ledger-row ${idx === 0 ? "is-leading" : ""}">
                <div>
                  <strong style="display:block;">${escapeHtml(b.bidderName)} <span class="muted-copy num-mono">(${escapeHtml(b.paddleId)})</span></strong>
                  <span class="muted-copy">${new Date(b.timestamp).toLocaleString()} · Simulated Entry</span>
                </div>
                <div style="text-align:right;">
                  <span class="num-mono" style="color:var(--accent-ink);font-weight:600;">${fmt(b.amount)}</span>
                  <span class="muted-copy" style="display:block;font-size:0.72rem;">${escapeHtml(b.status)}</span>
                </div>
              </div>`
              )
              .join("")
          : `<p class="muted-copy">Opening reserve posted. Be the first to enter a simulated bid.</p>`;
      }
    };

    document.querySelectorAll("[data-quick-increment]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mult = Number(btn.dataset.quickIncrement || 1);
        const fresh = S().getLotById(lot.id);
        if (customInput) customInput.value = Number(fresh.currentBid) + Number(fresh.increment || 5000) * mult;
      });
    });

    document.getElementById("detailBidForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const amount = Number(customInput?.value || 0);
      const res = S().placeSimulatedBid(lot.id, amount);
      const feedback = document.getElementById("detailBidFeedback");
      if (!res.ok) {
        if (feedback) feedback.innerHTML = `<span style="color:var(--status-danger);">${escapeHtml(res.error)}</span>`;
        UI().showToast(res.error, "error");
        return;
      }
      if (feedback) {
        feedback.innerHTML = `<span style="color:var(--status-success);">Simulated bid of ${fmt(amount)} recorded locally.</span>`;
      }
      renderLedger();
      UI().showToast(`Simulated bid placed: ${fmt(amount)}`, "success");
    });

    renderLedger();
  }

  /* ------------------------------------------------------------------------
     REGISTRATION PAGE
     ------------------------------------------------------------------------ */
  function initRegistration() {
    const form = document.getElementById("bidderRegistrationForm");
    const docInput = document.getElementById("regIdDocument");
    const docPreview = document.getElementById("regDocPreview");
    const cardOutput = document.getElementById("regConfirmationOutput");

    docInput?.addEventListener("change", () => {
      const file = docInput.files?.[0];
      if (docPreview) {
        docPreview.textContent = file
          ? `Attached (Local Preview): ${file.name} (${Math.round(file.size / 1024)} KB)`
          : "No document attached yet.";
      }
    });

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fullName = document.getElementById("regFullName")?.value.trim();
      const email = document.getElementById("regEmail")?.value.trim();
      const phone = document.getElementById("regPhone")?.value.trim();
      const nationality = document.getElementById("regNationality")?.value.trim();
      const saleroom = document.getElementById("regSaleroom")?.value;
      const tier = document.getElementById("regTier")?.value;
      const terms = document.getElementById("regTermsCheck")?.checked;

      if (!fullName || !email || !email.includes("@") || !phone || !terms) {
        UI().showToast("Complete required personal details, email, phone, and accept conditions.", "error");
        return;
      }

      const rec = S().addRegistration({ fullName, email, phone, nationality, saleroom, tier });
      if (cardOutput) {
        cardOutput.innerHTML = `
          <div class="paddle-card-3d">
            <span class="badge badge-completed">${escapeHtml(rec.status)}</span>
            <h3 class="display-md mt-2">${escapeHtml(rec.fullName)}</h3>
            <p class="muted-copy" style="color:#d6cbb8;">${escapeHtml(rec.tier)} · Preferred Saleroom: ${escapeHtml(rec.saleroom)}</p>
            <div class="mt-2 pt-2" style="border-top:1px solid rgba(212,175,106,0.3);padding-top:1rem;display:flex;justify-content:space-between;align-items:center;">
              <div>
                <span style="font-size:0.68rem;letter-spacing:0.18em;text-transform:uppercase;color:var(--gold);">Assigned Demo Paddle</span>
                <div class="display-sm num-mono text-gold-gradient">${escapeHtml(rec.paddleNumber)}</div>
              </div>
              <a href="user-dashboard.html" class="btn btn-primary btn-sm">Open Bidder Vault</a>
            </div>
          </div>
        `;
        cardOutput.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      UI().showToast(`Provisional Paddle ${rec.paddleNumber} issued.`, "success");
    });
  }

  /* ------------------------------------------------------------------------
     CONTACT PAGE
     ------------------------------------------------------------------------ */
  function initContact() {
    const cityButtons = document.querySelectorAll("[data-saleroom-city]");
    const detailPanel = document.getElementById("saleroomCityPanel");
    const offices = D()?.saleroomOffices || {};

    cityButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        cityButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
        const o = offices[btn.dataset.saleroomCity];
        if (o && detailPanel) {
          detailPanel.innerHTML = `
            <span class="eyebrow">${escapeHtml(o.region)}</span>
            <h3 class="display-md mt-1">${escapeHtml(o.city)} Flagship Saleroom</h3>
            <p class="lead-copy mt-1">${escapeHtml(o.address)}</p>
            <div class="grid-2 mt-2">
              <div class="glass-panel" style="padding:1rem;"><span class="muted-copy">Private Desk</span><strong style="display:block;" class="num-mono mt-1">${escapeHtml(o.phone)}</strong></div>
              <div class="glass-panel" style="padding:1rem;"><span class="muted-copy">Viewing Hours</span><strong style="display:block;" class="mt-1">${escapeHtml(o.hours)}</strong></div>
            </div>
          `;
        }
      });
    });

    const form = document.getElementById("contactEnquiryForm");
    const out = document.getElementById("contactFormStatus");
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contactName")?.value.trim();
      const email = document.getElementById("contactEmail")?.value.trim();
      const subject = document.getElementById("contactSubject")?.value;
      const message = document.getElementById("contactMessage")?.value.trim();
      if (!name || !email || !email.includes("@") || !message) {
        UI().showToast("Please provide your name, valid email, and enquiry details.", "error");
        return;
      }
      const rec = S().addEnquiry({ name, email, subject, message });
      if (out) {
        out.innerHTML = `<div class="glass-panel" style="padding:1.15rem;border-color:var(--status-success);">Enquiry reference <strong class="num-mono">${escapeHtml(rec.id)}</strong> received by our Private Client Concierge.</div>`;
      }
      form.reset();
      UI().showToast("Concierge enquiry transmitted.", "success");
    });
  }

  /* ------------------------------------------------------------------------
     LOGIN PAGE
     ------------------------------------------------------------------------ */
  function initLogin() {
    const emailInput = document.getElementById("loginEmail");
    const passInput = document.getElementById("loginPassword");
    const toggleBtn = document.getElementById("loginPassToggle");
    const rememberCheck = document.getElementById("loginRemember");
    const feedback = document.getElementById("loginFeedback");
    const form = document.getElementById("loginForm");

    const savedEmail = S().getRememberEmail();
    if (savedEmail && emailInput) {
      emailInput.value = savedEmail;
      if (rememberCheck) rememberCheck.checked = true;
    }

    toggleBtn?.addEventListener("click", () => {
      if (!passInput) return;
      const hidden = passInput.type === "password";
      passInput.type = hidden ? "text" : "password";
      toggleBtn.innerHTML = hidden ? UI().ICONS.eyeOff : UI().ICONS.eye;
      toggleBtn.setAttribute("aria-label", hidden ? "Hide password" : "Show password");
    });

    const signInAndRedirect = (user) => {
      S().setSession(user);
      if (rememberCheck?.checked) S().setRememberEmail(user.email);
      else S().setRememberEmail("");
      UI().showToast(`Authenticated as ${user.name} (${user.role.toUpperCase()})`, "success");
      setTimeout(() => {
        window.location.href = user.role === "admin" ? "admin-dashboard.html" : "user-dashboard.html";
      }, 550);
    };

    document.getElementById("demoBidderLoginBtn")?.addEventListener("click", () => {
      signInAndRedirect({
        id: "USR-BI-01",
        name: "Julian Vance",
        email: "j.vance@collector-vault.example",
        role: "bidder",
        paddleId: "BV-409",
        tier: "Private Patron",
        kycStatus: "Verified",
      });
    });

    document.getElementById("demoAdminLoginBtn")?.addEventListener("click", () => {
      signInAndRedirect({
        id: "USR-AD-01",
        name: "Eleanor Sterling",
        email: "director@bidvault-vault.example",
        role: "admin",
        paddleId: "HOUSE-DIR",
        tier: "Executive Director",
        kycStatus: "Verified",
      });
    });

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = emailInput?.value.trim() || "";
      const pass = passInput?.value || "";
      if (!email.includes("@") || pass.length < 6) {
        if (feedback) {
          feedback.innerHTML = `<div class="glass-panel" style="padding:1rem;border-color:var(--status-danger);color:var(--status-danger);">Authentication failed: provide a valid collector email and password (minimum 6 characters).</div>`;
        }
        UI().showToast("Invalid credentials format.", "error");
        return;
      }

      const isAdmin = email.toLowerCase().includes("admin") || email.toLowerCase().includes("director");
      signInAndRedirect({
        id: "USR-" + Date.now().toString(36),
        name: email.split("@")[0].replace(/[._]/g, " "),
        email,
        role: isAdmin ? "admin" : "bidder",
        paddleId: isAdmin ? "HOUSE-01" : "BV-" + Math.floor(200 + Math.random() * 750),
        tier: isAdmin ? "Executive Director" : "Verified Collector",
        kycStatus: "Verified",
      });
    });

    document.getElementById("recoveryForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const recEmail = document.getElementById("recoveryEmail")?.value.trim();
      if (!recEmail || !recEmail.includes("@")) {
        UI().showToast("Enter a valid registered email.", "error");
        return;
      }
      UI().showToast(`Demo recovery dispatch prepared for ${recEmail}.`, "success");
    });
  }

  /* ------------------------------------------------------------------------
     SIGNUP PAGE
     ------------------------------------------------------------------------ */
  function initSignup() {
    const passInput = document.getElementById("signupPassword");
    const confirmInput = document.getElementById("signupConfirm");
    const toggleBtn = document.getElementById("signupPassToggle");
    const meterFill = document.getElementById("passwordMeterFill");
    const strengthLabel = document.getElementById("passwordStrengthLabel");
    const sendCodeBtn = document.getElementById("signupSendCodeBtn");
    const codeInput = document.getElementById("signupVerifyCode");
    const form = document.getElementById("signupForm");
    const resultCard = document.getElementById("signupResultCard");

    let generatedCode = "842910";

    toggleBtn?.addEventListener("click", () => {
      if (!passInput) return;
      const hidden = passInput.type === "password";
      passInput.type = hidden ? "text" : "password";
      toggleBtn.innerHTML = hidden ? UI().ICONS.eyeOff : UI().ICONS.eye;
    });

    const updateStrength = () => {
      const val = passInput?.value || "";
      let score = 0;
      const rules = {
        len: val.length >= 8,
        upper: /[A-Z]/.test(val),
        num: /[0-9]/.test(val),
        sym: /[^A-Za-z0-9]/.test(val),
      };
      Object.entries(rules).forEach(([k, ok]) => {
        if (ok) score += 25;
        const el = document.querySelector(`[data-pw-rule="${k}"]`);
        if (el) el.style.color = ok ? "var(--status-success)" : "var(--text-muted)";
      });
      if (meterFill) {
        meterFill.style.width = score + "%";
        meterFill.style.backgroundColor =
          score <= 25 ? "var(--status-danger)" : score <= 75 ? "var(--status-warning)" : "var(--status-success)";
      }
      if (strengthLabel) {
        strengthLabel.textContent =
          score === 0 ? "Awaiting passphrase" : score <= 50 ? "Moderate Vault Key" : score === 75 ? "Strong Collector Key" : "Institutional Grade";
      }
      return score;
    };

    passInput?.addEventListener("input", updateStrength);

    sendCodeBtn?.addEventListener("click", () => {
      generatedCode = String(Math.floor(100000 + Math.random() * 899999));
      if (codeInput) codeInput.value = generatedCode;
      UI().showToast(`Demo verification code generated: ${generatedCode}`, "success");
    });

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("signupFullName")?.value.trim();
      const email = document.getElementById("signupEmail")?.value.trim();
      const pass = passInput?.value || "";
      const conf = confirmInput?.value || "";
      const terms = document.getElementById("signupTerms")?.checked;

      if (!name || !email || !email.includes("@")) {
        UI().showToast("Complete your name and email address.", "error");
        return;
      }
      if (updateStrength() < 75) {
        UI().showToast("Strengthen password to meet at least 3 security rules.", "error");
        return;
      }
      if (pass !== conf) {
        UI().showToast("Passwords do not match.", "error");
        return;
      }
      if (!terms) {
        UI().showToast("Accept the Collector Terms & Simulation Disclosure.", "error");
        return;
      }

      const paddleId = "BV-" + Math.floor(1100 + Math.random() * 8800);
      const user = {
        id: "USR-" + Date.now().toString(36),
        name,
        email,
        role: "bidder",
        paddleId,
        tier: "New Private Member",
        kycStatus: "Email Verified (Demo)",
      };
      S().setSession(user);

      if (resultCard) {
        resultCard.innerHTML = `
          <div class="paddle-card-3d">
            <span class="badge badge-completed">Account Activated (Demo)</span>
            <h3 class="display-md mt-2">${escapeHtml(name)}</h3>
            <p class="muted-copy" style="color:#d6cbb8;">${escapeHtml(email)} · Paddle ${escapeHtml(paddleId)}</p>
            <div class="mt-2">
              <a href="user-dashboard.html" class="btn btn-primary">Enter Collector Dashboard</a>
            </div>
          </div>
        `;
      }
      UI().showToast("Collector membership activated!", "success");
    });
  }

  /* ------------------------------------------------------------------------
     USER DASHBOARD PAGE
     ------------------------------------------------------------------------ */
  function initUserDashboard() {
    let session = S().getSession();
    if (!session) {
      session = {
        id: "USR-BI-01",
        name: "Julian Vance",
        email: "j.vance@collector-vault.example",
        role: "bidder",
        paddleId: "BV-409",
        tier: "Private Patron",
        kycStatus: "Verified",
      };
      S().setSession(session);
    }

    const fmt = S().formatCurrency;
    const setTxt = (id, t) => {
      const el = document.getElementById(id);
      if (el) el.textContent = t;
    };
    setTxt("userWelcomeName", session.name);
    setTxt("userPaddleBadge", `Paddle ${session.paddleId} · ${session.tier}`);

    const renderUserData = () => {
      const bids = S().getBids().filter((b) => b.isUser || b.paddleId === "BV-409");
      const watchIds = S().getWatchlist();
      const lots = S().getLots();
      const watchedLots = lots.filter((l) => watchIds.includes(l.id));
      const txns = S().getTransactions();

      setTxt("userActiveBidCount", String(bids.length));
      setTxt("userWatchlistCount", String(watchedLots.length));
      setTxt("userWonCount", String(txns.length));

      const bidsBody = document.getElementById("userBidsTableBody");
      if (bidsBody) {
        bidsBody.innerHTML = bids.length
          ? bids
              .map(
                (b) => `
              <tr>
                <td><strong style="color:var(--text-primary);">${escapeHtml(b.lotTitle)}</strong><br><span class="num-mono muted-copy">${escapeHtml(b.lotCode)}</span></td>
                <td class="num-mono" style="color:var(--accent-ink);font-weight:600;">${fmt(b.amount)}</td>
                <td><span class="badge ${b.status.startsWith("Leading") ? "badge-completed" : "badge-live"}">${escapeHtml(b.status)}</span></td>
                <td><a href="auction-detail.html?lot=${encodeURIComponent(b.lotId)}" class="btn btn-outline btn-sm">Open Lot</a></td>
              </tr>`
              )
              .join("")
          : `<tr><td colspan="4">No simulated bids placed yet.</td></tr>`;
      }

      const watchGrid = document.getElementById("userWatchlistGrid");
      if (watchGrid) {
        watchGrid.innerHTML = watchedLots.length
          ? watchedLots.map(UI().renderLotCard).join("")
          : `<div class="glass-panel" style="padding:2rem;grid-column:1/-1;">Your watchlist is currently empty. Save lots from the <a href="auctions.html" style="color:var(--gold);text-decoration:underline;">Auction Catalog</a>.</div>`;
        UI().initCountdowns();
      }

      const txBody = document.getElementById("userTransactionsBody");
      if (txBody) {
        txBody.innerHTML = txns
          .map(
            (t) => `
            <tr>
              <td class="num-mono">${escapeHtml(t.id)}</td>
              <td><strong style="color:var(--text-primary);">${escapeHtml(t.lotTitle)}</strong></td>
              <td class="num-mono">${fmt(t.hammerPrice)}</td>
              <td class="num-mono" style="color:var(--accent-ink);font-weight:600;">${fmt(t.total)}</td>
              <td><span class="badge badge-sim">${escapeHtml(t.status)}</span></td>
              <td><button type="button" class="btn btn-outline btn-sm" data-invoice-id="${escapeHtml(t.id)}">Dossier</button></td>
            </tr>`
          )
          .join("");
      }

      const regBody = document.getElementById("userRegisteredSales");
      if (regBody) {
        regBody.innerHTML = S()
          .getSchedule()
          .slice(0, 4)
          .map(
            (s) => `
            <div class="luxe-card" style="padding:1.4rem;">
              <div class="flex-between">
                <span class="badge badge-upcoming">${escapeHtml(s.city)}</span>
                <span class="num-mono muted-copy">${escapeHtml(s.date)}</span>
              </div>
              <h4 class="display-sm mt-1">${escapeHtml(s.title)}</h4>
              <p class="muted-copy mt-1">${escapeHtml(s.category)} · ${s.lotsCount} Lots · Paddle ${escapeHtml(session.paddleId)} Active</p>
            </div>`
          )
          .join("");
      }
    };

    document.addEventListener("bidvault:watchlistChanged", renderUserData);

    const profForm = document.getElementById("userProfileForm");
    const nameIn = document.getElementById("profileName");
    const emailIn = document.getElementById("profileEmail");
    if (nameIn) nameIn.value = session.name;
    if (emailIn) emailIn.value = session.email;

    profForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const next = { ...session, name: nameIn?.value.trim() || session.name, email: emailIn?.value.trim() || session.email };
      S().setSession(next);
      session = next;
      setTxt("userWelcomeName", next.name);
      UI().showToast("Profile preferences saved locally.", "success");
    });

    document.getElementById("userSignOutBtn")?.addEventListener("click", () => {
      S().clearSession();
      window.location.href = "login.html";
    });

    const invModal = document.getElementById("userInvoiceModal");
    const invBody = document.getElementById("userInvoiceBody");
    document.getElementById("userInvoiceClose")?.addEventListener("click", () => invModal?.classList.remove("is-open"));
    invModal?.addEventListener("click", (e) => {
      if (e.target === invModal) invModal.classList.remove("is-open");
    });
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-invoice-id]");
      if (!btn || !invModal || !invBody) return;
      const txn = S().getTransactions().find((t) => t.id === btn.dataset.invoiceId);
      if (!txn) return;
      invBody.innerHTML = `
        <span class="badge badge-sim">Simulated Settlement Record — Not a Live Payment</span>
        <h3 class="display-md mt-2">${escapeHtml(txn.lotTitle)}</h3>
        <p class="muted-copy num-mono mt-1">Reference ${escapeHtml(txn.id)} · Settled ${escapeHtml(txn.date)}</p>
        <div class="glass-panel mt-2" style="padding:1.25rem;display:grid;gap:0.7rem;">
          <div class="flex-between"><span class="muted-copy">Hammer Price</span><span class="num-mono">${fmt(txn.hammerPrice)}</span></div>
          <div class="flex-between"><span class="muted-copy">Buyer's Premium (15%)</span><span class="num-mono">${fmt(txn.premium)}</span></div>
          <div class="flex-between" style="border-top:1px solid var(--border-subtle);padding-top:0.7rem;"><strong>Total Simulated Ledger</strong><strong class="num-mono text-gold-gradient">${fmt(txn.total)}</strong></div>
        </div>
      `;
      invModal.classList.add("is-open");
    });

    renderUserData();
  }

  /* ------------------------------------------------------------------------
     ADMIN DASHBOARD PAGE
     ------------------------------------------------------------------------ */
  function drawAdminBarChart(canvasId, lots) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.offsetWidth || 600;
    const h = canvas.offsetHeight || 280;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    const cats = ["Luxury Estates", "Fine Art", "Haute Horlogerie & Jewellery", "Rare Antiques", "Collectible Motorcars"];
    const shortNames = ["Estates", "Fine Art", "Jewels", "Antiques", "Motors"];
    const totals = cats.map((c) => lots.filter((l) => l.category === c).reduce((acc, l) => acc + Number(l.currentBid || 0), 0));
    const maxVal = Math.max(...totals, 1000000);

    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const useDarkCanvasPalette = !isLight || Boolean(canvas.closest("main > section:first-of-type"));
    const textColor = useDarkCanvasPalette ? "#d4d3cf" : "#535356";
    const barGold = useDarkCanvasPalette ? "#dec18e" : "#8d7b59";
    const barBurg = useDarkCanvasPalette ? "#9b8560" : "#b1a382";

    ctx.clearRect(0, 0, w, h);
    const padX = 36;
    const padB = 34;
    const padT = 26;
    const plotH = h - padB - padT;
    const slotW = (w - padX * 2) / cats.length;

    ctx.font = "11px sans-serif";
    totals.forEach((val, i) => {
      const barW = Math.min(54, slotW * 0.52);
      const x = padX + slotW * i + (slotW - barW) / 2;
      const barH = Math.max(8, (val / maxVal) * plotH);
      const y = padT + plotH - barH;

      const grad = ctx.createLinearGradient(0, y, 0, y + barH);
      grad.addColorStop(0, i % 2 === 0 ? barGold : "#ebd4aa");
      grad.addColorStop(1, i % 2 === 0 ? "#85663b" : barBurg);

      ctx.fillStyle = grad;
      ctx.fillRect(x, y, barW, barH);

      ctx.fillStyle = textColor;
      ctx.fillText(shortNames[i], x, h - 12);
      ctx.fillText("$" + (val / 1e6).toFixed(1) + "M", x, y - 8);
    });
  }

  function initAdminDashboard() {
    const fmt = S().formatCurrency;
    const lotTableBody = document.getElementById("adminLotsTableBody");
    const lotFilterInput = document.getElementById("adminLotSearch");
    const bidderTableBody = document.getElementById("adminBiddersTableBody");
    const valuationTableBody = document.getElementById("adminValuationsTableBody");
    const activityTableBody = document.getElementById("adminActivityTableBody");
    const scheduleTableBody = document.getElementById("adminScheduleTableBody");

    const modal = document.getElementById("adminLotModal");
    const lotForm = document.getElementById("adminLotForm");

    const refreshAll = () => {
      const lots = S().getLots();
      const bidders = S().getBidders();
      const vals = S().getValuations();
      const bids = S().getBids();
      const sched = S().getSchedule();

      const totalVolume = lots.reduce((s, l) => s + Number(l.currentBid || 0), 0);
      const elVol = document.getElementById("adminTotalVolume");
      const elCount = document.getElementById("adminTotalLots");
      const elBidCount = document.getElementById("adminTotalBidders");
      const elValCount = document.getElementById("adminTotalVals");
      if (elVol) elVol.textContent = fmt(totalVolume);
      if (elCount) elCount.textContent = String(lots.length);
      if (elBidCount) elBidCount.textContent = String(bidders.length);
      if (elValCount) elValCount.textContent = String(vals.length);

      drawAdminBarChart("adminCategoryChart", lots);
      drawMarketChart("adminTrendChart", "all");

      // Lots Table
      const q = (lotFilterInput?.value || "").toLowerCase();
      const filteredLots = lots.filter(
        (l) => !q || l.title.toLowerCase().includes(q) || l.lotCode.toLowerCase().includes(q) || l.category.toLowerCase().includes(q)
      );
      if (lotTableBody) {
        lotTableBody.innerHTML = filteredLots
          .map(
            (l) => `
            <tr>
              <td class="num-mono">${escapeHtml(l.lotCode)}</td>
              <td><strong style="color:var(--text-primary);">${escapeHtml(l.title)}</strong><br><span class="muted-copy">${escapeHtml(l.category)}</span></td>
              <td class="num-mono" style="color:var(--accent-ink);font-weight:600;">${fmt(l.currentBid)}</td>
              <td><span class="badge ${l.status === "Live" ? "badge-live" : l.status === "Completed" ? "badge-completed" : "badge-upcoming"}">${escapeHtml(l.status)}</span></td>
              <td>
                <div class="flex-wrap-gap">
                  <button type="button" class="btn btn-outline btn-sm" data-edit-lot="${l.id}">Edit</button>
                  <button type="button" class="btn btn-burgundy btn-sm" data-delete-lot="${l.id}">Delete</button>
                </div>
              </td>
            </tr>`
          )
          .join("");
      }

      // Bidders Table
      if (bidderTableBody) {
        bidderTableBody.innerHTML = bidders
          .map(
            (b) => `
            <tr>
              <td class="num-mono">${escapeHtml(b.paddleId)}</td>
              <td><strong style="color:var(--text-primary);">${escapeHtml(b.name)}</strong><br><span class="muted-copy">${escapeHtml(b.email)}</span></td>
              <td>${escapeHtml(b.tier)}</td>
              <td class="num-mono">${fmt(b.limit)}</td>
              <td><span class="badge ${b.kycStatus === "Verified" ? "badge-completed" : "badge-upcoming"}">${escapeHtml(b.kycStatus)}</span></td>
              <td>
                <button type="button" class="btn btn-outline btn-sm" data-toggle-kyc="${b.id}">
                  ${b.kycStatus === "Verified" ? "Hold KYC" : "Verify KYC"}
                </button>
              </td>
            </tr>`
          )
          .join("");
      }

      // Valuations Table
      if (valuationTableBody) {
        valuationTableBody.innerHTML = vals
          .map(
            (v) => `
            <tr>
              <td class="num-mono">${escapeHtml(v.id)}</td>
              <td><strong style="color:var(--text-primary);">${escapeHtml(v.assetTitle)}</strong><br><span class="muted-copy">${escapeHtml(v.ownerName)} · ${escapeHtml(v.category)}</span></td>
              <td>${escapeHtml(v.assignedSpecialist)}</td>
              <td class="num-mono">${escapeHtml(String(v.appraisedEstimate))}</td>
              <td><span class="badge badge-upcoming">${escapeHtml(v.status)}</span></td>
              <td>
                <button type="button" class="btn btn-primary btn-sm" data-issue-val="${v.id}">Issue Report</button>
              </td>
            </tr>`
          )
          .join("");
      }

      // Activity & Schedule Tables
      if (activityTableBody) {
        activityTableBody.innerHTML = bids
          .slice(0, 8)
          .map(
            (b) => `
            <tr>
              <td class="num-mono">${escapeHtml(b.lotCode)}</td>
              <td>${escapeHtml(b.lotTitle)}</td>
              <td>${escapeHtml(b.bidderName)} (${escapeHtml(b.paddleId)})</td>
              <td class="num-mono" style="color:var(--accent-ink);font-weight:600;">${fmt(b.amount)}</td>
              <td><span class="badge badge-sim">${escapeHtml(b.status)}</span></td>
            </tr>`
          )
          .join("");
      }

      if (scheduleTableBody) {
        scheduleTableBody.innerHTML = sched
          .map(
            (s) => `
            <tr>
              <td><strong style="color:var(--text-primary);">${escapeHtml(s.title)}</strong></td>
              <td>${escapeHtml(s.city)}</td>
              <td class="num-mono">${escapeHtml(s.date)}</td>
              <td class="num-mono">${s.lotsCount}</td>
              <td><span class="badge badge-upcoming">${escapeHtml(s.status)}</span></td>
            </tr>`
          )
          .join("");
      }
    };

    lotFilterInput?.addEventListener("input", refreshAll);

    // Open Create Lot Modal
    const openModal = (lot = null) => {
      if (!modal || !lotForm) return;
      document.getElementById("adminModalTitle").textContent = lot ? "Edit Auction Lot" : "Catalogue New Auction Lot";
      document.getElementById("modalLotId").value = lot ? lot.id : "";
      document.getElementById("modalLotTitle").value = lot ? lot.title : "";
      document.getElementById("modalLotCategory").value = lot ? lot.category : "Fine Art";
      document.getElementById("modalLotStatus").value = lot ? lot.status : "Live";
      document.getElementById("modalLotBid").value = lot ? lot.currentBid : 120000;
      document.getElementById("modalLotEstHigh").value = lot ? lot.estimateHigh : 180000;
      document.getElementById("modalLotSaleroom").value = lot ? lot.saleroom : "Geneva";
      modal.classList.add("is-open");
    };

    document.getElementById("adminNewLotBtn")?.addEventListener("click", () => openModal(null));
    document.getElementById("adminModalClose")?.addEventListener("click", () => modal?.classList.remove("is-open"));
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("is-open");
    });

    lotForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("modalLotId").value;
      const title = document.getElementById("modalLotTitle").value.trim();
      const category = document.getElementById("modalLotCategory").value;
      const status = document.getElementById("modalLotStatus").value;
      const currentBid = Number(document.getElementById("modalLotBid").value || 50000);
      const estimateHigh = Number(document.getElementById("modalLotEstHigh").value || currentBid * 1.4);
      const saleroom = document.getElementById("modalLotSaleroom").value.trim() || "Geneva";

      if (!title) {
        UI().showToast("Lot title is required.", "error");
        return;
      }

      if (id) {
        S().updateLot(id, { title, category, status, currentBid, estimateHigh, saleroom });
        UI().showToast(`Updated lot ${title}`, "success");
      } else {
        const defaultImg = S().getLots()[0]?.image || "assets/images/galleries/gallery_louvre_grand.jpg";
        S().addLot({
          id: "lot-" + Date.now().toString(36),
          lotCode: "LOT-" + Math.floor(300 + Math.random() * 699),
          title,
          category,
          status,
          saleroom,
          currentBid,
          estimateLow: Math.round(currentBid * 0.9),
          estimateHigh,
          increment: 5000,
          bidCount: 0,
          endsAt: new Date(Date.now() + 36 * 3600000).toISOString(),
          maker: "Private Consignment",
          era: "2026 Curated Intake",
          dimensions: "Verified Gallery Condition",
          condition: "Grade A+ — Archived and catalogued via BidVault Executive Console.",
          description: "Newly catalogued consortium asset prepared for private exhibition.",
          provenance: ["2026 · Consigned directly to BidVault " + saleroom],
          image: defaultImg,
          gallery: [defaultImg],
        });
        UI().showToast(`Created new lot: ${title}`, "success");
      }
      modal?.classList.remove("is-open");
      refreshAll();
    });

    document.addEventListener("click", (e) => {
      const editBtn = e.target.closest("[data-edit-lot]");
      if (editBtn) {
        openModal(S().getLotById(editBtn.dataset.editLot));
        return;
      }
      const delBtn = e.target.closest("[data-delete-lot]");
      if (delBtn) {
        S().deleteLot(delBtn.dataset.deleteLot);
        refreshAll();
        UI().showToast("Lot removed from active catalog.", "success");
        return;
      }
      const kycBtn = e.target.closest("[data-toggle-kyc]");
      if (kycBtn) {
        const b = S().getBidders().find((x) => x.id === kycBtn.dataset.toggleKyc);
        if (b) {
          S().updateBidder(b.id, { kycStatus: b.kycStatus === "Verified" ? "Pending Review" : "Verified" });
          refreshAll();
          UI().showToast(`Updated KYC status for ${b.name}`, "success");
        }
        return;
      }
      const valBtn = e.target.closest("[data-issue-val]");
      if (valBtn) {
        S().updateValuation(valBtn.dataset.issueVal, { status: "Certified Report Issued" });
        refreshAll();
        UI().showToast("Certified appraisal dossier issued.", "success");
      }
    });

    document.addEventListener("bidvault:themeChanged", () => {
      drawAdminBarChart("adminCategoryChart", S().getLots());
      drawMarketChart("adminTrendChart", "all");
    });

    refreshAll();
  }

  /* ------------------------------------------------------------------------
     404 & MAINTENANCE PAGES
     ------------------------------------------------------------------------ */
  function init404() {
    global.BidVault3D?.initGoldParticles("errorParticles");
    const showcase = document.getElementById("errorQuickLots");
    if (showcase) {
      showcase.innerHTML = S().getLots().slice(0, 3).map(UI().renderLotCard).join("");
      UI().initCountdowns();
    }
    const searchForm = document.getElementById("errorQuickSearchForm");
    searchForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = document.getElementById("errorSearchInput")?.value.trim();
      window.location.href = q ? `auctions.html?search=${encodeURIComponent(q)}` : "auctions.html";
    });
  }

  function initMaintenance() {
    global.BidVault3D?.initGoldParticles("maintenanceParticles");
    const cd = document.getElementById("maintenanceCountdown");
    if (cd) {
      const target = new Date(Date.now() + 4 * 3600000 + 28 * 60000).toISOString();
      cd.setAttribute("data-countdown", target);
      UI().initCountdowns();
    }

    const notifyForm = document.getElementById("maintenanceNotifyForm");
    notifyForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("maintenanceEmail")?.value.trim();
      if (!email || !email.includes("@")) {
        UI().showToast("Enter a valid email address for reopening alerts.", "error");
        return;
      }
      S().addMaintenanceAlert(email);
      notifyForm.reset();
      UI().showToast(`Reopening alert scheduled for ${email}.`, "success");
    });
  }

  /* ------------------------------------------------------------------------
     Page Router
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    const page = document.body.dataset.page;
    const map = {
      home: initHome,
      about: initAbout,
      auctions: initAuctions,
      categories: initCategories,
      valuation: initValuation,
      "auction-detail": initAuctionDetail,
      registration: initRegistration,
      contact: initContact,
      login: initLogin,
      signup: initSignup,
      "user-dashboard": initUserDashboard,
      "admin-dashboard": initAdminDashboard,
      "404": init404,
      maintenance: initMaintenance,
    };
    if (page && map[page]) {
      map[page]();
    }
  });
})(window);
