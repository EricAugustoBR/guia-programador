import './navigation';
import {
  CSS_CONTROLS_DATA,
  CSS_CONTROL_CATEGORIES,
  COMPONENT_TARGETS,
  STUDIO_PRESETS,
  CssControlCategory,
  ComponentTarget,
  CssControlItem,
  StudioComponentPreset
} from './data/css-controls';

interface StudioState {
  readonly targetType: 'button' | 'card' | 'input' | 'badge' | 'modal';
  readonly borderStyle: 'solid' | 'dashed' | 'double' | 'none';
  readonly borderWidth: number;
  readonly borderColorType: 'primary' | 'subtle' | 'gradient' | 'danger';
  readonly borderRadius: number;
  readonly isPill: boolean;
  readonly shadowType: 'none' | 'subtle' | 'elevated' | 'floating' | 'inset' | 'glow' | 'rim';
  readonly focusRingType: 'none' | 'outline' | 'dual';
  readonly isGlass: boolean;
  readonly interactionType: 'none' | 'lift' | 'tactile';
  readonly canvasBg: 'dark' | 'light' | 'mesh';
  readonly activePresetId: string | null;
}

class ControlesCssApp {
  private activeCategory: CssControlCategory = 'all';
  private activeTargetComponent: ComponentTarget = 'all';
  private searchQuery: string = '';
  private isLightMode: boolean = true;

  private studioState: StudioState = {
    targetType: 'button',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColorType: 'subtle',
    borderRadius: 8,
    isPill: false,
    shadowType: 'rim',
    focusRingType: 'dual',
    isGlass: false,
    interactionType: 'tactile',
    canvasBg: 'dark',
    activePresetId: 'modern-btn'
  };

  // DOM Elements
  private themeToggleBtn = document.getElementById('theme-toggle-btn') as HTMLButtonElement | null;
  private backToTopBtn = document.getElementById('back-to-top') as HTMLButtonElement | null;
  private searchInput = document.getElementById('controls-search') as HTMLInputElement | null;
  private resultsCount = document.getElementById('results-count') as HTMLElement | null;

  // Filters Containers
  private categoryPillsContainer = document.getElementById('category-filter-pills') as HTMLElement | null;
  private componentPillsContainer = document.getElementById('component-filter-pills') as HTMLElement | null;
  private controlsGrid = document.getElementById('controls-grid') as HTMLElement | null;

  // Studio Elements
  private studioPresetsContainer = document.getElementById('studio-presets-row') as HTMLElement | null;
  private studioCompTabs = document.getElementById('studio-component-tabs') as HTMLElement | null;
  private studioViewport = document.getElementById('studio-viewport') as HTMLElement | null;
  private studioTargetElement = document.getElementById('studio-target-element') as HTMLElement | null;
  private studioCodePre = document.getElementById('studio-code-pre') as HTMLElement | null;
  private btnCopyCode = document.getElementById('btn-copy-code') as HTMLButtonElement | null;
  private btnCanvasBgToggle = document.getElementById('canvas-bg-toggle') as HTMLButtonElement | null;

  // Studio Controls Options
  private optBorderStyles = document.querySelectorAll<HTMLButtonElement>('[data-studio-bstyle]');
  private optBorderWidths = document.querySelectorAll<HTMLButtonElement>('[data-studio-bwidth]');
  private optBorderColors = document.querySelectorAll<HTMLButtonElement>('[data-studio-bcolor]');
  private optRadiusList = document.querySelectorAll<HTMLButtonElement>('[data-studio-radius]');
  private optShadowList = document.querySelectorAll<HTMLButtonElement>('[data-studio-shadow]');
  private optFocusList = document.querySelectorAll<HTMLButtonElement>('[data-studio-focus]');
  private optGlassBtn = document.getElementById('opt-glass-btn') as HTMLButtonElement | null;
  private optInteractions = document.querySelectorAll<HTMLButtonElement>('[data-studio-inter]');

  constructor() {
    this.initTheme();
    this.setupEventListeners();
    this.initStudio();
    this.renderCategoryFilters();
    this.renderComponentFilters();
    this.renderCards();
  }

  /* ========================================================================
     Tema Claro / Escuro
     ======================================================================== */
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
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
    this.themeToggleBtn.title = this.isLightMode ? 'Alternar para Modo Escuro' : 'Alternar para Modo Claro';
  }

  /* ========================================================================
     Configuração de Eventos Globais
     ======================================================================== */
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

  /* ========================================================================
     Filtros: Categoria de Controle & Componente Alvo
     ======================================================================== */
  private renderCategoryFilters(): void {
    if (!this.categoryPillsContainer) return;
    this.categoryPillsContainer.innerHTML = '';

    CSS_CONTROL_CATEGORIES.forEach(cat => {
      const count = cat.id === 'all'
        ? CSS_CONTROLS_DATA.length
        : CSS_CONTROLS_DATA.filter(item => item.category === cat.id).length;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-tag-pill ${this.activeCategory === cat.id ? 'is-active' : ''}`;
      btn.innerHTML = `
        ${cat.iconSvg}
        <span>${cat.label}</span>
        <span class="pill-counter">${count}</span>
      `;

      btn.addEventListener('click', () => {
        this.activeCategory = cat.id;
        this.renderCategoryFilters();
        this.renderCards();
      });

      this.categoryPillsContainer?.appendChild(btn);
    });
  }

  private renderComponentFilters(): void {
    if (!this.componentPillsContainer) return;
    this.componentPillsContainer.innerHTML = '';

    COMPONENT_TARGETS.forEach(comp => {
      const count = comp.id === 'all'
        ? CSS_CONTROLS_DATA.length
        : CSS_CONTROLS_DATA.filter(item => item.targetComponents.includes(comp.id as Exclude<ComponentTarget, 'all'>)).length;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-tag-pill ${this.activeTargetComponent === comp.id ? 'is-active' : ''}`;
      btn.innerHTML = `
        ${comp.iconSvg}
        <span>${comp.label}</span>
        <span class="pill-counter">${count}</span>
      `;

      btn.addEventListener('click', () => {
        this.activeTargetComponent = comp.id;
        this.renderComponentFilters();
        this.renderCards();
      });

      this.componentPillsContainer?.appendChild(btn);
    });
  }

  /* ========================================================================
     Filtragem e Renderização dos Cards Didáticos
     ======================================================================== */
  private getFilteredControls(): readonly CssControlItem[] {
    return CSS_CONTROLS_DATA.filter(item => {
      // Filtro por Categoria de Controle CSS
      const matchesCategory =
        this.activeCategory === 'all' || item.category === this.activeCategory;

      // Filtro por Componente Alvo
      const matchesComponent =
        this.activeTargetComponent === 'all' ||
        item.targetComponents.includes(this.activeTargetComponent as Exclude<ComponentTarget, 'all'>);

      // Busca por Texto (nome, conceitos, tags, propriedades)
      const matchesSearch =
        !this.searchQuery ||
        item.name.toLowerCase().includes(this.searchQuery) ||
        item.ptName.toLowerCase().includes(this.searchQuery) ||
        item.concept.toLowerCase().includes(this.searchQuery) ||
        item.purpose.toLowerCase().includes(this.searchQuery) ||
        item.properties.some(p => p.toLowerCase().includes(this.searchQuery)) ||
        item.targetComponentsLabels.some(lbl => lbl.toLowerCase().includes(this.searchQuery));

      return matchesCategory && matchesComponent && matchesSearch;
    });
  }

  private renderCards(): void {
    if (!this.controlsGrid) return;
    this.controlsGrid.innerHTML = '';

    const filtered = this.getFilteredControls();

    if (this.resultsCount) {
      this.resultsCount.innerHTML = `Exibindo <strong>${filtered.length}</strong> de <strong>${CSS_CONTROLS_DATA.length}</strong> controles CSS mapeados`;
    }

    if (filtered.length === 0) {
      this.controlsGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; background: var(--bg-surface); border: 1px dashed var(--border-medium); border-radius: var(--radius-xl);">
          <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">🔍</div>
          <h3 style="color: var(--text-primary); margin-bottom: 0.5rem;">Nenhum controle encontrado</h3>
          <p style="color: var(--text-secondary); font-size: 0.875rem;">
            Tente remover filtros de categoria ou alterar os termos digitados na busca.
          </p>
        </div>
      `;
      return;
    }

    filtered.forEach(item => {
      const card = document.createElement('article');
      card.className = 'css-control-card';
      card.id = `ctrl-${item.id}`;

      // Monta tags de componentes onde é usado
      const targetTagsHtml = item.targetComponentsLabels
        .map(lbl => `<span class="ctrl-target-badge">${lbl}</span>`)
        .join('');

      // Monta tags de propriedades CSS
      const propTagsHtml = item.properties
        .map(p => `<span class="ctrl-prop-tag">${p}</span>`)
        .join('');

      card.innerHTML = `
        <div class="ctrl-card-header">
          <div class="ctrl-category-badge">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            ${item.categoryLabel}
          </div>
          <h3 class="ctrl-card-title">${item.name}</h3>
          <p class="ctrl-card-subtitle">${item.ptName}</p>
          <div class="ctrl-props-list">${propTagsHtml}</div>
        </div>

        <div class="ctrl-target-components">
          <span class="ctrl-target-label">Onde este controle é exercido:</span>
          <div class="ctrl-target-badges">${targetTagsHtml}</div>
        </div>

        <div class="ctrl-card-body">
          <div class="pedagogical-block">
            <span class="pedagogical-label">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              Conceito em 1 frase:
            </span>
            <p class="pedagogical-text">${item.concept}</p>
          </div>

          <div class="pedagogical-block">
            <span class="pedagogical-label">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
              Por que importa? (Onde aplicar):
            </span>
            <p class="pedagogical-text">${item.purpose}</p>
          </div>

          <div class="ctrl-demo-area" id="demo-slot-${item.id}">
            <!-- Injetado via renderInteractive -->
          </div>
        </div>

        <div class="ctrl-code-accordion">
          <button type="button" class="ctrl-code-toggle" aria-expanded="false">
            <span>Ver Snippets de Código (CSS / HTML)</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <div class="ctrl-code-content">
            <div class="code-snippet-box">
              <div class="code-snippet-header">
                <span class="code-tag">CSS</span>
              </div>
              <pre class="code-pre-card"><code>${this.escapeHtml(item.cssSnippet)}</code></pre>
            </div>
            <div class="code-snippet-box">
              <div class="code-snippet-header">
                <span class="code-tag">HTML</span>
              </div>
              <pre class="code-pre-card"><code>${this.escapeHtml(item.htmlSnippet)}</code></pre>
            </div>
          </div>
        </div>

        <div class="card-pedagogical-footer">
          <div class="box-pitfall">
            <strong>⚠️ Armadilha Comum (O que evitar):</strong>
            ${item.commonPitfall}
          </div>
          <div class="box-mnemonic">
            <strong>💡 Mnemônico / Fixação Rápida:</strong>
            ${item.mnemonic}
          </div>
        </div>
      `;

      this.controlsGrid?.appendChild(card);

      // Renderiza demonstração interativa
      const slot = card.querySelector<HTMLElement>(`#demo-slot-${item.id}`);
      if (slot) {
        item.renderInteractive(slot);
      }

      // Handler do accordion de código
      const toggleBtn = card.querySelector<HTMLButtonElement>('.ctrl-code-toggle');
      const codeContent = card.querySelector<HTMLElement>('.ctrl-code-content');
      toggleBtn?.addEventListener('click', () => {
        const isOpen = codeContent?.classList.toggle('is-open');
        toggleBtn.classList.toggle('is-open', isOpen);
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
      });
    });
  }

  /* ========================================================================
     Laboratório de Controles Interativos (Studio)
     ======================================================================== */
  private initStudio(): void {
    this.renderStudioPresets();
    this.setupStudioControls();
    this.updateStudio();
  }

  private renderStudioPresets(): void {
    if (!this.studioPresetsContainer) return;
    this.studioPresetsContainer.innerHTML = '';

    STUDIO_PRESETS.forEach(preset => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `studio-preset-chip ${this.studioState.activePresetId === preset.id ? 'is-active' : ''}`;
      chip.textContent = preset.name;
      chip.title = preset.description;

      chip.addEventListener('click', () => {
        this.applyPreset(preset);
      });

      this.studioPresetsContainer?.appendChild(chip);
    });
  }

  private applyPreset(preset: StudioComponentPreset): void {
    this.studioState = {
      ...this.studioState,
      targetType: preset.targetType,
      borderStyle: preset.borderStyle,
      borderWidth: preset.borderWidth,
      borderColorType: preset.borderColorType,
      borderRadius: preset.borderRadius,
      isPill: preset.isPill,
      shadowType: preset.shadowType,
      focusRingType: preset.focusRingType,
      isGlass: preset.isGlass,
      interactionType: preset.interactionType,
      activePresetId: preset.id
    };
    this.syncStudioControlsUI();
    this.updateStudio();
    this.renderStudioPresets();
  }

  private setupStudioControls(): void {
    // Abas de tipo de componente (Botão, Card, Input, Badge, Modal)
    const compTabs = this.studioCompTabs?.querySelectorAll<HTMLButtonElement>('.studio-comp-tab');
    compTabs?.forEach(tab => {
      tab.addEventListener('click', () => {
        compTabs.forEach(t => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        const targetType = (tab.getAttribute('data-comp') || 'button') as StudioState['targetType'];
        this.studioState = { ...this.studioState, targetType, activePresetId: null };
        this.renderStudioPresets();
        this.updateStudio();
      });
    });

    // Estilo de Borda
    this.optBorderStyles.forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-studio-bstyle') as StudioState['borderStyle'];
        this.studioState = { ...this.studioState, borderStyle: val, activePresetId: null };
        this.syncStudioControlsUI();
        this.updateStudio();
      });
    });

    // Espessura de Borda
    this.optBorderWidths.forEach(btn => {
      btn.addEventListener('click', () => {
        const val = Number(btn.getAttribute('data-studio-bwidth'));
        this.studioState = { ...this.studioState, borderWidth: val, activePresetId: null };
        this.syncStudioControlsUI();
        this.updateStudio();
      });
    });

    // Cor de Borda
    this.optBorderColors.forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-studio-bcolor') as StudioState['borderColorType'];
        this.studioState = { ...this.studioState, borderColorType: val, activePresetId: null };
        this.syncStudioControlsUI();
        this.updateStudio();
      });
    });

    // Curvatura / Raio
    this.optRadiusList.forEach(btn => {
      btn.addEventListener('click', () => {
        const radStr = btn.getAttribute('data-studio-radius') || '8';
        const isPill = radStr === '9999';
        const borderRadius = isPill ? 9999 : Number(radStr);
        this.studioState = { ...this.studioState, borderRadius, isPill, activePresetId: null };
        this.syncStudioControlsUI();
        this.updateStudio();
      });
    });

    // Sombra & Luz
    this.optShadowList.forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-studio-shadow') as StudioState['shadowType'];
        this.studioState = { ...this.studioState, shadowType: val, activePresetId: null };
        this.syncStudioControlsUI();
        this.updateStudio();
      });
    });

    // Foco / Anel
    this.optFocusList.forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-studio-focus') as StudioState['focusRingType'];
        this.studioState = { ...this.studioState, focusRingType: val, activePresetId: null };
        this.syncStudioControlsUI();
        this.updateStudio();
      });
    });

    // Vidro Fosco (Glassmorphism)
    this.optGlassBtn?.addEventListener('click', () => {
      const isGlass = !this.studioState.isGlass;
      this.studioState = { ...this.studioState, isGlass, activePresetId: null };
      this.syncStudioControlsUI();
      this.updateStudio();
    });

    // Microinteração
    this.optInteractions.forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-studio-inter') as StudioState['interactionType'];
        this.studioState = { ...this.studioState, interactionType: val, activePresetId: null };
        this.syncStudioControlsUI();
        this.updateStudio();
      });
    });

    // Alternar Fundo do Canvas
    this.btnCanvasBgToggle?.addEventListener('click', () => {
      const nextBg = this.studioState.canvasBg === 'dark' ? 'light' : this.studioState.canvasBg === 'light' ? 'mesh' : 'dark';
      this.studioState = { ...this.studioState, canvasBg: nextBg };
      if (this.studioViewport) {
        this.studioViewport.className = `studio-viewport ${nextBg === 'light' ? 'is-light-bg' : nextBg === 'mesh' ? 'is-mesh-bg' : ''}`;
      }
      if (this.btnCanvasBgToggle) {
        this.btnCanvasBgToggle.textContent = nextBg === 'dark' ? 'Fundo Escuro' : nextBg === 'light' ? 'Fundo Claro' : 'Fundo Gradiente';
      }
    });

    // Copiar Código Gerado
    this.btnCopyCode?.addEventListener('click', () => {
      const code = this.studioCodePre?.textContent || '';
      navigator.clipboard.writeText(code).then(() => {
        if (this.btnCopyCode) {
          const original = this.btnCopyCode.innerHTML;
          this.btnCopyCode.innerHTML = `✓ Copiado!`;
          setTimeout(() => {
            if (this.btnCopyCode) this.btnCopyCode.innerHTML = original;
          }, 1500);
        }
      });
    });
  }

  private syncStudioControlsUI(): void {
    // Sincroniza abas
    const tabs = this.studioCompTabs?.querySelectorAll<HTMLButtonElement>('.studio-comp-tab');
    tabs?.forEach(t => {
      t.classList.toggle('is-active', t.getAttribute('data-comp') === this.studioState.targetType);
    });

    // Sincroniza botões de opção
    this.optBorderStyles.forEach(b => {
      b.classList.toggle('is-active', b.getAttribute('data-studio-bstyle') === this.studioState.borderStyle);
    });

    this.optBorderWidths.forEach(b => {
      b.classList.toggle('is-active', Number(b.getAttribute('data-studio-bwidth')) === this.studioState.borderWidth);
    });

    this.optBorderColors.forEach(b => {
      b.classList.toggle('is-active', b.getAttribute('data-studio-bcolor') === this.studioState.borderColorType);
    });

    this.optRadiusList.forEach(b => {
      const radStr = b.getAttribute('data-studio-radius');
      const isMatch = this.studioState.isPill ? radStr === '9999' : Number(radStr) === this.studioState.borderRadius;
      b.classList.toggle('is-active', isMatch);
    });

    this.optShadowList.forEach(b => {
      b.classList.toggle('is-active', b.getAttribute('data-studio-shadow') === this.studioState.shadowType);
    });

    this.optFocusList.forEach(b => {
      b.classList.toggle('is-active', b.getAttribute('data-studio-focus') === this.studioState.focusRingType);
    });

    if (this.optGlassBtn) {
      this.optGlassBtn.classList.toggle('is-active', this.studioState.isGlass);
      this.optGlassBtn.textContent = this.studioState.isGlass ? 'Vidro: Ativo (Blur 12px)' : 'Vidro: Inativo';
    }

    this.optInteractions.forEach(b => {
      b.classList.toggle('is-active', b.getAttribute('data-studio-inter') === this.studioState.interactionType);
    });
  }

  private updateStudio(): void {
    if (!this.studioTargetElement) return;

    const s = this.studioState;

    // Resolução de Cores de Borda
    let borderColor = 'var(--border-subtle)';
    let borderCustomBg = '';
    if (s.borderColorType === 'primary') borderColor = 'var(--brand-primary)';
    if (s.borderColorType === 'danger') borderColor = 'var(--color-danger)';
    if (s.borderColorType === 'gradient') {
      borderColor = 'transparent';
      borderCustomBg = `linear-gradient(var(--bg-surface-elevated), var(--bg-surface-elevated)) padding-box, linear-gradient(135deg, #6366f1, #ec4899, #f59e0b) border-box`;
    }

    // Resolução de Raio
    const borderRadius = s.isPill ? '9999px' : `${s.borderRadius}px`;

    // Resolução de Sombras
    let boxShadow = 'none';
    if (s.shadowType === 'subtle') boxShadow = '0 2px 4px rgba(0, 0, 0, 0.2)';
    if (s.shadowType === 'elevated') boxShadow = '0 10px 20px -3px rgba(0, 0, 0, 0.4)';
    if (s.shadowType === 'floating') boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.7)';
    if (s.shadowType === 'inset') boxShadow = 'inset 0 2px 6px rgba(0, 0, 0, 0.55)';
    if (s.shadowType === 'glow') boxShadow = '0 0 20px rgba(99, 102, 241, 0.6)';
    if (s.shadowType === 'rim') boxShadow = 'inset 0 1px 0 0 rgba(255, 255, 255, 0.2), 0 6px 16px rgba(0, 0, 0, 0.4)';

    // Resolução de Foco
    let outline = 'none';
    let outlineOffset = '0';
    if (s.focusRingType === 'outline') {
      outline = '2px solid var(--border-focus)';
      outlineOffset = '2px';
    } else if (s.focusRingType === 'dual') {
      const ringBg = s.canvasBg === 'light' ? '#ffffff' : '#0b0f19';
      boxShadow = boxShadow === 'none'
        ? `0 0 0 2px ${ringBg}, 0 0 0 5px #6366f1`
        : `${boxShadow}, 0 0 0 2px ${ringBg}, 0 0 0 5px #6366f1`;
    }

    // Resolução de Vidro
    const backdropFilter = s.isGlass ? 'blur(12px) saturate(180%)' : 'none';
    const bgSurface = s.isGlass ? 'rgba(17, 24, 39, 0.65)' : 'var(--bg-surface-elevated)';

    // Monta markup do componente
    let innerMarkup = '';
    let compPadding = '0.75rem 1.5rem';

    if (s.targetType === 'button') {
      compPadding = s.isPill ? '0.625rem 1.75rem' : '0.625rem 1.25rem';
      innerMarkup = `
        <button type="button" style="all: unset; display: flex; align-items: center; justify-content: center; gap: 0.5rem; width: 100%; cursor: pointer; font-weight: 600; font-size: 0.875rem; color: #f8fafc; text-align: center;">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
          Salvar Alterações
        </button>
      `;
    } else if (s.targetType === 'card') {
      compPadding = '1.25rem 1.5rem';
      innerMarkup = `
        <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
            <strong style="font-size: 0.9375rem; color: var(--text-primary);">Card Informativo</strong>
            <span style="font-size: 0.6875rem; color: var(--color-success); font-weight: 700;">ATIVO</span>
          </div>
          <p style="margin: 0; font-size: 0.8125rem; color: var(--text-secondary); line-height: 1.45;">
            Exemplo de superfície renderizada com os controles CSS configurados ao lado.
          </p>
        </div>
      `;
    } else if (s.targetType === 'input') {
      compPadding = '0.625rem 1rem';
      innerMarkup = `
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--text-muted);"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="text" value="Buscar documentos..." readonly style="all: unset; width: 100%; font-size: 0.8125rem; color: var(--text-primary); cursor: default;">
        </div>
      `;
    } else if (s.targetType === 'badge') {
      compPadding = '0.35rem 0.875rem';
      innerMarkup = `
        <div style="display: flex; align-items: center; justify-content: center; gap: 0.35rem; font-size: 0.75rem; font-weight: 700; color: #f8fafc;">
          <span style="width: 7px; height: 7px; border-radius: 50%; background: #10b981;"></span>
          ONLINE / 99+
        </div>
      `;
    } else if (s.targetType === 'modal') {
      compPadding = '1.25rem 1.5rem';
      innerMarkup = `
        <div>
          <h4 style="margin: 0 0 0.5rem; font-size: 0.9375rem; color: var(--text-primary);">Janela de Confirmação</h4>
          <p style="margin: 0 0 1rem; font-size: 0.8125rem; color: var(--text-secondary);">
            Deseja aplicar as configurações de borda, raio e sombra selecionadas?
          </p>
          <div style="display: flex; justify-content: flex-end; gap: 0.5rem;">
            <span style="font-size: 0.75rem; padding: 0.35rem 0.75rem; border-radius: 4px; background: rgba(255,255,255,0.08); color: var(--text-secondary);">Cancelar</span>
            <span style="font-size: 0.75rem; padding: 0.35rem 0.75rem; border-radius: 4px; background: var(--brand-primary); color: white; font-weight: 600;">Confirmar</span>
          </div>
        </div>
      `;
    }

    // Aplica no elemento alvo
    this.studioTargetElement.innerHTML = innerMarkup;
    this.studioTargetElement.style.padding = compPadding;
    this.studioTargetElement.style.borderRadius = borderRadius;
    this.studioTargetElement.style.boxShadow = boxShadow;
    this.studioTargetElement.style.outline = outline;
    this.studioTargetElement.style.outlineOffset = outlineOffset;
    this.studioTargetElement.style.backdropFilter = backdropFilter;

    if (borderCustomBg) {
      this.studioTargetElement.style.background = borderCustomBg;
      this.studioTargetElement.style.border = `${s.borderWidth}px solid transparent`;
    } else {
      this.studioTargetElement.style.background = bgSurface;
      this.studioTargetElement.style.borderStyle = s.borderStyle;
      this.studioTargetElement.style.borderWidth = `${s.borderWidth}px`;
      this.studioTargetElement.style.borderColor = s.borderWidth === 0 || s.borderStyle === 'none' ? 'transparent' : borderColor;
    }

    // Microinterações
    this.studioTargetElement.onmouseenter = null;
    this.studioTargetElement.onmouseleave = null;
    this.studioTargetElement.onmousedown = null;
    this.studioTargetElement.onmouseup = null;

    if (s.interactionType === 'lift') {
      this.studioTargetElement.onmouseenter = () => {
        this.studioTargetElement!.style.transform = 'translateY(-4px)';
      };
      this.studioTargetElement.onmouseleave = () => {
        this.studioTargetElement!.style.transform = 'translateY(0)';
      };
    } else if (s.interactionType === 'tactile') {
      this.studioTargetElement.onmouseenter = () => {
        this.studioTargetElement!.style.transform = 'translateY(-1px)';
      };
      this.studioTargetElement.onmouseleave = () => {
        this.studioTargetElement!.style.transform = 'translateY(0)';
      };
      this.studioTargetElement.onmousedown = () => {
        this.studioTargetElement!.style.transform = 'scale(0.97)';
      };
      this.studioTargetElement.onmouseup = () => {
        this.studioTargetElement!.style.transform = 'translateY(-1px)';
      };
    } else {
      this.studioTargetElement.style.transform = 'none';
    }

    // Gera o código CSS correspondente
    this.generateStudioCode();
  }

  private generateStudioCode(): void {
    if (!this.studioCodePre) return;
    const s = this.studioState;

    const lines: string[] = [];
    lines.push(`/* Estilização para [${s.targetType}] */`);
    lines.push(`.custom-${s.targetType} {`);
    lines.push(`  border-radius: ${s.isPill ? '9999px' : `${s.borderRadius}px`};`);

    if (s.borderColorType === 'gradient') {
      lines.push(`  border: ${s.borderWidth}px solid transparent;`);
      lines.push(`  background: `);
      lines.push(`    linear-gradient(var(--bg-surface), var(--bg-surface)) padding-box,`);
      lines.push(`    linear-gradient(135deg, #6366f1, #ec4899, #f59e0b) border-box;`);
    } else if (s.borderWidth > 0 && s.borderStyle !== 'none') {
      const colorVal = s.borderColorType === 'primary' ? 'var(--brand-primary)' : s.borderColorType === 'danger' ? 'var(--color-danger)' : 'var(--border-subtle)';
      lines.push(`  border: ${s.borderWidth}px ${s.borderStyle} ${colorVal};`);
    } else {
      lines.push(`  border: none;`);
    }

    if (s.isGlass) {
      lines.push(`  background: rgba(17, 24, 39, 0.65);`);
      lines.push(`  backdrop-filter: blur(12px) saturate(180%);`);
    }

    if (s.shadowType === 'subtle') lines.push(`  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);`);
    if (s.shadowType === 'elevated') lines.push(`  box-shadow: 0 10px 20px -3px rgba(0, 0, 0, 0.4);`);
    if (s.shadowType === 'floating') lines.push(`  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);`);
    if (s.shadowType === 'inset') lines.push(`  box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.55);`);
    if (s.shadowType === 'glow') lines.push(`  box-shadow: 0 0 20px rgba(99, 102, 241, 0.6);`);
    if (s.shadowType === 'rim') {
      lines.push(`  box-shadow: `);
      lines.push(`    inset 0 1px 0 0 rgba(255, 255, 255, 0.2),`);
      lines.push(`    0 6px 16px rgba(0, 0, 0, 0.4);`);
    }

    if (s.focusRingType === 'outline') {
      lines.push(`  /* Foco por Teclado */`);
      lines.push(`  outline: 2px solid var(--border-focus);`);
      lines.push(`  outline-offset: 2px;`);
    } else if (s.focusRingType === 'dual') {
      lines.push(`  /* Anel de Foco Duplo (WCAG A11y) */`);
      lines.push(`  outline: none;`);
      lines.push(`  box-shadow: 0 0 0 2px var(--bg-app), 0 0 0 5px var(--brand-primary);`);
    }

    if (s.interactionType === 'lift') {
      lines.push(`  transition: transform 150ms ease, box-shadow 150ms ease;`);
      lines.push(`}`);
      lines.push(`.custom-${s.targetType}:hover {`);
      lines.push(`  transform: translateY(-4px);`);
      lines.push(`}`);
    } else if (s.interactionType === 'tactile') {
      lines.push(`  transition: transform 120ms ease;`);
      lines.push(`}`);
      lines.push(`.custom-${s.targetType}:hover { transform: translateY(-1px); }`);
      lines.push(`.custom-${s.targetType}:active { transform: scale(0.97); }`);
    } else {
      lines.push(`}`);
    }

    this.studioCodePre.textContent = lines.join('\n');
  }

  private escapeHtml(str: string): string {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
}

// Inicializa a aplicação ao carregar o DOM
document.addEventListener('DOMContentLoaded', () => {
  new ControlesCssApp();
});
