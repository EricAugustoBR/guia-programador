/**
 * Catálogo detalhado das 22 skills do repositório `emilkowalski/skills`
 * com exemplo visual interativo (HTML/CSS nativo), código copiável e notas pedagógicas.
 */

import type { AppleHigExample } from './apple-hig-examples';

export const APPLE_EMIL_EXAMPLES: readonly AppleHigExample[] = [
  {
    id: 'apple-design',
    title: 'Apple Design (Designing Fluid Interfaces na Web)',
    categoryLabel: 'Fluidez & WWDC',
    concept:
      'Traduz os princípios da WWDC (*Designing Fluid Interfaces*): feedback imediato no pointer-down, movimento contínuo e física natural.',
    whyItMatters:
      'A sensação de resposta instantânea é o que faz uma interface parecer física e viva — qualquer atraso até o `click` (mouse-up) faz o app parecer travado.',
    previewHint: 'Segure e solte o botão abaixo para sentir a resposta imediata no pointer-down (`:active`) com escala tátil.',
    previewHtml: `
      <div class="emil-demo-box">
        <button type="button" class="emil-fluid-btn" data-fluid-press>
          <span>Pressionar e Segurar</span>
        </button>
        <div class="hig-feedback-chip" data-fluid-state>Estado: aguardando toque/clique</div>
      </div>
    `,
    htmlCode: `<button type="button" class="emil-fluid-btn">
  Pressionar e Segurar
</button>`,
    cssCode: `.emil-fluid-btn {
  padding: 0.75rem 1.4rem;
  border-radius: 14px;
  border: none;
  background: #007aff;
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
  transition: transform 120ms cubic-bezier(0.22, 1, 0.36, 1),
              filter 120ms ease-out;
}

/* Feedback nasce no pressionamento (pointer-down), não na soltura */
.emil-fluid-btn:active {
  transform: scale(0.96);
  filter: brightness(0.92);
}`,
    higRules: [
      'Responder no `pointerdown` / `:active` em vez de esperar o `click` completo.',
      'Manter a redução de escala sutil (`0.96`–`0.97`) para parecer peso físico, não um botão encolhendo.',
      'Respeitar `prefers-reduced-motion` removendo transições de deslocamento quando solicitado.'
    ],
    pitfall:
      'Usar `transition: all 300ms` no botão — o feedback fica lento e atrasa propriedades que não deveriam animar.',
    mnemonic:
      'Apple Design = "Tocou, respondeu na hora — nunca espere soltar o dedo".'
  },
  {
    id: 'emil-design-eng',
    title: 'Design Engineering (Detalhes Invisíveis & Popover Origin)',
    categoryLabel: 'Design Engineering',
    concept:
      'Reúne os detalhes sutis que elevam uma UI: popovers nascendo do gatilho (`transform-origin`), escala inicial `0.95` (nunca `0`) e easing `ease-out`.',
    whyItMatters:
      'No mundo real nada aparece do nada (`scale(0)`): escalar de `0.95` a partir do botão cria continuidade espacial imediata.',
    previewHint: 'Abra e feche o popover para observar a origem da animação ancorada no botão.',
    previewHtml: `
      <div class="emil-demo-box" style="min-height: 200px; justify-content: flex-start;">
        <div class="emil-popover-wrap">
          <button type="button" class="hig-btn-secondary" data-emil-popover-btn aria-expanded="false">
            Opções Rápidas ▾
          </button>
          <div class="emil-popover" data-emil-popover>
            <div class="hig-row-title">Origem ancorada</div>
            <p class="hig-row-sub">Escala de 0.95 → 1 a partir de <code>top center</code> com <code>ease-out</code> em 160ms.</p>
          </div>
        </div>
      </div>
    `,
    htmlCode: `<div class="emil-popover-wrap">
  <button type="button" aria-expanded="true">Opções Rápidas ▾</button>
  <div class="emil-popover is-open" role="dialog">...</div>
</div>`,
    cssCode: `.emil-popover {
  transform-origin: top center;
  opacity: 0;
  transform: scale(0.95) translateY(-4px);
  pointer-events: none;
  transition: transform 160ms cubic-bezier(0.22, 1, 0.36, 1),
              opacity 140ms ease-out;
}

.emil-popover.is-open {
  opacity: 1;
  transform: scale(1) translateY(0);
  pointer-events: auto;
}`,
    higRules: [
      'Popovers escalam a partir do gatilho (`transform-origin`); modais centralizados escalam do centro.',
      'Começar em `scale(0.95)` + `opacity: 0`, nunca em `scale(0)`.',
      'Preferir `ease-out` para entradas: começa rápido (feedback imediato) e desacelera suavemente.'
    ],
    pitfall:
      'Usar `ease-in` em dropdowns e popovers — o começo lento passa sensação de lentidão do sistema.',
    mnemonic:
      'Design Eng = "Nasce do botão, começa em 0.95, entra com ease-out".'
  },
  {
    id: 'animate',
    title: 'Animate (Framework de Decisão de Animações Web)',
    categoryLabel: 'Motion Web',
    concept:
      'Decide antes de codar: deve animar? Qual propósito? Qual propriedade composta? Qual curva, duração e saída?',
    whyItMatters:
      'Animações bem calibradas (150ms–250ms, apenas `transform` e `opacity`) orientam o olhar sem atrasar o trabalho do usuário.',
    previewHint: 'Clique em "Alternar Cartão" para ver entrada/saída calibrada em 200ms.',
    previewHtml: `
      <div class="emil-demo-box">
        <button type="button" class="hig-pill-btn is-active" data-animate-toggle>Alternar Cartão</button>
        <div class="emil-animate-card is-visible" data-animate-card>
          <div class="hig-row-title">Notificação Salva</div>
          <p class="hig-row-sub">Entrada em 200ms (<code>ease-out</code>) apenas com <code>transform</code> e <code>opacity</code>.</p>
        </div>
      </div>
    `,
    htmlCode: `<div class="emil-animate-card is-visible">
  <h4>Notificação Salva</h4>
  <p>Apenas transform e opacity — 60fps garantidos.</p>
</div>`,
    cssCode: `.emil-animate-card {
  opacity: 0;
  transform: translateY(8px) scale(0.98);
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1),
              opacity 180ms ease-out;
}

.emil-animate-card.is-visible {
  opacity: 1;
  transform: translateY(0) scale(1);
}

@media (prefers-reduced-motion: reduce) {
  .emil-animate-card { transition: opacity 120ms linear; transform: none; }
}`,
    higRules: [
      'Manter transições de UI entre 150ms e 250ms (acima de 300ms parece lento em uso frequente).',
      'Animar exclusivamente `transform` e `opacity` para rodar na compositor thread.',
      'Saídas podem ser ligeiramente mais rápidas que entradas.'
    ],
    pitfall:
      'Usar durações de 500ms–800ms em interações cotidianas como abrir abas ou menus.',
    mnemonic:
      'Animate = "200ms, transform + opacity, reduzido se o usuário pedir".'
  },
  {
    id: 'animate-expo',
    title: 'Animate Expo (React Native, Reanimated & UI Thread)',
    categoryLabel: 'Mobile & Expo',
    concept:
      'Mantém gestos, bottom sheets e transições de tela em React Native/Expo rodando fora da thread JS usando Reanimated + Gesture Handler.',
    whyItMatters:
      'No mobile real, animar via estado React (`useState`) na thread JS causa engasgos visíveis assim que uma API responde.',
    previewHint: 'Simulação visual de um Bottom Sheet mobile com puxador (grabber) e Snap Point.',
    previewHtml: `
      <div class="emil-demo-box">
        <div class="emil-expo-phone">
          <div class="emil-expo-sheet" data-expo-sheet="half">
            <div class="emil-grabber" aria-hidden="true"></div>
            <div class="hig-row-title">Bottom Sheet (UI Thread)</div>
            <p class="hig-row-sub">Worklet Reanimated · 120fps mesmo com JS ocupado.</p>
            <div class="hig-inline-actions" style="margin-top: 0.6rem;">
              <button type="button" class="hig-pill-btn is-active" data-expo-snap="half">50%</button>
              <button type="button" class="hig-pill-btn" data-expo-snap="full">Expandir</button>
            </div>
          </div>
        </div>
      </div>
    `,
    htmlCode: `<!-- Conceito equivalente em React Native / Expo Reanimated -->
<div class="emil-expo-sheet" data-snap="half">
  <div class="emil-grabber"></div>
  <h4>Bottom Sheet (UI Thread)</h4>
</div>`,
    cssCode: `/* Na web ou no Reanimated: transições baseadas em transform Y */
.emil-expo-sheet {
  border-radius: 20px 20px 0 0;
  background: var(--bg-surface-elevated);
  padding: 0.75rem 1rem 1rem;
  transform: translateY(38%);
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

.emil-expo-sheet[data-expo-sheet="full"] {
  transform: translateY(0%);
}`,
    higRules: [
      'Usar `useSharedValue` e `useAnimatedStyle` para manter animações na UI thread.',
      'Combinar transições críticas com feedback háptico leve (`expo-haptics`).',
      'Evitar `setState` dentro de eventos `onScroll` ou `onGestureUpdate`.'
    ],
    pitfall:
      'Testar animações apenas no simulador do desktop e ignorar quedas de frame em aparelhos reais.',
    mnemonic:
      'Animate Expo = "Gestos na UI Thread, nunca bloqueando o JS".'
  },
  {
    id: 'gestures',
    title: 'Gestures (Tracking 1:1 & Rubber-Banding)',
    categoryLabel: 'Gestos & Física',
    concept:
      'Constrói interações de arrastar e deslizar onde o elemento acompanha o ponteiro 1:1 com `setPointerCapture` e resiste suavemente nos limites.',
    whyItMatters:
      'Quando o objeto não acompanha o dedo exatamente onde foi agarrado, a ilusão de manipulação direta quebra na hora.',
    previewHint: 'Arraste o cartão horizontalmente com o mouse ou dedo e solte para ver o retorno elástico.',
    previewHtml: `
      <div class="emil-demo-box">
        <div class="emil-drag-track">
          <div class="emil-drag-card" data-drag-card>
            <div class="hig-row-title">Arraste-me ↔</div>
            <span class="hig-row-sub" data-drag-offset>dx: 0px</span>
          </div>
        </div>
      </div>
    `,
    htmlCode: `<div class="emil-drag-track">
  <div class="emil-drag-card" id="drag-card">
    Arraste-me ↔
  </div>
</div>`,
    cssCode: `.emil-drag-card {
  user-select: none;
  touch-action: none;
  cursor: grab;
  padding: 1rem 1.5rem;
  border-radius: 16px;
  background: var(--bg-surface-elevated);
  border: 1px solid var(--border-medium);
  will-change: transform;
}

.emil-drag-card:active { cursor: grabbing; }`,
    higRules: [
      'Usar `setPointerCapture(e.pointerId)` para não perder o rastreamento se o cursor sair do elemento.',
      'Aplicar resistência (rubber-banding) além dos limites em vez de travar seco.',
      'Projetar a velocidade da soltura para decidir se o swipe conclui ou volta.'
    ],
    pitfall:
      'Centralizar o elemento no cursor ao começar o drag, ignorando o offset exato de onde o usuário agarrou.',
    mnemonic:
      'Gestures = "Grudado 1:1 no dedo, resiste na borda, devolve com mola".'
  },
  {
    id: 'choreograph',
    title: 'Choreograph (Sequência, Líder e Stagger Sutil)',
    categoryLabel: 'Coreografia',
    concept:
      'Coordena vários elementos entrando juntos definindo quem lidera, quem segue com atraso mínimo (25–40ms) e o que fica estático.',
    whyItMatters:
      'Staggers longos fazem a tela parecer lenta; atrasos sutis criam ritmo elegante sem fazer o usuário esperar.',
    previewHint: 'Clique em "Reproduzir Coreografia" para ver os itens entrarem em cascata rápida.',
    previewHtml: `
      <div class="emil-demo-box">
        <button type="button" class="hig-pill-btn is-active" data-choreo-replay>Reproduzir Coreografia</button>
        <div class="emil-choreo-list" data-choreo-list>
          <div class="emil-choreo-item" style="--i:0">1. Cabeçalho lidera (0ms)</div>
          <div class="emil-choreo-item" style="--i:1">2. Resumo segue (+35ms)</div>
          <div class="emil-choreo-item" style="--i:2">3. Ação principal fecha (+70ms)</div>
        </div>
      </div>
    `,
    htmlCode: `<div class="emil-choreo-list is-playing">
  <div class="emil-choreo-item" style="--i: 0">1. Cabeçalho lidera</div>
  <div class="emil-choreo-item" style="--i: 1">2. Resumo segue</div>
  <div class="emil-choreo-item" style="--i: 2">3. Ação principal</div>
</div>`,
    cssCode: `.emil-choreo-item {
  opacity: 0;
  transform: translateY(10px);
  animation: choreoIn 240ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
  animation-delay: calc(var(--i) * 35ms);
}

@keyframes choreoIn {
  to { opacity: 1; transform: translateY(0); }
}`,
    higRules: [
      'Manter o stagger curto (25ms–45ms por item) e limitar o atraso total a ~200ms.',
      'Não animar elementos estruturais fixos (navbar, sidebar) durante trocas de conteúdo.',
      'Um elemento claro lidera a direção do movimento.'
    ],
    pitfall:
      'Aplicar `delay: index * 150ms` em uma lista de 20 itens — o último item demora 3 segundos para aparecer.',
    mnemonic:
      'Choreograph = "Cascata curta (35ms), nunca fila de espera".'
  },
  {
    id: 'review-animations',
    title: 'Review Animations (Tabela Antes / Depois / Por quê)',
    categoryLabel: 'Auditoria de Motion',
    concept:
      'Revisa transições existentes com critério rigoroso e apresenta cada correção em formato objetivo (Antes → Depois → Motivo).',
    whyItMatters:
      'Transforma feedback subjetivo ("parece estranho") em correções concretas de curva, propriedade e duração.',
    previewHint: 'Passe o mouse nos dois cartões para sentir a diferença entre `ease-in` lento vs `ease-out` calibrado.',
    previewHtml: `
      <div class="emil-compare-grid">
        <div class="emil-compare-card is-bad">
          <span class="hig-eyebrow" style="color: #ff453a;">ANTES (EVITAR)</span>
          <div class="hig-row-title">transition: all 500ms ease-in</div>
          <p class="hig-row-sub">Começa travado, anima todas as propriedades e parece pesado.</p>
        </div>
        <div class="emil-compare-card is-good">
          <span class="hig-eyebrow" style="color: #34c759;">DEPOIS (CORRETO)</span>
          <div class="hig-row-title">transform 180ms ease-out</div>
          <p class="hig-row-sub">Resposta imediata no hover, suave na chegada e 60fps.</p>
        </div>
      </div>
    `,
    htmlCode: `<div class="card-good">Hover calibrado</div>`,
    cssCode: `/* Antes: lento e impreciso */
.card-bad { transition: all 500ms ease-in; }

/* Depois: específico e responsivo */
.card-good {
  transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1),
              border-color 180ms ease-out;
}
.card-good:hover { transform: translateY(-2px); }`,
    higRules: [
      'Substituir `transition: all` pelas propriedades exatas (`transform`, `opacity`, `border-color`).',
      'Trocar `ease-in` por `ease-out` em interações iniciadas pelo usuário.',
      'Sempre adicionar `:active` tátil em botões interativos.'
    ],
    pitfall:
      'Deixar `transition: all` em elementos com resize ou mudança de tema — o layout inteiro "derrete" ao alternar Dark/Light.',
    mnemonic:
      'Review = "Nunca `all`, nunca `ease-in` na entrada, sempre específico".'
  },
  {
    id: 'improve-animations',
    title: 'Improve Animations (Auditoria Priorizada do Repositório)',
    categoryLabel: 'Auditoria de Motion',
    concept:
      'Audita todas as animações do codebase e gera um plano priorizado (P0 alto impacto → P2 refinamento) pronto para execução.',
    whyItMatters:
      'Permite elevar a qualidade visual de um produto inteiro sem sair mexendo em tudo ao mesmo tempo.',
    previewHint: 'Marque os itens da auditoria simulada para acompanhar o progresso de polimento.',
    previewHtml: `
      <div class="hig-grouped-list" style="width: 100%; max-width: 440px;">
        <label class="hig-list-row" style="cursor: pointer;">
          <div>
            <div class="hig-row-title">P0 · Trocar animações de <code>height</code> por <code>transform</code></div>
            <div class="hig-row-sub">Elimina layout thrashing no accordion</div>
          </div>
          <input type="checkbox" checked />
        </label>
        <label class="hig-list-row" style="cursor: pointer;">
          <div>
            <div class="hig-row-title">P1 · Adicionar <code>transform-origin</code> nos popovers</div>
            <div class="hig-row-sub">Ancora a abertura ao botão disparador</div>
          </div>
          <input type="checkbox" />
        </label>
        <label class="hig-list-row" style="cursor: pointer;">
          <div>
            <div class="hig-row-title">P2 · Respeitar <code>prefers-reduced-motion</code></div>
            <div class="hig-row-sub">Fallback acessível em todas as telas</div>
          </div>
          <input type="checkbox" />
        </label>
      </div>
    `,
    htmlCode: `<!-- Checklist de prioridade P0 -> P2 para auditoria de motion -->
<ul>
  <li>P0: Remover animações que disparam layout reflow</li>
  <li>P1: Corrigir curvas e transform-origin</li>
  <li>P2: Adicionar prefers-reduced-motion</li>
</ul>`,
    cssCode: `/* Exemplo de correção P2 global segura */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}`,
    higRules: [
      'Priorizar primeiro bugs de performance (P0) e saltos visuais.',
      'Corrigir interações mais frequentes (menus, modais, abas) antes de telas raras.',
      'Documentar cada ajuste de forma autocontida.'
    ],
    pitfall:
      'Tentar reescrever todas as animações de um app num único commit gigante sem priorizar.',
    mnemonic:
      'Improve = "Primeiro o que trava (P0), depois o que aparece todo dia (P1)".'
  },
  {
    id: 'find-animation-opportunities',
    title: 'Find Animation Opportunities (Onde Animar — e Onde Não)',
    categoryLabel: 'Motion Web',
    concept:
      'Identifica transições de estado que ganham clareza com movimento (ex.: indicador deslizante de aba) e evita animar ações de alta frequência.',
    whyItMatters:
      'Movimento com propósito explica "de onde veio e para onde foi" sem virar decoração gratuita.',
    previewHint: 'Clique nas abas para ver o indicador ativo deslizar indicando continuidade espacial.',
    previewHtml: `
      <div class="emil-demo-box">
        <div class="emil-tabs-sliding" data-sliding-tabs>
          <div class="emil-tab-indicator" data-tab-indicator></div>
          <button type="button" class="emil-slide-tab is-active" data-slide-idx="0">Visão Geral</button>
          <button type="button" class="emil-slide-tab" data-slide-idx="1">Métricas</button>
          <button type="button" class="emil-slide-tab" data-slide-idx="2">Logs</button>
        </div>
      </div>
    `,
    htmlCode: `<div class="emil-tabs-sliding">
  <div class="emil-tab-indicator" style="transform: translateX(0%)"></div>
  <button type="button">Visão Geral</button>
  <button type="button">Métricas</button>
  <button type="button">Logs</button>
</div>`,
    cssCode: `.emil-tabs-sliding {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  background: rgba(118, 118, 128, 0.2);
  padding: 4px;
  border-radius: 12px;
}

.emil-tab-indicator {
  position: absolute;
  top: 4px;
  left: 4px;
  width: calc((100% - 8px) / 3);
  height: calc(100% - 8px);
  border-radius: 8px;
  background: var(--bg-surface);
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}`,
    higRules: [
      'Animar quando o movimento comunica relação espacial (abas, reordenação, expansão).',
      'Não animar ações disparadas 100 vezes por dia via atalho de teclado.',
      'Cada animação precisa responder: "que dúvida do usuário isso resolve?".'
    ],
    pitfall:
      'Colocar fade-in em cada parágrafo ao rolar a página — atrasa a leitura e cansa o olho.',
    mnemonic:
      'Opportunities = "Anima para explicar, nunca só para enfeitar".'
  },
  {
    id: 'remove-animations',
    title: 'Remove Animations (Quando Menos é Muito Mais Rápido)',
    categoryLabel: 'Auditoria de Motion',
    concept:
      'Remove animações que atrapalham a produtividade: delays repetidos em grupos de tooltips, fade-ins desnecessários e transições em atalhos de teclado.',
    whyItMatters:
      'Em ferramentas de uso diário (Linear, Raycast, IDEs), velocidade percebida vale mais do que efeitos lentos.',
    previewHint: 'Compare a resposta de um atalho instantâneo (0ms) vs uma transição desnecessária de 400ms.',
    previewHtml: `
      <div class="emil-compare-grid">
        <div class="emil-compare-card">
          <span class="hig-eyebrow" style="color: #ff453a;">LENTO (400ms)</span>
          <button type="button" class="hig-btn-secondary" data-slow-toggle style="margin-top: 0.4rem;">Abrir Paleta (400ms)</button>
          <div class="emil-palette-box is-slow" data-slow-box>⌘K · Demora a responder</div>
        </div>
        <div class="emil-compare-card">
          <span class="hig-eyebrow" style="color: #34c759;">INSTANTÂNEO (0ms)</span>
          <button type="button" class="hig-btn-primary" data-fast-toggle style="margin-top: 0.4rem;">Abrir Paleta (0ms)</button>
          <div class="emil-palette-box is-fast" data-fast-box>⌘K · Resposta imediata</div>
        </div>
      </div>
    `,
    htmlCode: `<!-- Paleta de comando acionada por teclado: sem delay de entrada -->
<div class="command-palette is-open" role="dialog">
  <input type="search" placeholder="Digite um comando..." />
</div>`,
    cssCode: `/* Atalhos de teclado e grupos de tooltips já abertos: 0ms */
.command-palette {
  transition: none;
}`,
    higRules: [
      'Remover animação de entrada em command palettes (`⌘K`) e atalhos frequentes.',
      'Em barras de ícones, aplicar delay apenas no primeiro tooltip; os seguintes abrem em `0ms`.',
      'Remover fade-ins repetitivos em navegação entre abas de trabalho.'
    ],
    pitfall:
      'Achar que "mais animação = mais polimento" — excesso de motion faz o software parecer lento.',
    mnemonic:
      'Remove = "Se o usuário usa 50 vezes por dia, tira o delay".'
  },
  {
    id: 'animation-performance',
    title: 'Animation Performance (GPU Composite vs Layout Reflow)',
    categoryLabel: 'Performance 60/120fps',
    concept:
      'Mantém animações dentro do orçamento de 16ms/8ms usando apenas propriedades compostas (`transform`, `opacity`, `clip-path`).',
    whyItMatters:
      'Animar `width`, `height`, `top` ou `left` força o navegador a recalcular layout e repaint a cada frame, derrubando o FPS.',
    previewHint: 'Clique para alternar o deslocamento usando `transform: translateX()` na GPU.',
    previewHtml: `
      <div class="emil-demo-box">
        <div class="emil-perf-track">
          <div class="emil-perf-dot" data-perf-dot>GPU</div>
        </div>
        <button type="button" class="hig-pill-btn is-active" data-perf-toggle>Mover com transform (0 reflows)</button>
      </div>
    `,
    htmlCode: `<div class="emil-perf-dot is-moved">GPU</div>`,
    cssCode: `/* Correto: roda na compositor thread (GPU) */
.emil-perf-dot {
  transform: translateX(0);
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

.emil-perf-dot.is-moved {
  transform: translateX(180px);
}

/* Evite: dispara Layout + Paint a cada frame
.emil-perf-dot { left: 0; transition: left 280ms; }
*/`,
    higRules: [
      'Usar `transform` e `opacity` em vez de `top/left/width/height`.',
      'Evitar `will-change: transform` em centenas de elementos ao mesmo tempo (consome memória GPU).',
      'Evitar `backdrop-filter: blur()` animado frame a frame sobre áreas grandes.'
    ],
    pitfall:
      'Animar `max-height` ou `margin` em listas grandes e causar jank em celulares intermediários.',
    mnemonic:
      'Performance = "Transform e Opacity vivem na GPU; Left e Height travam a CPU".'
  },
  {
    id: 'animation-vocabulary',
    title: 'Animation Vocabulary (Curvas & Vocabulário de Motion)',
    categoryLabel: 'Vocabulário Motion',
    concept:
      'Usa termos precisos (`ease-out`, `spring snappy`, `overshoot`, `stagger`, `interruptible`) para pedir exatamente a sensação desejada.',
    whyItMatters:
      'Pedir "deixe mais bonito" gera resultados aleatórios; pedir "ease-out 180ms sem overshoot" entrega o resultado exato.',
    previewHint: 'Escolha uma curva abaixo para testar o comportamento do deslocamento.',
    previewHtml: `
      <div class="emil-demo-box">
        <div class="hig-inline-actions">
          <button type="button" class="hig-pill-btn is-active" data-curve="cubic-bezier(0.22, 1, 0.36, 1)">Snappy Ease-Out</button>
          <button type="button" class="hig-pill-btn" data-curve="cubic-bezier(0.34, 1.56, 0.64, 1)">Bouncy Overshoot</button>
          <button type="button" class="hig-pill-btn" data-curve="linear">Linear</button>
        </div>
        <div class="emil-perf-track" style="margin-top: 0.5rem;">
          <div class="emil-perf-dot" data-vocab-dot>●</div>
        </div>
      </div>
    `,
    htmlCode: `<div class="emil-vocab-dot">●</div>`,
    cssCode: `:root {
  --ease-out-expo: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-spring-bouncy: cubic-bezier(0.34, 1.56, 0.64, 1);
}

.emil-vocab-dot {
  transition: transform 380ms var(--ease-out-expo);
}`,
    higRules: [
      'Definir tokens de curvas no CSS (`--ease-out-expo`, `--ease-snappy`) para consistência global.',
      'Usar `linear` apenas para spinners contínuos ou progresso contínuo, nunca para UI.',
      'Reservar `overshoot` (bounce) para momentos lúdicos, não para menus corporativos.'
    ],
    pitfall:
      'Usar `ease` padrão do navegador para tudo sem distinguir entradas, saídas e molas.',
    mnemonic:
      'Vocabulary = "Nome exato da curva = código exato na primeira tentativa".'
  },
  {
    id: 'interrupt-ui',
    title: 'Interrupt UI (Animações Interrompíveis sem Saltos)',
    categoryLabel: 'Auditoria de Motion',
    concept:
      'Garante que clicar no meio de uma transição inverta o movimento suavemente a partir da posição atual, sem pular nem travar cliques.',
    whyItMatters:
      'Usuários rápidos não esperam animações terminarem; se um clique no meio da transição reiniciar ou for ignorado, o app parece quebrado.',
    previewHint: 'Clique repetidamente bem rápido no botão abaixo: a barra inverte no meio sem dar saltos.',
    previewHtml: `
      <div class="emil-demo-box">
        <button type="button" class="hig-btn-primary" data-interrupt-btn>Clicar Rápido (Inverter no Meio)</button>
        <div class="emil-perf-track">
          <div class="emil-interrupt-bar" data-interrupt-bar></div>
        </div>
      </div>
    `,
    htmlCode: `<div class="emil-interrupt-bar" id="bar"></div>`,
    cssCode: `/* CSS transitions são naturalmente interrompíveis a partir do frame atual */
.emil-interrupt-bar {
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, #007aff, #5856d6);
  transform-origin: left center;
  transform: scaleX(0.15);
  transition: transform 650ms cubic-bezier(0.22, 1, 0.36, 1);
}

.emil-interrupt-bar.is-expanded {
  transform: scaleX(1);
}`,
    higRules: [
      'Preferir `transition` ou springs reais em vez de `@keyframes` travados para estados alternáveis.',
      'Nunca desabilitar cliques (`pointer-events: none`) durante transições reversíveis.',
      'Testar clicando 5 vezes seguidas em abas, drawers e modais.'
    ],
    pitfall:
      'Usar `@keyframes` com `setTimeout` para controlar abertura/fechamento — clicar rápido dessincroniza o estado.',
    mnemonic:
      'Interrupt UI = "Testa clicando frenético: nunca pode pular nem travar".'
  },
  {
    id: 'mobile-native',
    title: 'Mobile Native (Web App com Cara de App Nativo)',
    categoryLabel: 'Mobile Web',
    concept:
      'Corrige os pequenos detalhes que denunciam um site no celular: `100dvh`, zoom automático em inputs `< 16px`, sticky hover e tap highlight.',
    whyItMatters:
      'Essas 5 linhas de CSS separam imediatamente uma página web comum de um PWA/app com sensação nativa no iOS e Android.',
    previewHint: 'Checklist interativo das correções mobile-native aplicadas ao componente.',
    previewHtml: `
      <div class="hig-grouped-list" style="width: 100%; max-width: 440px;">
        <div class="hig-list-row">
          <div>
            <div class="hig-row-title"><code>font-size: 16px</code> em inputs</div>
            <div class="hig-row-sub">Impede o zoom forçado do Safari iOS ao focar</div>
          </div>
          <span class="apple-skill-repo-pill is-hig">iOS Fix</span>
        </div>
        <div class="hig-list-row">
          <div>
            <div class="hig-row-title"><code>@media (hover: hover)</code></div>
            <div class="hig-row-sub">Elimina hover "preso" após toque no celular</div>
          </div>
          <span class="apple-skill-repo-pill is-emil">Touch Fix</span>
        </div>
        <div class="hig-list-row">
          <div>
            <div class="hig-row-title"><code>min-height: 100dvh</code> + <code>safe-area</code></div>
            <div class="hig-row-sub">Resolve o corte da barra de endereço mobile</div>
          </div>
          <span class="apple-skill-repo-pill is-hig">Viewport</span>
        </div>
      </div>
    `,
    htmlCode: `<input type="text" class="mobile-input" placeholder="Sem zoom indesejado no iOS" />`,
    cssCode: `.mobile-input {
  font-size: 16px; /* Evita auto-zoom no Safari iOS */
  touch-action: manipulation; /* Remove atraso de double-tap */
}

button {
  -webkit-tap-highlight-color: transparent;
}

@media (hover: hover) and (pointer: fine) {
  .btn:hover { background: var(--bg-surface-hover); }
}

.app-shell {
  min-height: 100dvh;
  padding-bottom: env(safe-area-inset-bottom);
}`,
    higRules: [
      'Nunca colocar `font-size < 16px` em `<input>` mobile no iOS.',
      'Envolver estilos `:hover` em `@media (hover: hover)` para não ficarem presos no toque.',
      'Trocar `100vh` por `100dvh` e respeitar `env(safe-area-inset-*)`.'
    ],
    pitfall:
      'Testar apenas no DevTools desktop sem verificar sticky hover e zoom de input em um celular real.',
    mnemonic:
      'Mobile Native = "16px no input, 100dvh na tela, hover só onde tem mouse".'
  },
  {
    id: 'break-ui',
    title: 'Break UI (Teste de Estresse com Dados Extremos)',
    categoryLabel: 'QA & Robustez',
    concept:
      'Estressa componentes com piores cenários reais: nomes de 60 caracteres, e-mails sem espaço, contadores `999,999+` e textos de 1 letra.',
    whyItMatters:
      'Layouts sempre ficam bonitos com "Ana Silva" — eles só quebram em produção quando chega "Maximiliano-Albuquerque-Sobrinho-Neto".',
    previewHint: 'Clique em "Injetar Worst-Case Data" para testar a blindagem do card.',
    previewHtml: `
      <div class="emil-demo-box">
        <button type="button" class="hig-pill-btn is-active" data-break-toggle>Injetar Worst-Case Data</button>
        <div class="emil-stress-card">
          <div class="emil-stress-avatar" aria-hidden="true">MA</div>
          <div class="emil-stress-body">
            <div class="emil-stress-name" data-stress-name>Ana Silva</div>
            <div class="emil-stress-email" data-stress-email>ana@empresa.com</div>
          </div>
          <span class="emil-stress-count" data-stress-count>12</span>
        </div>
      </div>
    `,
    htmlCode: `<div class="emil-stress-card">
  <div class="emil-stress-body">
    <div class="emil-stress-name">Nome Extremamente Longo...</div>
    <div class="emil-stress-email">email.gigante@subdominio.empresa.com.br</div>
  </div>
  <span class="emil-stress-count">999,999+</span>
</div>`,
    cssCode: `.emil-stress-body {
  min-width: 0; /* Essencial para text-overflow funcionar dentro de flex/grid */
  flex: 1;
}

.emil-stress-name,
.emil-stress-email {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.emil-stress-count {
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
}`,
    higRules: [
      'Sempre aplicar `min-width: 0` em filhos flex/grid que contenham texto truncado.',
      'Usar `font-variant-numeric: tabular-nums` em contadores e preços dinâmicos.',
      'Proteger badges/botões à direita com `flex-shrink: 0`.'
    ],
    pitfall:
      'Esquecer `min-width: 0` no container flex — o texto gigante empurra o card e cria scroll horizontal.',
    mnemonic:
      'Break UI = "`min-width: 0` + `ellipsis` + `tabular-nums` blindam qualquer card".'
  },
  {
    id: 'fix-layout-shift',
    title: 'Fix Layout Shift (Eliminando CLS na Causa Raiz)',
    categoryLabel: 'QA & Robustez',
    concept:
      'Reserva espaço exato (`aspect-ratio`, dimensões explícitas, `tabular-nums`) para impedir que botões e textos pulem durante o carregamento.',
    whyItMatters:
      'Nada frustra mais do que clicar em um botão e a página pular 1px antes, fazendo o usuário clicar no lugar errado.',
    previewHint: 'Clique em "Simular Carregamento" para comparar banner com espaço reservado (CLS 0).',
    previewHtml: `
      <div class="emil-demo-box">
        <button type="button" class="hig-pill-btn is-active" data-cls-toggle>Simular Carregamento de Mídia</button>
        <div class="emil-cls-card">
          <div class="emil-cls-media is-skeleton" data-cls-media>Reserva fixa 16:9 (CLS = 0)</div>
          <div class="hig-row-title" style="margin-top: 0.65rem;">Este título nunca pula</div>
          <p class="hig-row-sub">O container acima já reservou <code>aspect-ratio: 16 / 9</code> antes da imagem chegar.</p>
        </div>
      </div>
    `,
    htmlCode: `<div class="emil-cls-media">
  <img src="capa.jpg" width="640" height="360" alt="Capa" />
</div>`,
    cssCode: `.emil-cls-media {
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 12px;
  overflow: hidden;
  background: var(--bg-surface-elevated);
}`,
    higRules: [
      'Sempre declarar `width`/`height` ou `aspect-ratio` em imagens, vídeos e skeletons.',
      'Usar `scrollbar-gutter: stable` para evitar salto horizontal quando modais travam o scroll.',
      'Reservar altura mínima para mensagens de erro/status dinâmicas.'
    ],
    pitfall:
      'Renderizar `<img>` sem dimensões e só descobrir o salto quando o usuário está em 3G/4G lento.',
    mnemonic:
      'Fix CLS = "Guarda o lugar na mesa antes da comida chegar".'
  },
  {
    id: 'prototype',
    title: 'Prototype (Comparador Rápido de Variações)',
    categoryLabel: 'Fluxo de Design',
    concept:
      'Constrói 2–3 variações funcionais da mesma peça de UI com um seletor simples para decidir olhando no navegador real.',
    whyItMatters:
      'Comparar variantes clicáveis lado a lado revela em 10 segundos o que levaria horas discutindo em texto.',
    previewHint: 'Alterne entre as 3 variações de estilo do mesmo card de alerta.',
    previewHtml: `
      <div class="emil-demo-box">
        <div class="hig-inline-actions">
          <button type="button" class="hig-pill-btn is-active" data-proto-variant="minimal">A · Minimal</button>
          <button type="button" class="hig-pill-btn" data-proto-variant="glass">B · Glass</button>
          <button type="button" class="hig-pill-btn" data-proto-variant="accent">C · Destaque</button>
        </div>
        <div class="emil-proto-card" data-proto-card="minimal">
          <div class="hig-row-title">Deploy concluído</div>
          <p class="hig-row-sub">Versão v2.4 publicada no GitHub Pages em 24s.</p>
        </div>
      </div>
    `,
    htmlCode: `<div class="emil-proto-card" data-variant="glass">
  <h4>Deploy concluído</h4>
  <p>Versão v2.4 publicada em 24s.</p>
</div>`,
    cssCode: `.emil-proto-card[data-variant="minimal"] {
  background: var(--bg-surface-elevated);
  border: 1px solid var(--border-subtle);
}

.emil-proto-card[data-variant="glass"] {
  background: rgba(99, 102, 241, 0.14);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(99, 102, 241, 0.35);
}`,
    higRules: [
      'Variar direção visual de verdade (hierarquia, superfície, densidade), não só trocar uma cor.',
      'Manter o seletor leve para alternar instantaneamente sem recarregar.',
      'Remover o código das variantes descartadas assim que escolher a vencedora.'
    ],
    pitfall:
      'Ficar polindo a primeira ideia por horas sem explorar 2 alternativas rápidas antes.',
    mnemonic:
      'Prototype = "3 variantes reais no browser valem mais que 1000 palpites".'
  },
  {
    id: 'pick-ui-library',
    title: 'Pick UI Library (Escolhendo Primitivas Confiáveis)',
    categoryLabel: 'Ecossistema UI',
    concept:
      'Orienta a escolher bibliotecas maduras e acessíveis (Radix, Sonner, Vaul, Motion) em vez de improvisar componentes complexos do zero.',
    whyItMatters:
      'Foco trap, acessibilidade de teclado, posicionamento de popover e swipe mobile têm dezenas de edge cases já resolvidos nessas libs.',
    previewHint: 'Mapa rápido de qual biblioteca usar para cada problema de UI.',
    previewHtml: `
      <div class="hig-grouped-list" style="width: 100%; max-width: 440px;">
        <div class="hig-list-row">
          <span class="hig-row-title">Toasts &amp; Notificações</span>
          <span class="apple-skill-repo-pill is-emil">Sonner</span>
        </div>
        <div class="hig-list-row">
          <span class="hig-row-title">Bottom Sheet / Drawer Mobile</span>
          <span class="apple-skill-repo-pill is-emil">Vaul</span>
        </div>
        <div class="hig-list-row">
          <span class="hig-row-title">Dialogs, Menus &amp; Popovers</span>
          <span class="apple-skill-repo-pill is-hig">Radix UI / Base UI</span>
        </div>
        <div class="hig-list-row">
          <span class="hig-row-title">Springs &amp; Layout Animations</span>
          <span class="apple-skill-repo-pill is-hig">Motion (Framer)</span>
        </div>
      </div>
    `,
    htmlCode: `<!-- Stack recomendada para React / Next.js -->
<!-- Dialogs/Menus: @radix-ui/react-dialog -->
<!-- Toasts: sonner | Drawers: vaul | Motion: motion -->`,
    cssCode: `/* Combine primitivas headless com seus próprios tokens CSS */
:root {
  --surface-popover: var(--bg-surface);
  --radius-popover: 14px;
}`,
    higRules: [
      'Nunca reinventar focus-trap de Dialog/Popover manualmente quando há primitivas headless maduras.',
      'Verificar manutenção ativa e tamanho do bundle antes de adicionar uma dependência.',
      'Manter a estilização desacoplada nos seus tokens CSS.'
    ],
    pitfall:
      'Instalar um pacote abandonado há 4 anos ou escrever um modal caseiro sem `aria-modal` e sem `Escape`.',
    mnemonic:
      'Pick Library = "Primitiva pronta para acessibilidade, seu CSS para identidade".'
  },
  {
    id: 'learn-taste',
    title: 'Learn Taste (Transformando Correções em Regras no DESIGN.md)',
    categoryLabel: 'Fluxo de Design',
    concept:
      'Coleta cada ajuste visual feito durante a sessão e registra como regra permanente + motivo no `DESIGN.md` do projeto.',
    whyItMatters:
      'Garante que o próximo agente (ou desenvolvedor) não repita os mesmos erros de espaçamento, borda ou animação.',
    previewHint: 'Exemplo de entrada estruturada gerada ao final de uma sessão de refinamento.',
    previewHtml: `
      <div class="hig-context-doc">
        <div class="hig-context-header">
          <code>DESIGN.md · Regras Aprendidas</code>
          <span class="apple-skill-repo-pill is-emil">Auto-memória</span>
        </div>
        <ul class="hig-context-list">
          <li><strong>Regra:</strong> Popovers usam <code>scale(0.95)</code> com <code>transform-origin</code> no gatilho.<br/><span class="hig-row-sub">Motivo: Evitar abertura artificial vinda do centro.</span></li>
          <li><strong>Regra:</strong> Botões primários têm <code>:active { scale(0.97) }</code>.<br/><span class="hig-row-sub">Motivo: Dar resposta tátil imediata no clique.</span></li>
        </ul>
      </div>
    `,
    htmlCode: `<!-- Trecho salvo no DESIGN.md -->
## Regras de Interação
- Popovers abrem a partir do gatilho (\`transform-origin\`) com \`scale(0.95)\`.
- Nunca usar \`transition: all\`; declarar propriedades explícitas.`,
    cssCode: `/* Tokens derivados diretamente do DESIGN.md */
:root {
  --press-scale: 0.97;
  --popover-start-scale: 0.95;
}`,
    higRules: [
      'Registrar sempre a regra junto com o *porquê* (sem motivo, a regra vira dogma fácil de ignorar).',
      'Rodar ao final de sessões em que você fez vários ajustes manuais de UI.',
      'Manter as regras curtas e acionáveis.'
    ],
    pitfall:
      'Corrigir o mesmo erro visual 5 sessões seguidas sem registrar a preferência no repositório.',
    mnemonic:
      'Learn Taste = "Corrigiu hoje, virou regra no DESIGN.md para sempre".'
  },
  {
    id: 'ask-emil',
    title: 'Ask Emil (Roteador Inteligente de Skills)',
    categoryLabel: 'Roteamento',
    concept:
      'Analisa em que etapa do trabalho você está e indica exatamente qual skill (ou sequência curta) usar a seguir.',
    whyItMatters:
      'Com 22 skills disponíveis, escolher a certa economiza tempo e evita aplicar auditoria pesada quando você só precisa prototipar.',
    previewHint: 'Selecione sua situação atual para ver a skill recomendada.',
    previewHtml: `
      <div class="emil-demo-box">
        <div class="hig-inline-actions">
          <button type="button" class="hig-pill-btn is-active" data-router-case="new">Criar animação</button>
          <button type="button" class="hig-pill-btn" data-router-case="mobile">Ajustar mobile</button>
          <button type="button" class="hig-pill-btn" data-router-case="qa">Revisar antes do deploy</button>
        </div>
        <div class="hig-context-doc" style="margin-top: 0.6rem;">
          <div class="hig-row-title" data-router-rec>Recomendado: <code>animate</code> → <code>interrupt-ui</code></div>
          <p class="hig-row-sub" data-router-why>Define curva e propriedades corretas e já valida interrupções rápidas.</p>
        </div>
      </div>
    `,
    htmlCode: `<!-- Exemplo de prompt para o roteador -->
"Use a skill ask-emil: terminei um modal de configurações e quero polir antes de publicar."`,
    cssCode: `/* Fluxo típico do ideia -> produção:
   1. prototype        (explorar direções)
   2. emil-design-eng  (polimento e detalhes)
   3. break-ui         (estressar layout)
   4. learn-taste      (salvar aprendizados) */`,
    higRules: [
      'Descrever o contexto real (componente novo, bug de FPS, revisão pré-lançamento).',
      'Seguir uma sequência curta (1–3 skills) em vez de tentar rodar todas de uma vez.',
      'Usar quando estiver em dúvida entre skills parecidas.'
    ],
    pitfall:
      'Chamar 10 skills ao mesmo tempo no mesmo prompt e diluir o foco da revisão.',
    mnemonic:
      'Ask Emil = "Na dúvida de qual ferramenta pegar, pergunte ao roteador".'
  },
  {
    id: 'ask-sonner',
    title: 'Ask Sonner (Toasts Empilhados com Física Natural)',
    categoryLabel: 'Notificações Toast',
    concept:
      'Guia de setup, estilização e padrões de uso da biblioteca Sonner: toasts empilhados, ação de Desfazer e estados de Promise.',
    whyItMatters:
      'Toasts bem feitos informam o resultado de uma ação sem roubar o foco e permitem desfazer erros com 1 clique.',
    previewHint: 'Clique para disparar um toast estilo Sonner na área abaixo.',
    previewHtml: `
      <div class="emil-demo-box" style="min-height: 190px; justify-content: space-between;">
        <div class="hig-inline-actions">
          <button type="button" class="hig-btn-primary" data-sonner-fire="success">Toast Sucesso</button>
          <button type="button" class="hig-btn-secondary" data-sonner-fire="undo">Toast com Desfazer</button>
        </div>
        <div class="emil-sonner-stack" data-sonner-stack aria-live="polite">
          <div class="emil-sonner-toast">
            <span class="emil-sonner-dot"></span>
            <span>Alterações salvas automaticamente</span>
          </div>
        </div>
      </div>
    `,
    htmlCode: `<div class="emil-sonner-toast" role="status" aria-live="polite">
  <span class="emil-sonner-dot"></span>
  <span>Alterações salvas automaticamente</span>
  <button type="button" class="emil-sonner-undo">Desfazer</button>
</div>`,
    cssCode: `.emil-sonner-toast {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.7rem 0.95rem;
  border-radius: 12px;
  background: var(--bg-surface);
  border: 1px solid var(--border-medium);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.3);
  font-size: 0.82rem;
}`,
    higRules: [
      'Usar `aria-live="polite"` para anunciar toasts sem interromper leitores de tela bruscamente.',
      'Oferecer ação `Desfazer` em exclusões leves em vez de abrir um modal de confirmação.',
      'Manter a mensagem em 1 linha curta.'
    ],
    pitfall:
      'Colocar erros críticos de formulário dentro de um toast que desaparece em 3 segundos.',
    mnemonic:
      'Sonner = "Aviso curto, empilhado, com botão Desfazer quando couber".'
  },
  {
    id: 'write-swift',
    title: 'Write Swift (SwiftUI Idiomático & Estado Limpo)',
    categoryLabel: 'Ecossistema Apple',
    concept:
      'Boas práticas para escrever views SwiftUI limpas, declarativas, com `@State` local, modificadores semânticos e animações spring nativas.',
    whyItMatters:
      'Mantém código nativo iOS/macOS legível, previsível e alinhado aos componentes do sistema sem gambiarra de layout.',
    previewHint: 'Exemplo de código SwiftUI idiomático com preview visual correspondente.',
    previewHtml: `
      <div class="emil-swift-card">
        <div class="hig-eyebrow">SWIFTUI · VIEW DECLARATIVA</div>
        <div class="hig-list-row" style="padding: 0.65rem 0 0;">
          <div>
            <div class="hig-row-title">Modo Foco</div>
            <div class="hig-row-sub"><code>.animation(.snappy, value: isEnabled)</code></div>
          </div>
          <button type="button" class="hig-switch is-on" role="switch" aria-checked="true" aria-label="Modo Foco"></button>
        </div>
      </div>
    `,
    htmlCode: `// View SwiftUI idiomática
struct FocusCardView: View {
  @State private var isEnabled = true

  var body: some View {
    Toggle("Modo Foco", isOn: $isEnabled)
      .padding()
      .background(.regularMaterial, in: RoundedRectangle(cornerRadius: 16))
      .animation(.snappy, value: isEnabled)
  }
}`,
    cssCode: `/* Equivalente semântico em CSS para referência web */
.focus-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  border-radius: 16px;
  backdrop-filter: saturate(180%) blur(20px);
}`,
    higRules: [
      'Preferir materiais nativos (`.regularMaterial`) e animações `.snappy` / `.smooth`.',
      'Passar sempre `value:` no modificador `.animation(_:value:)` para evitar animações implícitas indesejadas.',
      'Quebrar views grandes em subviews pequenas com responsabilidade única.'
    ],
    pitfall:
      'Usar `.animation(.default)` sem `value:` — acaba animando mudanças de layout que deveriam ser instantâneas.',
    mnemonic:
      'Write Swift = "Declarativo, material nativo e `.snappy` ligado ao estado".'
  }
];

export function getAppleEmilExampleById(id: string): AppleHigExample | undefined {
  return APPLE_EMIL_EXAMPLES.find((item) => item.id === id);
}
