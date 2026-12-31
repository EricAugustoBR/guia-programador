/**
 * Controlador Interativo — Sistemas Distribuídos: Filas Assíncronas, Hooks, Webhooks & Produtos (Redis)
 * - Estado 100% imutável (readonly) conforme AGENTS.md
 * - Simulador ao vivo (Webhook → HMAC → Idempotência → Fila → Workers → ACK / Retry → DLQ)
 * - Busca instantânea, filtro por categoria, progresso em localStorage, cópia de código e Quiz
 */

import './navigation';
import {
  ASYNC_GUIDE_CATEGORIES,
  ASYNC_PRODUCTS_DATA,
  ASYNC_QUIZ_DATA,
  ASYNC_TOPICS_DATA,
  AsyncGuideCategory,
  AsyncProductItem,
  AsyncQuizOption,
  AsyncTopicItem,
  CONCEPT_COMPARISON_ROWS,
  PRODUCT_COMPARISON_ROWS
} from './data/filas-webhooks';

interface SimJob {
  readonly id: string;
  readonly eventId: string;
  readonly type: string;
  readonly attempts: number;
  readonly status: 'queued' | 'processing' | 'done' | 'dlq';
}

interface SimLogEntry {
  readonly time: string;
  readonly message: string;
  readonly tone: 'ok' | 'warn' | 'err' | 'info';
}

interface SimState {
  readonly seq: number;
  readonly jobs: readonly SimJob[];
  readonly processedEventIds: ReadonlySet<string>;
  readonly lastEventId: string | null;
  readonly failMode: boolean;
  readonly logs: readonly SimLogEntry[];
}

interface AsyncGuideState {
  readonly activeCategory: AsyncGuideCategory;
  readonly searchQuery: string;
  readonly masteredIds: ReadonlySet<string>;
  readonly quizAnswers: ReadonlyMap<string, AsyncQuizOption['letter']>;
  readonly isLightMode: boolean;
}

const STORAGE_KEY_THEME = 'guia-theme';
const STORAGE_KEY_MASTERED = 'guia-filas-webhooks-mastered';
const MAX_ATTEMPTS = 3;
const MAX_CONCURRENT_WORKERS = 2;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function nowTimeStamp(): string {
  const now = new Date();
  return now.toTimeString().slice(0, 8);
}

function loadMasteredIds(): ReadonlySet<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_MASTERED);
    if (!raw) return new Set();
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((item): item is string => typeof item === 'string'));
    }
  } catch {
    // Fallback em modo privado
  }
  return new Set();
}

function saveMasteredIds(ids: ReadonlySet<string>): void {
  try {
    localStorage.setItem(STORAGE_KEY_MASTERED, JSON.stringify([...ids]));
  } catch {
    // Ignora falhas de persistência em modo privado
  }
}

function toggleSetMember(set: ReadonlySet<string>, value: string): ReadonlySet<string> {
  const next = new Set(set);
  if (next.has(value)) {
    next.delete(value);
  } else {
    next.add(value);
  }
  return next;
}

function addSetMember(set: ReadonlySet<string>, value: string): ReadonlySet<string> {
  return new Set([...set, value]);
}

function setMapEntry<K, V>(map: ReadonlyMap<K, V>, key: K, value: V): ReadonlyMap<K, V> {
  return new Map([...map.entries(), [key, value]]);
}

function appendLog(
  logs: readonly SimLogEntry[],
  message: string,
  tone: SimLogEntry['tone']
): readonly SimLogEntry[] {
  const entry: SimLogEntry = { time: nowTimeStamp(), message, tone };
  return [entry, ...logs].slice(0, 24);
}

function getThemeIconSvg(isLight: boolean): string {
  return isLight
    ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
    : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
}

function getOpsBadgeClass(ops: 'Baixa' | 'Média' | 'Alta' | 'Zero (Managed)'): string {
  switch (ops) {
    case 'Zero (Managed)':
      return 'ops-zero';
    case 'Baixa':
      return 'ops-baixa';
    case 'Média':
      return 'ops-media';
    case 'Alta':
      return 'ops-alta';
  }
}

function matchesTopicQuery(item: AsyncTopicItem, query: string): boolean {
  if (!query) return true;
  const haystacks: readonly string[] = [
    item.title,
    item.subtitle,
    item.categoryLabel,
    item.oneLiner,
    item.analogyTitle,
    item.analogyText,
    item.whyItMatters,
    item.commonTrap,
    item.mnemonic,
    ...item.keyPoints,
    ...item.tags,
    ...item.snippets.flatMap((s) => [s.label, s.code, s.explanation])
  ];
  return haystacks.some((text) => text.toLowerCase().includes(query));
}

function matchesProductQuery(item: AsyncProductItem, query: string): boolean {
  if (!query) return true;
  const haystacks: readonly string[] = [
    item.name,
    item.tagline,
    item.categoryBadge,
    item.whatItIs,
    item.howItWorks,
    item.decisionRule,
    item.codeExample,
    ...item.usedBy,
    ...item.whenToUse,
    ...item.whenToAvoid,
    ...item.modesOrPrimitives.flatMap((m) => [m.name, m.desc])
  ];
  return haystacks.some((text) => text.toLowerCase().includes(query));
}

function initFilasWebhooksGuide(): void {
  const themeToggleBtn = document.getElementById('theme-toggle-btn') as HTMLButtonElement | null;
  const backToTopBtn = document.getElementById('back-to-top') as HTMLButtonElement | null;
  const searchInput = document.getElementById('search-input') as HTMLInputElement | null;
  const categoryPillsEl = document.getElementById('category-pills') as HTMLElement | null;
  const resultsMetaEl = document.getElementById('results-count') as HTMLElement | null;
  const progressFillEl = document.getElementById('progress-bar-fill') as HTMLElement | null;
  const progressStatEl = document.getElementById('progress-stat') as HTMLElement | null;
  const resetMasteredBtn = document.getElementById('btn-reset-mastered') as HTMLButtonElement | null;

  const topicsSectionEl = document.getElementById('async-topics-section') as HTMLElement | null;
  const topicsListEl = document.getElementById('async-topics-list') as HTMLElement | null;
  const productsSectionEl = document.getElementById('async-products-section') as HTMLElement | null;
  const productsGridEl = document.getElementById('async-products-grid') as HTMLElement | null;
  const productComparisonTbody = document.getElementById('product-comparison-tbody') as HTMLElement | null;
  const conceptComparisonTbody = document.getElementById('concept-comparison-tbody') as HTMLElement | null;
  const quizListEl = document.getElementById('async-quiz-list') as HTMLElement | null;

  // Simulator DOM elements
  const simLaneQueue = document.getElementById('sim-lane-queue') as HTMLElement | null;
  const simLaneWorker = document.getElementById('sim-lane-worker') as HTMLElement | null;
  const simLaneDone = document.getElementById('sim-lane-done') as HTMLElement | null;
  const simLaneDlq = document.getElementById('sim-lane-dlq') as HTMLElement | null;
  const simCountQueue = document.getElementById('sim-count-queue') as HTMLElement | null;
  const simCountWorker = document.getElementById('sim-count-worker') as HTMLElement | null;
  const simCountDone = document.getElementById('sim-count-done') as HTMLElement | null;
  const simCountDlq = document.getElementById('sim-count-dlq') as HTMLElement | null;
  const simLogEl = document.getElementById('sim-log') as HTMLElement | null;

  const simBtnWebhook = document.getElementById('sim-btn-webhook') as HTMLButtonElement | null;
  const simBtnBurst = document.getElementById('sim-btn-burst') as HTMLButtonElement | null;
  const simBtnDuplicate = document.getElementById('sim-btn-duplicate') as HTMLButtonElement | null;
  const simBtnBadHmac = document.getElementById('sim-btn-bad-hmac') as HTMLButtonElement | null;
  const simBtnFailToggle = document.getElementById('sim-btn-fail-toggle') as HTMLButtonElement | null;
  const simBtnClear = document.getElementById('sim-btn-clear') as HTMLButtonElement | null;

  const initialLight = localStorage.getItem(STORAGE_KEY_THEME) === 'light';
  if (initialLight) {
    document.documentElement.setAttribute('data-theme', 'light');
  }

  let state: AsyncGuideState = {
    activeCategory: 'all',
    searchQuery: '',
    masteredIds: loadMasteredIds(),
    quizAnswers: new Map(),
    isLightMode: initialLight
  };

  let simState: SimState = {
    seq: 100,
    jobs: [],
    processedEventIds: new Set(),
    lastEventId: null,
    failMode: false,
    logs: [
      {
        time: nowTimeStamp(),
        message: 'Simulador pronto: clique em "+ Webhook" ou "⚡ Pico" para ver a fila assíncrona drenando com 2 workers.',
        tone: 'info'
      }
    ]
  };

  const renderSimulator = (): void => {
    const queued = simState.jobs.filter((j) => j.status === 'queued');
    const processing = simState.jobs.filter((j) => j.status === 'processing');
    const done = simState.jobs.filter((j) => j.status === 'done');
    const dlq = simState.jobs.filter((j) => j.status === 'dlq');

    if (simCountQueue) simCountQueue.textContent = String(queued.length);
    if (simCountWorker) simCountWorker.textContent = `${processing.length}/${MAX_CONCURRENT_WORKERS}`;
    if (simCountDone) simCountDone.textContent = String(done.length);
    if (simCountDlq) simCountDlq.textContent = String(dlq.length);

    const renderLane = (
      container: HTMLElement | null,
      items: readonly SimJob[],
      pillClass: string,
      emptyText: string
    ): void => {
      if (!container) return;
      if (items.length === 0) {
        container.innerHTML = `<div class="async-sim-empty">${escapeHtml(emptyText)}</div>`;
        return;
      }
      container.innerHTML = items
        .slice(0, 6)
        .map(
          (job) => `
          <div class="async-job-pill ${pillClass}">
            <span>${escapeHtml(job.eventId)}</span>
            <span class="async-job-meta">tent. ${job.attempts}/${MAX_ATTEMPTS}</span>
          </div>
        `
        )
        .join('');
    };

    renderLane(simLaneQueue, queued, 'is-queued', 'Fila vazia (aguardando eventos)');
    renderLane(simLaneWorker, processing, 'is-processing', 'Workers ociosos');
    renderLane(simLaneDone, [...done].reverse(), 'is-done', 'Nenhum job confirmado ainda');
    renderLane(simLaneDlq, [...dlq].reverse(), 'is-dlq', 'Zero falhas isoladas');

    if (simBtnFailToggle) {
      simBtnFailToggle.textContent = simState.failMode
        ? '💥 Falhar Worker: ON'
        : '💥 Falhar Worker: OFF';
      simBtnFailToggle.classList.toggle('is-active-toggle', simState.failMode);
      simBtnFailToggle.setAttribute('aria-pressed', String(simState.failMode));
    }

    if (simLogEl) {
      simLogEl.innerHTML = simState.logs
        .map(
          (entry) => `
          <div class="async-sim-log-entry tone-${entry.tone}">
            <span>[${escapeHtml(entry.time)}]</span>
            <span>${escapeHtml(entry.message)}</span>
          </div>
        `
        )
        .join('');
    }
  };

  const enqueueWebhookEvent = (explicitEventId?: string): void => {
    const nextSeq = explicitEventId ? simState.seq : simState.seq + 1;
    const eventId = explicitEventId ?? `evt_${nextSeq}`;

    // Checagem de idempotência no recebimento (ex: jobId no BullMQ ou Redis SET NX)
    const alreadyExists =
      simState.processedEventIds.has(eventId) ||
      simState.jobs.some((j) => j.eventId === eventId);

    if (alreadyExists) {
      simState = {
        ...simState,
        logs: appendLog(
          simState.logs,
          `♻ Webhook ${eventId} recebido novamente → HMAC OK, mas IDEMPOTÊNCIA bloqueou duplicata (200 OK sem reprocessar).`,
          'warn'
        )
      };
      renderSimulator();
      return;
    }

    const newJob: SimJob = {
      id: `job_${Date.now()}_${nextSeq}`,
      eventId,
      type: 'payment.paid',
      attempts: 0,
      status: 'queued'
    };

    simState = {
      ...simState,
      seq: nextSeq,
      lastEventId: eventId,
      jobs: [...simState.jobs, newJob],
      logs: appendLog(
        simState.logs,
        `✓ POST /webhooks (${eventId}) → HMAC-SHA256 válido → enfileirado → 200 OK em 18ms.`,
        'info'
      )
    };
    renderSimulator();
  };

  // Loop de processamento simulado dos Workers (1 tick a cada 950ms)
  const tickWorkers = (): void => {
    let nextState = simState;
    let changed = false;

    // 1. Finaliza jobs que já estão em 'processing'
    const processingJobs = nextState.jobs.filter((j) => j.status === 'processing');
    if (processingJobs.length > 0) {
      const target = processingJobs[0];
      changed = true;
      if (nextState.failMode) {
        if (target.attempts >= MAX_ATTEMPTS) {
          nextState = {
            ...nextState,
            jobs: nextState.jobs.map((j) =>
              j.id === target.id ? { ...j, status: 'dlq' as const } : j
            ),
            logs: appendLog(
              nextState.logs,
              `✕ Worker falhou ${target.eventId} (${target.attempts}/${MAX_ATTEMPTS}) → movido para Dead Letter Queue (DLQ).`,
              'err'
            )
          };
        } else {
          const backoffSec = 2 ** target.attempts;
          nextState = {
            ...nextState,
            jobs: nextState.jobs.map((j) =>
              j.id === target.id ? { ...j, status: 'queued' as const } : j
            ),
            logs: appendLog(
              nextState.logs,
              `⚠ Worker falhou ${target.eventId} (tentativa ${target.attempts}/${MAX_ATTEMPTS}) → NACK + Retry (backoff ${backoffSec}s).`,
              'warn'
            )
          };
        }
      } else {
        nextState = {
          ...nextState,
          jobs: nextState.jobs.map((j) =>
            j.id === target.id ? { ...j, status: 'done' as const } : j
          ),
          processedEventIds: addSetMember(nextState.processedEventIds, target.eventId),
          logs: appendLog(
            nextState.logs,
            `✓ Worker concluiu ${target.eventId} → gravou no banco + enviou ACK para a fila.`,
            'ok'
          )
        };
      }
    }

    // 2. Puxa novos jobs da fila até o limite de concorrência dos Workers
    const activeCount = nextState.jobs.filter((j) => j.status === 'processing').length;
    const freeSlots = MAX_CONCURRENT_WORKERS - activeCount;
    if (freeSlots > 0) {
      const queuedIds = nextState.jobs
        .filter((j) => j.status === 'queued')
        .slice(0, freeSlots)
        .map((j) => j.id);

      if (queuedIds.length > 0) {
        changed = true;
        const pickedSet = new Set(queuedIds);
        nextState = {
          ...nextState,
          jobs: nextState.jobs.map((j) =>
            pickedSet.has(j.id)
              ? { ...j, status: 'processing' as const, attempts: j.attempts + 1 }
              : j
          )
        };
      }
    }

    if (changed) {
      simState = nextState;
      renderSimulator();
    }
  };

  window.setInterval(tickWorkers, 950);

  simBtnWebhook?.addEventListener('click', () => enqueueWebhookEvent());

  simBtnBurst?.addEventListener('click', () => {
    for (let i = 0; i < 4; i += 1) {
      enqueueWebhookEvent();
    }
  });

  simBtnDuplicate?.addEventListener('click', () => {
    if (!simState.lastEventId) {
      enqueueWebhookEvent();
      return;
    }
    enqueueWebhookEvent(simState.lastEventId);
  });

  simBtnBadHmac?.addEventListener('click', () => {
    simState = {
      ...simState,
      logs: appendLog(
        simState.logs,
        '🛡 POST /webhooks com assinatura HMAC-SHA256 inválida → bloqueado com 401 Unauthorized (NÃO entrou na fila!).',
        'err'
      )
    };
    renderSimulator();
  });

  simBtnFailToggle?.addEventListener('click', () => {
    const nextFail = !simState.failMode;
    simState = {
      ...simState,
      failMode: nextFail,
      logs: appendLog(
        simState.logs,
        nextFail
          ? '💥 Modo de falha do Worker ATIVADO: próximos jobs sofrerão NACK → Retry → DLQ após 3 tentativas.'
          : '✓ Modo de falha do Worker DESATIVADO: workers voltaram a confirmar com ACK.',
        nextFail ? 'warn' : 'ok'
      )
    };
    renderSimulator();
  });

  simBtnClear?.addEventListener('click', () => {
    simState = {
      ...simState,
      jobs: [],
      processedEventIds: new Set(),
      lastEventId: null,
      logs: [
        {
          time: nowTimeStamp(),
          message: 'Simulador reiniciado. Envie novos webhooks para observar o fluxo.',
          tone: 'info'
        }
      ]
    };
    renderSimulator();
  });

  // --- GUIDE RENDERING ---
  const syncThemeButton = (): void => {
    if (!themeToggleBtn) return;
    themeToggleBtn.innerHTML = getThemeIconSvg(state.isLightMode);
    themeToggleBtn.title = state.isLightMode
      ? 'Alternar para Modo Escuro'
      : 'Alternar para Modo Claro';
  };

  const updateProgress = (): void => {
    const total = ASYNC_TOPICS_DATA.length;
    const mastered = ASYNC_TOPICS_DATA.filter((t) => state.masteredIds.has(t.id)).length;
    const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;

    if (progressFillEl) {
      progressFillEl.style.width = `${pct}%`;
    }
    if (progressStatEl) {
      progressStatEl.textContent = `${mastered} de ${total} módulos dominados (${pct}%)`;
    }
  };

  const getFilteredTopics = (): readonly AsyncTopicItem[] => {
    if (state.activeCategory === 'produtos') {
      return [];
    }
    return ASYNC_TOPICS_DATA.filter((item) => {
      const catOk = state.activeCategory === 'all' || item.category === state.activeCategory;
      return catOk && matchesTopicQuery(item, state.searchQuery);
    });
  };

  const getFilteredProducts = (): readonly AsyncProductItem[] => {
    const showProducts = state.activeCategory === 'all' || state.activeCategory === 'produtos';
    if (!showProducts) return [];
    return ASYNC_PRODUCTS_DATA.filter((item) => matchesProductQuery(item, state.searchQuery));
  };

  const renderCategoryPills = (): void => {
    if (!categoryPillsEl) return;
    categoryPillsEl.innerHTML = '';

    ASYNC_GUIDE_CATEGORIES.forEach((cat) => {
      const count =
        cat.id === 'all'
          ? ASYNC_TOPICS_DATA.length + ASYNC_PRODUCTS_DATA.length
          : cat.id === 'produtos'
            ? ASYNC_PRODUCTS_DATA.length
            : ASYNC_TOPICS_DATA.filter((t) => t.category === cat.id).length;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `category-pill ${state.activeCategory === cat.id ? 'is-active' : ''}`;
      btn.title = cat.description;
      btn.innerHTML = `
        <span>${escapeHtml(cat.label)}</span>
        <span class="category-pill-count">${count}</span>
      `;
      btn.addEventListener('click', () => {
        state = { ...state, activeCategory: cat.id };
        renderCategoryPills();
        renderContent();
      });
      categoryPillsEl.appendChild(btn);
    });
  };

  const renderTopics = (topics: readonly AsyncTopicItem[]): void => {
    if (!topicsSectionEl || !topicsListEl) return;

    if (state.activeCategory === 'produtos') {
      topicsSectionEl.hidden = true;
      return;
    }

    topicsSectionEl.hidden = false;

    if (topics.length === 0) {
      topicsListEl.innerHTML = `
        <div class="async-empty-state">
          <h3>Nenhum módulo conceitual encontrado</h3>
          <p>Tente buscar por <code>fila</code>, <code>webhook</code>, <code>hmac</code>, <code>dlq</code>, <code>hook</code> ou limpe o filtro.</p>
        </div>
      `;
      return;
    }

    topicsListEl.innerHTML = topics
      .map((topic) => {
        const isMastered = state.masteredIds.has(topic.id);
        return `
          <article class="async-topic-card ${isMastered ? 'is-mastered' : ''}" id="topic-${escapeHtml(topic.id)}">
            <header class="async-topic-header">
              <div class="async-topic-heading">
                <div class="async-topic-badges">
                  <span class="async-badge accent-${topic.accent}">${escapeHtml(topic.badge)}</span>
                  <span class="async-badge async-badge-neutral">${escapeHtml(topic.categoryLabel)}</span>
                </div>
                <h3 class="async-topic-title">${escapeHtml(topic.title)}</h3>
                <p class="async-topic-subtitle">${escapeHtml(topic.subtitle)}</p>
              </div>
              <button
                type="button"
                class="async-mastered-btn ${isMastered ? 'is-active' : ''}"
                data-action="toggle-mastery"
                data-topic-id="${escapeHtml(topic.id)}"
                aria-pressed="${String(isMastered)}"
              >
                ${
                  isMastered
                    ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><span>Dominado</span>'
                    : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/></svg><span>Marcar como Dominado</span>'
                }
              </button>
            </header>

            <div class="async-topic-body">
              <div class="async-one-liner">${escapeHtml(topic.oneLiner)}</div>

              <div class="async-info-grid">
                <div class="async-callout-box">
                  <span class="async-callout-label">Analogia da Vida Real</span>
                  <div class="async-callout-title">${escapeHtml(topic.analogyTitle)}</div>
                  <p class="async-callout-text">${escapeHtml(topic.analogyText)}</p>
                </div>
                <div class="async-callout-box">
                  <span class="async-callout-label">Por que importa em Sistemas Distribuídos</span>
                  <div class="async-callout-title">Problema real que resolve</div>
                  <p class="async-callout-text">${escapeHtml(topic.whyItMatters)}</p>
                </div>
              </div>

              <figure class="async-diagram-box">
                <div class="async-diagram-stage">${topic.diagramSvg}</div>
                <figcaption class="async-diagram-caption">${escapeHtml(topic.diagramCaption)}</figcaption>
              </figure>

              <div class="async-keypoints-box">
                <div class="async-keypoints-title">Pontos-chave para memorizar</div>
                <ul class="async-keypoints-list">
                  ${topic.keyPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
                </ul>
              </div>

              ${topic.snippets
                .map(
                  (snippet) => `
                <div class="async-code-card">
                  <div class="async-code-header">
                    <span class="async-code-label">${escapeHtml(snippet.label)} · ${escapeHtml(snippet.language)}</span>
                    <button
                      type="button"
                      class="async-copy-btn"
                      data-copy-text="${escapeHtml(snippet.code)}"
                    >Copiar</button>
                  </div>
                  <pre class="async-code-pre"><code>${escapeHtml(snippet.code)}</code></pre>
                  <div class="async-code-explanation">${escapeHtml(snippet.explanation)}</div>
                </div>
              `
                )
                .join('')}
            </div>

            <footer class="async-topic-footer">
              <div class="async-advice-block">
                <span class="async-advice-tag is-trap">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                  Armadilha Comum (O que evitar)
                </span>
                <p class="async-advice-text">${escapeHtml(topic.commonTrap)}</p>
              </div>
              <div class="async-advice-block">
                <span class="async-advice-tag is-mnemonic">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                  Mnemônico para Fixação
                </span>
                <p class="async-advice-text">"${escapeHtml(topic.mnemonic)}"</p>
              </div>
            </footer>
          </article>
        `;
      })
      .join('');
  };

  const renderProducts = (products: readonly AsyncProductItem[]): void => {
    if (!productsSectionEl || !productsGridEl) return;

    const shouldShow = state.activeCategory === 'all' || state.activeCategory === 'produtos';
    productsSectionEl.hidden = !shouldShow;
    if (!shouldShow) return;

    if (products.length === 0) {
      productsGridEl.innerHTML = `
        <div class="async-empty-state" style="grid-column: 1 / -1;">
          <h3>Nenhum produto encontrado para "${escapeHtml(state.searchQuery)}"</h3>
          <p>Tente pesquisar por <code>Redis</code>, <code>BullMQ</code>, <code>RabbitMQ</code>, <code>Kafka</code>, <code>SQS</code>, <code>NATS</code> ou <code>Svix</code>.</p>
        </div>
      `;
      return;
    }

    productsGridEl.innerHTML = products
      .map(
        (prod) => `
        <article class="async-product-card ${prod.isFeatured ? 'is-featured' : ''}" id="product-${escapeHtml(prod.id)}">
          <div class="async-product-top">
            <span class="async-product-rank accent-${prod.accent}">${escapeHtml(prod.rank)}</span>
            <div class="async-product-title-wrap">
              <div class="async-product-title-row">
                <h3 class="async-product-name">${escapeHtml(prod.name)}</h3>
                <span class="async-badge accent-${prod.accent}">${escapeHtml(prod.categoryBadge)}</span>
              </div>
              <p class="async-product-tagline">${escapeHtml(prod.tagline)}</p>
              <div class="async-product-companies" aria-label="Empresas que utilizam">
                ${prod.usedBy.map((org) => `<span class="async-company-chip">${escapeHtml(org)}</span>`).join('')}
              </div>
            </div>
          </div>

          <p class="async-product-desc">${escapeHtml(prod.whatItIs)}</p>

          <div class="async-product-how">
            <strong>Como funciona por baixo dos panos:</strong> ${escapeHtml(prod.howItWorks)}
          </div>

          <div class="async-primitives-grid">
            ${prod.modesOrPrimitives
              .map(
                (prim) => `
              <div class="async-primitive-card">
                <div class="async-primitive-name">${escapeHtml(prim.name)}</div>
                <p class="async-primitive-desc">${escapeHtml(prim.desc)}</p>
              </div>
            `
              )
              .join('')}
          </div>

          <div class="async-pros-cons">
            <div class="async-pc-box is-use">
              <div class="async-pc-heading">Quando Usar</div>
              <ul class="async-pc-list">
                ${prod.whenToUse.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
              </ul>
            </div>
            <div class="async-pc-box is-avoid">
              <div class="async-pc-heading">Quando Evitar</div>
              <ul class="async-pc-list">
                ${prod.whenToAvoid.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
              </ul>
            </div>
          </div>

          <div class="async-code-card">
            <div class="async-code-header">
              <span class="async-code-label">${escapeHtml(prod.codeLabel)}</span>
              <button type="button" class="async-copy-btn" data-copy-text="${escapeHtml(prod.codeExample)}">Copiar</button>
            </div>
            <pre class="async-code-pre"><code>${escapeHtml(prod.codeExample)}</code></pre>
          </div>

          <div class="async-decision-pill">Regra de decisão: ${escapeHtml(prod.decisionRule)}</div>
        </article>
      `
      )
      .join('');
  };

  const renderMatrices = (): void => {
    if (productComparisonTbody) {
      productComparisonTbody.innerHTML = PRODUCT_COMPARISON_ROWS.map(
        (row) => `
        <tr>
          <td><strong>${escapeHtml(row.product)}</strong></td>
          <td>${escapeHtml(row.model)}</td>
          <td>${escapeHtml(row.persistence)}</td>
          <td>${escapeHtml(row.replay)}</td>
          <td><span class="async-ops-badge ${getOpsBadgeClass(row.opsComplexity)}">${escapeHtml(row.opsComplexity)}</span></td>
          <td>${escapeHtml(row.bestFor)}</td>
        </tr>
      `
      ).join('');
    }

    if (conceptComparisonTbody) {
      conceptComparisonTbody.innerHTML = CONCEPT_COMPARISON_ROWS.map(
        (row) => `
        <tr>
          <td><span class="async-badge accent-${row.badgeAccent}">${escapeHtml(row.mechanism)}</span></td>
          <td>${escapeHtml(row.scope)}</td>
          <td>${escapeHtml(row.direction)}</td>
          <td>${escapeHtml(row.example)}</td>
          <td>${escapeHtml(row.whenToUse)}</td>
        </tr>
      `
      ).join('');
    }
  };

  const renderQuiz = (): void => {
    if (!quizListEl) return;

    quizListEl.innerHTML = ASYNC_QUIZ_DATA.map((quiz, index) => {
      const selected = state.quizAnswers.get(quiz.id);
      const isAnswered = selected !== undefined;
      const chosenOpt = quiz.options.find((o) => o.letter === selected);
      const isCorrect = Boolean(chosenOpt?.isCorrect);

      return `
        <article class="async-quiz-card" id="quiz-${escapeHtml(quiz.id)}">
          <span class="async-quiz-kicker">Cenário #${index + 1} de ${ASYNC_QUIZ_DATA.length}</span>
          <div class="async-quiz-scenario"><strong>Situação real:</strong> ${escapeHtml(quiz.scenario)}</div>
          <h3 class="async-quiz-question">${escapeHtml(quiz.question)}</h3>
          <div class="async-quiz-options">
            ${quiz.options
              .map((opt) => {
                const statusClass = !isAnswered
                  ? ''
                  : opt.isCorrect
                    ? 'is-correct'
                    : selected === opt.letter
                      ? 'is-wrong'
                      : '';
                return `
                  <button
                    type="button"
                    class="async-quiz-opt ${statusClass}"
                    data-action="answer-quiz"
                    data-quiz-id="${escapeHtml(quiz.id)}"
                    data-letter="${opt.letter}"
                    ${isAnswered ? 'disabled' : ''}
                  >
                    <span class="async-quiz-letter">${opt.letter})</span>
                    <span>${escapeHtml(opt.label)}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
          ${
            isAnswered
              ? `
            <div class="async-quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}" role="status">
              <strong>${isCorrect ? 'Resposta correta!' : 'Quase lá — veja a explicação:'}</strong>
              <p style="margin-top: 0.3rem;">${escapeHtml(quiz.explanation)}</p>
            </div>
          `
              : ''
          }
        </article>
      `;
    }).join('');
  };

  const renderContent = (): void => {
    const topics = getFilteredTopics();
    const products = getFilteredProducts();

    renderTopics(topics);
    renderProducts(products);

    if (resultsMetaEl) {
      const totalItems = topics.length + products.length;
      const maxItems = ASYNC_TOPICS_DATA.length + ASYNC_PRODUCTS_DATA.length;
      resultsMetaEl.textContent =
        state.activeCategory === 'all' && !state.searchQuery
          ? `Exibindo todos os ${ASYNC_TOPICS_DATA.length} módulos conceituais e ${ASYNC_PRODUCTS_DATA.length} produtos de mensageria`
          : `Exibindo ${totalItems} de ${maxItems} itens (${topics.length} módulos · ${products.length} produtos)`;
    }
  };

  // Global Listeners
  themeToggleBtn?.addEventListener('click', () => {
    const nextLight = !state.isLightMode;
    state = { ...state, isLightMode: nextLight };
    const theme = nextLight ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY_THEME, theme);
    syncThemeButton();
  });

  searchInput?.addEventListener('input', (e) => {
    const nextQuery = (e.target as HTMLInputElement).value.trim().toLowerCase();
    state = { ...state, searchQuery: nextQuery };
    renderContent();
  });

  resetMasteredBtn?.addEventListener('click', () => {
    if (state.masteredIds.size === 0) return;
    if (window.confirm('Deseja zerar o progresso de módulos dominados neste guia?')) {
      state = { ...state, masteredIds: new Set() };
      saveMasteredIds(state.masteredIds);
      updateProgress();
      renderContent();
    }
  });

  document.querySelectorAll<HTMLButtonElement>('[data-jump-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.jumpCategory as AsyncGuideCategory | undefined;
      const targetId = btn.dataset.jumpTarget;
      if (category) {
        state = { ...state, activeCategory: category, searchQuery: '' };
        if (searchInput) searchInput.value = '';
        renderCategoryPills();
        renderContent();
      }
      if (targetId) {
        const el = document.getElementById(targetId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  document.addEventListener('click', async (e) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;

    const masteryBtn = target.closest<HTMLButtonElement>('[data-action="toggle-mastery"]');
    if (masteryBtn) {
      const topicId = masteryBtn.dataset.topicId;
      if (topicId) {
        const nextMastered = toggleSetMember(state.masteredIds, topicId);
        state = { ...state, masteredIds: nextMastered };
        saveMasteredIds(nextMastered);
        updateProgress();
        renderContent();
      }
      return;
    }

    const copyBtn = target.closest<HTMLButtonElement>('[data-copy-text]');
    if (copyBtn) {
      const text = copyBtn.dataset.copyText;
      if (text) {
        try {
          await navigator.clipboard.writeText(text);
          copyBtn.classList.add('is-copied');
          const previous = copyBtn.textContent ?? 'Copiar';
          copyBtn.textContent = 'Copiado ✓';
          window.setTimeout(() => {
            copyBtn.textContent = previous;
            copyBtn.classList.remove('is-copied');
          }, 1500);
        } catch {
          // Ignora erro caso clipboard não esteja disponível
        }
      }
      return;
    }

    const quizBtn = target.closest<HTMLButtonElement>('[data-action="answer-quiz"]');
    if (quizBtn) {
      const quizId = quizBtn.dataset.quizId;
      const letter = quizBtn.dataset.letter as AsyncQuizOption['letter'] | undefined;
      if (quizId && letter && !state.quizAnswers.has(quizId)) {
        state = {
          ...state,
          quizAnswers: setMapEntry(state.quizAnswers, quizId, letter)
        };
        renderQuiz();
      }
    }
  });

  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY > 300) {
        backToTopBtn?.classList.add('is-visible');
      } else {
        backToTopBtn?.classList.remove('is-visible');
      }
    },
    { passive: true }
  );

  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Initial render
  syncThemeButton();
  updateProgress();
  renderSimulator();
  renderCategoryPills();
  renderContent();
  renderMatrices();
  renderQuiz();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initFilasWebhooksGuide);
} else {
  initFilasWebhooksGuide();
}
