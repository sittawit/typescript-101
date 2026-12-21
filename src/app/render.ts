import { renderSiteLayout } from './layouts/site-layout';
import { resolveRoute } from './router/router';
import { renderLessonDetail } from '../features/lessons/lesson-detail';
import { renderModuleDetail } from '../features/modules/module-detail';
import { renderModuleList } from '../features/modules/module-list';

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
    case 'module-detail':
      content = renderModuleDetail(route.slug);
      break;
    case 'lesson-detail':
      content = renderLessonDetail(route.slug);
      break;
    case 'not-found':
      content = '<section class="mx-auto max-w-3xl px-4 py-20 text-center"><h1 class="text-3xl font-bold">ไม่พบหน้าที่ต้องการ</h1><a class="mt-6 inline-flex text-brand-600" href="/">กลับหน้าแรก</a></section>';
      break;
  }

  root.innerHTML = renderSiteLayout(content, activePath);
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderHome(): string {
  return `
    <section class="relative overflow-hidden bg-ink-950 text-white">
      <div class="pointer-events-none absolute -right-24 -top-32 size-96 rounded-full bg-brand-600/20 blur-3xl"></div>
      <div class="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:px-8 lg:py-24">
        <div>
          <p class="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-brand-100"><span class="size-2 rounded-full bg-success"></span>Practical TypeScript Learning Path</p>
          <h1 class="max-w-3xl text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl">เปลี่ยนพื้นฐาน JavaScript<br />ให้เป็น <span class="text-brand-100">TypeScript</span> ที่ใช้งานจริง</h1>
          <p class="mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">หลักสูตรภาษาไทยสำหรับผู้มีพื้นฐาน HTML, CSS และ JavaScript เรียนรู้ Type System, DOM, API, Testing และสร้างเว็บไซต์จริงด้วย VS Code</p>
          <div class="mt-9 flex flex-wrap gap-3">
            <a href="/modules" class="rounded-lg bg-brand-500 px-6 py-3 font-semibold text-white transition hover:bg-brand-600">เข้าสู่บทเรียน</a>
            <a href="/modules/javascript-to-typescript" class="rounded-lg border border-white/20 px-6 py-3 font-semibold text-white transition hover:bg-white/10">เริ่ม Module 01</a>
          </div>
          <div class="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm text-white/70"><span>10 Modules</span><span>8–12 สัปดาห์</span><span>VS Code Labs</span></div>
        </div>
        <div class="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur">
          <div class="flex items-center justify-between border-b border-white/10 pb-4"><div class="flex items-center gap-2"><span class="size-3 rounded-full bg-rose-400"></span><span class="size-3 rounded-full bg-amber-300"></span><span class="size-3 rounded-full bg-success"></span></div><span class="font-mono text-xs text-white/50">student.ts</span></div>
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
          <div class="flex items-center justify-between rounded-lg bg-success/10 px-4 py-3 text-xs text-success-light"><span>Type checking enabled</span><span class="font-mono">✓ No errors</span></div>
        </div>
      </div>
    </section>
    <section class="mx-auto grid max-w-7xl gap-4 px-5 py-12 sm:grid-cols-3 sm:px-6 lg:px-8">
      <article class="rounded-xl border border-line bg-surface p-6"><p class="font-mono text-sm font-semibold text-brand-600">01 / LEARN</p><h2 class="mt-3 text-lg font-semibold">เรียนรู้เป็นขั้นตอน</h2><p class="mt-2 text-sm leading-6 text-muted">บทเรียนภาษาไทยพร้อมคำศัพท์เทคนิค ตัวอย่างโค้ด และแบบทดสอบ</p></article>
      <article class="rounded-xl border border-line bg-surface p-6"><p class="font-mono text-sm font-semibold text-brand-600">02 / PRACTICE</p><h2 class="mt-3 text-lg font-semibold">ฝึกเขียนใน VS Code</h2><p class="mt-2 text-sm leading-6 text-muted">ทำ Lab ทีละขั้นตอนบนเครื่องจริง ใช้เครื่องมือเดียวกับงานพัฒนา</p></article>
      <article class="rounded-xl border border-line bg-surface p-6"><p class="font-mono text-sm font-semibold text-brand-600">03 / BUILD</p><h2 class="mt-3 text-lg font-semibold">สร้างผลงานจริง</h2><p class="mt-2 text-sm leading-6 text-muted">ต่อยอดความรู้เป็น Mini Projects และ Capstone Project</p></article>
    </section>
    <section class="mx-auto max-w-7xl px-5 pb-16 sm:px-6 lg:px-8">
      <div class="flex flex-wrap items-end justify-between gap-4"><div><p class="font-mono text-xs font-semibold tracking-widest text-brand-600">START LEARNING</p><h2 class="mt-2 text-2xl font-bold text-ink-950">เริ่มเรียนจาก Module 01</h2><p class="mt-2 text-sm leading-7 text-muted">ปูพื้นฐานการเปลี่ยนจาก JavaScript ไปสู่ TypeScript อย่างเป็นระบบ</p></div><a href="/modules" class="text-sm font-semibold text-brand-600 hover:text-brand-700">ดูทุก Module →</a></div>
      <a href="/modules/javascript-to-typescript" class="mt-6 flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6 transition hover:border-brand-500/50 hover:shadow-md sm:flex-row sm:items-center sm:justify-between">
        <div><span class="font-mono text-xs font-semibold text-brand-600">MODULE 01 · พร้อมเรียน</span><h3 class="mt-2 text-xl font-semibold text-ink-950">JavaScript to TypeScript</h3><p class="mt-2 text-sm leading-7 text-muted">4 บทเรียน · ประมาณ 1 สัปดาห์</p></div><span class="inline-flex rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white">เข้าสู่ Module →</span>
      </a>
    </section>
  `;
}
