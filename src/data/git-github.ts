/**
 * Manual Compreensivo de Git & GitHub — Base de Dados Estruturada
 * - Estruturado para aprendizado ativo e memorização (Conceito, Analogia, Por que importa, Comandos, Pegadinha e Mnemônico)
 * - Cobre Fundamentos, Branches, Worktrees, Issues, Pull Requests, Resgate (Reflog/Revert) e Boas Práticas de Big Tech
 * - Tipos estritamente imutáveis (readonly) conforme AGENTS.md
 */

export type GitGuideCategory =
  | 'all'
  | 'fundamentos'
  | 'branches'
  | 'worktrees'
  | 'github'
  | 'resgate'
  | 'boas-praticas';

export interface GitCategoryMeta {
  readonly id: GitGuideCategory;
  readonly label: string;
  readonly description: string;
}

export interface GitCommandExample {
  readonly label: string;
  readonly command: string;
  readonly explanation: string;
}

export interface GitTopicItem {
  readonly id: string;
  readonly category: Exclude<GitGuideCategory, 'all' | 'boas-praticas'>;
  readonly categoryLabel: string;
  readonly badge: string;
  readonly accent: 'primary' | 'success' | 'warning' | 'purple' | 'info' | 'danger';
  readonly title: string;
  readonly subtitle: string;
  readonly oneLiner: string;
  readonly analogyTitle: string;
  readonly analogyText: string;
  readonly whyItMatters: string;
  readonly keyPoints: readonly string[];
  readonly diagramSvg?: string;
  readonly diagramCaption?: string;
  readonly commands: readonly GitCommandExample[];
  readonly commonTrap: string;
  readonly mnemonic: string;
  readonly tags: readonly string[];
}

export interface GitBestPracticeItem {
  readonly id: string;
  readonly rank: string;
  readonly title: string;
  readonly adoptedBy: readonly string[];
  readonly summary: string;
  readonly whyBigTechUses: string;
  readonly howToApply: readonly string[];
  readonly badExample: string;
  readonly goodExample: string;
  readonly metricOrRule: string;
}

export interface GitCheatsheetGroup {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly items: readonly {
    readonly cmd: string;
    readonly desc: string;
  }[];
}

export interface GitQuizOption {
  readonly letter: 'A' | 'B' | 'C' | 'D';
  readonly label: string;
  readonly isCorrect: boolean;
}

export interface GitQuizQuestion {
  readonly id: string;
  readonly scenario: string;
  readonly question: string;
  readonly options: readonly GitQuizOption[];
  readonly explanation: string;
}

export const GIT_GUIDE_CATEGORIES: readonly GitCategoryMeta[] = [
  {
    id: 'all',
    label: 'Tudo',
    description: 'Visualizar o manual completo de Git, GitHub e Boas Práticas'
  },
  {
    id: 'fundamentos',
    label: 'Fundamentos',
    description: 'Git vs GitHub, as 3 áreas, commits, remotes e configuração'
  },
  {
    id: 'branches',
    label: 'Branches & Merge',
    description: 'Ramificações, switch, merge, rebase e resolução de conflitos'
  },
  {
    id: 'worktrees',
    label: 'Worktrees',
    description: 'Trabalhe em múltiplas branches simultaneamente em pastas separadas'
  },
  {
    id: 'github',
    label: 'GitHub: PRs & Issues',
    description: 'Pull Requests, Issues, Forks, Code Review e GitHub Actions'
  },
  {
    id: 'resgate',
    label: 'Resgate & Desfazer',
    description: 'Stash, restore, reset, revert e reflog para sair de apuros'
  },
  {
    id: 'boas-praticas',
    label: 'Boas Práticas Big Tech',
    description: 'Padrões adotados por Google, Meta, Microsoft, Stripe e grandes projetos OSS'
  }
] as const;

export const GIT_TOPICS_DATA: readonly GitTopicItem[] = [
  {
    id: 'git-vs-github',
    category: 'fundamentos',
    categoryLabel: 'Fundamentos',
    badge: '01 · Base',
    accent: 'primary',
    title: 'Git vs GitHub: Entendendo a Diferença',
    subtitle: 'O motor local de histórico vs. a plataforma colaborativa na nuvem',
    oneLiner:
      'Git é o sistema distribuído de controle de versão que roda no seu computador; GitHub é o serviço na nuvem que hospeda repositórios Git e adiciona colaboração (PRs, Issues, CI/CD).',
    analogyTitle: 'Álbum de Fotos Local vs. Google Fotos / Instagram',
    analogyText:
      'O Git é a câmera e o álbum inteligente no seu computador que registra cada versão do seu projeto (como "saves" de videogame) mesmo sem internet. O GitHub é a rede na nuvem onde você sobe seus álbuns para fazer backup, trabalhar em equipe, revisar mudanças e automatizar entregas.',
    whyItMatters:
      'Iniciantes frequentemente confundem os dois e acham que precisam de internet para usar Git, ou que "GitHub é o Git". Saber a fronteira deixa claro o que acontece na sua máquina (commit, branch, worktree, rebase) e o que depende do servidor remoto (push, pull, PR, Issue, Actions).',
    keyPoints: [
      'Git é um software open source criado por Linus Torvalds (2005) — funciona 100% offline na sua máquina.',
      'Cada cópia clonada (clone) contém o histórico completo do projeto, não apenas os arquivos atuais.',
      'GitHub (assim como GitLab e Bitbucket) hospeda repositórios Git na nuvem e adiciona Pull Requests, Issues, Wikis, Releases e GitHub Actions.',
      'Um commit é uma "foto" (snapshot) imutável do projeto inteiro naquele instante, identificada por um código único (hash SHA, ex: a1b2c3d).'
    ],
    commands: [
      {
        label: 'Configurar sua identidade (uma única vez no PC)',
        command:
          'git config --global user.name "Seu Nome"\ngit config --global user.email "voce@email.com"\ngit config --global init.defaultBranch main',
        explanation:
          'Todo commit carrega nome e e-mail do autor. Definir init.defaultBranch como main segue o padrão moderno.'
      },
      {
        label: 'Criar um repositório novo ou baixar um existente',
        command: 'git init\n# ou baixar do GitHub:\ngit clone git@github.com:usuario/projeto.git',
        explanation:
          'git init cria a pasta oculta .git no diretório atual; git clone baixa o projeto com todo o histórico.'
      }
    ],
    commonTrap:
      'Achar que fazer "git commit" já enviou o código para o GitHub. Commit salva apenas no seu computador; para publicar na nuvem é preciso rodar "git push".',
    mnemonic:
      'Git = Guarda localmente (offline). GitHub = Hub na nuvem para compartilhar e colaborar.',
    tags: ['git', 'github', 'init', 'clone', 'config', 'commit', 'snapshot', 'offline']
  },
  {
    id: 'tres-areas-git',
    category: 'fundamentos',
    categoryLabel: 'Fundamentos',
    badge: '02 · Arquitetura Mental',
    accent: 'info',
    title: 'As 3 Áreas do Git (+ Repositório Remoto)',
    subtitle: 'Working Directory, Staging Area (Index), Local Repo e Remote',
    oneLiner:
      'No Git, suas alterações passam por três estágios locais antes de ir para a nuvem: pasta de trabalho (Working Directory), área de preparação (Staging Area) e histórico permanente (Local Repository).',
    analogyTitle: 'Mesa de Trabalho → Caixa de Envio → Arquivo Morto → Cofre na Nuvem',
    analogyText:
      'Imagine que você edita arquivos na sua mesa (Working Directory). Quando decide o que vai entrar na próxima foto, coloca apenas os itens escolhidos numa caixa aberta (Staging Area com git add). Ao lacrar e etiquetar a caixa (git commit), ela entra no arquivo local. Por fim, o correio leva uma cópia para a sede (git push → Remote).',
    whyItMatters:
      'Se você edita 5 arquivos mas quer fazer dois commits separados (um para a correção do bug e outro para a documentação), a Staging Area permite escolher exatamente quais arquivos — ou até quais linhas específicas — vão em cada commit.',
    keyPoints: [
      'Working Directory: os arquivos reais que você edita no VS Code ou editor.',
      'Staging Area (Index): lista selecionada de mudanças que irão compor o próximo commit (git add).',
      'Local Repository (.git): banco de dados local com todos os commits salvos permanentemente (git commit).',
      'Remote (origin): cópia hospedada no GitHub sincronizada via git fetch, git pull e git push.'
    ],
    diagramSvg: `<svg viewBox="0 0 760 210" role="img" aria-label="Diagrama das 3 áreas locais do Git e o repositório remoto no GitHub" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="git-arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0a84ff"/>
    </marker>
    <marker id="git-arrow-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#30d158"/>
    </marker>
    <marker id="git-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ff9f0a"/>
    </marker>
  </defs>
  <rect x="12" y="16" width="548" height="178" rx="14" fill="rgba(10,132,255,0.06)" stroke="rgba(10,132,255,0.28)" stroke-dasharray="5 5"/>
  <text x="26" y="36" fill="currentColor" opacity="0.65" font-size="11" font-weight="700" font-family="system-ui, sans-serif">SEU COMPUTADOR (LOCAL · OFFLINE)</text>
  <rect x="26" y="54" width="150" height="82" rx="10" fill="rgba(120,120,128,0.16)" stroke="rgba(120,120,128,0.38)"/>
  <text x="101" y="84" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700" font-family="system-ui, sans-serif">Working Dir</text>
  <text x="101" y="103" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="10.5" font-family="system-ui, sans-serif">Arquivos editados</text>
  <text x="101" y="121" text-anchor="middle" fill="#ff9f0a" font-size="10" font-family="monospace">modified / untracked</text>

  <rect x="212" y="54" width="150" height="82" rx="10" fill="rgba(10,132,255,0.14)" stroke="#0a84ff"/>
  <text x="287" y="84" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700" font-family="system-ui, sans-serif">Staging Area</text>
  <text x="287" y="103" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="10.5" font-family="system-ui, sans-serif">Caixa preparada</text>
  <text x="287" y="121" text-anchor="middle" fill="#0a84ff" font-size="10" font-family="monospace">staged (Index)</text>

  <rect x="398" y="54" width="148" height="82" rx="10" fill="rgba(48,209,88,0.14)" stroke="#30d158"/>
  <text x="472" y="84" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700" font-family="system-ui, sans-serif">Local Repo</text>
  <text x="472" y="103" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="10.5" font-family="system-ui, sans-serif">Histórico em .git</text>
  <text x="472" y="121" text-anchor="middle" fill="#30d158" font-size="10" font-family="monospace">committed</text>

  <rect x="596" y="54" width="150" height="82" rx="10" fill="rgba(191,90,242,0.14)" stroke="#bf5af2"/>
  <text x="671" y="84" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700" font-family="system-ui, sans-serif">GitHub (Remote)</text>
  <text x="671" y="103" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="10.5" font-family="system-ui, sans-serif">origin / nuvem</text>
  <text x="671" y="121" text-anchor="middle" fill="#bf5af2" font-size="10" font-family="monospace">shared history</text>

  <line x1="176" y1="86" x2="208" y2="86" stroke="#0a84ff" stroke-width="2" marker-end="url(#git-arrow-blue)"/>
  <text x="194" y="77" text-anchor="middle" fill="#0a84ff" font-size="9.5" font-weight="700" font-family="monospace">add</text>

  <line x1="362" y1="86" x2="394" y2="86" stroke="#30d158" stroke-width="2" marker-end="url(#git-arrow-green)"/>
  <text x="380" y="77" text-anchor="middle" fill="#30d158" font-size="9.5" font-weight="700" font-family="monospace">commit</text>

  <line x1="546" y1="86" x2="592" y2="86" stroke="#0a84ff" stroke-width="2" marker-end="url(#git-arrow-blue)"/>
  <text x="571" y="77" text-anchor="middle" fill="#0a84ff" font-size="9.5" font-weight="700" font-family="monospace">push</text>

  <path d="M 671 138 L 671 174 L 101 174 L 101 140" fill="none" stroke="#ff9f0a" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#git-arrow-amber)"/>
  <text x="386" y="166" text-anchor="middle" fill="#ff9f0a" font-size="10" font-weight="700" font-family="monospace">git pull (fetch + merge/rebase) traz mudanças da equipe para sua pasta</text>
</svg>`,
    diagramCaption:
      'Fluxo completo: edite no Working Dir → selecione com git add → fotografe com git commit → publique com git push.',
    commands: [
      {
        label: 'Inspecionar estado e diferenças antes de commitar',
        command: 'git status\ngit diff\ngit diff --staged',
        explanation:
          'git status mostra o que mudou; git diff mostra alterações fora da caixa; --staged mostra o que já entrou na caixa.'
      },
      {
        label: 'Adicionar seletivamente (por arquivo ou por trecho)',
        command: 'git add src/login.ts\n# Modo cirúrgico: escolhe pedaço por pedaço!\ngit add -p',
        explanation:
          'git add -p (patch) é um dos comandos favoritos de engenheiros sêniores para criar commits limpos e focados.'
      },
      {
        label: 'Registrar o commit e enviar para o GitHub',
        command: 'git commit -m "feat(auth): adiciona validação de e-mail no login"\ngit push -u origin main',
        explanation:
          'A flag -u (set-upstream) vincula sua branch local à branch remota; depois disso basta digitar git push.'
      }
    ],
    commonTrap:
      'Usar sempre "git add ." sem rodar "git status" antes — isso acaba enviando arquivos temporários, logs, chaves ".env" ou alterações inacabadas por acidente.',
    mnemonic:
      'Status olha, Add escolhe, Commit fotografa, Push envia.',
    tags: ['working directory', 'staging', 'index', 'add', 'status', 'diff', 'push', 'pull', 'fetch']
  },
  {
    id: 'branches-merge-rebase',
    category: 'branches',
    categoryLabel: 'Branches & Merge',
    badge: '03 · Ramificações',
    accent: 'success',
    title: 'Branches, Merge e Rebase: Universos Paralelos',
    subtitle: 'Isolamento seguro de trabalho, união de históricos e resolução de conflitos',
    oneLiner:
      'Uma branch não é uma cópia pesada da pasta do projeto — é apenas um ponteiro móvel super leve apontando para um commit específico, permitindo desenvolver recursos em paralelo sem quebrar a main.',
    analogyTitle: 'Linhas do Tempo Alternativas de um Rascunho',
    analogyText:
      'A branch "main" é a versão oficial do livro na prateleira. Quando você precisa escrever um novo capítulo ou corrigir um erro, cria uma linha do tempo paralela (branch "feat/checkout"). Se der tudo certo, você junta (merge) de volta à oficial. Se der errado, basta descartar a branch sem nunca ter sujado o livro principal.',
    whyItMatters:
      'Sem branches, duas pessoas editando o mesmo projeto sobrescreveriam o trabalho uma da outra e código inacabado quebraria produção. Branches tornam possível que 500 desenvolvedores trabalhem no mesmo repositório ao mesmo tempo.',
    keyPoints: [
      'HEAD é o marcador "Você está aqui" — normalmente aponta para o nome da branch ativa.',
      'Prefira o comando moderno "git switch" (trocar/criar branch) em vez do antigo "git checkout", que acumulava funções demais.',
      'Merge une duas linhas preservando o ponto de junção (merge commit) ou avançando direto (Fast-Forward).',
      'Rebase "reaplica" seus commits locais em cima da ponta mais recente da main, deixando o histórico linear (regra de ouro: NUNCA faça rebase de commits que já estão em branches compartilhadas!).',
      'Conflito de merge NÃO é erro fatal: é apenas o Git pedindo que um humano decida qual versão manter quando duas pessoas alteraram a mesma linha.'
    ],
    diagramSvg: `<svg viewBox="0 0 760 190" role="img" aria-label="Diagrama visual de uma branch principal main com uma feature branch paralela e merge final" xmlns="http://www.w3.org/2000/svg">
  <line x1="60" y1="62" x2="690" y2="62" stroke="#0a84ff" stroke-width="3"/>
  <path d="M 190 62 C 225 62, 230 132, 270 132 L 490 132 C 530 132, 535 62, 575 62" fill="none" stroke="#30d158" stroke-width="3"/>

  <circle cx="90" cy="62" r="11" fill="#0a84ff"/>
  <circle cx="190" cy="62" r="11" fill="#0a84ff"/>
  <circle cx="380" cy="62" r="11" fill="#0a84ff"/>
  <circle cx="575" cy="62" r="12" fill="#bf5af2" stroke="#ffffff" stroke-width="2"/>
  <circle cx="670" cy="62" r="11" fill="#0a84ff"/>

  <circle cx="290" cy="132" r="11" fill="#30d158"/>
  <circle cx="430" cy="132" r="11" fill="#30d158"/>

  <text x="90" y="38" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10.5" font-family="monospace">C1</text>
  <text x="190" y="38" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10.5" font-family="monospace">C2</text>
  <text x="380" y="38" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="10.5" font-family="monospace">C3 (hotfix)</text>
  <text x="575" y="36" text-anchor="middle" fill="#bf5af2" font-size="10.5" font-weight="700" font-family="monospace">Merge / Squash</text>
  <text x="670" y="38" text-anchor="middle" fill="#0a84ff" font-size="10.5" font-weight="700" font-family="monospace">main (HEAD)</text>

  <text x="290" y="164" text-anchor="middle" fill="#30d158" font-size="10.5" font-family="monospace">F1: cria form</text>
  <text x="430" y="164" text-anchor="middle" fill="#30d158" font-size="10.5" font-family="monospace">F2: testes</text>

  <rect x="20" y="48" width="52" height="24" rx="6" fill="rgba(10,132,255,0.18)" stroke="#0a84ff"/>
  <text x="46" y="64" text-anchor="middle" fill="#0a84ff" font-size="10.5" font-weight="700" font-family="monospace">main</text>

  <rect x="135" y="120" width="112" height="24" rx="6" fill="rgba(48,209,88,0.18)" stroke="#30d158"/>
  <text x="191" y="136" text-anchor="middle" fill="#30d158" font-size="10" font-weight="700" font-family="monospace">feat/login</text>
</svg>`,
    diagramCaption:
      'A branch feat/login nasce do commit C2, evolui isolada (F1 → F2) mesmo enquanto a main recebe um hotfix (C3), e depois é integrada via PR.',
    commands: [
      {
        label: 'Criar e mudar para uma nova branch (comando moderno)',
        command: 'git switch -c feat/filtro-busca\n# Trocar para uma branch já existente:\ngit switch main',
        explanation:
          'git switch -c cria a branch a partir do commit atual e já muda o HEAD para ela.'
      },
      {
        label: 'Listar, atualizar com a main e apagar branch já integrada',
        command:
          'git branch -a\ngit fetch origin\ngit rebase origin/main\n# Após o merge do PR:\ngit branch -d feat/filtro-busca',
        explanation:
          'Use -d (minúsculo) para apagar com segurança: o Git avisa se houver commits ainda não integrados.'
      },
      {
        label: 'Visualizar a árvore de branches no terminal',
        command: 'git log --oneline --graph --decorate --all -n 15',
        explanation:
          'Desenha o grafo de commits e branches de forma compacta direto no terminal.'
      }
    ],
    commonTrap:
      'Começar a codar direto na branch "main", ou rodar "git rebase" em uma branch que outros colegas já baixaram (isso reescreve hashes e quebra o histórico de toda a equipe).',
    mnemonic:
      'Branch nova para toda tarefa. Merge junta histórias; Rebase reescreve sua história local para ficar em linha reta.',
    tags: ['branch', 'switch', 'checkout', 'merge', 'rebase', 'conflito', 'head', 'cherry-pick']
  },
  {
    id: 'git-worktrees',
    category: 'worktrees',
    categoryLabel: 'Worktrees',
    badge: '04 · Superpoder Pro',
    accent: 'purple',
    title: 'Git Worktrees: Múltiplas Branches Abertas ao Mesmo Tempo',
    subtitle: 'Trabalhe em várias pastas paralelas compartilhando um único banco .git',
    oneLiner:
      'git worktree permite ter várias branches diferentes abertas simultaneamente em pastas separadas no seu disco, todas ligadas ao mesmo repositório .git — sem precisar de git stash nem clonar o projeto de novo.',
    analogyTitle: 'Várias Bancadas de Trabalho Conectadas ao Mesmo Almoxarifado',
    analogyText:
      'Normalmente, trocar de branch é como ter uma única mesa: se chega uma emergência, você precisa guardar todas as peças na gaveta (git stash), limpar a mesa, consertar a emergência, e depois montar tudo de novo. Com Worktrees, você abre uma segunda mesa ao lado já na branch do hotfix, sem tocar em nenhum parafuso da sua mesa principal!',
    whyItMatters:
      'No dia a dia moderno (e especialmente ao revisar PRs de colegas, rodar testes demorados ou usar múltiplos agentes de IA em paralelo), perder contexto com stash e reinstalar dependências toda vez que troca de branch derruba a produtividade. Worktrees eliminam esse atrito completamente.',
    keyPoints: [
      'Todos os worktrees compartilham o mesmo histórico de objetos (.git), commits, branches e remotes — economiza espaço em disco e qualquer commit feito em um fica imediatamente visível nos outros.',
      'Ideal para: (1) corrigir um bug urgente em produção enquanto mantém sua feature aberta no editor; (2) revisar e rodar o PR de um colega sem interromper seu build; (3) rodar dois agentes de código em tarefas independentes.',
      'Regra importante do Git: a MESMA branch não pode ficar aberta em dois worktrees ao mesmo tempo (o Git bloqueia para evitar conflitos silenciosos).',
      'Cada worktree tem seu próprio Working Directory e sua própria Staging Area — lembre que arquivos ignorados como node_modules ou .env não são compartilhados automaticamente entre pastas.'
    ],
    diagramSvg: `<svg viewBox="0 0 760 210" role="img" aria-label="Diagrama de Git Worktrees mostrando três pastas independentes conectadas a um único banco .git" xmlns="http://www.w3.org/2000/svg">
  <rect x="270" y="18" width="220" height="58" rx="12" fill="rgba(191,90,242,0.16)" stroke="#bf5af2" stroke-width="2"/>
  <text x="380" y="43" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700" font-family="monospace">Repositório Único (.git)</text>
  <text x="380" y="62" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="10.5" font-family="system-ui, sans-serif">Objetos, histórico e remotes compartilhados</text>

  <line x1="320" y1="76" x2="130" y2="122" stroke="#0a84ff" stroke-width="2"/>
  <line x1="380" y1="76" x2="380" y2="122" stroke="#30d158" stroke-width="2"/>
  <line x1="440" y1="76" x2="630" y2="122" stroke="#ff9f0a" stroke-width="2"/>

  <rect x="24" y="122" width="212" height="72" rx="10" fill="rgba(10,132,255,0.12)" stroke="#0a84ff"/>
  <text x="130" y="146" text-anchor="middle" fill="#0a84ff" font-size="11.5" font-weight="700" font-family="monospace">~/app (principal)</text>
  <text x="130" y="165" text-anchor="middle" fill="currentColor" font-size="11" font-family="system-ui, sans-serif">Branch: main</text>
  <text x="130" y="182" text-anchor="middle" fill="currentColor" opacity="0.6" font-size="10" font-family="system-ui, sans-serif">Código limpo de referência</text>

  <rect x="274" y="122" width="212" height="72" rx="10" fill="rgba(48,209,88,0.12)" stroke="#30d158"/>
  <text x="380" y="146" text-anchor="middle" fill="#30d158" font-size="11.5" font-weight="700" font-family="monospace">../app-feat-pagamentos</text>
  <text x="380" y="165" text-anchor="middle" fill="currentColor" font-size="11" font-family="system-ui, sans-serif">Branch: feat/pagamentos</text>
  <text x="380" y="182" text-anchor="middle" fill="currentColor" opacity="0.6" font-size="10" font-family="system-ui, sans-serif">Feature longa em progresso</text>

  <rect x="524" y="122" width="212" height="72" rx="10" fill="rgba(255,159,10,0.12)" stroke="#ff9f0a"/>
  <text x="630" y="146" text-anchor="middle" fill="#ff9f0a" font-size="11.5" font-weight="700" font-family="monospace">../app-hotfix-login</text>
  <text x="630" y="165" text-anchor="middle" fill="currentColor" font-size="11" font-family="system-ui, sans-serif">Branch: fix/login-500</text>
  <text x="630" y="182" text-anchor="middle" fill="currentColor" opacity="0.6" font-size="10" font-family="system-ui, sans-serif">Correção urgente sem stash!</text>
</svg>`,
    diagramCaption:
      'Três pastas lado a lado abertas em janelas distintas do editor, todas sincronizadas pelo mesmo .git central.',
    commands: [
      {
        label: 'Criar um worktree com uma nova branch a partir da main',
        command: 'git worktree add -b fix/login-500 ../app-hotfix-login origin/main',
        explanation:
          'Cria a pasta vizinha ../app-hotfix-login já na nova branch fix/login-500, sem mexer na pasta onde você estava.'
      },
      {
        label: 'Criar um worktree para revisar uma branch existente',
        command: 'git worktree add ../app-review-pr feat/novo-checkout',
        explanation:
          'Abre a branch feat/novo-checkout em outra pasta para você testar e rodar localmente.'
      },
      {
        label: 'Listar e remover worktrees quando terminar',
        command:
          'git worktree list\ngit worktree remove ../app-hotfix-login\n# Se apagou a pasta manualmente, limpe os registros órfãos:\ngit worktree prune',
        explanation:
          'Sempre prefira git worktree remove em vez de deletar a pasta pelo Explorador de Arquivos.'
      }
    ],
    commonTrap:
      'Criar um worktree DENTRO da própria pasta do projeto (ex: ./worktree-fix) — o Git vai achar que é uma pasta de arquivos não rastreados! Crie sempre como pasta irmã (../meu-projeto-fix) ou em um diretório dedicado fora do repo.',
    mnemonic:
      'Worktree = Uma pasta por tarefa, um único .git por baixo. Adeus stash infinito!',
    tags: ['worktree', 'git worktree', 'paralelo', 'hotfix', 'stash', 'multi-branch', 'agentes']
  },
  {
    id: 'github-issues',
    category: 'github',
    categoryLabel: 'GitHub: PRs & Issues',
    badge: '05 · Planejamento',
    accent: 'warning',
    title: 'Issues no GitHub: Muito Além de Relatar Bugs',
    subtitle: 'Rastreamento de tarefas, bugs, propostas técnicas e memória do projeto',
    oneLiner:
      'Uma Issue é um cartão rastreável no GitHub usado para documentar bugs, propor novas funcionalidades, discutir decisões técnicas e organizar o trabalho da equipe antes mesmo de escrever código.',
    analogyTitle: 'Ordem de Serviço + Quadro de Tarefas com Histórico Permanente',
    analogyText:
      'Em uma oficina bem organizada, ninguém mexe no motor sem uma ordem de serviço descrevendo o sintoma, quem é o responsável, qual a prioridade e o que foi feito. A Issue é essa ficha numerada (#42): meses depois, qualquer pessoa entende POR QUE uma mudança existiu.',
    whyItMatters:
      'Sem Issues, requisitos se perdem em mensagens de WhatsApp ou Slack. Com Issues bem escritas, cada linha de código entregue em um Pull Request fica vinculada ao problema de negócio ou bug original.',
    keyPoints: [
      'Anatomia de uma Issue de qualidade: Título objetivo, Contexto/Problema, Passos para Reproduzir (em bugs), Critérios de Aceite (em features) e evidências (prints/logs).',
      'Metadados essenciais: Labels (bug, enhancement, priority:high), Assignees (responsáveis), Milestones (versão/sprint) e Projects (quadro Kanban/Tabela).',
      'Automação mágica: escrever "Closes #42" ou "Fixes #42" na descrição do Pull Request fecha a Issue automaticamente quando o PR for mergeado na main!',
      'Issue Templates (.github/ISSUE_TEMPLATE/*.yml) garantem que ninguém abra relatos vagos como "não funciona".'
    ],
    commands: [
      {
        label: 'Vincular e fechar uma Issue automaticamente via PR ou Commit',
        command:
          '# Na descrição do Pull Request ou no corpo do commit:\nCloses #42\nFixes #108\nResolves #15',
        explanation:
          'O GitHub reconhece essas palavras-chave e conecta a Issue ao PR, fechando-a automaticamente no merge.'
      },
      {
        label: 'Criar e listar Issues direto do terminal com GitHub CLI (gh)',
        command:
          'gh issue list --state open --label bug\ngh issue create --title "Erro 500 ao exportar CSV vazio" --label "bug"',
        explanation:
          'A ferramenta oficial gh CLI acelera o fluxo sem tirar a mão do teclado.'
      }
    ],
    commonTrap:
      'Abrir uma Issue com título genérico ("Erro no sistema") e sem passos para reproduzir, ou misturar 4 problemas não relacionados na mesma Issue (impossibilitando fechar cada um separadamente).',
    mnemonic:
      'Issue = O "O Quê" e o "Porquê" numerado (#42). PR = O "Como" que resolve a #42.',
    tags: ['issue', 'github', 'bug', 'labels', 'milestone', 'closes', 'fixes', 'gh cli', 'kanban']
  },
  {
    id: 'github-pull-requests',
    category: 'github',
    categoryLabel: 'GitHub: PRs & Issues',
    badge: '06 · Colaboração',
    accent: 'primary',
    title: 'Pull Requests (PRs): O Coração do Trabalho em Equipe',
    subtitle: 'Proposta de mudança, revisão de código (Code Review), CI e integração segura',
    oneLiner:
      'Um Pull Request (PR) é um pedido formal no GitHub para integrar os commits da sua branch (ou fork) em outra branch (geralmente main), passando por revisão humana e testes automatizados.',
    analogyTitle: 'Revisão Editorial Antes de Publicar no Jornal',
    analogyText:
      'Um jornalista não imprime a matéria direto na capa do jornal. Ele entrega o rascunho na mesa de revisão (Pull Request), onde editores comentam linha por linha (Code Review), o corretor automático verifica erros (CI / GitHub Actions) e só após aprovação a matéria vai para a edição final (Merge).',
    whyItMatters:
      'PRs são o principal mecanismo de qualidade da indústria de software: pegam bugs antes de produção, espalham conhecimento entre o time (ninguém fica "dono único" de um arquivo) e criam um histórico auditável de todas as decisões técnicas.',
    keyPoints: [
      'Ciclo de vida: (1) Crie a branch e faça commits → (2) Push para o GitHub → (3) Abra Draft PR (se ainda em progresso) ou PR pronto → (4) CI roda build/testes → (5) Colegas revisam e comentam → (6) Aprovação + Merge → (7) Apague a branch.',
      'Draft PR (Rascunho): ótimo para pedir feedback cedo de arquitetura deixando explícito que ainda não está pronto para merge.',
      'As 3 estratégias de Merge no GitHub: "Merge commit" (mantém todos os commits + nó de junção), "Squash and merge" (espreme todos os commits do PR em 1 commit limpo na main — favorito de muitas Big Techs) e "Rebase and merge" (reaplica commits individualmente em linha reta).',
      'Fork + PR: em projetos open source onde você não tem permissão de escrita, você faz um Fork (cópia para sua conta), cria branch no seu fork e abre PR para o repositório original (upstream).'
    ],
    diagramSvg: `<svg viewBox="0 0 760 150" role="img" aria-label="Ciclo de vida de um Pull Request em 5 etapas: Branch, Draft/PR, CI Checks, Code Review e Merge" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="pr-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0a84ff"/>
    </marker>
  </defs>
  <rect x="14" y="34" width="124" height="76" rx="10" fill="rgba(10,132,255,0.12)" stroke="#0a84ff"/>
  <text x="76" y="64" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">1. Branch</text>
  <text x="76" y="84" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="9.5" font-family="system-ui, sans-serif">Commits + Push</text>

  <line x1="138" y1="72" x2="162" y2="72" stroke="#0a84ff" stroke-width="2" marker-end="url(#pr-arrow)"/>

  <rect x="166" y="34" width="124" height="76" rx="10" fill="rgba(100,210,255,0.12)" stroke="#64d2ff"/>
  <text x="228" y="64" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">2. Abrir PR</text>
  <text x="228" y="84" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="9.5" font-family="system-ui, sans-serif">Contexto + Closes #</text>

  <line x1="290" y1="72" x2="314" y2="72" stroke="#0a84ff" stroke-width="2" marker-end="url(#pr-arrow)"/>

  <rect x="318" y="34" width="124" height="76" rx="10" fill="rgba(255,159,10,0.12)" stroke="#ff9f0a"/>
  <text x="380" y="64" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">3. CI Checks</text>
  <text x="380" y="84" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="9.5" font-family="system-ui, sans-serif">Build, Lint, Testes</text>

  <line x1="442" y1="72" x2="466" y2="72" stroke="#0a84ff" stroke-width="2" marker-end="url(#pr-arrow)"/>

  <rect x="470" y="34" width="124" height="76" rx="10" fill="rgba(191,90,242,0.12)" stroke="#bf5af2"/>
  <text x="532" y="64" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">4. Review</text>
  <text x="532" y="84" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="9.5" font-family="system-ui, sans-serif">Feedback + Aprovação</text>

  <line x1="594" y1="72" x2="618" y2="72" stroke="#0a84ff" stroke-width="2" marker-end="url(#pr-arrow)"/>

  <rect x="622" y="34" width="124" height="76" rx="10" fill="rgba(48,209,88,0.14)" stroke="#30d158"/>
  <text x="684" y="64" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700" font-family="system-ui, sans-serif">5. Merge</text>
  <text x="684" y="84" text-anchor="middle" fill="currentColor" opacity="0.68" font-size="9.5" font-family="system-ui, sans-serif">Integra + Deleta Branch</text>
</svg>`,
    diagramCaption:
      'Pipeline padrão de qualidade no GitHub: nada chega à main sem CI verde e revisão humana.',
    commands: [
      {
        label: 'Abrir um Pull Request (ou Draft PR) via GitHub CLI',
        command:
          'gh pr create --title "feat(cart): calcula frete por CEP" --body "Closes #42\n\n## O que mudou\n- Adiciona consulta de frete..."\n# Ou abrir como rascunho:\ngh pr create --draft',
        explanation:
          'Você pode abrir PRs tanto pela interface web do GitHub quanto em segundos pelo terminal com gh pr create.'
      },
      {
        label: 'Sincronizar seu Fork com o repositório original (upstream)',
        command:
          'git remote add upstream https://github.com/org-original/repo.git\ngit fetch upstream\ngit switch main\ngit merge upstream/main',
        explanation:
          'Em contribuições Open Source, "origin" é o seu Fork e "upstream" é o projeto oficial.'
      }
    ],
    commonTrap:
      'Abrir um "PR Monstro" com 2.500 linhas alteradas em 40 arquivos sem descrição nenhuma. Revisores entram em fadiga visual e acabam dando "LGTM" (Looks Good To Me) sem notar bugs críticos.',
    mnemonic:
      'PR = Pedido de Revisão antes de entrar na main. Pequeno, descrito, testado e revisado.',
    tags: ['pr', 'pull request', 'code review', 'squash', 'merge', 'fork', 'draft', 'upstream', 'ci']
  },
  {
    id: 'resgate-e-desfazer',
    category: 'resgate',
    categoryLabel: 'Resgate & Desfazer',
    badge: '07 · Salva-Vidas',
    accent: 'danger',
    title: 'Deu Ruim? Stash, Restore, Reset, Revert e Reflog',
    subtitle: 'Como desfazer qualquer erro com segurança sem perder trabalho',
    oneLiner:
      'Quase nada é perdido de verdade no Git depois de commitado: cada comando de "desfazer" atua em uma camada diferente — restore no arquivo, reset no histórico local, revert no histórico compartilhado e reflog como caixa-preta de emergência.',
    analogyTitle: 'Borracha, Nota de Errata e Caixa-Preta de Avião',
    analogyText:
      'Desfazer um arquivo não commitado (git restore) é passar borracha no rascunho. Desfazer um commit já publicado (git revert) é publicar uma nota de errata oficial no jornal seguinte (sem rasgar a edição antiga!). E o git reflog é a caixa-preta do avião: lembra até para onde você apontava antes de um reset acidental.',
    whyItMatters:
      'O medo de "quebrar o repositório" trava iniciantes. Entender a diferença entre reset (reescreve o passado — só local!) e revert (cria um novo commit desfazendo o anterior — seguro para a equipe!) dá confiança total para trabalhar sem pânico.',
    keyPoints: [
      'git restore <arquivo>: descarta alterações ainda não commitadas no Working Directory (ou tira da Staging Area com --staged).',
      'git stash: guarda alterações inacabadas numa gaveta temporária ("git stash push -m mensagem" e depois "git stash pop").',
      'git commit --amend: corrige a mensagem ou adiciona um arquivo esquecido no ÚLTIMO commit (apenas antes do push!).',
      'git reset --soft HEAD~1: desfaz o último commit mantendo suas alterações prontas na Staging Area. (--hard apaga tudo da pasta — use com extremo cuidado!).',
      'git revert <hash>: cria um NOVO commit que faz exatamente o inverso do commit problemático. É o único jeito seguro de desfazer algo que já está na main!',
      'git reflog: mostra o diário secreto de todos os movimentos do HEAD nos últimos ~90 dias — recupera até branches deletadas e resets errados!'
    ],
    commands: [
      {
        label: 'Desfazer mudanças locais ou tirar arquivo do git add',
        command:
          '# Tirar do staging (mantém suas edições no arquivo):\ngit restore --staged arquivo.ts\n# Descartar edições não salvas no arquivo:\ngit restore arquivo.ts',
        explanation:
          'git restore substitui o confuso "git checkout -- arquivo" com uma sintaxe muito mais clara.'
      },
      {
        label: 'Desfazer o último commit LOCAL vs. desfazer commit PÚBLICO',
        command:
          '# Commit ainda só no seu PC (mantém o código pronto para re-commitar):\ngit reset --soft HEAD~1\n\n# Commit já publicado na main (cria commit reverso seguro):\ngit revert a1b2c3d',
        explanation:
          'Regra de ouro: local = reset ou amend; compartilhado na nuvem = SEMPRE revert.'
      },
      {
        label: 'Caixa-preta de emergência: recuperar commit "perdido"',
        command: 'git reflog\n# Encontre o hash antes do acidente (ex: HEAD@{3}) e recupere:\ngit switch -c resgate HEAD@{3}',
        explanation:
          'Mesmo após um reset --hard ou delete de branch, o reflog guarda o hash por semanas para resgate.'
      }
    ],
    commonTrap:
      'Rodar "git reset --hard" seguido de "git push --force" na branch main para apagar um erro. Isso destrói a sincronização do histórico de toda a equipe. Na main, use sempre "git revert".',
    mnemonic:
      'Já deu push na main? REVERT (cria errata). Ainda só no seu PC? RESET/AMEND. Sumiu tudo? REFLOG salva!',
    tags: ['stash', 'restore', 'reset', 'revert', 'reflog', 'amend', 'desfazer', 'erro', 'resgate']
  }
] as const;

export const GIT_BEST_PRACTICES_DATA: readonly GitBestPracticeItem[] = [
  {
    id: 'small-atomic-prs',
    rank: '01',
    title: 'Pull Requests Pequenos e Atômicos (1 Propósito por PR)',
    adoptedBy: ['Google', 'Meta', 'Stripe', 'GitHub'],
    summary:
      'Mantenha cada PR focado em uma única mudança lógica, idealmente entre 100 e 400 linhas alteradas. Se uma feature é grande, divida em PRs incrementais (ex: schema/tipos → serviço → UI).',
    whyBigTechUses:
      'Estudos internos do Google (Engineering Practices) e da SmartBear mostram que revisores encontram drasticamente mais defeitos em mudanças de ~200 linhas e revisam em minutos, em vez de adiar por dias um PR gigante. Além disso, rollback de um PR pequeno é trivial.',
    howToApply: [
      'Nunca misture refatoração cosmética (renomear/formatar arquivos inteiros) com lógica de bugfix ou feature no mesmo PR.',
      'Use Feature Flags (chaves de configuração) para subir código parcialmente pronto na main sem ativá-lo para usuários finais.',
      'Para mudanças grandes em cadeia, use "Stacked PRs" (um PR pequeno apoiado sobre o anterior) ou divida por camada.'
    ],
    badExample:
      'PR #88: "Refatora login, atualiza 14 dependências, muda cores do CSS e adiciona pagamento via PIX" (+2.400 linhas / 38 arquivos).',
    goodExample:
      'PR #88: "feat(pix): adiciona interface e cliente HTTP do provedor PIX" (+185 linhas / 3 arquivos, testes unitários inclusos).',
    metricOrRule: 'Meta de ouro: < 400 linhas de diff · tempo de review < 24h'
  },
  {
    id: 'conventional-commits-why',
    rank: '02',
    title: 'Conventional Commits & Mensagens que Explicam o "Porquê"',
    adoptedBy: ['Angular / Google', 'Electron', 'Vercel', 'Linux Kernel'],
    summary:
      'Adote um formato padronizado no título do commit (tipo(escopo): descrição no imperativo) e use o corpo da mensagem para explicar a motivação e o contexto — o diff já mostra "o quê" mudou.',
    whyBigTechUses:
      'Permite gerar CHANGELOGs, notas de release e versionamento semântico (SemVer: patch/minor/major) 100% automaticamente no CI, além de tornar o git blame e o git log uma documentação histórica valiosíssima.',
    howToApply: [
      'Tipos padrão: feat (nova funcionalidade), fix (correção de bug), refactor (sem alterar comportamento), docs, test, perf, chore, ci.',
      'Escreva no modo imperativo com ≤ 50 caracteres no assunto (ex: "fix(auth): evita loop de refresh quando token expira").',
      'Deixe uma linha em branco e explique no corpo POR QUE a abordagem foi escolhida e quais efeitos colaterais foram considerados.'
    ],
    badExample: 'git commit -m "ajustes finais 2 agora vai"',
    goodExample:
      'feat(search): debounce de 250ms na busca de produtos\n\nEvita disparar uma requisição por tecla digitada, reduzindo em ~70% a carga na API de catálogo.\n\nCloses #312',
    metricOrRule: 'Padrão: <tipo>(<escopo>): <assunto imperativo ≤ 50 chars>'
  },
  {
    id: 'trunk-based-short-branches',
    rank: '03',
    title: 'Trunk-Based Development & Branches de Curta Duração',
    adoptedBy: ['Google', 'Meta', 'Netflix', 'Amazon', 'Pesquisa DORA'],
    summary:
      'Todos os desenvolvedores integram na branch principal (main / trunk) com alta frequência (diariamente ou a cada 1–2 dias), evitando branches paralelas que vivem semanas ou meses.',
    whyBigTechUses:
      'O relatório DORA (DevOps Research and Assessment) comprovou por anos que times de elite evitam branches de longa duração (como GitFlow pesado com develop + release + hotfix eternos), pois branches longas criam "Merge Hell", atrasam entregas e acumulam risco.',
    howToApply: [
      'Crie branches curtas a partir da main (ex: feat/cpf-mask, fix/mobile-nav) e faça merge em até 1–3 dias.',
      'Mantenha a branch main SEMPRE em estado compilável, testado e pronto para deploy.',
      'Ative a opção no GitHub para deletar automaticamente a branch após o merge do PR.'
    ],
    badExample:
      'Branch "feature/novo-checkout" aberta há 45 dias, com 120 commits atrás da main e 60 arquivos em conflito.',
    goodExample:
      '5 PRs curtos integrados na main ao longo da semana protegidos por uma flag ENABLE_NEW_CHECKOUT=false até a liberação final.',
    metricOrRule: 'Vida útil ideal de uma branch: horas a no máximo 2–3 dias'
  },
  {
    id: 'branch-protection-codeowners',
    rank: '04',
    title: 'Proteção de Branches, CODEOWNERS & CI Obrigatório',
    adoptedBy: ['Microsoft', 'GitHub', 'Shopify', 'Cloudflare'],
    summary:
      'Bloqueie pushes diretos na main via Rulesets / Branch Protection, exija pipelines de CI verdes (build, testes, lint) e configure .github/CODEOWNERS para acionar automaticamente os especialistas certos.',
    whyBigTechUses:
      'Humanos cometem erros quando estão com pressa; guardrails automatizados não se distraem. Proteger a main transforma boas intenções em garantias técnicas.',
    howToApply: [
      'Ative Branch Protection / Rulesets na main: proibir push direto, proibir force-push, exigir pelo menos 1–2 aprovações e status checks verdes.',
      'Crie um arquivo .github/CODEOWNERS mapeando pastas críticas (ex: /src/auth/ @equipe-seguranca) para exigir revisão dos donos do domínio.',
      'Configure GitHub Actions para rodar tsc, linter, testes unitários e auditoria de vulnerabilidades em todo PR.'
    ],
    badExample:
      'Qualquer pessoa dá "git push origin main" direto da máquina local numa sexta-feira às 18h sem rodar testes.',
    goodExample:
      'Ruleset bloqueia push direto; PR dispara GitHub Actions (lint + test + build) e pede aprovação automática de @frontend-owners.',
    metricOrRule: 'Regra zero: main protegida · 0 push direto · 100% via PR + CI verde'
  },
  {
    id: 'security-hygiene-secrets',
    rank: '05',
    title: 'Segurança: Zero Segredos no Git, Push Protection & Commits Assinados',
    adoptedBy: ['GitHub', 'Stripe', 'AWS', 'OWASP'],
    summary:
      'Nunca versione chaves de API, senhas, certificados ou arquivos .env. Habilite Secret Scanning com Push Protection, mantenha .gitignore rigoroso e assine seus commits com chave SSH ou GPG.',
    whyBigTechUses:
      'Bots varrem repositórios públicos do GitHub em menos de 30 segundos atrás de chaves AWS/Stripe vazadas. E mesmo apagando o segredo no commit seguinte, ele continua vivo no histórico Git — exigindo rotação imediata da credencial.',
    howToApply: [
      'Adicione .env, *.pem, *.key, node_modules/ e arquivos de IDE ao .gitignore desde o primeiro commit; versione apenas um .env.example com valores fictícios.',
      'Ative GitHub Secret Scanning + Push Protection nas configurações de segurança do repositório.',
      'Configure Dependabot ou Renovate para abrir PRs automáticos de atualização de dependências vulneráveis.',
      'Assine commits com sua chave SSH (git config --global gpg.format ssh) para exibir o selo "Verified" no GitHub.'
    ],
    badExample:
      'Commitar "STRIPE_SECRET_KEY=sk_live_..." e tentar "corrigir" fazendo um segundo commit deletando a linha (a chave continua visível no commit anterior!).',
    goodExample:
      'Variáveis em .env ignorado pelo .gitignore, segredos injetados via GitHub Secrets no CI e Push Protection bloqueando vazamentos antes de subir.',
    metricOrRule: 'Vazou chave no Git? Considere comprometida e ROTACIONE imediatamente!'
  },
  {
    id: 'healthy-code-review',
    rank: '06',
    title: 'Cultura de Code Review Construtivo (Conventional Comments)',
    adoptedBy: ['Google', 'GitLab', 'Netlify', 'Shopify'],
    summary:
      'Automatize tudo que é formatação (Prettier, ESLint) para que humanos foquem em clareza, arquitetura, casos de borda e segurança — comunicando comentários com empatia e clareza de prioridade.',
    whyBigTechUses:
      'Code reviews hostis ou bloqueados por picuinhas de espaço/ponto-e-vírgula destroem a moral e a velocidade do time. Prefixos claros evitam ruído e deixam óbvio o que bloqueia o merge e o que é apenas sugestão opcional.',
    howToApply: [
      'Critique o código, nunca a pessoa ("Esta função pode falhar se array vier vazio" em vez de "Você esqueceu de validar").',
      'Use rótulos de Conventional Comments: "nit:" (detalhe estético não bloqueante), "suggestion:" (ideia de melhoria), "question:" (dúvida de entendimento), "issue (blocking):" (precisa corrigir antes do merge), "praise:" (elogie boas soluções!).',
      'Como autor do PR, faça uma auto-revisão (self-review) do seu próprio diff no GitHub antes de pedir revisão aos colegas.'
    ],
    badExample:
      'Comentário vago: "Isso aqui está horrível, refaz direito." (sem explicar por quê nem se é bloqueante).',
    goodExample:
      'suggestion (non-blocking): Podemos extrair essa validação de CPF para um helper puro em src/utils/cpf.ts para reutilizar no checkout?',
    metricOrRule: 'Máquinas revisam estilo (Linter); humanos revisam lógica, design e riscos'
  },
  {
    id: 'clean-history-merge-strategy',
    rank: '07',
    title: 'Histórico Limpo, Squash & Merge e --force-with-lease',
    adoptedBy: ['Microsoft', 'Meta', 'Airbnb', 'Kubernetes'],
    summary:
      'Padronize uma única estratégia de merge no repositório (geralmente Squash & Merge para a main) e nunca use git push --force cegamente — prefira --force-with-lease apenas na sua branch pessoal.',
    whyBigTechUses:
      'Um histórico linear onde cada commit na main representa 1 PR completo e testado torna ferramentas como git bisect (caça binária de bugs) e git revert instantâneas e confiáveis.',
    howToApply: [
      'Durante o desenvolvimento na sua branch, faça quantos commits de progresso quiser ("wip", "tenta corrigir teste"); na hora do merge do PR, use "Squash and merge" com título Conventional Commit limpo.',
      'Precisou atualizar sua PR branch após um rebase local? Use "git push --force-with-lease" — ele aborta se alguém tiver subido commits novos que você ainda não viu.',
      'Use Tags semânticas (v1.4.0) e GitHub Releases para marcar versões enviadas para produção.'
    ],
    badExample:
      'Histórico da main poluído com 18 commits seguidos de "fix typo", "agora vai", "revertendo teste", "arruma lint".',
    goodExample:
      'Cada linha do "git log --oneline main" corresponde a 1 PR completo, aprovado, com testes verdes e mensagem semântica.',
    metricOrRule: '1 PR na main = 1 commit atômico, verde e revertível com 1 comando'
  },
  {
    id: 'repo-templates-automation',
    rank: '08',
    title: 'Documentação Viva & Automação na Pasta .github/',
    adoptedBy: ['Vercel', 'React / Meta', 'TypeScript / Microsoft', 'Rust'],
    summary:
      'Trate o próprio repositório como um produto: inclua README claro, guia CONTRIBUTING.md, templates de PR/Issue e automações com GitHub Actions para reduzir fricção de novos membros.',
    whyBigTechUses:
      'Quando um desenvolvedor novo entra no projeto (onboarding), um repositório autoexplicativo com templates prontos permite entregar o primeiro PR de qualidade já no primeiro dia, sem depender de conhecimento tribal.',
    howToApply: [
      'Crie .github/pull_request_template.md com checklist padrão (Descrição, Issue vinculada, Como testar, Prints de UI).',
      'Crie .github/ISSUE_TEMPLATE/ com formulários estruturados para Bug Report e Feature Request.',
      'Mantenha o README.md com comandos exatos para instalar, rodar localmente e rodar testes — e um SECURITY.md explicando como reportar vulnerabilidades.'
    ],
    badExample:
      'Repositório sem README, sem template de PR e sem CI: cada novo dev perde 2 dias tentando descobrir como rodar o projeto.',
    goodExample:
      'Estrutura padrão: README.md, CONTRIBUTING.md, .github/CODEOWNERS, .github/pull_request_template.md e .github/workflows/ci.yml.',
    metricOrRule: 'Onboarding de excelência: clonar → rodar → primeiro PR verde no Dia 1'
  }
] as const;

export const GIT_CHEATSHEET_GROUPS: readonly GitCheatsheetGroup[] = [
  {
    id: 'cheat-daily',
    title: 'Fluxo Diário Essencial',
    subtitle: 'Os comandos que você usará 90% do tempo',
    items: [
      { cmd: 'git status', desc: 'Mostra branch atual, arquivos modificados e o que está na Staging Area' },
      { cmd: 'git switch -c feat/minha-tarefa', desc: 'Cria e muda para uma nova branch a partir do ponto atual' },
      { cmd: 'git add -p', desc: 'Adiciona alterações interativamente, bloco por bloco (commits limpos)' },
      { cmd: 'git commit -m "feat: adiciona filtro"', desc: 'Salva snapshot permanente no repositório local' },
      { cmd: 'git pull --rebase origin main', desc: 'Baixa atualizações da main reaplicando seus commits locais por cima' },
      { cmd: 'git push -u origin feat/minha-tarefa', desc: 'Publica sua branch no GitHub e configura o rastreamento' }
    ]
  },
  {
    id: 'cheat-worktree',
    title: 'Branches & Worktrees',
    subtitle: 'Navegação limpa e trabalho paralelo',
    items: [
      { cmd: 'git branch -vv', desc: 'Lista branches locais com último commit e status de sincronia remota' },
      { cmd: 'git worktree add -b fix/bug ../repo-fix origin/main', desc: 'Abre um hotfix em pasta paralela sem mexer na sua pasta atual' },
      { cmd: 'git worktree list', desc: 'Lista todas as pastas/worktrees ativas e suas branches' },
      { cmd: 'git worktree remove ../repo-fix', desc: 'Remove o worktree com segurança após terminar a tarefa' },
      { cmd: 'git fetch --prune', desc: 'Atualiza referências remotas e remove rastros de branches já deletadas' },
      { cmd: 'git branch -d feat/concluida', desc: 'Apaga branch local já integrada na main' }
    ]
  },
  {
    id: 'cheat-rescue',
    title: 'Inspeção & Salva-Vidas',
    subtitle: 'Diagnóstico rápido e recuperação sem pânico',
    items: [
      { cmd: 'git log --oneline --graph --decorate -n 12', desc: 'Histórico visual compacto das últimas 12 alterações' },
      { cmd: 'git stash push -m "wip: tabela"', desc: 'Guarda alterações não commitadas numa gaveta nomeada' },
      { cmd: 'git stash pop', desc: 'Restaura o último stash e remove da pilha' },
      { cmd: 'git restore --staged arquivo.ts', desc: 'Tira o arquivo do git add sem perder suas edições' },
      { cmd: 'git revert <hash>', desc: 'Cria um novo commit desfazendo um commit já publicado (seguro na main)' },
      { cmd: 'git reflog', desc: 'Diário de todos os movimentos do HEAD — recupera commits "perdidos"' }
    ]
  }
] as const;

export const GIT_QUIZ_DATA: readonly GitQuizQuestion[] = [
  {
    id: 'quiz-worktree',
    scenario:
      'Você está no meio de uma refatoração grande na branch feat/dashboard com 12 arquivos alterados pela metade e o servidor local rodando. De repente, chega um alerta de bug crítico em produção na main que precisa ser corrigido imediatamente.',
    question:
      'Qual recurso do Git permite abrir a main em uma nova pasta paralela para corrigir o bug sem precisar usar git stash nem interromper o estado atual da sua pasta?',
    options: [
      { letter: 'A', label: 'git clone novamente em outra pasta e copiar arquivos à mão', isCorrect: false },
      { letter: 'B', label: 'git worktree add -b fix/critico ../projeto-hotfix origin/main', isCorrect: true },
      { letter: 'C', label: 'git reset --hard origin/main na pasta atual', isCorrect: false },
      { letter: 'D', label: 'git cherry-pick main', isCorrect: false }
    ],
    explanation:
      'git worktree cria um diretório de trabalho paralelo compartilhando o mesmo .git. Você corrige e abre o PR do hotfix na pasta vizinha sem tocar nos 12 arquivos pela metade da sua feature!'
  },
  {
    id: 'quiz-revert-vs-reset',
    scenario:
      'Um PR seu acabou de ser mergeado na branch main e outros 5 desenvolvedores já fizeram git pull. Cinco minutos depois, o monitoramento detecta que esse commit quebrou o cálculo de desconto.',
    question:
      'Qual é a maneira segura e recomendada pelas grandes empresas para desfazer esse commit na branch compartilhada main?',
    options: [
      { letter: 'A', label: 'Rodar git reset --hard HEAD~1 e git push --force origin main', isCorrect: false },
      { letter: 'B', label: 'Apagar a branch main no GitHub e recriá-la', isCorrect: false },
      { letter: 'C', label: 'Usar git revert <hash> (ou botão Revert no PR) criando um novo commit inverso', isCorrect: true },
      { letter: 'D', label: 'Usar git commit --amend na main', isCorrect: false }
    ],
    explanation:
      'Nunca reescreva histórico já publicado em branches compartilhadas (main). git revert cria um novo commit que desfaz exatamente as alterações problemáticas preservando a auditoria e sem quebrar o histórico dos colegas.'
  },
  {
    id: 'quiz-issue-pr',
    scenario:
      'O time abriu a Issue #128 relatando um erro no formulário de cadastro. Você corrigiu o problema na branch fix/cadastro-email e está abrindo o Pull Request no GitHub.',
    question:
      'Como vincular e garantir que a Issue #128 seja fechada automaticamente assim que o PR for aprovado e mergeado na main?',
    options: [
      { letter: 'A', label: 'Escrever "Fixes #128" ou "Closes #128" na descrição do Pull Request', isCorrect: true },
      { letter: 'B', label: 'Colocar "#128" no arquivo .gitignore', isCorrect: false },
      { letter: 'C', label: 'Fechar a Issue manualmente antes mesmo de abrir o PR', isCorrect: false },
      { letter: 'D', label: 'Rodar git tag #128', isCorrect: false }
    ],
    explanation:
      'Palavras-chave como Closes #128, Fixes #128 ou Resolves #128 na descrição do PR criam o vínculo rastreável no GitHub e fecham a Issue automaticamente apenas quando o código realmente entra na main.'
  },
  {
    id: 'quiz-bigtech-pr',
    scenario:
      'Você terminou uma tarefa que levou uma semana inteira e agora tem 1.900 linhas alteradas misturando: atualização de biblioteca, formatação de 20 arquivos antigos e a nova tela de relatórios.',
    question:
      'Segundo as boas práticas de engenharia de empresas como Google, Meta e Stripe, qual é o melhor caminho?',
    options: [
      { letter: 'A', label: 'Subir tudo em um único PR gigante para "não dar trabalho abrindo vários"', isCorrect: false },
      { letter: 'B', label: 'Fazer push direto na main para evitar demora na revisão', isCorrect: false },
      {
        letter: 'C',
        label: 'Dividir em PRs pequenos e atômicos separados (1 para dependências, 1 para formatação, 1–2 para a feature)',
        isCorrect: true
      },
      { letter: 'D', label: 'Remover os testes automatizados para diminuir o número de linhas do diff', isCorrect: false }
    ],
    explanation:
      'PRs pequenos e com propósito único (~200–400 linhas) recebem revisões muito mais rápidas e atentas, reduzem drasticamente o risco de bugs e facilitam reverter uma parte específica sem derrubar o resto.'
  },
  {
    id: 'quiz-secret-leak',
    scenario:
      'Por descuido, você commitou e deu push em um arquivo .env contendo uma chave real de API de pagamentos para o GitHub. Um colega sugeriu fazer um novo commit apagando o arquivo .env.',
    question: 'Por que apenas apagar o arquivo no próximo commit NÃO resolve o incidente de segurança?',
    options: [
      { letter: 'A', label: 'Porque o Git não permite deletar arquivos depois de commitados', isCorrect: false },
      {
        letter: 'B',
        label: 'Porque o histórico anterior do Git mantém o segredo visível — é obrigatório revogar/rotacionar a chave imediatamente além de limpar o repo',
        isCorrect: true
      },
      { letter: 'C', label: 'Porque o .gitignore não funciona em repositórios privados', isCorrect: false },
      { letter: 'D', label: 'Porque git push ignora arquivos deletados', isCorrect: false }
    ],
    explanation:
      'No Git, cada commit guarda o snapshot daquele momento. Mesmo deletando o arquivo depois, qualquer pessoa (ou bot) pode ler o commit anterior. Regra de ouro de AppSec: vazou no Git, revogue e gere uma nova chave imediatamente!'
  }
] as const;
