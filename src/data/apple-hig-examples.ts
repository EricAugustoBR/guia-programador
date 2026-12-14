/**
 * Catálogo detalhado das 14 skills do repositório `raintree-technology/apple-hig-skills`
 * com exemplo visual interativo (HTML/CSS nativo), código copiável e notas pedagógicas.
 */

export interface AppleHigExample {
  readonly id: string;
  readonly title: string;
  readonly categoryLabel: string;
  readonly concept: string;
  readonly whyItMatters: string;
  readonly previewHint: string;
  readonly previewHtml: string;
  readonly htmlCode: string;
  readonly cssCode: string;
  readonly higRules: readonly string[];
  readonly pitfall: string;
  readonly mnemonic: string;
}

export const APPLE_HIG_EXAMPLES: readonly AppleHigExample[] = [
  {
    id: 'hig-foundations',
    title: 'Design Foundations (Cores, Tipografia & Materiais)',
    categoryLabel: 'Fundamentos HIG',
    concept:
      'Define superfícies translúcidas (vibrancy/materials), cores semânticas adaptáveis ao Dark/Light Mode e hierarquia tipográfica clara.',
    whyItMatters:
      'Garante legibilidade e profundidade sem recorrer a bordas pesadas ou cores fixas que quebram quando o usuário alterna o tema ou ativa Alto Contraste.',
    previewHint: 'Alterne entre os níveis de material translúcido ou mude o tema no menu lateral para ver os tokens reagirem.',
    previewHtml: `
      <div class="hig-demo-foundations">
        <div class="hig-wallpaper-bg">
          <div class="hig-material-card" data-hig-material="regular">
            <div class="hig-eyebrow">SF PRO · SEMANTIC SURFACE</div>
            <h3 class="hig-title-lg">Material Translúcido</h3>
            <p class="hig-body-muted">
              Cores semânticas (<code>label</code>, <code>secondaryLabel</code>) mantêm contraste acima de 4.5:1 sobre vidro fosco.
            </p>
            <div class="hig-swatches">
              <span class="hig-swatch" style="--sw:#007aff">System Blue</span>
              <span class="hig-swatch" style="--sw:#34c759">System Green</span>
              <span class="hig-swatch" style="--sw:#ff9f0a">System Orange</span>
              <span class="hig-swatch" style="--sw:#ff3b30">System Red</span>
            </div>
          </div>
        </div>
        <div class="hig-inline-actions" role="group" aria-label="Espessura do material">
          <button type="button" class="hig-pill-btn is-active" data-set-material="regular">Regular Material</button>
          <button type="button" class="hig-pill-btn" data-set-material="thin">Thin Material</button>
          <button type="button" class="hig-pill-btn" data-set-material="thick">Thick Material</button>
        </div>
      </div>
    `,
    htmlCode: `<section class="hig-material-card" data-material="regular">
  <span class="hig-eyebrow">SF PRO · SEMANTIC SURFACE</span>
  <h3 class="hig-title">Material Translúcido</h3>
  <p class="hig-body">
    Superfícies translúcidas separam camadas sem poluir o conteúdo.
  </p>
</section>`,
    cssCode: `.hig-material-card {
  background: rgba(28, 28, 30, 0.72);
  backdrop-filter: saturate(180%) blur(20px);
  -webkit-backdrop-filter: saturate(180%) blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 18px;
  padding: 20px;
  color: var(--label-primary);
}

[data-theme="light"] .hig-material-card {
  background: rgba(255, 255, 255, 0.78);
  border-color: rgba(15, 23, 42, 0.08);
}`,
    higRules: [
      'Priorizar conteúdo sobre chrome: usar blur + separadores de 1px em vez de caixas pesadas.',
      'Usar tokens semânticos (`label`, `secondaryLabel`, `systemBackground`) em vez de hex fixo.',
      'Garantir contraste mínimo WCAG AA (4.5:1) mesmo sobre fundos coloridos.'
    ],
    pitfall:
      'Aplicar `backdrop-filter: blur()` sem fallback de opacidade suficiente — o texto fica ilegível sobre imagens claras ou muito detalhadas.',
    mnemonic:
      'Foundations = "Vidro, Voz e Contraste": material fosco dá profundidade, tipografia guia o olho e cor semântica protege o tema.'
  },
  {
    id: 'hig-patterns',
    title: 'Patterns (Ajustes, Feedback & Estados Vazios)',
    categoryLabel: 'Padrões de Fluxo',
    concept:
      'Padroniza fluxos recorrentes como telas de configurações, feedback imediato e estados vazios acionáveis.',
    whyItMatters:
      'Reduz a carga cognitiva: o usuário reconhece instantaneamente onde alterar preferências ou o que fazer quando uma lista está vazia.',
    previewHint: 'Alterne entre o estado populado e o estado vazio acionável abaixo.',
    previewHtml: `
      <div class="hig-demo-patterns">
        <div class="hig-inline-actions" style="margin-bottom: 1rem;">
          <button type="button" class="hig-pill-btn is-active" data-pattern-view="settings">Tela de Ajustes</button>
          <button type="button" class="hig-pill-btn" data-pattern-view="empty">Estado Vazio</button>
        </div>

        <div class="hig-pattern-panel" data-pattern-panel="settings">
          <div class="hig-grouped-list">
            <div class="hig-list-row">
              <div>
                <div class="hig-row-title">Backup Automático no iCloud</div>
                <div class="hig-row-sub">Sincroniza alterações em segundo plano</div>
              </div>
              <button type="button" class="hig-switch is-on" role="switch" aria-checked="true" aria-label="Backup Automático no iCloud"></button>
            </div>
            <div class="hig-list-row">
              <div>
                <div class="hig-row-title">Reduzir Movimento</div>
                <div class="hig-row-sub">Substitui transições por crossfade suave</div>
              </div>
              <button type="button" class="hig-switch" role="switch" aria-checked="false" aria-label="Reduzir Movimento"></button>
            </div>
          </div>
        </div>

        <div class="hig-pattern-panel" data-pattern-panel="empty" hidden>
          <div class="hig-empty-state">
            <div class="hig-empty-icon" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
              </svg>
            </div>
            <h4>Nenhuma nota arquivada</h4>
            <p>Notas que você arquivar aparecerão aqui para consulta rápida.</p>
            <button type="button" class="hig-btn-primary">Criar Nova Nota</button>
          </div>
        </div>
      </div>
    `,
    htmlCode: `<div class="hig-empty-state" role="status">
  <div class="hig-empty-icon" aria-hidden="true">...</div>
  <h4>Nenhuma nota arquivada</h4>
  <p>Notas que você arquivar aparecerão aqui para consulta rápida.</p>
  <button type="button" class="hig-btn-primary">Criar Nova Nota</button>
</div>`,
    cssCode: `.hig-empty-state {
  text-align: center;
  padding: 2rem 1.5rem;
  border-radius: 16px;
  background: var(--bg-surface-elevated);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.hig-btn-primary {
  background: #007aff;
  color: #ffffff;
  border: none;
  border-radius: 999px;
  padding: 0.55rem 1.15rem;
  font-weight: 600;
  cursor: pointer;
}`,
    higRules: [
      'Agrupar configurações relacionadas com rótulos claros e subtítulo explicando o efeito.',
      'Todo estado vazio precisa explicar o porquê e oferecer uma ação primária clara.',
      'Evitar botões de "Salvar" desnecessários em switches que aplicam efeito imediato.'
    ],
    pitfall:
      'Mostrar uma tela totalmente em branco ou apenas "Nenhum dado encontrado" sem orientar o próximo passo do usuário.',
    mnemonic:
      'Patterns = "Zero beco sem saída": cada tela diz onde você está e qual é o próximo toque.'
  },
  {
    id: 'hig-platforms',
    title: 'Platforms (Adaptação iOS, iPadOS & macOS)',
    categoryLabel: 'Plataformas Apple',
    concept:
      'Adapta densidade, alvos de toque, navegação e espaçamentos às convenções de cada dispositivo (iOS vs macOS).',
    whyItMatters:
      'O que funciona com cursor preciso no macOS (itens compactos de 28px e sidebar fixa) falha no toque do iOS (que exige alvos de 44pt e tab bar inferior).',
    previewHint: 'Alterne entre a simulação de layout macOS (Desktop) e iOS (Mobile).',
    previewHtml: `
      <div class="hig-demo-platforms">
        <div class="hig-inline-actions" style="margin-bottom: 1rem;">
          <button type="button" class="hig-pill-btn is-active" data-platform-mode="macos">macOS · Sidebar</button>
          <button type="button" class="hig-pill-btn" data-platform-mode="ios">iOS · Tab Bar</button>
        </div>
        <div class="hig-platform-shell" data-platform="macos">
          <aside class="hig-platform-nav">
            <span class="hig-nav-pill is-active">Hoje</span>
            <span class="hig-nav-pill">Projetos</span>
            <span class="hig-nav-pill">Ajustes</span>
          </aside>
          <div class="hig-platform-body">
            <div class="hig-platform-badge">Densidade adaptativa</div>
            <p class="hig-body-muted" data-platform-desc>
              No macOS: sidebar translúcida à esquerda, itens compactos (32px) e atalhos de teclado.
            </p>
          </div>
        </div>
      </div>
    `,
    htmlCode: `<div class="hig-platform-shell" data-platform="macos">
  <aside class="hig-platform-nav">
    <button class="hig-nav-pill is-active">Hoje</button>
    <button class="hig-nav-pill">Projetos</button>
    <button class="hig-nav-pill">Ajustes</button>
  </aside>
  <main class="hig-platform-body">...</main>
</div>`,
    cssCode: `.hig-platform-shell {
  display: grid;
  grid-template-columns: 160px 1fr;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--border-medium);
}

/* Adaptação iOS: navegação desce para Tab Bar com alvos >= 44px */
.hig-platform-shell[data-platform="ios"] {
  grid-template-columns: 1fr;
}

.hig-platform-shell[data-platform="ios"] .hig-platform-nav {
  order: 2;
  flex-direction: row;
  justify-content: space-around;
  min-height: 48px;
}`,
    higRules: [
      'No mobile (iOS): alvos táteis mínimos de 44×44px e navegação principal na parte inferior (Tab Bar).',
      'No desktop (macOS/iPadOS): sidebar fixa à esquerda e maior densidade informacional.',
      'Respeitar safe areas (`env(safe-area-inset-bottom)`) em telas com notch/home indicator.'
    ],
    pitfall:
      'Encolher um layout desktop de 3 colunas no celular sem converter a sidebar em Tab Bar ou Drawer.',
    mnemonic:
      'Platforms = "Dedão embaixo no iPhone, Sidebar à esquerda no Mac".'
  },
  {
    id: 'hig-components-controls',
    title: 'Controls (Botões, Switch, Segmented Control & Slider)',
    categoryLabel: 'Controles Interativos',
    concept:
      'Controles nativos com hierarquia clara (primário, secundário, destrutivo), estados táteis imediatos e feedback contínuo.',
    whyItMatters:
      'Controles bem desenhados comunicam exatamente o que é clicável, o estado atual e respondem no instante do pressionamento.',
    previewHint: 'Interaja com o Segmented Control, o Switch iOS e o Slider de opacidade.',
    previewHtml: `
      <div class="hig-demo-controls">
        <div class="hig-segmented" role="tablist" aria-label="Modo de exibição">
          <button type="button" class="hig-seg-btn is-active" role="tab" aria-selected="true" data-seg="Dia">Dia</button>
          <button type="button" class="hig-seg-btn" role="tab" aria-selected="false" data-seg="Semana">Semana</button>
          <button type="button" class="hig-seg-btn" role="tab" aria-selected="false" data-seg="Mês">Mês</button>
        </div>

        <div class="hig-controls-row">
          <button type="button" class="hig-btn-primary">Confirmar</button>
          <button type="button" class="hig-btn-secondary">Cancelar</button>
          <button type="button" class="hig-btn-destructive">Excluir</button>
        </div>

        <div class="hig-list-row" style="background: var(--bg-surface-elevated); border-radius: 12px; padding: 0.75rem 1rem;">
          <div>
            <div class="hig-row-title">Notificações Silenciosas</div>
            <div class="hig-row-sub" data-control-status>Visualização: Dia · Opacidade: 75%</div>
          </div>
          <button type="button" class="hig-switch is-on" role="switch" aria-checked="true" aria-label="Notificações Silenciosas"></button>
        </div>

        <label class="hig-slider-wrap">
          <span>Intensidade do vidro (<strong data-slider-val>75%</strong>)</span>
          <input type="range" min="20" max="100" value="75" class="hig-range" data-hig-slider />
        </label>
      </div>
    `,
    htmlCode: `<div class="hig-segmented" role="tablist">
  <button type="button" class="hig-seg-btn is-active" role="tab" aria-selected="true">Dia</button>
  <button type="button" class="hig-seg-btn" role="tab" aria-selected="false">Semana</button>
  <button type="button" class="hig-seg-btn" role="tab" aria-selected="false">Mês</button>
</div>

<button type="button" class="hig-switch is-on" role="switch" aria-checked="true" aria-label="Ativar"></button>`,
    cssCode: `.hig-segmented {
  display: inline-grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  background: rgba(118, 118, 128, 0.24);
  padding: 3px;
  border-radius: 10px;
}

.hig-seg-btn.is-active {
  background: var(--bg-surface);
  color: var(--text-primary);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
}

.hig-switch {
  width: 48px;
  height: 28px;
  border-radius: 999px;
  background: rgba(120, 120, 128, 0.36);
  position: relative;
  transition: background 180ms ease;
}

.hig-switch.is-on { background: #34c759; }`,
    higRules: [
      'Apenas uma ação primária destacada por contexto para evitar competição visual.',
      'Ações destrutivas usam cor semântica vermelha (`#ff3b30`) e nunca ficam coladas sem distinção.',
      'Switches têm `role="switch"` + `aria-checked` e aplicam efeito imediato.'
    ],
    pitfall:
      'Usar um Switch para opções que só passam a valer depois de clicar em "Salvar" — para isso use Checkbox.',
    mnemonic:
      'Controls = "Switch liga na hora; Segmented alterna entre 2–5 vistas irmãs".'
  },
  {
    id: 'hig-components-layout',
    title: 'Layout (Inset Grouped List & Split View)',
    categoryLabel: 'Estrutura & Layout',
    concept:
      'Organiza hierarquias complexas com listas agrupadas em cartões arredondados (Inset Grouped) e separadores alinhados ao texto.',
    whyItMatters:
      'Cria ritmo visual limpo, reduz ruído de bordas e torna telas densas fáceis de escanear em segundos.',
    previewHint: 'Clique em uma seção da sidebar para atualizar o painel de detalhes.',
    previewHtml: `
      <div class="hig-split-demo">
        <div class="hig-split-sidebar">
          <div class="hig-group-caption">GERAL</div>
          <button type="button" class="hig-split-item is-active" data-split-target="aparencia">Aparência</button>
          <button type="button" class="hig-split-item" data-split-target="privacidade">Privacidade</button>
          <button type="button" class="hig-split-item" data-split-target="atalhos">Atalhos</button>
        </div>
        <div class="hig-split-detail">
          <div class="hig-group-caption" data-split-heading>APARÊNCIA</div>
          <div class="hig-grouped-list" data-split-content>
            <div class="hig-list-row">
              <span class="hig-row-title">Tema do Sistema</span>
              <span class="hig-row-value">Automático ›</span>
            </div>
            <div class="hig-list-row">
              <span class="hig-row-title">Cor de Destaque</span>
              <span class="hig-row-value">Azul Apple ›</span>
            </div>
          </div>
        </div>
      </div>
    `,
    htmlCode: `<div class="hig-grouped-list">
  <div class="hig-list-row">
    <span class="hig-row-title">Tema do Sistema</span>
    <span class="hig-row-value">Automático ›</span>
  </div>
  <div class="hig-list-row">
    <span class="hig-row-title">Cor de Destaque</span>
    <span class="hig-row-value">Azul Apple ›</span>
  </div>
</div>`,
    cssCode: `.hig-grouped-list {
  background: var(--bg-surface-elevated);
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--border-subtle);
}

.hig-list-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.85rem 1rem;
  position: relative;
}

.hig-list-row + .hig-list-row::before {
  content: '';
  position: absolute;
  top: 0;
  left: 1rem;
  right: 0;
  height: 1px;
  background: var(--border-subtle);
}`,
    higRules: [
      'Separadores internos começam alinhados ao texto (inset à esquerda), não de ponta a ponta.',
      'Cabeçalhos de seção em caixa alta discreta (`11px`, `letter-spacing: 0.06em`) acima do grupo.',
      'Manter largura confortável de leitura (readable content guide).'
    ],
    pitfall:
      'Colocar uma caixa separada com borda grossa em volta de cada linha da lista, poluindo a tela.',
    mnemonic:
      'Layout = "Um cartão por grupo, linha fina só entre irmãos".'
  },
  {
    id: 'hig-components-dialogs',
    title: 'Dialogs (Alert Destrutivo & Sheet)',
    categoryLabel: 'Diálogos & Modais',
    concept:
      'Diferencia Alerts (interrupções breves e confirmações destrutivas) de Sheets (tarefas focadas com mais conteúdo).',
    whyItMatters:
      'Evita fadiga de popups e impede exclusões acidentais ao destacar claramente a ação destrutiva e oferecer cancelamento seguro.',
    previewHint: 'Clique para abrir a prévia de um Alert destrutivo estilo Apple.',
    previewHtml: `
      <div class="hig-demo-dialogs">
        <button type="button" class="hig-btn-destructive" data-open-alert>Simular Alert Destrutivo</button>
        <div class="hig-alert-backdrop" data-alert-backdrop hidden>
          <div class="hig-alert-box" role="alertdialog" aria-modal="true" aria-labelledby="hig-alert-title">
            <h4 id="hig-alert-title">Apagar “Projeto Alpha”?</h4>
            <p>Esta ação removerá o projeto e todos os rascunhos locais. Não pode ser desfeita.</p>
            <div class="hig-alert-actions">
              <button type="button" class="hig-alert-btn" data-close-alert>Cancelar</button>
              <button type="button" class="hig-alert-btn is-destructive" data-close-alert>Apagar Projeto</button>
            </div>
          </div>
        </div>
      </div>
    `,
    htmlCode: `<div class="hig-alert-box" role="alertdialog" aria-modal="true" aria-labelledby="alert-title">
  <h4 id="alert-title">Apagar “Projeto Alpha”?</h4>
  <p>Esta ação removerá o projeto e não pode ser desfeita.</p>
  <div class="hig-alert-actions">
    <button type="button" class="hig-alert-btn">Cancelar</button>
    <button type="button" class="hig-alert-btn is-destructive">Apagar Projeto</button>
  </div>
</div>`,
    cssCode: `.hig-alert-box {
  width: min(320px, 100%);
  background: var(--bg-surface);
  border: 1px solid var(--border-medium);
  border-radius: 16px;
  text-align: center;
  overflow: hidden;
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.45);
}

.hig-alert-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-top: 1px solid var(--border-subtle);
}

.hig-alert-btn.is-destructive {
  color: #ff3b30;
  font-weight: 700;
}`,
    higRules: [
      'Usar verbos específicos no botão ("Apagar Projeto") em vez de genéricos ("OK" / "Sim").',
      'Sempre oferecer um botão "Cancelar" seguro e suportar tecla `Escape`.',
      'Reservar Alerts apenas para decisões críticas; para formulários, usar Sheets.'
    ],
    pitfall:
      'Escrever "Tem certeza?" com botões "Sim" e "Não" — o usuário precisa reler a pergunta para não errar.',
    mnemonic:
      'Dialogs = "Verbo claro no botão, vermelho só no que destrói".'
  },
  {
    id: 'hig-components-menus',
    title: 'Menus (Pull-Down & Menu de Contexto)',
    categoryLabel: 'Menus & Ações',
    concept:
      'Menus translúcidos ancorados ao gatilho com agrupamento por separadores sutis, atalhos alinhados à direita e ações destrutivas isoladas no final.',
    whyItMatters:
      'Mantém a barra de ferramentas limpa revelando ações secundárias apenas quando o usuário precisa, sem tirar o foco do conteúdo.',
    previewHint: 'Clique no botão "Ações do Documento" para abrir o menu estilo Apple e testar os itens.',
    previewHtml: `
      <div class="hig-demo-menus">
        <div class="hig-menu-anchor">
          <button type="button" class="hig-btn-secondary" data-menu-trigger aria-haspopup="menu" aria-expanded="false">
            <span>Ações do Documento</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>

          <div class="hig-menu-popover" role="menu" data-menu-popover hidden>
            <button type="button" class="hig-menu-item" role="menuitem" data-menu-action="Duplicar">
              <span>Duplicar</span>
              <kbd class="hig-kbd">⌘D</kbd>
            </button>
            <button type="button" class="hig-menu-item" role="menuitem" data-menu-action="Renomear">
              <span>Renomear…</span>
              <kbd class="hig-kbd">↩</kbd>
            </button>
            <button type="button" class="hig-menu-item" role="menuitem" data-menu-action="Exportar PDF">
              <span>Exportar como PDF</span>
              <kbd class="hig-kbd">⇧⌘E</kbd>
            </button>
            <div class="hig-menu-separator" role="separator"></div>
            <button type="button" class="hig-menu-item is-destructive" role="menuitem" data-menu-action="Mover para o Lixo">
              <span>Mover para o Lixo</span>
              <kbd class="hig-kbd">⌘⌫</kbd>
            </button>
          </div>
        </div>
        <div class="hig-feedback-chip" data-menu-feedback>Última ação: nenhuma</div>
      </div>
    `,
    htmlCode: `<div class="hig-menu-anchor">
  <button type="button" aria-haspopup="menu" aria-expanded="true">
    Ações do Documento ▾
  </button>

  <div class="hig-menu-popover" role="menu">
    <button type="button" class="hig-menu-item" role="menuitem">
      <span>Duplicar</span>
      <kbd>⌘D</kbd>
    </button>
    <button type="button" class="hig-menu-item" role="menuitem">
      <span>Renomear…</span>
      <kbd>↩</kbd>
    </button>
    <div class="hig-menu-separator" role="separator"></div>
    <button type="button" class="hig-menu-item is-destructive" role="menuitem">
      <span>Mover para o Lixo</span>
      <kbd>⌘⌫</kbd>
    </button>
  </div>
</div>`,
    cssCode: `.hig-menu-popover {
  min-width: 230px;
  padding: 6px;
  border-radius: 14px;
  background: rgba(28, 28, 30, 0.88);
  backdrop-filter: saturate(180%) blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.42);
  transform-origin: top left;
}

.hig-menu-item {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 10px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: var(--text-primary);
  font-size: 0.85rem;
  cursor: pointer;
}

.hig-menu-item:hover { background: #007aff; color: #ffffff; }
.hig-menu-item.is-destructive { color: #ff453a; }
.hig-menu-item.is-destructive:hover { background: #ff3b30; color: #ffffff; }`,
    higRules: [
      'Ações destrutivas ficam sempre na última seção, separadas por um divisor (`role="separator"`).',
      'Itens que abrem uma janela/etapa extra levam reticências no rótulo (ex.: `Renomear…`).',
      'Escalar o popover a partir do gatilho (`transform-origin`), nunca do centro da tela.'
    ],
    pitfall:
      'Misturar ações destrutivas no meio do menu sem separador ou esquecer `Escape` e clique fora para fechar.',
    mnemonic:
      'Menus = "Verbos curtos em cima, divisor no meio, perigo vermelho embaixo".'
  },
  {
    id: 'hig-components-content',
    title: 'Content (Cards de Mídia & Coleções)',
    categoryLabel: 'Conteúdo & Mídia',
    concept:
      'Apresenta conteúdo visual com proporção consistente, hierarquia de título/metadados limpa e zero excesso de badges.',
    whyItMatters:
      'Em galerias e catálogos, o conteúdo é o protagonista — o container deve recuar e deixar imagem e título brilharem.',
    previewHint: 'Exemplo de card de coleção estilo Apple TV / App Store com proporção fixa.',
    previewHtml: `
      <div class="hig-content-card">
        <div class="hig-media-thumb" aria-hidden="true">
          <span class="hig-media-pill">WWDC · DESIGN</span>
          <div class="hig-media-art">Fluid UI</div>
        </div>
        <div class="hig-content-meta">
          <div class="hig-eyebrow">COLEÇÃO EM DESTAQUE</div>
          <h4>Designing Fluid Interfaces</h4>
          <p class="hig-body-muted">Gestos contínuos, física de molas e transições interrompíveis.</p>
        </div>
      </div>
    `,
    htmlCode: `<article class="hig-content-card">
  <div class="hig-media-thumb">
    <span class="hig-media-pill">WWDC · DESIGN</span>
  </div>
  <div class="hig-content-meta">
    <span class="hig-eyebrow">COLEÇÃO EM DESTAQUE</span>
    <h4>Designing Fluid Interfaces</h4>
    <p>Gestos contínuos, física de molas e transições interrompíveis.</p>
  </div>
</article>`,
    cssCode: `.hig-content-card {
  max-width: 340px;
  border-radius: 18px;
  overflow: hidden;
  background: var(--bg-surface-elevated);
  border: 1px solid var(--border-subtle);
}

.hig-media-thumb {
  aspect-ratio: 16 / 9;
  background: linear-gradient(135deg, #007aff, #5856d6, #af52de);
  padding: 1rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}`,
    higRules: [
      'Usar `aspect-ratio` fixo para evitar saltos de layout (CLS) enquanto mídias carregam.',
      'Limitar a 3 níveis de texto por card: eyebrow, título e 1 linha de descrição.',
      'Arredondamento concêntrico: raio interno menor que o raio externo do card.'
    ],
    pitfall:
      'Encher o card com 6 tags coloridas, 4 botões e texto de 5 linhas competindo com a imagem.',
    mnemonic:
      'Content = "Imagem manda, 3 níveis de texto acompanham".'
  },
  {
    id: 'hig-components-search',
    title: 'Search (Busca com Escopo & Limpeza Rápida)',
    categoryLabel: 'Busca & Filtros',
    concept:
      'Campo de busca em pílula com ícone integrado, botão de limpar instantâneo e escopos (scope bar) para refinar resultados sem recarregar.',
    whyItMatters:
      'A busca é o atalho principal em apps ricos em conteúdo; feedback em tempo real reduz fricção drasticamente.',
    previewHint: 'Digite no campo ou alterne o escopo para filtrar os itens ao vivo.',
    previewHtml: `
      <div class="hig-demo-search">
        <div class="hig-search-bar">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input type="text" class="hig-search-field" placeholder="Buscar componentes Apple..." data-hig-search aria-label="Buscar componentes Apple" />
          <button type="button" class="hig-search-clear" data-hig-search-clear hidden aria-label="Limpar busca">×</button>
        </div>
        <div class="hig-segmented" style="margin-top: 0.65rem;">
          <button type="button" class="hig-seg-btn is-active" data-search-scope="all">Todos</button>
          <button type="button" class="hig-seg-btn" data-search-scope="ios">iOS</button>
          <button type="button" class="hig-seg-btn" data-search-scope="macos">macOS</button>
        </div>
        <ul class="hig-search-results" data-hig-search-list>
          <li data-scope="ios">Tab Bar · Navegação inferior iOS</li>
          <li data-scope="macos">Menu Bar Extra · Barra superior macOS</li>
          <li data-scope="ios">Bottom Sheet · Folha deslizante iOS</li>
          <li data-scope="macos">Split View · Painel lateral macOS</li>
        </ul>
      </div>
    `,
    htmlCode: `<div class="hig-search-bar">
  <svg aria-hidden="true">...</svg>
  <input type="search" placeholder="Buscar componentes..." aria-label="Buscar" />
  <button type="button" class="hig-search-clear" aria-label="Limpar">×</button>
</div>`,
    cssCode: `.hig-search-bar {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.85rem;
  border-radius: 12px;
  background: rgba(118, 118, 128, 0.2);
}

.hig-search-bar:focus-within {
  box-shadow: 0 0 0 3px rgba(0, 122, 255, 0.35);
}`,
    higRules: [
      'Exibir botão de limpeza (`×`) assim que houver texto digitado.',
      'Oferecer escopos (Scope Bar) quando a busca cobre categorias distintas.',
      'Filtrar instantaneamente e mostrar estado vazio claro quando não houver correspondência.'
    ],
    pitfall:
      'Exigir que o usuário aperte um botão "Pesquisar" em listas locais já carregadas em memória.',
    mnemonic:
      'Search = "Digita, filtra na hora, limpa em 1 toque".'
  },
  {
    id: 'hig-components-status',
    title: 'Status (Progresso Determinado & Activity Indicator)',
    categoryLabel: 'Status & Feedback',
    concept:
      'Comunica progresso com barras determinadas quando a duração é conhecida e spinners discretos quando é indeterminada.',
    whyItMatters:
      'Mantém o usuário confiante de que o sistema não travou, sem gerar ansiedade com barras falsas.',
    previewHint: 'Clique em "Simular Progresso" para ver a barra determinada avançar até concluir.',
    previewHtml: `
      <div class="hig-demo-status">
        <div class="hig-status-card">
          <div class="hig-status-top">
            <span class="hig-row-title">Sincronizando biblioteca</span>
            <span class="hig-row-value" data-progress-label>42%</span>
          </div>
          <div class="hig-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="42" data-progress-track>
            <div class="hig-progress-fill" style="width: 42%" data-progress-fill></div>
          </div>
          <div class="hig-status-footer">
            <span class="hig-spinner" aria-hidden="true"></span>
            <span class="hig-row-sub" data-progress-caption>Enviando 12 de 28 arquivos…</span>
          </div>
        </div>
        <button type="button" class="hig-pill-btn" data-run-progress>Simular Conclusão (100%)</button>
      </div>
    `,
    htmlCode: `<div class="hig-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="42">
  <div class="hig-progress-fill" style="width: 42%"></div>
</div>`,
    cssCode: `.hig-progress-track {
  width: 100%;
  height: 6px;
  border-radius: 999px;
  background: rgba(118, 118, 128, 0.28);
  overflow: hidden;
}

.hig-progress-fill {
  height: 100%;
  border-radius: inherit;
  background: #007aff;
  transition: width 320ms cubic-bezier(0.22, 1, 0.36, 1);
}`,
    higRules: [
      'Usar `role="progressbar"` com `aria-valuenow` atualizado para leitores de tela.',
      'Preferir barra determinada sempre que for possível calcular a porcentagem.',
      'Transicionar suavemente para o estado de conclusão (cor verde + texto claro).'
    ],
    pitfall:
      'Mostrar um spinner genérico infinito para uploads de arquivo em que o percentual real já está disponível.',
    mnemonic:
      'Status = "Sabe o fim? Barra. Não sabe? Spinner discreto".'
  },
  {
    id: 'hig-components-system',
    title: 'System Experiences (Widgets & Notificações)',
    categoryLabel: 'Experiências de Sistema',
    concept:
      'Widgets são "olháveis" (glanceable): exibem 1 informação principal com clareza imediata, sem virar um mini-app lotado.',
    whyItMatters:
      'Notificações e widgets competem por milissegundos de atenção; concisão e hierarquia numérica tornam o dado útil de relance.',
    previewHint: 'Exemplo de Widget pequeno estilo iOS/macOS com métrica principal e progresso circular.',
    previewHtml: `
      <div class="hig-widget-small">
        <div class="hig-widget-header">
          <span class="hig-widget-app">FOCO DIÁRIO</span>
          <span class="hig-widget-dot" aria-hidden="true"></span>
        </div>
        <div class="hig-widget-metric">4h 20m</div>
        <div class="hig-widget-sub">Meta: 5h · 86% concluído</div>
        <div class="hig-progress-track" style="margin-top: auto;">
          <div class="hig-progress-fill" style="width: 86%; background: #34c759;"></div>
        </div>
      </div>
    `,
    htmlCode: `<article class="hig-widget-small" aria-label="Widget de Foco Diário">
  <header class="hig-widget-header">
    <span>FOCO DIÁRIO</span>
  </header>
  <div class="hig-widget-metric">4h 20m</div>
  <div class="hig-widget-sub">Meta: 5h · 86% concluído</div>
</article>`,
    cssCode: `.hig-widget-small {
  width: 210px;
  height: 170px;
  padding: 1rem;
  border-radius: 22px;
  background: linear-gradient(155deg, rgba(52, 199, 89, 0.18), var(--bg-surface-elevated));
  border: 1px solid rgba(52, 199, 89, 0.3);
  display: flex;
  flex-direction: column;
}

.hig-widget-metric {
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  margin-top: 0.4rem;
}`,
    higRules: [
      'Focar em 1 métrica principal legível em menos de 1 segundo (glanceability).',
      'Usar cantos generosos (`22px`) e margens internas consistentes.',
      'Evitar colocar múltiplos botões minúsculos dentro de um widget pequeno.'
    ],
    pitfall:
      'Tentar colocar uma tela inteira com formulário e scroll dentro de um widget.',
    mnemonic:
      'System = "Widget é relógio de pulso, não planilha".'
  },
  {
    id: 'hig-inputs',
    title: 'Inputs (Teclado, Foco Visível & Hit Targets ≥ 44px)',
    categoryLabel: 'Entrada & Acessibilidade',
    concept:
      'Garante que toda interação funcione perfeitamente por toque, mouse e teclado, com anel de foco claro e áreas clicáveis confortáveis.',
    whyItMatters:
      'Acessibilidade e velocidade para usuários avançados andam juntas: teclado (`Tab`, `Enter`, `⌘K`) e alvos ≥ 44px beneficiam todos.',
    previewHint: 'Use a tecla Tab para navegar nos botões abaixo e observar o anel de foco estilo macOS.',
    previewHtml: `
      <div class="hig-demo-inputs">
        <div class="hig-inputs-bar">
          <button type="button" class="hig-target-btn">
            <span>Busca Rápida</span>
            <kbd class="hig-kbd">⌘K</kbd>
          </button>
          <button type="button" class="hig-target-btn">
            <span>Nova Tarefa</span>
            <kbd class="hig-kbd">⌘N</kbd>
          </button>
          <button type="button" class="hig-target-btn">
            <span>Preferências</span>
            <kbd class="hig-kbd">⌘,</kbd>
          </button>
        </div>
        <p class="hig-row-sub" style="margin-top: 0.6rem;">
          Cada alvo tem altura mínima de <code>44px</code> e anel <code>:focus-visible</code> de alto contraste.
        </p>
      </div>
    `,
    htmlCode: `<button type="button" class="hig-target-btn">
  <span>Busca Rápida</span>
  <kbd>⌘K</kbd>
</button>`,
    cssCode: `.hig-target-btn {
  min-height: 44px;
  min-width: 44px;
  padding: 0 14px;
  border-radius: 12px;
  border: 1px solid var(--border-medium);
  background: var(--bg-surface-elevated);
  color: var(--text-primary);
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
}

.hig-target-btn:focus-visible {
  outline: 3px solid #007aff;
  outline-offset: 2px;
}`,
    higRules: [
      'Manter área clicável mínima de 44×44px em controles interativos.',
      'Usar `:focus-visible` com anel de foco nítido — nunca remover `outline: none` sem substituto.',
      'Expor atalhos de teclado previsíveis (`⌘K`, `⌘N`, `⌘,`, `Esc`).'
    ],
    pitfall:
      'Colocar `outline: none` globalmente no CSS e quebrar toda a navegação por teclado.',
    mnemonic:
      'Inputs = "44px no dedo, anel azul no Tab".'
  },
  {
    id: 'hig-technologies',
    title: 'Technologies (Haptics, iCloud Sync & Biometria)',
    categoryLabel: 'Tecnologias Apple',
    concept:
      'Integra recursos de plataforma (feedback háptico, sincronização iCloud, biometria/Passkeys) de forma discreta e confiável.',
    whyItMatters:
      'Pequenos sinais visuais e táteis confirmam estados críticos (ex.: salvo na nuvem, autenticado) sem interromper o fluxo.',
    previewHint: 'Clique no botão para simular uma confirmação biométrica + feedback háptico visual.',
    previewHtml: `
      <div class="hig-demo-tech">
        <button type="button" class="hig-tech-pill" data-tech-trigger>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            <path d="m9 12 2 2 4-4"></path>
          </svg>
          <span data-tech-label>Confirmar com Passkey / Face ID</span>
        </button>
      </div>
    `,
    htmlCode: `<button type="button" class="hig-tech-pill">
  <svg aria-hidden="true">...</svg>
  <span>Confirmar com Passkey / Face ID</span>
</button>`,
    cssCode: `.hig-tech-pill {
  min-height: 46px;
  padding: 0 1.2rem;
  border-radius: 999px;
  border: 1px solid rgba(52, 199, 89, 0.35);
  background: rgba(52, 199, 89, 0.14);
  color: var(--text-primary);
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-weight: 600;
  transition: transform 120ms ease, background 200ms ease;
}

.hig-tech-pill:active { transform: scale(0.97); }`,
    higRules: [
      'Solicitar permissões e biometria apenas no momento exato em que o usuário aciona a função.',
      'Sempre oferecer fallback claro quando hardware/recurso não estiver disponível.',
      'Sincronizar em segundo plano sem bloquear a interface com modais de "Salvando…".'
    ],
    pitfall:
      'Pedir permissão de notificações ou localização na abertura do app, antes de explicar o benefício.',
    mnemonic:
      'Technologies = "Valor primeiro, permissão depois".'
  },
  {
    id: 'hig-project-context',
    title: 'Project Context (.agents/apple-design-context.md)',
    categoryLabel: 'Contexto do Projeto',
    concept:
      'Arquivo curto de contexto salvo no repositório para que todas as outras 13 skills HIG conheçam sua plataforma, tema e restrições sem repetir perguntas.',
    whyItMatters:
      'Acelera revisões futuras: toda vez que você chamar `hig-components-*` ou `hig-patterns`, o agente já sabe qual stack e público você atende.',
    previewHint: 'Estrutura recomendada do arquivo `.agents/apple-design-context.md` para salvar no seu projeto.',
    previewHtml: `
      <div class="hig-context-doc">
        <div class="hig-context-header">
          <code>.agents/apple-design-context.md</code>
          <span class="hig-media-pill" style="background: rgba(16,185,129,0.18); color: #10b981;">Lido automaticamente</span>
        </div>
        <ul class="hig-context-list">
          <li><strong>Plataforma alvo:</strong> Web Desktop + Mobile (Next.js / TypeScript)</li>
          <li><strong>Temas:</strong> Dark Mode padrão + Light Mode com tokens CSS</li>
          <li><strong>Acessibilidade:</strong> WCAG AA, foco visível e <code>prefers-reduced-motion</code></li>
          <li><strong>Linguagem visual:</strong> Superfícies translúcidas sutis, tipografia limpa e alvos ≥ 44px</li>
        </ul>
      </div>
    `,
    htmlCode: `<!-- Exemplo de .agents/apple-design-context.md -->
# Apple Design Context

- **Plataforma:** Web (Desktop + Mobile responsivo)
- **Stack:** TypeScript, HTML semântico, CSS Tokens
- **Temas:** Dark (padrão) e Light via \`[data-theme="light"]\`
- **Acessibilidade:** WCAG AA, navegação por teclado, Reduce Motion`,
    cssCode: `/* Dica: mantenha tokens globais alinhados ao arquivo de contexto */
:root {
  --hig-accent: #007aff;
  --hig-destructive: #ff3b30;
  --hig-success: #34c759;
  --hig-radius-card: 16px;
}`,
    higRules: [
      'Documentar plataforma alvo, temas suportados e nível de acessibilidade em poucas linhas.',
      'Salvar em `.agents/apple-design-context.md` na raiz do projeto.',
      'Atualizar o arquivo sempre que o design system ganhar novas convenções.'
    ],
    pitfall:
      'Escrever um documento gigante de 500 linhas — mantenha curto e escaneável para economizar contexto do agente.',
    mnemonic:
      'Project Context = "Crachá do projeto": o agente lê 1 vez e já sabe as regras da casa.'
  }
];

export function getAppleHigExampleById(id: string): AppleHigExample | undefined {
  return APPLE_HIG_EXAMPLES.find((item) => item.id === id);
}
