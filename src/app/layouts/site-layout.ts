import { getStoredTheme } from '../theme';

const SUN_ICON = '<svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
const MOON_ICON = '<svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

export function renderSiteLayout(content: string, activePath: string): string {
  const currentTheme = getStoredTheme();
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
  const toggleLabel = currentTheme === 'dark' ? 'สลับเป็นโหมดสว่าง' : 'สลับเป็นโหมดมืด';
  const showScrollProgress = activePath.startsWith('/lessons/');

  const navLink = (href: string, label: string): string => {
    const active = activePath === href || (href === '/modules' && activePath.startsWith('/modules/'));
    return `<a href="${href}" class="inline-flex min-h-11 items-center rounded-lg px-2.5 py-2 text-sm font-medium transition hover:bg-brand-50 hover:text-brand-700 sm:px-3 ${active ? 'bg-brand-50 text-brand-700' : 'text-muted'}" ${active ? 'aria-current="page"' : ''}>${label}</a>`;
  };

  return `
    <div class="min-h-screen">
      <a href="#main-content" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-3 focus:font-semibold focus:text-ink-950 focus:shadow-lg">ข้ามไปยังเนื้อหาหลัก</a>
      <header class="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur">
        <div class="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:gap-4 sm:px-6 lg:px-8">
          <a href="/" class="flex shrink-0 items-center gap-2.5 font-semibold text-ink-950 sm:gap-3" aria-label="TypeScript 101 หน้าแรก">
            <span class="grid size-10 place-items-center rounded-xl bg-brand-600 font-mono text-sm font-bold text-white">TS</span>
            <span>TypeScript <span class="text-brand-600">101</span></span>
          </a>
          <div class="flex items-center gap-1.5 sm:gap-2">
            <nav class="flex items-center gap-1" aria-label="เมนูหลัก">
              ${navLink('/', 'หน้าแรก')}
              ${navLink('/modules', 'บทเรียน')}
            </nav>
            <button
              type="button"
              data-theme-toggle="${nextTheme}"
              aria-label="${toggleLabel}"
              aria-pressed="${String(currentTheme === 'dark')}"
              title="${toggleLabel}"
              class="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-line bg-canvas text-ink-950 shadow-xs transition hover:border-brand-500 hover:bg-brand-50 hover:text-brand-700"
            >
              ${currentTheme === 'dark' ? SUN_ICON : MOON_ICON}
            </button>
          </div>
        </div>
        ${showScrollProgress ? `
          <div
            class="h-1 w-full bg-line/60"
            role="progressbar"
            aria-label="ความคืบหน้าการอ่านหน้านี้"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow="0"
            data-scroll-progress-track
          >
            <div class="h-full w-0 bg-linear-to-r from-brand-500 via-brand-600 to-success transition-[width] duration-75" data-scroll-progress-bar></div>
          </div>
        ` : ''}
      </header>
      <main id="main-content" class="min-h-[calc(100vh-140px)]">${content}</main>
      <footer class="border-t border-line bg-surface">
        <div class="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span class="font-semibold text-ink-950">TypeScript 101</span>
          <span>เรียนรู้ TypeScript ผ่านการลงมือทำจริง · ภาษาไทยพร้อมศัพท์เทคนิคภาษาอังกฤษ</span>
        </div>
      </footer>
    </div>
  `;
}
