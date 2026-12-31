import './navigation';
import {
  APPLE_HIG_EXAMPLES,
  getAppleHigExampleById,
  type AppleHigExample
} from './data/apple-hig-examples';
import {
  APPLE_EMIL_EXAMPLES,
  getAppleEmilExampleById
} from './data/apple-emil-examples';

type CodeTab = 'html' | 'css';

interface DetailState {
  readonly activeTab: CodeTab;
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

function wireInteractiveDemos(stage: HTMLElement): void {
  // 1. Foundations: espessura de material
  const materialCard = stage.querySelector<HTMLElement>('[data-hig-material]');
  stage.querySelectorAll<HTMLButtonElement>('[data-set-material]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-set-material') ?? 'regular';
      if (materialCard) materialCard.setAttribute('data-hig-material', value);
      stage.querySelectorAll('[data-set-material]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });

  // 2. Switches genéricos (Patterns / Controls)
  stage.querySelectorAll<HTMLButtonElement>('.hig-switch').forEach((sw) => {
    sw.addEventListener('click', () => {
      const nextOn = !sw.classList.contains('is-on');
      sw.classList.toggle('is-on', nextOn);
      sw.setAttribute('aria-checked', String(nextOn));
    });
  });

  // 3. Patterns: alternância Ajustes vs Estado Vazio
  stage.querySelectorAll<HTMLButtonElement>('[data-pattern-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-pattern-view');
      stage.querySelectorAll('[data-pattern-view]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      stage.querySelectorAll<HTMLElement>('[data-pattern-panel]').forEach((panel) => {
        panel.hidden = panel.getAttribute('data-pattern-panel') !== target;
      });
    });
  });

  // 4. Platforms: macOS vs iOS
  const platformShell = stage.querySelector<HTMLElement>('.hig-platform-shell');
  const platformDesc = stage.querySelector<HTMLElement>('[data-platform-desc]');
  stage.querySelectorAll<HTMLButtonElement>('[data-platform-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-platform-mode') ?? 'macos';
      stage.querySelectorAll('[data-platform-mode]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (platformShell) platformShell.setAttribute('data-platform', mode);
      if (platformDesc) {
        platformDesc.textContent =
          mode === 'ios'
            ? 'No iOS: Tab Bar inferior com alvos táteis >= 44px e conteúdo em coluna única.'
            : 'No macOS: sidebar translúcida à esquerda, itens compactos (32px) e atalhos de teclado.';
      }
    });
  });

  // 5. Controls: Segmented Control + Slider
  let currentSeg = 'Dia';
  let currentOpacity = '75';
  const controlStatus = stage.querySelector<HTMLElement>('[data-control-status]');
  const sliderVal = stage.querySelector<HTMLElement>('[data-slider-val]');
  const syncControlStatus = (): void => {
    if (controlStatus) {
      controlStatus.textContent = `Visualização: ${currentSeg} · Opacidade: ${currentOpacity}%`;
    }
  };

  stage.querySelectorAll<HTMLButtonElement>('[data-seg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentSeg = btn.getAttribute('data-seg') ?? 'Dia';
      stage.querySelectorAll<HTMLButtonElement>('[data-seg]').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      syncControlStatus();
    });
  });

  const slider = stage.querySelector<HTMLInputElement>('[data-hig-slider]');
  slider?.addEventListener('input', () => {
    currentOpacity = slider.value;
    if (sliderVal) sliderVal.textContent = `${currentOpacity}%`;
    syncControlStatus();
  });

  // 6. Layout: Split View sidebar
  const splitData: Readonly<Record<string, readonly { readonly title: string; readonly value: string }[]>> = {
    aparencia: [
      { title: 'Tema do Sistema', value: 'Automático ›' },
      { title: 'Cor de Destaque', value: 'Azul Apple ›' }
    ],
    privacidade: [
      { title: 'Localização', value: 'Durante o uso ›' },
      { title: 'Análises Locais', value: 'Desativado ›' }
    ],
    atalhos: [
      { title: 'Busca Global', value: '⌘K' },
      { title: 'Alternar Sidebar', value: '⌘\\' }
    ]
  };
  const splitHeading = stage.querySelector<HTMLElement>('[data-split-heading]');
  const splitContent = stage.querySelector<HTMLElement>('[data-split-content]');
  stage.querySelectorAll<HTMLButtonElement>('[data-split-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-split-target') ?? 'aparencia';
      stage.querySelectorAll('[data-split-target]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (splitHeading) splitHeading.textContent = key.toUpperCase();
      if (splitContent) {
        const rows = splitData[key] ?? splitData.aparencia;
        splitContent.innerHTML = rows
          .map(
            (r) => `
            <div class="hig-list-row">
              <span class="hig-row-title">${escapeHtml(r.title)}</span>
              <span class="hig-row-value">${escapeHtml(r.value)}</span>
            </div>
          `
          )
          .join('');
      }
    });
  });

  // 7. Dialogs: Alert Destrutivo
  const alertBackdrop = stage.querySelector<HTMLElement>('[data-alert-backdrop]');
  stage.querySelector<HTMLButtonElement>('[data-open-alert]')?.addEventListener('click', () => {
    if (alertBackdrop) alertBackdrop.hidden = false;
  });
  stage.querySelectorAll<HTMLButtonElement>('[data-close-alert]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (alertBackdrop) alertBackdrop.hidden = true;
    });
  });

  // 8. Menus: Pull-down Menu
  const menuTrigger = stage.querySelector<HTMLButtonElement>('[data-menu-trigger]');
  const menuPopover = stage.querySelector<HTMLElement>('[data-menu-popover]');
  const menuFeedback = stage.querySelector<HTMLElement>('[data-menu-feedback]');
  const closeMenu = (): void => {
    if (menuPopover) menuPopover.hidden = true;
    menuTrigger?.setAttribute('aria-expanded', 'false');
  };

  menuTrigger?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!menuPopover) return;
    const nextOpen = menuPopover.hidden;
    menuPopover.hidden = !nextOpen;
    menuTrigger.setAttribute('aria-expanded', String(nextOpen));
  });

  stage.querySelectorAll<HTMLButtonElement>('[data-menu-action]').forEach((item) => {
    item.addEventListener('click', () => {
      const action = item.getAttribute('data-menu-action') ?? '';
      if (menuFeedback) menuFeedback.textContent = `Última ação: ${action}`;
      closeMenu();
    });
  });

  document.addEventListener('click', (e) => {
    if (menuPopover && !menuPopover.hidden && !stage.contains(e.target as Node)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenu();
      if (alertBackdrop) alertBackdrop.hidden = true;
    }
  });

  // 9. Search: Busca ao vivo + Scope Bar
  const searchField = stage.querySelector<HTMLInputElement>('[data-hig-search]');
  const searchClear = stage.querySelector<HTMLButtonElement>('[data-hig-search-clear]');
  const searchItems = stage.querySelectorAll<HTMLLIElement>('[data-hig-search-list] li');
  let activeScope = 'all';

  const applySearchDemo = (): void => {
    const q = (searchField?.value ?? '').trim().toLowerCase();
    if (searchClear) searchClear.hidden = q.length === 0;
    searchItems.forEach((li) => {
      const scope = li.getAttribute('data-scope') ?? 'all';
      const matchScope = activeScope === 'all' || scope === activeScope;
      const matchQuery = !q || (li.textContent ?? '').toLowerCase().includes(q);
      li.hidden = !(matchScope && matchQuery);
    });
  };

  searchField?.addEventListener('input', applySearchDemo);
  searchClear?.addEventListener('click', () => {
    if (searchField) {
      searchField.value = '';
      searchField.focus();
    }
    applySearchDemo();
  });

  stage.querySelectorAll<HTMLButtonElement>('[data-search-scope]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeScope = btn.getAttribute('data-search-scope') ?? 'all';
      stage.querySelectorAll('[data-search-scope]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      applySearchDemo();
    });
  });

  // 10. Status: Simular progresso até 100%
  const runProgressBtn = stage.querySelector<HTMLButtonElement>('[data-run-progress]');
  const progressFill = stage.querySelector<HTMLElement>('[data-progress-fill]');
  const progressLabel = stage.querySelector<HTMLElement>('[data-progress-label]');
  const progressTrack = stage.querySelector<HTMLElement>('[data-progress-track]');
  const progressCaption = stage.querySelector<HTMLElement>('[data-progress-caption]');

  runProgressBtn?.addEventListener('click', () => {
    const isDone = progressLabel?.textContent === '100%';
    const nextPct = isDone ? 42 : 100;
    if (progressFill) {
      progressFill.style.width = `${nextPct}%`;
      progressFill.style.background = nextPct === 100 ? '#34c759' : '#007aff';
    }
    if (progressLabel) progressLabel.textContent = `${nextPct}%`;
    progressTrack?.setAttribute('aria-valuenow', String(nextPct));
    if (progressCaption) {
      progressCaption.textContent =
        nextPct === 100 ? 'Sincronização concluída com sucesso.' : 'Enviando 12 de 28 arquivos…';
    }
    runProgressBtn.textContent = nextPct === 100 ? 'Reiniciar Progresso (42%)' : 'Simular Conclusão (100%)';
  });

  // 11. Technologies: Passkey / Face ID feedback
  const techTrigger = stage.querySelector<HTMLButtonElement>('[data-tech-trigger]');
  const techLabel = stage.querySelector<HTMLElement>('[data-tech-label]');
  techTrigger?.addEventListener('click', () => {
    const verified = !techTrigger.classList.contains('is-verified');
    techTrigger.classList.toggle('is-verified', verified);
    if (techLabel) {
      techLabel.textContent = verified ? 'Autenticado com Face ID ✓' : 'Confirmar com Passkey / Face ID';
    }
  });

  // --- EMIL KOWALSKI DEMOS ---

  // E1. apple-design: pointerdown / pointerup instant feedback
  const fluidBtn = stage.querySelector<HTMLButtonElement>('[data-fluid-press]');
  const fluidState = stage.querySelector<HTMLElement>('[data-fluid-state]');
  fluidBtn?.addEventListener('pointerdown', () => {
    if (fluidState) fluidState.textContent = 'Estado: pointerdown imediato (scale 0.95)';
  });
  fluidBtn?.addEventListener('pointerup', () => {
    if (fluidState) fluidState.textContent = 'Estado: solto com retorno elástico';
  });
  fluidBtn?.addEventListener('pointercancel', () => {
    if (fluidState) fluidState.textContent = 'Estado: cancelado';
  });

  // E2. emil-design-eng: popover anchored to trigger
  const emilPopBtn = stage.querySelector<HTMLButtonElement>('[data-emil-popover-btn]');
  const emilPop = stage.querySelector<HTMLElement>('[data-emil-popover]');
  emilPopBtn?.addEventListener('click', () => {
    const open = !emilPop?.classList.contains('is-open');
    emilPop?.classList.toggle('is-open', open);
    emilPopBtn.setAttribute('aria-expanded', String(open));
  });

  // E3. animate: toggle card
  const animBtn = stage.querySelector<HTMLButtonElement>('[data-animate-toggle]');
  const animCard = stage.querySelector<HTMLElement>('[data-animate-card]');
  animBtn?.addEventListener('click', () => {
    animCard?.classList.toggle('is-visible');
  });

  // E4. animate-expo: snap points
  const expoSheet = stage.querySelector<HTMLElement>('[data-expo-sheet]');
  stage.querySelectorAll<HTMLButtonElement>('[data-expo-snap]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const snap = btn.getAttribute('data-expo-snap') ?? 'half';
      stage.querySelectorAll('[data-expo-snap]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      expoSheet?.setAttribute('data-expo-sheet', snap);
    });
  });

  // E5. gestures: 1:1 pointer drag with rubber-band
  const dragCard = stage.querySelector<HTMLElement>('[data-drag-card]');
  const dragOffsetLabel = stage.querySelector<HTMLElement>('[data-drag-offset]');
  if (dragCard) {
    let dragging = false;
    let startX = 0;

    dragCard.addEventListener('pointerdown', (e) => {
      dragging = true;
      startX = e.clientX;
      dragCard.setPointerCapture(e.pointerId);
      dragCard.style.transition = 'none';
    });

    dragCard.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const rawDx = e.clientX - startX;
      const limit = 75;
      const dampedDx =
        Math.abs(rawDx) <= limit
          ? rawDx
          : Math.sign(rawDx) * (limit + (Math.abs(rawDx) - limit) * 0.25);
      dragCard.style.transform = `translateX(${dampedDx.toFixed(1)}px)`;
      if (dragOffsetLabel) dragOffsetLabel.textContent = `dx: ${Math.round(dampedDx)}px`;
    });

    const releaseDrag = (): void => {
      if (!dragging) return;
      dragging = false;
      dragCard.style.transition = 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)';
      dragCard.style.transform = 'translateX(0px)';
      if (dragOffsetLabel) dragOffsetLabel.textContent = 'dx: 0px';
    };

    dragCard.addEventListener('pointerup', releaseDrag);
    dragCard.addEventListener('pointercancel', releaseDrag);
  }

  // E6. choreograph: replay stagger
  const choreoBtn = stage.querySelector<HTMLButtonElement>('[data-choreo-replay]');
  const choreoList = stage.querySelector<HTMLElement>('[data-choreo-list]');
  choreoBtn?.addEventListener('click', () => {
    if (!choreoList) return;
    choreoList.querySelectorAll<HTMLElement>('.emil-choreo-item').forEach((item) => {
      item.style.animation = 'none';
      void item.offsetWidth;
      item.style.animation = '';
    });
  });

  // E7. find-animation-opportunities: sliding tab indicator
  const tabIndicator = stage.querySelector<HTMLElement>('[data-tab-indicator]');
  stage.querySelectorAll<HTMLButtonElement>('[data-slide-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-slide-idx') ?? '0');
      stage.querySelectorAll('[data-slide-idx]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (tabIndicator) tabIndicator.style.transform = `translateX(${idx * 100}%)`;
    });
  });

  // E8. remove-animations: slow vs fast palette
  const slowBox = stage.querySelector<HTMLElement>('[data-slow-box]');
  const fastBox = stage.querySelector<HTMLElement>('[data-fast-box]');
  stage.querySelector<HTMLButtonElement>('[data-slow-toggle]')?.addEventListener('click', () => {
    slowBox?.classList.toggle('is-open');
  });
  stage.querySelector<HTMLButtonElement>('[data-fast-toggle]')?.addEventListener('click', () => {
    fastBox?.classList.toggle('is-open');
  });

  // E9. animation-performance: GPU transform dot
  const perfDot = stage.querySelector<HTMLElement>('[data-perf-dot]');
  stage.querySelector<HTMLButtonElement>('[data-perf-toggle]')?.addEventListener('click', () => {
    perfDot?.classList.toggle('is-moved');
  });

  // E10. animation-vocabulary: curves playground
  const vocabDot = stage.querySelector<HTMLElement>('[data-vocab-dot]');
  stage.querySelectorAll<HTMLButtonElement>('[data-curve]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const curve = btn.getAttribute('data-curve') ?? 'ease-out';
      stage.querySelectorAll('[data-curve]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (vocabDot) {
        vocabDot.style.transition = `transform 420ms ${curve}`;
        vocabDot.classList.toggle('is-moved');
      }
    });
  });

  // E11. interrupt-ui: fast interruptible bar
  const interruptBar = stage.querySelector<HTMLElement>('[data-interrupt-bar]');
  stage.querySelector<HTMLButtonElement>('[data-interrupt-btn]')?.addEventListener('click', () => {
    interruptBar?.classList.toggle('is-expanded');
  });

  // E12. break-ui: worst-case data toggle
  let stressActive = false;
  const breakBtn = stage.querySelector<HTMLButtonElement>('[data-break-toggle]');
  const stressName = stage.querySelector<HTMLElement>('[data-stress-name]');
  const stressEmail = stage.querySelector<HTMLElement>('[data-stress-email]');
  const stressCount = stage.querySelector<HTMLElement>('[data-stress-count]');
  breakBtn?.addEventListener('click', () => {
    stressActive = !stressActive;
    if (stressName) {
      stressName.textContent = stressActive
        ? 'Maximiliano-Albuquerque-Sobrinho-Neto-de-Oliveira-Ferreira'
        : 'Ana Silva';
    }
    if (stressEmail) {
      stressEmail.textContent = stressActive
        ? 'maximiliano.albuquerque.departamento.financeiro@subdominio-corporativo.com.br'
        : 'ana@empresa.com';
    }
    if (stressCount) stressCount.textContent = stressActive ? '999,999+' : '12';
    breakBtn.textContent = stressActive ? 'Voltar para Dados Normais' : 'Injetar Worst-Case Data';
  });

  // E13. fix-layout-shift: simulated load with reserved aspect-ratio
  const clsMedia = stage.querySelector<HTMLElement>('[data-cls-media]');
  stage.querySelector<HTMLButtonElement>('[data-cls-toggle]')?.addEventListener('click', () => {
    if (!clsMedia) return;
    const loaded = !clsMedia.classList.contains('is-loaded');
    clsMedia.classList.toggle('is-loaded', loaded);
    clsMedia.textContent = loaded ? 'Imagem carregada · Zero salto de layout!' : 'Reserva fixa 16:9 (CLS = 0)';
  });

  // E14. prototype: 3-variant switcher
  const protoCard = stage.querySelector<HTMLElement>('[data-proto-card]');
  stage.querySelectorAll<HTMLButtonElement>('[data-proto-variant]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const variant = btn.getAttribute('data-proto-variant') ?? 'minimal';
      stage.querySelectorAll('[data-proto-variant]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      protoCard?.setAttribute('data-proto-card', variant);
    });
  });

  // E15. ask-emil: interactive router
  const routerMap: Readonly<Record<string, { readonly rec: string; readonly why: string }>> = {
    new: {
      rec: 'Recomendado: animate → interrupt-ui',
      why: 'Define curva e propriedades corretas e já valida interrupções rápidas.'
    },
    mobile: {
      rec: 'Recomendado: mobile-native → gestures',
      why: 'Corrige 100dvh, zoom de inputs iOS, sticky hover e gestos táteis 1:1.'
    },
    qa: {
      rec: 'Recomendado: break-ui → fix-layout-shift → learn-taste',
      why: 'Estressa layout com dados extremos, elimina CLS e salva regras no DESIGN.md.'
    }
  };
  const routerRec = stage.querySelector<HTMLElement>('[data-router-rec]');
  const routerWhy = stage.querySelector<HTMLElement>('[data-router-why]');
  stage.querySelectorAll<HTMLButtonElement>('[data-router-case]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-router-case') ?? 'new';
      stage.querySelectorAll('[data-router-case]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const match = routerMap[key] ?? routerMap.new;
      if (routerRec) routerRec.textContent = match.rec;
      if (routerWhy) routerWhy.textContent = match.why;
    });
  });

  // E16. ask-sonner: toast stack fire
  const sonnerStack = stage.querySelector<HTMLElement>('[data-sonner-stack]');
  stage.querySelectorAll<HTMLButtonElement>('[data-sonner-fire]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!sonnerStack) return;
      const mode = btn.getAttribute('data-sonner-fire');
      const toast = document.createElement('div');
      toast.className = 'emil-sonner-toast';
      toast.innerHTML =
        mode === 'undo'
          ? '<span style="display:flex;align-items:center;gap:0.5rem;"><span class="emil-sonner-dot" style="background:#ff9f0a"></span><span>Item arquivado</span></span><button type="button" class="apple-copy-btn">Desfazer</button>'
          : '<span style="display:flex;align-items:center;gap:0.5rem;"><span class="emil-sonner-dot"></span><span>Alterações salvas com sucesso</span></span>';
      toast.querySelector('button')?.addEventListener('click', () => toast.remove());
      sonnerStack.prepend(toast);
      while (sonnerStack.children.length > 3) {
        sonnerStack.lastElementChild?.remove();
      }
    });
  });
}

class AppleHigSkillPage {
  private state: DetailState = {
    activeTab: 'html',
    isLightMode: false
  };

  private readonly skill: AppleHigExample;
  private readonly repoList: readonly AppleHigExample[];
  private readonly isEmilRepo: boolean;
  private readonly skillIndex: number;

  private rootEl = document.getElementById('hig-detail-shell') as HTMLElement;
  private themeToggleBtn = document.getElementById('theme-toggle-btn') as HTMLButtonElement;
  private backToTopBtn = document.getElementById('back-to-top') as HTMLButtonElement;

  constructor() {
    const params = new URLSearchParams(window.location.search);
    const requestedId = params.get('skill') ?? 'hig-components-menus';
    const higMatch = getAppleHigExampleById(requestedId);
    const emilMatch = higMatch ? undefined : getAppleEmilExampleById(requestedId);

    if (emilMatch) {
      this.skill = emilMatch;
      this.repoList = APPLE_EMIL_EXAMPLES;
      this.isEmilRepo = true;
    } else {
      this.skill = higMatch ?? APPLE_HIG_EXAMPLES[0];
      this.repoList = APPLE_HIG_EXAMPLES;
      this.isEmilRepo = false;
    }

    this.skillIndex = this.repoList.findIndex((item) => item.id === this.skill.id);

    document.title = `Guia do Programador — ${this.skill.id} (${this.skill.title})`;

    this.initTheme();
    this.setupGlobalListeners();
    this.renderPage();
  }

  private initTheme(): void {
    const savedTheme = localStorage.getItem('guia-theme');
    const isLight = savedTheme !== 'dark';
      this.state = { ...this.state, isLightMode: isLight };
      document.documentElement.setAttribute('data-theme', isLight ? 'light' : 'dark');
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

  private setupGlobalListeners(): void {
    this.themeToggleBtn?.addEventListener('click', () => this.toggleTheme());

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

  private renderPage(): void {
    if (!this.rootEl) return;

    const prevSkill =
      this.repoList[(this.skillIndex - 1 + this.repoList.length) % this.repoList.length];
    const nextSkill = this.repoList[(this.skillIndex + 1) % this.repoList.length];
    const promptText = `Use a skill ${this.skill.id}`;
    const repoSlug = this.isEmilRepo ? 'emilkowalski/skills' : 'apple-hig-skills';
    const repoPillClass = this.isEmilRepo ? 'is-emil' : 'is-hig';
    const rulesHeading = this.isEmilRepo
      ? 'Princípios de Design Engineering aplicados neste exemplo'
      : 'Regras da Apple HIG aplicadas neste exemplo';

    const rulesHtml = this.skill.higRules
      .map(
        (rule) => `
        <div class="apple-highlight-row">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <span>${escapeHtml(rule)}</span>
        </div>
      `
      )
      .join('');

    this.rootEl.innerHTML = `
      <nav class="hig-breadcrumb" aria-label="Breadcrumb">
        <div class="hig-breadcrumb-trail">
          <a href="./apple-design.html" class="hig-breadcrumb-link">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            <span>Apple Design</span>
          </a>
          <span aria-hidden="true">/</span>
          <span class="hig-breadcrumb-current">${escapeHtml(this.skill.id)}</span>
        </div>
        <span class="apple-repo-count">${this.skillIndex + 1} de ${this.repoList.length} · ${repoSlug}</span>
      </nav>

      <header class="hig-detail-hero">
        <div class="hig-detail-badges">
          <span class="apple-skill-repo-pill ${repoPillClass}">${repoSlug}</span>
          <span class="apple-repo-badge">${escapeHtml(this.skill.categoryLabel)}</span>
          <code class="apple-skill-name">${escapeHtml(this.skill.id)}</code>
        </div>
        <h1 class="hig-detail-title">${escapeHtml(this.skill.title)}</h1>
        <p class="hig-detail-concept">${escapeHtml(this.skill.concept)}</p>
        <div class="apple-repo-why">
          <strong>Por que importa:</strong> ${escapeHtml(this.skill.whyItMatters)}
        </div>
        <div class="hig-detail-actions">
          <button type="button" class="apple-copy-btn" id="btn-copy-skill-prompt" data-copy="${escapeHtml(promptText)}">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <rect x="9" y="9" width="13" height="13" rx="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <span>Copiar prompt: "${escapeHtml(promptText)}"</span>
          </button>
          <a href="./apple-design.html" class="apple-copy-btn" style="text-decoration: none;">
            Voltar ao catálogo completo
          </a>
        </div>
      </header>

      <section class="hig-workspace-grid" aria-label="Exemplo interativo e código">
        <div class="hig-panel">
          <div class="hig-panel-header">
            <span class="hig-panel-title">Exemplo Vivo (Interativo)</span>
            <span class="apple-repo-count">HTML + CSS Nativo</span>
          </div>
          <p class="hig-preview-hint">${escapeHtml(this.skill.previewHint)}</p>
          <div class="hig-live-stage" id="hig-live-stage">
            ${this.skill.previewHtml}
          </div>
        </div>

        <div class="hig-panel">
          <div class="hig-panel-header">
            <div class="hig-code-tabs" role="tablist" aria-label="Código do exemplo">
              <button type="button" class="hig-code-tab is-active" role="tab" aria-selected="true" data-code-tab="html">HTML</button>
              <button type="button" class="hig-code-tab" role="tab" aria-selected="false" data-code-tab="css">CSS</button>
            </div>
            <button type="button" class="apple-copy-btn" id="btn-copy-code">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
              <span>Copiar código</span>
            </button>
          </div>
          <pre class="hig-code-pre"><code id="hig-code-block">${escapeHtml(this.skill.htmlCode)}</code></pre>
        </div>
      </section>

      <section class="hig-pedagogy-grid" aria-label="Regras da HIG e memorização">
        <div class="hig-rules-card">
          <h2>${rulesHeading}</h2>
          ${rulesHtml}
        </div>
        <div class="hig-notes-stack">
          <div class="apple-pitfall-box">
            <strong>Armadilha Comum</strong>
            ${escapeHtml(this.skill.pitfall)}
          </div>
          <div class="apple-mnemonic-box">
            <strong>Mnemônico para Memorização</strong>
            ${escapeHtml(this.skill.mnemonic)}
          </div>
        </div>
      </section>

      <nav class="hig-pager" aria-label="Navegar entre skills HIG">
        <a href="./apple-hig-skill.html?skill=${encodeURIComponent(prevSkill.id)}" class="hig-pager-link">
          <span class="hig-pager-dir">← Skill Anterior</span>
          <span class="hig-pager-name">${escapeHtml(prevSkill.id)}</span>
        </a>
        <a href="./apple-hig-skill.html?skill=${encodeURIComponent(nextSkill.id)}" class="hig-pager-link is-next">
          <span class="hig-pager-dir">Próxima Skill →</span>
          <span class="hig-pager-name">${escapeHtml(nextSkill.id)}</span>
        </a>
      </nav>
    `;

    const stage = document.getElementById('hig-live-stage');
    if (stage) wireInteractiveDemos(stage);

    const codeBlock = document.getElementById('hig-code-block');
    this.rootEl.querySelectorAll<HTMLButtonElement>('[data-code-tab]').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        const nextTab = (tabBtn.getAttribute('data-code-tab') as CodeTab) ?? 'html';
        this.state = { ...this.state, activeTab: nextTab };
        this.rootEl.querySelectorAll<HTMLButtonElement>('[data-code-tab]').forEach((b) => {
          const active = b.getAttribute('data-code-tab') === nextTab;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        if (codeBlock) {
          codeBlock.textContent = nextTab === 'html' ? this.skill.htmlCode : this.skill.cssCode;
        }
      });
    });

    const copyCodeBtn = document.getElementById('btn-copy-code') as HTMLButtonElement | null;
    copyCodeBtn?.addEventListener('click', async () => {
      const snippet = this.state.activeTab === 'html' ? this.skill.htmlCode : this.skill.cssCode;
      const ok = await copyText(snippet);
      if (!ok) return;
      const span = copyCodeBtn.querySelector('span');
      copyCodeBtn.classList.add('is-copied');
      if (span) span.textContent = 'Copiado!';
      window.setTimeout(() => {
        copyCodeBtn.classList.remove('is-copied');
        if (span) span.textContent = 'Copiar código';
      }, 1800);
    });

    const copyPromptBtn = document.getElementById('btn-copy-skill-prompt') as HTMLButtonElement | null;
    copyPromptBtn?.addEventListener('click', async () => {
      const ok = await copyText(promptText);
      if (!ok) return;
      const span = copyPromptBtn.querySelector('span');
      const original = span?.textContent ?? '';
      copyPromptBtn.classList.add('is-copied');
      if (span) span.textContent = 'Prompt copiado!';
      window.setTimeout(() => {
        copyPromptBtn.classList.remove('is-copied');
        if (span) span.textContent = original;
      }, 1800);
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new AppleHigSkillPage();
});
