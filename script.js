(() => {
  "use strict";

  const STORAGE_KEY = "von_hoesslin_merkliste_v1";

  const PRODUCTS = [
    {
      id: 1,
      type: "ring",
      name: "Ring Solstice",
      subtitle: "750 Gelbgold · Brillant 0,30 ct",
      price: 2480,
      material: "gold",
      unique: true,
      details: "Schmale, leicht abgerundete Ringschiene mit gefasstem Brillant im Schliff Weiß (TW/VVS). Auf Wunsch in Ihrer Ringgröße anpassbar."
    },
    {
      id: 2,
      type: "kette",
      name: "Kette Nocturne",
      subtitle: "750 Roségold · Onyx-Anhänger",
      price: 1190,
      material: "rose",
      unique: false,
      details: "Feine Ankerkette (45 cm) mit glatt geschliffenem Onyx in schlichter Fassung."
    },
    {
      id: 3,
      type: "ohr",
      name: "Ohrhänger Tropfen",
      subtitle: "Platin 950 · Aquamarin",
      price: 3350,
      material: "silver",
      unique: true,
      details: "Beweglich gehängte Tropfen aus hellblauem Aquamarin an zarten Platin-Steckern."
    },
    {
      id: 4,
      type: "armband",
      name: "Armreif Linea",
      subtitle: "750 Gelbgold · längs gebürstet",
      price: 2890,
      material: "gold",
      unique: false,
      details: "Ovaler, formstabiler Armreif mit verdecktem Kastenschloss und Sicherheitsacht."
    },
    {
      id: 5,
      type: "ring",
      name: "Ring Aurel",
      subtitle: "750 Weißgold · Saphir",
      price: 2960,
      material: "silver",
      unique: true,
      details: "Kornblauer Saphir in niedriger Fassung, damit der Ring im Alltag nicht leicht hängen bleibt."
    },
    {
      id: 6,
      type: "kette",
      name: "Collier Mondhof",
      subtitle: "750 Gelbgold · Süßwasserperle",
      price: 1740,
      material: "gold",
      unique: false,
      details: "Zarte Halskette mit einer einzeln ausgewählten Perle mit ruhigem Lüster."
    },
    {
      id: 7,
      type: "ohr",
      name: "Creolen Welle",
      subtitle: "750 Roségold · gehämmert",
      price: 980,
      material: "rose",
      unique: false,
      details: "Leichte Creolen mit feiner Hammerschlag-Struktur und sauber schließendem Klappmechanismus."
    },
    {
      id: 8,
      type: "armband",
      name: "Gliederarmband",
      subtitle: "Platin 950 · von Hand verbunden",
      price: 4120,
      material: "silver",
      unique: true,
      details: "Jedes Glied ist einzeln gesägt, geformt und verlötet – angenehm geschmeidig am Handgelenk."
    },
    {
      id: 9,
      type: "ring",
      name: "Ring Morgenrot",
      subtitle: "750 Roségold · Morganit",
      price: 1860,
      material: "rose",
      unique: false,
      details: "Zart rosa schimmernder Morganit in warmem Roségold mit offener Lichtöffnung unter dem Stein."
    }
  ];

  const ALLOYS = {
    gelb: {
      title: "Gelbgold 750",
      orb: "radial-gradient(circle at 30% 28%, #f4df9f 0%, #c49843 55%, #7e5c1f 100%)",
      desc: "Klassisches 18-karätiges Gold mit 750 Promille Feingoldanteil. Warm im Ton, gut formbar und bewährt für Ringe, Ketten und klassische Fassungen.",
      specs: [
        ["Feingehalt", "750 / 1000 (18 kt)"],
        ["Farbton", "Warmes Gelbgold"],
        ["Pflege", "Tuch oder mildes Bad"],
        ["Einsatz", "Ringe, Ketten, Siegel"]
      ]
    },
    rose: {
      title: "Roségold 750",
      orb: "radial-gradient(circle at 30% 28%, #f4d4c3 0%, #bd7d66 58%, #854f3c 100%)",
      desc: "Durch einen höheren Kupferanteil erhält Roségold seinen warmen, rötlichen Schimmer. Es wirkt weniger kontrastreich als Gelbgold und harmoniert gut mit vielen Hauttönen.",
      specs: [
        ["Feingehalt", "750 / 1000 (18 kt)"],
        ["Farbton", "Warmes Kupferrosa"],
        ["Pflege", "Unkompliziert"],
        ["Einsatz", "Creolen, Anhänger, Ringe"]
      ]
    },
    weiss: {
      title: "Weißgold 750",
      orb: "radial-gradient(circle at 30% 28%, #f8f8f6 0%, #b3b3ae 58%, #777772 100%)",
      desc: "Goldlegierung mit hellem, neutralem Grundton, die Steine klar zur Geltung bringt. Je nach Wunsch belassen wir den natürlichen Ton oder versehen das Stück mit einer Rhodiumschicht.",
      specs: [
        ["Feingehalt", "750 / 1000 (18 kt)"],
        ["Farbton", "Hellgrau / Silbrig"],
        ["Pflege", "Nach Bedarf auffrischen"],
        ["Einsatz", "Steinringe, Ohrschmuck"]
      ]
    },
    platin: {
      title: "Platin 950",
      orb: "radial-gradient(circle at 30% 28%, #f5f7f9 0%, #8c98a2 58%, #5e6972 100%)",
      desc: "Hohe Dichte und spürbares Gewicht bei 950 Promille Feingehalt. Platin läuft nicht an und hält Fassungen zuverlässig, lässt sich aber aufwendiger bearbeiten als Gold.",
      specs: [
        ["Feingehalt", "950 / 1000"],
        ["Farbton", "Natürliches Weißgrau"],
        ["Pflege", "Tragespuren polierbar"],
        ["Einsatz", "Verlobungs- & Gliederschmuck"]
      ]
    }
  };

  const ARTWORK = {
    ring: (mat) => `
      <svg viewBox="0 0 180 180" aria-hidden="true">
        <circle cx="90" cy="104" r="50" fill="none" stroke="url(#grad-${mat})" stroke-width="14"/>
        <circle cx="90" cy="104" r="50" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1.2" stroke-dasharray="2 5"/>
        <g transform="translate(90 48)">
          <polygon points="0,-17 13,-6 8,13 -8,13 -13,-6" fill="url(#grad-stone)" stroke="rgba(40,30,12,0.55)" stroke-width="1.4"/>
          <polyline points="-13,-6 0,0 13,-6 M0,0 L0,13" fill="none" stroke="rgba(24,22,18,0.28)" stroke-width="1"/>
        </g>
      </svg>`,
    kette: (mat) => `
      <svg viewBox="0 0 180 180" aria-hidden="true">
        <path d="M24 32 C 38 132, 142 132, 156 32" fill="none" stroke="url(#grad-${mat})" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 3"/>
        <line x1="90" y1="112" x2="90" y2="123" stroke="url(#grad-${mat})" stroke-width="2.6"/>
        <ellipse cx="90" cy="142" rx="13" ry="19" fill="#23201b" stroke="url(#grad-${mat})" stroke-width="4"/>
      </svg>`,
    ohr: (mat) => `
      <svg viewBox="0 0 180 180" aria-hidden="true">
        ${[58, 122].map((x) => `
          <g transform="translate(${x} 0)">
            <circle cx="0" cy="44" r="5.5" fill="url(#grad-${mat})"/>
            <line x1="0" y1="50" x2="0" y2="70" stroke="url(#grad-${mat})" stroke-width="2.5"/>
            <path d="M0 72 C 17 96, 15 118, 0 132 C -15 118, -17 96, 0 72Z" fill="url(#grad-stone)" stroke="url(#grad-${mat})" stroke-width="4" stroke-linejoin="round"/>
          </g>
        `).join("")}
      </svg>`,
    armband: (mat) => `
      <svg viewBox="0 0 180 180" aria-hidden="true">
        <ellipse cx="90" cy="94" rx="60" ry="44" fill="none" stroke="url(#grad-${mat})" stroke-width="16"/>
        <ellipse cx="90" cy="94" rx="60" ry="44" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1.2" stroke-dasharray="2 5" transform="translate(0 -4)"/>
      </svg>`
  };

  const formatPrice = (num) => `${num.toLocaleString("de-DE")} €`;

  let savedIds = [];
  try {
    savedIds = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (_) {
    savedIds = [];
  }

  function persistSaved() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch (_) {}
  }

  function toggleSaved(id) {
    const numId = Number(id);
    savedIds = savedIds.includes(numId)
      ? savedIds.filter((item) => item !== numId)
      : [...savedIds, numId];
    persistSaved();
    renderProducts();
    renderWishlist();
  }

  // Filter, Suche & Sortierung
  let activeCategory = "alle";
  let searchQuery = "";
  let sortMode = "default";

  const productGrid = document.getElementById("productGrid");
  const emptyState = document.getElementById("emptyState");

  function getFilteredProducts() {
    const q = searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchCat = activeCategory === "alle" || p.type === activeCategory;
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.details.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    if (sortMode === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortMode === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortMode === "name-asc") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name, "de"));
    }

    return list;
  }

  function renderProducts() {
    const items = getFilteredProducts();
    emptyState.hidden = items.length > 0;

    productGrid.innerHTML = items
      .map((p) => {
        const isSaved = savedIds.includes(p.id);
        return `
          <article class="product-card" data-id="${p.id}">
            <div class="product-thumb" role="button" tabindex="0" data-detail="${p.id}" aria-label="Details zu ${p.name} öffnen">
              ${p.unique ? `<span class="badge-unique">Einzelstück</span>` : ""}
              ${ARTWORK[p.type](p.material)}
            </div>
            <div class="product-body">
              <div class="product-top">
                <div>
                  <h3 class="product-title">${p.name}</h3>
                  <p class="product-sub">${p.subtitle}</p>
                </div>
                <span class="product-price">${formatPrice(p.price)}</span>
              </div>
              <div class="product-actions">
                <button type="button" class="btn btn-ghost btn-sm" data-detail="${p.id}">Details</button>
                <button type="button" class="btn btn-ghost btn-sm ${isSaved ? "btn-saved" : ""}" data-save="${p.id}" aria-pressed="${isSaved}">
                  ${isSaved ? "Gemerkt" : "Merken"}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  document.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      activeCategory = btn.dataset.filter;
      renderProducts();
    });
  });

  document.getElementById("searchInput").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    sortMode = e.target.value;
    renderProducts();
  });

  productGrid.addEventListener("click", (e) => {
    const saveBtn = e.target.closest("[data-save]");
    if (saveBtn) {
      toggleSaved(saveBtn.dataset.save);
      return;
    }
    const detailTrigger = e.target.closest("[data-detail]");
    if (detailTrigger) {
      openProductModal(Number(detailTrigger.dataset.detail));
    }
  });

  productGrid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const thumb = e.target.closest(".product-thumb[data-detail]");
      if (thumb) {
        e.preventDefault();
        openProductModal(Number(thumb.dataset.detail));
      }
    }
  });

  // Detail-Modal & Impressum-Modal & Merkliste-Drawer
  const backdrop = document.getElementById("modalBackdrop");
  const detailModal = document.getElementById("detailModal");
  const detailBody = document.getElementById("modalBody");
  const imprintModal = document.getElementById("imprintModal");
  const wishDrawer = document.getElementById("wishDrawer");
  const wishList = document.getElementById("wishList");
  const wishCount = document.getElementById("wishCount");
  const wishTotal = document.getElementById("wishTotal");

  function updateBackdrop() {
    const anyOpen =
      !detailModal.hidden ||
      !imprintModal.hidden ||
      wishDrawer.classList.contains("is-open");
    backdrop.hidden = !anyOpen;
  }

  function openProductModal(id) {
    const p = PRODUCTS.find((item) => item.id === id);
    if (!p) return;
    const isSaved = savedIds.includes(p.id);

    detailBody.innerHTML = `
      <div class="modal-visual">
        ${ARTWORK[p.type](p.material)}
      </div>
      <div>
        <h3 id="modalTitle" style="margin:0;font-family:var(--font-serif);font-size:1.9rem;">${p.name}</h3>
        <p class="modal-meta">${p.subtitle}${p.unique ? " · Einzelstück" : ""}</p>
        <div class="modal-price">${formatPrice(p.price)}</div>
        <p style="margin:0 0 1.2rem;color:var(--ink-muted);font-size:0.94rem;">${p.details}</p>
        <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-sm" id="modalSaveBtn" data-id="${p.id}">
            ${isSaved ? "Auf der Merkliste" : "Auf Merkliste setzen"}
          </button>
          <a href="#kontakt" class="btn btn-ghost btn-sm" id="modalAskBtn">Anfrage stellen</a>
        </div>
      </div>
    `;

    detailModal.hidden = false;
    updateBackdrop();

    document.getElementById("modalSaveBtn").addEventListener("click", (ev) => {
      toggleSaved(Number(ev.currentTarget.dataset.id));
      openProductModal(p.id);
    });

    document.getElementById("modalAskBtn").addEventListener("click", () => {
      const msgField = document.getElementById("messageField");
      const note = `Anfrage zu: ${p.name} (${p.subtitle})\n`;
      if (!msgField.value.includes(p.name)) {
        msgField.value = note + msgField.value;
      }
      closeAllOverlays();
    });
  }

  function openWishlist() {
    wishDrawer.classList.add("is-open");
    wishDrawer.setAttribute("aria-hidden", "false");
    updateBackdrop();
  }

  function closeAllOverlays() {
    detailModal.hidden = true;
    imprintModal.hidden = true;
    wishDrawer.classList.remove("is-open");
    wishDrawer.setAttribute("aria-hidden", "true");
    updateBackdrop();
  }

  function renderWishlist() {
    wishCount.textContent = savedIds.length;
    const items = savedIds
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter(Boolean);

    if (!items.length) {
      wishList.innerHTML = `<li class="drawer-empty">Noch keine Schmuckstücke gemerkt.</li>`;
      wishTotal.textContent = "0 €";
      return;
    }

    wishList.innerHTML = items
      .map(
        (p) => `
          <li class="drawer-item">
            <div>
              <strong>${p.name}</strong>
              <small>${p.subtitle} · ${formatPrice(p.price)}</small>
            </div>
            <button type="button" class="link-btn" data-remove="${p.id}">Entfernen</button>
          </li>
        `
      )
      .join("");

    const sum = items.reduce((acc, p) => acc + p.price, 0);
    wishTotal.textContent = formatPrice(sum);
  }

  wishList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove]");
    if (!btn) return;
    toggleSaved(Number(btn.dataset.remove));
  });

  document.getElementById("wishOpenBtn").addEventListener("click", openWishlist);
  document.getElementById("wishCloseBtn").addEventListener("click", closeAllOverlays);
  document.getElementById("modalCloseBtn").addEventListener("click", closeAllOverlays);
  document.getElementById("imprintOpenBtn").addEventListener("click", () => {
    imprintModal.hidden = false;
    updateBackdrop();
  });
  document.getElementById("imprintCloseBtn").addEventListener("click", closeAllOverlays);
  backdrop.addEventListener("click", closeAllOverlays);

  document.getElementById("wishToFormBtn").addEventListener("click", () => {
    const items = savedIds
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter(Boolean);
    if (items.length) {
      const msgField = document.getElementById("messageField");
      const summary =
        "Gemerkte Stücke:\n" +
        items.map((p) => `- ${p.name} (${p.subtitle}, ${formatPrice(p.price)})`).join("\n") +
        "\n\n";
      if (!msgField.value.includes("Gemerkte Stücke:")) {
        msgField.value = summary + msgField.value;
      }
    }
    closeAllOverlays();
    document.getElementById("kontakt").scrollIntoView({ behavior: "smooth" });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllOverlays();
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  // Legierungen-Auswahl
  const alloyTitle = document.getElementById("alloyTitle");
  const alloyDesc = document.getElementById("alloyDesc");
  const alloySpecs = document.getElementById("alloySpecs");
  const alloyOrb = document.getElementById("alloyOrb");

  function selectAlloy(key) {
    const data = ALLOYS[key];
    if (!data) return;
    alloyTitle.textContent = data.title;
    alloyDesc.textContent = data.desc;
    alloyOrb.style.setProperty("--orb-grad", data.orb);
    alloySpecs.innerHTML = data.specs
      .map(([label, val]) => `<div><dt>${label}</dt><dd>${val}</dd></div>`)
      .join("");

    document.querySelectorAll(".alloy-btn").forEach((btn) => {
      const active = btn.dataset.alloy === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active);
    });
  }

  document.getElementById("alloyTabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".alloy-btn");
    if (btn) selectAlloy(btn.dataset.alloy);
  });

  // Mobile Navigation
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  menuToggle.addEventListener("click", () => {
    const next = !mainNav.classList.contains("is-open");
    mainNav.classList.toggle("is-open", next);
    menuToggle.setAttribute("aria-expanded", String(next));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Dezent bewegter Hero-Ring bei Mausbewegung
  const heroRingSvg = document.querySelector("#heroRing svg");
  if (
    heroRingSvg &&
    window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches
  ) {
    window.addEventListener(
      "pointermove",
      (e) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        heroRingSvg.style.transform = `translate(${(nx * 10).toFixed(1)}px, ${(ny * 8).toFixed(1)}px)`;
      },
      { passive: true }
    );
  }

  // Kontaktformular
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    contactForm.querySelectorAll("[required]").forEach((input) => {
      const val = input.value.trim();
      const badEmail = input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      const invalid = !val || badEmail;
      input.classList.toggle("is-invalid", invalid);
      if (invalid) valid = false;
    });

    if (!valid) {
      formFeedback.hidden = false;
      formFeedback.textContent = "Bitte füllen Sie Ihren Namen und eine gültige E-Mail-Adresse aus.";
      return;
    }

    const nameVal = contactForm.elements.name.value.trim();
    const topicVal = contactForm.elements.topic.value;
    formFeedback.hidden = false;
    formFeedback.textContent = `Vielen Dank, ${nameVal}. Ihre Anfrage zum Thema „${topicVal}“ wurde vorbereitet.`;
    contactForm.reset();
  });

  // Initialisierung
  document.getElementById("year").textContent = String(new Date().getFullYear());
  selectAlloy("gelb");
  renderProducts();
  renderWishlist();
})();
