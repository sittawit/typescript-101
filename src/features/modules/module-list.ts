import { courseModules, coursePhases, type CourseModule } from './module-data';

function renderModuleCard(courseModule: CourseModule): string {
  const isAvailable = courseModule.status === 'available';
  const href = `/modules/${courseModule.slug}`;

  return `
    <article class="flex h-full flex-col rounded-2xl border border-line bg-surface p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-6">
      <div class="flex items-center justify-between gap-3">
        <span class="font-mono text-sm font-semibold text-brand-600">WEEK ${String(courseModule.number).padStart(2, '0')}</span>
        <span class="rounded-full px-3 py-1 text-xs font-semibold ${isAvailable ? 'bg-success-50 text-success' : 'bg-canvas text-muted'}">${isAvailable ? 'พร้อมเรียน' : 'เร็ว ๆ นี้'}</span>
      </div>
      <h3 class="mt-4 text-xl font-semibold text-ink-950">${courseModule.title}</h3>
      <p class="mt-2 flex-1 text-sm leading-7 text-muted">${courseModule.description}</p>
      <div class="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm">
        <span class="text-muted">${courseModule.duration} · ${courseModule.lessons.length} บทเรียน</span>
        ${isAvailable
          ? `<a href="${href}" class="font-semibold text-brand-600 hover:text-brand-700">เข้าสู่บทเรียน <span aria-hidden="true">→</span></a>`
          : '<span class="font-medium text-muted">ยังไม่เปิดเนื้อหา</span>'}
      </div>
    </article>
  `;
}

export function renderModuleList(): string {
  const availableCount = courseModules.filter((courseModule) => courseModule.status === 'available').length;
  const totalLessons = courseModules.reduce((sum, courseModule) => sum + courseModule.lessons.length, 0);

  return `
    <section class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div class="max-w-3xl">
        <p class="font-mono text-xs font-semibold tracking-[0.18em] text-brand-600">LEARNING PATH</p>
        <h1 class="mt-3 text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl">หลักสูตร TypeScript 101</h1>
        <p class="mt-4 text-base leading-8 text-muted">เรียนเป็นลำดับ 12 สัปดาห์ แบ่งเป็น 4 หมวดหมู่ ตั้งแต่ HTML/CSS พื้นฐาน ไปจนถึง TypeScript, Design System, Tailwind, API, Testing และ Capstone ใน VS Code</p>
        <div class="mt-6 flex flex-wrap gap-3 text-sm">
          <span class="rounded-full bg-brand-50 px-3 py-1.5 font-medium text-brand-700">4 Phases · 12 Modules</span>
          <span class="rounded-full bg-canvas px-3 py-1.5 font-medium text-ink-800">12 สัปดาห์</span>
          <span class="rounded-full bg-canvas px-3 py-1.5 font-medium text-ink-800">${availableCount} Module พร้อมเรียน (${totalLessons} บทเรียน)</span>
        </div>
      </div>
      <div class="mt-10 space-y-12">
        ${coursePhases.map((phase) => {
          const phaseModules = courseModules.filter((courseModule) => courseModule.phase === phase.id);
          const phaseLessons = phaseModules.reduce((sum, courseModule) => sum + courseModule.lessons.length, 0);

          return `
            <section aria-labelledby="phase-${phase.id}" class="space-y-5">
              <div class="flex flex-col gap-2 border-b border-line pb-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p class="font-mono text-xs font-semibold tracking-[0.16em] text-brand-600">PHASE ${String(phase.number).padStart(2, '0')} · ${phase.weekRange}</p>
                  <h2 id="phase-${phase.id}" class="mt-1.5 text-2xl font-bold text-ink-950">${phase.title}</h2>
                  <p class="mt-1.5 max-w-3xl text-sm leading-7 text-muted">${phase.description}</p>
                </div>
                <span class="shrink-0 self-start rounded-full bg-canvas px-3 py-1 text-xs font-semibold text-ink-800 sm:self-end">${phaseModules.length} สัปดาห์ · ${phaseLessons} บทเรียน</span>
              </div>
              <div class="grid gap-4 md:grid-cols-2">
                ${phaseModules.map(renderModuleCard).join('')}
              </div>
            </section>
          `;
        }).join('')}
      </div>
    </section>
  `;
}
