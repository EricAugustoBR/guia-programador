/**
 * Gerenciador de navegação lateral fixa à esquerda (App Shell Sidebar)
 * - Renderização centralizada das 4 seções e 13 guias do projeto
 * - Modo expandido (264px) e recolhido / mini-rail (68px) com persistência em localStorage
 * - Busca rápida de guias na sidebar e seções colapsáveis (accordion)
 * - Drawer deslizante responsivo para mobile (< 992px) com barra superior minimalista
 * - Integração transparente com #theme-toggle-btn usado por todas as páginas
 */

import { initAppleSegmentedControls } from './apple-enhancements';

export interface NavItem {
  readonly file: string;
  readonly href: string;
  readonly title: string;
  readonly description: string;
  readonly iconSvg: string;
}

export interface NavSection {
  readonly id: 'ui' | 'arch' | 'sec' | 'claude';
  readonly label: string;
  readonly dotClass: string;
  readonly items: readonly NavItem[];
}

interface SidebarState {
  readonly collapsed: boolean;
  readonly mobileOpen: boolean;
  readonly filterQuery: string;
  readonly openSections: ReadonlySet<string>;
  readonly spotlightOpen: boolean;
  readonly spotlightQuery: string;
  readonly spotlightIndex: number;
}

interface FlatNavItem extends NavItem {
  readonly sectionLabel: string;
}

const STORAGE_KEY_COLLAPSED = 'guia-sidebar-collapsed';
const STORAGE_KEY_SECTIONS = 'guia-sidebar-open-sections';

const NAV_SECTIONS: readonly NavSection[] = [
  {
    id: 'ui',
    label: 'Interface & UI',
    dotClass: 'sidebar-dot-ui',
    items: [
      {
        file: 'index.html',
        href: './index.html',
        title: 'Controles UI/UX',
        description: 'Botões, inputs, modais e acessibilidade nativa',
        iconSvg:
          '<rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect>'
      },
      {
        file: 'controles-css.html',
        href: './controles-css.html',
        title: 'Controles CSS',
        description: 'Bordas, curvaturas, sombras e efeitos de superfície',
        iconSvg:
          '<path d="M12 20V10"></path><path d="M18 20V4"></path><path d="M6 20v-4"></path>'
      },
      {
        file: 'grids-tables.html',
        href: './grids-tables.html',
        title: 'Grids & Tabelas',
        description: 'CSS Grid responsivo, flexbox e data-tables',
        iconSvg:
          '<line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line>'
      },
      {
        file: 'anatomia.html',
        href: './anatomia.html',
        title: 'Anatomia & Técnicas',
        description: 'Box model, stacking contexts e renderização',
        iconSvg:
          '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>'
      },
      {
        file: 'sombras.html',
        href: './sombras.html',
        title: 'Sombras & Luz',
        description: 'Elevação, camadas e profundidade visual',
        iconSvg:
          '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path>'
      },
      {
        file: 'bibliotecas.html',
        href: './bibliotecas.html',
        title: 'Componentes & Libs',
        description: 'Catálogo de design systems e ecossistema',
        iconSvg:
          '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line>'
      },
      {
        file: 'apple-design.html',
        href: './apple-design.html',
        title: 'Apple Design',
        description: 'Repositórios de skills HIG, Fluid Interfaces e polimento UI',
        iconSvg:
          '<path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"></path><path d="M10 2c1 .5 2 2 2 5"></path>'
      }
    ]
  },
  {
    id: 'arch',
    label: 'Arquitetura & Regras',
    dotClass: 'sidebar-dot-arch',
    items: [
      {
        file: 'solid.html',
        href: './solid.html',
        title: 'Princípios S.O.L.I.D.',
        description: 'Boas práticas em TypeScript e POO limpa',
        iconSvg:
          '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>'
      },
      {
        file: 'git-github.html',
        href: './git-github.html',
        title: 'Git & GitHub',
        description: 'Manual completo: branches, worktrees, PRs, Issues e Big Tech',
        iconSvg:
          '<line x1="6" y1="3" x2="6" y2="15"></line><circle cx="18" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><path d="M18 9a9 9 0 0 1-9 9"></path>'
      },
      {
        file: 'filas-webhooks.html',
        href: './filas-webhooks.html',
        title: 'Filas & Webhooks',
        description: 'Sistemas distribuídos: filas assíncronas, hooks, webhooks, Redis, RabbitMQ, Kafka e SQS',
        iconSvg:
          '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>'
      },
      {
        file: 'regras.html',
        href: './regras.html',
        title: 'Checklist de Regras',
        description: 'Acessibilidade WCAG, Web Vitals e semântica',
        iconSvg:
          '<polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>'
      },
      {
        file: 'sites.html',
        href: './sites.html',
        title: 'Sites de Referência',
        description: 'Documentações oficiais e portais de referência',
        iconSvg:
          '<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>'
      }
    ]
  },
  {
    id: 'sec',
    label: 'Segurança & Auditoria',
    dotClass: 'sidebar-dot-sec',
    items: [
      {
        file: 'seguranca.html',
        href: './seguranca.html',
        title: 'Revisão de Segurança',
        description: 'AppSec, OWASP Top 10, sanitização e CSP',
        iconSvg:
          '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path>'
      },
      {
        file: 'auditoria.html',
        href: './auditoria.html',
        title: 'Auditoria do Sistema',
        description: 'Diagnóstico de integridade, stack e arquitetura',
        iconSvg: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>'
      },
      {
        file: 'tarefas-auditoria.html',
        href: './tarefas-auditoria.html',
        title: 'Tarefas de Auditoria',
        description: 'Checklist acionável de correções e mitigação',
        iconSvg:
          '<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"></path><rect x="9" y="3" width="6" height="4" rx="1"></rect><path d="m9 14 2 2 4-4"></path>'
      }
    ]
  },
  {
    id: 'claude',
    label: 'Comando Claude',
    dotClass: 'sidebar-dot-claude',
    items: [
      {
        file: 'comando-claude.html',
        href: './comando-claude.html',
        title: 'Comando Claude',
        description: 'Lista completa de comandos slash, skills e fluxos',
        iconSvg:
          '<polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line>'
      }
    ]
  }
];

function getCurrentPageFile(): string {
  const path = window.location.pathname;
  const lastSegment = path.split('/').filter(Boolean).pop();
  if (!lastSegment || !lastSegment.endsWith('.html')) {
    return 'index.html';
  }
  if (lastSegment === 'apple-hig-skill.html') {
    return 'apple-design.html';
  }
  return lastSegment;
}

function getSectionForFile(file: string): string {
  const found = NAV_SECTIONS.find((section) =>
    section.items.some((item) => item.file === file)
  );
  return found ? found.id : 'ui';
}

function loadInitialCollapsed(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY_COLLAPSED) === 'true';
  } catch {
    return false;
  }
}

function loadInitialOpenSections(activeSectionId: string): ReadonlySet<string> {
  const defaultIds = NAV_SECTIONS.map((s) => s.id);
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SECTIONS);
    if (!raw) return new Set(defaultIds);
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const validIds = parsed.filter((id): id is string => typeof id === 'string');
      return new Set([...validIds, activeSectionId]);
    }
  } catch {
    // Fallback para todas abertas
  }
  return new Set(defaultIds);
}

function saveCollapsed(collapsed: boolean): void {
  try {
    localStorage.setItem(STORAGE_KEY_COLLAPSED, String(collapsed));
  } catch {
    // Ignorar erros de storage em modo privado
  }
}

function saveOpenSections(sections: ReadonlySet<string>): void {
  try {
    localStorage.setItem(STORAGE_KEY_SECTIONS, JSON.stringify([...sections]));
  } catch {
    // Ignorar erros de storage
  }
}

function isMobileViewport(): boolean {
  return window.innerWidth < 992;
}

function getThemeIconSvg(isLight: boolean): string {
  return isLight
    ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
    : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
}

let initialized = false;

export function initNavigation(): void {
  if (initialized || typeof document === 'undefined') return;
  initialized = true;

  const currentFile = getCurrentPageFile();
  const activeSectionId = getSectionForFile(currentFile);

  const flatNavItems: readonly FlatNavItem[] = NAV_SECTIONS.flatMap((section) =>
    section.items.map((item) => ({
      ...item,
      sectionLabel: section.label
    }))
  );

  let state: SidebarState = {
    collapsed: loadInitialCollapsed(),
    mobileOpen: false,
    filterQuery: '',
    openSections: loadInitialOpenSections(activeSectionId),
    spotlightOpen: false,
    spotlightQuery: '',
    spotlightIndex: 0
  };

  // Montar container raiz da navegação
  let root = document.getElementById('app-navigation-root');
  if (!root) {
    root = document.createElement('div');
    root.id = 'app-navigation-root';
    document.body.prepend(root);
  }

  root.innerHTML = `
    <!-- Barra superior minimalista exibida apenas no mobile (< 992px) -->
    <header class="mobile-topbar" aria-label="Barra de navegação mobile">
      <div class="mobile-topbar-left">
        <button
          type="button"
          class="mobile-menu-btn"
          id="nav-mobile-toggle"
          aria-label="Abrir menu lateral"
          aria-controls="app-sidebar"
          aria-expanded="false"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
        <a href="./index.html" class="mobile-brand" aria-label="Página Inicial do Guia do Programador">
          <span class="brand-icon">GP</span>
          <span class="brand-title">Guia do Programador</span>
        </a>
      </div>
      <div class="mobile-topbar-right">
        <button
          type="button"
          class="mobile-spotlight-btn"
          id="mobile-spotlight-btn"
          aria-label="Abrir busca rápida Spotlight"
          title="Busca rápida (⌘K)"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </button>
        <button
          type="button"
          class="mobile-theme-btn"
          id="mobile-theme-proxy"
          aria-label="Alternar tema claro ou escuro"
          title="Alternar tema"
        ></button>
      </div>
    </header>

    <!-- Backdrop do drawer mobile -->
    <div class="sidebar-backdrop" id="sidebar-backdrop" aria-hidden="true"></div>

    <!-- Menu Lateral Fixo à Esquerda -->
    <aside class="app-sidebar" id="app-sidebar" aria-label="Menu principal do Guia">
      <div class="sidebar-header">
        <a href="./index.html" class="sidebar-brand" aria-label="Página Inicial do Guia do Programador">
          <span class="brand-icon">GP</span>
          <span class="sidebar-brand-text">
            <span class="sidebar-brand-title">Guia do Programador</span>
            <span class="sidebar-brand-subtitle">UI/UX &amp; Engenharia</span>
          </span>
        </a>
        <button
          type="button"
          class="sidebar-collapse-btn"
          id="sidebar-collapse-btn"
          aria-label="Recolher ou expandir menu lateral"
          title="Recolher menu lateral"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
      </div>

      <div class="sidebar-search-wrap">
        <button
          type="button"
          id="sidebar-spotlight-trigger"
          class="sidebar-spotlight-btn"
          aria-label="Abrir busca rápida Spotlight (⌘K)"
          title="Busca rápida Spotlight (⌘K)"
        >
          <span class="sidebar-spotlight-left">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <span class="sidebar-spotlight-label">Spotlight...</span>
          </span>
          <kbd class="sidebar-spotlight-kbd">⌘K</kbd>
        </button>
        <div class="sidebar-filter-box">
          <svg class="sidebar-search-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            type="search"
            id="sidebar-filter-input"
            class="sidebar-search-input"
            placeholder="Filtrar menu..."
            aria-label="Filtrar guias do menu lateral"
            autocomplete="off"
          />
        </div>
      </div>

      <nav class="sidebar-nav" id="sidebar-nav" aria-label="Páginas do Guia por Seções"></nav>

      <div class="sidebar-footer">
        <div class="sidebar-theme-row" id="sidebar-theme-row" role="button" tabindex="0" aria-label="Alternar tema claro ou escuro">
          <button
            type="button"
            id="theme-toggle-btn"
            class="theme-toggle-btn"
            aria-label="Alternar tema claro ou escuro"
          ></button>
          <span class="sidebar-theme-label" id="sidebar-theme-label">Modo Claro</span>
        </div>
      </div>
    </aside>

    <!-- Paleta de Busca Rápida Apple Spotlight (⌘K / Ctrl+K) -->
    <div
      class="spotlight-overlay"
      id="spotlight-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Busca rápida de guias (Spotlight)"
      aria-hidden="true"
    >
      <div class="spotlight-dialog">
        <div class="spotlight-input-row">
          <svg class="spotlight-search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            type="search"
            id="spotlight-input"
            class="spotlight-input"
            placeholder="Ir para um guia (ex: Apple Design, Controles, S.O.L.I.D., Segurança)..."
            aria-label="Pesquisar guias no Spotlight"
            autocomplete="off"
          />
          <kbd class="spotlight-esc-kbd">ESC</kbd>
        </div>
        <div class="spotlight-list" id="spotlight-list" role="listbox" aria-label="Resultados do Spotlight"></div>
        <div class="spotlight-footer">
          <span>↑↓ navegar · Enter abrir</span>
          <span>Guia do Programador · Spotlight</span>
        </div>
      </div>
    </div>
  `;

  const sidebarEl = document.getElementById('app-sidebar') as HTMLElement;
  const navEl = document.getElementById('sidebar-nav') as HTMLElement;
  const backdropEl = document.getElementById('sidebar-backdrop') as HTMLElement;
  const mobileToggleBtn = document.getElementById('nav-mobile-toggle') as HTMLButtonElement;
  const collapseBtn = document.getElementById('sidebar-collapse-btn') as HTMLButtonElement;
  const filterInput = document.getElementById('sidebar-filter-input') as HTMLInputElement;
  const themeBtn = document.getElementById('theme-toggle-btn') as HTMLButtonElement;
  const themeRow = document.getElementById('sidebar-theme-row') as HTMLElement;
  const themeLabel = document.getElementById('sidebar-theme-label') as HTMLElement;
  const mobileThemeProxy = document.getElementById('mobile-theme-proxy') as HTMLButtonElement;
  const sidebarSpotlightTrigger = document.getElementById('sidebar-spotlight-trigger') as HTMLButtonElement;
  const mobileSpotlightBtn = document.getElementById('mobile-spotlight-btn') as HTMLButtonElement;
  const spotlightOverlay = document.getElementById('spotlight-overlay') as HTMLElement;
  const spotlightInput = document.getElementById('spotlight-input') as HTMLInputElement;
  const spotlightList = document.getElementById('spotlight-list') as HTMLElement;

  const getSpotlightMatches = (query: string): readonly FlatNavItem[] => {
    const q = query.trim().toLowerCase();
    if (!q) return flatNavItems;
    return flatNavItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.sectionLabel.toLowerCase().includes(q)
    );
  };

  const renderSpotlight = (): void => {
    const matches = getSpotlightMatches(state.spotlightQuery);
    const safeIndex = matches.length === 0 ? 0 : Math.min(state.spotlightIndex, matches.length - 1);
    if (safeIndex !== state.spotlightIndex) {
      state = { ...state, spotlightIndex: safeIndex };
    }

    spotlightList.innerHTML = '';

    if (matches.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'spotlight-empty';
      empty.textContent = `Nenhum guia encontrado para "${state.spotlightQuery}".`;
      spotlightList.appendChild(empty);
      return;
    }

    matches.forEach((item, index) => {
      const isHighlighted = index === state.spotlightIndex;
      const link = document.createElement('a');
      link.href = item.href;
      link.className = `spotlight-item ${isHighlighted ? 'is-highlighted' : ''}`;
      link.setAttribute('role', 'option');
      link.setAttribute('aria-selected', String(isHighlighted));
      link.innerHTML = `
        <span class="spotlight-item-left">
          <span class="spotlight-item-icon" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              ${item.iconSvg}
            </svg>
          </span>
          <span class="spotlight-item-copy">
            <span class="spotlight-item-title">${item.title}</span>
            <span class="spotlight-item-desc">${item.description}</span>
          </span>
        </span>
        <span class="spotlight-item-section">${item.sectionLabel}</span>
      `;
      link.addEventListener('mouseenter', () => {
        if (state.spotlightIndex !== index) {
          state = { ...state, spotlightIndex: index };
          renderSpotlight();
        }
      });
      spotlightList.appendChild(link);
    });
  };

  const setSpotlightOpen = (open: boolean): void => {
    state = {
      ...state,
      spotlightOpen: open,
      spotlightQuery: open ? '' : state.spotlightQuery,
      spotlightIndex: 0
    };
    spotlightOverlay.classList.toggle('is-open', open);
    spotlightOverlay.setAttribute('aria-hidden', String(!open));

    if (open) {
      spotlightInput.value = '';
      renderSpotlight();
      requestAnimationFrame(() => spotlightInput.focus());
    }
  };

  const syncThemeUI = (): void => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    themeLabel.textContent = isLight ? 'Modo Escuro' : 'Modo Claro';
    mobileThemeProxy.innerHTML = getThemeIconSvg(isLight);
    mobileThemeProxy.title = isLight ? 'Alternar para Modo Escuro' : 'Alternar para Modo Claro';
  };

  const applyLayoutClasses = (): void => {
    const mobile = isMobileViewport();
    const isCollapsedDesktop = !mobile && state.collapsed;

    document.body.classList.add('has-left-sidebar');
    document.body.classList.toggle('is-sidebar-collapsed', isCollapsedDesktop);
    document.body.classList.toggle('is-mobile-drawer-open', mobile && state.mobileOpen);

    sidebarEl.classList.toggle('is-collapsed', isCollapsedDesktop);
    sidebarEl.classList.toggle('is-mobile-open', mobile && state.mobileOpen);
    backdropEl.classList.toggle('is-visible', mobile && state.mobileOpen);

    mobileToggleBtn.setAttribute('aria-expanded', String(mobile && state.mobileOpen));
    collapseBtn.title = mobile
      ? 'Fechar menu lateral'
      : isCollapsedDesktop
        ? 'Expandir menu lateral'
        : 'Recolher menu lateral';
    collapseBtn.setAttribute(
      'aria-label',
      mobile
        ? 'Fechar menu lateral'
        : isCollapsedDesktop
          ? 'Expandir menu lateral'
          : 'Recolher menu lateral'
    );
  };

  const renderNav = (): void => {
    const query = state.filterQuery.trim().toLowerCase();
    const isRail = !isMobileViewport() && state.collapsed;

    navEl.innerHTML = '';

    let totalRendered = 0;

    NAV_SECTIONS.forEach((section, sectionIndex) => {
      const matchingItems = section.items.filter(
        (item) =>
          !query ||
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          section.label.toLowerCase().includes(query)
      );

      if (matchingItems.length === 0) return;
      totalRendered += matchingItems.length;

      const isOpen = query.length > 0 ? true : state.openSections.has(section.id);

      const groupEl = document.createElement('div');
      groupEl.className = 'sidebar-section';
      groupEl.dataset.section = section.id;

      if (!isRail) {
        const headerBtn = document.createElement('button');
        headerBtn.type = 'button';
        headerBtn.className = `sidebar-section-trigger ${isOpen ? 'is-open' : ''}`;
        headerBtn.setAttribute('aria-expanded', String(isOpen));
        headerBtn.setAttribute('aria-controls', `sidebar-list-${section.id}`);

        headerBtn.innerHTML = `
          <span class="sidebar-section-left">
            <span class="sidebar-dot ${section.dotClass}" aria-hidden="true"></span>
            <span class="sidebar-section-label">${section.label}</span>
          </span>
          <span class="sidebar-section-right">
            <span class="sidebar-section-badge">${matchingItems.length}</span>
            <svg class="sidebar-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </span>
        `;

        headerBtn.addEventListener('click', () => {
          const nextSections = new Set(state.openSections);
          if (nextSections.has(section.id)) {
            nextSections.delete(section.id);
          } else {
            nextSections.add(section.id);
          }
          state = { ...state, openSections: nextSections };
          saveOpenSections(nextSections);
          renderNav();
        });

        groupEl.appendChild(headerBtn);
      } else if (sectionIndex > 0) {
        const divider = document.createElement('div');
        divider.className = 'sidebar-rail-divider';
        divider.setAttribute('aria-hidden', 'true');
        groupEl.appendChild(divider);
      }

      if (isOpen || isRail) {
        const listEl = document.createElement('div');
        listEl.className = 'sidebar-list';
        listEl.id = `sidebar-list-${section.id}`;

        matchingItems.forEach((item) => {
          const isCurrent = item.file === currentFile;
          const link = document.createElement('a');
          link.href = item.href;
          link.className = `sidebar-item ${isCurrent ? 'is-current' : ''}`;
          link.title = isRail ? `${item.title} — ${item.description}` : item.description;

          if (isCurrent) {
            link.setAttribute('aria-current', 'page');
          }

          link.innerHTML = `
            <span class="sidebar-item-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                ${item.iconSvg}
              </svg>
            </span>
            <span class="sidebar-item-text">${item.title}</span>
            ${isCurrent ? '<span class="sidebar-active-indicator" aria-hidden="true"></span>' : ''}
          `;

          link.addEventListener('click', () => {
            if (isMobileViewport() && state.mobileOpen) {
              state = { ...state, mobileOpen: false };
              applyLayoutClasses();
            }
          });

          listEl.appendChild(link);
        });

        groupEl.appendChild(listEl);
      }

      navEl.appendChild(groupEl);
    });

    if (totalRendered === 0) {
      const emptyEl = document.createElement('div');
      emptyEl.className = 'sidebar-empty';
      emptyEl.textContent = 'Nenhum guia encontrado.';
      navEl.appendChild(emptyEl);
    }
  };

  // Eventos
  collapseBtn.addEventListener('click', () => {
    if (isMobileViewport()) {
      state = { ...state, mobileOpen: false };
    } else {
      const nextCollapsed = !state.collapsed;
      state = { ...state, collapsed: nextCollapsed };
      saveCollapsed(nextCollapsed);
    }
    applyLayoutClasses();
    renderNav();
  });

  mobileToggleBtn.addEventListener('click', () => {
    state = { ...state, mobileOpen: !state.mobileOpen };
    applyLayoutClasses();
  });

  backdropEl.addEventListener('click', () => {
    state = { ...state, mobileOpen: false };
    applyLayoutClasses();
  });

  filterInput.addEventListener('input', (e) => {
    const value = (e.target as HTMLInputElement).value;
    state = { ...state, filterQuery: value };
    renderNav();
  });

  // Clicar na linha inteira de tema no rodapé dispara o #theme-toggle-btn
  themeRow.addEventListener('click', (e) => {
    if (e.target !== themeBtn && !themeBtn.contains(e.target as Node)) {
      themeBtn.click();
    }
  });

  themeRow.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      themeBtn.click();
    }
  });

  mobileThemeProxy.addEventListener('click', () => {
    themeBtn.click();
  });

  // Observa mudanças no atributo data-theme para manter rótulo e ícone mobile sincronizados
  const themeObserver = new MutationObserver(() => {
    syncThemeUI();
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });

  sidebarSpotlightTrigger.addEventListener('click', () => setSpotlightOpen(true));
  mobileSpotlightBtn.addEventListener('click', () => setSpotlightOpen(true));

  spotlightOverlay.addEventListener('click', (e) => {
    if (e.target === spotlightOverlay) {
      setSpotlightOpen(false);
    }
  });

  spotlightInput.addEventListener('input', (e) => {
    const value = (e.target as HTMLInputElement).value;
    state = { ...state, spotlightQuery: value, spotlightIndex: 0 };
    renderSpotlight();
  });

  spotlightInput.addEventListener('keydown', (e) => {
    const matches = getSpotlightMatches(state.spotlightQuery);
    if (matches.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      state = { ...state, spotlightIndex: (state.spotlightIndex + 1) % matches.length };
      renderSpotlight();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      state = {
        ...state,
        spotlightIndex: (state.spotlightIndex - 1 + matches.length) % matches.length
      };
      renderSpotlight();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = matches[state.spotlightIndex];
      if (target) {
        window.location.href = target.href;
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      setSpotlightOpen(!state.spotlightOpen);
      return;
    }

    if (e.key === 'Escape') {
      if (state.spotlightOpen) {
        setSpotlightOpen(false);
        return;
      }
      if (state.mobileOpen) {
        state = { ...state, mobileOpen: false };
        applyLayoutClasses();
        mobileToggleBtn.focus();
      }
    }
  });

  window.addEventListener('resize', () => {
    if (!isMobileViewport() && state.mobileOpen) {
      state = { ...state, mobileOpen: false };
    }
    applyLayoutClasses();
    renderNav();
  });

  // Render inicial
  applyLayoutClasses();
  renderNav();
  syncThemeUI();
  initAppleSegmentedControls();
}

// Auto-inicialização síncrona compatível com módulos ES (garante #theme-toggle-btn antes das apps)
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavigation);
  } else {
    initNavigation();
  }
}
