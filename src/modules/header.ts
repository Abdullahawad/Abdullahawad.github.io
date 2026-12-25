export function initHeader(): void {
  const headerBar = document.getElementById('header-bar');
  if (headerBar) {
    headerBar.addEventListener('mousemove', (e: MouseEvent) => {
      const rect = headerBar.getBoundingClientRect();
      headerBar.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      headerBar.style.setProperty('--my', `${e.clientY - rect.top}px`);
      headerBar.style.setProperty('--spec-o', '1');
    });
    headerBar.addEventListener('mouseleave', () => {
      headerBar.style.setProperty('--spec-o', '0');
    });
  }

  const navItems = document.querySelectorAll<HTMLElement>('#nav-list .site-header__item');
  const navLens = document.getElementById('nav-lens');
  const navRule = document.getElementById('nav-rule');
  const mainNav = document.getElementById('main-nav');

  if (mainNav && navLens && navRule) {
    navItems.forEach((item) => {
      item.addEventListener('mouseenter', () => {
        const navRect = mainNav.getBoundingClientRect();
        const itemRect = item.getBoundingClientRect();
        const offsetRight = navRect.right - itemRect.right;
        navLens.style.width = `${itemRect.width}px`;
        navLens.style.opacity = '1';
        navLens.style.transform = `translate3d(${-offsetRight}px, 0, 0)`;

        navRule.style.width = `${itemRect.width * 0.6}px`;
        navRule.style.transform = `translate3d(${-(offsetRight + itemRect.width * 0.2)}px, 0, 0)`;
      });
    });

    mainNav.addEventListener('mouseleave', () => {
      navLens.style.opacity = '0';
    });
  }

  // Hero Mouse 3D Depth Parallax
  const hero = document.getElementById('home');
  if (hero) {
    hero.addEventListener('mousemove', (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      hero.style.setProperty('--depth-x', x.toFixed(3));
      hero.style.setProperty('--depth-y', y.toFixed(3));
    });
  }

  // Mobile Bottom Dock Smart Link Handling & ScrollSpy
  const mobileLinks = document.querySelectorAll<HTMLAnchorElement>('#mobile-bottom-nav [data-mnav]');
  mobileLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      closeMobileMenu();
      const key = link.dataset.mnav;
      if (key === 'home') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setActiveNavSection('home');
      } else if (key) {
        setActiveNavSection(key);
      }
    });
  });

  // Brand logo click scrolls to top smoothly on mobile & desktop
  document.querySelector('.site-header__brand')?.addEventListener('click', (e) => {
    if (window.innerWidth < 960) {
      e.preventDefault();
      closeMobileMenu();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  // Scroll Progress Bar, Running Timecode (TC 00:MM:SS:FF), Process Playhead & Mobile ScrollSpy
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, scrollTop / maxScroll));

    const progFill = document.getElementById('header-progress-fill');
    if (progFill) progFill.style.setProperty('--p', p.toFixed(4));

    const totalFrames = Math.floor(p * 5400);
    const mm = String(Math.floor(totalFrames / 1800)).padStart(2, '0');
    const ss = String(Math.floor((totalFrames % 1800) / 30)).padStart(2, '0');
    const ff = String(totalFrames % 30).padStart(2, '0');
    const tc = `00:${mm}:${ss}:${ff}`;

    const headerTc = document.getElementById('header-tc');
    if (headerTc) headerTc.innerText = tc;

    const procSec = document.getElementById('home-process');
    if (procSec) {
      const rect = procSec.getBoundingClientRect();
      const procP = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight + rect.height * 0.5)));
      const procTrack = document.getElementById('process-track');
      const procTc = document.getElementById('process-tc');
      if (procTrack) procTrack.style.setProperty('--p', procP.toFixed(4));
      if (procTc) procTc.innerText = tc;
    }

    updateScrollSpy(scrollTop);
  }, { passive: true });
}

function setActiveNavSection(activeKey: string): void {
  // Update Mobile Bottom Dock
  document.querySelectorAll<HTMLElement>('#mobile-bottom-nav [data-mnav]').forEach(el => {
    el.classList.toggle('is-active', el.dataset.mnav === activeKey);
  });
  // Update Desktop Nav
  document.querySelectorAll<HTMLElement>('#nav-list .site-header__item[data-nav]').forEach(el => {
    el.classList.toggle('is-current', el.dataset.nav === activeKey);
  });
}

function updateScrollSpy(scrollTop: number): void {
  if (scrollTop < 260) {
    setActiveNavSection('home');
    return;
  }

  const sections: Array<{ key: string; ids: string[] }> = [
    { key: 'contact', ids: ['contact'] },
    { key: 'about', ids: ['about'] },
    { key: 'services', ids: ['services'] },
    { key: 'work', ids: ['work', 'home-work'] }
  ];

  const triggerY = window.innerHeight * 0.42;
  for (const sec of sections) {
    for (const id of sec.ids) {
      const el = document.getElementById(id);
      if (!el || el.style.display === 'none') continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerY && rect.bottom >= 120) {
        setActiveNavSection(sec.key);
        return;
      }
    }
  }
}

export function toggleMobileMenu(): void {
  const menu = document.getElementById('mobile-quick-menu');
  const btn = document.getElementById('mobile-menu-btn');
  if (!menu) return;
  const isOpen = menu.classList.toggle('is-active');
  if (btn) btn.setAttribute('aria-expanded', String(isOpen));
}

export function closeMobileMenu(): void {
  const menu = document.getElementById('mobile-quick-menu');
  const btn = document.getElementById('mobile-menu-btn');
  menu?.classList.remove('is-active');
  btn?.setAttribute('aria-expanded', 'false');
}

export function toggleHeaderPane(pane: 'work' | 'services'): void {
  const menu = document.getElementById('header-mega-menu');
  const workPane = document.getElementById('pane-work');
  const srvPane = document.getElementById('pane-services');
  const targetPane = document.getElementById(`pane-${pane}`);
  if (!menu || !workPane || !srvPane || !targetPane) return;

  const isAlreadyOpen = menu.classList.contains('is-active') && !targetPane.classList.contains('hidden');

  workPane.classList.add('hidden');
  srvPane.classList.add('hidden');
  document.getElementById('nav-item-work')?.classList.remove('is-open');
  document.getElementById('nav-item-services')?.classList.remove('is-open');

  if (isAlreadyOpen) {
    menu.classList.remove('is-active');
  } else {
    menu.classList.add('is-active');
    targetPane.classList.remove('hidden');
    if (pane === 'work') targetPane.classList.add('grid');
    document.getElementById(`nav-item-${pane}`)?.classList.add('is-open');
  }
}

export function closeHeaderPanes(): void {
  document.getElementById('header-mega-menu')?.classList.remove('is-active');
  document.getElementById('nav-item-work')?.classList.remove('is-open');
  document.getElementById('nav-item-services')?.classList.remove('is-open');
}
