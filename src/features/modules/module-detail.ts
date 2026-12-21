import { findModuleBySlug } from './module-data';

export function renderModuleDetail(slug: string): string {
  const courseModule = findModuleBySlug(slug);

  if (!courseModule) {
    return renderMessage('ไม่พบ Module นี้', 'Module ที่ต้องการอาจไม่มีอยู่ในหลักสูตร', '/modules', 'กลับไปหน้าหลักสูตร');
  }

  if (courseModule.status !== 'available') {
    return renderMessage('Module นี้ยังไม่เปิดให้เรียน', 'เนื้อหากำลังอยู่ในแผนการพัฒนา สามารถกลับไปดู Module อื่นได้', '/modules', 'ดูหลักสูตรทั้งหมด');
  }

  return `
    <section class="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <a href="/modules" class="text-sm font-medium text-brand-600 hover:text-brand-700">← กลับไปหลักสูตร</a>
      <div class="mt-7 rounded-2xl bg-ink-950 p-6 text-white sm:p-9">
        <p class="font-mono text-xs font-semibold tracking-[0.18em] text-brand-100">MODULE ${String(courseModule.number).padStart(2, '0')} · ${courseModule.duration}</p>
        <h1 class="mt-4 text-3xl font-bold sm:text-4xl">${courseModule.title}</h1>
        <p class="mt-4 max-w-3xl text-sm leading-8 text-white/70 sm:text-base">${courseModule.description}</p>
      </div>
      <section class="mt-8 rounded-2xl border border-line bg-surface p-6 sm:p-8" aria-labelledby="outcomes-heading">
        <h2 id="outcomes-heading" class="text-lg font-semibold text-ink-950">เมื่อเรียนจบ Module นี้ คุณจะสามารถ</h2>
        <ul class="mt-4 grid gap-3 sm:grid-cols-2">
          ${courseModule.outcomes.map((outcome) => `<li class="flex gap-3 text-sm leading-7 text-muted"><span class="mt-1 text-success" aria-hidden="true">✓</span><span>${outcome}</span></li>`).join('')}
        </ul>
      </section>
      <section class="mt-10" aria-labelledby="lessons-heading">
        <div class="flex flex-wrap items-end justify-between gap-3">
          <div><p class="font-mono text-xs font-semibold tracking-widest text-brand-600">LESSON CONTENT</p><h2 id="lessons-heading" class="mt-2 text-2xl font-bold text-ink-950">บทเรียนใน Module นี้</h2></div>
          <span class="text-sm text-muted">${courseModule.lessons.length} บทเรียน</span>
        </div>
        <ol class="mt-5 space-y-3">
          ${courseModule.lessons.map((lesson, index) => `
            <li>
              <a href="/lessons/${lesson.slug}" class="group flex items-start gap-4 rounded-xl border border-line bg-surface p-5 transition hover:border-brand-500/50 hover:shadow-sm">
                <span class="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-50 font-mono text-sm font-semibold text-brand-700">${String(index + 1).padStart(2, '0')}</span>
                <span class="min-w-0 flex-1">
                  <span class="block font-semibold text-ink-950 group-hover:text-brand-700">${lesson.title}</span>
                  <span class="mt-1 block text-sm leading-6 text-muted">${lesson.description}</span>
                  <span class="mt-2 block text-xs text-muted">${lesson.duration}</span>
                </span>
                <span class="mt-2 text-brand-600" aria-hidden="true">→</span>
              </a>
            </li>
          `).join('')}
        </ol>
      </section>
    </section>
  `;
}

function renderMessage(title: string, description: string, href: string, linkText: string): string {
  return `
    <section class="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
      <h1 class="text-2xl font-bold text-ink-950">${title}</h1>
      <p class="mt-3 leading-7 text-muted">${description}</p>
      <a href="${href}" class="mt-6 inline-flex rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700">${linkText}</a>
    </section>
  `;
}
