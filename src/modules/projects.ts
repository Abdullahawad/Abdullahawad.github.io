import { type ProjectItem, localize, localizeArray } from '../types';
import { getLang, t, onLanguageChange } from './theme';

let allProjects: ProjectItem[] = [];
let currentFilter = 'all';
let activeProjectId: string | null = null;

function getStatusBadgeClass(key: string): string {
  switch (key) {
    case 'delivered':
      return 'status-badge--delivered';
    case 'pilot':
      return 'status-badge--pilot';
    case 'advanced':
    case 'milestone':
      return 'status-badge--advanced';
    default:
      return 'status-badge--concept';
  }
}

export function initProjects(projects: ProjectItem[]): void {
  allProjects = projects;
  updateFilterCounts();
  filterProjects('all');
  renderPrintCaseStudies();

  window.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Escape' && activeProjectId) {
      closeProjectModal();
    }
  });

  onLanguageChange(() => {
    updateFilterCounts();
    filterProjects(currentFilter);
    renderPrintCaseStudies();
    if (activeProjectId) {
      openProjectModal(activeProjectId);
    }
  });
}

function updateFilterCounts(): void {
  const counts: Record<string, number> = {
    all: allProjects.length,
    platform: allProjects.filter(p => p.category === 'platform').length,
    mobile: allProjects.filter(p => p.category === 'mobile').length,
    ai: allProjects.filter(p => p.category === 'ai').length,
    extension: allProjects.filter(p => p.category === 'extension').length,
    concept: allProjects.filter(p => p.category === 'concept').length
  };

  Object.entries(counts).forEach(([k, val]) => {
    const el = document.getElementById(`pcount-${k}`);
    if (el) el.textContent = String(val);
  });

  const totalEl = document.getElementById('gallery-total-views');
  if (totalEl) totalEl.textContent = `${allProjects.length}`;
}

export function filterProjects(category: string): void {
  currentFilter = category;
  document.querySelectorAll<HTMLButtonElement>('.proj-tab').forEach(btn => {
    const isActive = btn.dataset.pcat === category;
    btn.classList.toggle('is-active', isActive);
  });

  const lang = getLang();
  const list = category === 'all' ? allProjects : allProjects.filter(p => p.category === category);
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  const openLabel = t('gallery.cardOpenBtn', 'عرض دراسة الحالة');
  const problemLabel = t('gallery.problemLabel', 'المشكلة');

  grid.innerHTML = list.map(p => {
    const title = localize(p.title, lang);
    const subtitle = localize(p.subtitle, lang);
    const statusLabel = localize(p.status.label, lang);
    const problem = localize(p.problem, lang);
    const badgeCls = getStatusBadgeClass(p.status.key);

    const stackHtml = p.stack.slice(0, 4).map(tech => `<span class="tech-tag">${tech}</span>`).join('');
    const extraCount = p.stack.length > 4 ? `<span class="tech-tag tech-tag--more">+${p.stack.length - 4}</span>` : '';

    return `
      <article class="project-card liquid-glass" data-project-id="${p.id}" tabindex="0" role="button" aria-label="${title}">
        <div class="project-card__top">
          <span class="v-mono text-xs font-bold opacity-60">${p.code}</span>
          <span class="status-badge ${badgeCls}">${statusLabel}</span>
        </div>

        <div class="project-card__body">
          <h3 class="project-card__title">${title}</h3>
          <p class="project-card__subtitle">${subtitle}</p>

          <p class="project-card__problem">
            <strong>${problemLabel}:</strong> ${problem}
          </p>

          <div class="project-card__stack">
            ${stackHtml}${extraCount}
          </div>
        </div>

        <div class="project-card__foot">
          <span class="project-card__cta">
            <span>${openLabel}</span>
            <svg class="w-4 h-4 flip-rtl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
          </span>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll<HTMLElement>('[data-project-id]').forEach(card => {
    const open = () => {
      const id = card.dataset.projectId;
      if (id) openProjectModal(id);
    };
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

export function openProjectModal(id: string): void {
  const project = allProjects.find(p => p.id === id);
  const modal = document.getElementById('case-study-modal');
  const content = document.getElementById('case-study-content');
  if (!project || !modal || !content) return;

  activeProjectId = id;
  const lang = getLang();
  const title = localize(project.title, lang);
  const subtitle = localize(project.subtitle, lang);
  const statusLabel = localize(project.status.label, lang);
  const role = localize(project.role, lang);
  const problem = localize(project.problem, lang);
  const solution = localize(project.solution, lang);
  const nextEvidence = localizeArray(project.nextEvidence, lang);
  const badgeCls = getStatusBadgeClass(project.status.key);

  const stackHtml = project.stack.map(tech => `<span class="tech-tag tech-tag--lg">${tech}</span>`).join('');

  const achievementsHtml = project.achievements.map(a => {
    const text = localize(a.text, lang);
    const pillCls = a.verified ? 'ach-badge--ok' : 'ach-badge--pending';
    const pillText = a.verified
      ? t('gallery.verifiedTag', 'موثّق')
      : t('gallery.pendingTag', 'قيد التوثيق / مؤجّل');
    return `
      <li class="cs-ach-item">
        <span class="ach-badge ${pillCls}">${pillText}</span>
        <span>${text}</span>
      </li>
    `;
  }).join('');

  const evidenceHtml = nextEvidence.length > 0
    ? `
      <div class="cs-block cs-block--warn">
        <h4>${t('gallery.nextEvidenceLabel', 'أدلة يُنصح بإضافتها قبل الإرسال النهائي')}</h4>
        <ul class="cs-list">
          ${nextEvidence.map(item => `<li>${item}</li>`).join('')}
        </ul>
      </div>
    `
    : '';

  const links = [
    project.links?.demo ? `<a href="${project.links.demo}" target="_blank" rel="noopener noreferrer" class="cs-link-btn cs-link-btn--primary">Demo ↗</a>` : '',
    project.links?.repo ? `<a href="${project.links.repo}" target="_blank" rel="noopener noreferrer" class="cs-link-btn">GitHub ↗</a>` : '',
    project.links?.external ? `<a href="${project.links.external}" target="_blank" rel="noopener noreferrer" class="cs-link-btn">Link ↗</a>` : ''
  ].filter(Boolean).join('');

  content.innerHTML = `
    <div class="cs-header">
      <div class="flex flex-wrap items-center gap-2 mb-2">
        <span class="v-mono text-xs font-bold opacity-60">CASE STUDY ${project.code}</span>
        <span class="status-badge ${badgeCls}">${statusLabel}</span>
      </div>
      <h2 class="text-2xl sm:text-3xl font-black">${title}</h2>
      <p class="text-sm opacity-75 mt-1">${subtitle}</p>
    </div>

    <div class="cs-grid">
      <div class="cs-block">
        <h4>${t('gallery.roleLabel', 'الدور')}</h4>
        <p>${role}</p>
      </div>
      <div class="cs-block">
        <h4>${t('gallery.problemLabel', 'المشكلة')}</h4>
        <p>${problem}</p>
      </div>
    </div>

    <div class="cs-block">
      <h4>${t('gallery.solutionLabel', 'الحل الهندسي')}</h4>
      <p>${solution}</p>
    </div>

    <div class="cs-block">
      <h4>${t('gallery.stackLabel', 'التقنيات المستخدمة')}</h4>
      <div class="flex flex-wrap gap-2 mt-2">${stackHtml}</div>
    </div>

    <div class="cs-block">
      <h4>${t('gallery.achievementsLabel', 'الإنجازات المثبتة وما قيد التوثيق')}</h4>
      <ul class="space-y-2 mt-2">${achievementsHtml}</ul>
    </div>

    ${evidenceHtml}

    ${links ? `<div class="flex flex-wrap gap-2 pt-3 border-t border-white/10">${links}</div>` : ''}
  `;

  modal.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

export function closeProjectModal(): void {
  activeProjectId = null;
  const modal = document.getElementById('case-study-modal');
  modal?.classList.remove('is-open');
  document.body.style.overflow = '';
}

function renderPrintCaseStudies(): void {
  const container = document.getElementById('print-case-studies');
  if (!container) return;
  const lang = getLang();

  container.innerHTML = allProjects.map(p => `
    <div class="print-cs-card">
      <div class="print-cs-head">
        <h3>${p.code}. ${localize(p.title, lang)} — <span>${localize(p.subtitle, lang)}</span></h3>
        <small>${localize(p.status.label, lang)}</small>
      </div>
      <p><strong>${t('gallery.roleLabel', 'الدور')}:</strong> ${localize(p.role, lang)}</p>
      <p><strong>${t('gallery.problemLabel', 'المشكلة')}:</strong> ${localize(p.problem, lang)}</p>
      <p><strong>${t('gallery.solutionLabel', 'الحل الهندسي')}:</strong> ${localize(p.solution, lang)}</p>
      <p><strong>${t('gallery.stackLabel', 'التقنيات المستخدمة')}:</strong> ${p.stack.join(' · ')}</p>
      <ul>
        ${p.achievements.map(a => `<li>[${a.verified ? t('gallery.verifiedTag', 'موثّق') : t('gallery.pendingTag', 'قيد التوثيق')}] ${localize(a.text, lang)}</li>`).join('')}
      </ul>
    </div>
  `).join('');
}

export function openProjectByIndex(idx: number): void {
  const p = allProjects[idx];
  if (p) openProjectModal(p.id);
}
