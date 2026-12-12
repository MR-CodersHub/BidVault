/* ==========================================================================
   BidVault — Client State & LocalStorage Persistence Layer (Simulated Demo)
   ========================================================================== */

(function (global) {
  const PREFIX = "bidvault_v1_";

  const keys = {
    theme: PREFIX + "theme",
    session: PREFIX + "session",
    rememberEmail: PREFIX + "remember_email",
    lots: PREFIX + "lots",
    bids: PREFIX + "bids",
    watchlist: PREFIX + "watchlist",
    registrations: PREFIX + "registrations",
    valuations: PREFIX + "valuations",
    enquiries: PREFIX + "enquiries",
    bidders: PREFIX + "bidders",
    schedule: PREFIX + "schedule",
    transactions: PREFIX + "transactions",
    alerts: PREFIX + "alerts",
  };

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return typeof fallback === "function" ? fallback() : structuredClone(fallback);
      return JSON.parse(raw);
    } catch (_) {
      return typeof fallback === "function" ? fallback() : structuredClone(fallback);
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.warn("BidVault storage warning:", err);
    }
  }

  function formatCurrency(amount, currency = "USD") {
    const val = Number(amount) || 0;
    try {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency,
        maximumFractionDigits: 0,
      }).format(val);
    } catch (_) {
      return "$" + val.toLocaleString("en-US");
    }
  }

  function ensureSeeded() {
    const seed = global.BIDVAULT_DATA || {};
    if (!localStorage.getItem(keys.lots) && seed.lots) {
      write(keys.lots, seed.lots);
    }
    if (!localStorage.getItem(keys.bids) && seed.bids) {
      write(keys.bids, seed.bids);
    }
    if (!localStorage.getItem(keys.watchlist) && seed.defaultWatchlist) {
      write(keys.watchlist, seed.defaultWatchlist);
    }
    if (!localStorage.getItem(keys.valuations) && seed.valuations) {
      write(keys.valuations, seed.valuations);
    }
    if (!localStorage.getItem(keys.bidders) && seed.bidders) {
      write(keys.bidders, seed.bidders);
    }
    if (!localStorage.getItem(keys.schedule) && seed.schedule) {
      write(keys.schedule, seed.schedule);
    }
    if (!localStorage.getItem(keys.transactions) && seed.transactions) {
      write(keys.transactions, seed.transactions);
    }
  }

  const State = {
    init() {
      ensureSeeded();
    },

    formatCurrency,

    getTheme() {
      try {
        return localStorage.getItem(keys.theme) || "dark";
      } catch (_) {
        return "dark";
      }
    },

    setTheme(theme) {
      const clean = theme === "light" ? "light" : "dark";
      try {
        localStorage.setItem(keys.theme, clean);
      } catch (_) {}
      document.documentElement.setAttribute("data-theme", clean);
      return clean;
    },

    getSession() {
      return read(keys.session, null);
    },

    setSession(user) {
      write(keys.session, user);
    },

    clearSession() {
      try {
        localStorage.removeItem(keys.session);
      } catch (_) {}
    },

    getRememberEmail() {
      return read(keys.rememberEmail, "");
    },

    setRememberEmail(email) {
      write(keys.rememberEmail, email || "");
    },

    getLots() {
      ensureSeeded();
      return read(keys.lots, []);
    },

    saveLots(lots) {
      write(keys.lots, lots);
    },

    getLotById(id) {
      const lots = this.getLots();
      return lots.find((l) => l.id === id) || lots[0] || null;
    },

    addLot(lot) {
      const lots = this.getLots();
      lots.unshift(lot);
      this.saveLots(lots);
      return lot;
    },

    updateLot(id, patch) {
      const lots = this.getLots();
      const idx = lots.findIndex((l) => l.id === id);
      if (idx === -1) return null;
      lots[idx] = { ...lots[idx], ...patch };
      this.saveLots(lots);
      return lots[idx];
    },

    deleteLot(id) {
      const lots = this.getLots().filter((l) => l.id !== id);
      this.saveLots(lots);
      return lots;
    },

    getWatchlist() {
      ensureSeeded();
      return read(keys.watchlist, []);
    },

    isWatchlisted(lotId) {
      return this.getWatchlist().includes(lotId);
    },

    toggleWatchlist(lotId) {
      const current = this.getWatchlist();
      const exists = current.includes(lotId);
      const next = exists ? current.filter((id) => id !== lotId) : [...current, lotId];
      write(keys.watchlist, next);
      return !exists;
    },

    getBids(lotId = null) {
      ensureSeeded();
      const all = read(keys.bids, []);
      if (!lotId) return all;
      return all.filter((b) => b.lotId === lotId);
    },

    placeSimulatedBid(lotId, amount, bidderLabel) {
      const lots = this.getLots();
      const idx = lots.findIndex((l) => l.id === lotId);
      if (idx === -1) return { ok: false, error: "Lot could not be located." };

      const lot = lots[idx];
      if (lot.status === "Completed") {
        return { ok: false, error: "Bidding has already closed for this completed lot." };
      }
      const numericAmount = Number(amount);
      const minNext = Number(lot.currentBid) + Number(lot.increment || 5000);
      if (!Number.isFinite(numericAmount) || numericAmount < minNext) {
        return {
          ok: false,
          error: `Simulated bid must be at least ${formatCurrency(minNext)} (minimum increment ${formatCurrency(lot.increment || 5000)}).`,
        };
      }

      const session = this.getSession();
      const entry = {
        id: "BID-" + Date.now().toString(36).toUpperCase(),
        lotId: lot.id,
        lotCode: lot.lotCode,
        lotTitle: lot.title,
        bidderName: bidderLabel || (session ? session.name : "Private Paddle #BV-409"),
        paddleId: session ? session.paddleId : "BV-409",
        amount: numericAmount,
        timestamp: new Date().toISOString(),
        isUser: true,
        status: "Leading (Simulated)",
        simulated: true,
      };

      const bids = this.getBids().map((b) =>
        b.lotId === lotId && b.status.startsWith("Leading")
          ? { ...b, status: "Outbid" }
          : b
      );
      bids.unshift(entry);
      write(keys.bids, bids);

      lots[idx] = {
        ...lot,
        currentBid: numericAmount,
        bidCount: Number(lot.bidCount || 0) + 1,
      };
      this.saveLots(lots);

      return { ok: true, bid: entry, lot: lots[idx] };
    },

    getValuations() {
      ensureSeeded();
      return read(keys.valuations, []);
    },

    addValuation(req) {
      const list = this.getValuations();
      const record = {
        id: "VAL-" + Math.floor(1000 + Math.random() * 9000),
        status: "Under Specialist Review",
        assignedSpecialist: "Dr. Henri Moreau",
        appraisedEstimate: req.estimatedValue || "Pending Inspection",
        createdAt: new Date().toISOString().slice(0, 10),
        ...req,
      };
      list.unshift(record);
      write(keys.valuations, list);
      return record;
    },

    updateValuation(id, patch) {
      const list = this.getValuations();
      const idx = list.findIndex((v) => v.id === id);
      if (idx === -1) return null;
      list[idx] = { ...list[idx], ...patch };
      write(keys.valuations, list);
      return list[idx];
    },

    getRegistrations() {
      return read(keys.registrations, []);
    },

    addRegistration(reg) {
      const list = this.getRegistrations();
      const paddleNumber = "BV-" + Math.floor(1000 + Math.random() * 8999);
      const record = {
        id: "REG-" + Date.now().toString(36).toUpperCase(),
        paddleNumber,
        status: "Provisional Approval (Demo)",
        createdAt: new Date().toISOString(),
        ...reg,
      };
      list.unshift(record);
      write(keys.registrations, list);

      const bidders = this.getBidders();
      bidders.unshift({
        id: record.id,
        name: reg.fullName || "Prospective Collector",
        email: reg.email || "collector@example.com",
        paddleId: paddleNumber,
        tier: reg.tier || "Private Collector",
        kycStatus: "Pending Review",
        limit: reg.tier === "Institutional Mandate" ? 25000000 : 2500000,
        registeredSales: 1,
      });
      write(keys.bidders, bidders);
      return record;
    },

    getBidders() {
      ensureSeeded();
      return read(keys.bidders, []);
    },

    updateBidder(id, patch) {
      const list = this.getBidders();
      const idx = list.findIndex((b) => b.id === id);
      if (idx === -1) return null;
      list[idx] = { ...list[idx], ...patch };
      write(keys.bidders, list);
      return list[idx];
    },

    getSchedule() {
      ensureSeeded();
      return read(keys.schedule, []);
    },

    saveSchedule(list) {
      write(keys.schedule, list);
    },

    getTransactions() {
      ensureSeeded();
      return read(keys.transactions, []);
    },

    addEnquiry(enq) {
      const list = read(keys.enquiries, []);
      const record = { id: "ENQ-" + Date.now().toString(36).toUpperCase(), createdAt: new Date().toISOString(), ...enq };
      list.unshift(record);
      write(keys.enquiries, list);
      return record;
    },

    addMaintenanceAlert(email) {
      const list = read(keys.alerts, []);
      if (!list.includes(email)) list.push(email);
      write(keys.alerts, list);
      return list;
    },
  };

  global.BidVaultState = State;
})(window);
