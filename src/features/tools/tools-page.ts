import DOMPurify from 'dompurify';
import { marked } from 'marked';
import toolsGuideMarkdown from '../../content/tools/getting-started.md?raw';
import { renderBadge, renderCard, renderSidebarCard } from '../../app/ui/components';
import { enhanceResponsiveTables } from '../lessons/lesson-detail';

const TOOL_SECTIONS = [
  { id: 'vscode', prefix: '01', label: 'Visual Studio Code' },
  { id: 'devtools', prefix: '02', label: 'Browser DevTools' },
  { id: 'nodejs-npm', prefix: '03', label: 'Node.js, npm & Vite' },
  { id: 'typescript-cli', prefix: '04', label: 'TypeScript & tsc' },
  { id: 'git-github', prefix: '05', label: 'Git & GitHub' },
  { id: 'checklist', prefix: '06', label: 'Checklist ก่อนส่งงาน' },
];

export function renderToolsPage(): string {
  const html = enhanceResponsiveTables(
    DOMPurify.sanitize(marked.parse(toolsGuideMarkdown, { async: false })),
  );

  return `
    <div class="mx-auto grid max-w-7xl gap-5 px-4 py-6 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8 lg:px-8 lg:py-10">
      ${renderSidebarCard({
        backHref: '/modules',
        backLabel: '← กลับไปหลักสูตร',
        title: 'คู่มือเครื่องมือ',
        mobileSummary: `หัวข้อเครื่องมือ (${TOOL_SECTIONS.length})`,
        items: TOOL_SECTIONS.map((section, index) => ({
          href: `#${section.id}`,
          prefix: section.prefix,
          label: section.label,
          active: index === 0,
        })),
      })}
      ${renderCard({
        tag: 'article',
        className: 'min-w-0 px-5 py-7 sm:px-8 sm:py-10',
        content: `
          <div class="mb-6 flex flex-wrap items-center gap-2">
            ${renderBadge({ label: 'TOOLS & ENVIRONMENT', tone: 'brand' })}
            ${renderBadge({ label: 'VS CODE · DEVTOOLS · NPM · TSC · GIT', tone: 'neutral', className: 'border border-line' })}
          </div>
          <div class="prose-learning">${html}</div>
        `,
      })}
    </div>
  `;
}
