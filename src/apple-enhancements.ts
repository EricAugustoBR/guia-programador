/**
 * Editorial Underline Tabs — Sliding Ink Indicator
 * - Anexa automaticamente uma linha inferior deslizante (Paper & Ink Editorial)
 *   em qualquer barra `.category-nav` do site sem quebrar listeners das páginas
 * - Sincronizado via MutationObserver + ResizeObserver
 * - Imutável e com tipagem estrita conforme AGENTS.md
 */

const UNDERLINE_HEIGHT_PX = 2;

function syncSegmentedThumb(nav: HTMLElement, thumb: HTMLElement): void {
  const activePill = nav.querySelector<HTMLElement>('.category-pill.is-active');
  if (!activePill) {
    thumb.classList.remove('is-ready');
    return;
  }

  const left = activePill.offsetLeft;
  const top = activePill.offsetTop;
  const width = activePill.offsetWidth;
  const height = activePill.offsetHeight;

  if (width === 0 || height === 0) return;

  const underlineTop = top + height - UNDERLINE_HEIGHT_PX;
  thumb.style.width = `${width}px`;
  thumb.style.height = `${UNDERLINE_HEIGHT_PX}px`;
  thumb.style.transform = `translate3d(${left}px, ${underlineTop}px, 0)`;
  thumb.classList.add('is-ready');
}

function attachSpringSegmentedControl(nav: HTMLElement): void {
  if (nav.dataset.springEnhanced === 'true') return;
  nav.dataset.springEnhanced = 'true';
  nav.classList.add('has-spring-thumb');

  const ensureThumb = (): HTMLElement => {
    let thumb = nav.querySelector<HTMLElement>(':scope > .segmented-spring-thumb');
    if (!thumb) {
      thumb = document.createElement('span');
      thumb.className = 'segmented-spring-thumb';
      thumb.setAttribute('aria-hidden', 'true');
      nav.prepend(thumb);
    }
    return thumb;
  };

  let rafId: number | null = null;
  const scheduleSync = (): void => {
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      rafId = null;
      const thumb = ensureThumb();
      syncSegmentedThumb(nav, thumb);
    });
  };

  // Observa re-renderizações das pílulas (ex: innerHTML ou toggle de .is-active)
  const observer = new MutationObserver(() => {
    scheduleSync();
  });
  observer.observe(nav, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class']
  });

  if (typeof ResizeObserver !== 'undefined') {
    const resizeObserver = new ResizeObserver(() => {
      scheduleSync();
    });
    resizeObserver.observe(nav);
  }

  window.addEventListener('resize', scheduleSync, { passive: true });
  scheduleSync();
}

let segmentedInitialized = false;

export function initAppleSegmentedControls(): void {
  if (segmentedInitialized || typeof document === 'undefined') return;
  segmentedInitialized = true;

  const enhanceAll = (): void => {
    const navs = document.querySelectorAll<HTMLElement>('.category-nav');
    navs.forEach((nav) => attachSpringSegmentedControl(nav));
  };

  enhanceAll();

  // Caso alguma página injete `.category-nav` dinamicamente após o DOMContentLoaded
  const bodyObserver = new MutationObserver(() => {
    enhanceAll();
  });
  bodyObserver.observe(document.body, { childList: true, subtree: true });
}
