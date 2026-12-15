* =========================================================
   MY BEAUTY — Logique du site (navigation, filtres, réservation)
   ========================================================= */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const money = (value) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);

const dur = (minutes) =>
  minutes >= 60
    ? `${Math.floor(minutes / 60)} h${minutes % 60 ? String(minutes % 60).padStart(2, "0") : ""}`
    : `${minutes} min`;

const starRow = (rating) =>
  `<span class="stars">${"★".repeat(Math.round(rating))}${"☆".repeat(5 - Math.round(rating))}</span>`;

const formatDate = (iso) =>
  iso
    ? new Date(`${iso}T12:00:00`).toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

const todayISO = () => new Date().toISOString().slice(0, 10);

/* =========================================================
   En-tête et pied de page (injectés sur toutes les pages)
   ========================================================= */

const NAV = [
  ["index.html", "Accueil", "home"],
  ["prestations.html", "Prestations", "prestations"],
  ["professionnelles.html", "Professionnelles", "professionnelles"],
  ["faq.html", "FAQ", "faq"],
  ["contact.html", "Contact", "contact"],
];

function renderChrome() {
  const page = document.body.dataset.page || "home";

  const links = NAV.map(
    ([href, label, key]) =>
      `<li class="nav-item"><a class="nav-link ${page === key ? "active" : ""}" href="${href}">${label}</a></li>`
  ).join("");

  const header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `
      <nav class="navbar navbar-expand-lg py-3">
        <div class="container">
          <a class="navbar-brand brand" href="index.html">My Beauty<small>Votre beauté, votre moment</small></a>
          <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse"
                  data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Ouvrir le menu">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="mainNav">
            <ul class="navbar-nav mx-auto">${links}</ul>
            <div class="d-flex flex-wrap gap-2 mt-3 mt-lg-0">
              <a class="btn btn-ghost" href="mon-espace.html">Mon espace</a>
              <a class="btn btn-rose" href="reservation.html">Réserver</a>
            </div>
          </div>
        </div>
      </nav>`;
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container">
        <div class="row g-4">
          <div class="col-lg-4">
            <a class="brand" href="index.html">My Beauty</a>
            <p class="mt-3 mb-3" style="max-width: 32ch">
              Le rendez-vous beauté qui vous ressemble : coiffure, maquillage, manucure et soins du visage,
              auprès de professionnelles sélectionnées.
            </p>
            <p class="meta mb-1">12 rue des Lilas, 75011 Paris</p>
            <p class="meta mb-1">01 84 25 63 90 — bonjour@mybeauty.fr</p>
            <p class="meta mb-0">Du mardi au samedi, 9 h — 19 h</p>
          </div>
          <div class="col-6 col-lg-2">
            <h4>Prestations</h4>
            <ul>
              <li><a href="prestations.html?categorie=coiffure">Coiffure</a></li>
              <li><a href="prestations.html?categorie=maquillage">Maquillage</a></li>
              <li><a href="prestations.html?categorie=manucure">Manucure</a></li>
              <li><a href="prestations.html?categorie=visage">Soins du visage</a></li>
              <li><a href="prestations.html?categorie=forfait">Forfaits</a></li>
            </ul>
          </div>
          <div class="col-6 col-lg-2">
            <h4>Le site</h4>
            <ul>
              <li><a href="professionnelles.html">Les professionnelles</a></li>
              <li><a href="reservation.html">Réserver</a></li>
              <li><a href="mon-espace.html">Mon espace</a></li>
              <li><a href="faq.html">FAQ</a></li>
            </ul>
          </div>
          <div class="col-6 col-lg-2">
            <h4>Aide</h4>
            <ul>
              <li><a href="faq.html">Annulation et retard</a></li>
              <li><a href="faq.html">Paiement et acompte</a></li>
              <li><a href="contact.html">Nous contacter</a></li>
              <li><a href="mentions.html">Mentions légales</a></li>
            </ul>
          </div>
          <div class="col-6 col-lg-2">
            <h4>Suivre</h4>
            <ul>
              <li><a href="https://www.instagram.com/" target="_blank" rel="noopener">Instagram</a></li>
              <li><a href="https://www.pinterest.fr/" target="_blank" rel="noopener">Pinterest</a></li>
              <li><a href="https://www.tiktok.com/" target="_blank" rel="noopener">TikTok</a></li>
            </ul>
          </div>
        </div>
        <div class="legal d-flex flex-wrap justify-content-between gap-2">
          <span>© ${new Date().getFullYear()} MY BEAUTY — Tous droits réservés.</span>
          <span>Projet pédagogique — HTML, CSS, JavaScript et Bootstrap.</span>
        </div>
      </div>`;
  }
}

/* =========================================================
   Cartes réutilisables
   ========================================================= */

function serviceCard(service) {
  return `
    <div class="col-12 col-sm-6 col-lg-4">
      <a class="card-soft d-flex flex-column" href="prestation.html?id=${service.id}">
        <img src="${service.image_url}" alt="${service.name}" loading="lazy" />
        <div class="card-body d-flex flex-column">
          <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
            <span class="pill">${CATEGORIES[service.category].label}</span>
            <span class="pill pill-rose">${RANGES[service.range]}</span>
          </div>
          <h3 class="mb-2">${service.name}</h3>
          <p class="lead-soft small flex-grow-1">${service.description}</p>
          <div class="d-flex justify-content-between align-items-end mt-3">
            <div>
              <div class="price">${money(service.price)}</div>
              <div class="meta">${dur(service.duration_min)}</div>
            </div>
            <span class="meta">Voir la fiche →</span>
          </div>
        </div>
      </a>
    </div>`;
}

function proCard(pro) {
  return `
    <div class="col-12 col-md-6 col-lg-4">
      <a class="card-soft d-flex flex-column" href="professionnelle.html?id=${pro.id}">
        <img src="${pro.image_url}" alt="${pro.name}" loading="lazy" />
        <div class="card-body d-flex flex-column">
          <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
            <span class="pill">${CATEGORIES[pro.category].label}</span>
            <span class="meta">${pro.city}</span>
          </div>
          <h3 class="mb-1">${pro.name}</h3>
          <div class="meta mb-2">${pro.title}</div>
          <div class="d-flex align-items-center gap-2 mb-3">
            ${starRow(pro.rating)}
            <span class="meta">${pro.rating.toFixed(1)} · ${pro.reviews_count} avis</span>
          </div>
          <p class="lead-soft small flex-grow-1">${pro.bio.slice(0, 130)}…</p>
          <div class="d-flex justify-content-between align-items-end mt-3">
            <span class="price">dès ${money(pro.price_from)}</span>
            <span class="meta">${pro.experience_years} ans d'expérience</span>
          </div>
        </div>
      </a>
    </div>`;
}

/* =========================================================
   Page d'accueil
   ========================================================= */

function initHome() {
  const hero = document.getElementById("hero-image");
  if (hero) hero.src = HERO_IMAGE;

  const catGrid = document.getElementById("category-grid");
  if (catGrid) {
    catGrid.innerHTML = Object.entries(CATEGORIES)
      .map(
        ([key, cat]) => `
        <div class="col-12 col-sm-6 col-lg-4 ${key === "forfait" ? "col-lg-8" : ""}">
          <a class="cat-card" href="prestations.html?categorie=${key}">
            <img src="${cat.image}" alt="${cat.label}" loading="lazy" />
            <span class="cat-label">
              <span>${cat.baseline}</span>
              <strong>${cat.label}</strong>
            </span>
          </a>
        </div>`
      )
      .join("");
  }

  const forfaits = document.getElementById("forfait-grid");
  if (forfaits) {
    forfaits.innerHTML = SERVICES.filter((s) => s.category === "forfait")
      .map(
        (s) => `
        <div class="col-12 col-lg-4">
          <div class="card-soft d-flex flex-column h-100">
            <img src="${s.image_url}" alt="${s.name}" loading="lazy" />
            <div class="card-body d-flex flex-column">
              <span class="pill pill-rose align-self-start mb-2">Forfait</span>
              <h3 class="mb-2">${s.name}</h3>
              <p class="lead-soft small">${s.description}</p>
              <ul class="small text-muted mb-4">
                ${s.highlights.map((h) => `<li>${h}</li>`).join("")}
              </ul>
              <div class="mt-auto d-flex justify-content-between align-items-center">
                <div>
                  <div class="price">${money(s.price)}</div>
                  <div class="meta">${dur(s.duration_min)}</div>
                </div>
                <a class="btn btn-rose btn-sm" href="reservation.html?service=${s.id}">Réserver</a>
              </div>
            </div>
          </div>
        </div>`
      )
      .join("");
  }

  const testimonialGrid = document.getElementById("testimonial-grid");
  if (testimonialGrid) {
    testimonialGrid.innerHTML = REVIEWS.slice(0, 3)
      .map(
        (r) => `
        <div class="col-12 col-md-4">
          <div class="card-soft h-100">
            <div class="card-body">
              ${starRow(r.rating)}
              <p class="quote mt-3 mb-4">« ${r.comment} »</p>
              <div class="meta">${r.client_name} — ${r.service_name}</div>
            </div>
          </div>
        </div>`
      )
      .join("");
  }
}

/* =========================================================
   Page prestations
   ========================================================= */

function initPrestations() {
  const grid = document.getElementById("services-grid");
  if (!grid) return;

  const chips = document.getElementById("service-chips");
  const search = document.getElementById("service-search");
  const rangeSelect = document.getElementById("range-select");
  const count = document.getElementById("services-count");

  const params = new URLSearchParams(location.search);
  const state = {
    category: CATEGORIES[params.get("categorie")] ? params.get("categorie") : "",
    range: "",
    query: "",
  };

  const chipList = [["", "Tout"]].concat(Object.entries(CATEGORIES).map(([k, c]) => [k, c.label]));

  function renderChips() {
    chips.innerHTML = chipList
      .map(
        ([key, label]) =>
          `<button type="button" class="btn btn-ghost ${state.category === key ? "active" : ""}" data-cat="${key}">${label}</button>`
      )
      .join("");
    $$("button[data-cat]", chips).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.cat;
        renderChips();
        render();
      });
    });
  }

  function render() {
    const list = SERVICES.filter((s) => {
      if (state.category && s.category !== state.category) return false;
      if (state.range && s.range !== state.range) return false;
      if (state.query) {
        const haystack = `${s.name} ${s.description} ${CATEGORIES[s.category].label}`.toLowerCase();
        if (!haystack.includes(state.query.toLowerCase())) return false;
      }
      return true;
    }).sort((a, b) => a.price - b.price);

    count.textContent = `${list.length} prestation${list.length > 1 ? "s" : ""}`;
    grid.innerHTML = list.length
      ? list.map(serviceCard).join("")
      : `<div class="col-12"><div class="empty-state">Aucune prestation ne correspond à votre recherche.</div></div>`;
  }

  search.addEventListener("input", (event) => {
    state.query = event.target.value.trim();
    render();
  });
  rangeSelect.addEventListener("change", (event) => {
    state.range = event.target.value;
    render();
  });

  renderChips();
  render();
}

/* =========================================================
   Page prestation (fiche détaillée)
   ========================================================= */

function initPrestationDetail() {
  const root = document.getElementById("service-detail");
  if (!root) return;

  const id = new URLSearchParams(location.search).get("id");
  const service = SERVICES.find((s) => s.id === id);

  if (!service) {
    root.innerHTML = `<div class="empty-state">Cette prestation n'existe pas ou n'est plus disponible.
      <div class="mt-3"><a class="btn btn-rose" href="prestations.html">Voir toutes les prestations</a></div></div>`;
    return;
  }

  document.title = `${service.name} — MY BEAUTY`;

  const pros = PROFESSIONALS.filter(
    (p) => service.category === "forfait" || p.category === service.category || p.category === "forfait"
  );

  root.innerHTML = `
    <div class="row g-5 align-items-center">
      <div class="col-lg-6">
        <img src="${service.image_url}" alt="${service.name}" class="w-100" style="border-radius: 20px; height: 460px; object-fit: cover" />
      </div>
      <div class="col-lg-6">
        <div class="d-flex gap-2 mb-3">
          <span class="pill">${CATEGORIES[service.category].label}</span>
          <span class="pill pill-rose">${RANGES[service.range]}</span>
        </div>
        <h1>${service.name}</h1>
        <p class="lead-soft mt-3">${service.description}</p>
        <div class="d-flex gap-4 my-4">
          <div>
            <div class="meta">Durée</div>
            <div class="price">${dur(service.duration_min)}</div>
          </div>
          <div>
            <div class="meta">Tarif</div>
            <div class="price">${money(service.price)}</div>
          </div>
          <div>
            <div class="meta">Acompte 20 %</div>
            <div class="price">${money(service.price * 0.2)}</div>
          </div>
        </div>
        <ul class="mb-4">
          ${service.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
        <div class="d-flex flex-wrap gap-2">
          <a class="btn btn-rose" href="reservation.html?service=${service.id}">Réserver cette prestation</a>
          <a class="btn btn-outline-ink" href="prestations.html?categorie=${service.category}">Voir la catégorie</a>
        </div>
      </div>
    </div>

    <div class="row g-3 mt-5">
      <div class="col-12">
        <h2 class="mb-4">Les professionnelles qui réalisent cette prestation</h2>
      </div>
      ${pros.map(proCard).join("")}
    </div>`;
}

/* =========================================================
   Page professionnelles
   ========================================================= */

function initProfessionals() {
  const grid = document.getElementById("pros-grid");
  if (!grid) return;

  const chips = document.getElementById("pros-chips");
  const params = new URLSearchParams(location.search);
  let category = CATEGORIES[params.get("categorie")] ? params.get("categorie") : "";

  const chipList = [["", "Toutes"]].concat(Object.entries(CATEGORIES).map(([k, c]) => [k, c.label]));

  function render() {
    chips.innerHTML = chipList
      .map(
        ([key, label]) =>
          `<button type="button" class="btn btn-ghost ${category === key ? "active" : ""}" data-cat="${key}">${label}</button>`
      )
      .join("");
    $$("button[data-cat]", chips).forEach((btn) =>
      btn.addEventListener("click", () => {
        category = btn.dataset.cat;
        render();
      })
    );

    const list = PROFESSIONALS.filter((p) => !category || p.category === category).sort(
      (a, b) => b.rating - a.rating
    );
    grid.innerHTML = list.map(proCard).join("");
  }

  render();
}

/* =========================================================
   Page profil d'une professionnelle
   ========================================================= */

function initProfessionalDetail() {
  const root = document.getElementById("pro-detail");
  if (!root) return;

  const id = new URLSearchParams(location.search).get("id");
  const pro = PROFESSIONALS.find((p) => p.id === id);

  if (!pro) {
    root.innerHTML = `<div class="empty-state">Cette professionnelle n'existe pas ou n'est plus disponible.
      <div class="mt-3"><a class="btn btn-rose" href="professionnelles.html">Voir les professionnelles</a></div></div>`;
    return;
  }

  document.title = `${pro.name} — MY BEAUTY`;

  const reviews = REVIEWS.filter((r) => r.professional_id === pro.id);
  const services = SERVICES.filter(
    (s) => pro.category === "forfait" || s.category === pro.category || s.category === "forfait"
  );
  const days = ["", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];

  root.innerHTML = `
    <div class="row g-5">
      <div class="col-lg-4">
        <img src="${pro.image_url}" alt="${pro.name}" class="w-100" style="border-radius: 20px; height: 420px; object-fit: cover" />
      </div>
      <div class="col-lg-8">
        <span class="pill mb-3 d-inline-block">${CATEGORIES[pro.category].label}</span>
        <h1>${pro.name}</h1>
        <div class="lead-soft">${pro.title} · ${pro.city}</div>
        <div class="d-flex align-items-center gap-2 my-3">
          ${starRow(pro.rating)}
          <span class="meta">${pro.rating.toFixed(1)} · ${pro.reviews_count} avis</span>
        </div>
        <p>${pro.bio}</p>
        <div class="row g-3 my-4">
          <div class="col-6 col-md-3">
            <div class="meta">Expérience</div>
            <div class="price">${pro.experience_years} ans</div>
          </div>
          <div class="col-6 col-md-3">
            <div class="meta">Dès</div>
            <div class="price">${money(pro.price_from)}</div>
          </div>
          <div class="col-6 col-md-3">
            <div class="meta">Jours</div>
            <div class="small">${pro.working_days.map((d) => days[d]).join(", ")}</div>
          </div>
          <div class="col-6 col-md-3">
            <div class="meta">Horaires</div>
            <div class="small">${pro.start_hour} h — ${pro.end_hour} h</div>
          </div>
        </div>
        <div class="d-flex flex-wrap gap-2 mb-4">
          ${pro.specialties.map((s) => `<span class="pill">${s}</span>`).join("")}
        </div>
        <div class="meta mb-4">Langues : ${pro.languages.join(", ")}</div>
        <a class="btn btn-rose" href="reservation.html?pro=${pro.id}">Réserver avec ${pro.name.split(" ")[0]}</a>
      </div>
    </div>

    <div class="row g-5 mt-5">
      <div class="col-lg-7">
        <h2 class="mb-4">Avis vérifiés</h2>
        ${
          reviews.length
            ? reviews
                .map(
                  (r) => `
              <div class="border-bottom py-4">
                ${starRow(r.rating)}
                <p class="quote mt-2 mb-2">« ${r.comment} »</p>
                <div class="meta">${r.client_name} — ${r.service_name} · ${formatDate(r.review_date)}</div>
              </div>`
                )
                .join("")
            : `<div class="empty-state">Pas encore d'avis pour cette professionnelle.</div>`
        }
      </div>
      <div class="col-lg-5">
        <h2 class="mb-4">Prestations</h2>
        ${services
          .map(
            (s) => `
          <a class="d-flex justify-content-between align-items-center gap-3 py-3 border-bottom" href="prestation.html?id=${s.id}">
            <span>
              <strong class="d-block">${s.name}</strong>
              <span class="meta">${dur(s.duration_min)}</span>
            </span>
            <span class="price">${money(s.price)}</span>
          </a>`
          )
          .join("")}
      </div>
    </div>`;
}

/* =========================================================
   Réservation en trois étapes
   ========================================================= */

const STORAGE_KEY = "mybeauty_bookings";
const getBookings = () => JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
const setBookings = (list) => localStorage.setItem(STORAGE_KEY, JSON.stringify(list));

function initReservation() {
  const root = document.getElementById("booking-root");
  if (!root) return;

  const booking = {
    serviceId: null,
    proId: null,
    date: "",
    time: "",
    payment: "acompte",
    name: "",
    phone: "",
    notes: "",
  };

  let step = 1;
  const params = new URLSearchParams(location.search);
  const presetService = SERVICES.find((s) => s.id === params.get("service"));
  const presetPro = PROFESSIONALS.find((p) => p.id === params.get("pro"));
  if (presetService) {
    booking.serviceId = presetService.id;
    step = 2;
  }

  const service = () => SERVICES.find((s) => s.id === booking.serviceId);
  const pro = () => PROFESSIONALS.find((p) => p.id === booking.proId);

  const relevantPros = () => {
    const s = service();
    if (!s) return [];
    return PROFESSIONALS.filter(
      (p) => s.category === "forfait" || p.category === s.category || p.category === "forfait"
    ).sort((a, b) => b.rating - a.rating);
  };

  const deposit = () => Math.round((service()?.price || 0) * 0.2 * 100) / 100;

  /* ---------- Rendu de l'en-tête d'étapes ---------- */
  function renderStepper() {
    const labels = ["Prestation", "Professionnelle", "Créneau"];
    $("#stepper").innerHTML = labels
      .map(
        (label, index) =>
          `<div class="stepper-item ${step === index + 1 ? "active" : ""}">
             <span class="meta">Étape ${index + 1}</span><br />${label}
           </div>`
      )
      .join("");
  }

  /* ---------- Étape 1 : prestation ---------- */
  let activeCategory = presetService
    ? presetService.category
    : presetPro
      ? presetPro.category
      : "";

  function renderServices() {
    const chips = [["", "Tout"]].concat(Object.entries(CATEGORIES).map(([k, c]) => [k, c.label]));
    $("#service-chips").innerHTML = chips
      .map(
        ([key, label]) =>
          `<button type="button" class="btn btn-ghost ${activeCategory === key ? "active" : ""}" data-cat="${key}">${label}</button>`
      )
      .join("");
    $$("#service-chips button").forEach((btn) =>
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.cat;
        renderServices();
      })
    );

    const list = SERVICES.filter((s) => !activeCategory || s.category === activeCategory).sort(
      (a, b) => a.price - b.price
    );

    $("#service-picker").innerHTML = list
      .map(
        (s) => `
        <div class="col-12 col-md-6">
          <button type="button" class="select-card ${booking.serviceId === s.id ? "selected" : ""}" data-service="${s.id}">
            <img src="${s.image_url}" alt="${s.name}" loading="lazy" />
            <div class="d-flex justify-content-between align-items-start gap-2">
              <strong class="d-block">${s.name}</strong>
              <span class="price">${money(s.price)}</span>
            </div>
            <div class="meta">${CATEGORIES[s.category].label} · ${dur(s.duration_min)}</div>
          </button>
        </div>`
      )
      .join("");

    $$("#service-picker button[data-service]").forEach((btn) =>
      btn.addEventListener("click", () => {
        booking.serviceId = btn.dataset.service;
        booking.proId = null;
        booking.time = "";
        const allowed = presetPro && relevantPros().some((p) => p.id === presetPro.id);
        if (allowed) {
          booking.proId = presetPro.id;
          if (!booking.date) booking.date = todayISO();
          goTo(3);
        } else {
          goTo(2);
        }
      })
    );
  }

  /* ---------- Étape 2 : professionnelle ---------- */
  function renderPros() {
    const list = relevantPros();
    $("#pro-picker").innerHTML = list.length
      ? list
          .map(
            (p) => `
        <div class="col-12 col-md-6">
          <button type="button" class="select-card ${booking.proId === p.id ? "selected" : ""}" data-pro="${p.id}">
            <div class="d-flex gap-3 align-items-center">
              <img src="${p.image_url}" alt="${p.name}" class="avatar-round" style="height:64px;width:64px;margin:0" />
              <div>
                <strong class="d-block">${p.name}</strong>
                <span class="meta">${p.title}</span>
              </div>
            </div>
            <div class="d-flex align-items-center gap-2 mt-3">
              ${starRow(p.rating)}
              <span class="meta">${p.rating.toFixed(1)} · ${p.city}</span>
            </div>
            <div class="meta mt-1">Dès ${money(p.price_from)}</div>
          </button>
        </div>`
          )
          .join("")
      : `<div class="col-12"><div class="empty-state">Aucune professionnelle disponible pour cette prestation.</div></div>`;

    $$("#pro-picker button[data-pro]").forEach((btn) =>
      btn.addEventListener("click", () => {
        booking.proId = btn.dataset.pro;
        booking.time = "";
        if (!booking.date) booking.date = todayISO();
        goTo(3);
      })
    );
  }

  /* ---------- Étape 3 : créneau + règlement ---------- */
  const DAY_NAMES = ["", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];

  function isoWeekday(iso) {
    const day = new Date(`${iso}T12:00:00`).getDay();
    return day === 0 ? 7 : day;
  }

  function takenSlots(p, iso) {
    return getBookings()
      .filter((b) => b.status !== "cancelled" && b.professional_id === p.id && b.date === iso)
      .map((b) => b.time);
  }

  function renderSchedule() {
    const p = pro();
    const s = service();
    if (!p || !s) return;

    $("#date-picker").innerHTML = `
      <div class="row g-3 align-items-end mb-4">
        <div class="col-12 col-sm-6">
          <label class="form-label" for="booking-date">Date du rendez-vous</label>
          <input type="date" class="form-control" id="booking-date" min="${todayISO()}" value="${booking.date || ""}" />
        </div>
        <div class="col-12 col-sm-6">
          <p class="meta mb-2">${p.name} reçoit le ${p.working_days.map((d) => DAY_NAMES[d]).join(", ")},
          de ${p.start_hour} h à ${p.end_hour} h.</p>
        </div>
      </div>
      <div id="slots"></div>`;

    $("#booking-date").addEventListener("change", (event) => {
      booking.date = event.target.value;
      booking.time = "";
      renderSlots();
      renderRecap();
    });

    renderSlots();
  }

  function renderSlots() {
    const container = $("#slots");
    if (!container) return;
    const p = pro();
    const s = service();

    if (!booking.date) {
      container.innerHTML = `<p class="lead-soft small">Choisissez une date pour voir les créneaux disponibles.</p>`;
      return;
    }

    if (!p.working_days.includes(isoWeekday(booking.date))) {
      container.innerHTML = `<div class="alert-soft">${p.name} ne travaille pas ce jour-là. Merci de choisir une autre date.</div>`;
      return;
    }

    const taken = takenSlots(p, booking.date);
    const slots = [];
    for (let minutes = p.start_hour * 60; minutes + s.duration_min <= p.end_hour * 60; minutes += 30) {
      const h = String(Math.floor(minutes / 60)).padStart(2, "0");
      const m = String(minutes % 60).padStart(2, "0");
      slots.push(`${h}:${m}`);
    }

    container.innerHTML = `
      <div class="meta mb-2">Créneaux disponibles le ${formatDate(booking.date)}</div>
      <div class="slot-grid">
        ${slots
          .map(
            (slot) =>
              `<button type="button" class="slot ${booking.time === slot ? "selected" : ""}"
                data-slot="${slot}" ${taken.includes(slot) ? "disabled" : ""}>${slot}</button>`
          )
          .join("")}
      </div>
      <p class="meta mt-3">Les créneaux barrés sont déjà réservés.</p>`;

    $$("#slots button[data-slot]").forEach((btn) =>
      btn.addEventListener("click", () => {
        booking.time = btn.dataset.slot;
        renderSlots();
        renderRecap();
      })
    );
  }

  function renderPayment() {
    const s = service();
    if (!s) return;
    $("#payment").innerHTML = `
      <div class="row g-3">
        <div class="col-12 col-md-6">
          <label class="select-card ${booking.payment === "acompte" ? "selected" : ""}" style="display:block">
            <input type="radio" name="payment" value="acompte" ${booking.payment === "acompte" ? "checked" : ""} />
            <strong class="d-block mt-2">Acompte de 20 % — ${money(deposit())}</strong>
            <span class="meta">Le solde est réglé sur place, le jour du rendez-vous.</span>
          </label>
        </div>
        <div class="col-12 col-md-6">
          <label class="select-card ${booking.payment === "sur_place" ? "selected" : ""}" style="display:block">
            <input type="radio" name="payment" value="sur_place" ${booking.payment === "sur_place" ? "checked" : ""} />
            <strong class="d-block mt-2">Règlement sur place</strong>
            <span class="meta">Paiement par carte ou en espèces à la fin de la prestation.</span>
          </label>
        </div>
      </div>`;

    $$('input[name="payment"]').forEach((input) =>
      input.addEventListener("change", () => {
        booking.payment = input.value;
        renderPayment();
        renderRecap();
      })
    );
  }

  /* ---------- Récapitulatif ---------- */
  function renderRecap() {
    const s = service();
    const p = pro();
    const box = $("#recap");
    if (!box) return;

    if (!s) {
      box.innerHTML = `
        <div class="eyebrow mb-2">Votre réservation</div>
        <h3 class="mb-3">Composez votre rendez-vous</h3>
        <p class="lead-soft small mb-0">Choisissez une prestation pour voir le récapitulatif, la durée et le montant de l'acompte.</p>`;
      return;
    }

    box.innerHTML = `
      <div class="eyebrow mb-2">Votre réservation</div>
      <h3 class="mb-3">${s.name}</h3>
      <div class="recap-row"><span>Professionnelle</span><strong>${p ? p.name : "À choisir"}</strong></div>
      <div class="recap-row"><span>Date</span><strong>${booking.date ? formatDate(booking.date) : "À choisir"}</strong></div>
      <div class="recap-row"><span>Heure</span><strong>${booking.time || "À choisir"}</strong></div>
      <div class="recap-row"><span>Durée</span><strong>${dur(s.duration_min)}</strong></div>
      <div class="recap-row"><span>Tarif</span><strong>${money(s.price)}</strong></div>
      <div class="recap-row"><span>Règlement</span><strong>${booking.payment === "acompte" ? `Acompte ${money(deposit())}` : "Sur place"}</strong></div>
      <p class="meta mt-3 mb-0">Annulation gratuite jusqu'à 24 h avant le rendez-vous.</p>`;
  }

  /* ---------- Navigation entre étapes ---------- */
  function goTo(next) {
    step = next;
    $("#step-1").hidden = step !== 1;
    $("#step-2").hidden = step !== 2;
    $("#step-3").hidden = step !== 3;
    $("#confirmation").hidden = true;
    renderStepper();
    renderRecap();
    if (step === 2) renderPros();
    if (step === 3) {
      renderSchedule();
      renderPayment();
    }
    window.scrollTo({ top: 180, behavior: "smooth" });
  }

  $("#to-step-2").addEventListener("click", () => booking.serviceId && goTo(2));
  $("#back-to-1").addEventListener("click", () => goTo(1));
  $("#back-to-2").addEventListener("click", () => goTo(2));

  /* ---------- Confirmation ---------- */
  $("#booking-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const s = service();
    const p = pro();
    const name = $("#client-name").value.trim();
    const phone = $("#client-phone").value.trim();
    const error = $("#booking-error");

    if (!booking.time) {
      error.hidden = false;
      error.textContent = "Merci de choisir un créneau horaire.";
      return;
    }
    if (name.length < 2) {
      error.hidden = false;
      error.textContent = "Merci d'indiquer votre nom.";
      return;
    }
    if (phone.replace(/\D/g, "").length < 9) {
      error.hidden = false;
      error.textContent = "Merci d'indiquer un numéro de téléphone valide.";
      return;
    }
    error.hidden = true;

    const record = {
      id: `MB-${Date.now().toString().slice(-6)}`,
      service_id: s.id,
      service_name: s.name,
      professional_id: p.id,
      professional_name: p.name,
      professional_image: p.image_url,
      date: booking.date,
      time: booking.time,
      duration_min: s.duration_min,
      price: s.price,
      payment_method: booking.payment,
      deposit_amount: Math.round(s.price * 0.2 * 100) / 100,
      status: "confirmed",
      client_name: name,
      client_phone: phone,
      notes: $("#client-notes").value.trim(),
      created_at: new Date().toISOString(),
    };

    setBookings([...getBookings(), record]);

    $("#confirmation").hidden = false;
    $("#confirmation").innerHTML = `
      <div class="recap text-center">
        <div class="eyebrow mb-2">Rendez-vous confirmé</div>
        <h2 class="mb-2">Merci ${name.split(" ")[0]} !</h2>
        <p class="lead-soft">Votre rendez-vous est enregistré sous la référence <strong>${record.id}</strong>.</p>
        <div class="row justify-content-center g-3 my-4 text-start">
          <div class="col-12 col-md-6">
            <div class="recap-row"><span>Prestation</span><strong>${record.service_name}</strong></div>
            <div class="recap-row"><span>Professionnelle</span><strong>${record.professional_name}</strong></div>
            <div class="recap-row"><span>Date</span><strong>${formatDate(record.date)}</strong></div>
            <div class="recap-row"><span>Heure</span><strong>${record.time}</strong></div>
            <div class="recap-row"><span>Règlement</span><strong>${
              record.payment_method === "acompte" ? `Acompte ${money(record.deposit_amount)}` : "Sur place"
            }</strong></div>
          </div>
        </div>
        <div class="d-flex flex-wrap gap-2 justify-content-center">
          <a class="btn btn-rose" href="mon-espace.html">Voir mes rendez-vous</a>
          <a class="btn btn-outline-ink" href="reservation.html">Réserver à nouveau</a>
        </div>
      </div>`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Initialisation ---------- */
  if (presetService && presetPro && relevantPros().some((p) => p.id === presetPro.id)) {
    booking.proId = presetPro.id;
    booking.date = todayISO();
    step = 3;
  }

  renderStepper();
  renderServices();
  renderRecap();
  $("#step-1").hidden = step !== 1;
  $("#step-2").hidden = step !== 2;
  $("#step-3").hidden = step !== 3;
  if (step === 2) renderPros();
  if (step === 3) {
    renderSchedule();
    renderPayment();
  }
}

/* =========================================================
   Page contact
   ========================================================= */

function initContact() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = $("#contact-name").value.trim();
    const email = $("#contact-email").value.trim();
    const message = $("#contact-message").value.trim();
    const success = $("#contact-success");

    if (name.length < 2 || !email.includes("@") || message.length < 10) {
      success.hidden = false;
      success.className = "alert-soft";
      success.textContent = "Merci de vérifier votre nom, votre e-mail et votre message (10 caractères minimum).";
      return;
    }

    success.hidden = false;
    success.className = "alert-soft";
    success.textContent =
      "Merci ! Votre message a bien été pris en compte. Nous répondons sous 48 heures ouvrées.";
    form.reset();
  });
}

/* =========================================================
   Page mon espace
   ========================================================= */

function initAccount() {
  const root = document.getElementById("account-root");
  if (!root) return;

  function render() {
    const bookings = getBookings().sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
    const today = todayISO();
    const upcoming = bookings.filter((b) => b.date >= today && b.status !== "cancelled");
    const past = bookings.filter((b) => b.date < today || b.status === "cancelled");

    const card = (b) => `
      <div class="card-soft mb-3">
        <div class="card-body">
          <div class="d-flex flex-wrap justify-content-between gap-2 mb-2">
            <div>
              <span class="pill ${b.status === "cancelled" ? "" : "pill-rose"}">
                ${b.status === "cancelled" ? "Annulé" : "Confirmé"}
              </span>
              <span class="meta ms-2">Réf. ${b.id}</span>
            </div>
            <span class="meta">${formatDate(b.date)} · ${b.time}</span>
          </div>
          <div class="d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div class="d-flex align-items-center gap-3">
              <img src="${b.professional_image}" alt="${b.professional_name}" class="avatar-round" style="height:56px;width:56px" />
              <div>
                <strong class="d-block">${b.service_name}</strong>
                <span class="meta">Avec ${b.professional_name} · ${dur(b.duration_min)}</span>
              </div>
            </div>
            <div class="text-end">
              <div class="price">${money(b.price)}</div>
              <div class="meta">${b.payment_method === "acompte" ? `Acompte ${money(b.deposit_amount)}` : "Sur place"}</div>
            </div>
          </div>
          ${
            b.status === "cancelled"
              ? ""
              : `<div class="mt-3 d-flex flex-wrap gap-2">
                   <button class="btn btn-ghost" data-cancel="${b.id}">Annuler ce rendez-vous</button>
                   <a class="btn btn-ghost" href="reservation.html?service=${b.service_id}">Reprendre ce rendez-vous</a>
                 </div>`
          }
        </div>
      </div>`;

    root.innerHTML = `
      <div class="row g-4">
        <div class="col-lg-8">
          <h2 class="mb-3">Rendez-vous à venir</h2>
          ${
            upcoming.length
              ? upcoming.map(card).join("")
              : `<div class="empty-state mb-4">Aucun rendez-vous à venir.
                   <div class="mt-3"><a class="btn btn-rose" href="reservation.html">Réserver un rendez-vous</a></div></div>`
          }
          <h2 class="mt-5 mb-3">Historique</h2>
          ${
            past.length
              ? past.map(card).join("")
              : `<div class="empty-state">Vos rendez-vous passés apparaîtront ici.</div>`
          }
        </div>
        <aside class="col-lg-4">
          <div class="recap">
            <div class="eyebrow mb-2">Bon à savoir</div>
            <h3 class="mb-3">Annulation & retard</h3>
            <p class="small text-muted mb-3">Annulation gratuite jusqu'à 24 h avant le rendez-vous. Entre 24 h et 12 h, l'acompte reste acquis.</p>
            <p class="small text-muted mb-3">Nous gardons votre créneau 15 minutes. Au-delà, la prestation peut être raccourcie.</p>
            <a class="btn btn-ghost w-100" href="faq.html">Consulter la FAQ</a>
          </div>
        </aside>
      </div>`;

    $$("button[data-cancel]").forEach((btn) =>
      btn.addEventListener("click", () => {
        if (!confirm("Confirmer l'annulation de ce rendez-vous ?")) return;
        const list = getBookings().map((b) =>
          b.id === btn.dataset.cancel ? { ...b, status: "cancelled" } : b
        );
        setBookings(list);
        render();
      })
    );
  }

  render();
}

/* =========================================================
   Démarrage
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  renderChrome();
  const page = document.body.dataset.page;
  if (page === "home") initHome();
  if (page === "prestations") initPrestations();
  if (page === "prestation") initPrestationDetail();
  if (page === "professionnelles") initProfessionals();
  if (page === "professionnelle") initProfessionalDetail();
  if (page === "reservation") initReservation();
  if (page === "contact") initContact();
  if (page === "espace") initAccount();
});
