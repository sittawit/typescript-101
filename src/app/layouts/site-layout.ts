export function renderSiteLayout(content: string, activePath: string): string {
  const navLink = (href: string, label: string): string => {
    const active = activePath === href || (href === '/modules' && activePath.startsWith('/modules/'));
    return `<a href="${href}" class="inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-brand-50 hover:text-brand-700 ${active ? 'bg-brand-50 text-brand-700' : 'text-muted'}" ${active ? 'aria-current="page"' : ''}>${label}</a>`;
  };

  return `
    <div class="min-h-screen">
      <a href="#main-content" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-3 focus:font-semibold focus:text-ink-950 focus:shadow-lg">ข้ามไปยังเนื้อหาหลัก</a>
      <header class="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur">
        <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
          <a href="/" class="flex shrink-0 items-center gap-3 font-semibold text-ink-950" aria-label="TypeScript 101 หน้าแรก">
            <span class="grid size-10 place-items-center rounded-xl bg-brand-600 font-mono text-sm font-bold text-white">TS</span>
            <span>TypeScript <span class="text-brand-600">101</span></span>
          </a>
          <nav class="flex items-center gap-1" aria-label="เมนูหลัก">
            ${navLink('/', 'หน้าแรก')}
            ${navLink('/modules', 'บทเรียน')}
          </nav>
        </div>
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
