import './styles/main.css';
import {
  type BrandConfig,
  type WorkItem,
  type ServiceItem,
  type ClientsData,
  type I18nDictionary,
  localize
} from './types';
import {
  applyBrandTheme,
  toggleThemeMode,
  initI18n,
  toggleLanguage,
  getLang,
  onLanguageChange
} from './modules/theme';
import {
  initHeader,
  toggleHeaderPane,
  closeHeaderPanes,
  toggleMobileMenu,
  closeMobileMenu
} from './modules/header';
import {
  initFeaturedStage,
  setFeaturedWork,
  stepFeatured,
  toggleFeaturedAutoLock
} from './modules/featured-stage';
import { initGallery, filterGallery } from './modules/gallery';
import {
  initServices,
  selectServiceShowcase,
  stepWizard
} from './modules/services';
import { initCart, toggleCart, addToCart, checkoutWhatsApp } from './modules/cart';
import { initReelModal, openReelModal, closeReelModal } from './modules/reel-modal';
import { initClock } from './modules/clock';

// ==========================================
// CLIENTS BENTO GRID & PARABOLIC WATERMARK
// ==========================================
let clientsData: ClientsData = { watermark: 'FINAL CUT', items: [] };
let activeBentoIdx = 0;

function renderClientsSection(): void {
  const lang = getLang();
  const wmContainer = document.getElementById('sg-finalcut-text');
  if (wmContainer && clientsData.watermark) {
    const chars = clientsData.watermark.split('');
    const mid = (chars.length - 1) / 2;
    wmContainer.innerHTML = chars.map((ch, idx) => {
      const dist = Math.round(Math.abs(idx - mid));
      if (ch === ' ') {
        return `<span class="v-sg__ch v-sg__ch--gap" data-dist="${dist}"></span>`;
      }
      return `<span class="v-sg__ch" data-dist="${dist}">${ch}</span>`;
    }).join('');
  }

  const grid = document.getElementById('sg-clients-grid');
  if (!grid || !clientsData.items.length) return;

  grid.innerHTML = clientsData.items.map(item => {
    const spanCls = item.span === 'tall' ? 'v-sg__item--tall' : (item.span === 'wide' ? 'v-sg__item--wide' : '');
    const title = localize(item.title, lang);
    const sub = localize(item.sub, lang);

    if (item.type === 'shot') {
      return `
        <li class="v-sg__item ${spanCls} v-sg__shot" data-sg-wave="${item.wave ?? 1}">
            <a class="v-sg__face" href="${item.link || '#work'}" target="_blank" rel="noopener noreferrer" aria-label="${title}">
                <img src="${item.img}" alt="" loading="lazy" draggable="false">
                <span class="v-sg__shotcap">${title}</span>
            </a>
        </li>
      `;
    }
    if (item.type === 'logo') {
      return `
        <li class="v-sg__item ${spanCls} v-sg__logo" data-sg-wave="${item.wave ?? 2}">
            <a class="v-sg__face" href="${item.link || '#work'}" target="_blank" rel="noopener noreferrer" aria-label="${title}">
                <span class="v-sg__logobox" style="--s: ${item.scale || 1};">
                    <img class="v-sg__logoimg" alt="${title}" loading="lazy" draggable="false" src="${item.img}">
                </span>
            </a>
        </li>
      `;
    }
    if (item.type === 'cta') {
      return `
        <li class="v-sg__item v-sg__cta" data-sg-wave="${item.wave ?? 0}">
            <a class="v-sg__face" href="${item.link || '#contact'}">
                <span class="v-sg__plus" aria-hidden="true">
                    <svg class="v-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>
                </span>
                <b>${title}</b>
                <small>${sub}</small>
            </a>
        </li>
      `;
    }
    if (item.type === 'bento' && Array.isArray(item.cards)) {
      const cardsHtml = item.cards.map((c, cIdx) => {
        const cTitle = localize(c.title, lang);
        const cSub = localize(c.sub, lang);
        return `
          <a class="v-sg__card ${cIdx === activeBentoIdx ? 'is-on' : ''}" data-bento-card="${cIdx}" href="${c.link}" target="_blank" rel="noopener noreferrer">
              <img src="${c.img}" alt="" loading="lazy" draggable="false">
              <span class="v-sg__cardshade" aria-hidden="true"></span>
              <span class="v-sg__cardidle" aria-hidden="true">
                  <span class="v-mono">${c.num}</span>
                  <span class="v-sg__idlename">${cTitle}</span>
              </span>
              <span class="v-sg__cardfoot">
                  <span>
                      <b>${cTitle}</b>
                      <small>${cSub}</small>
                  </span>
                  <span class="v-sg__cardgo" aria-hidden="true">
                      <svg class="v-icon flip-rtl" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"></path></svg>
                  </span>
              </span>
          </a>
        `;
      }).join('');

      return `
        <li class="v-sg__item v-sg__bento" data-sgbento="true" data-sg-wave="${item.wave ?? 0}" id="sg-bento-box">
            ${cardsHtml}
        </li>
      `;
    }
    return '';
  }).join('');

  grid.querySelectorAll<HTMLAnchorElement>('[data-bento-card]').forEach(cardEl => {
    cardEl.addEventListener('mouseenter', () => {
      const idx = parseInt(cardEl.dataset.bentoCard || '0', 10);
      activateBentoCard(idx);
    });
  });

  updateClientsScrollMotion();
}

export function activateBentoCard(idx: number): void {
  activeBentoIdx = idx;
  const bentoBox = document.getElementById('sg-bento-box');
  if (!bentoBox) return;
  bentoBox.querySelectorAll('.v-sg__card').forEach((c, i) => {
    c.classList.toggle('is-on', i === idx);
  });
}

function updateClientsScrollMotion(): void {
  const sec = document.getElementById('clients');
  if (!sec) return;
  const rect = sec.getBoundingClientRect();
  const vh = window.innerHeight;

  const rawP = (vh - rect.top) / (vh * 0.95);
  const p = Math.min(1, Math.max(0, rawP));

  const chars = document.querySelectorAll<HTMLElement>('#sg-finalcut-text .v-sg__ch');
  chars.forEach((ch) => {
    const dist = parseFloat(ch.dataset.dist || '0');
    const delayFactor = dist * 0.11;
    const charP = Math.min(1, Math.max(0, (p - delayFactor) / (1 - delayFactor * 0.7)));
    const eased = 1 - Math.pow(1 - charP, 3);
    const translateY = (1 - eased) * (95 + dist * 28);
    const opacity = Math.min(1, Math.max(0.15, eased));
    ch.style.transform = `translate3d(0px, ${translateY.toFixed(1)}%, 0px)`;
    ch.style.opacity = opacity.toFixed(3);
  });

  const items = document.querySelectorAll<HTMLElement>('#sg-clients-grid .v-sg__item');
  items.forEach((item, idx) => {
    const wave = parseInt(item.dataset.sgWave || '1', 10);
    const rowDelay = Math.floor(idx / 6) * 0.08;
    const startOffset = wave * 0.12 + rowDelay;
    const itemP = Math.min(1, Math.max(0, (p - startOffset) / Math.max(0.25, 0.85 - startOffset)));
    const eased = 1 - Math.pow(1 - itemP, 3);
    const yPct = (1 - eased) * 180;
    item.style.opacity = eased.toFixed(3);
    item.style.transform = `translate3d(0px, ${yPct.toFixed(1)}%, 0px)`;
  });
}

function initScrollRevealObserver(): void {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('is-in');
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.v-reveal, .v-words').forEach(el => io.observe(el));
}

declare global {
  interface Window {
    toggleTheme: () => void;
    toggleLang: () => void;
    toggleHeaderPane: (pane: 'work' | 'services') => void;
    closeHeaderPanes: () => void;
    toggleMobileMenu: () => void;
    closeMobileMenu: () => void;
    setFeaturedWork: (idx: number) => void;
    stepFeatured: (dir: number) => void;
    toggleFeaturedAutoLock: () => void;
    filterGallery: (type: string) => void;
    selectServiceShowcase: (idx: number) => void;
    stepWizard: (dir: number) => void;
    toggleCart: () => void;
    addToCart: (name: string, price: number) => void;
    checkoutWhatsApp: () => void;
    openReelModal: () => void;
    closeReelModal: () => void;
    openAuthModal: () => void;
  }
}

window.toggleTheme = toggleThemeMode;
window.toggleLang = toggleLanguage;
window.toggleHeaderPane = toggleHeaderPane;
window.closeHeaderPanes = closeHeaderPanes;
window.toggleMobileMenu = toggleMobileMenu;
window.closeMobileMenu = closeMobileMenu;
window.setFeaturedWork = setFeaturedWork;
window.stepFeatured = stepFeatured;
window.toggleFeaturedAutoLock = toggleFeaturedAutoLock;
window.filterGallery = filterGallery;
window.selectServiceShowcase = selectServiceShowcase;
window.stepWizard = stepWizard;
window.toggleCart = toggleCart;
window.addToCart = addToCart;
window.checkoutWhatsApp = checkoutWhatsApp;
window.openReelModal = openReelModal;
window.closeReelModal = closeReelModal;
window.openAuthModal = toggleCart;

async function bootstrapApp(): Promise<void> {
  try {
    const [brandRes, worksRes, servicesRes, clientsRes, arRes, enRes] = await Promise.all([
      fetch('./data/brand.json'),
      fetch('./data/works.json'),
      fetch('./data/services.json'),
      fetch('./data/clients.json'),
      fetch('./data/i18n/ar.json'),
      fetch('./data/i18n/en.json')
    ]);

    const brand: BrandConfig = await brandRes.json();
    const works: WorkItem[] = await worksRes.json();
    const services: ServiceItem[] = await servicesRes.json();
    clientsData = await clientsRes.json();
    const arDict: I18nDictionary = await arRes.json();
    const enDict: I18nDictionary = await enRes.json();

    applyBrandTheme(brand);
    initI18n(arDict, enDict, brand.theme.defaultLang || 'ar');
    initHeader();
    initFeaturedStage(works);
    initGallery(works);
    initServices(services, works, brand.contact.whatsappNumber);
    initCart(brand.contact.whatsappNumber);
    initReelModal(brand.media.showreelVideo);
    initClock(brand.contact.timezone);

    renderClientsSection();
    onLanguageChange(() => renderClientsSection());
    window.addEventListener('scroll', updateClientsScrollMotion, { passive: true });
    setInterval(() => {
      activateBentoCard((activeBentoIdx + 1) % 3);
    }, 4500);

    initScrollRevealObserver();
  } catch (err) {
    console.error('Error initializing White-Label Portfolio:', err);
  }
}

window.addEventListener('DOMContentLoaded', bootstrapApp);
