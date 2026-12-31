import './navigation';
import {
  CLAUDE_COMMANDS_DATA,
  CLAUDE_COMMAND_CATEGORIES,
  ClaudeCommandCategory,
  ClaudeCommandItem
} from './data/claude-commands';

class ClaudeCommandsApp {
  private activeCategory: ClaudeCommandCategory = 'all';
  private searchQuery: string = '';
  private isLightMode: boolean = true;

  private categoryContainer = document.getElementById('category-pills') as HTMLElement | null;
  private commandsGrid = document.getElementById('claude-commands-grid') as HTMLElement | null;
  private searchInput = document.getElementById('search-input') as HTMLInputElement | null;
  private resultsCount = document.getElementById('results-count') as HTMLElement | null;
  private themeToggleBtn = document.getElementById('theme-toggle-btn') as HTMLButtonElement | null;
  private backToTopBtn = document.getElementById('back-to-top') as HTMLButtonElement | null;

  constructor() {
    this.initTheme();
    this.setupEventListeners();
    this.renderCategoryPills();
    this.renderCards();
  }

  private initTheme(): void {
    const savedTheme = localStorage.getItem('guia-theme');
    this.isLightMode = savedTheme !== 'dark';
      document.documentElement.setAttribute('data-theme', this.isLightMode ? 'light' : 'dark');
    this.updateThemeButton();
  }

  private toggleTheme(): void {
    this.isLightMode = !this.isLightMode;
    const theme = this.isLightMode ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('guia-theme', theme);
    this.updateThemeButton();
  }

  private updateThemeButton(): void {
    if (!this.themeToggleBtn) return;
    this.themeToggleBtn.innerHTML = this.isLightMode
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
    this.themeToggleBtn.title = this.isLightMode ? 'Alternar para Modo Escuro' : 'Alternar para Modo Claro';
  }

  private setupEventListeners(): void {
    this.themeToggleBtn?.addEventListener('click', () => this.toggleTheme());

    this.searchInput?.addEventListener('input', (e) => {
      this.searchQuery = (e.target as HTMLInputElement).value.trim().toLowerCase();
      this.renderCards();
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

  private renderCategoryPills(): void {
    if (!this.categoryContainer) return;

    this.categoryContainer.innerHTML = '';

    CLAUDE_COMMAND_CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `category-pill ${this.activeCategory === cat.id ? 'is-active' : ''}`;

      const count =
        cat.id === 'all'
          ? CLAUDE_COMMANDS_DATA.length
          : CLAUDE_COMMANDS_DATA.filter((item) => item.category === cat.id).length;

      btn.innerHTML = `
        ${cat.iconSvg}
        <span>${cat.label}</span>
        <span class="category-pill-count">${count}</span>
      `;
      btn.title = cat.description;

      btn.addEventListener('click', () => {
        this.activeCategory = cat.id;
        this.renderCategoryPills();
        this.renderCards();
      });

      this.categoryContainer?.appendChild(btn);
    });
  }

  private renderCards(): void {
    if (!this.commandsGrid) return;

    const filtered = CLAUDE_COMMANDS_DATA.filter((item: ClaudeCommandItem) => {
      const matchCat = this.activeCategory === 'all' || item.category === this.activeCategory;
      if (!matchCat) return false;

      if (!this.searchQuery) return true;

      const q = this.searchQuery;
      return (
        item.command.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        (item.badge?.toLowerCase().includes(q) ?? false) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });

    if (this.resultsCount) {
      const total = CLAUDE_COMMANDS_DATA.length;
      const shown = filtered.length;
      this.resultsCount.textContent =
        shown === total
          ? `Exibindo todos os ${total} comandos`
          : `Exibindo ${shown} de ${total} comandos`;
    }

    this.commandsGrid.innerHTML = '';

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'claude-empty-state';
      empty.innerHTML = `
        <h3>Nenhum comando encontrado</h3>
        <p>Tente buscar por outro termo (ex: <code>review</code>, <code>caveman</code>, <code>maestro</code>, <code>pdf</code>) ou limpe o filtro.</p>
      `;
      this.commandsGrid.appendChild(empty);
      return;
    }

    filtered.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'claude-cmd-card';

      const header = document.createElement('div');
      header.className = 'claude-cmd-header';

      const codeWrap = document.createElement('div');
      codeWrap.className = 'claude-cmd-code-wrap';

      const codeEl = document.createElement('code');
      codeEl.className = 'claude-cmd-code';
      codeEl.textContent = item.command;
      codeWrap.appendChild(codeEl);

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'claude-cmd-copy-btn';
      copyBtn.setAttribute('aria-label', `Copiar comando ${item.copyText}`);
      copyBtn.innerHTML = `
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
        </svg>
        <span>Copiar</span>
      `;

      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(item.copyText);
          copyBtn.classList.add('is-copied');
          const label = copyBtn.querySelector('span');
          if (label) {
            label.textContent = 'Copiado! ✓';
            window.setTimeout(() => {
              label.textContent = 'Copiar';
              copyBtn.classList.remove('is-copied');
            }, 1500);
          }
        } catch (err) {
          console.warn('Erro ao copiar comando', err);
        }
      });

      header.appendChild(codeWrap);
      header.appendChild(copyBtn);

      const meta = document.createElement('div');
      meta.className = 'claude-cmd-meta';

      const catBadge = document.createElement('span');
      catBadge.className = 'claude-cmd-category-badge';
      catBadge.textContent = item.categoryLabel;
      meta.appendChild(catBadge);

      if (item.badge) {
        const flagBadge = document.createElement('span');
        flagBadge.className = 'claude-cmd-flag-badge';
        flagBadge.textContent = item.badge;
        meta.appendChild(flagBadge);
      }

      const desc = document.createElement('p');
      desc.className = 'claude-cmd-desc';
      desc.textContent = item.description;

      const tagsRow = document.createElement('div');
      tagsRow.className = 'claude-cmd-tags';
      item.tags.forEach((tag) => {
        const tagEl = document.createElement('span');
        tagEl.className = 'claude-cmd-tag';
        tagEl.textContent = tag;
        tagsRow.appendChild(tagEl);
      });

      card.appendChild(header);
      card.appendChild(meta);
      card.appendChild(desc);
      card.appendChild(tagsRow);

      this.commandsGrid?.appendChild(card);
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new ClaudeCommandsApp();
});
