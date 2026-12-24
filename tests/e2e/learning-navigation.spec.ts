import { courseModules } from '../../src/features/modules/module-data';
import { expect, test } from '@playwright/test';

test('learner can navigate from home to modules and module details', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'เข้าสู่บทเรียน' }).click();
  await expect(page.getByRole('heading', { name: 'หลักสูตร TypeScript 101' })).toBeVisible();

  await page.getByRole('link', { name: /เข้าสู่บทเรียน/ }).first().click();
  await expect(page.getByRole('heading', { name: 'HTML & CSS Foundations' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'บทเรียนในสัปดาห์นี้' })).toBeVisible();
});

test('learner can open a lesson and move to the next lesson', async ({ page }) => {
  await page.goto('/#/modules/html-css-foundations');
  await page.getByRole('link', { name: /HTML Structure และ Semantic Elements/ }).click();

  await expect(page.getByRole('heading', { name: 'HTML Structure และ Semantic Elements' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Learning Objectives' })).toBeVisible();

  await page.getByRole('link', { name: /บทถัดไป/ }).click();
  await expect(page.getByRole('heading', { name: 'Introduction to CSS' })).toBeVisible();
});

test('all Module 01 lessons follow the teaching-ready lesson structure', async ({ page }) => {
  const slugs = [
    '01-01-html-structure',
    '01-02-css-introduction',
    '01-03-css-selectors-specificity',
    '01-04-css-cascade-inheritance',
  ];

  for (const slug of slugs) {
    await page.goto(`/#/lessons/${slug}`);
    for (const heading of ['Learning Objectives', 'Prerequisites', 'Guided Practice', 'Common Mistakes', 'Summary']) {
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    }
  }
});

test('keyboard users can skip to main content and mobile lesson navigation is collapsible', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'ข้ามไปยังเนื้อหาหลัก' })).toBeFocused();

  const navLinkHeights = await page.locator('header nav a').evaluateAll((links) =>
    links.map((link) => Math.round(link.getBoundingClientRect().height)),
  );
  expect(navLinkHeights.every((height) => height >= 44)).toBe(true);

  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/#/lessons/01-01-html-structure');
  const lessonMenu = page.locator('aside details');
  await expect(lessonMenu).toBeVisible();
  await expect(lessonMenu).not.toHaveAttribute('open', '');
  await lessonMenu.locator('summary').click();
  await expect(lessonMenu.getByRole('link', { name: /Introduction to CSS/ })).toBeVisible();
});


test('desktop lesson layout keeps the course navigation beside the reading column', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/#/lessons/01-01-html-structure');
  const layout = await page.evaluate(() => {
    const sidebar = document.querySelector('aside');
    const article = document.querySelector('article');
    if (!sidebar || !article) return null;
    const side = sidebar.getBoundingClientRect();
    const content = article.getBoundingClientRect();
    return { sidebarRight: side.right, articleLeft: content.left, sidebarWidth: side.width, articleWidth: content.width };
  });
  expect(layout).not.toBeNull();
  expect(layout!.sidebarRight).toBeLessThan(layout!.articleLeft);
  expect(layout!.sidebarWidth).toBe(260);
  expect(layout!.articleWidth).toBeGreaterThan(800);
});

test('unknown routes show a not-found page', async ({ page }) => {
  await page.goto('/#/this-route-does-not-exist');
  await expect(page.getByRole('heading', { name: 'ไม่พบหน้าที่ต้องการ' })).toBeVisible();
});

test('module list and lesson detail are responsive without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/#/modules');
  await expect(page.getByRole('heading', { name: 'หลักสูตร TypeScript 101' })).toBeVisible();

  const moduleOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(moduleOverflow).toBe(false);

  await page.goto('/#/lessons/01-01-html-structure');
  const lessonOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(lessonOverflow).toBe(false);
});


test('All 12 modules expose complete lesson paths and render every lesson', async ({ page }) => {
  const modules = courseModules.filter((courseModule) => courseModule.number >= 1);
  expect(modules).toHaveLength(12);

  for (const courseModule of modules) {
    expect(courseModule.status).toBe('available');
    expect(courseModule.outcomes.length).toBeGreaterThan(0);
    expect(courseModule.lessons.length).toBeGreaterThan(0);

    await page.goto(`/#/modules/${courseModule.slug}`);
    await expect(page.getByRole('heading', { name: courseModule.title })).toBeVisible();

    for (const lesson of courseModule.lessons) {
      await page.goto(`/#/lessons/${lesson.slug}`);
      await expect(page.locator('article h1')).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Learning Objectives' })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Summary' })).toBeVisible();
    }
  }
});

test('native scrollbars use the thin design-system treatment', async ({ page }) => {
  await page.goto('/#/modules');
  const scrollbar = await page.evaluate(() => ({
    firefoxWidth: getComputedStyle(document.documentElement).scrollbarWidth,
    chromiumWidth: getComputedStyle(document.documentElement, '::-webkit-scrollbar').width,
  }));
  expect(scrollbar.firefoxWidth).toBe('thin');
  expect(scrollbar.chromiumWidth).toBe('6px');
});


test('hash routes survive refresh and browser back/forward navigation', async ({ page }) => {
  await page.goto('/#/modules');
  await expect(page.getByRole('heading', { name: 'หลักสูตร TypeScript 101' })).toBeVisible();

  await page.goto('/#/modules/html-css-foundations');
  await expect(page.getByRole('heading', { name: 'HTML & CSS Foundations' })).toBeVisible();

  await page.reload();
  await expect(page.getByRole('heading', { name: 'HTML & CSS Foundations' })).toBeVisible();

  await page.goBack();
  await expect(page.getByRole('heading', { name: 'หลักสูตร TypeScript 101' })).toBeVisible();

  await page.goForward();
  await expect(page.getByRole('heading', { name: 'HTML & CSS Foundations' })).toBeVisible();
});

test('local fonts load without requesting Google Fonts', async ({ page }) => {
  const externalFontRequests: string[] = [];
  page.on('request', (request) => {
    if (/fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(request.url())) {
      externalFontRequests.push(request.url());
    }
  });

  await page.goto('/');
  const fontStatus = await page.evaluate(async () => {
    await Promise.all([
      document.fonts.load('400 16px "Noto Sans Thai Variable"', 'ภาษาไทย'),
      document.fonts.load('400 16px "JetBrains Mono Variable"', 'const value = 101;'),
    ]);
    return {
      thai: document.fonts.check('400 16px "Noto Sans Thai Variable"', 'ภาษาไทย'),
      mono: document.fonts.check('400 16px "JetBrains Mono Variable"', 'const value = 101;'),
    };
  });

  expect(fontStatus.thai).toBe(true);
  expect(fontStatus.mono).toBe(true);

  await page.goto('/#/lessons/01-01-html-structure');
  const appliedFonts = await page.evaluate(() => ({
    ui: getComputedStyle(document.documentElement).fontFamily,
    code: getComputedStyle(document.querySelector('.prose-learning pre code')!).fontFamily,
  }));
  expect(appliedFonts.ui).toContain('Noto Sans Thai Variable');
  expect(appliedFonts.code).toContain('JetBrains Mono Variable');
  expect(externalFontRequests).toHaveLength(0);
});

test('lesson tables stack as cards on mobile without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/#/lessons/02-01-css-box-model');

  const tableMetrics = await page.evaluate(() => {
    const table = document.querySelector('.prose-learning table');
    const firstCell = document.querySelector('.prose-learning tbody td');
    if (!table || !firstCell) return null;
    return {
      cellDisplay: getComputedStyle(firstCell).display,
      dataLabel: firstCell.getAttribute('data-label'),
      tableScrollOverflow: table.scrollWidth > table.clientWidth,
      pageScrollOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    };
  });

  expect(tableMetrics).not.toBeNull();
  expect(tableMetrics!.cellDisplay).toBe('block');
  expect(tableMetrics!.dataLabel).toBe('Property');
  expect(tableMetrics!.tableScrollOverflow).toBe(false);
  expect(tableMetrics!.pageScrollOverflow).toBe(false);
});

test('scroll progress bar reaches 100% when scrolled to the bottom of a lesson', async ({ page }) => {
  await page.goto('/#/lessons/01-01-html-structure');
  const track = page.locator('[data-scroll-progress-track]');
  await expect(track).toHaveAttribute('aria-valuenow', '0');

  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(track).toHaveAttribute('aria-valuenow', '100');
});

test('mobile hamburger menu toggles and navigates to the tools guide', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');

  const menuButton = page.locator('button[data-mobile-menu-toggle]');
  const mobileNav = page.locator('#mobile-nav');
  await expect(menuButton).toBeVisible();
  await expect(mobileNav).toBeHidden();

  await menuButton.click();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
  await expect(mobileNav).toBeVisible();

  await mobileNav.getByRole('link', { name: 'เครื่องมือ' }).click();
  await expect(page.getByRole('heading', { name: /คู่มือเครื่องมือและสภาพแวดล้อม/ })).toBeVisible();
  await expect(mobileNav).toBeHidden();
});
