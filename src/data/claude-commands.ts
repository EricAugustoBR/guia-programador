export type ClaudeCommandCategory =
  | 'all'
  | 'anthropic-skills'
  | 'artifacts'
  | 'caveman'
  | 'maestro'
  | 'code-git'
  | 'core-config';

export interface ClaudeCommandCategoryInfo {
  readonly id: ClaudeCommandCategory;
  readonly label: string;
  readonly iconSvg: string;
  readonly description: string;
}

export interface ClaudeCommandItem {
  readonly id: string;
  readonly command: string;
  readonly copyText: string;
  readonly category: Exclude<ClaudeCommandCategory, 'all'>;
  readonly categoryLabel: string;
  readonly description: string;
  readonly badge?: string;
  readonly tags: readonly string[];
}

export const CLAUDE_COMMAND_CATEGORIES: readonly ClaudeCommandCategoryInfo[] = [
  {
    id: 'all',
    label: 'Todos os Comandos',
    description: 'Catálogo completo de comandos slash do Claude disponíveis para uso',
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`
  },
  {
    id: 'anthropic-skills',
    label: 'Anthropic Skills',
    description: 'Skills oficiais para documentos, navegador, pesquisa, memória e automação',
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`
  },
  {
    id: 'artifacts',
    label: 'Artefatos & Visual',
    description: 'Design, diagramas, gráficos, dashboards e quadro branco interativo',
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`
  },
  {
    id: 'caveman',
    label: 'Modo Caveman',
    description: 'Respostas ultracurtas, commits enxutos, reviews diretos e compressão de memória',
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`
  },
  {
    id: 'maestro',
    label: 'Maestro & ERP',
    description: 'Manuais, auditoria de docs, schema EF, RBAC, roteiros e sincronização de menu',
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`
  },
  {
    id: 'code-git',
    label: 'Código, PR & Review',
    description: 'Revisão de código, segurança, simplificação, ship e acompanhamento de PR',
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><line x1="6" y1="9" x2="6" y2="21"/></svg>`
  },
  {
    id: 'core-config',
    label: 'Sessão, Config & Agentes',
    description: 'Contexto, paralelismo em lote, permissões, atalhos, agendamento e API',
    iconSvg: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`
  }
];

export const CLAUDE_COMMANDS_DATA: readonly ClaudeCommandItem[] = [
  // ==========================================
  // ANTHROPIC SKILLS
  // ==========================================
  {
    id: 'anthropic-skills-artifact-emulator',
    command: '/anthropic-skills:artifact-emulator',
    copyText: '/anthropic-skills:artifact-emulator',
    category: 'anthropic-skills',
    categoryLabel: 'Anthropic Skills',
    badge: 'Sessão na nuvem',
    description: 'Mostra artefato como pessoa veria, com screenshot (só sessão na nuvem).',
    tags: ['#artifact', '#screenshot', '#nuvem', '#preview']
  },
  {
    id: 'anthropic-skills-built-in-browser',
    command: '/anthropic-skills:built-in-browser',
    copyText: '/anthropic-skills:built-in-browser',
    category: 'anthropic-skills',
    categoryLabel: 'Anthropic Skills',
    description: 'Instruções para usar navegador embutido do app desktop.',
    tags: ['#browser', '#desktop', '#navegador']
  },
  {
    id: 'anthropic-skills-chrome-browser',
    command: '/anthropic-skills:chrome-browser',
    copyText: '/anthropic-skills:chrome-browser',
    category: 'anthropic-skills',
    categoryLabel: 'Anthropic Skills',
    description: 'Instruções para usar extensão Claude no Chrome.',
    tags: ['#chrome', '#browser', '#extensao']
  },
  {
    id: 'anthropic-skills-computer-use',
    command: '/anthropic-skills:computer-use',
    copyText: '/anthropic-skills:computer-use',
    category: 'anthropic-skills',
    categoryLabel: 'Anthropic Skills',
    description: 'Instruções para controlar apps do computador.',
    tags: ['#desktop', '#automacao', '#computer-use']
  },
  {
    id: 'anthropic-skills-deep-research',
    command: '/anthropic-skills:deep-research',
    copyText: '/anthropic-skills:deep-research',
    category: 'anthropic-skills',
    categoryLabel: 'Anthropic Skills',
    description: 'Pesquisa em várias fontes e gera relatório.',
    tags: ['#pesquisa', '#relatorio', '#fontes']
  },
  {
    id: 'anthropic-skills-docs',
    command: '/anthropic-skills:docs',
    copyText: '/anthropic-skills:docs',
    category: 'anthropic-skills',
    categoryLabel: 'Anthropic Skills',
    description: 'Cria documentos editáveis e compartilháveis.',
    tags: ['#documentos', '#texto', '#compartilhamento']
  },
  {
    id: 'anthropic-skills-docx',
    command: '/anthropic-skills:docx',
    copyText: '/anthropic-skills:docx',
    category: 'anthropic-skills',
    categoryLabel: 'Anthropic Skills',
    description: 'Cria e edita arquivos Word.',
    tags: ['#word', '#docx', '#documento']
  },
  {
    id: 'anthropic-skills-google-workspace',
    command: '/anthropic-skills:google-workspace',
    copyText: '/anthropic-skills:google-workspace',
    category: 'anthropic-skills',
    categoryLabel: 'Anthropic Skills',
    description: 'Cria e altera Docs, Sheets e Slides no Drive.',
    tags: ['#google', '#drive', '#docs', '#sheets', '#slides']
  },
  {
    id: 'anthropic-skills-import-memory',
    command: '/anthropic-skills:import-memory',
    copyText: '/anthropic-skills:import-memory',
    category: 'anthropic-skills',
    categoryLabel: 'Anthropic Skills',
    description: 'Importa memória de outro assistente de IA.',
    tags: ['#memoria', '#migracao', '#contexto']
  },
  {
    id: 'anthropic-skills-morning',
    command: '/anthropic-skills:morning',
    copyText: '/anthropic-skills:morning',
    category: 'anthropic-skills',
    categoryLabel: 'Anthropic Skills',
    description: 'Monta resumo matinal do dia.',
    tags: ['#rotina', '#resumo', '#produtividade']
  },
  {
    id: 'anthropic-skills-pdf',
    command: '/anthropic-skills:pdf',
    copyText: '/anthropic-skills:pdf',
    category: 'anthropic-skills',
    categoryLabel: 'Anthropic Skills',
    description: 'Lê, cria, junta, divide e preenche PDFs.',
    tags: ['#pdf', '#documentos', '#formularios']
  },
  {
    id: 'anthropic-skills-pptx',
    command: '/anthropic-skills:pptx',
    copyText: '/anthropic-skills:pptx',
    category: 'anthropic-skills',
    categoryLabel: 'Anthropic Skills',
    description: 'Cria e edita apresentações PowerPoint.',
    tags: ['#powerpoint', '#pptx', '#slides']
  },
  {
    id: 'anthropic-skills-skill-creator',
    command: '/anthropic-skills:skill-creator',
    copyText: '/anthropic-skills:skill-creator',
    category: 'anthropic-skills',
    categoryLabel: 'Anthropic Skills',
    description: 'Cria, melhora e testa skills.',
    tags: ['#skills', '#customizacao', '#automacao']
  },
  {
    id: 'anthropic-skills-xlsx',
    command: '/anthropic-skills:xlsx',
    copyText: '/anthropic-skills:xlsx',
    category: 'anthropic-skills',
    categoryLabel: 'Anthropic Skills',
    description: 'Cria, lê e corrige planilhas.',
    tags: ['#excel', '#xlsx', '#planilhas']
  },

  // ==========================================
  // ARTEFATOS & VISUAL
  // ==========================================
  {
    id: 'artifact-capabilities',
    command: '/artifact-capabilities',
    copyText: '/artifact-capabilities',
    category: 'artifacts',
    categoryLabel: 'Artefatos & Visual',
    description: 'Referência de recursos dinâmicos de artefato.',
    tags: ['#artefato', '#recursos', '#referencia']
  },
  {
    id: 'artifact-design',
    command: '/artifact-design',
    copyText: '/artifact-design',
    category: 'artifacts',
    categoryLabel: 'Artefatos & Visual',
    description: 'Orientação visual para artefatos.',
    tags: ['#artefato', '#design', '#ui']
  },
  {
    id: 'artifact-diagramming',
    command: '/artifact-diagramming',
    copyText: '/artifact-diagramming',
    category: 'artifacts',
    categoryLabel: 'Artefatos & Visual',
    description: 'Orientação para diagramas em artefatos.',
    tags: ['#artefato', '#diagramas', '#arquitetura']
  },
  {
    id: 'dataviz',
    command: '/dataviz',
    copyText: '/dataviz',
    category: 'artifacts',
    categoryLabel: 'Artefatos & Visual',
    description: 'Orientação para gráficos e dashboards.',
    tags: ['#graficos', '#dashboards', '#dados']
  },
  {
    id: 'whiteboard',
    command: '/whiteboard *',
    copyText: '/whiteboard',
    category: 'artifacts',
    categoryLabel: 'Artefatos & Visual',
    badge: 'Com argumentos (*)',
    description: 'Abre quadro branco.',
    tags: ['#whiteboard', '#quadro', '#visual']
  },

  // ==========================================
  // MODO CAVEMAN
  // ==========================================
  {
    id: 'caveman-caveman',
    command: '/caveman:caveman',
    copyText: '/caveman:caveman',
    category: 'caveman',
    categoryLabel: 'Modo Caveman',
    description: 'Ativa resposta ultracurta.',
    tags: ['#caveman', '#tokens', '#conciso']
  },
  {
    id: 'caveman-commit',
    command: '/caveman:caveman-commit',
    copyText: '/caveman:caveman-commit',
    category: 'caveman',
    categoryLabel: 'Modo Caveman',
    description: 'Gera mensagem de commit curta.',
    tags: ['#caveman', '#git', '#commit']
  },
  {
    id: 'caveman-help',
    command: '/caveman:caveman-help',
    copyText: '/caveman:caveman-help',
    category: 'caveman',
    categoryLabel: 'Modo Caveman',
    description: 'Mostra cartão de ajuda do modo caveman.',
    tags: ['#caveman', '#ajuda', '#referencia']
  },
  {
    id: 'caveman-review',
    command: '/caveman:caveman-review',
    copyText: '/caveman:caveman-review',
    category: 'caveman',
    categoryLabel: 'Modo Caveman',
    description: 'Revisão de código com um comentário por linha.',
    tags: ['#caveman', '#review', '#codigo']
  },
  {
    id: 'caveman-compress',
    command: '/caveman:compress',
    copyText: '/caveman:compress',
    category: 'caveman',
    categoryLabel: 'Modo Caveman',
    description: 'Comprime arquivo de memória para gastar menos tokens, com backup.',
    tags: ['#caveman', '#memoria', '#tokens', '#backup']
  },

  // ==========================================
  // MAESTRO & ERP
  // ==========================================
  {
    id: 'maestro-database-manual-updater',
    command: '/maestro-database-manual-updater',
    copyText: '/maestro-database-manual-updater',
    category: 'maestro',
    categoryLabel: 'Maestro & ERP',
    description: 'Atualiza manual do banco.',
    tags: ['#maestro', '#banco', '#manual']
  },
  {
    id: 'maestro-docs-drift-auditor',
    command: '/maestro-docs-drift-auditor',
    copyText: '/maestro-docs-drift-auditor',
    category: 'maestro',
    categoryLabel: 'Maestro & ERP',
    description: 'Confere se documentação bate com código.',
    tags: ['#maestro', '#auditoria', '#documentacao']
  },
  {
    id: 'maestro-domain-registry-updater',
    command: '/maestro-domain-registry-updater',
    copyText: '/maestro-domain-registry-updater',
    category: 'maestro',
    categoryLabel: 'Maestro & ERP',
    description: 'Atualiza DOMAIN-REGISTRY.md.',
    tags: ['#maestro', '#dominio', '#registry']
  },
  {
    id: 'maestro-ef-schema-closer',
    command: '/maestro-ef-schema-closer',
    copyText: '/maestro-ef-schema-closer',
    category: 'maestro',
    categoryLabel: 'Maestro & ERP',
    description: 'Fecha mudança de schema (mapping, migration, build).',
    tags: ['#maestro', '#ef', '#schema', '#migration']
  },
  {
    id: 'maestro-feature-closer',
    command: '/maestro-feature-closer',
    copyText: '/maestro-feature-closer',
    category: 'maestro',
    categoryLabel: 'Maestro & ERP',
    description: 'Fecha pontas soltas de feature antes do commit.',
    tags: ['#maestro', '#feature', '#checklist']
  },
  {
    id: 'maestro-manual-updater',
    command: '/maestro-manual-updater',
    copyText: '/maestro-manual-updater',
    category: 'maestro',
    categoryLabel: 'Maestro & ERP',
    description: 'Atualiza manuais do projeto.',
    tags: ['#maestro', '#manuais', '#docs']
  },
  {
    id: 'maestro-rbac-permission-updater',
    command: '/maestro-rbac-permission-updater',
    copyText: '/maestro-rbac-permission-updater',
    category: 'maestro',
    categoryLabel: 'Maestro & ERP',
    description: 'Fecha permissão de ponta a ponta.',
    tags: ['#maestro', '#rbac', '#permissoes']
  },
  {
    id: 'maestro-roteiro-fluxo',
    command: '/maestro-roteiro-fluxo',
    copyText: '/maestro-roteiro-fluxo',
    category: 'maestro',
    categoryLabel: 'Maestro & ERP',
    description: 'Gera roteiro de teste manual de fluxo operacional.',
    tags: ['#maestro', '#teste', '#roteiro', '#fluxo']
  },
  {
    id: 'nav-sync',
    command: '/nav-sync',
    copyText: '/nav-sync',
    category: 'maestro',
    categoryLabel: 'Maestro & ERP',
    description: 'Sincroniza menu superior e F8 com telas do ERP.',
    tags: ['#erp', '#menu', '#navegacao', '#f8']
  },

  // ==========================================
  // CÓDIGO, PR & REVIEW
  // ==========================================
  {
    id: 'code-review',
    command: '/code-review',
    copyText: '/code-review',
    category: 'code-git',
    categoryLabel: 'Código, PR & Review',
    description: 'Procura bugs no diff, branch ou PR.',
    tags: ['#review', '#bugs', '#diff', '#pr']
  },
  {
    id: 'security-review',
    command: '/security-review',
    copyText: '/security-review',
    category: 'code-git',
    categoryLabel: 'Código, PR & Review',
    description: 'Revisa segurança das mudanças pendentes.',
    tags: ['#seguranca', '#appsec', '#review']
  },
  {
    id: 'simplify',
    command: '/simplify',
    copyText: '/simplify',
    category: 'code-git',
    categoryLabel: 'Código, PR & Review',
    description: 'Limpa e simplifica código alterado, aplicando correções.',
    tags: ['#refatoracao', '#limpeza', '#qualidade']
  },
  {
    id: 'ship-local',
    command: '/ship-local (/ship)',
    copyText: '/ship-local',
    category: 'code-git',
    categoryLabel: 'Código, PR & Review',
    badge: 'Alias: /ship',
    description: 'Commit, push, abre PR e acompanha, sem merge.',
    tags: ['#git', '#pr', '#ship', '#push']
  },
  {
    id: 'steward',
    command: '/steward',
    copyText: '/steward',
    category: 'code-git',
    categoryLabel: 'Código, PR & Review',
    description: 'Vigia PR aberto e trata CI, conflitos e comentários.',
    tags: ['#pr', '#ci', '#conflitos', '#github']
  },
  {
    id: 'claude-approvals',
    command: '/claude-approvals',
    copyText: '/claude-approvals',
    category: 'code-git',
    categoryLabel: 'Código, PR & Review',
    description: 'Cria e explica políticas de aprovação automática de PR.',
    tags: ['#pr', '#aprovacao', '#politicas']
  },
  {
    id: 'ultrareview',
    command: '/ultrareview',
    copyText: '/ultrareview',
    category: 'code-git',
    categoryLabel: 'Código, PR & Review',
    badge: 'Legado',
    description: 'Nome antigo de /code-review ultra.',
    tags: ['#review', '#legado', '#code-review']
  },

  // ==========================================
  // SESSÃO, CONFIG & AGENTES
  // ==========================================
  {
    id: 'batch',
    command: '/batch *',
    copyText: '/batch',
    category: 'core-config',
    categoryLabel: 'Sessão, Config & Agentes',
    badge: 'Com argumentos (*)',
    description: 'Divide mudança grande e executa em paralelo com vários agentes.',
    tags: ['#agentes', '#paralelo', '#batch']
  },
  {
    id: 'claude-api',
    command: '/claude-api',
    copyText: '/claude-api',
    category: 'core-config',
    categoryLabel: 'Sessão, Config & Agentes',
    description: 'Referência da API e SDK do Claude.',
    tags: ['#api', '#sdk', '#anthropic']
  },
  {
    id: 'clear',
    command: '/clear',
    copyText: '/clear',
    category: 'core-config',
    categoryLabel: 'Sessão, Config & Agentes',
    description: 'Limpa conversa e contexto.',
    tags: ['#contexto', '#sessao', '#limpar']
  },
  {
    id: 'deep-research',
    command: '/deep-research *',
    copyText: '/deep-research',
    category: 'core-config',
    categoryLabel: 'Sessão, Config & Agentes',
    badge: 'Com argumentos (*)',
    description: 'Mesma função da pesquisa profunda acima.',
    tags: ['#pesquisa', '#relatorio', '#fontes']
  },
  {
    id: 'fewer-permission-prompts',
    command: '/fewer-permission-prompts',
    copyText: '/fewer-permission-prompts',
    category: 'core-config',
    categoryLabel: 'Sessão, Config & Agentes',
    description: 'Libera comandos de leitura frequentes para reduzir pedidos de permissão.',
    tags: ['#permissoes', '#cli', '#produtividade']
  },
  {
    id: 'graphify',
    command: '/graphify',
    copyText: '/graphify',
    category: 'core-config',
    categoryLabel: 'Sessão, Config & Agentes',
    description: 'Transforma código e documentos em grafo de conhecimento consultável.',
    tags: ['#grafo', '#arquitetura', '#conhecimento']
  },
  {
    id: 'init',
    command: '/init',
    copyText: '/init',
    category: 'core-config',
    categoryLabel: 'Sessão, Config & Agentes',
    description: 'Cria CLAUDE.md do projeto.',
    tags: ['#setup', '#claude-md', '#projeto']
  },
  {
    id: 'keybindings-help',
    command: '/keybindings-help',
    copyText: '/keybindings-help',
    category: 'core-config',
    categoryLabel: 'Sessão, Config & Agentes',
    description: 'Personaliza atalhos de teclado.',
    tags: ['#atalhos', '#teclado', '#config']
  },
  {
    id: 'loop',
    command: '/loop',
    copyText: '/loop',
    category: 'core-config',
    categoryLabel: 'Sessão, Config & Agentes',
    description: 'Repete prompt ou comando em intervalo.',
    tags: ['#automacao', '#loop', '#intervalo']
  },
  {
    id: 'plugin-authoring',
    command: '/plugin-authoring',
    copyText: '/plugin-authoring',
    category: 'core-config',
    categoryLabel: 'Sessão, Config & Agentes',
    description: 'Cria mods para interface e comportamento do Claude.',
    tags: ['#plugins', '#extensoes', '#customizacao']
  },
  {
    id: 'run',
    command: '/run',
    copyText: '/run',
    category: 'core-config',
    categoryLabel: 'Sessão, Config & Agentes',
    description: 'Sobe app para ver mudança funcionando.',
    tags: ['#execucao', '#app', '#teste']
  },
  {
    id: 'schedule',
    command: '/schedule',
    copyText: '/schedule',
    category: 'core-config',
    categoryLabel: 'Sessão, Config & Agentes',
    description: 'Agenda tarefas na nuvem.',
    tags: ['#agenda', '#cron', '#nuvem']
  },
  {
    id: 'team-onboarding',
    command: '/team-onboarding *',
    copyText: '/team-onboarding',
    category: 'core-config',
    categoryLabel: 'Sessão, Config & Agentes',
    badge: 'Com argumentos (*)',
    description: 'Gera guia para novo membro da equipe.',
    tags: ['#onboarding', '#equipe', '#guia']
  },
  {
    id: 'update-config',
    command: '/update-config',
    copyText: '/update-config',
    category: 'core-config',
    categoryLabel: 'Sessão, Config & Agentes',
    description: 'Altera settings.json (hooks, permissões, variáveis).',
    tags: ['#config', '#settings', '#hooks', '#permissoes']
  }
];
