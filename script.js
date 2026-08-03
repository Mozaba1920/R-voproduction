/* ============================================================
   Studio Rêvo Production — script.js
   Vanilla JS : rendu dynamique, animations, filtres, lightbox,
   menu mobile, formulaire de contact (stockage local).
   ============================================================ */

/* ---------- DATA ---------- */
const LOGOS = ['Cinéma Rêvo', 'TechNova', 'Atlas Média', 'Pixel Forge', 'Nord Studios', 'Lumière Co', 'Code & Co', 'Verde Productions'];

const SERVICES = [
  { icon: '🎬', title: 'Production audiovisuelle', desc: "Tournage, captation, clips, publicités, films d'entreprise et documentaires. De la conception à la livraison.", points: ['Tournage 4K / 6K', 'Régie & lumière', 'Studio & extérieur'], image: 'https://images.pexels.com/photos/7709678/pexels-photo-7709678.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { icon: '🎞', title: 'Montage & post-production', desc: "Montage, étalonnage, motion design, effets visuels et habillage. Une image qui raconte.", points: ['Étalonnage ciné', 'Motion design', 'VFX & compositing'], image: 'https://images.pexels.com/photos/24497392/pexels-photo-24497392.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { icon: '🎛', title: 'Sound design & mastering', desc: "Enregistrement, mixage, voix-off, sound design et mastering pour image et musique.", points: ['Mixage broadcast', 'Sound design', 'Mastering audio'], image: 'https://images.pexels.com/photos/7586656/pexels-photo-7586656.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { icon: '💻', title: 'Sites web sur mesure', desc: "Sites vitrines, e-commerce, plateformes web. Performants, accessibles et optimisés SEO.", points: ['Next.js / React', 'E-commerce & CMS', 'SEO & performance'], image: 'https://images.pexels.com/photos/2764993/pexels-photo-2764993.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { icon: '📱', title: 'Applications Android', desc: "Apps mobiles natives et hybrides. Design fluide, expérience intuitive, publication sur le Play Store.", points: ['Kotlin / Flutter', 'UX/UI native', 'Publication & suivi'], image: 'https://images.pexels.com/photos/5444431/pexels-photo-5444431.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { icon: '🖥', title: 'Applications PC', desc: "Logiciels de bureau Windows / macOS / Linux. Outils métier, dashboards et solutions internes.", points: ['Electron / Tauri', 'Outils métier', 'Multiplateforme'], image: 'https://images.pexels.com/photos/270373/pexels-photo-270373.jpeg?auto=compress&cs=tinysrgb&w=900' },
];

const PROJECTS = [
  { title: 'Documentaire — Sahara', cat: 'Audiovisuel', img: 'https://images.pexels.com/photos/6621416/pexels-photo-6621416.jpeg?auto=compress&cs=tinysrgb&w=1100', span: 'span-2-row' },
  { title: 'Plateforme e-commerce', cat: 'Web', img: 'https://images.pexels.com/photos/14553720/pexels-photo-14553720.jpeg?auto=compress&cs=tinysrgb&w=900', span: '' },
  { title: 'Clip musical — Nocturne', cat: 'Audiovisuel', img: 'https://images.pexels.com/photos/15689003/pexels-photo-15689003.jpeg?auto=compress&cs=tinysrgb&w=900', span: '' },
  { title: 'App mobile fitness', cat: 'Android', img: 'https://images.pexels.com/photos/5444435/pexels-photo-5444435.jpeg?auto=compress&cs=tinysrgb&w=900', span: '' },
  { title: 'Logiciel de montage', cat: 'PC', img: 'https://images.pexels.com/photos/30229850/pexels-photo-30229850.jpeg?auto=compress&cs=tinysrgb&w=900', span: '' },
  { title: 'Pub TV — Atlas Média', cat: 'Audiovisuel', img: 'https://images.pexels.com/photos/7865064/pexels-photo-7865064.jpeg?auto=compress&cs=tinysrgb&w=1100', span: 'span-2' },
];

const FILTERS = ['Tous', 'Audiovisuel', 'Web', 'Android', 'PC'];

const STEPS = [
  { n: '01', title: 'Découverte & brief', desc: "On échange sur vos objectifs, votre audience et vos contraintes. On définit ensemble le périmètre créatif et technique." },
  { n: '02', title: 'Conception & script', desc: "Scénario, storyboard, maquettes web, architecture applicative. On pose les fondations avant de produire." },
  { n: '03', title: 'Production', desc: "Tournage, développement, design. Notre équipe réalise chaque élément avec une exigence de détail constante." },
  { n: '04', title: 'Post-production & QA', desc: "Montage, étalonnage, tests, optimisation. On affine jusqu'à atteindre la qualité qu'on attend de nous." },
  { n: '05', title: 'Livraison & suivi', desc: "Livraison des fichiers, mise en ligne, publication stores. On reste disponibles après, pour faire évoluer." },
];

const TESTIMONIALS = [
  { quote: "Studio Rêvo a transformé notre vision en un film d'entreprise qui a bluffé toute l'équipe. Professionnalisme et créativité rares.", name: 'Sarah Lemaire', role: 'Directrice marketing, Atlas Média', avatar: 'https://images.pexels.com/photos/8100059/pexels-photo-8100059.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { quote: "Notre plateforme e-commerce a été livrée en 6 semaines. Performante, belle, et nos ventes ont augmenté de 35% en trois mois.", name: 'Karim Benali', role: 'Fondateur, Pixel Forge', avatar: 'https://images.pexels.com/photos/8102680/pexels-photo-8102680.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { quote: "L'application Android qu'ils ont développée est fluide et parfaitement publiée. Un partenaire technique de confiance.", name: 'Inès Fontaine', role: 'Product owner, TechNova', avatar: 'https://images.pexels.com/photos/8102676/pexels-photo-8102676.jpeg?auto=compress&cs=tinysrgb&w=200' },
];

const TEAM = [
  { name: 'Ben Michael Gandjipou', role: 'Réalisateur & fondateur', img: 'asset/image/Ben mic.png?auto=compress&cs=tinysrgb&w=600' },
  { name: 'Sarah Dansio', role: 'Monteuse & coloriste', img: 'https://images.pexels.com/photos/8100059/pexels-photo-8100059.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { name: 'Adam Cherif', role: 'Lead développeur web', img: 'asset/image/devellopeur.png?auto=compress&cs=tinysrgb&w=600' },
  { name: 'Nour Haddad', role: 'Designer UX/UI & mobile', img: 'https://images.pexels.com/photos/8102676/pexels-photo-8102676.jpeg?auto=compress&cs=tinysrgb&w=600' },
];

const PLANS = [
  { name: 'Essentiel', tagline: 'Pour lancer une présence', price: '1 490', unit: '€ HT', features: ['Site vitrine 5 pages', 'Design responsive', 'Référencement SEO de base', 'Hébergement & nom de domaine 1 an', 'Support 30 jours'], highlight: false, cta: 'Choisir cette offre' },
  { name: 'Studio', tagline: 'Le combo image + web', price: '3 900', unit: '€ HT', features: ["Film d'entreprise (1 jour tournage)", 'Montage & étalonnage inclus', 'Site web 8 pages sur mesure', 'Motion design & habillage', 'SEO avancé + performance', 'Support 90 jours'], highlight: true, cta: 'Choisir cette offre' },
  { name: 'Sur mesure', tagline: 'Projets ambitieux & apps', price: 'Sur devis', unit: '', features: ['Application Android et/ou PC', 'Plateforme web complexe', 'Production audiovisuelle complète', 'Architecture & accompagnement', 'Maintenance continue', 'Support prioritaire 24/7'], highlight: false, cta: 'Demander un devis' },
];

const SERVICE_OPTIONS = ['Production audiovisuelle', 'Site web', 'Application Android', 'Application PC', 'Autre / sur mesure'];

/* ---------- ABOUT DATA ---------- */
const ABOUT_STATS = [
  { value: '2010', label: 'Année de création' },
  { value: '16 ans', label: "D'expérience" },
  { value: '500+', label: 'Clips réalisés' },
  { value: '8', label: 'Films produits' },
];
const ABOUT_EXPERTISE = [
  { icon: '🎬', title: 'Audiovisuel & cinéma', desc: 'Réalisation de clips, courts métrages et films. Une signature visuelle au service de la scène locale.' },
  { icon: '💻', title: 'Programmation & développement', desc: 'Création de sites web, applications Android et jeux vidéo (PC & APK).' },
  { icon: '🎵', title: 'Production audio', desc: "Enregistrement, mixage et mastering pour de nombreux artistes locaux et internationaux." },
];
const ABOUT_ACHIEVEMENTS = [
  { icon: '🎵', title: 'Audio', desc: "Accompagnement et production de nombreux artistes centrafricains, avec mixage et mastering pour des talents à l'étranger." },
  { icon: '✨', title: 'Clips vidéo', desc: 'Plus de 500 clips centrafricains réalisés, contribuant à la valorisation de la scène musicale nationale.' },
  { icon: '🏆', title: 'Cinéma', desc: 'Une série de courts métrages et 8 films centrafricains produits, témoignant de l\u2019engagement du studio pour le développement du cinéma local.' },
];

/* ---------- RENDER: MARQUEE ---------- */
function renderMarquee() {
  const track = document.getElementById('marqueeTrack');
  track.innerHTML = [...LOGOS, ...LOGOS].map(n => `<span>${n}</span>`).join('');
}

/* ---------- RENDER: SERVICES ---------- */
function renderServices() {
  document.getElementById('servicesGrid').innerHTML = SERVICES.map(s => `
    <article class="service-card reveal">
      <div class="service-img">
        <img src="${s.image}" alt="${s.title}" loading="lazy" />
        <span class="service-icon">${s.icon}</span>
      </div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
      <ul class="service-points">${s.points.map(p => `<li>${p}</li>`).join('')}</ul>
      <div class="service-divider"></div>
    </article>`).join('');
}

/* ---------- RENDER: PORTFOLIO ---------- */
let currentFilter = 'Tous';

function renderFilters() {
  document.getElementById('filters').innerHTML = FILTERS.map(f =>
    `<button class="filter-btn ${f === currentFilter ? 'active' : ''}" data-filter="${f}">${f}</button>`
  ).join('');
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter;
      renderFilters();
      renderPortfolio();
    });
  });
}

function renderPortfolio() {
  const shown = PROJECTS.filter(p => currentFilter === 'Tous' || p.cat === currentFilter);
  document.getElementById('portfolioGrid').innerHTML = shown.map((p, i) => `
    <button class="portfolio-item reveal ${p.span}" data-idx="${PROJECTS.indexOf(p)}">
      <img src="${p.img}" alt="${p.title}" loading="lazy" />
      <div class="portfolio-overlay"></div>
      <div class="portfolio-meta">
        <span class="portfolio-cat">${p.cat}</span>
        <h3 class="portfolio-title">${p.title}</h3>
      </div>
      <span class="portfolio-play">▶</span>
    </button>`).join('');
  document.querySelectorAll('.portfolio-item').forEach(item => {
    item.addEventListener('click', () => openLightbox(parseInt(item.dataset.idx)));
  });
  observeReveals();
}

/* ---------- RENDER: PROCESS ---------- */
function renderProcess() {
  document.getElementById('processSteps').innerHTML = STEPS.map(s => `
    <li class="process-step reveal">
      <span class="process-num">${s.n}</span>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
    </li>`).join('');
}

/* ---------- RENDER: TESTIMONIALS ---------- */
function renderTestimonials() {
  document.getElementById('testimonialsGrid').innerHTML = TESTIMONIALS.map(t => `
    <figure class="testimonial-card reveal">
      <div class="testimonial-quote">"</div>
      <blockquote class="testimonial-text">${t.quote}</blockquote>
      <figcaption class="testimonial-author">
        <img class="testimonial-avatar" src="${t.avatar}" alt="${t.name}" loading="lazy" />
        <div>
          <div class="testimonial-name">${t.name}</div>
          <div class="testimonial-role">${t.role}</div>
        </div>
      </figcaption>
    </figure>`).join('');
}

/* ---------- RENDER: TEAM ---------- */
function renderTeam() {
  document.getElementById('teamGrid').innerHTML = TEAM.map(m => `
    <article class="team-card reveal">
      <div class="team-img">
        <img src="${m.img}" alt="${m.name}" loading="lazy" />
        <div class="team-socials">
          <a href="#">in</a><a href="#">◎</a><a href="#">✦</a><a href="#">⌥</a>
        </div>
      </div>
      <div class="team-info">
        <h3>${m.name}</h3>
        <div class="team-role">${m.role}</div>
      </div>
    </article>`).join('');
}

/* ---------- RENDER: PRICING ---------- */
function renderPricing() {
  document.getElementById('pricingGrid').innerHTML = PLANS.map(p => `
    <div class="price-card reveal ${p.highlight ? 'highlight' : ''}">
      ${p.highlight ? '<span class="price-badge">Le plus choisi</span>' : ''}
      <div>
        <h3 class="price-name">${p.name}</h3>
        <p class="price-tagline">${p.tagline}</p>
      </div>
      <div class="price-amount">
        <span class="value">${p.price}</span>
        ${p.unit ? `<span class="unit">${p.unit}</span>` : ''}
      </div>
      <ul class="price-features">
        ${p.features.map(f => `<li>${f}</li>`).join('')}
      </ul>
      <a href="#contact" class="btn-primary">${p.cta}</a>
    </div>`).join('');
}

/* ---------- RENDER: SERVICE SELECT ---------- */
function renderServiceSelect() {
  document.getElementById('serviceSelect').innerHTML =
    '<option value="">Choisir…</option>' +
    SERVICE_OPTIONS.map(s => `<option value="${s}">${s}</option>`).join('');
}

/* ---------- LIGHTBOX ---------- */
function openLightbox(idx) {
  const p = PROJECTS[idx];
  if (!p) return;
  document.getElementById('lightboxContent').innerHTML = `
    <img src="${p.img}" alt="${p.title}" />
    <div class="lb-meta">
      <span class="lb-cat">${p.cat}</span>
      <h3 class="lb-title">${p.title}</h3>
    </div>`;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

/* ---------- NAVBAR SCROLL + MOBILE MENU ---------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const menuBtn = document.getElementById('menuBtn');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  // mobile menu
  let mobileMenu = document.querySelector('.mobile-menu');
  menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('open');
    if (!mobileMenu) {
      mobileMenu = document.createElement('div');
      mobileMenu.className = 'mobile-menu';
      mobileMenu.innerHTML = `
        <a href="#services">Services</a>
        <a href="#realisations">Réalisations</a>
        <a href="#process">Processus</a>
        <a href="#equipe">Équipe</a>
        <a href="#tarifs">Tarifs</a>
        <a href="#contact" class="btn-primary">Démarrer un projet</a>`;
      navbar.appendChild(mobileMenu);
    }
    mobileMenu.classList.toggle('open');
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      menuBtn.classList.remove('open');
      mobileMenu.classList.remove('open');
    }));
  });
}

/* ---------- REVEAL ON SCROLL ---------- */
let revealObserver;
function observeReveals() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  }
  document.querySelectorAll('.reveal:not(.is-visible)').forEach(el => revealObserver.observe(el));
}

/* ---------- CONTACT FORM (localStorage) ---------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const msg = document.getElementById('formMsg');
  const btn = document.getElementById('submitBtn');
  const btnText = btn.querySelector('.btn-text');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    msg.className = 'form-msg';

    const data = new FormData(form);
    const name = (data.get('name') || '').trim();
    const email = (data.get('email') || '').trim();
    const message = (data.get('message') || '').trim();

    if (!name || !email || !message) {
      msg.textContent = 'Merci de remplir au moins le nom, l\u2019email et le message.';
      msg.classList.add('show', 'error');
      return;
    }

    // loading state
    btnText.textContent = 'Envoi en cours…';
    btn.style.opacity = '0.7';
    btn.disabled = true;

    setTimeout(() => {
      // save to localStorage (demo — en production : envoyer vers une base de données)
      const messages = JSON.parse(localStorage.getItem('revo_messages') || '[]');
      messages.push({
        id: Date.now(),
        name, email,
        phone: (data.get('phone') || '').trim(),
        service: data.get('service') || '',
        message,
        date: new Date().toISOString(),
      });
      localStorage.setItem('revo_messages', JSON.stringify(messages));

      msg.textContent = '✓ Message envoyé ! Nous vous répondons sous 24h.';
      msg.classList.add('show', 'success');
      form.reset();
      btnText.textContent = 'Envoyer le message';
      btn.style.opacity = '1';
      btn.disabled = false;

      setTimeout(() => msg.classList.remove('show'), 5000);
    }, 700);
  });
}

/* ---------- RENDER: ABOUT ---------- */
function renderAbout() {
  document.getElementById('aboutStats').innerHTML = ABOUT_STATS.map(s =>
    `<div class="about-stat"><div class="val">${s.value}</div><div class="lbl">${s.label}</div></div>`
  ).join('');
  document.getElementById('aboutExpertise').innerHTML = ABOUT_EXPERTISE.map(e =>
    `<div class="about-expertise-card reveal"><span class="ei">${e.icon}</span><div><h3>${e.title}</h3><p>${e.desc}</p></div></div>`
  ).join('');
  document.getElementById('aboutAchievements').innerHTML = ABOUT_ACHIEVEMENTS.map(a =>
    `<article class="about-achievement reveal"><span class="ai">${a.icon}</span><h4>${a.title}</h4><p>${a.desc}</p><div class="divider"></div></article>`
  ).join('');
}

/* ---------- INIT ---------- */
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();

  renderMarquee();
  renderAbout();
  renderServices();
  renderFilters();
  renderPortfolio();
  renderTestimonials();
  renderServiceSelect();

  initNavbar();
  initContactForm();
  observeReveals();

  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightbox').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
});
