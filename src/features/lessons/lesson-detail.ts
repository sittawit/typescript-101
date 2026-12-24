import DOMPurify from 'dompurify';
import { marked } from 'marked';
import { findLesson } from '../modules/module-data';

const lessonFiles = import.meta.glob<string>('../../content/lessons/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

/** Wrap quiz answer text after "เฉลย:" / "แนวคำตอบสำหรับผู้เรียน:" so it stays hidden until hovered or focused. */
export function hideQuizAnswers(html: string): string {
  return html
    .replace(
      /<p><strong>((?:เฉลย(?:สำหรับผู้เรียน)?|แนวคำตอบสำหรับผู้เรียน):)<\/strong>\s*([\s\S]+?)<\/p>/g,
      '<p><span class="quiz-answer" tabindex="0" title="ชี้เพื่อดูเฉลย"><strong>$1</strong> $2</span></p>',
    )
    .replace(
      /(<li>(?:(?!<\/?li\b)[\s\S])*?)(?:<strong>)?((?:เฉลย(?:สำหรับผู้เรียน)?|แนวคำตอบสำหรับผู้เรียน):)(?:<\/strong>)?\s*([\s\S]+?)(<\/li>)/g,
      '$1<span class="quiz-answer" tabindex="0" title="ชี้เพื่อดูเฉลย"><strong>$2</strong> $3</span>$4',
    );
}

/** Attach header labels to table cells so mobile viewports can stack rows without horizontal scrollbars. */
export function enhanceResponsiveTables(html: string): string {
  if (!html.includes('<table')) return html;

  const template = document.createElement('template');
  template.innerHTML = html;

  for (const table of template.content.querySelectorAll('table')) {
    const headers = Array.from(table.querySelectorAll('thead th')).map(
      (th) => th.textContent?.trim() ?? '',
    );
    if (headers.length === 0) continue;

    for (const row of table.querySelectorAll('tbody tr')) {
      row.querySelectorAll('td').forEach((cell, index) => {
        const label = headers[index];
        if (label) {
          cell.setAttribute('data-label', label);
        }
      });
    }
  }

  return template.innerHTML;
}

export function renderLessonDetail(slug: string): string {
  const result = findLesson(slug);

  if (!result) {
    return `
      <section class="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 class="text-2xl font-bold text-ink-950">ไม่พบบทเรียนนี้</h1>
        <p class="mt-3 text-muted">ลิงก์อาจไม่ถูกต้อง หรือบทเรียนยังไม่พร้อมใช้งาน</p>
        <a href="/modules" class="mt-6 inline-flex rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white">กลับไปหลักสูตร</a>
      </section>
    `;
  }

  const { courseModule, lesson, index } = result;
  const filePath = `../../content/lessons/${slug}.md`;
  const markdown = lessonFiles[filePath];

  if (!markdown) {
    return `
      <section class="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 class="text-2xl font-bold text-ink-950">เนื้อหาบทเรียนยังไม่พร้อม</h1>
        <a href="/modules/${courseModule.slug}" class="mt-6 inline-flex rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white">กลับไปหน้า Module</a>
      </section>
    `;
  }

  const html = enhanceResponsiveTables(
    hideQuizAnswers(DOMPurify.sanitize(marked.parse(markdown, { async: false }))),
  );
  const previous = courseModule.lessons[index - 1];
  const next = courseModule.lessons[index + 1];
  const lessonLinks = courseModule.lessons.map((item, itemIndex) => `
    <li><a href="/lessons/${item.slug}" class="flex min-h-11 gap-3 rounded-lg px-3 py-2.5 text-sm leading-6 transition ${item.slug === slug ? 'bg-brand-50 font-semibold text-brand-700' : 'text-muted hover:bg-canvas hover:text-ink-950'}" ${item.slug === slug ? 'aria-current="page"' : ''}><span class="font-mono text-xs">${String(itemIndex + 1).padStart(2, '0')}</span><span>${item.title}</span></a></li>
  `).join('');

  return `
    <div class="mx-auto grid max-w-7xl gap-5 px-4 py-6 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8 lg:px-8 lg:py-10">
      <aside class="h-fit rounded-2xl border border-line bg-surface p-4 lg:sticky lg:top-24 lg:p-5">
        <a href="/modules/${courseModule.slug}" class="text-xs font-semibold text-brand-600 hover:text-brand-700">← WEEK ${String(courseModule.number).padStart(2, '0')}</a>
        <details class="mt-3 lg:hidden">
          <summary class="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-lg bg-canvas px-3 py-2 text-sm font-semibold text-ink-950 marker:hidden">
            <span>รายการบทเรียน (${courseModule.lessons.length})</span><span class="text-brand-600" aria-hidden="true">⌄</span>
          </summary>
          <ol class="mt-2 space-y-1">${lessonLinks}</ol>
        </details>
        <div class="hidden lg:block">
          <h2 class="mt-3 font-semibold text-ink-950">${courseModule.title}</h2>
          <ol class="mt-5 space-y-1">${lessonLinks}</ol>
        </div>
      </aside>
      <article class="min-w-0 rounded-2xl border border-line bg-surface px-5 py-7 sm:px-8 sm:py-10">
        <div class="flex flex-wrap items-center gap-2 text-xs font-medium text-muted"><a href="/modules" class="hover:text-brand-600">หลักสูตร</a><span>/</span><a href="/modules/${courseModule.slug}" class="hover:text-brand-600">สัปดาห์ที่ ${String(courseModule.number).padStart(2, '0')}</a><span>/</span><span>บทเรียน ${index + 1}</span></div>
        <div class="mt-6 flex flex-wrap items-center justify-between gap-3">
          <span class="rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700">WEEK ${String(courseModule.number).padStart(2, '0')}</span>
          <span class="text-xs text-muted">เวลาเรียนประมาณ ${lesson.duration}</span>
        </div>
        <div class="prose-learning mt-7">${html}</div>
        <nav class="mt-10 grid gap-3 border-t border-line pt-6 sm:grid-cols-2" aria-label="นำทางบทเรียน">
          ${previous ? `<a href="/lessons/${previous.slug}" class="min-h-20 rounded-xl border border-line p-4 text-sm hover:border-brand-500/50"><span class="block text-xs text-muted">← บทก่อนหน้า</span><span class="mt-2 block font-semibold text-ink-950">${previous.title}</span></a>` : '<span></span>'}
          ${next ? `<a href="/lessons/${next.slug}" class="min-h-20 rounded-xl border border-line p-4 text-right text-sm hover:border-brand-500/50"><span class="block text-xs text-muted">บทถัดไป →</span><span class="mt-2 block font-semibold text-ink-950">${next.title}</span></a>` : `<a href="/modules/${courseModule.slug}" class="min-h-20 rounded-xl bg-brand-600 p-4 text-right text-sm text-white hover:bg-brand-700"><span class="block text-xs text-brand-100">จบบทเรียน</span><span class="mt-2 block font-semibold">กลับไปหน้า สัปดาห์ที่ →</span></a>`}
        </nav>
      </article>
    </div>
  `;
}
