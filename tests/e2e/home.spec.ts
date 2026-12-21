import { expect, test } from '@playwright/test';

test('home page presents the course and a path into Week 01', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/TypeScript 101/);
  await expect(page.getByRole('heading', { name: /เริ่มจาก HTML & CSS/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'เริ่มเรียนสัปดาห์ที่ 1' })).toBeVisible();
  await expect(page.getByRole('link', { name: /เข้าสู่สัปดาห์ที่ 1/ })).toBeVisible();
});

test('home page fits a mobile viewport without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );

  expect(hasHorizontalOverflow).toBe(false);
});
