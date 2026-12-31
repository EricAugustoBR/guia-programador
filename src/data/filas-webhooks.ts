/**
 * Guia de Sistemas Distribuídos: Filas Assíncronas, Hooks, Webhooks & Produtos (Redis, RabbitMQ, Kafka, SQS)
 * - Estruturado para memorização ativa: Conceito em 1 frase, Analogia, Por que importa, Diagrama SVG,
 *   Snippets reais em TypeScript, Armadilha comum e Mnemônico.
 * - Tipagem estrita e 100% imutável (readonly) conforme AGENTS.md.
 */

export type AsyncGuideCategory =
  | 'all'
  | 'distribuidos'
  | 'filas'
  | 'hooks'
  | 'webhooks'
  | 'produtos';

export interface AsyncCategoryMeta {
  readonly id: AsyncGuideCategory;
  readonly label: string;
  readonly description: string;
}

export interface AsyncCodeSnippet {
  readonly label: string;
  readonly language: string;
  readonly code: string;
  readonly explanation: string;
}

export interface AsyncTopicItem {
  readonly id: string;
  readonly category: Exclude<AsyncGuideCategory, 'all' | 'produtos'>;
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
  readonly diagramSvg: string;
  readonly diagramCaption: string;
  readonly snippets: readonly AsyncCodeSnippet[];
  readonly commonTrap: string;
  readonly mnemonic: string;
  readonly tags: readonly string[];
}

export interface AsyncProductItem {
  readonly id: string;
  readonly rank: string;
  readonly name: string;
  readonly tagline: string;
  readonly categoryBadge: string;
  readonly accent: 'danger' | 'warning' | 'purple' | 'primary' | 'success' | 'info';
  readonly isFeatured?: boolean;
  readonly whatItIs: string;
  readonly howItWorks: string;
  readonly modesOrPrimitives: readonly {
    readonly name: string;
    readonly desc: string;
  }[];
  readonly whenToUse: readonly string[];
  readonly whenToAvoid: readonly string[];
  readonly usedBy: readonly string[];
  readonly codeLabel: string;
  readonly codeExample: string;
  readonly decisionRule: string;
}

export interface ProductComparisonRow {
  readonly product: string;
  readonly model: string;
  readonly persistence: string;
  readonly replay: string;
  readonly opsComplexity: 'Baixa' | 'Média' | 'Alta' | 'Zero (Managed)';
  readonly bestFor: string;
}

export interface ConceptComparisonRow {
  readonly mechanism: string;
  readonly badgeAccent: 'primary' | 'success' | 'warning' | 'purple' | 'info';
  readonly scope: string;
  readonly direction: string;
  readonly coupling: string;
  readonly example: string;
  readonly whenToUse: string;
}

export interface AsyncQuizOption {
  readonly letter: 'A' | 'B' | 'C' | 'D';
  readonly label: string;
  readonly isCorrect: boolean;
}

export interface AsyncQuizQuestion {
  readonly id: string;
  readonly scenario: string;
  readonly question: string;
  readonly options: readonly AsyncQuizOption[];
  readonly explanation: string;
}

export const ASYNC_GUIDE_CATEGORIES: readonly AsyncCategoryMeta[] = [
  {
    id: 'all',
    label: 'Tudo',
    description: 'Ver todo o guia de Sistemas Distribuídos, Filas, Hooks, Webhooks e Produtos'
  },
  {
    id: 'distribuidos',
    label: 'Sistemas Distribuídos',
    description: 'Desacoplamento, garantias de entrega, retries, DLQ e idempotência'
  },
  {
    id: 'filas',
    label: 'Filas Assíncronas',
    description: 'Message Queues, Workers, Pub/Sub, Fan-out e Event Streaming'
  },
  {
    id: 'hooks',
    label: 'Hooks',
    description: 'Ganchos internos de ciclo de vida, Git Hooks, ORM Hooks e React Hooks'
  },
  {
    id: 'webhooks',
    label: 'Webhooks',
    description: 'HTTP Callbacks entre sistemas, assinatura HMAC e fila de ingestão'
  },
  {
    id: 'produtos',
    label: 'Produtos & Redis',
    description: 'Redis (BullMQ/Streams/PubSub), RabbitMQ, Kafka, AWS SQS/SNS, NATS e Svix'
  }
] as const;

export const ASYNC_TOPICS_DATA: readonly AsyncTopicItem[] = [
  {
    id: 'sistemas-distribuidos-async',
    category: 'distribuidos',
    categoryLabel: 'Sistemas Distribuídos',
    badge: '01 · Fundamento',
    accent: 'primary',
    title: 'Sim, isso é Sistemas Distribuídos: Síncrono vs. Assíncrono',
    subtitle: 'Por que serviços que se falam em cadeia síncrona quebram em escala — e como eventos resolvem',
    oneLiner:
      'Em Sistemas Distribuídos, comunicação assíncrona remove o acoplamento temporal: quem dispara um trabalho não fica travado esperando o destino terminar, ganhando resiliência e escala independente.',
    analogyTitle: 'Telefonema vs. Mensagem de WhatsApp / Comanda na Cozinha',
    analogyText:
      'Uma chamada HTTP síncrona é um telefonema: você fica na linha sem poder fazer nada até a outra pessoa atender, buscar a informação e responder; se ela desligar ou demorar, você trava. Já uma fila assíncrona é a comanda de um restaurante: o garçom (API) anota o pedido no balcão (Fila), libera o cliente em 2 segundos e os cozinheiros (Workers) preparam no ritmo deles.',
    whyItMatters:
      'Quando um checkout chama síncronamente Estoque → Pagamento → Nota Fiscal → E-mail → Analytics, a disponibilidade total cai drasticamente (se cada um tem 99% de uptime, 5 em cadeia caem para ~95%) e a latência é a soma de todos. Com arquitetura orientada a eventos (EDA), o checkout conclui rápido e os efeitos colaterais rodam desacoplados.',
    keyPoints: [
      'Acoplamento Temporal: no modo síncrono, cliente e servidor precisam estar online e rápidos no exato mesmo milissegundo.',
      'Falha em Cascata (Cascading Failure): se o serviço de e-mail ficar lento, todas as threads da sua API de pedidos travam esperando timeout.',
      'Desacoplamento Espacial e Temporal: com uma fila no meio, o produtor nem precisa saber quantos workers existem — ou se estão temporariamente fora do ar.',
      'Sistemas Distribuídos estudam exatamente esses trade-offs: latência, consistência eventual, falhas parciais de rede, retries e ordenação.'
    ],
    diagramSvg: `<svg viewBox="0 0 760 225" role="img" aria-label="Comparação visual entre fluxo síncrono bloqueante e fluxo assíncrono com fila" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="async-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ff453a"/>
    </marker>
    <marker id="async-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0a84ff"/>
    </marker>
    <marker id="async-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#30d158"/>
    </marker>
  </defs>

  <!-- Linha 1: Síncrono -->
  <text x="20" y="22" fill="#ff453a" font-size="11" font-weight="700" font-family="monospace">SÍNCRONO (Acoplado — usuário espera 6.4s e falha se 1 serviço cair)</text>
  <rect x="20" y="34" width="104" height="46" rx="9" fill="rgba(255,69,58,0.12)" stroke="#ff453a"/>
  <text x="72" y="55" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">API Pedido</text>
  <text x="72" y="70" text-anchor="middle" fill="#ff453a" font-size="9.5" font-family="monospace">esperando...</text>

  <line x1="124" y1="57" x2="178" y2="57" stroke="#ff453a" stroke-width="2" marker-end="url(#async-arr-red)"/>
  <rect x="182" y="34" width="114" height="46" rx="9" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.2)"/>
  <text x="239" y="55" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">Gerar PDF</text>
  <text x="239" y="70" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="9.5" font-family="monospace">2.1s</text>

  <line x1="296" y1="57" x2="350" y2="57" stroke="#ff453a" stroke-width="2" marker-end="url(#async-arr-red)"/>
  <rect x="354" y="34" width="124" height="46" rx="9" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.2)"/>
  <text x="416" y="55" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">Enviar E-mail</text>
  <text x="416" y="70" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="9.5" font-family="monospace">3.5s (SMTP lento)</text>

  <line x1="478" y1="57" x2="532" y2="57" stroke="#ff453a" stroke-width="2" marker-end="url(#async-arr-red)"/>
  <rect x="536" y="34" width="194" height="46" rx="9" fill="rgba(255,69,58,0.16)" stroke="#ff453a"/>
  <text x="633" y="55" text-anchor="middle" fill="#ff453a" font-size="11" font-weight="700">504 Gateway Timeout</text>
  <text x="633" y="70" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="9.5">Pedido falha por causa do e-mail!</text>

  <!-- Divisória -->
  <line x1="20" y1="104" x2="730" y2="104" stroke="rgba(255,255,255,0.12)" stroke-dasharray="4 4"/>

  <!-- Linha 2: Assíncrono -->
  <text x="20" y="128" fill="#30d158" font-size="11" font-weight="700" font-family="monospace">ASSÍNCRONO (Desacoplado — API responde 202 Accepted em 45ms)</text>
  <rect x="20" y="142" width="132" height="58" rx="9" fill="rgba(10,132,255,0.16)" stroke="#0a84ff"/>
  <text x="86" y="166" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">API Pedido</text>
  <text x="86" y="182" text-anchor="middle" fill="#30d158" font-size="9.5" font-weight="700" font-family="monospace">202 OK (45ms)</text>

  <line x1="152" y1="171" x2="226" y2="171" stroke="#0a84ff" stroke-width="2" marker-end="url(#async-arr-blue)"/>
  <text x="189" y="163" text-anchor="middle" fill="#0a84ff" font-size="9" font-family="monospace">publish</text>

  <rect x="232" y="142" width="188" height="58" rx="10" fill="rgba(191,90,242,0.14)" stroke="#bf5af2" stroke-width="1.6"/>
  <text x="326" y="163" text-anchor="middle" fill="#bf5af2" font-size="11" font-weight="700">Fila / Broker</text>
  <rect x="248" y="172" width="44" height="18" rx="4" fill="rgba(191,90,242,0.28)"/>
  <rect x="298" y="172" width="44" height="18" rx="4" fill="rgba(191,90,242,0.28)"/>
  <rect x="348" y="172" width="44" height="18" rx="4" fill="rgba(191,90,242,0.28)"/>
  <text x="270" y="184" text-anchor="middle" fill="currentColor" font-size="8.5" font-family="monospace">msg#1</text>
  <text x="320" y="184" text-anchor="middle" fill="currentColor" font-size="8.5" font-family="monospace">msg#2</text>
  <text x="370" y="184" text-anchor="middle" fill="currentColor" font-size="8.5" font-family="monospace">msg#3</text>

  <path d="M 420 160 L 498 144" fill="none" stroke="#30d158" stroke-width="2" marker-end="url(#async-arr-green)"/>
  <path d="M 420 182 L 498 196" fill="none" stroke="#30d158" stroke-width="2" marker-end="url(#async-arr-green)"/>

  <rect x="504" y="128" width="226" height="34" rx="8" fill="rgba(48,209,88,0.14)" stroke="#30d158"/>
  <text x="617" y="149" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="600">Worker PDF (processa no seu ritmo)</text>

  <rect x="504" y="176" width="226" height="34" rx="8" fill="rgba(48,209,88,0.14)" stroke="#30d158"/>
  <text x="617" y="197" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="600">Worker E-mail (retenta se SMTP cair)</text>
</svg>`,
    diagramCaption:
      'No modelo síncrono, uma lentidão no envio de e-mail derruba o checkout inteiro. Com fila, a API responde em milissegundos e os workers absorvem falhas.',
    snippets: [
      {
        label: 'Desacoplando o endpoint HTTP com retorno 202 Accepted',
        language: 'TypeScript',
        code: `interface OrderCreatedJob {
  readonly orderId: string;
  readonly customerEmail: string;
  readonly totalCents: number;
}

// Endpoint HTTP rápido: valida, salva no banco e enfileira
async function createOrderHandler(order: OrderCreatedJob, queue: JobQueue<OrderCreatedJob>) {
  await orderRepository.save(order);
  await queue.enqueue('order.created', order);

  // 202 Accepted: "recebemos seu pedido; o pós-processamento já está em andamento"
  return { status: 202, body: { orderId: order.orderId, status: 'processing' } } as const;
}`,
        explanation:
          'O trabalho pesado (PDF, nota fiscal, e-mail, ERP) sai do caminho crítico do usuário e vai para workers em background.'
      }
    ],
    commonTrap:
      'Transformar TUDO em assíncrono sem necessidade. Se o usuário precisa do resultado imediato para continuar (ex: login, consultar saldo, validar cartão), mantenha síncrono. Assíncrono introduz consistência eventual e complexidade operacional.',
    mnemonic:
      'Síncrono trava a linha (telefonema); Assíncrono entrega a comanda e libera o balcão.',
    tags: ['sistemas distribuidos', 'eda', 'event-driven', 'sincrono', 'assincrono', 'acoplamento', '202']
  },
  {
    id: 'filas-assincronas-core',
    category: 'filas',
    categoryLabel: 'Filas Assíncronas',
    badge: '02 · Filas',
    accent: 'purple',
    title: 'Filas Assíncronas (Message Queues): Como Funcionam por Dentro',
    subtitle: 'Producer, Broker, Queue, Workers, ACK/NACK e nivelamento de picos (Load Leveling)',
    oneLiner:
      'Uma fila assíncrona é um buffer intermediário durável que guarda tarefas enviadas por produtores até que workers disponíveis consumam e confirmem (ACK) o processamento.',
    analogyTitle: 'Fila de Atendimento de Banco com Vários Guichês',
    analogyText:
      'Na Black Friday chegam 500 clientes de uma vez. Em vez de derrubar a porta do banco, todos pegam uma senha (Fila). Os 5 atendentes (Workers) chamam uma senha por vez. Se a fila crescer, você abre mais 3 guichês (escala horizontal de workers). Se um atendente passar mal no meio do atendimento, a senha volta para outro guichê (Visibility Timeout / NACK).',
    whyItMatters:
      'Filas protegem bancos de dados e APIs externas contra picos repentinos (Queue-Based Load Leveling), permitem escalar o processamento pesado de forma independente da API web e garantem que tarefas críticas não se percam se um servidor reiniciar.',
    keyPoints: [
      'Producer (Produtor): serviço que cria a mensagem (payload JSON/Protobuf) e publica na fila.',
      'Broker / Queue: infraestrutura que armazena as mensagens em ordem ou por prioridade até serem entregues.',
      'Consumer / Worker: processo em background que puxa (pull) ou recebe (push) mensagens e executa o trabalho.',
      'ACK (Acknowledge): confirmação explícita do worker dizendo "terminei, pode apagar da fila". Se o worker morrer antes do ACK, a mensagem reaparece após o Visibility Timeout.',
      'Competing Consumers: vários workers lendo a mesma fila em paralelo — cada mensagem é entregue a apenas UM worker (aumenta throughput linearmente).'
    ],
    diagramSvg: `<svg viewBox="0 0 760 205" role="img" aria-label="Ciclo de vida de uma mensagem em fila assíncrona com Producer, Fila, Workers, ACK, Retry e Dead Letter Queue" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="q-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0a84ff"/>
    </marker>
    <marker id="q-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#30d158"/>
    </marker>
    <marker id="q-arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ff9f0a"/>
    </marker>
    <marker id="q-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ff453a"/>
    </marker>
  </defs>

  <!-- Producer -->
  <rect x="18" y="62" width="118" height="62" rx="10" fill="rgba(10,132,255,0.16)" stroke="#0a84ff"/>
  <text x="77" y="88" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">Producer</text>
  <text x="77" y="106" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="9.5">API / Cron / Webhook</text>

  <line x1="136" y1="93" x2="196" y2="93" stroke="#0a84ff" stroke-width="2" marker-end="url(#q-arr-blue)"/>
  <text x="166" y="84" text-anchor="middle" fill="#0a84ff" font-size="9" font-family="monospace">enqueue</text>

  <!-- Queue -->
  <rect x="202" y="54" width="174" height="78" rx="10" fill="rgba(191,90,242,0.14)" stroke="#bf5af2" stroke-width="1.6"/>
  <text x="289" y="75" text-anchor="middle" fill="#bf5af2" font-size="11" font-weight="700">Fila Principal (FIFO)</text>
  <rect x="216" y="88" width="32" height="30" rx="5" fill="rgba(191,90,242,0.32)"/>
  <rect x="254" y="88" width="32" height="30" rx="5" fill="rgba(191,90,242,0.32)"/>
  <rect x="292" y="88" width="32" height="30" rx="5" fill="rgba(191,90,242,0.32)"/>
  <rect x="330" y="88" width="32" height="30" rx="5" fill="rgba(191,90,242,0.55)" stroke="#bf5af2"/>
  <text x="232" y="107" text-anchor="middle" fill="currentColor" font-size="9" font-family="monospace">#4</text>
  <text x="270" y="107" text-anchor="middle" fill="currentColor" font-size="9" font-family="monospace">#3</text>
  <text x="308" y="107" text-anchor="middle" fill="currentColor" font-size="9" font-family="monospace">#2</text>
  <text x="346" y="107" text-anchor="middle" fill="currentColor" font-size="9" font-weight="700" font-family="monospace">#1</text>

  <!-- Workers -->
  <path d="M 376 76 L 444 48" fill="none" stroke="#0a84ff" stroke-width="2" marker-end="url(#q-arr-blue)"/>
  <path d="M 376 110 L 444 132" fill="none" stroke="#0a84ff" stroke-width="2" marker-end="url(#q-arr-blue)"/>

  <rect x="450" y="20" width="136" height="50" rx="9" fill="rgba(48,209,88,0.14)" stroke="#30d158"/>
  <text x="518" y="42" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Worker A</text>
  <text x="518" y="58" text-anchor="middle" fill="#30d158" font-size="9.5" font-family="monospace">Sucesso → ACK</text>

  <rect x="450" y="108" width="136" height="50" rx="9" fill="rgba(255,159,10,0.14)" stroke="#ff9f0a"/>
  <text x="518" y="130" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Worker B</text>
  <text x="518" y="146" text-anchor="middle" fill="#ff9f0a" font-size="9.5" font-family="monospace">Falha → NACK / Retry</text>

  <!-- ACK outcome -->
  <line x1="586" y1="45" x2="642" y2="45" stroke="#30d158" stroke-width="2" marker-end="url(#q-arr-green)"/>
  <rect x="646" y="24" width="96" height="42" rx="8" fill="rgba(48,209,88,0.18)" stroke="#30d158"/>
  <text x="694" y="49" text-anchor="middle" fill="#30d158" font-size="10.5" font-weight="700">Concluído</text>

  <!-- Retry loop -->
  <path d="M 518 158 L 518 188 L 289 188 L 289 136" fill="none" stroke="#ff9f0a" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#q-arr-amber)"/>
  <text x="404" y="180" text-anchor="middle" fill="#ff9f0a" font-size="9.5" font-family="monospace">Retry (Exponential Backoff: 2s → 4s → 8s)</text>

  <!-- DLQ -->
  <line x1="586" y1="133" x2="642" y2="133" stroke="#ff453a" stroke-width="2" marker-end="url(#q-arr-red)"/>
  <rect x="646" y="110" width="96" height="46" rx="8" fill="rgba(255,69,58,0.16)" stroke="#ff453a"/>
  <text x="694" y="130" text-anchor="middle" fill="#ff453a" font-size="10.5" font-weight="700">DLQ</text>
  <text x="694" y="146" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="8.5">Após N falhas</text>
</svg>`,
    diagramCaption:
      'Workers competem pelas mensagens da fila. Só depois do ACK a mensagem é removida; se falhar várias vezes, é isolada na Dead Letter Queue (DLQ).',
    snippets: [
      {
        label: 'Configurando Fila + Worker com Retry e Backoff (BullMQ / Redis)',
        language: 'TypeScript',
        code: `import { Queue, Worker } from 'bullmq';

const connection = { host: '127.0.0.1', port: 6379 };

// 1. Produtor: adiciona job com política de retry exponencial
export const emailQueue = new Queue('emails', { connection });

await emailQueue.add(
  'send-welcome',
  { userId: 'usr_92', email: 'ana@empresa.com' },
  {
    attempts: 5,
    backoff: { type: 'exponential', delay: 2_000 }, // 2s, 4s, 8s, 16s...
    removeOnComplete: 1000,
    removeOnFail: false // mantém para inspeção / DLQ
  }
);

// 2. Consumidor (Worker): processa com concorrência controlada
const worker = new Worker(
  'emails',
  async (job) => {
    await mailProvider.sendWelcome(job.data.email);
  },
  { connection, concurrency: 10 }
);`,
        explanation:
          'Com BullMQ sobre Redis, você ganha filas persistentes, concorrência controlada, retries com backoff e agendamento sem precisar subir um cluster complexo.'
      }
    ],
    commonTrap:
      'Colocar payloads gigantes na fila (ex: imagem de 15 MB em Base64 ou PDF inteiro). Filas são otimizadas para mensagens pequenas (KB): salve o arquivo no S3/Blob Storage e envie na fila apenas a URL/ID (Claim Check Pattern).',
    mnemonic:
      'Fila é amortecedor, não HD: mande o ponteiro (ID), faça ACK só no fim e limite os retries.',
    tags: ['fila', 'queue', 'worker', 'producer', 'consumer', 'ack', 'nack', 'dlq', 'bullmq', 'load leveling']
  },
  {
    id: 'confiabilidade-distribuida',
    category: 'distribuidos',
    categoryLabel: 'Sistemas Distribuídos',
    badge: '03 · Confiabilidade',
    accent: 'warning',
    title: 'Garantias de Entrega, Idempotência, DLQ & Outbox Pattern',
    subtitle: 'Por que mensagens duplicadas acontecem em sistemas reais — e como evitar cobrar o cliente 2x',
    oneLiner:
      'Na prática de sistemas distribuídos, assuma entrega "At-Least-Once" (pelo menos uma vez) e projete todo consumidor para ser Idempotente, garantindo que reprocessar a mesma mensagem não cause efeito duplicado.',
    analogyTitle: 'Botão de Elevador vs. Botão de Transferência PIX',
    analogyText:
      'Apertar o botão do 5º andar do elevador 10 vezes tem o exato mesmo efeito de apertar 1 vez — isso é IDEMPOTÊNCIA. Já transferir R$ 100 sem chave de idempotência faz você perder R$ 1.000 se a rede piscar e o app tentar de novo. Em sistemas distribuídos, a rede VAI piscar.',
    whyItMatters:
      'Se um worker cobra o cartão do cliente, mas cai 1 milissegundo antes de enviar o ACK para a fila, o broker vai entregar a mesma mensagem para outro worker. Sem chave de idempotência, o cliente é cobrado duas vezes. Além disso, sem DLQ, uma única mensagem corrompida (Poison Pill) trava todos os workers em loop infinito.',
    keyPoints: [
      'At-Most-Once (no máximo 1x): fogo-e-esquece; rápido, mas pode perder mensagem (ex: métricas não críticas, Redis Pub/Sub).',
      'At-Least-Once (pelo menos 1x): o padrão de produção (SQS, RabbitMQ, Kafka); nunca perde, mas PODE entregar duplicado em falhas de rede.',
      'Exactly-Once (exatamente 1x): impossível de forma pura ponta-a-ponta na rede (Teorema dos Dois Generais) — na prática, alcançado com At-Least-Once + Consumer Idempotente.',
      'Exponential Backoff + Jitter: espere 1s, 2s, 4s, 8s + atraso aleatório (jitter) para evitar que 10.000 workers derrubem o banco tentando ao mesmo tempo (Thundering Herd).',
      'Transactional Outbox Pattern: salve o dado de negócio e o evento na mesma transação SQL (tabela outbox); um relay publica na fila depois. Evita salvar o pedido e perder o evento se o broker estiver fora.'
    ],
    diagramSvg: `<svg viewBox="0 0 760 190" role="img" aria-label="Fluxo de idempotência com chave única e política de retry com exponential backoff até DLQ" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="rel-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0a84ff"/>
    </marker>
    <marker id="rel-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#30d158"/>
    </marker>
    <marker id="rel-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ff453a"/>
    </marker>
  </defs>

  <rect x="18" y="64" width="136" height="58" rx="9" fill="rgba(10,132,255,0.14)" stroke="#0a84ff"/>
  <text x="86" y="88" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Evento Recebido</text>
  <text x="86" y="106" text-anchor="middle" fill="#0a84ff" font-size="9.5" font-family="monospace">event_id: evt_77</text>

  <line x1="154" y1="93" x2="206" y2="93" stroke="#0a84ff" stroke-width="2" marker-end="url(#rel-arr)"/>

  <!-- Idempotency Check -->
  <rect x="212" y="52" width="184" height="82" rx="10" fill="rgba(255,159,10,0.14)" stroke="#ff9f0a" stroke-width="1.6"/>
  <text x="304" y="76" text-anchor="middle" fill="#ff9f0a" font-size="11" font-weight="700">Checagem Idempotente</text>
  <text x="304" y="96" text-anchor="middle" fill="currentColor" font-size="9.5">evt_77 já existe em</text>
  <text x="304" y="112" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="monospace">processed_events / Redis?</text>

  <!-- Branch SIM -->
  <path d="M 396 74 L 478 44" fill="none" stroke="#30d158" stroke-width="2" marker-end="url(#rel-arr-g)"/>
  <text x="432" y="49" text-anchor="middle" fill="#30d158" font-size="9.5" font-weight="700">SIM (duplicado)</text>
  <rect x="484" y="18" width="256" height="52" rx="9" fill="rgba(48,209,88,0.14)" stroke="#30d158"/>
  <text x="612" y="40" text-anchor="middle" fill="#30d158" font-size="11" font-weight="700">Ignora &amp; Retorna ACK</text>
  <text x="612" y="57" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="9.5">Zero cobrança ou e-mail duplicado!</text>

  <!-- Branch NÃO -->
  <path d="M 396 112 L 478 142" fill="none" stroke="#0a84ff" stroke-width="2" marker-end="url(#rel-arr)"/>
  <text x="432" y="142" text-anchor="middle" fill="#0a84ff" font-size="9.5" font-weight="700">NÃO (inédito)</text>
  <rect x="484" y="112" width="256" height="62" rx="9" fill="rgba(191,90,242,0.14)" stroke="#bf5af2"/>
  <text x="612" y="135" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Executa + Grava evt_77 (UNIQUE)</text>
  <text x="612" y="153" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="9.5">Na mesma transação SQL → envia ACK</text>
</svg>`,
    diagramCaption:
      'Idempotência garante segurança sob entrega At-Least-Once: gravar o event_id com constraint UNIQUE bloqueia duplicatas mesmo em concorrência.',
    snippets: [
      {
        label: 'Consumidor Idempotente + Backoff com Jitter em TypeScript',
        language: 'TypeScript',
        code: `// 1. Cálculo de Exponential Backoff + Full Jitter (evita Thundering Herd)
export function computeBackoffMs(attempt: number, baseMs = 500, capMs = 30_000): number {
  const exponential = Math.min(capMs, baseMs * 2 ** attempt);
  return Math.floor(Math.random() * exponential);
}

// 2. Processador Idempotente usando chave única no banco ou Redis SET NX
export async function processPaymentEvent(event: { readonly eventId: string; readonly orderId: string }) {
  const acquired = await redis.set(\`processed:\${event.eventId}\`, '1', 'EX', 86_400, 'NX');
  if (!acquired) {
    // Evento já processado anteriormente — apenas confirma ACK com segurança
    return { status: 'duplicate_ignored' } as const;
  }

  await billingService.capturePayment(event.orderId);
  return { status: 'processed' } as const;
}`,
        explanation:
          'O comando Redis SET ... NX (Set if Not Exists) ou uma tabela SQL com UNIQUE(event_id) impede que entregas repetidas executem a regra de negócio duas vezes.'
      }
    ],
    commonTrap:
      'Fazer retry imediato infinito (`while (true)`) quando um serviço terceiro cai. Isso gera um ataque DDoS contra você mesmo (Retry Storm) e esgota todas as conexões do banco.',
    mnemonic:
      'Rede falha, mensagem duplica: At-Least-Once + Idempotência = sono tranquilo.',
    tags: ['idempotencia', 'dlq', 'dead letter queue', 'retry', 'backoff', 'jitter', 'outbox', 'at-least-once', 'exactly-once']
  },
  {
    id: 'hooks-internos',
    category: 'hooks',
    categoryLabel: 'Hooks',
    badge: '04 · Hooks',
    accent: 'info',
    title: 'Hooks: Pontos de Extensão Internos (Muito Além do React)',
    subtitle: 'Lifecycle Hooks, Git Hooks, ORM Hooks e a diferença crucial para Webhooks',
    oneLiner:
      'Um Hook ("gancho") é um ponto de extensão interno onde você acopla uma função sua para rodar automaticamente antes, durante ou depois de um evento dentro do MESMO processo ou ferramenta.',
    analogyTitle: 'Sensores em uma Linha de Montagem da Própria Fábrica',
    analogyText:
      'Imagine uma esteira de fábrica: antes de pintar o carro, um sensor aciona automaticamente o jato de limpeza (`beforePaint`); depois de secar, outro sensor registra a foto de qualidade (`afterPaint`). Tudo acontece dentro da mesma fábrica, sem precisar mandar carta pelos Correios para outra empresa.',
    whyItMatters:
      'A palavra "Hook" aparece em todo lugar na programação (React Hooks, Git Hooks, ORM Hooks, Fastify/Express Hooks, WordPress Hooks) e confunde muita gente com Webhooks. Entender que Hooks são extensões locais/in-process evita misturar lógica local com integrações de rede.',
    keyPoints: [
      'Lifecycle Hooks (ORM / Frameworks): ex. Prisma/Sequelize `beforeCreate` (hashear senha antes de salvar), Fastify `onRequest` / `preHandler` (autenticação e logging).',
      'Git Hooks: scripts dentro de `.git/hooks/` (gerenciados por Husky/Lefthook) como `pre-commit` (rodar lint/formatador antes do commit) e `pre-push` (rodar testes).',
      'React Hooks (`useState`, `useEffect`, `useMemo`): permitem "enganchar" estado e ciclo de vida em componentes funcionais — são hooks de UI, não de mensageria!',
      'Execução geralmente síncrona ou na mesma memória: se um Hook interno lançar exceção (ex: `pre-commit` falha), ele pode CANCELAR/ABORTAR a operação principal.'
    ],
    diagramSvg: `<svg viewBox="0 0 760 175" role="img" aria-label="Pipeline de execução com Lifecycle Hooks interceptando etapas internas antes e depois da ação principal" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="hk-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64d2ff"/>
    </marker>
  </defs>

  <rect x="16" y="16" width="728" height="142" rx="14" fill="rgba(100,210,255,0.05)" stroke="rgba(100,210,255,0.28)" stroke-dasharray="5 4"/>
  <text x="34" y="38" fill="#64d2ff" font-size="10.5" font-weight="700" font-family="monospace">MESMO PROCESSO / SISTEMA (In-Process)</text>

  <rect x="34" y="64" width="136" height="62" rx="9" fill="rgba(100,210,255,0.16)" stroke="#64d2ff"/>
  <text x="102" y="90" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Hook: beforeSave</text>
  <text x="102" y="108" text-anchor="middle" fill="#64d2ff" font-size="9.5">Valida / Hash senha</text>

  <line x1="170" y1="95" x2="222" y2="95" stroke="#64d2ff" stroke-width="2" marker-end="url(#hk-arr)"/>

  <rect x="228" y="56" width="176" height="78" rx="10" fill="rgba(10,132,255,0.18)" stroke="#0a84ff" stroke-width="1.6"/>
  <text x="316" y="88" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">Operação Principal</text>
  <text x="316" y="108" text-anchor="middle" fill="#0a84ff" font-size="9.5" font-family="monospace">INSERT INTO users</text>

  <line x1="404" y1="95" x2="456" y2="95" stroke="#64d2ff" stroke-width="2" marker-end="url(#hk-arr)"/>

  <rect x="462" y="64" width="144" height="62" rx="9" fill="rgba(48,209,88,0.16)" stroke="#30d158"/>
  <text x="534" y="90" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Hook: afterSave</text>
  <text x="534" y="108" text-anchor="middle" fill="#30d158" font-size="9.5">Audit log / Enfileira</text>

  <line x1="606" y1="95" x2="646" y2="95" stroke="#64d2ff" stroke-width="2" marker-end="url(#hk-arr)"/>

  <rect x="650" y="70" width="76" height="50" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)"/>
  <text x="688" y="99" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">Retorno</text>
</svg>`,
    diagramCaption:
      'Hooks rodam dentro do mesmo sistema e podem transformar dados ou bloquear a operação principal (ex: validação ou lint no pre-commit).',
    snippets: [
      {
        label: 'Pipeline extensível com Lifecycle Hooks tipados (Imutável)',
        language: 'TypeScript',
        code: `type BeforeSaveHook<T> = (entity: Readonly<T>) => Promise<Readonly<T>>;
type AfterSaveHook<T> = (entity: Readonly<T>) => Promise<void>;

export function createEntityPipeline<T>(hooks: {
  readonly beforeSave: readonly BeforeSaveHook<T>[];
  readonly afterSave: readonly AfterSaveHook<T>[];
}) {
  return async (initial: Readonly<T>, persist: (item: Readonly<T>) => Promise<Readonly<T>>) => {
    let current = initial;
    for (const hook of hooks.beforeSave) {
      current = await hook(current); // pode transformar ou lançar erro para abortar
    }
    const saved = await persist(current);
    for (const hook of hooks.afterSave) {
      await hook(saved); // ex: publicar evento na fila assíncrona!
    }
    return saved;
  };
}`,
        explanation:
          'Um uso super comum em arquitetura limpa: um Hook `afterSave` leve dispara uma mensagem para a fila assíncrona em vez de fazer chamadas HTTP lentas ali dentro.'
      }
    ],
    commonTrap:
      'Colocar chamadas externas lentas (ex: enviar e-mail ou chamar API de terceiros) diretamente dentro de um Hook de ORM (`afterCreate`) dentro da transação do banco — isso segura o lock do banco e derruba a performance.',
    mnemonic:
      'Hook é gancho DENTRO de casa (mesmo processo); Webhook é campainha PELA WEB (entre sistemas).',
    tags: ['hook', 'hooks', 'lifecycle', 'git hooks', 'orm hooks', 'react hooks', 'in-process', 'middleware']
  },
  {
    id: 'webhooks-callbacks-http',
    category: 'webhooks',
    categoryLabel: 'Webhooks',
    badge: '05 · Webhooks',
    accent: 'success',
    title: 'Webhooks: A "API Reversa" entre Sistemas na Web',
    subtitle: 'HTTP Push em tempo real, segurança HMAC-SHA256 e o Padrão Ouro com Fila Assíncrona',
    oneLiner:
      'Um Webhook é uma notificação HTTP (geralmente POST com JSON) disparada automaticamente por um sistema externo para uma URL do seu servidor no instante em que um evento acontece.',
    analogyTitle: 'Campainha de Entrega vs. Olhar pela Janela a Cada 5 Minutos',
    analogyText:
      'Fazer Polling (consultar a API do Stripe a cada 10 segundos perguntando "o PIX já caiu?") é ficar abrindo a janela a cada minuto esperando o entregador. Webhook é dar o seu endereço para o entregador tocar a campainha (POST na sua URL) exatamente quando a encomenda chegar.',
    whyItMatters:
      'Praticamente toda integração moderna em sistemas distribuídos usa Webhooks: Stripe/Mercado Pago (pagamento aprovado), GitHub (novo Push/PR disparando CI), WhatsApp/Twilio (mensagem recebida), Clerk/Auth0 (usuário criado). Sem proteger e desacoplar webhooks, você abre brechas graves de segurança e perde eventos em picos.',
    keyPoints: [
      'Regra de Ouro #1 (Segurança): NUNCA confie no body de um webhook sem verificar a assinatura criptográfica HMAC-SHA256 no header usando o segredo compartilhado + `timingSafeEqual` + checagem de timestamp (evita falsificação e Replay Attack).',
      'Regra de Ouro #2 (Webhook + Fila): Seu endpoint de webhook deve fazer APENAS 3 coisas rápidas (< 200ms): validar assinatura HMAC → gravar/enfileirar na fila assíncrona → responder `200 OK`. Nunca processe trabalho pesado antes de responder!',
      'Timeouts e Retries do Provedor: Stripe, GitHub e similares esperam resposta em poucos segundos (ex: 5s–10s). Se você demorar, eles consideram falha e reenviam o mesmo webhook várias vezes.',
      'Idempotência obrigatória: sempre deduplicar pelo `event.id` enviado pelo provedor, pois reenvios automáticos (e até entregas fora de ordem) são garantidos de acontecer.'
    ],
    diagramSvg: `<svg viewBox="0 0 760 210" role="img" aria-label="Arquitetura de produção para Webhooks: Provedor envia POST assinado, API valida HMAC, enfileira e responde 200 OK imediato, Worker processa" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="wh-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#30d158"/>
    </marker>
    <marker id="wh-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0a84ff"/>
    </marker>
    <marker id="wh-arr-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#bf5af2"/>
    </marker>
  </defs>

  <!-- External Provider -->
  <rect x="16" y="42" width="144" height="74" rx="10" fill="rgba(48,209,88,0.14)" stroke="#30d158" stroke-width="1.5"/>
  <text x="88" y="68" text-anchor="middle" fill="#30d158" font-size="11" font-weight="700">Provedor Externo</text>
  <text x="88" y="86" text-anchor="middle" fill="currentColor" font-size="9.5">Stripe / GitHub / PIX</text>
  <text x="88" y="103" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="8.5" font-family="monospace">payment.succeeded</text>

  <!-- POST Arrow -->
  <line x1="160" y1="64" x2="248" y2="64" stroke="#30d158" stroke-width="2" marker-end="url(#wh-arr-g)"/>
  <text x="204" y="55" text-anchor="middle" fill="#30d158" font-size="9" font-weight="700" font-family="monospace">POST + HMAC</text>

  <!-- 200 OK Fast Reply -->
  <line x1="250" y1="98" x2="164" y2="98" stroke="#0a84ff" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#wh-arr-b)"/>
  <text x="206" y="114" text-anchor="middle" fill="#0a84ff" font-size="9" font-weight="700" font-family="monospace">200 OK (~20ms)</text>

  <!-- Webhook Receiver -->
  <rect x="254" y="32" width="176" height="94" rx="10" fill="rgba(10,132,255,0.16)" stroke="#0a84ff" stroke-width="1.6"/>
  <text x="342" y="54" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">POST /webhooks</text>
  <text x="342" y="74" text-anchor="middle" fill="#30d158" font-size="9.5">1. Verifica HMAC-SHA256</text>
  <text x="342" y="92" text-anchor="middle" fill="#bf5af2" font-size="9.5">2. Enfileira payload bruto</text>
  <text x="342" y="110" text-anchor="middle" fill="#0a84ff" font-size="9.5">3. Responde 200 imediato</text>

  <!-- Queue -->
  <line x1="430" y1="79" x2="478" y2="79" stroke="#bf5af2" stroke-width="2" marker-end="url(#wh-arr-p)"/>
  <rect x="484" y="44" width="108" height="70" rx="10" fill="rgba(191,90,242,0.16)" stroke="#bf5af2"/>
  <text x="538" y="72" text-anchor="middle" fill="#bf5af2" font-size="11" font-weight="700">Fila</text>
  <text x="538" y="90" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="9">Redis / SQS</text>

  <!-- Worker -->
  <line x1="592" y1="79" x2="626" y2="79" stroke="#0a84ff" stroke-width="2" marker-end="url(#wh-arr-b)"/>
  <rect x="632" y="38" width="112" height="82" rx="10" fill="rgba(255,159,10,0.14)" stroke="#ff9f0a"/>
  <text x="688" y="64" text-anchor="middle" fill="#ff9f0a" font-size="11" font-weight="700">Worker</text>
  <text x="688" y="82" text-anchor="middle" fill="currentColor" font-size="9">Dedup event_id</text>
  <text x="688" y="98" text-anchor="middle" fill="currentColor" font-size="9">Libera acesso</text>
  <text x="688" y="112" text-anchor="middle" fill="currentColor" font-size="9">Envia recibo</text>

  <!-- Bottom note -->
  <rect x="16" y="148" width="728" height="44" rx="8" fill="rgba(255,69,58,0.09)" stroke="rgba(255,69,58,0.28)"/>
  <text x="380" y="167" text-anchor="middle" fill="#ff453a" font-size="10" font-weight="700">Se a assinatura HMAC falhar → responda 401 Unauthorized imediatamente (nunca enfileire tráfego não autenticado!)</text>
  <text x="380" y="183" text-anchor="middle" fill="currentColor" opacity="0.75" font-size="9.5">Dica: sempre calcule o HMAC sobre o RAW BODY (bytes brutos), antes de fazer JSON.parse().</text>
</svg>`,
    diagramCaption:
      'Padrão Ouro em produção: o endpoint de Webhook valida HMAC, coloca na fila assíncrona e devolve 200 OK na hora. O Worker processa com calma e idempotência.',
    snippets: [
      {
        label: 'Validação segura de Webhook (HMAC-SHA256 + Timing-Safe + Fila)',
        language: 'TypeScript',
        code: `import { createHmac, timingSafeEqual } from 'node:crypto';

export function verifyWebhookSignature(
  rawBody: string,
  signatureHeader: string,
  secret: string
): boolean {
  const expected = createHmac('sha256', secret).update(rawBody, 'utf8').digest('hex');
  const expectedBuf = Buffer.from(expected, 'utf8');
  const receivedBuf = Buffer.from(signatureHeader.replace(/^sha256=/, ''), 'utf8');

  if (expectedBuf.length !== receivedBuf.length) return false;
  // timingSafeEqual evita Timing Attacks que descobrem a assinatura byte a byte
  return timingSafeEqual(expectedBuf, receivedBuf);
}

// Controller do endpoint POST /webhooks/payments
export async function handlePaymentWebhook(rawBody: string, sig: string) {
  if (!verifyWebhookSignature(rawBody, sig, process.env.WEBHOOK_SECRET!)) {
    return { status: 401, body: 'Assinatura inválida' } as const;
  }

  const event = JSON.parse(rawBody) as { readonly id: string; readonly type: string };
  await webhookQueue.add(event.type, event, { jobId: event.id }); // jobId deduplica na fila!
  return { status: 200, body: { received: true } } as const;
}`,
        explanation:
          'Passar `jobId: event.id` no BullMQ (ou checar `processed_events` no banco) já adiciona uma camada natural de proteção contra reenvios duplicados do provedor.'
      }
    ],
    commonTrap:
      'Processar o banco, gerar PDF e chamar APIs externas ANTES de responder o HTTP 200 do webhook. O provedor toma timeout, acha que falhou e dispara 5 retries em cima da sua API — gerando compras/e-mails duplicados.',
    mnemonic:
      'Webhook de produção segue o mantra V-E-R: Valida HMAC → Enfileira → Responde 200.',
    tags: ['webhook', 'webhooks', 'hmac', 'sha256', 'stripe', 'github', 'polling', 'http push', 'security', '200 ok']
  },
  {
    id: 'topologias-fila-pubsub-stream',
    category: 'filas',
    categoryLabel: 'Filas Assíncronas',
    badge: '06 · Topologias',
    accent: 'primary',
    title: 'Fila (Point-to-Point) vs. Pub/Sub (Fan-out) vs. Event Streaming',
    subtitle: 'Os 3 grandes modelos de mensageria em Sistemas Distribuídos — saiba exatamente qual desenhar',
    oneLiner:
      'Na Fila cada mensagem vai para 1 worker executar uma tarefa; no Pub/Sub cada evento é copiado para N assinantes diferentes; no Event Streaming os eventos ficam gravados em um log imutável com replay.',
    analogyTitle: 'Bilhete Único vs. Alto-Falante de Rádio vs. Gravação no YouTube',
    analogyText:
      'Fila é uma tarefa na caixa de entrada da equipe: um colega pega e resolve, os outros não precisam fazer. Pub/Sub é um alto-falante no prédio: quem estiver na sala na hora ouve o anúncio simultaneamente (Estoque, Financeiro e E-mail). Event Streaming (Kafka) é uma gravação no YouTube: qualquer serviço novo que entrar daqui a 3 dias pode dar play desde o minuto zero.',
    whyItMatters:
      'Escolher a topologia errada cria acoplamento escondido ou desperdício de infra. Usar fila simples quando 4 microserviços precisam reagir a `pedido.pago` obriga o serviço de pedidos a conhecer os 4 destinos; usar Pub/Sub puro sem persistência quando você precisa de histórico faz você perder eventos durante um deploy.',
    keyPoints: [
      'Point-to-Point (Queue): 1 mensagem → 1 consumidor. Ideal para comandos/tarefas ("gere este relatório", "envie este e-mail"). Ex: AWS SQS, BullMQ, RabbitMQ Queue.',
      'Pub/Sub (Fan-out): 1 evento → N consumidores independentes recebem uma cópia. Padrão clássico na nuvem: 1 tópico AWS SNS fan-out para várias filas AWS SQS (uma por microserviço).',
      'Event Streaming (Distributed Log): eventos são gravados em disco em ordem por partição e mantidos por dias/meses. Cada Consumer Group controla seu próprio ponteiro (offset) e pode reprocessar o passado. Ex: Apache Kafka, Redpanda, Redis Streams.',
      'Dica de ouro: na prática, sistemas maduros combinam padrões — ex: um evento no SNS (Pub/Sub) alimenta 3 filas SQS (Point-to-Point) para cada equipe escalar seus workers com isolamento.'
    ],
    diagramSvg: `<svg viewBox="0 0 760 225" role="img" aria-label="Comparação visual das três topologias: Fila Point-to-Point, Pub/Sub Fan-out e Event Streaming com Log e Offsets" xmlns="http://www.w3.org/2000/svg">
  <!-- Card 1: Queue -->
  <rect x="14" y="14" width="232" height="196" rx="12" fill="rgba(10,132,255,0.08)" stroke="rgba(10,132,255,0.35)"/>
  <text x="130" y="38" text-anchor="middle" fill="#0a84ff" font-size="11.5" font-weight="700">1. Fila (Point-to-Point)</text>
  <text x="130" y="54" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="9">1 msg → 1 único Worker</text>
  <rect x="42" y="72" width="176" height="28" rx="6" fill="rgba(10,132,255,0.18)" stroke="#0a84ff"/>
  <text x="130" y="90" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="monospace">[Job 1] [Job 2] [Job 3]</text>
  <line x1="92" y1="100" x2="74" y2="132" stroke="#0a84ff" stroke-width="1.8"/>
  <line x1="168" y1="100" x2="186" y2="132" stroke="#0a84ff" stroke-width="1.8" stroke-dasharray="3 3"/>
  <rect x="30" y="136" width="88" height="34" rx="7" fill="rgba(48,209,88,0.18)" stroke="#30d158"/>
  <text x="74" y="157" text-anchor="middle" fill="currentColor" font-size="9.5" font-weight="700">Worker 1 ✓</text>
  <rect x="142" y="136" width="88" height="34" rx="7" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)"/>
  <text x="186" y="157" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="9.5">Worker 2</text>
  <text x="130" y="194" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="9">SQS · BullMQ · RabbitMQ</text>

  <!-- Card 2: Pub/Sub -->
  <rect x="264" y="14" width="232" height="196" rx="12" fill="rgba(48,209,88,0.08)" stroke="rgba(48,209,88,0.35)"/>
  <text x="380" y="38" text-anchor="middle" fill="#30d158" font-size="11.5" font-weight="700">2. Pub/Sub (Fan-out)</text>
  <text x="380" y="54" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="9">1 evento → TODOS assinantes</text>
  <rect x="314" y="72" width="132" height="28" rx="14" fill="rgba(48,209,88,0.2)" stroke="#30d158"/>
  <text x="380" y="90" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="monospace">Topic: pedido.pago</text>
  <line x1="340" y1="100" x2="310" y2="132" stroke="#30d158" stroke-width="1.8"/>
  <line x1="380" y1="100" x2="380" y2="132" stroke="#30d158" stroke-width="1.8"/>
  <line x1="420" y1="100" x2="450" y2="132" stroke="#30d158" stroke-width="1.8"/>
  <rect x="276" y="136" width="64" height="34" rx="7" fill="rgba(48,209,88,0.16)" stroke="#30d158"/>
  <text x="308" y="157" text-anchor="middle" fill="currentColor" font-size="9">E-mail</text>
  <rect x="348" y="136" width="64" height="34" rx="7" fill="rgba(48,209,88,0.16)" stroke="#30d158"/>
  <text x="380" y="157" text-anchor="middle" fill="currentColor" font-size="9">Estoque</text>
  <rect x="420" y="136" width="64" height="34" rx="7" fill="rgba(48,209,88,0.16)" stroke="#30d158"/>
  <text x="452" y="157" text-anchor="middle" fill="currentColor" font-size="9">Nota</text>
  <text x="380" y="194" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="9">SNS+SQS · Redis Pub/Sub</text>

  <!-- Card 3: Event Streaming -->
  <rect x="514" y="14" width="232" height="196" rx="12" fill="rgba(191,90,242,0.08)" stroke="rgba(191,90,242,0.35)"/>
  <text x="630" y="38" text-anchor="middle" fill="#bf5af2" font-size="11.5" font-weight="700">3. Event Streaming (Log)</text>
  <text x="630" y="54" text-anchor="middle" fill="currentColor" opacity="0.65" font-size="9">Log imutável + Replay por offset</text>
  <rect x="530" y="72" width="44" height="28" rx="5" fill="rgba(191,90,242,0.22)" stroke="#bf5af2"/>
  <rect x="580" y="72" width="44" height="28" rx="5" fill="rgba(191,90,242,0.22)" stroke="#bf5af2"/>
  <rect x="630" y="72" width="44" height="28" rx="5" fill="rgba(191,90,242,0.22)" stroke="#bf5af2"/>
  <rect x="680" y="72" width="44" height="28" rx="5" fill="rgba(191,90,242,0.4)" stroke="#bf5af2"/>
  <text x="552" y="90" text-anchor="middle" fill="currentColor" font-size="9" font-family="monospace">off:0</text>
  <text x="602" y="90" text-anchor="middle" fill="currentColor" font-size="9" font-family="monospace">off:1</text>
  <text x="652" y="90" text-anchor="middle" fill="currentColor" font-size="9" font-family="monospace">off:2</text>
  <text x="702" y="90" text-anchor="middle" fill="currentColor" font-size="9" font-family="monospace">off:3</text>
  <text x="576" y="132" text-anchor="middle" fill="#ff9f0a" font-size="9" font-family="monospace">▲ Grupo BI (off:1)</text>
  <text x="676" y="156" text-anchor="middle" fill="#30d158" font-size="9" font-family="monospace">▲ Grupo Fraude (off:3)</text>
  <text x="630" y="194" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="9">Kafka · Redpanda · Redis Streams</text>
</svg>`,
    diagramCaption:
      'Escolha a topologia antes da ferramenta: trabalho exclusivo (Fila), notificação para múltiplos serviços (Pub/Sub) ou log histórico com replay (Streaming).',
    snippets: [
      {
        label: 'Padrão Fan-Out Durável (1 Tópico → N Filas Isoladas)',
        language: 'TypeScript',
        code: `// Produtor publica 1 único fato de domínio sem saber quem está ouvindo
interface OrderPaidEvent {
  readonly eventId: string;
  readonly eventType: 'order.paid';
  readonly orderId: string;
  readonly amountCents: number;
  readonly occurredAt: string;
}

await eventBus.publish('orders.events', {
  eventId: crypto.randomUUID(),
  eventType: 'order.paid',
  orderId: 'ord_4091',
  amountCents: 19_900,
  occurredAt: new Date().toISOString()
} satisfies OrderPaidEvent);

// Infraestrutura (ex: AWS SNS -> 3 filas SQS) entrega cópia independente para:
// - fila-nf-eletronica
// - fila-email-confirmacao
// - fila-atualizar-estoque`,
        explanation:
          'Se o serviço de Nota Fiscal ficar fora do ar por 2 horas, apenas a fila dele acumula; E-mail e Estoque continuam funcionando normalmente.'
      }
    ],
    commonTrap:
      'Usar Redis Pub/Sub puro esperando comportamento de fila durável. No Redis Pub/Sub clássico, se não houver assinante conectado no milissegundo da publicação, a mensagem evapora para sempre.',
    mnemonic:
      'Fila divide trabalho, Pub/Sub espalha notícia, Stream grava a história.',
    tags: ['pubsub', 'fan-out', 'point-to-point', 'streaming', 'kafka', 'sns', 'sqs', 'redis streams', 'topologia']
  }
] as const;

export const ASYNC_PRODUCTS_DATA: readonly AsyncProductItem[] = [
  {
    id: 'redis',
    rank: '01',
    name: 'Redis (Lists, BullMQ, Pub/Sub & Streams)',
    tagline: 'O canivete suíço em memória RAM: cache, rate limit, locks distribuídos e filas ultrarrápidas',
    categoryBadge: 'In-Memory Store + Filas & Streams',
    accent: 'danger',
    isFeatured: true,
    whatItIs:
      'Redis (Remote Dictionary Server) é um banco de dados de estruturas de dados em memória (RAM) com latência sub-milissegundo. Ele NÃO nasceu apenas como fila — é famoso como cache, controle de sessões, rate limiting e locks distribuídos — mas possui primitivas nativas poderosíssimas usadas por milhões de sistemas para mensageria assíncrona.',
    howItWorks:
      'Por manter os dados na memória RAM (com persistência opcional em disco via RDB snapshots e AOF append-only log), o Redis entrega velocidade extrema. Mas atenção: existem 3 formas MUITO diferentes de fazer mensageria com Redis, e confundir as três é um erro clássico!',
    modesOrPrimitives: [
      {
        name: '1. Redis Lists / Sorted Sets + BullMQ ou Sidekiq (Filas de Jobs)',
        desc: 'O jeito mais popular em Node.js/TypeScript (BullMQ) e Ruby (Sidekiq). Usa comandos atômicos e Lua scripts no Redis para oferecer fila completa: retries, exponential backoff, jobs agendados (delay), prioridades, rate limit e concorrência.'
      },
      {
        name: '2. Redis Streams (XADD / XREADGROUP)',
        desc: 'Um log append-only estruturado com Consumer Groups, histórico persistido e ACK explícito (XACK). Funciona como um "mini-Kafka" super leve dentro do próprio Redis.'
      },
      {
        name: '3. Redis Pub/Sub (PUBLISH / SUBSCRIBE)',
        desc: 'Broadcast em tempo real "fogo-e-esquece" (At-Most-Once). NÃO guarda mensagens se o consumidor estiver offline! Excelente para sincronizar WebSockets entre múltiplas instâncias de servidor, péssimo para jobs financeiros.'
      }
    ],
    whenToUse: [
      'Você já usa Redis no stack e precisa de filas de background (e-mails, PDFs, webhooks, thumbnails, cron jobs) com BullMQ / Sidekiq / Celery.',
      'Precisa de latência baixíssima (< 1ms), jobs com atraso (delay), agendamento recorrente ou rate limiting por fila.',
      'Sincronização em tempo real entre instâncias de API (ex: Socket.IO Redis Adapter com Pub/Sub).',
      'Times enxutos e startups que querem simplicidade operacional sem subir um cluster Kafka ou RabbitMQ.'
    ],
    whenToAvoid: [
      'Retenção massiva de terabytes de eventos por semanas/meses (memória RAM é muito mais cara que disco — use Kafka).',
      'Requisitos bancários de durabilidade zero-perda sem replicação estrita (se o Redis reiniciar entre snapshots RDB/AOF, últimos milissegundos podem se perder).',
      'Roteamento complexo baseado em regras/headers entre dezenas de microserviços heterogêneos (RabbitMQ brilha mais aqui).'
    ],
    usedBy: ['GitHub', 'Stripe', 'Twitter/X', 'Stack Overflow', 'Shopify', 'Vercel'],
    codeLabel: 'Redis Streams (XADD + Consumer Group) & BullMQ',
    codeExample: `// Redis Streams: log persistido com Consumer Group + ACK
await redis.xadd('stream:webhooks', '*', 'eventId', 'evt_101', 'type', 'invoice.paid');

// Worker lê mensagens pendentes do grupo e confirma com XACK
const entries = await redis.xreadgroup(
  'GROUP', 'billing-workers', 'worker-1',
  'COUNT', 10, 'BLOCK', 5000,
  'STREAMS', 'stream:webhooks', '>'
);
// Após processar com sucesso:
await redis.xack('stream:webhooks', 'billing-workers', messageId);`,
    decisionRule: 'Use Redis + BullMQ como 1ª escolha pragmática para filas de jobs em apps web/Node/TS; use Redis Streams se precisar de log leve com Consumer Groups.'
  },
  {
    id: 'rabbitmq',
    rank: '02',
    name: 'RabbitMQ',
    tagline: 'O Message Broker clássico (AMQP): roteamento inteligente, ACKs granulares e confiabilidade sólida',
    categoryBadge: 'Message Broker (AMQP)',
    accent: 'warning',
    whatItIs:
      'RabbitMQ é um Message Broker dedicado de código aberto baseado no protocolo AMQP (e compatível com MQTT/STOMP). Diferente do Redis, foi projetado desde o dia 1 exclusivamente para rotear, armazenar em disco e entregar mensagens com alta confiabilidade entre serviços.',
    howItWorks:
      'Produtores nunca publicam direto na fila: eles enviam mensagens para uma Exchange (central de correios), que decide para qual(is) fila(s) rotear usando regras (Direct, Topic com wildcards como `order.*.br`, Fanout ou Headers). Após o consumer confirmar com ACK, a mensagem é removida da fila.',
    modesOrPrimitives: [
      {
        name: 'Exchanges (Direct, Topic, Fanout, Headers)',
        desc: 'Desacoplamento total de roteamento: mude quais serviços recebem quais eventos sem tocar no código do produtor.'
      },
      {
        name: 'Dead Letter Exchanges (DLX) & Quorum Queues',
        desc: 'Mensagens rejeitadas ou expiradas vão automaticamente para filas de erro (DLQ); Quorum Queues usam consenso Raft para alta disponibilidade.'
      }
    ],
    whenToUse: [
      'Arquitetura de microserviços com roteamento sofisticado (ex: encaminhar pedidos por região, prioridade ou tipo de evento).',
      'Filas de tarefas tradicionais onde cada mensagem deve ser removida assim que processada com ACK individual.',
      'Ambientes híbridos/on-premise ou multi-cloud onde você não quer ficar preso à AWS/GCP.',
      'Workloads de milhares a dezenas de milhares de mensagens/segundo com garantia forte em disco.'
    ],
    whenToAvoid: [
      'Você precisa de replay histórico ("reprocessar todos os eventos dos últimos 30 dias") — RabbitMQ apaga mensagens após ACK (prefira Kafka).',
      'Você quer zero servidores para gerenciar/monitorar (na AWS, SQS/SNS exige muito menos operação).',
      'Streams de dados massivos (centenas de MB/s de telemetria contínua).'
    ],
    usedBy: ['Mercado Livre', 'Bloomberg', 'Reddit', 'iFood', 'WhatsApp (ecossistema Erlang)'],
    codeLabel: 'Roteamento por Topic Exchange no RabbitMQ (amqplib)',
    codeExample: `await channel.assertExchange('domain.events', 'topic', { durable: true });

// Publica com routing key estruturada:
channel.publish(
  'domain.events',
  'payment.approved.pix',
  Buffer.from(JSON.stringify({ orderId: 'ord_55' })),
  { persistent: true } // salva em disco
);

// Fila fiscal escuta "payment.approved.#", fila PIX escuta "*.approved.pix"`,
    decisionRule: 'Use RabbitMQ quando precisar de broker dedicado com roteamento rico (Exchanges), filas de prioridade e controle fino de ACK/DLX.'
  },
  {
    id: 'kafka',
    rank: '03',
    name: 'Apache Kafka (e Redpanda)',
    tagline: 'Event Streaming distribuído em disco: log imutável, replay temporal e escala massiva',
    categoryBadge: 'Distributed Event Streaming',
    accent: 'purple',
    whatItIs:
      'Apache Kafka não é uma fila comum — é uma plataforma distribuída de Event Streaming baseada em um Commit Log imutável, particionado e gravado sequencialmente em disco. Redpanda oferece a mesma API Kafka escrita em C++ com operação mais simples.',
    howItWorks:
      'Mensagens são adicionadas ao final de partições de um Tópico e NÃO são apagadas quando lidas! Elas ficam retidas por tempo (ex: 7 dias, 30 dias ou eternamente em compacted topics). Cada Consumer Group mantém seu próprio ponteiro (offset), permitindo múltiplos times lerem o mesmo histórico de forma independente.',
    modesOrPrimitives: [
      {
        name: 'Partições & Ordering Key',
        desc: 'Ordem é garantida DENTRO de cada partição. Usando `userId` ou `orderId` como chave, todos os eventos daquele pedido caem na mesma partição em ordem exata.'
      },
      {
        name: 'Consumer Groups & Replay de Offset',
        desc: 'Um novo serviço de Anti-Fraude ou Data Warehouse pode subir hoje e voltar o offset para ler os últimos 14 dias de eventos.'
      }
    ],
    whenToUse: [
      'Altíssimo volume (dezenas de milhares a milhões de eventos/segundo): telemetria, cliques, logs, transações financeiras.',
      'Múltiplos sistemas independentes precisam consumir o mesmo fluxo de eventos em velocidades diferentes (BI, ML, Fraude, Auditoria).',
      'Event Sourcing, Change Data Capture (CDC com Debezium) e necessidade real de reprocessar eventos antigos (Replay).'
    ],
    whenToAvoid: [
      'Filas simples de background jobs com agendamento/delay por item (Kafka não tem "atrasar só este job por 17 minutos" nativamente).',
      'Startup pequena ou projeto com baixo tráfego — gerenciar cluster Kafka (brokers, partições, rebalanceamento) é overengineering caro se você não usar Managed Kafka.'
    ],
    usedBy: ['LinkedIn (criador)', 'Netflix', 'Uber', 'Nubank', 'Airbnb', 'Spotify'],
    codeLabel: 'Publicação particionada por chave no Kafka (KafkaJS)',
    codeExample: `await producer.send({
  topic: 'payments.ledger',
  messages: [
    {
      // Mesma key garante ordem estrita para todos os eventos deste pedido!
      key: orderId,
      value: JSON.stringify({ eventId: 'evt_900', status: 'CAPTURED', amountCents: 4990 })
    }
  ]
});`,
    decisionRule: 'Use Kafka quando eventos forem o "sistema nervoso central" da empresa, com alto volume, múltiplos consumidores independentes ou necessidade de replay histórico.'
  },
  {
    id: 'aws-sqs-sns',
    rank: '04',
    name: 'Amazon SQS & SNS (e Cloud Pub/Sub / Azure Service Bus)',
    tagline: 'Mensageria 100% gerenciada (Serverless): escale do zero a milhões sem manter nenhum servidor',
    categoryBadge: 'Cloud Managed / Serverless',
    accent: 'primary',
    whatItIs:
      'SQS (Simple Queue Service) é o serviço de fila gerenciada da AWS, e SNS (Simple Notification Service) é o serviço de Pub/Sub. Juntos (e seus irmãos Google Cloud Pub/Sub e Azure Service Bus), eliminam completamente a dor de instalar, atualizar e escalar brokers.',
    howItWorks:
      'Você cria uma fila com uma linha de infraestrutura (Terraform/CDK) e paga apenas por milhão de requisições (cêntimos de dólar). O padrão ouro na AWS é publicar em um Tópico SNS e assinar várias filas SQS nele (SNS → SQS Fan-out), conectando Workers ECS/Kubernetes ou AWS Lambda.',
    modesOrPrimitives: [
      {
        name: 'SQS Standard vs. SQS FIFO',
        desc: 'Standard oferece throughput praticamente ilimitado com At-Least-Once (pode vir fora de ordem). FIFO garante ordem exata e deduplicação de 5 minutos (ideal para lançamentos contábeis).'
      },
      {
        name: 'Visibility Timeout + Redrive Policy (DLQ nativa)',
        desc: 'Configuração em 2 cliques para mover mensagens com falha após N tentativas para uma Dead Letter Queue e disparar alarme no CloudWatch.'
      }
    ],
    whenToUse: [
      'Sua aplicação já roda na AWS (ou GCP/Azure) e você quer foco total no produto com ZERO manutenção de infra de fila.',
      'Integração nativa com Serverless (AWS Lambda consome lotes do SQS e escala automaticamente).',
      'Padrão Fan-out durável (SNS → múltiplas filas SQS) com filtros de atributos sem código extra.'
    ],
    whenToAvoid: [
      'Latência ultra-baixa sub-milissegundo (chamadas HTTPS para SQS ficam na casa de 10ms–40ms).',
      'Necessidade de replay histórico de semanas (SQS apaga após consumo; retenção máx. 14 dias antes de consumir).',
      'Projetos que exigem portabilidade total fora de cloud providers (lock-in de API).'
    ],
    usedBy: ['Amazon', 'Netflix', 'Slack', 'Figma', 'Empresas AWS-first em geral'],
    codeLabel: 'Envio para Amazon SQS com SDK v3 (@aws-sdk/client-sqs)',
    codeExample: `import { SQSClient, SendMessageCommand } from '@aws-sdk/client-sqs';

const sqs = new SQSClient({ region: 'us-east-1' });

await sqs.send(
  new SendMessageCommand({
    QueueUrl: process.env.WEBHOOK_QUEUE_URL,
    MessageBody: JSON.stringify({ eventId: 'evt_55', provider: 'stripe' }),
    // Em filas .fifo, MessageDeduplicationId bloqueia duplicatas automaticamente:
    MessageGroupId: 'stripe-webhooks',
    MessageDeduplicationId: 'evt_55'
  })
);`,
    decisionRule: 'Se já está na AWS/GCP/Azure e quer paz operacional máxima, SQS+SNS (ou Cloud Pub/Sub) quase sempre vence de manter um broker próprio.'
  },
  {
    id: 'nats',
    rank: '05',
    name: 'NATS & NATS JetStream',
    tagline: 'Mensageria cloud-native ultraleve em Go: microssegundos de latência e binário único',
    categoryBadge: 'Cloud-Native Messaging',
    accent: 'info',
    whatItIs:
      'NATS é um sistema de mensageria leve, escrito em Go, projetado para arquiteturas distribuídas modernas, Kubernetes, IoT e Edge Computing. Com o módulo JetStream embutido, adiciona persistência, streams, replay e filas duráveis.',
    howItWorks:
      'Roda como um binário minúsculo (~20 MB de RAM) com suporte nativo a Pub/Sub por subjects hierárquicos (`sensors.sp.*.temp`), Request-Reply síncrono distribuído, Queue Groups e JetStream (persistência com Raft).',
    modesOrPrimitives: [
      {
        name: 'Core NATS (Ultra-baixa latência)',
        desc: 'Entrega em microssegundos (At-Most-Once) com comunicação Pub/Sub e Request-Reply entre microserviços.'
      },
      {
        name: 'JetStream (Persistência & Streams)',
        desc: 'Transforma subjects em streams persistentes com ACK, replay, Key-Value store e Object Store integrados.'
      }
    ],
    whenToUse: [
      'Comunicação interna entre microserviços em Go/Rust/Node no Kubernetes com latência mínima.',
      'IoT, telemetria em Edge, clusters multi-região (Superclusters / Leaf Nodes) com footprint mínimo de memória.'
    ],
    whenToAvoid: [
      'Ecossistema corporativo que já padronizou em Kafka/Confluent ou AWS SQS e precisa de conectores prontos (Debezium/Kafka Connect).'
    ],
    usedBy: ['Cloudflare', 'Rivian', 'Mastercard', 'Siemens', 'Synadia'],
    codeLabel: 'Publicação e consumo JetStream (nats.js)',
    codeExample: `const js = nc.jetstream();
// Publica com garantia de persistência no stream
await js.publish('orders.created', sc.encode(JSON.stringify({ orderId: 'ord_88' })));

// Consumer durável confirma cada mensagem processada
const consumer = await js.consumers.get('ORDERS', 'billing-worker');
for await (const msg of await consumer.consume()) {
  await handleOrder(msg.json());
  msg.ack();
}`,
    decisionRule: 'Excelente escolha moderna quando você quer performance extrema e operação muito mais leve que Kafka ou RabbitMQ.'
  },
  {
    id: 'webhook-workflow-platforms',
    rank: '06',
    name: 'Plataformas de Webhooks & Durable Execution (Svix, Hookdeck, Temporal, Inngest)',
    tagline: 'A nova geração: pare de reinventar retries de webhooks e workflows distribuídos do zero',
    categoryBadge: 'Webhooks-as-a-Service & Workflows',
    accent: 'success',
    whatItIs:
      'Construir um sistema de *envio* de webhooks confiável (assinatura HMAC, rotação de chaves, retries exponenciais, circuit breaker por cliente, logs) ou workflows longos que duram dias é notoriamente difícil. Ferramentas especializadas abstraem essa camada inteira.',
    howItWorks:
      'Svix e Hookdeck atuam como gateway dedicado para enviar/receber webhooks com filas, rate limits e replay em 1 clique. Já Temporal, Inngest e Trigger.dev oferecem "Durable Execution": você escreve código assíncrono normal (`step.run`, `step.sleep("7 days")`) e a plataforma persiste o estado de cada passo para sobreviver a quedas.',
    modesOrPrimitives: [
      {
        name: 'Svix / Hookdeck (Infra de Webhooks)',
        desc: 'Svix: para SaaS que precisa ENVIAR webhooks aos clientes com portal pronto. Hookdeck: gateway na frente da sua API para RECEBER webhooks sem perder picos.'
      },
      {
        name: 'Temporal / Inngest / Trigger.dev (Durable Workflows)',
        desc: 'Orquestração de processos multi-etapas (ex: onboarding de 14 dias, sagas de pagamento, pipelines de IA) com retries por etapa e observabilidade nativa.'
      }
    ],
    whenToUse: [
      'Seu produto SaaS precisa oferecer webhooks confiáveis para clientes integrarem sem gastar 3 meses construindo a infra.',
      'Você tem fluxos complexos com várias etapas, esperas longas (horas/dias) e compensações (Saga Pattern) onde encadear 8 filas viraria um espaguete.'
    ],
    whenToAvoid: [
      'Uma fila simples de 1 etapa (ex: gerar thumbnail ou mandar 1 e-mail) — BullMQ ou SQS resolve de forma mais simples e barata.'
    ],
    usedBy: ['Netflix (Temporal)', 'Stripe', 'Snap', 'Vercel (ecossistema Inngest/Trigger)', 'Clerk (Svix)'],
    codeLabel: 'Workflow Durável com Etapas Retentáveis (estilo Inngest / Trigger)',
    codeExample: `// Cada step é persistido: se o passo 2 falhar, retenta só o passo 2 sem repetir o passo 1!
export const onboardingFlow = createWorkflow('user.signup', async ({ event, step }) => {
  await step.run('send-welcome-email', () => mailer.sendWelcome(event.data.email));
  await step.sleep('wait-3-days', '3d'); // não segura nenhuma thread/RAM!
  await step.run('send-tips-email', () => mailer.sendTips(event.data.email));
});`,
    decisionRule: 'Quando você perceber que está criando "fila que dispara fila que dispara fila" ou construindo um motor de envio de webhooks do zero, considere Svix/Hookdeck ou Temporal/Inngest.'
  }
] as const;

export const PRODUCT_COMPARISON_ROWS: readonly ProductComparisonRow[] = [
  {
    product: 'Redis Pub/Sub',
    model: 'Pub/Sub (Broadcast)',
    persistence: 'Nenhuma (RAM volátil)',
    replay: 'Não',
    opsComplexity: 'Baixa',
    bestFor: 'Chat, notificações efêmeras, sincronizar WebSockets'
  },
  {
    product: 'Redis + BullMQ',
    model: 'Fila de Jobs (Lists/ZSet)',
    persistence: 'RAM + AOF/RDB',
    replay: 'Re-enfileirar falhos',
    opsComplexity: 'Baixa',
    bestFor: 'Background jobs em Node/TS, retries, delays, cron, webhooks'
  },
  {
    product: 'Redis Streams',
    model: 'Event Log (Consumer Groups)',
    persistence: 'RAM + AOF/RDB',
    replay: 'Sim (limitado à RAM)',
    opsComplexity: 'Baixa',
    bestFor: 'Mini-Kafka leve quando Redis já existe no projeto'
  },
  {
    product: 'RabbitMQ',
    model: 'Broker AMQP (Exchanges/Queues)',
    persistence: 'Disco (durável)',
    replay: 'Não (remove após ACK)',
    opsComplexity: 'Média',
    bestFor: 'Roteamento complexo entre microserviços e filas corporativas'
  },
  {
    product: 'Apache Kafka',
    model: 'Distributed Commit Log',
    persistence: 'Disco (dias/meses)',
    replay: 'Sim (por offset)',
    opsComplexity: 'Alta',
    bestFor: 'Alto volume, Event Sourcing, CDC, BI/ML e múltiplos consumidores'
  },
  {
    product: 'AWS SQS + SNS',
    model: 'Fila + Pub/Sub Serverless',
    persistence: 'Disco gerenciado (até 14d)',
    replay: 'Via DLQ Redrive',
    opsComplexity: 'Zero (Managed)',
    bestFor: 'Apps na AWS com foco em produto, Lambda e Fan-out sem infra'
  }
] as const;

export const CONCEPT_COMPARISON_ROWS: readonly ConceptComparisonRow[] = [
  {
    mechanism: 'Hook (Interno)',
    badgeAccent: 'info',
    scope: 'Mesmo processo / ferramenta',
    direction: 'Callback interno síncrono ou async local',
    coupling: 'Alto (faz parte do ciclo de vida)',
    example: 'Git pre-commit, Prisma beforeCreate, React useEffect',
    whenToUse: 'Interceptar, validar ou estender um passo dentro do seu próprio código/ferramenta.'
  },
  {
    mechanism: 'Webhook',
    badgeAccent: 'success',
    scope: 'Entre sistemas distintos via Internet (HTTP)',
    direction: 'Push (Provedor → Seu Endpoint POST)',
    coupling: 'Baixo (contrato HTTP + assinatura HMAC)',
    example: 'Stripe avisando pagamento aprovado; GitHub disparando deploy',
    whenToUse: 'Reagir em tempo real a eventos originados em plataformas externas ou notificar clientes SaaS.'
  },
  {
    mechanism: 'Fila Assíncrona',
    badgeAccent: 'purple',
    scope: 'Entre serviços/workers da sua infraestrutura',
    direction: 'Producer → Broker → Consumer (Pull/Push)',
    coupling: 'Muito baixo (desacoplamento temporal e espacial)',
    example: 'BullMQ/Redis processando PDFs; SQS drenando webhooks recebidos',
    whenToUse: 'Absorver picos de carga, executar tarefas lentas em background e garantir retries com DLQ.'
  },
  {
    mechanism: 'Polling (HTTP)',
    badgeAccent: 'warning',
    scope: 'Cliente consultando servidor periodicamente',
    direction: 'Pull repetitivo (Cliente → Servidor a cada Xs)',
    coupling: 'Médio (desperdiça banda/CPU se nada mudou)',
    example: 'Frontend consultando GET /jobs/123 a cada 3s até status = done',
    whenToUse: 'Apenas quando o provedor não oferece Webhook/SSE ou em checagens simples de baixa frequência.'
  },
  {
    mechanism: 'WebSocket / SSE',
    badgeAccent: 'primary',
    scope: 'Conexão persistente Cliente (Browser) ↔ Servidor',
    direction: 'Bidirecional (WS) ou Unidirecional (SSE)',
    coupling: 'Conexão ativa contínua',
    example: 'Chat ao vivo, cotação de bolsa, streaming de tokens de IA',
    whenToUse: 'Atualizar a tela do usuário final em tempo real (não confundir com comunicação server-to-server de webhooks).'
  }
] as const;

export const ASYNC_QUIZ_DATA: readonly AsyncQuizQuestion[] = [
  {
    id: 'quiz-webhook-timeout',
    scenario:
      'Sua API recebe webhooks do Stripe (payment.succeeded). Hoje o endpoint gera a nota fiscal em PDF, envia 2 e-mails e atualiza um ERP lento antes de responder HTTP 200. Na Black Friday, o Stripe começou a dar timeout e vários clientes receberam 4 notas fiscais duplicadas.',
    question: 'Qual é a arquitetura padrão de produção para resolver esse problema de vez?',
    options: [
      {
        letter: 'A',
        label: 'Aumentar o timeout do servidor web para 120 segundos e pedir ao Stripe para esperar mais.',
        isCorrect: false
      },
      {
        letter: 'B',
        label: 'Validar assinatura HMAC, enfileirar o evento numa fila assíncrona (ex: Redis/BullMQ ou SQS) usando event.id para idempotência e responder 200 OK imediatamente.',
        isCorrect: true
      },
      {
        letter: 'C',
        label: 'Desligar os webhooks e fazer um loop de Polling consultando a API do Stripe a cada 500ms.',
        isCorrect: false
      },
      {
        letter: 'D',
        label: 'Usar Redis Pub/Sub no endpoint para avisar o ERP sem guardar a mensagem em lugar nenhum.',
        isCorrect: false
      }
    ],
    explanation:
      'Padrão V-E-R: Valide HMAC, Enfileire e Responda 200 OK em milissegundos. O Worker processa PDF/ERP fora do caminho crítico com controle de concorrência e deduplicação pelo event.id do Stripe.'
  },
  {
    id: 'quiz-redis-choice',
    scenario:
      'Uma startup Node.js/TypeScript já usa Redis para cache. Agora precisa enviar 50 mil e-mails transacionais por dia, com retry exponencial caso o provedor SMTP caia e opção de agendar lembretes para daqui a 24 horas.',
    question: 'Qual solução faz mais sentido técnico e operacional neste momento?',
    options: [
      {
        letter: 'A',
        label: 'Subir um cluster Apache Kafka com 3 brokers só para disparar os e-mails.',
        isCorrect: false
      },
      {
        letter: 'B',
        label: 'Usar Redis Pub/Sub puro (PUBLISH/SUBSCRIBE) porque é nativo do Redis.',
        isCorrect: false
      },
      {
        letter: 'C',
        label: 'Usar BullMQ sobre o Redis existente (ou AWS SQS se preferir serverless), aproveitando retries, backoff e delayed jobs nativos.',
        isCorrect: true
      },
      {
        letter: 'D',
        label: 'Usar um Git Hook pre-commit para disparar os e-mails.',
        isCorrect: false
      }
    ],
    explanation:
      'Redis Pub/Sub perderia e-mails se o worker reiniciasse, e Kafka seria overengineering (além de não ter delayed jobs por item). BullMQ sobre Redis resolve retries, delays e agendamento com simplicidade.'
  },
  {
    id: 'quiz-hook-vs-webhook',
    scenario:
      'Um desenvolvedor júnior pergunta na daily: "Preciso rodar o ESLint antes de cada commit e também preciso ser avisado pelo GitHub quando alguém abrir um Pull Request no repositório. Os dois são Webhooks?"',
    question: 'Qual explicação distingue corretamente os dois conceitos?',
    options: [
      {
        letter: 'A',
        label: 'Sim, ambos são Webhooks porque envolvem o Git.',
        isCorrect: false
      },
      {
        letter: 'B',
        label: 'Rodar ESLint antes do commit é um Git Hook (local, in-process na máquina); receber um POST do GitHub quando um PR abre é um Webhook (HTTP entre sistemas).',
        isCorrect: true
      },
      {
        letter: 'C',
        label: 'Os dois são Filas Assíncronas gerenciadas pelo Redis.',
        isCorrect: false
      },
      {
        letter: 'D',
        label: 'O contrário: ESLint local é Webhook e a notificação HTTP do GitHub é um Hook de ciclo de vida.',
        isCorrect: false
      }
    ],
    explanation:
      'Hook é um gancho interno dentro da própria ferramenta/processo (Git Hook `pre-commit`). Webhook é uma chamada HTTP disparada pela web de um sistema externo (GitHub) para a URL do seu servidor.'
  },
  {
    id: 'quiz-poison-pill',
    scenario:
      'Uma mensagem com JSON malformado ("Poison Pill") caiu na sua fila de processamento de pedidos. Toda vez que um worker pega a mensagem, lança exceção, não dá ACK, e a fila devolve a mesma mensagem segundos depois — consumindo 100% de CPU sem parar.',
    question: 'Qual mecanismo de sistemas distribuídos evita esse loop infinito sem perder a mensagem para análise?',
    options: [
      {
        letter: 'A',
        label: 'Limitar o número máximo de retries com Exponential Backoff e encaminhar a mensagem para uma Dead Letter Queue (DLQ) com alerta para investigação.',
        isCorrect: true
      },
      {
        letter: 'B',
        label: 'Escalar de 2 para 50 workers para tentar processar a mensagem mais rápido.',
        isCorrect: false
      },
      {
        letter: 'C',
        label: 'Desativar o ACK e deixar em modo At-Most-Once para ignorar todos os erros silenciosamente.',
        isCorrect: false
      },
      {
        letter: 'D',
        label: 'Reiniciar o servidor do Redis a cada 10 minutos.',
        isCorrect: false
      }
    ],
    explanation:
      'Escalar workers só multiplica o desperdício de CPU. A combinação de limite de tentativas + Exponential Backoff + Dead Letter Queue (DLQ) isola a Poison Pill e mantém a fila principal saudável.'
  },
  {
    id: 'quiz-when-kafka',
    scenario:
      'Um banco digital processa 80.000 transações por segundo. Os times de Anti-Fraude, Contabilidade, Notificações Push e Data Science (Machine Learning) precisam ler o mesmo fluxo de eventos em velocidades diferentes — e o time de ML frequentemente precisa reprocessar os últimos 15 dias de transações para treinar novos modelos.',
    question: 'Qual tecnologia foi projetada especificamente para esse cenário?',
    options: [
      {
        letter: 'A',
        label: 'Redis Pub/Sub clássico.',
        isCorrect: false
      },
      {
        letter: 'B',
        label: 'Apache Kafka (ou Redpanda), por oferecer log imutável particionado em disco, altíssimo throughput, múltiplos Consumer Groups e replay por offset.',
        isCorrect: true
      },
      {
        letter: 'C',
        label: 'Uma única fila RabbitMQ compartilhada entre os 4 times.',
        isCorrect: false
      },
      {
        letter: 'D',
        label: 'Chamar os 4 serviços via HTTP síncrono dentro da transação do cartão.',
        isCorrect: false
      }
    ],
    explanation:
      'Esse é o caso canônico de Event Streaming: alto volume + múltiplos consumidores independentes + retenção em disco com replay histórico de 15 dias. É exatamente onde o Kafka brilha.'
  },
  {
    id: 'quiz-webhook-security',
    scenario:
      'Você expôs `POST /api/webhooks/pix` na internet para receber confirmações de pagamento. Um atacante descobre a URL e envia um JSON falso dizendo `{ "status": "PAID", "orderId": "ord_999" }`.',
    question: 'Como garantir que apenas o provedor legítimo consiga acionar esse webhook?',
    options: [
      {
        letter: 'A',
        label: 'Esconder o nome da rota usando um endereço difícil como `/api/wh-secreto-98123`.',
        isCorrect: false
      },
      {
        letter: 'B',
        label: 'Validar a assinatura criptográfica HMAC-SHA256 no header usando o raw body + segredo compartilhado com comparação timing-safe, além de checar a janela de timestamp contra Replay Attack.',
        isCorrect: true
      },
      {
        letter: 'C',
        label: 'Apenas conferir se o header `User-Agent` contém o nome do banco.',
        isCorrect: false
      },
      {
        letter: 'D',
        label: 'Aceitar o JSON e conferir se o campo `status` é igual a `"PAID"`.',
        isCorrect: false
      }
    ],
    explanation:
      'Segurança por obscuridade (URL secreta) ou User-Agent é trivialmente falsificável. A defesa padrão da indústria é assinatura HMAC-SHA256 verificada em tempo constante sobre o payload bruto + proteção contra Replay via timestamp.'
  }
] as const;
