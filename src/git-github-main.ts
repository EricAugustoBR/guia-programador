/**
 * Controlador Interativo — Manual Compreensivo de Git & GitHub
 * - Estado 100% imutável (readonly) conforme AGENTS.md
 * - Busca instantânea, filtro por categoria com Segmented Control Apple,
 *   rastreamento de domínio em localStorage, cópia de comandos e Quiz interativo
 */

import './navigation';
import {
  GIT_BEST_PRACTICES_DATA,
  GIT_CHEATSHEET_GROUPS,
  GIT_GUIDE_CATEGORIES,
  GIT_QUIZ_DATA,
  GIT_TOPICS_DATA,
  GitBestPracticeItem,
  GitGuideCategory,
  GitQuizOption,
  GitTopicItem
} from './data/git-github';

interface GitGuideState {
  readonly activeCategory: GitGuideCategory;
  readonly searchQuery: string;
  readonly masteredIds: ReadonlySet<string>;
  readonly quizAnswers: ReadonlyMap<string, GitQuizOption['letter']>;
  readonly isLightMode: boolean;
}

const STORAGE_KEY_THEME = 'guia-theme';
const STORAGE_KEY_MASTERED = 'guia-git-github-mastered';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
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

function setMapEntry<K, V>(map: ReadonlyMap<K, V>, key: K, value: V): ReadonlyMap<K, V> {
  return new Map([...map.entries(), [key, value]]);
}

function getThemeIconSvg(isLight: boolean): string {
  return isLight
    ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
    : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
}

function matchesTopicQuery(item: GitTopicItem, query: string): boolean {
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
    ...item.commands.flatMap((c) => [c.label, c.command, c.explanation])
  ];
  return haystacks.some((text) => text.toLowerCase().includes(query));
}

function matchesBestPracticeQuery(item: GitBestPracticeItem, query: string): boolean {
  if (!query) return true;
  const haystacks: readonly string[] = [
    item.title,
    item.summary,
    item.whyBigTechUses,
    item.badExample,
    item.goodExample,
    item.metricOrRule,
    ...item.adoptedBy,
    ...item.howToApply
  ];
  return haystacks.some((text) => text.toLowerCase().includes(query));
}

function initGitGithubGuide(): void {
  const themeToggleBtn = document.getElementById('theme-toggle-btn') as HTMLButtonElement | null;
  const backToTopBtn = document.getElementById('back-to-top') as HTMLButtonElement | null;
  const searchInput = document.getElementById('search-input') as HTMLInputElement | null;
  const categoryPillsEl = document.getElementById('category-pills') as HTMLElement | null;
  const resultsMetaEl = document.getElementById('results-count') as HTMLElement | null;
  const progressFillEl = document.getElementById('progress-bar-fill') as HTMLElement | null;
  const progressStatEl = document.getElementById('progress-stat') as HTMLElement | null;
  const resetMasteredBtn = document.getElementById('btn-reset-mastered') as HTMLButtonElement | null;
  const topicsSectionEl = document.getElementById('git-topics-section') as HTMLElement | null;
  const topicsListEl = document.getElementById('git-topics-list') as HTMLElement | null;
  const bestPracticesSectionEl = document.getElementById('git-best-practices-section') as HTMLElement | null;
  const bestPracticesGridEl = document.getElementById('git-best-practices-grid') as HTMLElement | null;
  const cheatsheetGridEl = document.getElementById('git-cheatsheet-grid') as HTMLElement | null;
  const quizListEl = document.getElementById('git-quiz-list') as HTMLElement | null;

  const initialLight = localStorage.getItem(STORAGE_KEY_THEME) === 'light';
  if (initialLight) {
    document.documentElement.setAttribute('data-theme', 'light');
  }

  let state: GitGuideState = {
    activeCategory: 'all',
    searchQuery: '',
    masteredIds: loadMasteredIds(),
    quizAnswers: new Map(),
    isLightMode: initialLight
  };

  const syncThemeButton = (): void => {
    if (!themeToggleBtn) return;
    themeToggleBtn.innerHTML = getThemeIconSvg(state.isLightMode);
    themeToggleBtn.title = state.isLightMode
      ? 'Alternar para Modo Escuro'
      : 'Alternar para Modo Claro';
  };

  const updateProgress = (): void => {
    const total = GIT_TOPICS_DATA.length;
    const mastered = GIT_TOPICS_DATA.filter((t) => state.masteredIds.has(t.id)).length;
    const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;

    if (progressFillEl) {
      progressFillEl.style.width = `${pct}%`;
    }
    if (progressStatEl) {
      progressStatEl.textContent = `${mastered} de ${total} módulos dominados (${pct}%)`;
    }
  };

  const getFilteredTopics = (): readonly GitTopicItem[] => {
    if (state.activeCategory === 'boas-praticas') {
      return [];
    }
    return GIT_TOPICS_DATA.filter((item) => {
      const catOk = state.activeCategory === 'all' || item.category === state.activeCategory;
      return catOk && matchesTopicQuery(item, state.searchQuery);
    });
  };

  const getFilteredBestPractices = (): readonly GitBestPracticeItem[] => {
    const showBestPractices =
      state.activeCategory === 'all' || state.activeCategory === 'boas-praticas';
    if (!showBestPractices) return [];
    return GIT_BEST_PRACTICES_DATA.filter((item) =>
      matchesBestPracticeQuery(item, state.searchQuery)
    );
  };

  const renderCategoryPills = (): void => {
    if (!categoryPillsEl) return;
    categoryPillsEl.innerHTML = '';

    GIT_GUIDE_CATEGORIES.forEach((cat) => {
      const count =
        cat.id === 'all'
          ? GIT_TOPICS_DATA.length + GIT_BEST_PRACTICES_DATA.length
          : cat.id === 'boas-praticas'
            ? GIT_BEST_PRACTICES_DATA.length
            : GIT_TOPICS_DATA.filter((t) => t.category === cat.id).length;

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

  const renderTopics = (topics: readonly GitTopicItem[]): void => {
    if (!topicsSectionEl || !topicsListEl) return;

    if (state.activeCategory === 'boas-praticas') {
      topicsSectionEl.hidden = true;
      return;
    }

    topicsSectionEl.hidden = false;

    if (topics.length === 0) {
      topicsListEl.innerHTML = `
        <div class="git-empty-state">
          <h3>Nenhum módulo conceitual encontrado</h3>
          <p>Tente buscar por <code>worktree</code>, <code>branch</code>, <code>pull request</code>, <code>issue</code>, <code>reflog</code> ou limpe o filtro.</p>
        </div>
      `;
      return;
    }

    topicsListEl.innerHTML = topics
      .map((topic) => {
        const isMastered = state.masteredIds.has(topic.id);
        return `
          <article class="git-topic-card ${isMastered ? 'is-mastered' : ''}" id="topic-${escapeHtml(topic.id)}">
            <header class="git-topic-header">
              <div class="git-topic-heading">
                <div class="git-topic-badges">
                  <span class="git-badge accent-${topic.accent}">${escapeHtml(topic.badge)}</span>
                  <span class="git-badge git-badge-neutral">${escapeHtml(topic.categoryLabel)}</span>
                </div>
                <h3 class="git-topic-title">${escapeHtml(topic.title)}</h3>
                <p class="git-topic-subtitle">${escapeHtml(topic.subtitle)}</p>
              </div>
              <button
                type="button"
                class="git-mastered-btn ${isMastered ? 'is-active' : ''}"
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

            <div class="git-topic-body">
              <div class="git-one-liner">${escapeHtml(topic.oneLiner)}</div>

              <div class="git-info-grid">
                <div class="git-callout-box">
                  <span class="git-callout-label">Analogia da Vida Real</span>
                  <div class="git-callout-title">${escapeHtml(topic.analogyTitle)}</div>
                  <p class="git-callout-text">${escapeHtml(topic.analogyText)}</p>
                </div>
                <div class="git-callout-box">
                  <span class="git-callout-label">Por que importa na prática</span>
                  <div class="git-callout-title">Impacto no dia a dia da equipe</div>
                  <p class="git-callout-text">${escapeHtml(topic.whyItMatters)}</p>
                </div>
              </div>

              ${
                topic.diagramSvg
                  ? `
                <figure class="git-diagram-box">
                  <div class="git-diagram-stage">${topic.diagramSvg}</div>
                  ${
                    topic.diagramCaption
                      ? `<figcaption class="git-diagram-caption">${escapeHtml(topic.diagramCaption)}</figcaption>`
                      : ''
                  }
                </figure>
              `
                  : ''
              }

              <div class="git-keypoints-box">
                <div class="git-keypoints-title">Pontos-chave para dominar</div>
                <ul class="git-keypoints-list">
                  ${topic.keyPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
                </ul>
              </div>

              <div class="git-commands-grid">
                ${topic.commands
                  .map(
                    (cmdItem, idx) => `
                  <div class="git-cmd-card">
                    <div class="git-cmd-card-header">
                      <span class="git-cmd-label">${escapeHtml(cmdItem.label)}</span>
                      <button
                        type="button"
                        class="git-copy-btn"
                        data-copy-text="${escapeHtml(cmdItem.command)}"
                        aria-label="Copiar comando ${idx + 1} de ${escapeHtml(topic.title)}"
                      >Copiar</button>
                    </div>
                    <pre class="git-cmd-pre"><code>${escapeHtml(cmdItem.command)}</code></pre>
                    <div class="git-cmd-explanation">${escapeHtml(cmdItem.explanation)}</div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>

            <footer class="git-topic-footer">
              <div class="git-advice-block">
                <span class="git-advice-tag is-trap">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                  Armadilha Comum (O que evitar)
                </span>
                <p class="git-advice-text">${escapeHtml(topic.commonTrap)}</p>
              </div>
              <div class="git-advice-block">
                <span class="git-advice-tag is-mnemonic">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                  Mnemônico para Fixação
                </span>
                <p class="git-advice-text">"${escapeHtml(topic.mnemonic)}"</p>
              </div>
            </footer>
          </article>
        `;
      })
      .join('');
  };

  const renderBestPractices = (items: readonly GitBestPracticeItem[]): void => {
    if (!bestPracticesSectionEl || !bestPracticesGridEl) return;

    const shouldShowSection =
      state.activeCategory === 'all' || state.activeCategory === 'boas-praticas';
    bestPracticesSectionEl.hidden = !shouldShowSection;
    if (!shouldShowSection) return;

    if (items.length === 0) {
      bestPracticesGridEl.innerHTML = `
        <div class="git-empty-state" style="grid-column: 1 / -1;">
          <h3>Nenhuma boa prática encontrada para "${escapeHtml(state.searchQuery)}"</h3>
          <p>Tente termos como <code>PR</code>, <code>Conventional Commits</code>, <code>Trunk-Based</code>, <code>CODEOWNERS</code> ou <code>Squash</code>.</p>
        </div>
      `;
      return;
    }

    bestPracticesGridEl.innerHTML = items
      .map(
        (bp) => `
        <article class="git-bp-card" id="bp-${escapeHtml(bp.id)}">
          <div class="git-bp-top">
            <span class="git-bp-rank">${escapeHtml(bp.rank)}</span>
            <div class="git-bp-title-wrap">
              <h3 class="git-bp-title">${escapeHtml(bp.title)}</h3>
              <div class="git-bp-companies" aria-label="Empresas e projetos que adotam">
                ${bp.adoptedBy
                  .map((org) => `<span class="git-company-chip">${escapeHtml(org)}</span>`)
                  .join('')}
              </div>
            </div>
          </div>

          <p class="git-bp-summary">${escapeHtml(bp.summary)}</p>

          <div class="git-bp-why">
            <strong>Por que grandes empresas exigem isso:</strong> ${escapeHtml(bp.whyBigTechUses)}
          </div>

          <ul class="git-bp-steps">
            ${bp.howToApply.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
          </ul>

          <div class="git-bp-compare">
            <div class="git-compare-box is-bad">
              <div class="git-compare-heading">Evite</div>
              <div class="git-compare-code">${escapeHtml(bp.badExample)}</div>
            </div>
            <div class="git-compare-box is-good">
              <div class="git-compare-heading">Padrão Recomendado</div>
              <div class="git-compare-code">${escapeHtml(bp.goodExample)}</div>
            </div>
          </div>

          <div class="git-bp-rule-pill">${escapeHtml(bp.metricOrRule)}</div>
        </article>
      `
      )
      .join('');
  };

  const renderCheatsheet = (): void => {
    if (!cheatsheetGridEl) return;

    cheatsheetGridEl.innerHTML = GIT_CHEATSHEET_GROUPS.map(
      (group) => `
        <section class="git-cheat-card" aria-labelledby="${escapeHtml(group.id)}-title">
          <header class="git-cheat-header">
            <h3 class="git-cheat-title" id="${escapeHtml(group.id)}-title">${escapeHtml(group.title)}</h3>
            <p class="git-cheat-subtitle">${escapeHtml(group.subtitle)}</p>
          </header>
          <div class="git-cheat-list">
            ${group.items
              .map(
                (entry) => `
              <div class="git-cheat-row">
                <div class="git-cheat-cmd-line">
                  <code class="git-cheat-cmd">${escapeHtml(entry.cmd)}</code>
                  <button
                    type="button"
                    class="git-copy-btn"
                    data-copy-text="${escapeHtml(entry.cmd)}"
                    aria-label="Copiar comando ${escapeHtml(entry.cmd)}"
                  >Copiar</button>
                </div>
                <p class="git-cheat-desc">${escapeHtml(entry.desc)}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      `
    ).join('');
  };

  const renderQuiz = (): void => {
    if (!quizListEl) return;

    quizListEl.innerHTML = GIT_QUIZ_DATA.map((quiz, index) => {
      const selected = state.quizAnswers.get(quiz.id);
      const isAnswered = selected !== undefined;
      const chosenOpt = quiz.options.find((o) => o.letter === selected);
      const isCorrect = Boolean(chosenOpt?.isCorrect);

      return `
        <article class="git-quiz-card" id="quiz-${escapeHtml(quiz.id)}">
          <span class="git-quiz-kicker">Cenário #${index + 1} de ${GIT_QUIZ_DATA.length}</span>
          <div class="git-quiz-scenario"><strong>Situação real:</strong> ${escapeHtml(quiz.scenario)}</div>
          <h3 class="git-quiz-question">${escapeHtml(quiz.question)}</h3>
          <div class="git-quiz-options">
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
                    class="git-quiz-opt ${statusClass}"
                    data-action="answer-quiz"
                    data-quiz-id="${escapeHtml(quiz.id)}"
                    data-letter="${opt.letter}"
                    ${isAnswered ? 'disabled' : ''}
                  >
                    <span class="git-quiz-letter">${opt.letter})</span>
                    <span>${escapeHtml(opt.label)}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
          ${
            isAnswered
              ? `
            <div class="git-quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}" role="status">
              <strong>${isCorrect ? 'Resposta correta!' : 'Quase lá — confira a explicação:'}</strong>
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
    const practices = getFilteredBestPractices();

    renderTopics(topics);
    renderBestPractices(practices);

    if (resultsMetaEl) {
      const totalItems = topics.length + practices.length;
      const maxItems = GIT_TOPICS_DATA.length + GIT_BEST_PRACTICES_DATA.length;
      resultsMetaEl.textContent =
        state.activeCategory === 'all' && !state.searchQuery
          ? `Exibindo todos os ${GIT_TOPICS_DATA.length} módulos conceituais e ${GIT_BEST_PRACTICES_DATA.length} boas práticas de Big Tech`
          : `Exibindo ${totalItems} de ${maxItems} itens (${topics.length} módulos · ${practices.length} boas práticas)`;
    }
  };

  // Event listeners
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

  // Pillar quick navigation buttons
  document.querySelectorAll<HTMLButtonElement>('[data-jump-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.jumpCategory as GitGuideCategory | undefined;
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

  // Event delegation for mastery toggle, copy buttons, and quiz options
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
      const letter = quizBtn.dataset.letter as GitQuizOption['letter'] | undefined;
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

  // Renderização inicial
  syncThemeButton();
  updateProgress();
  renderCategoryPills();
  renderContent();
  renderCheatsheet();
  renderQuiz();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initGitGithubGuide);
} else {
  initGitGithubGuide();
}
