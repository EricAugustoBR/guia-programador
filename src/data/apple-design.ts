/**
 * Catálogo pedagógico dos repositórios de Agent Skills voltados para
 * Apple Design (Human Interface Guidelines, Fluid Interfaces & Design Engineering).
 * Dados imutáveis (readonly) conforme diretrizes do projeto.
 */

export type AppleRepoId = 'apple-hig-skills' | 'emilkowalski-skills';
export type AppleSkillFilter = 'all' | AppleRepoId | 'motion' | 'hig' | 'audit' | 'mobile-web';

export interface AppleSkillItem {
  readonly name: string;
  readonly repoId: AppleRepoId;
  readonly focus: 'motion' | 'hig' | 'audit' | 'mobile-web';
  readonly summary: string;
  readonly whenToUse: string;
}

export interface AppleCommandSnippet {
  readonly label: string;
  readonly command: string;
  readonly note: string;
}

export interface AppleDesignRepo {
  readonly id: AppleRepoId;
  readonly name: string;
  readonly shortName: string;
  readonly owner: string;
  readonly url: string;
  readonly badge: string;
  readonly skillsCount: number;
  readonly concept: string;
  readonly whyItMatters: string;
  readonly pitfall: string;
  readonly mnemonic: string;
  readonly highlights: readonly string[];
  readonly commands: readonly AppleCommandSnippet[];
  readonly tags: readonly string[];
  readonly iconSvg: string;
}

export interface AppleFilterPill {
  readonly id: AppleSkillFilter;
  readonly label: string;
  readonly description: string;
}

export const APPLE_DESIGN_REPOS: readonly AppleDesignRepo[] = [
  {
    id: 'apple-hig-skills',
    name: 'raintree-technology/apple-hig-skills',
    shortName: 'Apple HIG Skills (HIG Doctor)',
    owner: 'raintree-technology',
    url: 'https://github.com/raintree-technology/apple-hig-skills',
    badge: 'HIG Oficial + Auditoria CLI/MCP',
    skillsCount: 14,
    concept:
      'Referência estruturada das Apple Human Interface Guidelines (HIG) combinada com auditoria estática automatizada de UI e acessibilidade para agentes de IA.',
    whyItMatters:
      'Permite aplicar os fundamentos de hierarquia, materiais translúcidos, tipografia, contraste, controles nativos e acessibilidade da Apple — tanto em apps SwiftUI/UIKit quanto em React, Next.js e CSS.',
    pitfall:
      'Achar que serve apenas para Swift/iOS: o HIG Doctor também audita projetos React/Next.js (24 checks) e CSS/SCSS (10 checks) para acessibilidade e padrões de interface.',
    mnemonic:
      'HIG Doctor = "Raio-X da Apple": usa as 14 skills como manual de projeto e o CLI/MCP como check-up automático.',
    highlights: [
      '14 Agent Skills cobrindo fundamentos, padrões, controles, diálogos, layout, menus, busca, status, inputs e plataformas Apple',
      'CLI `npx hig-doctor .` com 75 verificações de problemas e 431 regras em 14 frameworks (SwiftUI, React, Next.js, CSS, Flutter, Compose)',
      'Servidor MCP (`npx -y hig-mcp`) para o agente consultar diretrizes oficiais da Apple e auditar arquivos sob demanda',
      'Suporte a baselines, integração em CI e relatórios SARIF para manter consistência visual contínua'
    ],
    commands: [
      {
        label: 'Auditoria estática no projeto atual',
        command: 'npx hig-doctor .',
        note: 'Escaneia o código-fonte em busca de problemas de interface e acessibilidade alinhados à HIG.'
      },
      {
        label: 'Servidor MCP para agentes',
        command: 'npx -y hig-mcp',
        note: 'Expõe busca nas diretrizes da Apple e auditoria de arquivos direto no agente.'
      },
      {
        label: 'Clonar repositório das skills',
        command: 'git clone --depth 1 https://github.com/raintree-technology/apple-hig-skills.git',
        note: 'Pasta `skills/` contém as 14 skills prontas para `.agents/skills/`.'
      }
    ],
    tags: ['#apple-hig', '#hig-doctor', '#acessibilidade', '#swiftui', '#react', '#mcp', '#auditoria-ui'],
    iconSvg:
      '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path>'
  },
  {
    id: 'emilkowalski-skills',
    name: 'emilkowalski/skills',
    shortName: 'Emil Kowalski — Design Engineering Skills',
    owner: 'emilkowalski',
    url: 'https://github.com/emilkowalski/skills',
    badge: 'Fluid Interfaces + Taste',
    skillsCount: 22,
    concept:
      'Coleção de 22 Agent Skills de Design Engineering criadas por Emil Kowalski (criador de Sonner e Vaul) que traduzem a fluidez das talks da WWDC da Apple e o "bom gosto" tátil para a web.',
    whyItMatters:
      'Elimina a aparência genérica de "UI gerada por IA" ao ensinar curvas de easing corretas, física de molas (springs), gestos 1:1 interrompíveis, feedback instantâneo no clique e polimento mobile nativo.',
    pitfall:
      'Animar tudo sem critério ou usar `transition: all 300ms`: a filosofia do repositório também ensina quando NÃO animar (`remove-animations`) e como respeitar `prefers-reduced-motion`.',
    mnemonic:
      'WWDC + Taste = "Tato físico na web": resposta instantânea no pointer-down, momento real e zero salto ao interromper.',
    highlights: [
      'Skill `apple-design` dedicada a traduzir *Designing Fluid Interfaces* (WWDC) para CSS, Pointer Events e Motion/Framer Motion',
      'Conjunto completo de movimento: `emil-design-eng`, `animate`, `choreograph`, `gestures`, `interrupt-ui` e `animation-performance`',
      'Polimento e robustez para produção: `mobile-native` (corrige 100vh, safe-areas, sticky hover), `break-ui` (dados extremos) e `fix-layout-shift` (CLS)',
      'Fluxo evolutivo com `prototype` (múltiplas variantes com seletor), `ask-emil` (roteador de skills) e `learn-taste` (gera regras no DESIGN.md)'
    ],
    commands: [
      {
        label: 'Clonar repositório completo',
        command: 'git clone --depth 1 https://github.com/emilkowalski/skills.git',
        note: 'Pasta `skills/` traz todas as 22 skills para copiar em `.agents/skills/`.'
      },
      {
        label: 'Exemplo de uso sob demanda no prompt',
        command: 'Use a skill apple-design e emil-design-eng para revisar este componente.',
        note: 'Quando configuradas com `disable-model-invocation: true`, basta citar o nome da skill.'
      }
    ],
    tags: ['#apple-design', '#wwdc', '#fluid-interfaces', '#springs', '#animacoes', '#mobile-native', '#taste'],
    iconSvg:
      '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path><path d="M19 3v4"></path><path d="M21 5h-4"></path>'
  }
];

export const APPLE_SKILLS_CATALOG: readonly AppleSkillItem[] = [
  // --- raintree-technology/apple-hig-skills (14 skills) ---
  {
    name: 'hig-foundations',
    repoId: 'apple-hig-skills',
    focus: 'hig',
    summary: 'Fundamentos da HIG: cores semânticas, Dark Mode, tipografia, Dynamic Type, materiais, SF Symbols e acessibilidade.',
    whenToUse: 'Ao definir tokens visuais, hierarquia tipográfica, contraste e materiais translúcidos.'
  },
  {
    name: 'hig-patterns',
    repoId: 'apple-hig-skills',
    focus: 'hig',
    summary: 'Padrões de fluxo da Apple: onboarding, navegação, carregamento, feedback, configurações e permissões.',
    whenToUse: 'Ao projetar telas de configurações, fluxos de busca, modais e estados vazios.'
  },
  {
    name: 'hig-platforms',
    repoId: 'apple-hig-skills',
    focus: 'hig',
    summary: 'Convenções específicas por plataforma: iOS, iPadOS, macOS, watchOS, tvOS e visionOS.',
    whenToUse: 'Ao adaptar espaçamentos, densidade e navegação entre desktop e mobile.'
  },
  {
    name: 'hig-components-controls',
    repoId: 'apple-hig-skills',
    focus: 'hig',
    summary: 'Diretrizes para botões, toggles, pickers, sliders, segmented controls e steppers.',
    whenToUse: 'Ao construir ou auditar formulários, switches e barras de ferramentas.'
  },
  {
    name: 'hig-components-layout',
    repoId: 'apple-hig-skills',
    focus: 'hig',
    summary: 'Estruturas de organização: listas, tabelas, split views, sidebars, tab bars e agrupamento visual.',
    whenToUse: 'Ao estruturar dashboards, painéis laterais e listas agrupadas estilo Apple.'
  },
  {
    name: 'hig-components-dialogs',
    repoId: 'apple-hig-skills',
    focus: 'hig',
    summary: 'Regras para alerts, sheets, popovers e confirmações destrutivas.',
    whenToUse: 'Ao decidir entre modal, sheet deslizante, popover ancorado ou alerta.'
  },
  {
    name: 'hig-components-menus',
    repoId: 'apple-hig-skills',
    focus: 'hig',
    summary: 'Menus de contexto, menus suspensos, barras de menu e organização de ações.',
    whenToUse: 'Ao projetar dropdowns, menus de botão direito e atalhos rápidos.'
  },
  {
    name: 'hig-components-content',
    repoId: 'apple-hig-skills',
    focus: 'hig',
    summary: 'Apresentação de mídia, gráficos, coleções, texto rico e visualização de conteúdo.',
    whenToUse: 'Ao exibir cards de mídia, galerias e visualizações de dados.'
  },
  {
    name: 'hig-components-search',
    repoId: 'apple-hig-skills',
    focus: 'hig',
    summary: 'Campos de busca, escopos, sugestões e filtragem instantânea.',
    whenToUse: 'Ao criar barras de busca com filtros e estados de resultado vazio.'
  },
  {
    name: 'hig-components-status',
    repoId: 'apple-hig-skills',
    focus: 'hig',
    summary: 'Indicadores de progresso, spinners, badges e comunicação de estado do sistema.',
    whenToUse: 'Ao desenhar feedbacks de carregamento e status em tempo real.'
  },
  {
    name: 'hig-components-system',
    repoId: 'apple-hig-skills',
    focus: 'hig',
    summary: 'Experiências de sistema: widgets, notificações, Live Activities e extensões.',
    whenToUse: 'Ao projetar widgets compactos e notificações não intrusivas.'
  },
  {
    name: 'hig-inputs',
    repoId: 'apple-hig-skills',
    focus: 'hig',
    summary: 'Interação por toque, teclado, ponteiro/mouse, foco e atalhos acessíveis.',
    whenToUse: 'Ao revisar navegação por teclado, áreas de toque e estados de foco.'
  },
  {
    name: 'hig-technologies',
    repoId: 'apple-hig-skills',
    focus: 'hig',
    summary: 'Integração com tecnologias do ecossistema Apple (haptics, Siri, iCloud, Apple Pay).',
    whenToUse: 'Ao projetar recursos ligados a hardware e APIs nativas da Apple.'
  },
  {
    name: 'hig-project-context',
    repoId: 'apple-hig-skills',
    focus: 'audit',
    summary: 'Registra contexto de plataforma e decisões de design do projeto em `.agents/apple-design-context.md`.',
    whenToUse: 'No início de um projeto para evitar perguntas repetidas sobre público e plataforma.'
  },

  // --- emilkowalski/skills (22 skills) ---
  {
    name: 'apple-design',
    repoId: 'emilkowalski-skills',
    focus: 'motion',
    summary: 'Princípios de *Designing Fluid Interfaces* (WWDC): resposta no pointer-down, tracking 1:1, momento e springs.',
    whenToUse: 'Ao buscar estética e sensação tátil estilo Apple em interfaces web.'
  },
  {
    name: 'emil-design-eng',
    repoId: 'emilkowalski-skills',
    focus: 'motion',
    summary: 'Filosofia principal de Design Engineering: detalhes invisíveis, transform-origin em popovers, press states e curvas.',
    whenToUse: 'Como revisão geral de acabamento visual e micro-interações em qualquer componente.'
  },
  {
    name: 'animate',
    repoId: 'emilkowalski-skills',
    focus: 'motion',
    summary: 'Framework passo a passo para criar uma animação web do zero (propósito, propriedades, curva, duração e saída).',
    whenToUse: 'Ao adicionar movimento novo a um modal, card, botão ou transição de estado.'
  },
  {
    name: 'animate-expo',
    repoId: 'emilkowalski-skills',
    focus: 'mobile-web',
    summary: 'Animações fluidas em React Native / Expo usando Reanimated, Gesture Handler e haptics fora da thread JS.',
    whenToUse: 'Ao animar apps mobile React Native e Expo sem engasgos.'
  },
  {
    name: 'gestures',
    repoId: 'emilkowalski-skills',
    focus: 'motion',
    summary: 'Arrastar, deslizar (swipe) e bottom sheets que seguem o dedo 1:1, herdam velocidade e podem ser pegos no ar.',
    whenToUse: 'Ao implementar drawers, carrosséis, sliders ou cards arrastáveis.'
  },
  {
    name: 'choreograph',
    repoId: 'emilkowalski-skills',
    focus: 'motion',
    summary: 'Coordena múltiplos elementos que se movem juntos: quem lidera, quem segue e o que deve permanecer estático.',
    whenToUse: 'Em transições de página, abertura de listas e sequências coordenadas.'
  },
  {
    name: 'review-animations',
    repoId: 'emilkowalski-skills',
    focus: 'audit',
    summary: 'Critica animações existentes em formato tabela (Antes / Depois / Por quê) com foco em naturalidade.',
    whenToUse: 'Para revisar um PR ou tela que já tem transições CSS/JS.'
  },
  {
    name: 'improve-animations',
    repoId: 'emilkowalski-skills',
    focus: 'audit',
    summary: 'Audita todas as animações do repositório e gera um plano priorizado de melhorias.',
    whenToUse: 'Ao fazer um passe geral de polimento de motion no app inteiro.'
  },
  {
    name: 'find-animation-opportunities',
    repoId: 'emilkowalski-skills',
    focus: 'motion',
    summary: 'Identifica pontos da interface que realmente ganham clareza com movimento (e o que NÃO animar).',
    whenToUse: 'Quando a interface está funcional mas parece rígida ou "seca".'
  },
  {
    name: 'remove-animations',
    repoId: 'emilkowalski-skills',
    focus: 'audit',
    summary: 'Remove excesso de animação que atrapalha produtividade (atalhos de teclado, delays em tooltips, fade-ins repetitivos).',
    whenToUse: 'Quando o app parece lento ou exageradamente animado no uso diário.'
  },
  {
    name: 'animation-performance',
    repoId: 'emilkowalski-skills',
    focus: 'audit',
    summary: 'Mantém animações dentro do orçamento de 60/120fps usando propriedades de composição e evitando layout thrashing.',
    whenToUse: 'Quando uma transição trava, cai FPS ou consome CPU demais.'
  },
  {
    name: 'animation-vocabulary',
    repoId: 'emilkowalski-skills',
    focus: 'motion',
    summary: 'Vocabulário preciso de motion design para descrever exatamente o comportamento desejado para agentes.',
    whenToUse: 'Ao especificar curvas, damping, stiffness e tempos com clareza.'
  },
  {
    name: 'interrupt-ui',
    repoId: 'emilkowalski-skills',
    focus: 'audit',
    summary: 'Testa interromper cada animação no meio do caminho e corrige saltos, reinícios bruscos ou cliques ignorados.',
    whenToUse: 'Para garantir fluidez estilo iOS em abas, drawers e menus rápidos.'
  },
  {
    name: 'mobile-native',
    repoId: 'emilkowalski-skills',
    focus: 'mobile-web',
    summary: 'Corrige os detalhes que denunciam web app no celular: sticky hover, tap highlight, 100vh, zoom em inputs e safe areas.',
    whenToUse: 'Ao adaptar aplicações web para parecerem apps nativos em iOS/Android.'
  },
  {
    name: 'break-ui',
    repoId: 'emilkowalski-skills',
    focus: 'audit',
    summary: 'Estressa a interface com dados de pior caso: nomes gigantes, listas vazias, contadores enormes e e-mails incomuns.',
    whenToUse: 'Antes de lançar uma tela ou card para descobrir quebras de layout.'
  },
  {
    name: 'fix-layout-shift',
    repoId: 'emilkowalski-skills',
    focus: 'audit',
    summary: 'Detecta e elimina Cumulative Layout Shift (CLS) no carregamento lento e após interações na causa raiz.',
    whenToUse: 'Quando elementos pulam ao carregar fontes, imagens ou dados assíncronos.'
  },
  {
    name: 'prototype',
    repoId: 'emilkowalski-skills',
    focus: 'mobile-web',
    summary: 'Constrói múltiplas variações funcionais de um componente com um seletor para comparar lado a lado.',
    whenToUse: 'Para explorar direções visuais antes de fechar o design final.'
  },
  {
    name: 'pick-ui-library',
    repoId: 'emilkowalski-skills',
    focus: 'mobile-web',
    summary: 'Orienta o agente a escolher bibliotecas confiáveis em vez de improvisar componentes complexos ou pacotes abandonados.',
    whenToUse: 'Ao decidir dependências de UI (modais, toasts, drawers, animações).'
  },
  {
    name: 'learn-taste',
    repoId: 'emilkowalski-skills',
    focus: 'audit',
    summary: 'Coleta todas as correções de design feitas na sessão e grava regras permanentes no `DESIGN.md` do projeto.',
    whenToUse: 'No final de uma sessão de refinamento visual para o agente não repetir erros.'
  },
  {
    name: 'ask-emil',
    repoId: 'emilkowalski-skills',
    focus: 'motion',
    summary: 'Roteador inteligente que analisa sua situação e indica exatamente qual skill (ou sequência) usar.',
    whenToUse: 'Quando você não sabe qual das 22 skills aplicar primeiro.'
  },
  {
    name: 'ask-sonner',
    repoId: 'emilkowalski-skills',
    focus: 'mobile-web',
    summary: 'Guia oficial de receitas, estilização e resolução de problemas com a biblioteca de toasts Sonner.',
    whenToUse: 'Ao configurar ou customizar notificações toast com Sonner.'
  },
  {
    name: 'write-swift',
    repoId: 'emilkowalski-skills',
    focus: 'mobile-web',
    summary: 'Boas práticas para escrever código Swift/SwiftUI limpo e idiomático.',
    whenToUse: 'Ao desenvolver interfaces nativas no ecossistema Apple em Swift.'
  }
];

export const APPLE_FILTER_PILLS: readonly AppleFilterPill[] = [
  {
    id: 'all',
    label: 'Todas as Skills',
    description: 'Ver todas as 36 skills dos dois repositórios'
  },
  {
    id: 'apple-hig-skills',
    label: 'Apple HIG Skills',
    description: '14 skills oficiais de diretrizes Apple HIG (raintree-technology)'
  },
  {
    id: 'emilkowalski-skills',
    label: 'Emil Kowalski Skills',
    description: '22 skills de Design Engineering, WWDC e animações fluidas'
  },
  {
    id: 'motion',
    label: 'Fluidez & Motion',
    description: 'Springs, gestos 1:1, coreografia e princípios WWDC'
  },
  {
    id: 'hig',
    label: 'Fundamentos HIG',
    description: 'Cores, tipografia, materiais, controles e padrões Apple'
  },
  {
    id: 'audit',
    label: 'Auditoria & QA',
    description: 'Break-UI, layout shift, performance e revisão de animações'
  },
  {
    id: 'mobile-web',
    label: 'Mobile & Prototipagem',
    description: 'Sensação mobile-native, Expo, Swift e protótipos'
  }
];
