/* ============================================
   H CAPITAL REAL ESTATE — app.js
   ============================================ */

'use strict';

/* ── Property Data ─────────────────────────── */
const PROPERTIES = [
  {
    id: 'p01',
    type: 'villa',
    title: 'Villa Contemporaine Vue Mer',
    location: 'Anfa, Casablanca',
    price: 8500000,
    priceLabel: '8 500 000 DH',
    beds: 5, baths: 4, area: 620,
    badge: 'Exclusivité',
    img: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=700&auto=format&fit=crop&q=80',
    desc: "Somptueuse villa contemporaine avec piscine à débordement, terrasse panoramique et vue imprenable sur l'Atlantique. Finitions haut de gamme, domotique complète, double garage. Quartier résidentiel calme et sécurisé d'Anfa Supérieur.",
  },
  {
    id: 'p02',
    type: 'appartement',
    title: 'Penthouse Prestige Maarif',
    location: 'Maarif Extension, Casablanca',
    price: 3200000,
    priceLabel: '3 200 000 DH',
    beds: 4, baths: 3, area: 280,
    badge: 'Coup de Cœur',
    img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=700&auto=format&fit=crop&q=80',
    desc: "Penthouse d'exception au dernier étage d'un immeuble sécurisé. Grandes terrasses avec vue dégagée, cuisine ouverte équipée, parquet en chêne massif. Parking double en sous-sol. Idéal pour une clientèle exigeante.",
  },
  {
    id: 'p03',
    type: 'appartement',
    title: 'Appartement de Luxe Gauthier',
    location: 'Gauthier, Casablanca',
    price: 2100000,
    priceLabel: '2 100 000 DH',
    beds: 3, baths: 2, area: 185,
    badge: 'Nouveau',
    img: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=700&auto=format&fit=crop&q=80',
    desc: "Bel appartement en résidence fermée au cœur du Gauthier. Lumineux, bien agencé, avec balcon filant. Prestations de qualité : marbre italien, placards sur-mesure, double vitrage. Idéalement situé, à deux pas des commerces et restaurants.",
  },
  {
    id: 'p04',
    type: 'villa',
    title: 'Villa Moderne avec Piscine',
    location: 'Bouskoura, Casablanca',
    price: 5800000,
    priceLabel: '5 800 000 DH',
    beds: 6, baths: 5, area: 780,
    badge: 'Premium',
    img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=700&auto=format&fit=crop&q=80',
    desc: "Grande villa architecturale en lotissement sécurisé à Bouskoura. Piscine chauffée, jardin paysager sur 1200m², dépendance pour le personnel. Proche du golf royal et des écoles internationales. Parfaite pour une famille ou comme investissement locatif haut de gamme.",
  },
  {
    id: 'p05',
    type: 'bureau',
    title: 'Plateau Bureau – CBD Casablanca',
    location: 'CIL, Casablanca',
    price: 1900000,
    priceLabel: '1 900 000 DH',
    beds: 0, baths: 2, area: 220,
    badge: 'Investissement',
    img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&auto=format&fit=crop&q=80',
    desc: "Plateau de bureau au 12e étage d'un immeuble de standing. Open-space modulable, faux plafonds, climatisation centrale, fibre optique. 4 parkings inclus. Rentabilité locative assurée dans un quartier d'affaires très recherché.",
  },
  {
    id: 'p06',
    type: 'terrain',
    title: 'Terrain Viabilisé – Zone Villa',
    location: 'Ain Diab, Casablanca',
    price: 4200000,
    priceLabel: '4 200 000 DH',
    beds: 0, baths: 0, area: 900,
    badge: 'Rare',
    img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700&auto=format&fit=crop&q=80',
    desc: "Terrain plat et viabilisé en zone villa à Ain Diab, à 200m de l'océan. Titre foncier en main, toutes autorisations de construire disponibles. Rare opportunité dans ce quartier ultra-prisé. Idéal pour une villa individuelle ou un projet résidentiel.",
  },
];

const LOCATIONS = ['Anfa', 'Maarif', 'Gauthier', 'Bouskoura', 'CIL', 'Ain Diab', 'Racine', 'Palmier', 'Oulfa', 'Hay Hassani'];

/* ── State ─────────────────────────────────── */
const state = {
  filter: 'all',
  search: { location: '', type: '', price: 0 },
  favorites: JSON.parse(localStorage.getItem('hcapital_favs') || '[]'),
};

/* ── DOM refs ──────────────────────────────── */
const grid        = document.getElementById('listingsGrid');
const emptyState  = document.getElementById('listingsEmpty');
const pills       = document.querySelectorAll('.pill');
const locInput    = document.getElementById('locationInput');
const locDrop     = document.getElementById('locDropdown');
const typeSelect  = document.getElementById('typeSelect');
const priceSelect = document.getElementById('priceSelect');
const searchBtn   = document.getElementById('searchBtn');
const resetBtn    = document.getElementById('resetBtn');
const navbar      = document.getElementById('navbar');
const burgerBtn   = document.getElementById('burgerBtn');
const navLinks    = document.getElementById('navLinks');
const modalOverlay = document.getElementById('modalOverlay');
const modalBox    = document.getElementById('modalBox');
const modalClose  = document.getElementById('modalClose');
const modalContent= document.getElementById('modalContent');
const contactForm = document.getElementById('contactForm');
const formOk      = document.getElementById('formOk');
const yearSpan    = document.getElementById('yr');

/* ── Year ──────────────────────────────────── */
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

/* ── Navbar scroll ─────────────────────────── */
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ── Burger ────────────────────────────────── */
burgerBtn.addEventListener('click', () => {
  burgerBtn.classList.toggle('open');
  navLinks.classList.toggle('open');
});
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    burgerBtn.classList.remove('open');
    navLinks.classList.remove('open');
  }
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    burgerBtn.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ── Location Autocomplete ─────────────────── */
locInput.addEventListener('input', () => {
  const v = locInput.value.trim().toLowerCase();
  if (!v) { locDrop.classList.remove('open'); locDrop.innerHTML = ''; return; }
  const matches = LOCATIONS.filter(l => l.toLowerCase().startsWith(v));
  if (!matches.length) { locDrop.classList.remove('open'); return; }
  locDrop.innerHTML = matches.map(m => `<li data-val="${m}">${m}, Casablanca</li>`).join('');
  locDrop.classList.add('open');
});

locDrop.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return;
  locInput.value = li.dataset.val;
  locDrop.classList.remove('open');
});

document.addEventListener('click', (e) => {
  if (!locInput.closest('.search-field').contains(e.target)) {
    locDrop.classList.remove('open');
  }
});

/* ── Search / Filter ───────────────────────── */
function applyFilters() {
  const loc   = state.search.location.toLowerCase();
  const type  = state.search.type;
  const price = state.search.price;
  const pill  = state.filter;

  const filtered = PROPERTIES.filter(p => {
    const byPill  = pill === 'all' || p.type === pill;
    const byLoc   = !loc  || p.location.toLowerCase().includes(loc);
    const byType  = !type || p.type === type;
    const byPrice = !price || p.price <= price;
    return byPill && byLoc && byType && byPrice;
  });

  renderCards(filtered);
}

searchBtn.addEventListener('click', () => {
  state.search.location = locInput.value.trim();
  state.search.type     = typeSelect.value;
  state.search.price    = Number(priceSelect.value) || 0;
  state.filter = 'all';
  pills.forEach(p => p.classList.remove('active'));
  pills[0].classList.add('active');
  applyFilters();
  document.getElementById('listings').scrollIntoView({ behavior: 'smooth' });
});

if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    locInput.value = '';
    typeSelect.value = '';
    priceSelect.value = '';
    state.search = { location: '', type: '', price: 0 };
    state.filter = 'all';
    pills.forEach(p => p.classList.remove('active'));
    pills[0].classList.add('active');
    applyFilters();
  });
}

/* Filter pills */
pills.forEach(pill => {
  pill.addEventListener('click', () => {
    pills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    state.filter = pill.dataset.filter;
    applyFilters();
  });
});

/* Type cards -> filter */
document.querySelectorAll('.type-card').forEach(card => {
  card.addEventListener('click', () => {
    const t = card.dataset.type;
    state.filter = t;
    state.search.type = t;
    typeSelect.value = t;
    pills.forEach(p => p.classList.remove('active'));
    const match = [...pills].find(p => p.dataset.filter === t);
    if (match) match.classList.add('active');
    applyFilters();
    document.getElementById('listings').scrollIntoView({ behavior: 'smooth' });
  });
});

/* ── Render Cards ──────────────────────────── */
function renderCards(props) {
  if (!props.length) {
    grid.innerHTML = '';
    emptyState.classList.add('show');
    return;
  }
  emptyState.classList.remove('show');

  grid.innerHTML = props.map(p => {
    const isFav = state.favorites.includes(p.id);
    const specsHtml = buildSpecs(p);
    return `
    <article class="prop-card reveal" data-id="${p.id}">
      <div class="pc-img-wrap">
        <img src="${p.img}" alt="${p.title}" loading="lazy"/>
        <span class="pc-badge">${p.badge}</span>
        <span class="pc-price">${p.priceLabel}</span>
        <button class="pc-fav${isFav ? ' active' : ''}" data-id="${p.id}" aria-label="Ajouter aux favoris">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="${isFav ? '#e53e3e' : 'none'}" stroke="${isFav ? '#e53e3e' : '#555'}" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>
      <div class="pc-body">
        <p class="pc-type">${typeLabel(p.type)}</p>
        <h3 class="pc-title">${p.title}</h3>
        <p class="pc-loc">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${p.location}
        </p>
        <div class="pc-specs">${specsHtml}</div>
        <button class="pc-cta" data-id="${p.id}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.55 4.117 1.516 5.845L0 24l6.335-1.652A11.955 11.955 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.806 9.806 0 0 1-5.006-1.37l-.36-.213-3.733.978.996-3.637-.235-.375A9.817 9.817 0 0 1 2.182 12C2.182 6.571 6.571 2.182 12 2.182S21.818 6.571 21.818 12 17.429 21.818 12 21.818z"/></svg>
          Détails & Contact
        </button>
      </div>
    </article>`;
  }).join('');

  /* Attach events on fresh cards */
  grid.querySelectorAll('.pc-fav').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFav(btn.dataset.id);
    });
  });
  grid.querySelectorAll('.pc-cta').forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.id));
  });

  /* Re-observe for reveal */
  revealObserver.disconnect();
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

/* ── Specs HTML ────────────────────────────── */
function buildSpecs(p) {
  let html = '';
  if (p.beds > 0) {
    html += `<span class="pc-spec">🛏️ ${p.beds} Ch.</span>`;
  }
  if (p.baths > 0) {
    html += `<span class="pc-spec">🛁 ${p.baths} SDB</span>`;
  }
  html += `<span class="pc-spec">📐 ${p.area} m²</span>`;
  return html;
}

function typeLabel(t) {
  const m = { villa:'Villa', appartement:'Appartement', bureau:'Bureau', terrain:'Terrain' };
  return m[t] || t;
}

/* ── Favorites ─────────────────────────────── */
function toggleFav(id) {
  const idx = state.favorites.indexOf(id);
  if (idx === -1) state.favorites.push(id);
  else state.favorites.splice(idx, 1);
  localStorage.setItem('hcapital_favs', JSON.stringify(state.favorites));

  /* Update button visual */
  const btn = grid.querySelector(`.pc-fav[data-id="${id}"]`);
  if (btn) {
    const isFav = state.favorites.includes(id);
    btn.classList.toggle('active', isFav);
    const svg = btn.querySelector('svg');
    svg.setAttribute('fill', isFav ? '#e53e3e' : 'none');
    svg.setAttribute('stroke', isFav ? '#e53e3e' : '#555');
    btn.style.transform = 'scale(1.25)';
    setTimeout(() => (btn.style.transform = ''), 240);
  }
}

/* ── Modal ─────────────────────────────────── */
function openModal(id) {
  const p = PROPERTIES.find(x => x.id === id);
  if (!p) return;
  const waMsg = encodeURIComponent(`Bonjour, je suis intéressé(e) par le bien suivant :\n*${p.title}*\n${p.location} – ${p.priceLabel}\nMerci de me contacter.`);
  const specsHtml = `
    ${p.beds > 0 ? `<span class="modal-spec">🛏️ ${p.beds} Chambres</span>` : ''}
    ${p.baths > 0 ? `<span class="modal-spec">🛁 ${p.baths} SDB</span>` : ''}
    <span class="modal-spec">📐 ${p.area} m²</span>
  `;
  modalContent.innerHTML = `
    <div class="modal-img"><img src="${p.img}" alt="${p.title}" loading="lazy"/></div>
    <div class="modal-body">
      <p class="modal-price">${p.priceLabel}</p>
      <h2 class="modal-title">${p.title}</h2>
      <p class="modal-loc">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
        ${p.location}
      </p>
      <div class="modal-specs">${specsHtml}</div>
      <p class="modal-desc">${p.desc}</p>
      <div class="modal-actions">
        <a href="https://wa.me/212661615671?text=${waMsg}" target="_blank" class="modal-wa">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.55 4.117 1.516 5.845L0 24l6.335-1.652A11.955 11.955 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.806 9.806 0 0 1-5.006-1.37l-.36-.213-3.733.978.996-3.637-.235-.375A9.817 9.817 0 0 1 2.182 12C2.182 6.571 6.571 2.182 12 2.182S21.818 6.571 21.818 12 17.429 21.818 12 21.818z"/></svg>
          Contacter sur WhatsApp
        </a>
        <button class="modal-close2" id="modalClose2">Fermer</button>
      </div>
    </div>
  `;
  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  document.getElementById('modalClose2').addEventListener('click', closeModal);
}

function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

/* ── Contact Form ──────────────────────────── */
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  const nameEl  = document.getElementById('fName');
  const emailEl = document.getElementById('fEmail');
  const msgEl   = document.getElementById('fMsg');
  const nameErr  = document.getElementById('fNameErr');
  const emailErr = document.getElementById('fEmailErr');
  const msgErr   = document.getElementById('fMsgErr');

  /* Reset */
  [nameEl, emailEl, msgEl].forEach(el => el.classList.remove('err'));
  [nameErr, emailErr, msgErr].forEach(el => (el.textContent = ''));

  if (!nameEl.value.trim()) {
    nameEl.classList.add('err');
    nameErr.textContent = 'Le nom est requis.';
    valid = false;
  }
  if (!emailEl.value.trim() || !/\S+@\S+\.\S+/.test(emailEl.value)) {
    emailEl.classList.add('err');
    emailErr.textContent = 'Adresse email invalide.';
    valid = false;
  }
  if (!msgEl.value.trim() || msgEl.value.trim().length < 10) {
    msgEl.classList.add('err');
    msgErr.textContent = 'Le message est trop court.';
    valid = false;
  }

  if (!valid) return;

  /* Simulate send */
  const btn = contactForm.querySelector('.form-submit');
  btn.textContent = 'Envoi en cours…';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Envoyer le Message';
    btn.disabled = false;
    contactForm.reset();
    formOk.classList.add('show');
    setTimeout(() => formOk.classList.remove('show'), 5000);
  }, 1200);
});

/* ── Scroll Reveal ─────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
    }
  });
}, { threshold: 0.12 });

function initReveal() {
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

/* Add reveal classes to section elements */
function addRevealClasses() {
  const selectors = [
    '.section-title',
    '.filter-pills',
    '.type-card',
    '.why-card',
    '.agent-card',
    '.contact-info',
    '.contact-form',
  ];
  selectors.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal');
      if (i % 3 === 1) el.classList.add('d1');
      if (i % 3 === 2) el.classList.add('d2');
    });
  });
}

/* ── Hero search on Enter ──────────────────── */
locInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') searchBtn.click();
});

/* ── Smooth anchor nav ─────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = navbar.offsetHeight + 16;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ── Init ──────────────────────────────────── */
function init() {
  addRevealClasses();
  renderCards(PROPERTIES);
  initReveal();
}

document.addEventListener('DOMContentLoaded', init);