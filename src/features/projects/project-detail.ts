import DOMPurify from 'dompurify';
import { marked } from 'marked';
import homeworkRubricMarkdown from '../../content/instructors/homework-rubric.md?raw';
import { renderBadge, renderCard, renderEmptyState } from '../../app/ui/components';
import { enhanceResponsiveTables } from '../lessons/lesson-detail';

const projectFiles = import.meta.glob<string>('../../content/projects/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export function renderProjectDetail(slug: string): string {
  const filePath = `../../content/projects/${slug}.md`;
  const markdown = projectFiles[filePath];

  if (!markdown) {
    return renderEmptyState({
      title: 'ไม่พบโจทย์การบ้านนี้',
      description: 'ลิงก์อาจไม่ถูกต้อง หรือโจทย์ยังไม่พร้อมใช้งาน',
      href: '/modules',
      linkText: 'กลับไปหลักสูตร',
    });
  }

  const html = enhanceResponsiveTables(
    DOMPurify.sanitize(marked.parse(markdown, { async: false })),
  );

  return `
    <section class="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <a href="/modules" class="text-sm font-medium text-brand-600 hover:text-brand-700">← กลับไปหลักสูตร</a>
      ${renderCard({
        tag: 'article',
        className: 'mt-6 px-5 py-7 sm:px-8 sm:py-10',
        content: `
          <div class="mb-6 flex flex-wrap items-center gap-2">
            ${renderBadge({ label: 'HOMEWORK · VS CODE LAB', tone: 'brand' })}
          </div>
          <div class="prose-learning">${html}</div>
        `,
      })}
    </section>
  `;
}

export function renderInstructorRubric(): string {
  const html = enhanceResponsiveTables(
    DOMPurify.sanitize(marked.parse(homeworkRubricMarkdown, { async: false })),
  );

  return `
    <section class="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <a href="/modules" class="text-sm font-medium text-brand-600 hover:text-brand-700">← กลับไปหลักสูตร</a>
      ${renderCard({
        tag: 'article',
        className: 'mt-6 px-5 py-7 sm:px-8 sm:py-10',
        content: `
          <div class="mb-6 flex flex-wrap items-center gap-2">
            ${renderBadge({ label: 'INSTRUCTOR RUBRIC', tone: 'success' })}
          </div>
          <div class="prose-learning">${html}</div>
        `,
      })}
    </section>
  `;
}
