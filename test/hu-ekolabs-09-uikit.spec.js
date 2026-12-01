'use strict';

const { test, expect } = require('@playwright/test');

test.describe('Fase 9 (v1.1): Paleta, Botones, Inputs y Cristal Esmerilado', () => {
  test('Paleta oficial (#17162F canvas, #FAF3FF texto) aplicada en body', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(23, 22, 47)');
    await expect(page.locator('body')).toHaveCSS('color', 'rgb(250, 243, 255)');
  });

  test('Botones primarios cumplen geometría (altura >= 54px, radio 14px) y degradado', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const heroCyan = page.locator('.hero__actions .btn--cyan');
    await expect(heroCyan).toHaveCSS('border-radius', '14px');
    const cyanBox = await heroCyan.boundingBox();
    expect(cyanBox.height).toBeGreaterThanOrEqual(54);

    const bgImage = await heroCyan.evaluate((el) => getComputedStyle(el).backgroundImage);
    expect(bgImage).toContain('linear-gradient');
  });

  test('Inputs cumplen geometría (altura >= 54px, radio 10px) y foco azul #4568FF', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const nameInput = page.locator('#contact-name');
    await nameInput.scrollIntoViewIfNeeded();

    await expect(nameInput).toHaveCSS('border-radius', '10px');
    const box = await nameInput.boundingBox();
    expect(box.height).toBeGreaterThanOrEqual(54);

    await nameInput.focus();
    await expect(nameInput).toHaveCSS('border-color', 'rgb(69, 104, 255)');
  });

  test('Tarjetas aplican receta de cristal esmerilado (blur 24px y fondo rgba(41, 33, 69, 0.87))', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    for (const selector of ['.bento-card', '.project-card', '.contact-card']) {
      const card = page.locator(selector).first();
      await expect(card).toHaveCSS('background-color', 'rgba(41, 33, 69, 0.87)');
      const backdrop = await card.evaluate((el) => getComputedStyle(el).backdropFilter);
      expect(backdrop).toContain('blur(24px)');
    }
  });
});
