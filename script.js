/* von Hoesslin – Demo */
(() => {
  "use strict";

  /* ---------- Produkte (Beispieldaten) ---------- */
  const PRODUCTS = [
    { id: 1, type: "ring",    name: "Ring Solstice",    sub: "750 Gelbgold · Brillant 0,30 ct", price: 2480, mat: "gold",   unique: true },
    { id: 2, type: "kette",   name: "Kette Nocturne",   sub: "750 Roségold · Anhänger Onyx",    price: 1190, mat: "rose" },
    { id: 3, type: "ohr",     name: "Ohrringe Tropfen", sub: "Platin · Aquamarin",              price: 3350, mat: "silver" },
    { id: 4, type: "armband", name: "Armreif Linea",    sub: "750 Gelbgold · gebürstet",        price: 2890, mat: "gold" },
    { id: 5, type: "ring",    name: "Ring Aurel",       sub: "750 Weißgold · Saphir",           price: 2960, mat: "silver", unique: true },
    { id: 6, type: "kette",   name: "Collier Mondhof",  sub: "750 Gelbgold · Perle",            price: 1740, mat: "gold" },
    { id: 7, type: "ohr",     name: "Creolen Welle",    sub: "750 Roségold · gehämmert",        price: 980,  mat: "rose" },
    { id: 8, type: "armband", name: "Armband Glied",    sub: "Platin · handgeschmiedet",        price: 4120, mat: "silver", unique: true },
    { id: 9, type: "ring",    name: "Ring Morgenrot",   sub: "750 Roségold · Morganit",         price: 1860, mat: "rose" }
  ];

  const fmt = n => n.toLocaleString("de-DE") + " €";
  const stroke = m => `url(#${m})`;

  /* einfache, handgezeichnete SVG-Motive */
  const SHAPES = {
    ring: m => `
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="116" r="58" fill="none" stroke="${stroke(m)}" stroke-width="16"/>
        <circle cx="100" cy="116" r="58" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="1.5" stroke-dasharray="1 6"/>
        <g transform="translate(100 52)">
          <polygon points="0,-20 15,-7 9,15 -9,15 -15,-7" fill="url(#stone)" stroke="rgba(60,40,10,.55)" stroke-width="1.5"/>
          <path d="M-15,-7 L0,-1 L15,-7 M0,-1 L0,15" fill="none" stroke="rgba(0,0,0,.25)"/>
        </g>
      </svg>`,
    kette: m => `
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <path d="M24 34 C 40 150, 160 150, 176 34" fill="none" stroke="${stroke(m)}" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="7 3"/>
        <path d="M100 124 L100 136" stroke="${stroke(m)}" stroke-width="3"/>
        <ellipse cx="100" cy="158" rx="16" ry="23" fill="#1a1814" stroke="${stroke(m)}" stroke-width="5"/>
        <ellipse cx="94" cy="150" rx="4" ry="8" fill="rgba(255,255,255,.28)"/>
      </svg>`,
    ohr: m => `
      <svg viewBox="0 0 200 200" aria-hidden="true">
        ${[62, 138].map(x => `
        <g transform="translate(${x} 0)">
          <circle cx="0" cy="48" r="6" fill="${stroke(m)}"/>
          <path d="M0 54 L0 78" stroke="${stroke(m)}" stroke-width="3"/>
          <path d="M0 80 C 20 108, 18 134, 0 150 C -18 134, -20 108, 0 80Z" fill="url(#stone)" stroke="${stroke(m)}" stroke-width="5" stroke-linejoin="round"/>
          <path d="M-5 102 C -8 114, -6 124, -2 132" stroke="rgba(255,255,255,.7)" stroke-width="2" fill="none" stroke-linecap="round"/>
        </g>`).join("")}
      </svg>`,
    armband: m => `
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <ellipse cx="100" cy="104" rx="70" ry="52" fill="none" stroke="${stroke(m)}" stroke-width="20"/>
        <ellipse cx="100" cy="104" rx="70" ry="52" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="1.5" stroke-dasharray="1 6" transform="translate(0 -6)"/>
        <ellipse cx="100" cy="104" rx="60" ry="42" fill="none" stroke="rgba(0,0,0,.25)"/>
      </svg>`
  };

  /* ---------- Merkliste ---------- */
  const KEY = "hoesslin-merkliste";
  let wish = [];
  try { wish = JSON.parse(localStorage.getItem(KEY)) || []; } catch (_) { wish = []; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(wish)); } catch (_) {} };

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- Raster rendern ---------- */
  const grid = $("#grid");
  grid.innerHTML = PRODUCTS.map((p, i) => `
    <article class="card" data-type="${p.type}">
      <div class="card-visual">
        <span class="card-no">${String(i + 1).padStart(2, "0")}</span>
        ${p.unique ? '<span class="card-unique">Unikat</span>' : ""}
        ${SHAPES[p.type](p.mat)}
      </div>
      <button class="card-add" data-id="${p.id}" aria-pressed="false">Merken</button>
      <div class="card-info">
        <div>
          <h3>${p.name}</h3>
          <p>${p.sub}</p>
        </div>
        <span class="card-price">${fmt(p.price)}</span>
      </div>
    </article>`).join("");

  function syncButtons() {
    $$(".card-add").forEach(b => {
      const on = wish.includes(Number(b.dataset.id));
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", on);
      b.textContent = on ? "Gemerkt ✓" : "Merken";
    });
    $("#wishCount").textContent = wish.length;
  }

  grid.addEventListener("click", e => {
    const b = e.target.closest(".card-add");
    if (!b) return;
    const id = Number(b.dataset.id);
    wish = wish.includes(id) ? wish.filter(x => x !== id) : [...wish, id];
    save(); syncButtons(); renderDrawer();
  });

  /* ---------- Filter ---------- */
  $$(".chip").forEach(chip => chip.addEventListener("click", () => {
    $$(".chip").forEach(c => { c.classList.remove("is-active"); c.setAttribute("aria-selected", "false"); });
    chip.classList.add("is-active");
    chip.setAttribute("aria-selected", "true");
    const f = chip.dataset.filter;
    $$(".card").forEach(c => c.classList.toggle("is-hidden", f !== "alle" && c.dataset.type !== f));
  }));

  /* ---------- Drawer ---------- */
  const drawer = $("#drawer"), bg = $("#drawerBg"), list = $("#drawerList");

  function renderDrawer() {
    if (!wish.length) {
      list.innerHTML = '<li class="drawer-empty">Noch nichts gemerkt.</li>';
      $("#drawerMail").style.display = "none";
      return;
    }
    $("#drawerMail").style.display = "";
    const items = wish.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
    list.innerHTML = items.map(p => `
      <li>
        <b>${p.name}</b>
        <button data-rm="${p.id}">Entfernen</button>
        <small>${p.sub} · ${fmt(p.price)}</small>
      </li>`).join("");
    const body = "Guten Tag,\n\nich interessiere mich für:\n\n" +
      items.map(p => `– ${p.name} (${p.sub})`).join("\n") + "\n\nViele Grüße";
    $("#drawerMail").href = "mailto:atelier@hoesslin.example?subject=" +
      encodeURIComponent("Anfrage Merkliste") + "&body=" + encodeURIComponent(body);
  }

  list.addEventListener("click", e => {
    const rm = e.target.closest("[data-rm]");
    if (!rm) return;
    wish = wish.filter(x => x !== Number(rm.dataset.rm));
    save(); syncButtons(); renderDrawer();
  });

  function openDrawer() {
    bg.hidden = false;
    requestAnimationFrame(() => { bg.classList.add("is-open"); drawer.classList.add("is-open"); });
    drawer.setAttribute("aria-hidden", "false");
    $("#drawerClose").focus();
  }
  function closeDrawer() {
    bg.classList.remove("is-open"); drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    setTimeout(() => { bg.hidden = true; }, 350);
    $("#wishBtn").focus();
  }
  $("#wishBtn").addEventListener("click", openDrawer);
  $("#drawerClose").addEventListener("click", closeDrawer);
  bg.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && drawer.classList.contains("is-open")) closeDrawer(); });

  /* ---------- Material ---------- */
  const MATS = {
    gelb: {
      title: "Gelbgold 750",
      grad: "conic-gradient(from 210deg, #f3dfa6, #b8892f, #f6e7b8, #8d6a2b, #f3dfa6)",
      desc: "Der Klassiker: warm, tief, zeitlos. 18 Karat enthalten 75 % Feingold – weich genug für feine Arbeit, hart genug für den Alltag.",
      list: [["Feingehalt", "750 / 1000"], ["Farbe", "warmes Gelb"], ["Pflege", "unkompliziert"], ["Geeignet für", "Ringe, Ketten, Siegel"]]
    },
    rose: {
      title: "Roségold 750",
      grad: "conic-gradient(from 210deg, #f1d2c0, #b2765f, #f5ddd0, #9a5f4b, #f1d2c0)",
      desc: "Ein Anteil Kupfer färbt das Gold rötlich. Roségold schmeichelt der Haut und wird mit den Jahren eher wärmer als stumpfer.",
      list: [["Feingehalt", "750 / 1000"], ["Farbe", "Kupferrosa"], ["Pflege", "unkompliziert"], ["Geeignet für", "Eheringe, Creolen"]]
    },
    weiss: {
      title: "Weißgold 750",
      grad: "conic-gradient(from 210deg, #fbfbf9, #a8a8a3, #ededea, #85857f, #fbfbf9)",
      desc: "Gold, mit Palladium legiert und auf Wunsch rhodiniert. Es lässt Steine kühl und klar wirken, besonders Diamanten und Saphire.",
      list: [["Feingehalt", "750 / 1000"], ["Farbe", "silbrig, hell"], ["Pflege", "Rhodium nach Jahren erneuern"], ["Geeignet für", "Steinbesatz, Pavé"]]
    },
    platin: {
      title: "Platin 950",
      grad: "conic-gradient(from 210deg, #f2f5f7, #7b8791, #e3e8eb, #5f6a73, #f2f5f7)",
      desc: "Dicht, schwer und von Natur aus weiß. Platin färbt sich nicht und hält Steine besonders sicher – dafür ist es aufwendiger zu verarbeiten.",
      list: [["Feingehalt", "950 / 1000"], ["Farbe", "natürlich weiß"], ["Pflege", "entwickelt Patina"], ["Geeignet für", "Verlobungsringe, Armbänder"]]
    }
  };

  function setMat(key) {
    const m = MATS[key];
    $("#matTitle").textContent = m.title;
    $("#matDesc").textContent = m.desc;
    $("#matSwatch").style.setProperty("--grad", m.grad);
    $("#matList").innerHTML = m.list.map(([a, b]) => `<li><span>${a}</span><span>${b}</span></li>`).join("");
    $$(".mat").forEach(b => {
      const on = b.dataset.mat === key;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on);
    });
  }
  $("#matPick").addEventListener("click", e => {
    const b = e.target.closest(".mat");
    if (b) setMat(b.dataset.mat);
  });
  setMat("gelb");

  /* ---------- Header / Menü ---------- */
  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("is-solid", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const burger = $("#burger"), nav = $("#nav");
  const toggleNav = open => {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger.addEventListener("click", () => toggleNav(!nav.classList.contains("is-open")));
  $$("a", nav).forEach(a => a.addEventListener("click", () => toggleNav(false)));

  /* ---------- Reveal ---------- */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries, o) => entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("is-in"); o.unobserve(en.target); }
      }), { threshold: .12, rootMargin: "0px 0px -6% 0px" })
    : null;
  $$(".reveal").forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 70 + "ms";
    io ? io.observe(el) : el.classList.add("is-in");
  });

  /* ---------- Ring folgt der Maus (leicht) ---------- */
  const ring = $("#heroRing svg");
  if (ring && matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
    window.addEventListener("pointermove", e => {
      const x = (e.clientX / innerWidth - .5) * 2;
      const y = (e.clientY / innerHeight - .5) * 2;
      ring.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg) translate(${x * 8}px, ${y * 8}px)`;
    }, { passive: true });
  }

  /* ---------- Formular (Demo) ---------- */
  const form = $("#form");
  form.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    $$("input[required]", form).forEach(f => {
      const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
      f.classList.toggle("is-bad", bad);
      if (bad) ok = false;
    });
    if (!ok) return;
    $("#formOk").hidden = false;
    form.reset();
  });

  /* ---------- Sonstiges ---------- */
  $("#year").textContent = new Date().getFullYear();
  syncButtons();
  renderDrawer();
})();
