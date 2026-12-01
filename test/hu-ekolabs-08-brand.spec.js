'use strict';

const { test, expect } = require('@playwright/test');

test.describe('Fase 8 (v1.1): Logotipo Oficial, Favicon y Tipografía', () => {
  test('Favicon oficial declarado y accesible en /assets/', async ({ page, request }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const icon32 = page.locator('head link[rel="icon"][sizes="32x32"]');
    const icon64 = page.locator('head link[rel="icon"][sizes="64x64"]');
    const appleIcon = page.locator('head link[rel="apple-touch-icon"]');

    await expect(icon32).toHaveAttribute('href', './assets/favicon-32.png');
    await expect(icon64).toHaveAttribute('href', './assets/favicon-64.png');
    await expect(appleIcon).toHaveAttribute('href', './assets/apple-touch-icon.png');

    for (const path of ['/assets/favicon-32.png', '/assets/favicon-64.png', '/assets/apple-touch-icon.png']) {
      const res = await request.get(path);
      expect(res.status()).toBe(200);
    }
  });

  test('Logotipo oficial (eko-emblem.png) renderizado en navbar y footer sin SVG provisional', async ({ page }) => {
    await page.goto('/', { waitUntil: 'load' });

    await expect(page.locator('svg.brand__emblem')).toHaveCount(0);

    const headerEmblem = page.locator('header .brand__emblem');
    const footerEmblem = page.locator('footer .brand__emblem');

    await expect(headerEmblem).toBeVisible();
    await expect(headerEmblem).toHaveAttribute('src', './assets/eko-emblem.png');

    await footerEmblem.scrollIntoViewIfNeeded();
    await expect(footerEmblem).toBeVisible();
    await expect(footerEmblem).toHaveAttribute('src', './assets/eko-emblem.png');

    const loaded = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img.brand__emblem'));
      return imgs.length === 2 && imgs.every((img) => img.complete && img.naturalWidth > 0);
    });
    expect(loaded).toBe(true);
  });

  test('Tipografía oficial de guía de marca aplicada (Space Grotesk, Inter, IBM Plex Mono)', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const fonts = await page.evaluate(() => {
      const h1Font = getComputedStyle(document.querySelector('h1.hero__title')).fontFamily;
      const bodyFont = getComputedStyle(document.body).fontFamily;
      const eyebrowFont = getComputedStyle(document.querySelector('.hero__eyebrow')).fontFamily;
      return { h1Font, bodyFont, eyebrowFont };
    });

    expect(fonts.h1Font).toContain('Space Grotesk');
    expect(fonts.bodyFont).toContain('Inter');
    expect(fonts.eyebrowFont).toContain('IBM Plex Mono');
  });

  test('Sin desbordamiento horizontal tras cambios de logotipo y tipografía', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasOverflow).toBe(false);
  });
});
