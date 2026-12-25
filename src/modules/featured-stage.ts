import { type WorkItem, localize } from '../types';
import { getLang, t, onLanguageChange } from './theme';

const SLIDE_DURATION = 7000;
let worksData: WorkItem[] = [];
let currentFeatured = 1;
let slideElapsed = 0;
let lastFrameTime = performance.now();
let isHoverPaused = false;
let isUserLockedPause = false;

function renderOdometer(el: HTMLElement | null, valStr: string): void {
  if (!el) return;
  el.innerHTML = valStr.split('').map(ch => {
    if (isNaN(Number(ch))) return `<span class="px-0.5">${ch}</span>`;
    const d = parseInt(ch, 10);
    let digits = '';
    for (let i = 0; i <= 9; i++) digits += `<i>${i}</i>`;
    return `<span class="v-odo__d"><span class="v-odo__drum" style="transform: translateY(-${d * 10}%);">${digits}</span></span>`;
  }).join('');
}

export function initFeaturedStage(works: WorkItem[]): void {
  worksData = works;
  const stage = document.getElementById('featured-stage');
  if (stage) {
    stage.addEventListener('mouseenter', () => pauseFeaturedAuto(true));
    stage.addEventListener('mouseleave', () => pauseFeaturedAuto(false));
  }

  setFeaturedWork(1);
  requestAnimationFrame(runFeaturedAutoLoop);

  onLanguageChange(() => {
    setFeaturedWork(currentFeatured);
    updateAutoPlayUI();
  });
}

export function setFeaturedWork(idx: number): void {
  if (!worksData.length) return;
  currentFeatured = (idx + worksData.length) % worksData.length;
  slideElapsed = 0;
  lastFrameTime = performance.now();

  const lang = getLang();
  const w = worksData[currentFeatured];
  const title = localize(w.title, lang);
  const sub = localize(w.sub, lang);

  const ambientImg = document.getElementById('fs-ambient-img') as HTMLImageElement | null;
  const posterImg = document.getElementById('fs-poster') as HTMLImageElement | null;
  const kickerEl = document.getElementById('fs-kicker');
  const titleEl = document.getElementById('fs-title');
  const linkEl = document.getElementById('fs-link') as HTMLAnchorElement | null;
  const counterEl = document.getElementById('fs-counter');
  const totalStr = String(worksData.length).padStart(2, '0');

  if (ambientImg) ambientImg.src = w.poster;
  if (posterImg) posterImg.src = w.poster;
  if (kickerEl) kickerEl.innerText = sub;
  if (titleEl) titleEl.innerText = title;
  if (linkEl) linkEl.href = w.link;
  if (counterEl) counterEl.innerHTML = `${w.id}<small class="opacity-55"> / ${totalStr}</small>`;

  const vid = document.getElementById('fs-video') as HTMLVideoElement | null;
  if (vid) {
    vid.src = w.video;
    vid.play().catch(() => {});
  }

  renderOdometer(document.getElementById('fs-odometer'), w.views);

  // Story segments
  const segsEl = document.getElementById('fs-segs');
  if (segsEl) {
    segsEl.style.gridTemplateColumns = `repeat(${worksData.length}, 1fr)`;
    segsEl.innerHTML = worksData.map((_, i) => {
      const cls = i < currentFeatured ? 'done' : (i === currentFeatured ? 'on' : '');
      return `<i class="${cls}"><b></b></i>`;
    }).join('');
  }

  // Thumbs rail
  const thumbsContainer = document.getElementById('fs-thumbs');
  if (thumbsContainer) {
    thumbsContainer.innerHTML = worksData.map((item, i) => {
      const isOn = i === currentFeatured;
      const itemTitle = localize(item.title, lang);
      return `
        <button class="v-fs__thumb v-fs__thumb--v ${isOn ? 'is-on' : ''}" 
                type="button" role="tab" aria-selected="${isOn}" 
                data-fs-idx="${i}" aria-label="${itemTitle}">
            <img src="${item.poster}" alt="${itemTitle}" loading="lazy">
            <span class="v-mono">${item.id}</span>
            <i class="v-fs__fill"></i>
        </button>
      `;
    }).join('');

    thumbsContainer.querySelectorAll<HTMLButtonElement>('[data-fs-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = parseInt(btn.dataset.fsIdx || '0', 10);
        setFeaturedWork(i);
      });
    });

    const activeThumb = thumbsContainer.children[currentFeatured] as HTMLElement | undefined;
    if (activeThumb) {
      const scrollTarget = activeThumb.offsetLeft - (thumbsContainer.clientWidth / 2) + (activeThumb.clientWidth / 2);
      thumbsContainer.scrollTo({ left: scrollTarget, behavior: 'smooth' });
    }
  }
}

export function stepFeatured(dir: number): void {
  setFeaturedWork(currentFeatured + dir);
}

export function pauseFeaturedAuto(paused: boolean): void {
  isHoverPaused = paused;
  lastFrameTime = performance.now();
}

function updateAutoPlayUI(): void {
  const dot = document.getElementById('fs-auto-dot');
  const label = document.getElementById('fs-auto-label');
  if (!dot || !label) return;
  if (isUserLockedPause) {
    dot.className = 'w-1.5 h-1.5 rounded-full bg-white/40';
    label.innerText = t('featured.autoPlayPaused', 'متوقف');
  } else {
    dot.className = 'w-1.5 h-1.5 rounded-full bg-[#ff7530]';
    label.innerText = t('featured.autoPlayOn', 'تلقائي');
  }
}

export function toggleFeaturedAutoLock(): void {
  isUserLockedPause = !isUserLockedPause;
  updateAutoPlayUI();
  if (!isUserLockedPause) {
    lastFrameTime = performance.now();
  }
}

function runFeaturedAutoLoop(now: number): void {
  if (!isHoverPaused && !isUserLockedPause && worksData.length > 0) {
    const dt = now - lastFrameTime;
    slideElapsed += dt;
    const progress = Math.min(1, slideElapsed / SLIDE_DURATION);

    const stage = document.getElementById('featured-stage');
    if (stage) {
      stage.style.setProperty('--seg-p', progress.toFixed(4));
      stage.style.setProperty('--thumb-p', progress.toFixed(4));
    }

    if (slideElapsed >= SLIDE_DURATION) {
      setFeaturedWork(currentFeatured + 1);
    }
  }
  lastFrameTime = now;
  requestAnimationFrame(runFeaturedAutoLoop);
}
