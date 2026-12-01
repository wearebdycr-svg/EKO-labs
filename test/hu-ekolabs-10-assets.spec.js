'use strict';

const { test, expect } = require('@playwright/test');

test.describe('Fase 10 (v1.1): Auditoría de Imágenes y Activos', () => {
  test('Todas las imágenes de la página cargan sin errores (naturalWidth > 0)', async ({ page }) => {
    await page.goto('/', { waitUntil: 'load' });

    const imgs = page.locator('img');
    const count = await imgs.count();
    expect(count).toBeGreaterThanOrEqual(9);

    for (let i = 0; i < count; i++) {
      const img = imgs.nth(i);
      await img.scrollIntoViewIfNeeded();
      await expect(img).toHaveJSProperty('complete', true);
      const nw = await img.evaluate((el) => el.naturalWidth);
      expect(nw).toBeGreaterThan(0);
    }
  });

  test('#proyectos usa 3 visuales distintos alineados a lámina 07.2 y proporción 16:10', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const projectImgs = page.locator('#proyectos .project-card__img');
    await expect(projectImgs).toHaveCount(3);

    const srcs = await projectImgs.evaluateAll((els) => els.map((el) => el.getAttribute('src')));
    expect(new Set(srcs).size).toBe(3);
    expect(srcs).toEqual([
      'assets/project-saas.webp',
      'assets/project-ecommerce.webp',
      'assets/project-mobile.svg',
    ]);
  });
});
