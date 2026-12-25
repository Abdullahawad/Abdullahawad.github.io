import { type ServiceItem, type WorkItem, localize, localizeArray } from '../types';
import { getLang, t, onLanguageChange } from './theme';
import { setFeaturedWork } from './featured-stage';
import { closeHeaderPanes } from './header';

let servicesList: ServiceItem[] = [];
let worksList: WorkItem[] = [];
let currentService = 0;
let isServiceDrawerOpen = true;
let selectedSubChip = 0;
let selectedWizServices: string[] = [];
let wizStep = 1;
let whatsappNumber = '9677772846289';

export function initServices(services: ServiceItem[], works: WorkItem[], waNum: string): void {
  servicesList = services;
  worksList = works;
  if (waNum) whatsappNumber = waNum;

  const lang = getLang();
  if (servicesList.length >= 2) {
    selectedWizServices = [
      localize(servicesList[0].title, lang),
      localize(servicesList[1].title, lang)
    ];
  }

  renderMegaMenuServices();
  renderServicesGrid();
  renderWizardOptions();

  window.addEventListener('resize', () => {
    renderServicesGrid();
  });

  onLanguageChange((newLang) => {
    selectedWizServices = servicesList.slice(0, 2).map(s => localize(s.title, newLang));
    renderMegaMenuServices();
    renderServicesGrid();
    renderWizardOptions();
    updateWizardButtonText();
  });
}

function renderMegaMenuServices(): void {
  const pane = document.getElementById('pane-services-grid');
  if (!pane) return;
  const lang = getLang();
  pane.innerHTML = servicesList.map((s, idx) => {
    const title = localize(s.title, lang);
    const desc = localize(s.desc, lang);
    return `
      <a href="#services" data-mega-srv="${idx}" class="p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition flex items-start gap-3">
          <span class="p-2 rounded-xl bg-[#ff7530]/15 text-[#ff7530]">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="${s.iconPath}"/></svg>
          </span>
          <div>
              <b class="text-xs block">${title}</b>
              <span class="text-[11px] opacity-60 line-clamp-1">${desc}</span>
          </div>
      </a>
    `;
  }).join('');

  pane.querySelectorAll<HTMLAnchorElement>('[data-mega-srv]').forEach(link => {
    link.addEventListener('click', () => {
      const idx = parseInt(link.dataset.megaSrv || '0', 10);
      selectServiceShowcase(idx);
      closeHeaderPanes();
    });
  });
}

function buildCardHTML(s: ServiceItem, i: number): string {
  const lang = getLang();
  const title = localize(s.title, lang);
  const desc = localize(s.desc, lang);
  const startsFrom = t('services.startsFrom', 'التخصص');
  const isExpanded = isServiceDrawerOpen && currentService === i;
  const delayMs = (i % 4) * 70;

  return `
    <button class="v-sx__card v-reveal is-in" type="button" style="--d:${delayMs}ms" 
            aria-expanded="${isExpanded}" aria-controls="home-services-drawer"
            data-srv-card="${i}">
        <span class="v-sx__img">
            <img src="${s.img}" alt="" loading="lazy" draggable="false">
        </span>
        <span class="v-sx__top">
            <span class="v-sx__ic">
                <svg class="v-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${s.iconPath}"></path></svg>
            </span>
            <span class="v-mono">${s.num}</span>
        </span>
        <span class="v-sx__body">
            <b>${title}</b>
            <small>${desc}</small>
        </span>
        <span class="v-sx__meta">
            <span>${s.showCardPrice ? `${startsFrom} <b class="v-mono">${s.price}</b>` : ''}</span>
            <span class="v-sx__plus" aria-hidden="true">
                <svg class="v-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>
            </span>
        </span>
    </button>
  `;
}

function buildDrawerHTML(s: ServiceItem): string {
  const lang = getLang();
  const title = localize(s.title, lang);
  const desc = localize(s.desc, lang);
  const chips = localizeArray(s.chips, lang);
  const startsFrom = t('services.startsFrom', 'التخصص');
  const serviceLabel = t('services.serviceLabel', 'الخدمة');
  const sampleWorksTitle = t('services.sampleWorksTitle', 'عرض الأعمال');
  const orderBtn = t('services.orderBtn', 'اطلب هذه الخدمة');
  const allDetailsBtn = t('services.allDetailsBtn', 'جميع التفاصيل والأعمال');
  const totalStr = String(servicesList.length).padStart(2, '0');

  const sampleThumbs = (s.sampleWorks || [0, 3, 6]).map(wIdx => {
    const w = worksList[wIdx] || worksList[0];
    if (!w) return '';
    const wTitle = localize(w.title, lang);
    return `
      <a class="v-sx__work v-sx__work--v" aria-label="${wTitle}" href="#home-work" data-sample-work="${wIdx}">
          <img alt="${wTitle}" loading="lazy" src="${w.poster}">
      </a>
    `;
  }).join('');

  const chipsHTML = chips.map((c, cIdx) => `
    <button class="v-chip" type="button" aria-pressed="${cIdx === selectedSubChip}" data-srv-chip="${cIdx}">${c}</button>
  `).join('');

  return `
    <div class="v-sx__drawer ${isServiceDrawerOpen ? 'is-open' : ''}" id="home-services-drawer" role="region" aria-label="${title}">
        <div class="v-sx__clip">
            <div class="v-sx__panel">
                <div class="v-sx__media" id="sx-media-split" style="--sxc: 38.2%;">
                    <img class="v-sx__graded" alt="" src="${s.img}">
                    <img class="v-sx__log" alt="" aria-hidden="true" src="${s.img}">
                    <span class="v-sx__split" aria-hidden="true"><i></i></span>
                    <span class="v-sx__tags v-mono" aria-hidden="true">
                        <span>${s.tagLeft || 'LOG'}</span>
                        <span>${s.tagRight || 'GRADED'}</span>
                    </span>
                    <span class="v-sx__word" aria-hidden="true">${title}</span>
                </div>

                <div class="v-sx__info">
                    <div class="v-sx__head">
                        <span class="v-sx__ic">
                            <svg class="v-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${s.iconPath}"></path></svg>
                        </span>
                        <h3 class="v-sx__title">${title}</h3>
                        <button class="v-round v-sx__x" type="button" id="sx-close-drawer" aria-label="Close">
                            <svg class="v-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg>
                        </button>
                    </div>

                    <p class="v-sx__short">${desc}</p>

                    <div class="v-sx__subs" role="group">
                        ${chipsHTML}
                    </div>

                    <div class="v-sx__cols">
                        <div class="text-xs opacity-65">${serviceLabel} <b class="v-mono text-white">${s.num} / ${totalStr}</b></div>
                        <dl class="v-sx__facts">
                            <div>
                                <dt>${startsFrom}</dt>
                                <dd class="v-mono">${s.price}</dd>
                            </div>
                        </dl>
                    </div>

                    <div class="v-sx__works">
                        <h4 class="v-kicker">${sampleWorksTitle}</h4>
                        <div>${sampleThumbs}</div>
                    </div>

                    <div class="v-sx__ctas">
                        <button type="button" id="sx-book-btn" class="px-6 py-3.5 rounded-full bg-[#ff7530] text-black font-black text-xs sm:text-sm flex items-center gap-2 hover:scale-105 transition shadow-lg">
                            <span>${orderBtn}</span>
                            <svg class="w-4 h-4 flip-rtl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"></path></svg>
                        </button>
                        <a class="text-xs font-bold opacity-80 hover:opacity-100 hover:text-[#ff7530] flex items-center gap-1.5" href="#work">
                            <span>${allDetailsBtn}</span>
                            <svg class="w-4 h-4 flip-rtl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"></path></svg>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
  `;
}

export function renderServicesGrid(): void {
  const grid = document.getElementById('services-sx-grid');
  if (!grid || !servicesList.length) return;

  const activeService = servicesList[currentService] || servicesList[0];
  const drawerHTML = buildDrawerHTML(activeService);
  const isDesktop = window.innerWidth >= 1024;
  const colsPerRow = isDesktop ? 4 : 2;
  const targetRowEnd = Math.min(servicesList.length, (Math.floor(currentService / colsPerRow) + 1) * colsPerRow);

  let html = '';
  servicesList.forEach((s, i) => {
    html += buildCardHTML(s, i);
    if (i + 1 === targetRowEnd) {
      html += drawerHTML;
    }
  });
  grid.innerHTML = html;

  grid.querySelectorAll<HTMLButtonElement>('[data-srv-card]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.srvCard || '0', 10);
      toggleServiceCard(idx);
    });
  });

  grid.querySelectorAll<HTMLButtonElement>('[data-srv-chip]').forEach(chip => {
    chip.addEventListener('click', () => {
      selectedSubChip = parseInt(chip.dataset.srvChip || '0', 10);
      renderServicesGrid();
    });
  });

  grid.querySelectorAll<HTMLAnchorElement>('[data-sample-work]').forEach(a => {
    a.addEventListener('click', () => {
      const wIdx = parseInt(a.dataset.sampleWork || '0', 10);
      setFeaturedWork(wIdx);
    });
  });

  document.getElementById('sx-close-drawer')?.addEventListener('click', () => {
    isServiceDrawerOpen = false;
    renderServicesGrid();
  });

  document.getElementById('sx-book-btn')?.addEventListener('click', () => {
    bookCurrentService();
  });

  const splitEl = document.getElementById('sx-media-split');
  if (splitEl) {
    splitEl.addEventListener('mousemove', (e: MouseEvent) => {
      const rect = splitEl.getBoundingClientRect();
      const pct = Math.min(92, Math.max(8, ((e.clientX - rect.left) / rect.width) * 100));
      splitEl.style.setProperty('--sxc', `${pct.toFixed(1)}%`);
    });
    splitEl.addEventListener('touchmove', (e: TouchEvent) => {
      if (!e.touches || !e.touches[0]) return;
      const rect = splitEl.getBoundingClientRect();
      const pct = Math.min(92, Math.max(8, ((e.touches[0].clientX - rect.left) / rect.width) * 100));
      splitEl.style.setProperty('--sxc', `${pct.toFixed(1)}%`);
    }, { passive: true });
  }
}

export function toggleServiceCard(idx: number): void {
  if (currentService === idx && isServiceDrawerOpen) {
    isServiceDrawerOpen = false;
  } else {
    currentService = idx;
    selectedSubChip = 0;
    isServiceDrawerOpen = true;
  }
  renderServicesGrid();
}

export function selectServiceShowcase(idx: number): void {
  currentService = idx;
  selectedSubChip = 0;
  isServiceDrawerOpen = true;
  renderServicesGrid();
}

export function bookCurrentService(): void {
  const lang = getLang();
  const s = servicesList[currentService];
  if (!s) return;
  const title = localize(s.title, lang);
  const chips = localizeArray(s.chips, lang);
  const sub = chips[selectedSubChip] ? ` (${chips[selectedSubChip]})` : '';
  const fullTitle = `${title}${sub}`;

  if (!selectedWizServices.includes(title)) {
    selectedWizServices.push(title);
  }
  renderWizardOptions();

  const notesEl = document.getElementById('wiz-notes') as HTMLTextAreaElement | null;
  if (notesEl && !notesEl.value.includes(fullTitle)) {
    const prefix = lang === 'ar' ? 'الخدمة المطلوبة' : 'Requested Service';
    notesEl.value = `${prefix}: ${fullTitle}\n` + notesEl.value;
  }
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
}

export function renderWizardOptions(): void {
  const container = document.getElementById('wiz-options');
  if (!container) return;
  const lang = getLang();

  container.innerHTML = servicesList.map(s => {
    const title = localize(s.title, lang);
    const active = selectedWizServices.includes(title);
    return `
      <button type="button" data-wiz-srv="${title}" class="p-3.5 rounded-2xl border flex items-center justify-between transition ${active ? 'border-[#ff7530] bg-[#ff7530]/15 font-black' : 'border-white/10 bg-black/25 opacity-75 hover:opacity-100'}">
          <span class="text-xs">${title}</span>
          <span class="w-5 h-5 rounded-full border border-white/25 flex items-center justify-center text-xs ${active ? 'bg-[#ff7530] text-black border-[#ff7530]' : ''}">✓</span>
      </button>
    `;
  }).join('');

  container.querySelectorAll<HTMLButtonElement>('[data-wiz-srv]').forEach(btn => {
    btn.addEventListener('click', () => {
      const title = btn.dataset.wizSrv || '';
      if (selectedWizServices.includes(title)) {
        selectedWizServices = selectedWizServices.filter(t => t !== title);
      } else {
        selectedWizServices.push(title);
      }
      renderWizardOptions();
    });
  });
}

function updateWizardButtonText(): void {
  const nextText = document.getElementById('wiz-next-text');
  if (!nextText) return;
  nextText.innerText = wizStep === 2
    ? t('contact.submitWaBtn', 'أرسل تفاصيل المشروع عبر واتساب')
    : t('contact.nextBtn', 'التالي');
}

export function stepWizard(dir: number): void {
  const lang = getLang();
  if (wizStep === 2 && dir === 1) {
    const nameInput = document.getElementById('wiz-name') as HTMLInputElement | null;
    const notesInput = document.getElementById('wiz-notes') as HTMLTextAreaElement | null;
    const name = nameInput?.value || (lang === 'ar' ? 'عميل' : 'Client');
    const notes = notesInput?.value || '';
    const msg = lang === 'ar'
      ? `مرحباً، أنا ${name}. أود طلب الخدمات التالية: (${selectedWizServices.join('، ')}). التفاصيل: ${notes}`
      : `Hello, I am ${name}. I would like to request: (${selectedWizServices.join(', ')}). Details: ${notes}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
    return;
  }

  wizStep = Math.max(1, Math.min(2, wizStep + dir));
  const numEl = document.getElementById('wiz-num');
  if (numEl) numEl.innerText = String(wizStep);

  document.getElementById('wiz-pane-1')?.classList.toggle('hidden', wizStep !== 1);
  document.getElementById('wiz-pane-2')?.classList.toggle('hidden', wizStep !== 2);
  document.getElementById('wiz-prev')?.classList.toggle('hidden', wizStep === 1);

  const bar2 = document.getElementById('wiz-bar-2');
  if (bar2) {
    bar2.className = wizStep === 2
      ? 'h-1.5 flex-1 rounded-full bg-[#ff7530]'
      : 'h-1.5 flex-1 rounded-full bg-white/15';
  }
  updateWizardButtonText();
}
