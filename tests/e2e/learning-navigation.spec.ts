import { expect, test } from '@playwright/test';

test('learner can navigate from home to modules and module details', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'เข้าสู่บทเรียน' }).click();
  await expect(page.getByRole('heading', { name: 'หลักสูตร TypeScript 101' })).toBeVisible();

  await page.getByRole('link', { name: /เข้าสู่บทเรียน/ }).first().click();
  await expect(page.getByRole('heading', { name: 'JavaScript to TypeScript' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'บทเรียนใน Module นี้' })).toBeVisible();
});

test('learner can open a lesson and move to the next lesson', async ({ page }) => {
  await page.goto('/modules/javascript-to-typescript');
  await page.getByRole('link', { name: /ทำไมต้องใช้ TypeScript/ }).click();

  await expect(page.getByRole('heading', { name: 'Lesson 01: ทำไมต้องใช้ TypeScript' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Learning Objectives' })).toBeVisible();

  await page.getByRole('link', { name: /บทถัดไป/ }).click();
  await expect(page.getByRole('heading', { name: 'Lesson 02: รู้จัก TypeScript Workflow' })).toBeVisible();
});

test('all Module 01 lessons follow the teaching-ready lesson structure', async ({ page }) => {
  const slugs = [
    '01-01-why-typescript',
    '01-02-typescript-workflow',
    '01-03-inference-and-annotations',
    '01-04-convert-javascript',
  ];

  for (const slug of slugs) {
    await page.goto(`/lessons/${slug}`);
    for (const heading of ['Learning Objectives', 'Prerequisites', 'Guided Practice', 'Common Mistakes', 'Exercise', 'Challenge', 'Knowledge Check', 'Summary', 'เกณฑ์ผ่าน']) {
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
  await page.goto('/lessons/01-01-why-typescript');
  const lessonMenu = page.locator('aside details');
  await expect(lessonMenu).toBeVisible();
  await expect(lessonMenu).not.toHaveAttribute('open', '');
  await lessonMenu.locator('summary').click();
  await expect(lessonMenu.getByRole('link', { name: /รู้จัก TypeScript Workflow/ })).toBeVisible();
});


test('desktop lesson layout keeps the course navigation beside the reading column', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/lessons/01-01-why-typescript');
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
  await page.goto('/this-route-does-not-exist');
  await expect(page.getByRole('heading', { name: 'ไม่พบหน้าที่ต้องการ' })).toBeVisible();
});

test('module list and lesson detail are responsive without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/modules');
  await expect(page.getByRole('heading', { name: 'หลักสูตร TypeScript 101' })).toBeVisible();

  const moduleOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(moduleOverflow).toBe(false);

  await page.goto('/lessons/01-01-why-typescript');
  const lessonOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(lessonOverflow).toBe(false);
});
