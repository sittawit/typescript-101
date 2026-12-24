import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { renderSiteLayout } from './layouts/site-layout';
import { calculateScrollProgress } from './scroll-progress';
import { applyTheme, getStoredTheme, setTheme } from './theme';
import { renderBadge, renderButtonLink, renderCard, renderEmptyState } from './ui/components';
import { enhanceResponsiveTables, hideQuizAnswers } from '../features/lessons/lesson-detail';
import { courseModules, coursePhases, findLesson, findModuleBySlug } from '../features/modules/module-data';
import { renderModuleList } from '../features/modules/module-list';
import { renderInstructorRubric, renderProjectDetail } from '../features/projects/project-detail';
import { renderToolsPage } from '../features/tools/tools-page';

describe('TypeScript 101 curriculum integrity', () => {
  it('defines 12 available modules with unique slugs and matching lesson markdown files', () => {
    expect(courseModules).toHaveLength(12);

    const lessonsDir = path.resolve(process.cwd(), 'src/content/lessons');
    const seenModuleSlugs = new Set<string>();
    const seenLessonSlugs = new Set<string>();

    for (const courseModule of courseModules) {
      expect(courseModule.status).toBe('available');
      expect(seenModuleSlugs.has(courseModule.slug)).toBe(false);
      seenModuleSlugs.add(courseModule.slug);

      for (const lesson of courseModule.lessons) {
        expect(seenLessonSlugs.has(lesson.slug)).toBe(false);
        seenLessonSlugs.add(lesson.slug);
        const markdownPath = path.join(lessonsDir, `${lesson.slug}.md`);
        expect(fs.existsSync(markdownPath)).toBe(true);
      }
    }
  });

  it('finds modules and lessons by slug and returns undefined for unknown slugs', () => {
    expect(findModuleBySlug('html-css-foundations')?.number).toBe(1);
    expect(findModuleBySlug('does-not-exist')).toBeUndefined();

    const foundLesson = findLesson('01-01-html-structure');
    expect(foundLesson?.courseModule.slug).toBe('html-css-foundations');
    expect(foundLesson?.index).toBe(0);
    expect(findLesson('unknown-lesson')).toBeUndefined();
  });

  it('groups all 12 modules into 4 sequential phases and renders them', () => {
    expect(coursePhases).toHaveLength(4);
    const phaseIds = new Set(coursePhases.map((phase) => phase.id));

    for (const courseModule of courseModules) {
      expect(phaseIds.has(courseModule.phase)).toBe(true);
    }

    const html = renderModuleList();
    expect(html).toContain('12 สัปดาห์');
    expect(html).not.toContain('8–12 สัปดาห์');
    for (const phase of coursePhases) {
      expect(html).toContain(phase.title);
    }
  });
});

describe('hideQuizAnswers', () => {
  it('wraps standalone paragraph answers and inline list answers in quiz-answer spans', () => {
    const input = [
      '<p><strong>เฉลย:</strong> 1-A, 2-B, 3-C</p>',
      '<p><strong>เฉลยสำหรับผู้เรียน:</strong> 1) B, 2) C</p>',
      '<p><strong>แนวคำตอบสำหรับผู้เรียน:</strong> อธิบาย Contract ของข้อมูล</p>',
      '<li>border-box รวมอะไร? เฉลย: content, <code>padding</code> และ border</li>',
    ].join('\n');

    const output = hideQuizAnswers(input);

    expect(output).toContain('<p><span class="quiz-answer" tabindex="0" title="ชี้เพื่อดูเฉลย"><strong>เฉลย:</strong> 1-A, 2-B, 3-C</span></p>');
    expect(output).toContain('<p><span class="quiz-answer" tabindex="0" title="ชี้เพื่อดูเฉลย"><strong>เฉลยสำหรับผู้เรียน:</strong> 1) B, 2) C</span></p>');
    expect(output).toContain('<p><span class="quiz-answer" tabindex="0" title="ชี้เพื่อดูเฉลย"><strong>แนวคำตอบสำหรับผู้เรียน:</strong> อธิบาย Contract ของข้อมูล</span></p>');
    expect(output).toContain('<li>border-box รวมอะไร? <span class="quiz-answer" tabindex="0" title="ชี้เพื่อดูเฉลย"><strong>เฉลย:</strong> content, <code>padding</code> และ border</span></li>');
  });
});

describe('enhanceResponsiveTables', () => {
  it('adds data-label attributes from table headers to body cells', () => {
    const input = [
      '<table>',
      '<thead><tr><th>Property</th><th>ตำแหน่ง</th></tr></thead>',
      '<tbody><tr><td><code>padding</code></td><td>ภายในเส้นขอบ</td></tr></tbody>',
      '</table>',
    ].join('');

    const output = enhanceResponsiveTables(input);

    expect(output).toContain('<td data-label="Property"><code>padding</code></td>');
    expect(output).toContain('<td data-label="ตำแหน่ง">ภายในเส้นขอบ</td>');
  });
});

describe('design system UI primitives and theme', () => {
  it('renders shared button, badge, card, and empty-state components', () => {
    const buttonHtml = renderButtonLink({ href: '/modules', label: 'เริ่มเรียน', variant: 'primary' });
    const badgeHtml = renderBadge({ label: 'พร้อมเรียน', tone: 'success' });
    const cardHtml = renderCard({ tag: 'a', href: '/modules', interactive: true, content: 'เนื้อหาการ์ด' });
    const emptyHtml = renderEmptyState({
      title: 'ไม่พบข้อมูล',
      description: 'ลองใหม่อีกครั้ง',
      href: '/',
      linkText: 'กลับหน้าแรก',
    });

    expect(buttonHtml).toContain('href="/modules"');
    expect(buttonHtml).toContain('bg-brand-600');
    expect(badgeHtml).toContain('bg-success-50');
    expect(cardHtml).toContain('<a href="/modules"');
    expect(cardHtml).toContain('bg-surface');
    expect(emptyHtml).toContain('ไม่พบข้อมูล');
    expect(emptyHtml).toContain('กลับหน้าแรก');
  });

  it('persists and applies light/dark theme mode on documentElement', () => {
    window.localStorage.clear();
    expect(getStoredTheme()).toBe('light');

    setTheme('dark');
    expect(getStoredTheme()).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

    applyTheme('light');
    expect(document.documentElement.hasAttribute('data-theme')).toBe(false);
  });

  it('calculates clamped scroll progress percentages excluding footer height', () => {
    expect(calculateScrollProgress(0, 800, 900)).toBe(0);
    expect(calculateScrollProgress(0, 2000, 1000)).toBe(0);
    expect(calculateScrollProgress(500, 2000, 1000)).toBe(50);
    expect(calculateScrollProgress(1200, 2000, 1000)).toBe(100);
    expect(calculateScrollProgress(800, 2000, 1000, 200)).toBe(100);
  });

  it('renders scroll progress bar only on lesson detail routes', () => {
    expect(renderSiteLayout('<p>Home</p>', '/')).not.toContain('data-scroll-progress-track');
    expect(renderSiteLayout('<p>Modules</p>', '/modules')).not.toContain('data-scroll-progress-track');
    expect(renderSiteLayout('<p>Lesson</p>', '/lessons/01-01-html-structure')).toContain('data-scroll-progress-track');
  });

  it('renders Phase 1 and Phase 2 homework links and project details', () => {
    const listHtml = renderModuleList();
    expect(listHtml).toContain('/projects/01-personal-profile-website');
    expect(listHtml).toContain('/projects/02-todo-application');

    expect(renderProjectDetail('01-personal-profile-website')).toContain('Personal Profile Website');
    expect(renderProjectDetail('unknown-project')).toContain('ไม่พบโจทย์การบ้านนี้');
    expect(renderInstructorRubric()).toContain('INSTRUCTOR RUBRIC');
    expect(renderToolsPage()).toContain('TOOLS & ENVIRONMENT');
  });
});
