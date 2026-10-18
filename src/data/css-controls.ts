export type CssControlCategory =
  | 'all'
  | 'borders'
  | 'radius'
  | 'shadows'
  | 'focus'
  | 'surface'
  | 'dimension'
  | 'interaction'
  | 'overflow';

export type ComponentTarget =
  | 'all'
  | 'button'
  | 'card'
  | 'input'
  | 'modal'
  | 'badge'
  | 'tooltip'
  | 'dropdown'
  | 'table'
  | 'switch'
  | 'avatar';

export interface CssControlCategoryInfo {
  readonly id: CssControlCategory;
  readonly label: string;
  readonly iconSvg: string;
}

export interface ComponentTargetInfo {
  readonly id: ComponentTarget;
  readonly label: string;
  readonly iconSvg: string;
}

export interface CssControlItem {
  readonly id: string;
  readonly name: string;
  readonly ptName: string;
  readonly category: Exclude<CssControlCategory, 'all'>;
  readonly categoryLabel: string;
  readonly properties: readonly string[];
  readonly targetComponents: readonly Exclude<ComponentTarget, 'all'>[];
  readonly targetComponentsLabels: readonly string[];
  readonly concept: string;
  readonly purpose: string;
  readonly goodPractice: string;
  readonly commonPitfall: string;
  readonly mnemonic: string;
  readonly htmlSnippet: string;
  readonly cssSnippet: string;
  readonly renderInteractive: (container: HTMLElement) => void;
}

export const CSS_CONTROL_CATEGORIES: readonly CssControlCategoryInfo[] = [
  {
    id: 'all',
    label: 'Todos os Controles',
    iconSvg: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`
  },
  {
    id: 'borders',
    label: 'Bordas & Traços',
    iconSvg: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" stroke-dasharray="4 2"/><line x1="3" y1="9" x2="21" y2="9"/></svg>`
  },
  {
    id: 'radius',
    label: 'Curvatura & Cantos',
    iconSvg: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20V10a6 6 0 0 1 6-6h10"/></svg>`
  },
  {
    id: 'shadows',
    label: 'Sombras & Elevação',
    iconSvg: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/></svg>`
  },
  {
    id: 'focus',
    label: 'Contorno & Foco',
    iconSvg: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`
  },
  {
    id: 'surface',
    label: 'Superfície & Vidro',
    iconSvg: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z"/><path d="m5 2 5 5"/></svg>`
  },
  {
    id: 'interaction',
    label: 'Microinterações & Movimento',
    iconSvg: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`
  },
  {
    id: 'dimension',
    label: 'Dimensões & Box Model',
    iconSvg: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 7 4 4 7 4"/><polyline points="20 7 20 4 17 4"/><polyline points="4 17 4 20 7 20"/><polyline points="20 17 20 20 17 20"/></svg>`
  },
  {
    id: 'overflow',
    label: 'Transbordo & Recorte',
    iconSvg: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 21a4 4 0 0 1-4-4V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v12a4 4 0 0 1-4 4Zm0 0h12a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-3"/></svg>`
  }
];

export const COMPONENT_TARGETS: readonly ComponentTargetInfo[] = [
  {
    id: 'all',
    label: 'Todos os Componentes',
    iconSvg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 14.14 14.14"/></svg>`
  },
  {
    id: 'button',
    label: 'Botões',
    iconSvg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="6" width="18" height="12" rx="3"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`
  },
  {
    id: 'card',
    label: 'Cards',
    iconSvg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`
  },
  {
    id: 'input',
    label: 'Inputs',
    iconSvg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><line x1="7" y1="12" x2="11" y2="12"/></svg>`
  },
  {
    id: 'modal',
    label: 'Modais & Diálogos',
    iconSvg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><line x1="4" y1="9" x2="20" y2="9"/><line x1="16" y1="6" x2="18" y2="6"/></svg>`
  },
  {
    id: 'badge',
    label: 'Badges & Chips',
    iconSvg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/></svg>`
  },
  {
    id: 'tooltip',
    label: 'Tooltips & Popovers',
    iconSvg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`
  },
  {
    id: 'dropdown',
    label: 'Dropdowns & Menus',
    iconSvg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>`
  },
  {
    id: 'table',
    label: 'Tabelas & Grids',
    iconSvg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`
  },
  {
    id: 'switch',
    label: 'Switches & Toggles',
    iconSvg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="6"/><circle cx="8" cy="12" r="3"/></svg>`
  },
  {
    id: 'avatar',
    label: 'Avatares & Mídia',
    iconSvg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="7" r="4"/><path d="M5.5 21a8.38 8.38 0 0 1 13 0"/></svg>`
  }
];

export const CSS_CONTROLS_DATA: readonly CssControlItem[] = [
  // 1. ESTILOS DE TRAÇO DE BORDA
  {
    id: 'border-styles',
    name: 'Estilos de Traçado (border-style)',
    ptName: 'Tipos de Traço de Borda: Solid, Dashed, Dotted, Double',
    category: 'borders',
    categoryLabel: 'Bordas & Traços',
    properties: ['border-style', 'border-width', 'border-color'],
    targetComponents: ['button', 'card', 'input', 'badge', 'table'],
    targetComponentsLabels: [
      'Áreas de Drag & Drop (Dashed)',
      'Botões Vazados / Ghost',
      'Cards de Adicionar Item',
      'Separadores & Divisores de Tabela'
    ],
    concept: 'Define o padrão geométrico do traçado perimetral de um elemento, variando de linhas contínuas a segmentadas ou duplas.',
    purpose: 'Diferenciar estados de ação primária versus vazada e sinalizar zonas interativas de soltura de arquivos (upload dropzones) ou criação de novos itens.',
    goodPractice: 'Utilize `dashed` quase exclusivamente para áreas pontilhadas de drag-and-drop ou placeholders vazios; use `solid` para estrutura e contraste nítido.',
    commonPitfall: 'Usar `border-style: dotted` com larguras grossas cria círculos disformes que prejudicam a legibilidade e parecem erro de renderização.',
    mnemonic: 'Solid é o muro de tijolos firme; Dashed é a linha da pista avisando onde estacionar ou soltar arquivos.',
    htmlSnippet: `<div class="dropzone-box">
  <span class="icon">📁</span>
  <p>Arraste arquivos ou clique para upload</p>
</div>
<button class="btn-outlined">Ação Secundária</button>`,
    cssSnippet: `.dropzone-box {
  border: 2px dashed var(--brand-primary);
  border-radius: var(--radius-lg);
  background: var(--brand-primary-subtle);
  padding: 2rem;
  text-align: center;
}

.btn-outlined {
  border: 1px solid var(--border-medium);
  background: transparent;
  color: var(--text-primary);
}`,
    renderInteractive: (container: HTMLElement) => {
      container.innerHTML = `
        <div class="ctrl-demo-wrapper">
          <div class="ctrl-demo-toolbar">
            <span class="ctrl-demo-label">Estilo:</span>
            <div class="ctrl-btn-group" id="bs-style-btns">
              <button type="button" class="ctrl-micro-btn is-active" data-val="dashed">dashed</button>
              <button type="button" class="ctrl-micro-btn" data-val="solid">solid</button>
              <button type="button" class="ctrl-micro-btn" data-val="dotted">dotted</button>
              <button type="button" class="ctrl-micro-btn" data-val="double">double</button>
            </div>
          </div>
          <div class="ctrl-live-box" id="bs-target" style="border: 2px dashed var(--brand-primary); padding: 1.25rem; border-radius: 8px; text-align: center; background: rgba(99, 102, 241, 0.06); transition: all 0.2s ease;">
            <div style="font-size: 1.5rem; margin-bottom: 0.25rem;">📤</div>
            <strong style="display: block; font-size: 0.875rem; color: var(--text-primary);">Zona de Upload / Dropzone</strong>
            <span style="font-size: 0.75rem; color: var(--text-secondary);">border: 2px <span id="bs-code-val">dashed</span> var(--brand-primary)</span>
          </div>
        </div>
      `;
      const target = container.querySelector<HTMLElement>('#bs-target');
      const codeVal = container.querySelector<HTMLElement>('#bs-code-val');
      const buttons = container.querySelectorAll<HTMLButtonElement>('#bs-style-btns button');
      buttons.forEach(btn => {
        btn.addEventListener('click', () => {
          buttons.forEach(b => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          const style = btn.getAttribute('data-val') || 'dashed';
          if (target) {
            target.style.borderStyle = style;
            target.style.borderWidth = style === 'double' ? '4px' : '2px';
          }
          if (codeVal) codeVal.textContent = style;
        });
      });
    }
  },

  // 2. BORDAS DIRECIONAIS & TARJAS DE ESTADO
  {
    id: 'directional-borders',
    name: 'Bordas Direcionais (border-left/top/bottom)',
    ptName: 'Bordas Unilaterais & Tarjas Indicadoras de Status',
    category: 'borders',
    categoryLabel: 'Bordas & Traços',
    properties: ['border-left-width', 'border-left-color', 'border-bottom', 'border-top'],
    targetComponents: ['modal', 'card', 'badge', 'input', 'dropdown'],
    targetComponentsLabels: [
      'Toasts & Callouts de Notificação (Tarja Lateral)',
      'Abas / Tabs Ativas (Indicador Inferior)',
      'Campos de Busca Minimalistas (Underline)',
      'Cards com Destaque de Prioridade'
    ],
    concept: 'Aplicação de borda em apenas uma das 4 faces do elemento para sinalizar status sem poluir o visual perimetral completo.',
    purpose: 'Criar callouts de feedback visual imediato (sucesso verde, erro vermelho, aviso amarelo) e indicadores elegantes de aba selecionada.',
    goodPractice: 'Use espessura entre 3px e 4px para tarjas laterais indicadoras e garanta contraste suficiente com a superfície interna.',
    commonPitfall: 'Esquecer de zerar as outras bordas (`border: none; border-left: 4px solid ...`) causando bordas acidentais de 1px cinza em navegadores legados.',
    mnemonic: 'Pense no marcador de página adesivo: você só cola a tira colorida na borda de um lado do livro.',
    htmlSnippet: `<div class="callout callout-success">
  <strong>Operação Concluída</strong>
  <p>Suas alterações foram sincronizadas na nuvem.</p>
</div>`,
    cssSnippet: `.callout {
  border: 1px solid var(--border-subtle);
  border-left: 4px solid var(--color-success);
  border-radius: var(--radius-md);
  padding: 1rem;
  background: var(--bg-surface-elevated);
}`,
    renderInteractive: (container: HTMLElement) => {
      container.innerHTML = `
        <div class="ctrl-demo-wrapper">
          <div class="ctrl-demo-toolbar">
            <span class="ctrl-demo-label">Status:</span>
            <div class="ctrl-btn-group" id="dir-status-btns">
              <button type="button" class="ctrl-micro-btn is-active" data-color="var(--color-success)" data-label="Sucesso">Sucesso</button>
              <button type="button" class="ctrl-micro-btn" data-color="var(--color-warning)" data-label="Aviso">Aviso</button>
              <button type="button" class="ctrl-micro-btn" data-color="var(--color-danger)" data-label="Erro">Erro</button>
              <button type="button" class="ctrl-micro-btn" data-color="var(--brand-primary)" data-label="Info">Info</button>
            </div>
          </div>
          <div id="dir-target-box" style="border: 1px solid var(--border-subtle); border-left: 4px solid var(--color-success); border-radius: 8px; padding: 0.875rem 1rem; background: var(--bg-surface-elevated); transition: border-left-color 0.2s ease;">
            <div style="display: flex; align-items: center; justify-content: space-between;">
              <strong id="dir-title" style="font-size: 0.875rem; color: var(--color-success);">Toast de Notificação (Sucesso)</strong>
              <span style="font-size: 0.75rem; color: var(--text-muted); font-family: var(--font-mono);">border-left: 4px solid</span>
            </div>
            <p style="margin: 0.25rem 0 0; font-size: 0.8125rem; color: var(--text-secondary);">
              Tarja lateral comunica o estado sem necessitar de ícones pesados ou preenchimentos estridentes.
            </p>
          </div>
        </div>
      `;
      const box = container.querySelector<HTMLElement>('#dir-target-box');
      const title = container.querySelector<HTMLElement>('#dir-title');
      const buttons = container.querySelectorAll<HTMLButtonElement>('#dir-status-btns button');
      buttons.forEach(btn => {
        btn.addEventListener('click', () => {
          buttons.forEach(b => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          const color = btn.getAttribute('data-color') || 'var(--color-success)';
          const label = btn.getAttribute('data-label') || 'Sucesso';
          if (box) box.style.borderLeftColor = color;
          if (title) {
            title.style.color = color;
            title.textContent = `Toast de Notificação (${label})`;
          }
        });
      });
    }
  },

  // 3. ESCALA DE CURVATURA UNIFORME (BORDER-RADIUS)
  {
    id: 'border-radius-scale',
    name: 'Escala de Curvatura (border-radius)',
    ptName: 'Graus de Arredondamento: Sharp (0px), Micro (4px), Padrão (8px) e Pill (9999px)',
    category: 'radius',
    categoryLabel: 'Curvatura & Cantos',
    properties: ['border-radius'],
    targetComponents: ['button', 'card', 'input', 'badge', 'modal', 'switch', 'avatar'],
    targetComponentsLabels: [
      'Botões (Padrão 8px / Pill 9999px)',
      'Inputs & Textareas (6px - 8px)',
      'Cards & Modais (8px - 16px)',
      'Badges, Chips & Toggles (9999px)',
      'Avatares Circulares (50% ou 9999px)'
    ],
    concept: 'Curva os 4 cantos de um elemento através de um arco de círculo, transformando silhuetas rígidas em formas suaves e acolhedoras.',
    purpose: 'Ditar o tom emocional da interface: 0px soa técnico/financeiro rígido; 8px é o padrão corporativo moderno; 9999px (pill) soa amigável e tátil.',
    goodPractice: 'Defina tokens consistentes (`--radius-sm: 4px`, `--radius-md: 8px`, `--radius-full: 9999px`) e evite valores arbitrários soltos no CSS.',
    commonPitfall: 'Usar `border-radius: 50%` em retângulos achata a curvatura em elipses ovais deformadas. Para formato pílula uniforme, use sempre `border-radius: 9999px`.',
    mnemonic: 'Pill é o comprimido: não importa quão comprido seja, as extremidades permanecem perfeitamente circulares com 9999px.',
    htmlSnippet: `<button class="btn btn-sharp">0px Sharp</button>
<button class="btn btn-default">8px Modern</button>
<button class="btn btn-pill">9999px Pill</button>`,
    cssSnippet: `.btn-sharp   { border-radius: 0px; }
.btn-micro   { border-radius: 4px; }
.btn-default { border-radius: 8px; }
.btn-soft    { border-radius: 16px; }
.btn-pill    { border-radius: 9999px; }`,
    renderInteractive: (container: HTMLElement) => {
      container.innerHTML = `
        <div class="ctrl-demo-wrapper">
          <div class="ctrl-demo-toolbar">
            <span class="ctrl-demo-label">Raio:</span>
            <input type="range" min="0" max="40" value="8" id="radius-slider" class="ui-slider" style="flex: 1; max-width: 140px;">
            <span id="radius-val-text" style="font-family: var(--font-mono); font-size: 0.8125rem; color: var(--brand-primary); font-weight: 600;">8px</span>
            <button type="button" class="ctrl-micro-btn" id="btn-pill-shortcut" style="margin-left: 0.5rem;">Pill (9999px)</button>
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 0.75rem; margin-top: 0.5rem;">
            <div id="demo-r-btn" class="ctrl-interactive-sample" style="background: var(--brand-primary); color: white; padding: 0.625rem; text-align: center; font-size: 0.8125rem; font-weight: 600; border-radius: 8px; transition: border-radius 0.15s ease;">
              Botão
            </div>
            <div id="demo-r-input" class="ctrl-interactive-sample" style="background: var(--bg-surface); border: 1px solid var(--border-medium); color: var(--text-secondary); padding: 0.625rem; text-align: center; font-size: 0.8125rem; border-radius: 8px; transition: border-radius 0.15s ease;">
              Input de Busca
            </div>
            <div id="demo-r-badge" class="ctrl-interactive-sample" style="background: var(--color-success-subtle); border: 1px solid var(--color-success); color: var(--color-success); padding: 0.625rem; text-align: center; font-size: 0.8125rem; font-weight: 600; border-radius: 8px; transition: border-radius 0.15s ease;">
              Chip / Tag
            </div>
          </div>
        </div>
      `;
      const slider = container.querySelector<HTMLInputElement>('#radius-slider');
      const valText = container.querySelector<HTMLElement>('#radius-val-text');
      const pillBtn = container.querySelector<HTMLButtonElement>('#btn-pill-shortcut');
      const samples = container.querySelectorAll<HTMLElement>('.ctrl-interactive-sample');

      const setRadius = (rad: string) => {
        samples.forEach(s => s.style.borderRadius = rad);
        if (valText) valText.textContent = rad;
      };

      slider?.addEventListener('input', () => {
        setRadius(`${slider.value}px`);
      });

      pillBtn?.addEventListener('click', () => {
        setRadius('9999px');
        if (slider) slider.value = '40';
      });
    }
  },

  // 4. CANTOS ASSIMÉTRICOS & DIRECIONAIS
  {
    id: 'asymmetric-corners',
    name: 'Cantos Assimétricos & Direcionais',
    ptName: 'Curvaturas Independentes por Vértice',
    category: 'radius',
    categoryLabel: 'Curvatura & Cantos',
    properties: [
      'border-top-left-radius',
      'border-top-right-radius',
      'border-bottom-right-radius',
      'border-bottom-left-radius'
    ],
    targetComponents: ['tooltip', 'modal', 'card', 'button', 'dropdown'],
    targetComponentsLabels: [
      'Balões de Mensagem / Chat (Bico na Ponta)',
      'Bottom Sheets Mobile (Arredonda Apenas Topo)',
      'Segmented Control & Botões Acoplados',
      'Menus Suspensos com Gatilho Conectado'
    ],
    concept: 'Configura raios distintos para cada um dos 4 vértices do retângulo usando a sintaxe de 4 valores no sentido horário.',
    purpose: 'Criar componentes com orientação física clara, como balões de conversa com ponta emissora ou gavetas inferiores (bottom sheets) que emergem da base.',
    goodPractice: 'Em grupos de botões anexados (segmented control), use raio nos cantos externos e 0px nos internos de contato para criar uma peça sólida coesa.',
    commonPitfall: 'Inverter a ordem horária dos 4 valores (`topo-esq topo-dir base-dir base-esq`) gera assimetrias bizarras.',
    mnemonic: 'Siga o ponteiro do relógio: começa no topo-esquerdo (10h), topo-direito (2h), base-direito (4h) e base-esquerdo (8h).',
    htmlSnippet: `<div class="chat-bubble">
  Olá! Como posso te ajudar hoje?
</div>
<div class="bottom-sheet">
  Conteúdo da Gaveta Inferior
</div>`,
    cssSnippet: `/* Balão de mensagem com ponta reta na base esquerda */
.chat-bubble {
  border-radius: 18px 18px 18px 2px;
  background: var(--brand-primary);
  color: white;
  padding: 0.75rem 1rem;
}

/* Bottom sheet mobile: apenas topo arredondado */
.bottom-sheet {
  border-radius: 20px 20px 0 0;
  border-top: 1px solid var(--border-medium);
}`,
    renderInteractive: (container: HTMLElement) => {
      container.innerHTML = `
        <div class="ctrl-demo-wrapper">
          <div class="ctrl-demo-toolbar">
            <span class="ctrl-demo-label">Preset:</span>
            <div class="ctrl-btn-group" id="asym-btns">
              <button type="button" class="ctrl-micro-btn is-active" data-val="18px 18px 18px 2px" data-desc="Balão de Chat">Balão de Chat</button>
              <button type="button" class="ctrl-micro-btn" data-val="16px 16px 0 0" data-desc="Bottom Sheet">Bottom Sheet</button>
              <button type="button" class="ctrl-micro-btn" data-val="8px 0 0 8px" data-desc="Segmento Esquerdo">Segmento Esquerdo</button>
              <button type="button" class="ctrl-micro-btn" data-val="0 8px 8px 0" data-desc="Segmento Direito">Segmento Direito</button>
            </div>
          </div>
          <div id="asym-target" style="border-radius: 18px 18px 18px 2px; background: linear-gradient(135deg, var(--brand-primary), #4f46e5); color: white; padding: 1.25rem; max-width: 320px; box-shadow: var(--shadow-md); transition: border-radius 0.25s ease;">
            <div style="font-size: 0.8125rem; font-weight: 600; margin-bottom: 0.25rem;" id="asym-title">Balão de Chat</div>
            <p style="margin: 0; font-size: 0.75rem; opacity: 0.9;">
              O canto inferior esquerdo com raio menor (2px) cria o ponto de ancoragem que simula a fala de uma pessoa.
            </p>
            <div style="margin-top: 0.75rem; font-family: var(--font-mono); font-size: 0.6875rem; background: rgba(0,0,0,0.25); padding: 0.25rem 0.5rem; border-radius: 4px;" id="asym-code">
              border-radius: 18px 18px 18px 2px;
            </div>
          </div>
        </div>
      `;
      const target = container.querySelector<HTMLElement>('#asym-target');
      const title = container.querySelector<HTMLElement>('#asym-title');
      const code = container.querySelector<HTMLElement>('#asym-code');
      const buttons = container.querySelectorAll<HTMLButtonElement>('#asym-btns button');

      buttons.forEach(btn => {
        btn.addEventListener('click', () => {
          buttons.forEach(b => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          const val = btn.getAttribute('data-val') || '18px 18px 18px 2px';
          const desc = btn.getAttribute('data-desc') || 'Preset';
          if (target) target.style.borderRadius = val;
          if (title) title.textContent = desc;
          if (code) code.textContent = `border-radius: ${val};`;
        });
      });
    }
  },

  // 5. BORDAS EM GRADIENTE (BORDER-IMAGE & GLOW BORDER)
  {
    id: 'border-gradient',
    name: 'Borda com Gradiente Luminoso',
    ptName: 'Borda Degradê Estilo AI / Next-Gen',
    category: 'borders',
    categoryLabel: 'Bordas & Traços',
    properties: ['background-clip', 'border-image', 'linear-gradient'],
    targetComponents: ['card', 'button', 'badge', 'modal'],
    targetComponentsLabels: [
      'Cards de Planos / Preços VIP',
      'Botões CTA Hero de Alta Conversão',
      'Badges de Funcionalidades com IA',
      'Contêineres de Destaque'
    ],
    concept: 'Desenha bordas multicor com transição suave de cor através de técnica de duplo background com `background-clip` ou pseudo-elementos.',
    purpose: 'Chamar atenção máxima para a ação mais importante da tela (ex: plano Pro, botão de compra ou assistente de IA).',
    goodPractice: 'Mantenha o gradiente de borda fino (1px a 1.5px) para elegância e sofisticação sem parecer carregado ou brega.',
    commonPitfall: '`border-image` padrão não respeita `border-radius` em muitos navegadores! A técnica recomendada e à prova de falhas utiliza `background: linear-gradient(...), linear-gradient(...)` com `background-origin: border-box`.',
    mnemonic: 'Pense no sabre de luz: o centro é contido, mas o contorno brilha com cores vivas.',
    htmlSnippet: `<div class="pro-card-gradient">
  <span class="badge-ai">✦ Recurso Pro</span>
  <h3>Acesso Ilimitado</h3>
  <p>Todos os recursos liberados.</p>
</div>`,
    cssSnippet: `.pro-card-gradient {
  position: relative;
  border-radius: 12px;
  background: 
    linear-gradient(var(--bg-surface), var(--bg-surface)) padding-box,
    linear-gradient(135deg, #6366f1, #ec4899, #f59e0b) border-box;
  border: 2px solid transparent;
  padding: 1.5rem;
}`,
    renderInteractive: (container: HTMLElement) => {
      container.innerHTML = `
        <div class="ctrl-demo-wrapper">
          <div class="ctrl-demo-toolbar">
            <span class="ctrl-demo-label">Tema:</span>
            <div class="ctrl-btn-group" id="grad-btns">
              <button type="button" class="ctrl-micro-btn is-active" data-grad="135deg, #6366f1, #ec4899, #f59e0b">Cosmos (Índigo/Rosa)</button>
              <button type="button" class="ctrl-micro-btn" data-grad="135deg, #10b981, #06b6d4, #6366f1">Aurora (Ciano/Verde)</button>
              <button type="button" class="ctrl-micro-btn" data-grad="135deg, #f59e0b, #ef4444">Fogo (Ouro/Rubi)</button>
            </div>
          </div>
          <div id="grad-card" style="border-radius: 12px; background: linear-gradient(var(--bg-surface-elevated), var(--bg-surface-elevated)) padding-box, linear-gradient(135deg, #6366f1, #ec4899, #f59e0b) border-box; border: 2px solid transparent; padding: 1.25rem; max-width: 340px; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.3); transition: all 0.3s ease;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.5rem;">
              <span style="font-size: 0.6875rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #ec4899; background: rgba(236,72,153,0.15); padding: 0.2rem 0.5rem; border-radius: 9999px;">
                ✦ VIP FEATURE
              </span>
              <span style="font-size: 0.75rem; color: var(--text-muted);">Técnica de Borda Dupla</span>
            </div>
            <strong style="font-size: 0.9375rem; color: var(--text-primary); display: block;">Card de Alta Conversão</strong>
            <p style="font-size: 0.8125rem; color: var(--text-secondary); margin: 0.25rem 0 0.75rem;">
              Bordas em degradê aumentam o foco visual do usuário em até 38% em testes A/B.
            </p>
            <button type="button" style="width: 100%; border: none; border-radius: 6px; padding: 0.5rem; background: linear-gradient(135deg, #6366f1, #ec4899); color: white; font-weight: 600; font-size: 0.8125rem; cursor: pointer;">
              Garantir Acesso
            </button>
          </div>
        </div>
      `;
      const card = container.querySelector<HTMLElement>('#grad-card');
      const buttons = container.querySelectorAll<HTMLButtonElement>('#grad-btns button');

      buttons.forEach(btn => {
        btn.addEventListener('click', () => {
          buttons.forEach(b => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          const grad = btn.getAttribute('data-grad') || '135deg, #6366f1, #ec4899';
          if (card) {
            card.style.background = `linear-gradient(var(--bg-surface-elevated), var(--bg-surface-elevated)) padding-box, linear-gradient(${grad}) border-box`;
          }
        });
      });
    }
  },

  // 6. SOMBRAS DE ELEVAÇÃO (BOX-SHADOW ELEVATION)
  {
    id: 'box-shadow-elevation',
    name: 'Sombras de Elevação & Eixo Z (box-shadow)',
    ptName: 'Profundidade Óptica por Camadas de Luz e Distância',
    category: 'shadows',
    categoryLabel: 'Sombras & Elevação',
    properties: ['box-shadow'],
    targetComponents: ['card', 'modal', 'dropdown', 'tooltip', 'button'],
    targetComponentsLabels: [
      'Cards em Repouso e Hover (Nível 1 & 2)',
      'Menus Suspensos / Dropdowns (Nível 2)',
      'Janelas Modais & Diálogos (Nível 3 Flutuante)',
      'Notificações Toasts & Snackbars'
    ],
    concept: 'Simula a distância física entre uma superfície e o plano de fundo através de sombras difusas projetadas pela luz ambiente.',
    purpose: 'Estabelecer hierarquia tridimensional inequívoca: o que está mais alto no eixo Z parece mais próximo e sobreposto.',
    goodPractice: 'Utilize sombras em duas camadas (uma nítida e próxima para contato + uma ampla e difusa para distância ambiente).',
    commonPitfall: 'Usar sombras com opacidade preta pura excessiva (`rgba(0,0,0,0.8)`), criando borrões escuros pesados e artificiais.',
    mnemonic: 'Quanto mais perto do sol, mais distante do chão: maior a sombra, mais suave o blur e maior o deslocamento Y.',
    htmlSnippet: `<div class="card card-elevated">Card Flutuante</div>
<div class="modal-dialog">Janela Sobreposta</div>`,
    cssSnippet: `/* Elevação Nível 1: Card em repouso */
.card-level-1 {
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2), 0 1px 2px rgba(0, 0, 0, 0.15);
}

/* Elevação Nível 3: Modal suspensa */
.modal-level-3 {
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.3);
}`,
    renderInteractive: (container: HTMLElement) => {
      container.innerHTML = `
        <div class="ctrl-demo-wrapper">
          <div class="ctrl-demo-toolbar">
            <span class="ctrl-demo-label">Elevação:</span>
            <div class="ctrl-btn-group" id="elev-btns">
              <button type="button" class="ctrl-micro-btn" data-lvl="0">Plano (0)</button>
              <button type="button" class="ctrl-micro-btn is-active" data-lvl="1">Card (1)</button>
              <button type="button" class="ctrl-micro-btn" data-lvl="2">Dropdown (2)</button>
              <button type="button" class="ctrl-micro-btn" data-lvl="3">Modal (3)</button>
            </div>
          </div>
          <div id="elev-target-box" style="background: var(--bg-surface-elevated); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 1.5rem; text-align: center; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.35), 0 2px 4px -2px rgba(0,0,0,0.3); transform: translateY(-2px); transition: all 0.25s ease; max-width: 320px;">
            <div style="font-size: 1.25rem; margin-bottom: 0.25rem;" id="elev-icon">📄</div>
            <strong id="elev-title" style="font-size: 0.875rem; color: var(--text-primary); display: block;">Nível 1: Card em Repouso</strong>
            <span id="elev-desc" style="font-size: 0.75rem; color: var(--text-secondary); display: block; margin-top: 0.25rem;">
              Deslocamento suave Y=4px. Ideal para cards e botões.
            </span>
          </div>
        </div>
      `;
      const box = container.querySelector<HTMLElement>('#elev-target-box');
      const title = container.querySelector<HTMLElement>('#elev-title');
      const desc = container.querySelector<HTMLElement>('#elev-desc');
      const icon = container.querySelector<HTMLElement>('#elev-icon');
      const buttons = container.querySelectorAll<HTMLButtonElement>('#elev-btns button');

      const levels: Record<string, { shadow: string; trans: string; title: string; desc: string; icon: string }> = {
        '0': {
          shadow: 'none',
          trans: 'translateY(0)',
          title: 'Nível 0: Elemento Plano',
          desc: 'Sem sombra. Mesclado ao fundo da página.',
          icon: '⬜'
        },
        '1': {
          shadow: '0 4px 6px -1px rgba(0,0,0,0.35), 0 2px 4px -2px rgba(0,0,0,0.3)',
          trans: 'translateY(-2px)',
          title: 'Nível 1: Card em Repouso',
          desc: 'Sombra de contato sutil para cards e botões.',
          icon: '📄'
        },
        '2': {
          shadow: '0 10px 15px -3px rgba(0,0,0,0.5), 0 4px 6px -4px rgba(0,0,0,0.4)',
          trans: 'translateY(-6px)',
          title: 'Nível 2: Menu Dropdown Suspenso',
          desc: 'Sensação clara de flutuação sobre o conteúdo.',
          icon: '📋'
        },
        '3': {
          shadow: '0 25px 50px -12px rgba(0,0,0,0.7)',
          trans: 'translateY(-12px)',
          title: 'Nível 3: Janela Modal / Diálogo',
          desc: 'Pico do eixo Z. Máxima separação da tela.',
          icon: '🪟'
        }
      };

      buttons.forEach(btn => {
        btn.addEventListener('click', () => {
          buttons.forEach(b => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          const lvl = btn.getAttribute('data-lvl') || '1';
          const info = levels[lvl];
          if (box && info) {
            box.style.boxShadow = info.shadow;
            box.style.transform = info.trans;
            if (title) title.textContent = info.title;
            if (desc) desc.textContent = info.desc;
            if (icon) icon.textContent = info.icon;
          }
        });
      });
    }
  },

  // 7. SOMBRA INTERNA & REBAIXO (INSET SHADOW)
  {
    id: 'box-shadow-inset',
    name: 'Sombra Interna & Rebaixo (inset box-shadow)',
    ptName: 'Profundidade Côncava e Estado Pressionado',
    category: 'shadows',
    categoryLabel: 'Sombras & Elevação',
    properties: ['box-shadow'],
    targetComponents: ['input', 'button', 'switch', 'card'],
    targetComponentsLabels: [
      'Inputs de Texto & Caixas de Pesquisa (Fundo Afundado)',
      'Botões no Estado :active (Sensação Tátil Pressionada)',
      'Calha / Trilha de Switches e Sliders',
      'Segmented Control no Estado Ativo'
    ],
    concept: 'Injeta a sombra na borda interna do elemento, criando a ilusão ótica de cavidade, ranhura ou botão fisicamente afundado.',
    purpose: 'Fornecer feedback biomecânico de que um campo está receptivo a dados ou que um botão foi acionado pelo dedo do usuário.',
    goodPractice: 'Combine uma leve sombra inset com uma borda sutil em inputs escuros para dar a impressão de profundidade sem perder nitidez.',
    commonPitfall: 'Exagerar no blur da sombra inset pode fazer o texto interno parecer sujo ou embaçado nas extremidades.',
    mnemonic: 'Inset é o carimbo: quando você aperta forte, ele afunda na superfície do papel.',
    htmlSnippet: `<input type="text" class="input-inset" placeholder="Digite algo...">
<button class="btn-tactile">Clique e Segure</button>`,
    cssSnippet: `/* Campo de texto com sensação de cavidade */
.input-inset {
  background: var(--bg-app);
  border: 1px solid var(--border-medium);
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.4);
  padding: 0.75rem 1rem;
}

/* Efeito tátil de clique no botão */
.btn-tactile:active {
  box-shadow: inset 0 3px 6px rgba(0, 0, 0, 0.5);
  transform: translateY(1px);
}`,
    renderInteractive: (container: HTMLElement) => {
      container.innerHTML = `
        <div class="ctrl-demo-wrapper">
          <div style="display: flex; gap: 1rem; flex-wrap: wrap; align-items: center;">
            <div style="flex: 1; min-width: 180px;">
              <span class="ctrl-demo-label" style="display: block; margin-bottom: 0.35rem;">Input com Cavidade Inset:</span>
              <input type="text" value="Campo afundado na superfície" class="ui-input" style="width: 100%; box-shadow: inset 0 2px 5px rgba(0,0,0,0.5); background: #070a11; border-color: #1e293b; padding: 0.625rem;">
            </div>
            <div style="flex: 1; min-width: 140px; text-align: center;">
              <span class="ctrl-demo-label" style="display: block; margin-bottom: 0.35rem;">Teste Tátil (:active):</span>
              <button type="button" id="btn-demo-tactile" class="ui-btn ui-btn-primary" style="width: 100%; box-shadow: 0 4px 10px rgba(99,102,241,0.3); transition: all 0.1s ease;">
                Pressione Aqui
              </button>
            </div>
          </div>
        </div>
      `;
      const btn = container.querySelector<HTMLButtonElement>('#btn-demo-tactile');
      btn?.addEventListener('mousedown', () => {
        btn.style.boxShadow = 'inset 0 3px 6px rgba(0,0,0,0.6)';
        btn.style.transform = 'translateY(2px)';
      });
      const reset = () => {
        if (!btn) return;
        btn.style.boxShadow = '0 4px 10px rgba(99,102,241,0.3)';
        btn.style.transform = 'translateY(0)';
      };
      btn?.addEventListener('mouseup', reset);
      btn?.addEventListener('mouseleave', reset);
    }
  },

  // 8. LUZ ESPECULAR DE BORDA (RIM LIGHT)
  {
    id: 'rim-light-specular',
    name: 'Luz Especular Superior (Rim Light)',
    ptName: 'Borda Chanfrada com Brilho Superior Estilo Apple/Linear',
    category: 'shadows',
    categoryLabel: 'Sombras & Elevação',
    properties: ['box-shadow'],
    targetComponents: ['button', 'card', 'modal', 'dropdown'],
    targetComponentsLabels: [
      'Botões Escuros de Alta Precisão (Linear, Apple, Vercel)',
      'Cards Dark Mode Sofisticados',
      'Janelas Modais Premium',
      'Headers e Dock Bars Flutuantes'
    ],
    concept: 'Simula a reflexão especular de luz que atinge a aresta chanfrada superior de um elemento físico através de um inset de 1px branco semitransparente.',
    purpose: 'Dar textura tangível, acabamento de metal ou vidro polido e contorno nítido a botões em temas escuros sem precisar de bordas cinzas pesadas.',
    goodPractice: 'Utilize `inset 0 1px 0 0 rgba(255, 255, 255, 0.15)` combinado com uma sombra normal inferior para realismo cinematográfico.',
    commonPitfall: 'Colocar opacidade alta (acima de 30%) cria uma linha branca artificial gritante que parece defeito na borda.',
    mnemonic: 'Rim Light é a luz do sol batendo no topo do ombro: um filete sutil que separa o objeto do fundo escuro.',
    htmlSnippet: `<button class="btn-linear">
  <span>Salvar Alterações</span>
</button>`,
    cssSnippet: `.btn-linear {
  background: #1e1e24;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  /* Rim Light Superior + Sombra de Chão */
  box-shadow: 
    inset 0 1px 0 0 rgba(255, 255, 255, 0.18),
    0 4px 12px rgba(0, 0, 0, 0.35);
  font-weight: 500;
}`,
    renderInteractive: (container: HTMLElement) => {
      container.innerHTML = `
        <div class="ctrl-demo-wrapper">
          <div class="ctrl-demo-toolbar">
            <span class="ctrl-demo-label">Comparação:</span>
            <div class="ctrl-btn-group" id="rim-btns">
              <button type="button" class="ctrl-micro-btn is-active" data-rim="true">Com Rim Light (Luz Superior)</button>
              <button type="button" class="ctrl-micro-btn" data-rim="false">Sem Rim Light (Padrão)</button>
            </div>
          </div>
          <div style="display: flex; justify-content: center; padding: 1rem 0;">
            <button type="button" id="rim-target-btn" style="background: #181c26; color: #f8fafc; border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 8px; padding: 0.75rem 1.75rem; font-size: 0.875rem; font-weight: 600; cursor: pointer; box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.22), 0 6px 16px rgba(0, 0, 0, 0.4); transition: all 0.2s ease;">
              ✨ Botão Estilo Linear / Apple
            </button>
          </div>
        </div>
      `;
      const btn = container.querySelector<HTMLButtonElement>('#rim-target-btn');
      const toggles = container.querySelectorAll<HTMLButtonElement>('#rim-btns button');

      toggles.forEach(t => {
        t.addEventListener('click', () => {
          toggles.forEach(x => x.classList.remove('is-active'));
          t.classList.add('is-active');
          const hasRim = t.getAttribute('data-rim') === 'true';
          if (btn) {
            btn.style.boxShadow = hasRim
              ? 'inset 0 1px 0 0 rgba(255, 255, 255, 0.22), 0 6px 16px rgba(0, 0, 0, 0.4)'
              : '0 6px 16px rgba(0, 0, 0, 0.4)';
          }
        });
      });
    }
  },

  // 9. BRILHO BIOLUMINESCENTE / STATUS GLOW
  {
    id: 'glow-luminescence',
    name: 'Brilho & Halo Difuso (Glow)',
    ptName: 'Luz Colorida Emitida / Status Bioluminescente',
    category: 'shadows',
    categoryLabel: 'Sombras & Elevação',
    properties: ['box-shadow'],
    targetComponents: ['badge', 'button', 'switch', 'card'],
    targetComponentsLabels: [
      'Pontos Indicadores de Status Online/Alerta',
      'Botões de Ação Primária em Dark Mode',
      'Badges de Notificação com Destaque Crítico',
      'Validação de Campo com Erro / Sucesso Pulsante'
    ],
    concept: 'Sombra colorida com offset zero (`0 0`) e raio de desfoque amplo, simulando um elemento com luz própria (LED, néon ou bioluminescência).',
    purpose: 'Indicar status vital de forma imediata (ex: servidor online com LED verde pulsante ou erro grave com halo avermelhado).',
    goodPractice: 'Mantenha o spread baixo e controle a intensidade pela transparência da cor (`rgba(brand, 0.35)`).',
    commonPitfall: 'Usar glow em excesso em todos os botões causa saturação visual e poluição luminosa que cansa os olhos do usuário.',
    mnemonic: 'Glow é o LED aceso no modem: brilha em volta de si mesmo em 360 graus.',
    htmlSnippet: `<span class="status-indicator is-online"></span>
<button class="btn-glow">Iniciar Sessão</button>`,
    cssSnippet: `.status-indicator.is-online {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--color-success);
  box-shadow: 0 0 12px var(--color-success);
}

.btn-glow {
  background: var(--brand-primary);
  box-shadow: 0 0 20px rgba(99, 102, 241, 0.5);
}`,
    renderInteractive: (container: HTMLElement) => {
      container.innerHTML = `
        <div class="ctrl-demo-wrapper">
          <div class="ctrl-demo-toolbar">
            <span class="ctrl-demo-label">Cor do Glow:</span>
            <div class="ctrl-btn-group" id="glow-btns">
              <button type="button" class="ctrl-micro-btn is-active" data-color="#10b981" data-shadow="0 0 16px #10b981">Online (Verde)</button>
              <button type="button" class="ctrl-micro-btn" data-color="#ef4444" data-shadow="0 0 16px #ef4444">Falha (Vermelho)</button>
              <button type="button" class="ctrl-micro-btn" data-color="#6366f1" data-shadow="0 0 20px #6366f1">Brand (Roxo)</button>
            </div>
          </div>
          <div style="display: flex; align-items: center; justify-content: center; gap: 1.5rem; padding: 0.75rem 0;">
            <div style="display: flex; align-items: center; gap: 0.5rem; background: var(--bg-surface-elevated); padding: 0.5rem 0.875rem; border-radius: 9999px; border: 1px solid var(--border-subtle);">
              <span id="glow-dot" style="width: 10px; height: 10px; border-radius: 50%; background: #10b981; box-shadow: 0 0 14px #10b981; transition: all 0.25s ease;"></span>
              <strong id="glow-label" style="font-size: 0.8125rem; color: #10b981;">Servidor Operacional</strong>
            </div>
          </div>
        </div>
      `;
      const dot = container.querySelector<HTMLElement>('#glow-dot');
      const label = container.querySelector<HTMLElement>('#glow-label');
      const buttons = container.querySelectorAll<HTMLButtonElement>('#glow-btns button');

      buttons.forEach(btn => {
        btn.addEventListener('click', () => {
          buttons.forEach(b => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          const color = btn.getAttribute('data-color') || '#10b981';
          const shadow = btn.getAttribute('data-shadow') || '0 0 16px #10b981';
          if (dot) {
            dot.style.background = color;
            dot.style.boxShadow = shadow;
          }
          if (label) {
            label.style.color = color;
            label.textContent = color === '#10b981' ? 'Servidor Operacional' : color === '#ef4444' ? 'Falha no Cluster' : 'Conexão Segura';
          }
        });
      });
    }
  },

  // 10. SOMBRA RECORTE ALFA (FILTER: DROP-SHADOW)
  {
    id: 'filter-drop-shadow',
    name: 'Sombra de Recorte Transparente (drop-shadow)',
    ptName: 'Sombra que Respeita Transparência Alfa e Formas SVG',
    category: 'shadows',
    categoryLabel: 'Sombras & Elevação',
    properties: ['filter'],
    targetComponents: ['tooltip', 'badge', 'avatar', 'modal'],
    targetComponentsLabels: [
      'Tooltips & Popovers com Seta Indicadora',
      'Ícones Vetoriais SVG Isolados',
      'Balões de Conversa Recortados',
      'Imagens PNG e Formas Irregulares'
    ],
    concept: 'Projeta sombras com base nos pixels opacos reais da imagem/vetor, contornando recortes transparentes e triângulos de setas.',
    purpose: 'Resolver a imperfeição clássica do `box-shadow` em tooltips com seta: o `box-shadow` cria uma caixa retangular feia que ignora o triângulo.',
    goodPractice: 'Aplique `filter: drop-shadow(...)` no elemento contêiner do Tooltip com sua seta acoplada para que a sombra contorne ambos como uma única peça geométrica.',
    commonPitfall: '`drop-shadow` não suporta o parâmetro `spread` nem `inset`. Use apenas `offset-x`, `offset-y`, `blur` e `color`.',
    mnemonic: 'Box-shadow projeta a sombra da caixa de papelão; Drop-shadow projeta a sombra do objeto real que está dentro.',
    htmlSnippet: `<div class="tooltip-container">
  <div class="tooltip-bubble">Dica Contextual</div>
  <div class="tooltip-arrow"></div>
</div>`,
    cssSnippet: `/* Aplique no elemento pai que contém a caixa e a seta */
.tooltip-container {
  filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.4));
}

.tooltip-arrow {
  width: 12px;
  height: 12px;
  background: var(--bg-surface-elevated);
  clip-path: polygon(50% 100%, 0 0, 100% 0);
}`,
    renderInteractive: (container: HTMLElement) => {
      container.innerHTML = `
        <div class="ctrl-demo-wrapper">
          <div class="ctrl-demo-toolbar">
            <span class="ctrl-demo-label">Técnica:</span>
            <div class="ctrl-btn-group" id="ds-btns">
              <button type="button" class="ctrl-micro-btn is-active" data-tech="drop">filter: drop-shadow (Perfeito)</button>
              <button type="button" class="ctrl-micro-btn" data-tech="box">box-shadow (Defeituoso)</button>
            </div>
          </div>
          <div style="display: flex; justify-content: center; padding: 1.25rem 0;">
            <div id="ds-parent-tooltip" style="position: relative; filter: drop-shadow(0 8px 12px rgba(0,0,0,0.6)); transition: all 0.2s ease;">
              <div id="ds-bubble" style="background: var(--bg-surface-elevated); border: 1px solid var(--border-medium); padding: 0.625rem 1rem; border-radius: 8px; font-size: 0.8125rem; color: var(--text-primary); text-align: center;">
                Seta e balão integrados
              </div>
              <div id="ds-arrow" style="position: absolute; top: 100%; left: 50%; transform: translateX(-50%); width: 14px; height: 8px; background: var(--bg-surface-elevated); clip-path: polygon(50% 100%, 0 0, 100% 0); margin-top: -1px;"></div>
            </div>
          </div>
          <div id="ds-explanation" style="font-size: 0.75rem; color: var(--text-secondary); text-align: center;">
            Com <code>filter: drop-shadow</code>, a sombra envolve suavemente o triângulo da seta sem vazar cantos.
          </div>
        </div>
      `;
      const parent = container.querySelector<HTMLElement>('#ds-parent-tooltip');
      const bubble = container.querySelector<HTMLElement>('#ds-bubble');
      const exp = container.querySelector<HTMLElement>('#ds-explanation');
      const buttons = container.querySelectorAll<HTMLButtonElement>('#ds-btns button');

      buttons.forEach(btn => {
        btn.addEventListener('click', () => {
          buttons.forEach(b => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          const isDrop = btn.getAttribute('data-tech') === 'drop';
          if (parent && bubble && exp) {
            if (isDrop) {
              parent.style.filter = 'drop-shadow(0 8px 12px rgba(0,0,0,0.6))';
              bubble.style.boxShadow = 'none';
              exp.innerHTML = 'Com <code>filter: drop-shadow</code>, a sombra envolve suavemente o triângulo da seta sem vazar cantos.';
            } else {
              parent.style.filter = 'none';
              bubble.style.boxShadow = '0 8px 12px rgba(0,0,0,0.6)';
              exp.innerHTML = 'Com <code>box-shadow</code> no balão, a seta pontuda fica sem sombra ou vaza cortes feios!';
            }
          }
        });
      });
    }
  },

  // 11. CONTORNO ACESSÍVEL & FOCUS RINGS
  {
    id: 'outline-focus-visible',
    name: 'Contorno de Foco Acessível (outline & outline-offset)',
    ptName: 'Indicador de Foco por Teclado sem Alteração de Layout',
    category: 'focus',
    categoryLabel: 'Contorno & Foco',
    properties: ['outline', 'outline-offset', ':focus-visible'],
    targetComponents: ['button', 'input', 'switch', 'card', 'table'],
    targetComponentsLabels: [
      'Todos os Botões Interativos',
      'Campos de Formulário e Seletores',
      'Switches e Checkboxes',
      'Links de Navegação e Abas'
    ],
    concept: 'Traço perimetral que circunda o elemento sem ocupar espaço no Box Model (não provoca reflow nem altera o tamanho do componente).',
    purpose: 'Cumprir as diretrizes internacionais WAI-ARIA / WCAG 2.4.7 (Focus Visible), garantindo navegação inclusiva para usuários com teclado.',
    goodPractice: 'Utilize `outline-offset: 2px` para criar um respiro entre a borda do elemento e o anel de foco, garantindo contraste contra qualquer fundo.',
    commonPitfall: 'A regra proibida `outline: none;` sem alternativa visual! Ela inutiliza o site para quem navega por teclas [Tab].',
    mnemonic: 'Outline é o halo dos anjos: fica flutuando a 2 milímetros de distância da cabeça sem encostar.',
    htmlSnippet: `<button class="btn-accessible">Navegue com [Tab]</button>`,
    cssSnippet: `/* Foco apenas via navegação por teclado */
.btn-accessible:focus-visible {
  outline: 2px solid var(--brand-primary);
  outline-offset: 2px;
}

/* Evita anel intrusivo ao clicar com mouse */
.btn-accessible:focus:not(:focus-visible) {
  outline: none;
}`,
    renderInteractive: (container: HTMLElement) => {
      container.innerHTML = `
        <div class="ctrl-demo-wrapper">
          <div class="ctrl-demo-toolbar">
            <span class="ctrl-demo-label">Offset:</span>
            <div class="ctrl-btn-group" id="out-btns">
              <button type="button" class="ctrl-micro-btn is-active" data-off="2px">Offset 2px (Padrão A11y)</button>
              <button type="button" class="ctrl-micro-btn" data-off="0px">Offset 0px (Colado)</button>
              <button type="button" class="ctrl-micro-btn" data-off="4px">Offset 4px (Afastado)</button>
            </div>
          </div>
          <div style="display: flex; justify-content: center; padding: 1rem 0;">
            <button type="button" id="out-target-btn" class="ui-btn ui-btn-primary" style="outline: 2px solid var(--border-focus); outline-offset: 2px; transition: outline-offset 0.15s ease;">
              Botão com Foco Ativo (outline: 2px)
            </button>
          </div>
        </div>
      `;
      const btn = container.querySelector<HTMLButtonElement>('#out-target-btn');
      const buttons = container.querySelectorAll<HTMLButtonElement>('#out-btns button');

      buttons.forEach(b => {
        b.addEventListener('click', () => {
          buttons.forEach(x => x.classList.remove('is-active'));
          b.classList.add('is-active');
          const off = b.getAttribute('data-off') || '2px';
          if (btn) btn.style.outlineOffset = off;
        });
      });
    }
  },

  // 12. ANEL DE FOCO DUPLO (DUAL FOCUS RING)
  {
    id: 'focus-dual-ring',
    name: 'Anel de Foco Duplo (Double Focus Ring)',
    ptName: 'Halo de Alto Contraste Bicolor para Fundos Claros e Escuros',
    category: 'focus',
    categoryLabel: 'Contorno & Foco',
    properties: ['box-shadow'],
    targetComponents: ['button', 'switch', 'input', 'avatar'],
    targetComponentsLabels: [
      'Switches / Toggles Ativados',
      'Botões Primários de Alta Importância',
      'Avatares com Indicador de Conexão',
      'Radios e Checkboxes Customizados'
    ],
    concept: 'Dois anéis concêntricos produzidos via `box-shadow`: o primeiro anel usa a cor do plano de fundo (espaçador) e o segundo a cor de foco vibrante.',
    purpose: 'Garantir contraste perfeito independente se o botão estiver sobreposto a uma imagem escura, clara ou gradiente.',
    goodPractice: 'Use a sintaxe `box-shadow: 0 0 0 2px var(--bg-surface), 0 0 0 4px var(--brand-primary);` para que o primeiro anel simule o offset perfeitamente redondo.',
    commonPitfall: 'Usar apenas um anel fino sem espaçador pode fazer a cor de foco se misturar com a cor do botão, falhando nos testes de contraste do WCAG.',
    mnemonic: 'Pense no eclipse solar: você vê o disco escuro de bloqueio e a coroa de luz brilhante por fora.',
    htmlSnippet: `<button class="btn-dual-ring">Foco Duplo</button>`,
    cssSnippet: `.btn-dual-ring:focus-visible {
  outline: none;
  box-shadow: 
    0 0 0 2px var(--bg-app),
    0 0 0 4px var(--brand-primary);
}`,
    renderInteractive: (container: HTMLElement) => {
      container.innerHTML = `
        <div class="ctrl-demo-wrapper">
          <div class="ctrl-demo-toolbar">
            <span class="ctrl-demo-label">Fundo do Teste:</span>
            <div class="ctrl-btn-group" id="dual-bg-btns">
              <button type="button" class="ctrl-micro-btn is-active" data-bg="var(--bg-surface-elevated)">Dark Surface</button>
              <button type="button" class="ctrl-micro-btn" data-bg="#ffffff" data-dark="true">Light Surface</button>
              <button type="button" class="ctrl-micro-btn" data-bg="linear-gradient(135deg, #4f46e5, #06b6d4)">Gradiente</button>
            </div>
          </div>
          <div id="dual-test-area" style="padding: 1.5rem; border-radius: 8px; background: var(--bg-surface-elevated); display: flex; justify-content: center; align-items: center; transition: all 0.25s ease;">
            <button type="button" id="dual-sample-btn" style="background: var(--brand-primary); color: white; border: none; border-radius: 8px; padding: 0.625rem 1.25rem; font-weight: 600; font-size: 0.875rem; box-shadow: 0 0 0 3px var(--bg-surface-elevated), 0 0 0 6px #6366f1; cursor: pointer;">
              Botão com Anel Duplo
            </button>
          </div>
        </div>
      `;
      const area = container.querySelector<HTMLElement>('#dual-test-area');
      const btn = container.querySelector<HTMLElement>('#dual-sample-btn');
      const buttons = container.querySelectorAll<HTMLButtonElement>('#dual-bg-btns button');

      buttons.forEach(b => {
        b.addEventListener('click', () => {
          buttons.forEach(x => x.classList.remove('is-active'));
          b.classList.add('is-active');
          const bg = b.getAttribute('data-bg') || 'var(--bg-surface-elevated)';
          const isWhite = b.getAttribute('data-dark') === 'true';
          if (area && btn) {
            area.style.background = bg;
            const spacerColor = isWhite ? '#ffffff' : '#0b0f19';
            btn.style.boxShadow = `0 0 0 3px ${spacerColor}, 0 0 0 6px #6366f1`;
          }
        });
      });
    }
  },

  // 13. VIDRO FOSCO / GLASSMORPHISM (BACKDROP-FILTER)
  {
    id: 'backdrop-glassmorphism',
    name: 'Vidro Fosco & Glassmorphism (backdrop-filter)',
    ptName: 'Desfoque de Fundo Translúcido e Efeito Acrílico',
    category: 'surface',
    categoryLabel: 'Superfície & Vidro',
    properties: ['backdrop-filter', 'background-color'],
    targetComponents: ['modal', 'dropdown', 'card', 'tooltip'],
    targetComponentsLabels: [
      'Sticky Headers & Barras de Navegação Fixas',
      'Backdrops e Painéis de Modais Flutuantes',
      'Menus de Contexto e Dropdowns Transparentes',
      'Floating Action Docks (Estilo macOS Dock)'
    ],
    concept: 'Aplica desfoque gaussiano diretamente no conteúdo que está localizado fisicamente atrás do elemento.',
    purpose: 'Manter a interface leve e moderna, permitindo ver formas e cores do fundo sem prejudicar o contraste do texto.',
    goodPractice: 'Sempre forneça uma cor de fallback semitransparente (`background: rgba(15, 23, 42, 0.75)`) e teste em telas claras e escuras.',
    commonPitfall: 'Confundir `filter: blur()` (que borra o próprio elemento e seus textos) com `backdrop-filter: blur()` (que borra o que está por trás).',
    mnemonic: 'Backdrop é o vidro do chuveiro jateado: você vê a luz e as cores do banheiro, mas não enxerga os detalhes nítidos.',
    htmlSnippet: `<header class="glass-header">
  <div class="logo">App</div>
  <nav>Menu</nav>
</header>`,
    cssSnippet: `.glass-header {
  position: sticky;
  top: 0;
  background: rgba(17, 24, 39, 0.7);
  backdrop-filter: blur(12px) saturate(180%);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}`,
    renderInteractive: (container: HTMLElement) => {
      container.innerHTML = `
        <div class="ctrl-demo-wrapper">
          <div class="ctrl-demo-toolbar">
            <span class="ctrl-demo-label">Nível de Blur:</span>
            <div class="ctrl-btn-group" id="glass-btns">
              <button type="button" class="ctrl-micro-btn" data-blur="4px">Sutil (4px)</button>
              <button type="button" class="ctrl-micro-btn is-active" data-blur="12px">Padrão (12px)</button>
              <button type="button" class="ctrl-micro-btn" data-blur="24px">Forte (24px)</button>
            </div>
          </div>
          <div style="position: relative; height: 130px; border-radius: 10px; overflow: hidden; background: linear-gradient(45deg, #ec4899, #6366f1, #06b6d4); display: flex; align-items: center; justify-content: center; padding: 1rem;">
            <div style="position: absolute; top: 15px; left: 25px; width: 45px; height: 45px; border-radius: 50%; background: #f59e0b; opacity: 0.85;"></div>
            <div style="position: absolute; bottom: 10px; right: 35px; width: 60px; height: 60px; background: white; opacity: 0.75; transform: rotate(25deg);"></div>
            <div id="glass-floating-card" style="position: relative; z-index: 2; background: rgba(15, 23, 42, 0.65); backdrop-filter: blur(12px) saturate(180%); border: 1px solid rgba(255, 255, 255, 0.18); border-radius: 10px; padding: 0.875rem 1.25rem; color: white; text-align: center; max-width: 260px; box-shadow: 0 10px 25px rgba(0,0,0,0.3); transition: backdrop-filter 0.2s ease;">
              <strong style="font-size: 0.875rem; display: block;">Painel Glassmorphism</strong>
              <span style="font-size: 0.75rem; opacity: 0.85;">Vidro fosco sobre elementos coloridos</span>
            </div>
          </div>
        </div>
      `;
      const card = container.querySelector<HTMLElement>('#glass-floating-card');
      const buttons = container.querySelectorAll<HTMLButtonElement>('#glass-btns button');

      buttons.forEach(b => {
        b.addEventListener('click', () => {
          buttons.forEach(x => x.classList.remove('is-active'));
          b.classList.add('is-active');
          const blur = b.getAttribute('data-blur') || '12px';
          if (card) card.style.backdropFilter = `blur(${blur}) saturate(180%)`;
        });
      });
    }
  },

  // 14. RECORTE GEOMÉTRICO (CLIP-PATH)
  {
    id: 'clip-path-geometry',
    name: 'Recorte Geométrico & Ponteiras (clip-path)',
    ptName: 'Máscaras Vetoriais de Forma: Setas, Polígonos e Chanfros',
    category: 'radius',
    categoryLabel: 'Curvatura & Cantos',
    properties: ['clip-path'],
    targetComponents: ['tooltip', 'badge', 'avatar', 'button'],
    targetComponentsLabels: [
      'Ponteiras Triangulares de Tooltips',
      'Tags de Promoção em Formato de Fita / Bandeira',
      'Avatares Hexagonais ou Estilizados',
      'Botões Futuristas com Cantos Chanfrados'
    ],
    concept: 'Recorta a área visível do elemento de acordo com uma equação geométrica vetorial, descartando tudo que estiver fora do polígono.',
    purpose: 'Criar formas customizadas impossíveis de alcançar apenas com `border-radius`, como triângulos de setas e tags de preço estilizadas.',
    goodPractice: 'Utilize valores em porcentagem (`polygon(0 0, 100% 0, 85% 100%, 0 100%)`) para que o recorte seja responsivo ao redimensionar.',
    commonPitfall: '`clip-path` corta inclusive as sombras projetadas (`box-shadow`). Para sombras em elementos com clip-path, use `filter: drop-shadow` no elemento pai.',
    mnemonic: 'Clip-path é a tesoura mágica: você desenha os pontos e corta a folha de papel na forma exata.',
    htmlSnippet: `<div class="ribbon-tag">OFERTA 50%</div>`,
    cssSnippet: `/* Tag com formato chanfrado de fita */
.ribbon-tag {
  background: var(--brand-primary);
  color: white;
  padding: 0.5rem 1.25rem;
  clip-path: polygon(0% 0%, 90% 0%, 100% 50%, 90% 100%, 0% 100%);
  display: inline-block;
  font-weight: 700;
}`,
    renderInteractive: (container: HTMLElement) => {
      container.innerHTML = `
        <div class="ctrl-demo-wrapper">
          <div class="ctrl-demo-toolbar">
            <span class="ctrl-demo-label">Formato:</span>
            <div class="ctrl-btn-group" id="clip-btns">
              <button type="button" class="ctrl-micro-btn is-active" data-clip="polygon(0% 0%, 85% 0%, 100% 50%, 85% 100%, 0% 100%)" data-name="Tag Bandeira">Tag Bandeira</button>
              <button type="button" class="ctrl-micro-btn" data-clip="polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)" data-name="Hexágono">Hexágono</button>
              <button type="button" class="ctrl-micro-btn" data-clip="polygon(0 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%)" data-name="Chanfrado">Chanfrado</button>
            </div>
          </div>
          <div style="display: flex; justify-content: center; padding: 1.25rem 0;">
            <div id="clip-target-shape" style="background: linear-gradient(135deg, var(--brand-primary), #ec4899); color: white; padding: 1rem 2rem; font-weight: 700; font-size: 0.875rem; clip-path: polygon(0% 0%, 85% 0%, 100% 50%, 85% 100%, 0% 100%); transition: clip-path 0.25s ease;">
              ✦ TAG PROMOCIONAL
            </div>
          </div>
        </div>
      `;
      const shape = container.querySelector<HTMLElement>('#clip-target-shape');
      const buttons = container.querySelectorAll<HTMLButtonElement>('#clip-btns button');

      buttons.forEach(b => {
        b.addEventListener('click', () => {
          buttons.forEach(x => x.classList.remove('is-active'));
          b.classList.add('is-active');
          const clip = b.getAttribute('data-clip') || 'none';
          const name = b.getAttribute('data-name') || 'Forma';
          if (shape) {
            shape.style.clipPath = clip;
            shape.textContent = `✦ ${name.toUpperCase()}`;
          }
        });
      });
    }
  },

  // 15. BOX SIZING & CONTROLE DE CAIXA
  {
    id: 'box-sizing-control',
    name: 'Controle de Caixa (box-sizing: border-box)',
    ptName: 'Imunidade a Quebra de Layout e Cálculo Preciso de Dimensão',
    category: 'dimension',
    categoryLabel: 'Dimensões & Box Model',
    properties: ['box-sizing', 'width', 'padding', 'border-width'],
    targetComponents: ['input', 'button', 'card', 'table', 'modal'],
    targetComponentsLabels: [
      '100% dos Componentes da Aplicação',
      'Campos de Formulário com width: 100%',
      'Células de Tabelas e Grids Responsivas',
      'Cards e Caixas de Diálogo'
    ],
    concept: 'Instrui o navegador a incluir o `padding` e o `border` dentro da largura (`width`) estipulada, impedindo estouro de margem.',
    purpose: 'Evitar o erro nº 1 de front-end, onde um campo com `width: 100%` somado a `padding: 16px` ultrapassa a tela e gera scroll horizontal quebrado.',
    goodPractice: 'Aplique no seletor universal `*, *::before, *::after { box-sizing: border-box; }` na primeira linha do seu CSS reset/tokens.',
    commonPitfall: 'Deixar componentes no padrão legado do navegador (`box-sizing: content-box`), onde cada pixel de borda empurra os elementos vizinhos para fora.',
    mnemonic: 'Border-box é a mala de viagem rígida: tudo que você guarda dentro do padding fica contido na medida exata da mala.',
    htmlSnippet: `<div class="container-safe">
  <input type="text" class="input-full" placeholder="100% de largura perfeita">
</div>`,
    cssSnippet: `/* Regra de Ouro universal de CSS moderno */
*, *::before, *::after {
  box-sizing: border-box;
}

.input-full {
  width: 100%;
  padding: 1rem;
  border: 2px solid var(--border-medium);
  /* Com border-box, a largura final continua exatamente 100% */
}`,
    renderInteractive: (container: HTMLElement) => {
      container.innerHTML = `
        <div class="ctrl-demo-wrapper">
          <div class="ctrl-demo-toolbar">
            <span class="ctrl-demo-label">Modelo:</span>
            <div class="ctrl-btn-group" id="bsize-btns">
              <button type="button" class="ctrl-micro-btn is-active" data-model="border-box">border-box (Correto / Contido)</button>
              <button type="button" class="ctrl-micro-btn" data-model="content-box">content-box (Estoura Layout!)</button>
            </div>
          </div>
          <div style="border: 2px dashed var(--color-danger); padding: 0.5rem; border-radius: 8px; background: rgba(239,68,68,0.05); margin-top: 0.5rem;">
            <div style="font-size: 0.6875rem; color: var(--color-danger); margin-bottom: 0.25rem; font-weight: 600;">
              Limite Máximo do Contêiner Pai (Linha Vermelha)
            </div>
            <div id="bsize-sample" style="width: 100%; padding: 1.25rem; border: 4px solid var(--brand-primary); background: var(--bg-surface-elevated); box-sizing: border-box; border-radius: 6px; font-size: 0.8125rem; color: var(--text-primary); transition: all 0.2s ease;">
              width: 100% + padding: 20px + border: 4px
            </div>
          </div>
        </div>
      `;
      const sample = container.querySelector<HTMLElement>('#bsize-sample');
      const buttons = container.querySelectorAll<HTMLButtonElement>('#bsize-btns button');

      buttons.forEach(b => {
        b.addEventListener('click', () => {
          buttons.forEach(x => x.classList.remove('is-active'));
          b.classList.add('is-active');
          const model = b.getAttribute('data-model') || 'border-box';
          if (sample) sample.style.boxSizing = model;
        });
      });
    }
  },

  // 16. MICROINTERAÇÕES TÁTEIS & ELEVAÇÃO (TRANSFORMS & TRANSITIONS)
  {
    id: 'tactile-transforms',
    name: 'Microinterações Táteis & Hover (transform)',
    ptName: 'Feedback Tátil de Clique e Elevação ao Passar o Mouse',
    category: 'interaction',
    categoryLabel: 'Microinterações & Movimento',
    properties: ['transform', 'transition'],
    targetComponents: ['button', 'card', 'badge', 'dropdown'],
    targetComponentsLabels: [
      'Botões de Ação Clicáveis (Efeito Pressionar)',
      'Cards de Produtos e Notícias no Hover',
      'Ícones de Ação e Botões Flutuantes (FAB)',
      'Itens de Lista e Badges Interativos'
    ],
    concept: 'Manipula a matriz de renderização da GPU (escala, translação e rotação) para produzir feedback visual de toque e movimento instantâneo sem repintar o DOM.',
    purpose: 'Transformar botões estáticos em gatilhos com sensação de mola física real, aumentando o engajamento e a certeza do clique.',
    goodPractice: 'Utilize `transform: translateY(-2px)` no hover e `transform: scale(0.97)` no clique (`:active`), com transição rápida entre 120ms e 150ms.',
    commonPitfall: 'Animar propriedades de layout como `top`, `margin` ou `width` em vez de `transform` causa reflows pesados e engasgos na taxa de quadros (60fps).',
    mnemonic: 'Transformação é pura física: o que você aperta afunda (scale down); o que você aponta sobe em sua direção (lift up).',
    htmlSnippet: `<button class="btn-spring">Botão Interativo</button>`,
    cssSnippet: `.btn-spring {
  transition: transform 140ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 140ms ease;
}

.btn-spring:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(99, 102, 241, 0.4);
}

.btn-spring:active {
  transform: scale(0.97) translateY(0);
}`,
    renderInteractive: (container: HTMLElement) => {
      container.innerHTML = `
        <div class="ctrl-demo-wrapper">
          <div style="display: flex; gap: 1.25rem; align-items: center; justify-content: center; padding: 1rem 0; flex-wrap: wrap;">
            <button type="button" class="ctrl-spring-btn" style="background: var(--brand-primary); color: white; border: none; border-radius: 8px; padding: 0.75rem 1.5rem; font-weight: 600; font-size: 0.875rem; cursor: pointer; transition: transform 0.15s ease, box-shadow 0.15s ease;">
              Passe o Mouse e Clique
            </button>
            <div class="ctrl-spring-card" style="background: var(--bg-surface-elevated); border: 1px solid var(--border-medium); border-radius: 8px; padding: 0.75rem 1.25rem; cursor: pointer; transition: transform 0.2s ease, box-shadow 0.2s ease;">
              <span style="font-size: 0.8125rem; font-weight: 600; color: var(--text-primary); display: block;">Card Clicável</span>
              <span style="font-size: 0.75rem; color: var(--text-muted);">Eleva no hover</span>
            </div>
          </div>
        </div>
      `;
      const btn = container.querySelector<HTMLElement>('.ctrl-spring-btn');
      const card = container.querySelector<HTMLElement>('.ctrl-spring-card');

      if (btn) {
        btn.addEventListener('mouseenter', () => {
          btn.style.transform = 'translateY(-2px)';
          btn.style.boxShadow = '0 8px 20px rgba(99,102,241,0.45)';
        });
        btn.addEventListener('mouseleave', () => {
          btn.style.transform = 'translateY(0)';
          btn.style.boxShadow = 'none';
        });
        btn.addEventListener('mousedown', () => {
          btn.style.transform = 'scale(0.96)';
        });
        btn.addEventListener('mouseup', () => {
          btn.style.transform = 'translateY(-2px)';
        });
      }

      if (card) {
        card.addEventListener('mouseenter', () => {
          card.style.transform = 'translateY(-4px)';
          card.style.boxShadow = '0 12px 24px -4px rgba(0,0,0,0.4)';
          card.style.borderColor = 'var(--brand-primary)';
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = 'translateY(0)';
          card.style.boxShadow = 'none';
          card.style.borderColor = 'var(--border-medium)';
        });
      }
    }
  },

  // 17. CONTENÇÃO DE TRANSBORDO & RETICÊNCIAS (OVERFLOW & TEXT-OVERFLOW)
  {
    id: 'overflow-containment',
    name: 'Contenção de Transbordo (overflow: hidden & ellipsis)',
    ptName: 'Máscara de Imagens em Curvaturas e Truncamento de Texto',
    category: 'overflow',
    categoryLabel: 'Transbordo & Recorte',
    properties: ['overflow', 'text-overflow', 'white-space'],
    targetComponents: ['card', 'badge', 'modal', 'table', 'button'],
    targetComponentsLabels: [
      'Cards com Imagens no Topo (Proteção de border-radius)',
      'Barras de Progresso com Preenchimento Arredondado',
      'Chips de Tags e Itens de Lista com Texto Longo',
      'Células de Tabelas Densas com Truncamento (...)'
    ],
    concept: 'Determina como o conteúdo excedente à caixa do componente deve ser tratado: recortado (`hidden`) ou truncado com reticências (`ellipsis`).',
    purpose: 'Impedir que imagens pontudas vazem os cantos arredondados de cards e evitar que títulos extensos quebrem a linha de botões e tabelas.',
    goodPractice: 'Ao arredondar um Card que contém uma imagem `<img>` ou banner de fundo no topo, coloque obrigatoriamente `overflow: hidden;` no Card pai.',
    commonPitfall: 'Esquecer `white-space: nowrap;` ao configurar `text-overflow: ellipsis;` — sem o `nowrap`, o texto quebra de linha normalmente e nunca exibe as reticências.',
    mnemonic: 'Reticências (...) são a placa de "continua no próximo capítulo": cortam com elegância sem quebrar o layout.',
    htmlSnippet: `<div class="card-protected">
  <img src="banner.jpg" alt="Foto">
  <h4 class="title-ellipsis">Título Muito Longo Que Deve Ficar Em Uma Linha</h4>
</div>`,
    cssSnippet: `/* Card com imagem que respeita o raio dos cantos */
.card-protected {
  border-radius: 12px;
  overflow: hidden; /* Corta a imagem quadrada nos cantos arredondados */
}

/* Truncamento clássico de 1 linha com reticências */
.title-ellipsis {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 200px;
}`,
    renderInteractive: (container: HTMLElement) => {
      container.innerHTML = `
        <div class="ctrl-demo-wrapper">
          <div class="ctrl-demo-toolbar">
            <span class="ctrl-demo-label">overflow:</span>
            <div class="ctrl-btn-group" id="ov-btns">
              <button type="button" class="ctrl-micro-btn is-active" data-ov="hidden">hidden (Corta Cantos Perfeitos)</button>
              <button type="button" class="ctrl-micro-btn" data-ov="visible">visible (Vaza Pontas Quadradas!)</button>
            </div>
          </div>
          <div style="display: flex; justify-content: center; padding: 1rem 0;">
            <div id="ov-card" style="width: 240px; border-radius: 16px; border: 2px solid var(--brand-primary); background: var(--bg-surface-elevated); overflow: hidden; transition: all 0.2s ease;">
              <div style="height: 65px; background: linear-gradient(135deg, #f59e0b, #ef4444); display: flex; align-items: center; justify-content: center; color: white; font-weight: 700; font-size: 0.8125rem;">
                Imagem de Topo
              </div>
              <div style="padding: 0.75rem;">
                <p id="ov-text" style="margin: 0; font-size: 0.8125rem; color: var(--text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                  Título extremamente longo que será truncado com reticências perfeitas
                </p>
              </div>
            </div>
          </div>
        </div>
      `;
      const card = container.querySelector<HTMLElement>('#ov-card');
      const buttons = container.querySelectorAll<HTMLButtonElement>('#ov-btns button');

      buttons.forEach(b => {
        b.addEventListener('click', () => {
          buttons.forEach(x => x.classList.remove('is-active'));
          b.classList.add('is-active');
          const ov = b.getAttribute('data-ov') || 'hidden';
          if (card) card.style.overflow = ov;
        });
      });
    }
  }
];

export interface StudioComponentPreset {
  readonly id: string;
  readonly name: string;
  readonly description: string;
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
}

export const STUDIO_PRESETS: readonly StudioComponentPreset[] = [
  {
    id: 'modern-btn',
    name: 'Botão Moderno (Rim Light + Tactile)',
    description: 'Botão primário com cantos de 8px, luz superior especular e resposta tátil ao clique.',
    targetType: 'button',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColorType: 'subtle',
    borderRadius: 8,
    isPill: false,
    shadowType: 'rim',
    focusRingType: 'dual',
    isGlass: false,
    interactionType: 'tactile'
  },
  {
    id: 'pro-card',
    name: 'Card de Destaque VIP (Gradiente + Elevado)',
    description: 'Card com borda em degradê luminoso, elevação de eixo Z e efeito hover de levitação.',
    targetType: 'card',
    borderStyle: 'solid',
    borderWidth: 2,
    borderColorType: 'gradient',
    borderRadius: 14,
    isPill: false,
    shadowType: 'elevated',
    focusRingType: 'none',
    isGlass: false,
    interactionType: 'lift'
  },
  {
    id: 'input-inset',
    name: 'Input Tátil com Rebaixo Côncavo',
    description: 'Campo de texto com sensação de cavidade na superfície e foco com outline offset.',
    targetType: 'input',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColorType: 'subtle',
    borderRadius: 8,
    isPill: false,
    shadowType: 'inset',
    focusRingType: 'outline',
    isGlass: false,
    interactionType: 'none'
  },
  {
    id: 'pill-badge',
    name: 'Chip Pílula com Status Glow',
    description: 'Etiqueta compacta com curvatura de 9999px e brilho bioluminescente difuso.',
    targetType: 'badge',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColorType: 'primary',
    borderRadius: 9999,
    isPill: true,
    shadowType: 'glow',
    focusRingType: 'none',
    isGlass: false,
    interactionType: 'lift'
  },
  {
    id: 'glass-modal',
    name: 'Modal Flutuante com Vidro Acrílico',
    description: 'Caixa de diálogo suspensa com desfoque de fundo (backdrop-filter) e sombra de elevação 3.',
    targetType: 'modal',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColorType: 'subtle',
    borderRadius: 16,
    isPill: false,
    shadowType: 'floating',
    focusRingType: 'none',
    isGlass: true,
    interactionType: 'none'
  }
];

