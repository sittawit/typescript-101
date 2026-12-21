import { courseModules } from './module-data';

export function renderModuleList(): string {
  const availableCount = courseModules.filter((courseModule) => courseModule.status === 'available').length;

  return `
    <section class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div class="max-w-3xl">
        <p class="font-mono text-xs font-semibold tracking-[0.18em] text-brand-600">LEARNING PATH</p>
        <h1 class="mt-3 text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl">หลักสูตร TypeScript 101</h1>
        <p class="mt-4 text-base leading-8 text-muted">เรียนเป็นลำดับ 12 สัปดาห์ ตั้งแต่ HTML/CSS พื้นฐาน ไปจนถึง TypeScript, Design System, Tailwind, API, Testing และ Capstone ใน VS Code</p>
        <div class="mt-6 flex flex-wrap gap-3 text-sm">
          <span class="rounded-full bg-brand-50 px-3 py-1.5 font-medium text-brand-700">12 Modules</span>
          <span class="rounded-full bg-canvas px-3 py-1.5 font-medium text-ink-800">8–12 สัปดาห์</span>
          <span class="rounded-full bg-canvas px-3 py-1.5 font-medium text-ink-800">${availableCount} Module พร้อมเรียน</span>
        </div>
      </div>
      <div class="mt-10 grid gap-4 md:grid-cols-2">
        ${courseModules.map((courseModule) => {
          const isAvailable = courseModule.status === 'available';
          const href = `/modules/${courseModule.slug}`;
          return `
            <article class="flex h-full flex-col rounded-2xl border border-line bg-surface p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-6">
              <div class="flex items-center justify-between gap-3">
                <span class="font-mono text-sm font-semibold text-brand-600">WEEK ${String(courseModule.number).padStart(2, '0')}</span>
                <span class="rounded-full px-3 py-1 text-xs font-semibold ${isAvailable ? 'bg-success-50 text-success' : 'bg-canvas text-muted'}">${isAvailable ? 'พร้อมเรียน' : 'เร็ว ๆ นี้'}</span>
              </div>
              <h2 class="mt-4 text-xl font-semibold text-ink-950">${courseModule.title}</h2>
              <p class="mt-2 flex-1 text-sm leading-7 text-muted">${courseModule.description}</p>
              <div class="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm">
                <span class="text-muted">${courseModule.duration}</span>
                ${isAvailable
                  ? `<a href="${href}" class="font-semibold text-brand-600 hover:text-brand-700">เข้าสู่บทเรียน <span aria-hidden="true">→</span></a>`
                  : '<span class="font-medium text-muted">ยังไม่เปิดเนื้อหา</span>'}
              </div>
            </article>
          `;
        }).join('')}
      </div>
    </section>
  `;
}
