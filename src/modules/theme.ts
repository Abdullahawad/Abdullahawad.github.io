import type { BrandConfig, Lang, I18nDictionary } from '../types';

const THEME_STORAGE_KEY = 'WL_THEME_MODE';
const LANG_STORAGE_KEY = 'WL_LANG';

let currentLang: Lang = 'ar';
let dictionaries: Record<Lang, I18nDictionary> = { ar: {}, en: {} };
let onLangChangeCallbacks: Array<(lang: Lang, dict: I18nDictionary) => void> = [];

export function hexToRgbString(hex: string): string {
  const clean = (hex || '#ff7530').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
  const num = parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `${r}, ${g}, ${b}`;
}

export function applyBrandTheme(brand: BrandConfig): void {
  const t = brand.theme;
  const root = document.documentElement;
  const rgb = hexToRgbString(t.accentColor);

  root.style.setProperty('--accent', t.accentColor);
  root.style.setProperty('--accent-sec', t.accentSecondary || '#ff985a');
  root.style.setProperty('--accent-rgb', rgb);
  root.style.setProperty('--accent-soft', `rgba(${rgb}, 0.16)`);
  root.style.setProperty('--dark-page-bg', t.pageBgDark || '#292929');
  root.style.setProperty('--dark-page-bg-deep', t.pageBgDeepDark || '#1c1c1c');
  root.style.setProperty('--dark-page-fg', t.pageFgDark || '#f5f3f1');
  root.style.setProperty('--light-page-bg', t.pageBgLight || '#f3f2ee');
  root.style.setProperty('--light-page-fg', t.pageFgLight || '#181818');
  root.style.setProperty('--glass-radius', `${t.glassRadius}px`);
  root.style.setProperty('--glass-blur', `${t.glassBlur}px`);
  root.style.setProperty('--font-ar', `'${t.fontArabic}'`);
  root.style.setProperty('--font-lat', `'${t.fontLatin}'`);
  root.style.setProperty('--font-mono', `'${t.fontMono}'`);

  // Apply SVG Logo Path & ViewBox across Header, Hero & Footer
  if (t.logoSvgPath) {
    document.querySelectorAll('.js-brand-logo path').forEach(p => p.setAttribute('d', t.logoSvgPath));
  }
  if (t.logoSvgViewBox) {
    document.querySelectorAll('.js-brand-logo').forEach(svg => svg.setAttribute('viewBox', t.logoSvgViewBox));
  }

  // Apply Sections Visibility
  const sec = brand.sections || {};
  const sectionDomMap: Record<string, string[]> = {
    featuredWork: ['home-work'],
    allWork: ['work'],
    services: ['services'],
    showreel: ['home-reel'],
    process: ['home-process'],
    clients: ['clients'],
    store: ['home-store'],
    about: ['about'],
    contact: ['contact']
  };
  Object.entries(sectionDomMap).forEach(([key, ids]) => {
    const visible = sec[key] !== false;
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = visible ? '' : 'none';
    });
  });

  // Hide store & cart controls automatically when store === false
  const storeEnabled = sec.store !== false;
  document.querySelectorAll<HTMLElement>('.js-store-only, [data-nav="store"], .site-header__cart').forEach(el => {
    el.style.display = storeEnabled ? '' : 'none';
  });
  const aiNav = document.querySelector<HTMLElement>('[data-nav="generate"]');
  if (aiNav) aiNav.style.display = sec.aiStudioNav ? '' : 'none';

  // Apply Media & Contact Links from brand.json
  const m = brand.media;
  const setSrc = (id: string, url?: string) => {
    const el = document.getElementById(id) as HTMLImageElement | null;
    if (el && url) el.src = url;
  };
  setSrc('hero-cutout-img', m.heroCutout);
  setSrc('hero-scene-img', m.studioBgImage);
  setSrc('mobile-cam-img', m.mobileHeroCamera);
  setSrc('about-portrait-img', m.aboutPortrait);

  const stripContainer = document.getElementById('showreel-strip-grid');
  if (stripContainer && Array.isArray(m.showreelStrip)) {
    stripContainer.innerHTML = m.showreelStrip.map((src, i) => `
      <img src="${src}" class="w-full h-full object-cover ${i >= 4 ? 'hidden sm:block' : ''}" alt="">
    `).join('');
  }

  // Stats
  const st = brand.stats;
  const setText = (id: string, val?: string) => {
    const el = document.getElementById(id);
    if (el && val) el.textContent = val;
  };
  setText('stat-projects-desktop', st.projectsCount);
  setText('stat-clients-desktop', st.clientsCount);
  setText('stat-years-desktop', st.yearsCount);
  setText('stat-projects-mobile', st.projectsCount);
  setText('stat-clients-mobile', st.clientsCount);
  setText('gallery-total-views', st.totalViews);

  // Contact links
  const c = brand.contact;
  document.querySelectorAll('.js-wa-link').forEach(a => {
    (a as HTMLAnchorElement).href = `https://wa.me/${c.whatsappNumber}`;
  });
  document.querySelectorAll('.js-ig-link').forEach(a => {
    (a as HTMLAnchorElement).href = c.instagramUrl;
  });
  document.querySelectorAll('.js-mail-link').forEach(a => {
    (a as HTMLAnchorElement).href = `mailto:${c.email}`;
  });
  setText('contact-wa-display', c.whatsappDisplay);
  setText('contact-ig-display', c.instagramHandle);
  setText('contact-mail-display', c.email);

  // Initialize Theme Mode (Dark / Light)
  const savedMode = localStorage.getItem(THEME_STORAGE_KEY) as 'dark' | 'light' | null;
  const initialMode = savedMode || t.defaultMode || 'dark';
  applyThemeMode(initialMode);
}

export function applyThemeMode(mode: 'dark' | 'light'): void {
  const root = document.documentElement;
  root.dataset.theme = mode;
  root.classList.toggle('dark', mode === 'dark');
  root.classList.toggle('light', mode === 'light');

  if (mode === 'light') {
    const lightBg = root.style.getPropertyValue('--light-page-bg') || '#f3f2ee';
    const lightFg = root.style.getPropertyValue('--light-page-fg') || '#181818';
    root.style.setProperty('--page-bg', lightBg);
    root.style.setProperty('--page-bg-deep', '#e6e4de');
    root.style.setProperty('--page-fg', lightFg);
    root.style.setProperty('--muted-fg', 'rgba(24, 24, 24, 0.68)');
  } else {
    const darkBg = root.style.getPropertyValue('--dark-page-bg') || '#292929';
    const darkDeep = root.style.getPropertyValue('--dark-page-bg-deep') || '#1c1c1c';
    const darkFg = root.style.getPropertyValue('--dark-page-fg') || '#f5f3f1';
    root.style.setProperty('--page-bg', darkBg);
    root.style.setProperty('--page-bg-deep', darkDeep);
    root.style.setProperty('--page-fg', darkFg);
    root.style.setProperty('--muted-fg', 'rgba(245, 243, 241, 0.62)');
  }

  localStorage.setItem(THEME_STORAGE_KEY, mode);
  updateThemeToggleIcon(mode);
}

function updateThemeToggleIcon(mode: 'dark' | 'light'): void {
  const btn = document.querySelector<HTMLButtonElement>('button[onclick="toggleTheme()"]');
  if (!btn) return;
  if (mode === 'light') {
    // Sun icon for light mode
    btn.innerHTML = `
      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="4.5" fill="currentColor"/>
        <path d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77" stroke-linecap="round"/>
      </svg>
    `;
  } else {
    // Moon icon for dark mode
    btn.innerHTML = `
      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="currentColor" stroke="none"/>
      </svg>
    `;
  }
}

export function toggleThemeMode(): void {
  const root = document.documentElement;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyThemeMode(next);
}

export function initI18n(arDict: I18nDictionary, enDict: I18nDictionary, defaultLang: Lang = 'ar'): void {
  dictionaries = { ar: arDict, en: enDict };
  const savedLang = localStorage.getItem(LANG_STORAGE_KEY) as Lang | null;
  currentLang = savedLang === 'en' || savedLang === 'ar' ? savedLang : defaultLang;
  applyLanguage(currentLang);
}

export function getLang(): Lang {
  return currentLang;
}

export function getDict(): I18nDictionary {
  return dictionaries[currentLang] || dictionaries.ar;
}

export function t(path: string, fallback = ''): string {
  const parts = path.split('.');
  if (parts.length !== 2) return fallback;
  const [group, key] = parts;
  return dictionaries[currentLang]?.[group]?.[key] ?? dictionaries.ar?.[group]?.[key] ?? fallback;
}

export function onLanguageChange(cb: (lang: Lang, dict: I18nDictionary) => void): void {
  onLangChangeCallbacks.push(cb);
}

export function toggleLanguage(): void {
  const next: Lang = currentLang === 'ar' ? 'en' : 'ar';
  applyLanguage(next);
}

export function applyLanguage(lang: Lang): void {
  currentLang = lang;
  localStorage.setItem(LANG_STORAGE_KEY, lang);

  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';

  const langBtn = document.getElementById('lang-btn');
  if (langBtn) {
    langBtn.textContent = lang === 'ar' ? 'EN' : 'ع';
  }

  const pageTitle = t('meta.pageTitle');
  if (pageTitle) document.title = pageTitle;

  // Translate all [data-i18n="group.key"] elements
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (!key) return;
    const val = t(key);
    if (val) el.textContent = val;
  });

  // Translate placeholders [data-i18n-placeholder="group.key"]
  document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (!key) return;
    const val = t(key);
    if (val) el.placeholder = val;
  });

  onLangChangeCallbacks.forEach(cb => cb(currentLang, getDict()));
}
