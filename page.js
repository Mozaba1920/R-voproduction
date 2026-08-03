/* ============================================================
   Studio Rêvo Production — page.js
   Shared script for all subpages: injects navbar + footer,
   holds all data + render functions.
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
  { title: 'Documentaire — Sahara', cat: 'Audiovisuel', type: 'video', src: 'asset/vidéo/Scène_d’ouverture__Un_artiste.mp4', img: 'asset/image/livraison rapide.png?auto=compress&cs=tinysrgb&w=1100', span: 'span-2-row' },
  { title: 'Jeux vidéo 3D & 2D — Android & PC', cat: 'Game', type: 'video', src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', img: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=1100', span: '' },
  { title: 'Clip musical — Nocturne', cat: 'Audiovisuel', type: 'video', src: 'asset/vidéo/vdeo clip.mp4', img: 'https://images.pexels.com/photos/15689003/pexels-photo-15689003.jpeg?auto=compress&cs=tinysrgb&w=900', span: '' },
  { title: 'Pub TV — Atlas Média', cat: 'Audiovisuel', type: 'video', src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', img: 'https://images.pexels.com/photos/7865064/pexels-photo-7865064.jpeg?auto=compress&cs=tinysrgb&w=1100', span: 'span-2' },
  { title: 'Mixage — Artistes locaux', cat: 'Audio', type: 'audio', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', img: 'https://images.pexels.com/photos/7586656/pexels-photo-7586656.jpeg?auto=compress&cs=tinysrgb&w=900', span: '' },
  { title: 'Mastering — Talent international', cat: 'Audio', type: 'audio', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', img: 'https://images.pexels.com/photos/164938/pexels-photo-164938.jpeg?auto=compress&cs=tinysrgb&w=900', span: '' },
  { title: 'Enregistrement studio — Voix-off', cat: 'Audio', type: 'audio', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', img: 'https://images.pexels.com/photos/7132993/pexels-photo-7132993.jpeg?auto=compress&cs=tinysrgb&w=900', span: '' },
  { title: 'Plateforme e-commerce', cat: 'Web', type: 'image', img: 'https://images.pexels.com/photos/14553720/pexels-photo-14553720.jpeg?auto=compress&cs=tinysrgb&w=900', span: '' },
  { title: 'App mobile fitness', cat: 'Android', type: 'image', img: 'https://images.pexels.com/photos/5444435/pexels-photo-5444435.jpeg?auto=compress&cs=tinysrgb&w=900', span: '' },
  { title: 'Logiciel de montage', cat: 'PC', type: 'image', img: 'https://images.pexels.com/photos/30229850/pexels-photo-30229850.jpeg?auto=compress&cs=tinysrgb&w=900', span: '' },
];

const FILTERS = ['Tous', 'Audiovisuel', 'Audio', 'Web', 'Android', 'PC', 'Game'];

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
  { name: 'Ben Michael Gandjipou', role: 'Lead développeur web applications & game', img: 'asset/image/devellopeur.png?auto=compress&cs=tinysrgb&w=600' },
  { name: 'Nour Haddad', role: 'Designer UX/UI & mobile', img: 'https://images.pexels.com/photos/8102676/pexels-photo-8102676.jpeg?auto=compress&cs=tinysrgb&w=600' },
];

const PLANS = [
  { name: 'Essentiel', tagline: 'Pour lancer une présence', price: '1 490', unit: '€ HT', features: ['Site vitrine 5 pages', 'Design responsive', 'Référencement SEO de base', 'Hébergement & nom de domaine 1 an', 'Support 30 jours'], highlight: false, cta: 'Choisir cette offre' },
  { name: 'Studio', tagline: 'Le combo image + web', price: '3 900', unit: '€ HT', features: ["Film d'entreprise (1 jour tournage)", 'Montage & étalonnage inclus', 'Site web 8 pages sur mesure', 'Motion design & habillage', 'SEO avancé + performance', 'Support 90 jours'], highlight: true, cta: 'Choisir cette offre' },
  { name: 'Sur mesure', tagline: 'Projets ambitieux & apps', price: 'Sur devis', unit: '', features: ['Application Android et/ou PC', 'Plateforme web complexe', 'Production audiovisuelle complète', 'Architecture & accompagnement', 'Maintenance continue', 'Support prioritaire 24/7'], highlight: false, cta: 'Demander un devis' },
];

const SERVICE_OPTIONS = ['Production audiovisuelle', 'Site web', 'Application Android', 'Application PC', 'Autre / sur mesure'];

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

/* ---------- NAVBAR + FOOTER INJECT ---------- */
const NAV_LINKS = [
  { href: 'studio.html', label: 'Studio' },
  { href: 'services.html', label: 'Services' },
  { href: 'realisations.html', label: 'Réalisations' },
  { href: 'processus.html', label: 'Processus' },
  { href: 'equipe.html', label: 'Équipe' },
  { href: 'tarifs.html', label: 'Tarifs' },
  { href: 'contact.html', label: 'Contact' },
];

function injectNavbar() {
  const current = location.pathname.split('/').pop() || 'index.html';
  const linksHtml = NAV_LINKS.map(l =>
    `<a href="${l.href}" class="${current === l.href ? 'active' : ''}">${l.label}</a>`
  ).join('');

  document.getElementById('nav-placeholder').outerHTML = `
    <header id="navbar" class="navbar scrolled">
      <nav class="nav-inner">
        <a href="index.html" class="logo">
          <span class="logo-mark"><img src="asset/Icone/LOGO REVO application transparent 512.png" alt="Logo Rêvo application" class="logo-image" /></span>
          <span class="logo-text">Rêvo<span class="dot">.</span></span>
        </a>
        <ul class="nav-links">${linksHtml}</ul>
        <a href="contact.html" class="btn-primary nav-cta">Démarrer un projet</a>
        <button id="menuBtn" class="menu-btn" aria-label="Menu"><span></span><span></span><span></span></button>
      </nav>
      <div class="mobile-menu" id="mobileMenu">
        ${NAV_LINKS.map(l => `<a href="${l.href}">${l.label}</a>`).join('')}
        <a href="contact.html" class="btn-primary">Démarrer un projet</a>
      </div>
    </header>`;

  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      menuBtn.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
  }
}

function injectFooter() {
  document.getElementById('footer-placeholder').outerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="index.html" class="logo">
              <span class="logo-mark"><img src="asset/Icone/LOGO REVO application transparent 512.png" alt="Logo Rêvo application" class="logo-image" /></span>
              <span class="logo-text">Studio Rêvo<span class="dot">.</span></span>
            </a>
            <p class="footer-desc">Studio de production audiovisuelle et de développement web, mobile et desktop. De l'image au code, un seul partenaire.</p>
            <div class="socials">
              <a href="#" aria-label="LinkedIn">in</a><a href="#" aria-label="Instagram">◎</a><a href="#" aria-label="Twitter">✦</a><a href="#" aria-label="GitHub">⌥</a>
            </div>
          </div>
          <div class="footer-col">
            <h4>Services</h4>
            <a href="services.html">Production audiovisuelle</a>
            <a href="services.html">Sites web</a>
            <a href="services.html">Applications Android</a>
            <a href="services.html">Applications PC</a>
          </div>
          <div class="footer-col">
            <h4>Studio</h4>
            <a href="equipe.html">Notre équipe</a>
            <a href="processus.html">Processus</a>
            <a href="realisations.html">Réalisations</a>
            <a href="tarifs.html">Tarifs</a>
          </div>
          <div class="footer-col">
            <h4>Contact</h4>
            <a href="contact.html">Démarrer un projet</a>
            <a href="contact.html">Devis sur mesure</a>
            <a href="contact.html">Support</a>
            <a href="contact.html">Recrutement</a>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© <span id="year"></span> Studio Rêvo Production. Tous droits réservés.</p>
          <a href="index.html" class="back-top">Retour en haut <span>↑</span></a>
        </div>
      </div>
    </footer>`;

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}

/* ---------- RENDER FUNCTIONS ---------- */
function renderMarquee() {
  const track = document.getElementById('marqueeTrack');
  if (track) track.innerHTML = [...LOGOS, ...LOGOS].map(n => `<span>${n}</span>`).join('');
}

function renderServices() {
  const el = document.getElementById('servicesGrid');
  if (el) el.innerHTML = SERVICES.map(s => `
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

let currentFilter = 'Tous';
function renderFilters() {
  const el = document.getElementById('filters');
  if (!el) return;
  el.innerHTML = FILTERS.map(f =>
    `<button class="filter-btn ${f === currentFilter ? 'active' : ''}" data-filter="${f}">${f}</button>`
  ).join('');
  el.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter;
      renderFilters();
      renderPortfolio();
    });
  });
}

function renderPortfolio() {
  const el = document.getElementById('portfolioGrid');
  if (!el) return;
  const shown = PROJECTS.filter(p => currentFilter === 'Tous' || p.cat === currentFilter);
  el.innerHTML = shown.map((p) => `
    <button class="portfolio-item reveal ${p.span}" data-idx="${PROJECTS.indexOf(p)}">
      <img src="${p.img}" alt="${p.title}" loading="lazy" />
      <div class="portfolio-overlay"></div>
      <div class="portfolio-meta">
        <span class="portfolio-cat">${p.type === 'audio' ? '🎵 ' : p.type === 'video' ? '🎬 ' : ''}${p.cat}</span>
        <h3 class="portfolio-title">${p.title}</h3>
      </div>
      <span class="portfolio-play">${p.type === 'audio' ? '🎵' : '▶'}</span>
    </button>`).join('');
  el.querySelectorAll('.portfolio-item').forEach(item => {
    item.addEventListener('click', () => openLightbox(parseInt(item.dataset.idx)));
  });
  observeReveals();
}

function renderProcess() {
  const el = document.getElementById('processSteps');
  if (el) el.innerHTML = STEPS.map(s => `
    <li class="process-step reveal">
      <span class="process-num">${s.n}</span>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
    </li>`).join('');
}

function renderTestimonials() {
  const el = document.getElementById('testimonialsGrid');
  if (el) el.innerHTML = TESTIMONIALS.map(t => `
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

function renderTeam() {
  const el = document.getElementById('teamGrid');
  if (el) el.innerHTML = TEAM.map(m => `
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

function renderPricing() {
  const el = document.getElementById('pricingGrid');
  if (el) el.innerHTML = PLANS.map(p => `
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
      <a href="contact.html" class="btn-primary">${p.cta}</a>
    </div>`).join('');
}

function renderServiceSelect() {
  const el = document.getElementById('serviceSelect');
  if (el) el.innerHTML = '<option value="">Choisir…</option>' + SERVICE_OPTIONS.map(s => `<option value="${s}">${s}</option>`).join('');
}

function renderAbout() {
  const stats = document.getElementById('aboutStats');
  if (stats) stats.innerHTML = ABOUT_STATS.map(s => `<div class="about-stat"><div class="val">${s.value}</div><div class="lbl">${s.label}</div></div>`).join('');
  const exp = document.getElementById('aboutExpertise');
  if (exp) exp.innerHTML = ABOUT_EXPERTISE.map(e => `<div class="about-expertise-card reveal"><span class="ei">${e.icon}</span><div><h3>${e.title}</h3><p>${e.desc}</p></div></div>`).join('');
  const ach = document.getElementById('aboutAchievements');
  if (ach) ach.innerHTML = ABOUT_ACHIEVEMENTS.map(a => `<article class="about-achievement reveal"><span class="ai">${a.icon}</span><h4>${a.title}</h4><p>${a.desc}</p><div class="divider"></div></article>`).join('');
}

/* ---------- LIGHTBOX ---------- */
function openLightbox(idx) {
  const p = PROJECTS[idx];
  if (!p) return;
  const lbContent = document.getElementById('lightboxContent');
  let mediaHtml = '';
  if (p.type === 'video' && p.src) {
    mediaHtml = `<video src="${p.src}" poster="${p.img}" controls autoplay class="lb-video"></video>`;
  } else if (p.type === 'audio' && p.src) {
    mediaHtml = `
      <div class="lb-audio-player">
        <img src="${p.img}" alt="${p.title}" class="lb-audio-cover" />
        <div class="lb-audio-info">
          <h4>${p.title}</h4>
          <p>Studio Rêvo Production</p>
          <audio src="${p.src}" controls autoplay class="lb-audio-el"></audio>
        </div>
      </div>`;
  } else {
    mediaHtml = `<img src="${p.img}" alt="${p.title}" class="lb-image" />`;
  }
  lbContent.innerHTML = `
    ${mediaHtml}
    <div class="lb-meta">
      <span class="lb-cat">${p.type === 'audio' ? '🎵 ' : p.type === 'video' ? '🎬 ' : ''}${p.cat}</span>
      <h3 class="lb-title">${p.title}</h3>
    </div>`;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (lb) lb.classList.remove('open');
  document.body.style.overflow = '';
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
  if (!form) return;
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

    btnText.textContent = 'Envoi en cours…';
    btn.style.opacity = '0.7';
    btn.disabled = true;

    setTimeout(() => {
      const messages = JSON.parse(localStorage.getItem('revo_messages') || '[]');
      messages.push({
        id: Date.now(), name, email,
        phone: (data.get('phone') || '').trim(),
        service: data.get('service') || '',
        message, date: new Date().toISOString(),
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

/* ---------- AUTO INIT (subpages) ---------- */
document.addEventListener('DOMContentLoaded', () => {
  injectNavbar();
  injectFooter();
});
