import './navigation';
import {
  APPLE_DESIGN_REPOS,
  APPLE_FILTER_PILLS,
  APPLE_SKILLS_CATALOG,
  type AppleDesignRepo,
  type AppleSkillFilter,
  type AppleSkillItem
} from './data/apple-design';

interface AppleDesignState {
  readonly activeFilter: AppleSkillFilter;
  readonly searchQuery: string;
  readonly isLightMode: boolean;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function countSkillsForFilter(filter: AppleSkillFilter): number {
  if (filter === 'all') return APPLE_SKILLS_CATALOG.length;
  if (filter === 'apple-hig-skills' || filter === 'emilkowalski-skills') {
    return APPLE_SKILLS_CATALOG.filter((skill) => skill.repoId === filter).length;
  }
  return APPLE_SKILLS_CATALOG.filter((skill) => skill.focus === filter).length;
}

function matchesSkillFilter(skill: AppleSkillItem, filter: AppleSkillFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'apple-hig-skills' || filter === 'emilkowalski-skills') {
    return skill.repoId === filter;
  }
  return skill.focus === filter;
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  }
}

function wireCopyButtons(container: ParentNode): void {
  container.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy') ?? '';
      if (!value) return;
      const copied = await copyText(value);
      if (!copied) return;
      const labelEl = btn.querySelector('span');
      const original = labelEl?.textContent ?? 'Copiar';
      btn.classList.add('is-copied');
      if (labelEl) labelEl.textContent = 'Copiado!';
      window.setTimeout(() => {
        btn.classList.remove('is-copied');
        if (labelEl) labelEl.textContent = original;
      }, 1800);
    });
  });
}

class AppleDesignApp {
  private state: AppleDesignState = {
    activeFilter: 'all',
    searchQuery: '',
    isLightMode: false
  };

  private reposGrid = document.getElementById('apple-repos-grid') as HTMLElement;
  private categoryContainer = document.getElementById('category-pills') as HTMLElement;
  private skillsGrid = document.getElementById('apple-skills-grid') as HTMLElement;
  private searchInput = document.getElementById('search-input') as HTMLInputElement;
  private resultsCount = document.getElementById('results-count') as HTMLElement;
  private themeToggleBtn = document.getElementById('theme-toggle-btn') as HTMLButtonElement;
  private backToTopBtn = document.getElementById('back-to-top') as HTMLButtonElement;

  constructor() {
    this.initTheme();
    this.setupEventListeners();
    this.renderRepos();
    this.renderFilterPills();
    this.renderSkills();
  }

  private initTheme(): void {
    const savedTheme = localStorage.getItem('guia-theme');
    if (savedTheme === 'light') {
      this.state = { ...this.state, isLightMode: true };
      document.documentElement.setAttribute('data-theme', 'light');
    }
    this.updateThemeButton();
  }

  private toggleTheme(): void {
    const nextLight = !this.state.isLightMode;
    this.state = { ...this.state, isLightMode: nextLight };
    const theme = nextLight ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('guia-theme', theme);
    this.updateThemeButton();
  }

  private updateThemeButton(): void {
    if (!this.themeToggleBtn) return;
    this.themeToggleBtn.innerHTML = this.state.isLightMode
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
    this.themeToggleBtn.title = this.state.isLightMode
      ? 'Alternar para Modo Escuro'
      : 'Alternar para Modo Claro';
  }

  private setupEventListeners(): void {
    this.themeToggleBtn?.addEventListener('click', () => this.toggleTheme());

    this.searchInput?.addEventListener('input', (e) => {
      const value = (e.target as HTMLInputElement).value.trim().toLowerCase();
      this.state = { ...this.state, searchQuery: value };
      this.renderSkills();
    });

    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        this.backToTopBtn?.classList.add('is-visible');
      } else {
        this.backToTopBtn?.classList.remove('is-visible');
      }
    });

    this.backToTopBtn?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  private renderRepos(): void {
    if (!this.reposGrid) return;
    this.reposGrid.innerHTML = '';

    APPLE_DESIGN_REPOS.forEach((repo: AppleDesignRepo) => {
      const card = document.createElement('article');
      card.className = 'apple-repo-card';
      card.id = `repo-${repo.id}`;

      const highlightsHtml = repo.highlights
        .map(
          (item) => `
          <div class="apple-highlight-row">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            <span>${escapeHtml(item)}</span>
          </div>
        `
        )
        .join('');

      const commandsHtml = repo.commands
        .map(
          (cmd) => `
          <div class="apple-command-box">
            <div class="apple-command-top">
              <span class="apple-command-label">${escapeHtml(cmd.label)}</span>
              <button
                type="button"
                class="apple-copy-btn"
                data-copy="${escapeHtml(cmd.command)}"
                title="Copiar comando"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <rect x="9" y="9" width="13" height="13" rx="2"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
                <span>Copiar</span>
              </button>
            </div>
            <code class="apple-command-code">${escapeHtml(cmd.command)}</code>
            <span class="apple-command-note">${escapeHtml(cmd.note)}</span>
          </div>
        `
        )
        .join('');

      const tagsHtml = repo.tags
        .map(
          (tag) =>
            `<button type="button" class="site-tag-pill" data-tag="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`
        )
        .join('');

      card.innerHTML = `
        <header class="apple-repo-header">
          <div class="apple-repo-title-group">
            <div class="apple-repo-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                ${repo.iconSvg}
              </svg>
            </div>
            <div>
              <h2 class="apple-repo-name">${escapeHtml(repo.shortName)}</h2>
              <div class="apple-repo-slug">${escapeHtml(repo.name)}</div>
            </div>
          </div>

          <a
            href="${escapeHtml(repo.url)}"
            target="_blank"
            rel="noopener noreferrer"
            class="apple-repo-link"
            title="Abrir ${escapeHtml(repo.name)} no GitHub (nova aba)"
          >
            <span>GitHub</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
              <polyline points="15 3 21 3 21 9"></polyline>
              <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
          </a>
        </header>

        <div class="apple-repo-badges">
          <span class="apple-repo-badge">${escapeHtml(repo.badge)}</span>
          <span class="apple-repo-count">${repo.skillsCount} skills incluídas</span>
        </div>

        <p class="apple-repo-concept">${escapeHtml(repo.concept)}</p>

        <div class="apple-repo-why">
          <strong>Por que importa:</strong> ${escapeHtml(repo.whyItMatters)}
        </div>

        <div class="apple-repo-highlights">
          <span class="apple-repo-section-label">O que entrega na prática</span>
          ${highlightsHtml}
        </div>

        <div class="apple-commands-list">
          <span class="apple-repo-section-label">Instalação &amp; Uso Rápido</span>
          ${commandsHtml}
        </div>

        <div class="apple-memo-grid">
          <div class="apple-pitfall-box">
            <strong>Armadilha Comum</strong>
            ${escapeHtml(repo.pitfall)}
          </div>
          <div class="apple-mnemonic-box">
            <strong>Mnemônico</strong>
            ${escapeHtml(repo.mnemonic)}
          </div>
        </div>

        <div class="apple-tags-row">
          ${tagsHtml}
        </div>
      `;

      wireCopyButtons(card);

      card.querySelectorAll<HTMLButtonElement>('.site-tag-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          const clean = (btn.getAttribute('data-tag') ?? '').replace('#', '').toLowerCase();
          this.state = { ...this.state, activeFilter: 'all', searchQuery: clean };
          if (this.searchInput) {
            this.searchInput.value = clean;
            this.searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
          this.renderFilterPills();
          this.renderSkills();
        });
      });

      this.reposGrid.appendChild(card);
    });
  }

  private renderFilterPills(): void {
    if (!this.categoryContainer) return;
    this.categoryContainer.innerHTML = '';

    APPLE_FILTER_PILLS.forEach((pill) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `category-pill ${this.state.activeFilter === pill.id ? 'is-active' : ''}`;
      btn.title = pill.description;
      btn.innerHTML = `
        <span>${escapeHtml(pill.label)}</span>
        <span class="category-pill-count">${countSkillsForFilter(pill.id)}</span>
      `;

      btn.addEventListener('click', () => {
        this.state = { ...this.state, activeFilter: pill.id };
        this.renderFilterPills();
        this.renderSkills();
      });

      this.categoryContainer.appendChild(btn);
    });
  }

  private renderSkills(): void {
    if (!this.skillsGrid) return;

    const query = this.state.searchQuery;
    const filtered = APPLE_SKILLS_CATALOG.filter((skill) => {
      if (!matchesSkillFilter(skill, this.state.activeFilter)) return false;
      if (!query) return true;
      return (
        skill.name.toLowerCase().includes(query) ||
        skill.summary.toLowerCase().includes(query) ||
        skill.whenToUse.toLowerCase().includes(query) ||
        skill.repoId.toLowerCase().includes(query)
      );
    });

    if (this.resultsCount) {
      this.resultsCount.textContent = `Exibindo ${filtered.length} de ${APPLE_SKILLS_CATALOG.length} skills dos 2 repositórios`;
    }

    if (filtered.length === 0) {
      this.skillsGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--text-muted); background: var(--bg-surface); border-radius: var(--radius-lg); border: 1px dashed var(--border-medium);">
          <h3 style="font-size: 1.05rem; color: var(--text-primary); margin-bottom: 0.45rem;">Nenhuma skill encontrada</h3>
          <p style="font-size: 0.85rem; margin-bottom: 1rem;">Tente pesquisar por "hig", "spring", "mobile", "break-ui" ou limpe os filtros.</p>
          <button type="button" id="btn-clear-apple-search" class="apple-copy-btn">Limpar filtros</button>
        </div>
      `;

      document.getElementById('btn-clear-apple-search')?.addEventListener('click', () => {
        this.state = { ...this.state, activeFilter: 'all', searchQuery: '' };
        if (this.searchInput) this.searchInput.value = '';
        this.renderFilterPills();
        this.renderSkills();
      });
      return;
    }

    this.skillsGrid.innerHTML = '';

    filtered.forEach((skill) => {
      const card = document.createElement('article');
      const isHig = skill.repoId === 'apple-hig-skills';
      const detailUrl = `./apple-hig-skill.html?skill=${encodeURIComponent(skill.name)}`;
      card.className = `apple-skill-card ${isHig ? 'is-clickable' : ''}`;

      const repoLabel = isHig ? 'apple-hig-skills' : 'emilkowalski/skills';
      const promptSnippet = `Use a skill ${skill.name}`;

      card.innerHTML = `
        <div class="apple-skill-top">
          <code class="apple-skill-name">${escapeHtml(skill.name)}</code>
          <span class="apple-skill-repo-pill ${isHig ? 'is-hig' : 'is-emil'}">${repoLabel}</span>
        </div>
        <p class="apple-skill-summary">${escapeHtml(skill.summary)}</p>
        <div class="apple-skill-when">
          <strong>Quando chamar:</strong> ${escapeHtml(skill.whenToUse)}
        </div>
        <div class="apple-skill-footer">
          ${
            isHig
              ? `<a href="${detailUrl}" class="apple-skill-open-link">Ver exemplo &amp; código →</a>`
              : '<span></span>'
          }
          <button
            type="button"
            class="apple-copy-btn"
            data-copy="${escapeHtml(promptSnippet)}"
            title="Copiar comando de ativação da skill"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <rect x="9" y="9" width="13" height="13" rx="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <span>Copiar prompt</span>
          </button>
        </div>
      `;

      wireCopyButtons(card);

      if (isHig) {
        card.addEventListener('click', (e) => {
          const target = e.target as HTMLElement | null;
          if (target?.closest('button, a')) return;
          window.location.href = detailUrl;
        });
      }

      this.skillsGrid.appendChild(card);
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new AppleDesignApp();
});
