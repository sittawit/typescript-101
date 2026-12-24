/** Calculate vertical reading progress percentage (0–100), excluding footer height. */
export function calculateScrollProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number,
  footerHeight = 0,
): number {
  const scrollable = scrollHeight - clientHeight - Math.max(0, footerHeight);
  if (scrollable <= 0) return 0;

  const ratio = scrollTop / scrollable;
  return Math.min(100, Math.max(0, Math.round(ratio * 100)));
}

/** Sync the navbar progress bar width and ARIA value with current scroll position. */
export function updateScrollProgress(): void {
  const bar = document.querySelector<HTMLElement>('[data-scroll-progress-bar]');
  const track = document.querySelector<HTMLElement>('[data-scroll-progress-track]');
  if (!bar || !track) return;

  const footerHeight = document.querySelector('footer')?.getBoundingClientRect().height ?? 0;
  const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
  const percent = calculateScrollProgress(
    scrollTop,
    document.documentElement.scrollHeight,
    document.documentElement.clientHeight,
    footerHeight + 48,
  );

  bar.style.width = `${percent}%`;
  track.setAttribute('aria-valuenow', String(percent));
}
