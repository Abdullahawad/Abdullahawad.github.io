import { type WorkItem, localize } from '../types';
import { getLang, t, onLanguageChange } from './theme';

let allWorks: WorkItem[] = [];
let currentFilter = 'all';

export function initGallery(works: WorkItem[]): void {
  allWorks = works;
  updateFilterCounts();
  filterGallery('all');

  onLanguageChange(() => {
    updateFilterCounts();
    filterGallery(currentFilter);
  });
}

function updateFilterCounts(): void {
  const verticalCount = allWorks.filter(w => w.type === 'vertical').length;
  const designCount = allWorks.filter(w => w.type === 'design').length;

  const setCount = (id: string, count: number) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(count);
  };
  setCount('count-all', allWorks.length);
  setCount('count-vertical', verticalCount);
  setCount('count-design', designCount);
  setCount('mega-count-vertical', verticalCount);
  setCount('mega-count-design', designCount);
}

export function filterGallery(type: string): void {
  currentFilter = type;
  document.querySelectorAll('.gal-tab').forEach(b => {
    b.classList.remove('bg-[#ff7530]', 'text-black');
    b.classList.add('opacity-75');
  });

  const activeBtn = document.getElementById(`gal-btn-${type}`);
  if (activeBtn) {
    activeBtn.classList.add('bg-[#ff7530]', 'text-black');
    activeBtn.classList.remove('opacity-75');
  }

  const lang = getLang();
  const previewLabel = t('gallery.cardPreview', 'معاينة');
  const viewsSuffix = t('gallery.cardViewsSuffix', 'ألف مشاهدة');

  const list = type === 'all' ? allWorks : allWorks.filter(w => w.type === type);
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  grid.innerHTML = list.map(w => {
    const title = localize(w.title, lang);
    const sub = localize(w.sub, lang);
    const aspect = w.aspect || '9:16';

    return `
      <a href="${w.link}" target="_blank" rel="noopener noreferrer" 
         class="js-gal-card group liquid-glass rounded-[22px] sm:rounded-[26px] overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 transition duration-300 border border-white/10 hover:border-[#ff7530]/60 shadow-xl">
          <div class="relative aspect-[9/14] sm:aspect-[9/13] bg-black overflow-hidden">
              <img src="${w.poster}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" alt="${title}" loading="lazy">
              <video muted loop playsinline preload="none" src="${w.video}" class="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition duration-300"></video>
              
              <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/30 pointer-events-none"></div>

              <div class="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between text-[9px] sm:text-[10px] v-mono z-10">
                  <span class="px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-emerald-400 flex items-center gap-1 border border-white/10">
                      <i class="w-1.5 h-1.5 rounded-full bg-emerald-400"></i>
                      <span>${previewLabel}</span>
                  </span>
                  <span class="px-1.5 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-white/90 border border-white/10">${aspect}</span>
              </div>

              <div class="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between z-10">
                  <span class="px-2 py-0.5 rounded-full bg-[#ff7530]/95 text-black v-mono text-[9.5px] sm:text-[10px] font-black shadow-md">
                      ▶ ${w.views}K
                  </span>
                  <span class="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-white group-hover:bg-[#ff7530] group-hover:text-black flex items-center justify-center text-xs transition">
                      ↗
                  </span>
              </div>
          </div>

          <div class="p-3 sm:p-4 bg-[#1c1c1c]/80">
              <h3 class="font-black text-xs sm:text-sm line-clamp-1 group-hover:text-[#ff7530] transition">${title}</h3>
              <p class="text-[10.5px] sm:text-xs opacity-60 mt-0.5 line-clamp-1">${sub}</p>
              <div class="hidden sm:flex items-center justify-between mt-3 pt-2.5 border-t border-white/10 text-xs v-mono">
                  <span class="text-[#ff7530] font-bold">▶ ${w.views} ${viewsSuffix}</span>
                  <span class="v-vu scale-75 origin-left"><i class="on" style="--k:1"></i><i class="on" style="--k:2"></i><i class="on" style="--k:3"></i><i class="on peak" style="--k:4"></i></span>
              </div>
          </div>
      </a>
    `;
  }).join('');

  grid.querySelectorAll<HTMLAnchorElement>('.js-gal-card').forEach(card => {
    const vid = card.querySelector('video');
    if (!vid) return;
    card.addEventListener('mouseenter', () => {
      vid.play().catch(() => {});
    });
    card.addEventListener('mouseleave', () => {
      vid.pause();
      vid.currentTime = 0;
    });
  });
}
