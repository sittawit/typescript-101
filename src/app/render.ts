import { renderSiteLayout } from './layouts/site-layout';
import { resolveRoute } from './router/router';
import { updateScrollProgress } from './scroll-progress';
import { renderBadge, renderButtonLink, renderCard, renderEmptyState } from './ui/components';
import { renderLessonDetail } from '../features/lessons/lesson-detail';
import { renderModuleDetail } from '../features/modules/module-detail';
import { renderModuleList } from '../features/modules/module-list';
import { renderInstructorRubric, renderProjectDetail } from '../features/projects/project-detail';
import { renderToolsPage } from '../features/tools/tools-page';

export function renderApp(root: HTMLElement): void {
  const activePath = window.location.hash.startsWith('#/')
    ? window.location.hash.slice(1)
    : '/';
  const route = resolveRoute(activePath);
  let content: string;

  switch (route.name) {
    case 'home':
      content = renderHome();
      break;
    case 'modules':
      content = renderModuleList();
      break;
    case 'tools':
      content = renderToolsPage();
      break;
    case 'module-detail':
      content = renderModuleDetail(route.slug);
      break;
    case 'lesson-detail':
      content = renderLessonDetail(route.slug);
      break;
    case 'project-detail':
      content = renderProjectDetail(route.slug);
      break;
    case 'instructor-rubric':
      content = renderInstructorRubric();
      break;
    case 'not-found':
      content = renderEmptyState({
        title: 'ไม่พบหน้าที่ต้องการ',
        description: 'ลิงก์อาจไม่ถูกต้อง หรือหน้านี้ถูกย้ายแล้ว',
        href: '/',
        linkText: 'กลับหน้าแรก',
      });
      break;
  }

  root.innerHTML = renderSiteLayout(content, activePath);
  window.scrollTo({ top: 0, behavior: 'instant' });
  updateScrollProgress();
}

function renderHome(): string {
  return `
    <section class="relative overflow-hidden border-b border-line bg-hero-bg text-hero-fg">
      <div class="pointer-events-none absolute -right-24 -top-32 size-96 rounded-full bg-brand-600/10 blur-3xl"></div>
      <div class="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:px-8 lg:py-24">
        <div>
          <p class="mb-5 inline-flex items-center gap-2 rounded-full border border-hero-line bg-canvas px-3 py-1.5 text-xs font-medium text-hero-accent"><span class="size-2 rounded-full bg-success"></span>Practical TypeScript Learning Path</p>
          <h1 class="max-w-3xl text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl">เริ่มจาก <span class="text-hero-accent">HTML & CSS</span><br />แล้วต่อยอดสู่ TypeScript</h1>
          <p class="mt-6 max-w-2xl text-base leading-8 text-hero-muted sm:text-lg">หลักสูตรภาษาไทย 12 สัปดาห์ เริ่มจาก HTML/CSS พื้นฐาน ต่อด้วย TypeScript, Design System, Tailwind, API และสร้างผลงานจริงด้วย VS Code</p>
          <div class="mt-9 flex flex-wrap gap-3">
            ${renderButtonLink({ href: '/modules', label: 'เข้าสู่บทเรียน', variant: 'primary', className: 'px-6 py-3 text-base' })}
            ${renderButtonLink({ href: '/modules/html-css-foundations', label: 'เริ่ม Phase 1', variant: 'outline-light', className: 'px-6 py-3 text-base' })}
          </div>
          <div class="mt-10 flex flex-wrap gap-2.5">
            ${renderBadge({ label: '12 Modules', tone: 'brand', className: 'border border-brand-500/20 px-3.5 py-1.5' })}
            ${renderBadge({ label: '12 สัปดาห์', tone: 'neutral', className: 'border border-line px-3.5 py-1.5' })}
            ${renderBadge({ label: 'VS Code Labs', tone: 'success', className: 'border border-success/20 px-3.5 py-1.5' })}
          </div>
        </div>
        <div class="rounded-2xl border border-line bg-code-bg p-5 text-code-foreground shadow-xl">
          <div class="flex items-center justify-between border-b border-line pb-4"><div class="flex items-center gap-2"><span class="size-3 rounded-full bg-danger"></span><span class="size-3 rounded-full bg-warning"></span><span class="size-3 rounded-full bg-success"></span></div><span class="font-mono text-xs text-muted">student.ts</span></div>
          <pre class="overflow-x-auto py-6 font-mono text-sm leading-7 text-code-foreground"><code><span class="text-code-keyword">interface</span> <span class="text-code-type">Student</span> {
  <span class="text-code-property">id</span>: <span class="text-code-type">number</span>;
  <span class="text-code-property">name</span>: <span class="text-code-type">string</span>;
  <span class="text-code-property">isActive</span>: <span class="text-code-type">boolean</span>;
}

<span class="text-code-keyword">const</span> student: <span class="text-code-type">Student</span> = {
  id: <span class="text-code-number">101</span>,
  name: <span class="text-code-string">'Student'</span>,
  isActive: <span class="text-code-number">true</span>,
};</code></pre>
          <div class="flex items-center justify-between rounded-lg bg-success-50 px-4 py-3 text-xs font-medium text-success"><span>Type checking enabled</span><span class="font-mono">✓ No errors</span></div>
        </div>
      </div>
    </section>
    <section class="mx-auto grid max-w-7xl gap-4 px-5 py-12 sm:grid-cols-3 sm:px-6 lg:px-8">
      ${renderCard({ className: 'p-6', content: '<p class="font-mono text-sm font-semibold text-brand-600">01 / LEARN</p><h2 class="mt-3 text-lg font-semibold">เรียนรู้เป็นขั้นตอน</h2><p class="mt-2 text-sm leading-6 text-muted">บทเรียนภาษาไทยพร้อมคำศัพท์เทคนิค ตัวอย่างโค้ด และแบบทดสอบ</p>' })}
      ${renderCard({ className: 'p-6', content: '<p class="font-mono text-sm font-semibold text-brand-600">02 / PRACTICE</p><h2 class="mt-3 text-lg font-semibold">ฝึกเขียนใน VS Code</h2><p class="mt-2 text-sm leading-6 text-muted">ทำ Lab ทีละขั้นตอนบนเครื่องจริง ใช้เครื่องมือเดียวกับงานพัฒนา</p>' })}
      ${renderCard({ className: 'p-6', content: '<p class="font-mono text-sm font-semibold text-brand-600">03 / BUILD</p><h2 class="mt-3 text-lg font-semibold">สร้างผลงานจริง</h2><p class="mt-2 text-sm leading-6 text-muted">ต่อยอดความรู้เป็น Mini Projects และ Capstone Project</p>' })}
    </section>
    <section class="mx-auto max-w-7xl px-5 pb-16 sm:px-6 lg:px-8">
      <div class="flex flex-wrap items-end justify-between gap-4"><div><p class="font-mono text-xs font-semibold tracking-widest text-brand-600">START LEARNING</p><h2 class="mt-2 text-2xl font-bold text-ink-950">เริ่มเรียน Phase 1</h2><p class="mt-2 text-sm leading-7 text-muted">เริ่มจาก HTML และ CSS (สัปดาห์ที่ 1–3) ก่อนต่อยอดสู่ TypeScript และการสร้างเว็บแอปพลิเคชัน</p></div><a href="/modules" class="text-sm font-semibold text-brand-600 hover:text-brand-700">ดูทุก Phase →</a></div>
      ${renderCard({
        tag: 'a',
        href: '/modules/html-css-foundations',
        interactive: true,
        className: 'mt-6 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between',
        content: '<div><span class="font-mono text-xs font-semibold text-brand-600">PHASE 01 · สัปดาห์ที่ 1–3 · พร้อมเรียน</span><h3 class="mt-2 text-xl font-semibold text-ink-950">Web Foundations — HTML & CSS</h3><p class="mt-2 text-sm leading-7 text-muted">3 สัปดาห์ · 10 บทเรียน · เริ่มต้นที่ HTML & CSS Foundations</p></div><span class="inline-flex rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white">เข้าสู่ Phase 1 →</span>',
      })}
    </section>
  `;
}
