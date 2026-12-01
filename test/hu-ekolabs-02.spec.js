'use strict';

const { test, expect } = require('@playwright/test');

test.describe('HU-EKOLabs-02: Bento Grid de Pilares Comerciales', () => {
  test('Escenario 1 — Escritorio (>= 1200px): 5 tarjetas en 2 filas asimétricas (60%/40% y 45%/30%/25%) con gap 20px', async ({ page, viewport }) => {
    test.skip(viewport.width < 1200, 'Desktop >= 1200px Bento Grid check');

    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const section = page.locator('#servicios');
    await section.scrollIntoViewIfNeeded();

    await expect(section.locator('h2.section__title')).toHaveText(
      'El ecosistema digital de tu empresa, bajo un mismo techo'
    );

    const grid = section.locator('.bento-grid');
    const cards = grid.locator('.bento-card');
    await expect(cards).toHaveCount(5);

    const gridStyles = await grid.evaluate((el) => {
      const style = window.getComputedStyle(el);
      return {
        display: style.display,
        gap: style.gap,
        rowGap: style.rowGap,
        columnGap: style.columnGap,
      };
    });

    expect(gridStyles.display).toBe('grid');
    expect(gridStyles.rowGap).toBe('20px');
    expect(gridStyles.columnGap).toBe('20px');

    const boxes = [];
    for (let i = 0; i < 5; i++) {
      const box = await cards.nth(i).boundingBox();
      expect(box).not.toBeNull();
      boxes.push(box);
    }

    // Fila 1: Card 1 y Card 2 alineadas arriba con proporción 60% / 40%
    expect(Math.abs(boxes[0].y - boxes[1].y)).toBeLessThan(2);
    const row1Total = boxes[0].width + boxes[1].width;
    expect(boxes[0].width / row1Total).toBeGreaterThan(0.58);
    expect(boxes[0].width / row1Total).toBeLessThan(0.62);
    expect(boxes[1].width / row1Total).toBeGreaterThan(0.38);
    expect(boxes[1].width / row1Total).toBeLessThan(0.42);

    // Fila 2: Card 3, Card 4 y Card 5 alineadas debajo con proporción 45% / 30% / 25%
    expect(boxes[2].y).toBeGreaterThan(boxes[0].y + boxes[0].height - 1);
    expect(Math.abs(boxes[2].y - boxes[3].y)).toBeLessThan(2);
    expect(Math.abs(boxes[3].y - boxes[4].y)).toBeLessThan(2);

    const row2Total = boxes[2].width + boxes[3].width + boxes[4].width;
    expect(row2Total > 0).toBe(true);
    expect(boxes[2].width / row2Total).toBeGreaterThan(0.43);
    expect(boxes[2].width / row2Total).toBeLessThan(0.47);
    expect(boxes[3].width / row2Total).toBeGreaterThan(0.28);
    expect(boxes[3].width / row2Total).toBeLessThan(0.32);
    expect(boxes[4].width / row2Total).toBeGreaterThan(0.23);
    expect(boxes[4].width / row2Total).toBeLessThan(0.27);
  });

  test('Escenario 1b — Tablet (768px–1199px): 2 columnas ("card1 card1" / "card2 card3" / "card4 card5") y Card 03 apilada', async ({ page, viewport }) => {
    test.skip(viewport.width < 768 || viewport.width >= 1200, 'Tablet 768px–1199px Bento Grid check');

    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const grid = page.locator('#servicios .bento-grid');
    await grid.scrollIntoViewIfNeeded();

    const cards = grid.locator('.bento-card');
    await expect(cards).toHaveCount(5);

    const boxes = [];
    for (let i = 0; i < 5; i++) {
      const box = await cards.nth(i).boundingBox();
      expect(box).not.toBeNull();
      boxes.push(box);
    }

    // Fila 1: Card 1 ocupa todo el ancho (2 columnas)
    expect(boxes[0].width).toBeGreaterThan(boxes[1].width * 1.5);

    // Fila 2: Card 2 y Card 3 en 2 columnas iguales debajo de Card 1
    expect(boxes[1].y).toBeGreaterThan(boxes[0].y + boxes[0].height - 1);
    expect(Math.abs(boxes[1].y - boxes[2].y)).toBeLessThan(2);
    expect(boxes[1].x).toBeLessThan(boxes[2].x);
    expect(Math.abs(boxes[1].width - boxes[2].width)).toBeLessThan(4);

    // Fila 3: Card 4 y Card 5 en 2 columnas iguales debajo de Fila 2
    expect(boxes[3].y).toBeGreaterThan(boxes[1].y + boxes[1].height - 1);
    expect(Math.abs(boxes[3].y - boxes[4].y)).toBeLessThan(2);
    expect(boxes[3].x).toBeLessThan(boxes[4].x);
    expect(Math.abs(boxes[3].width - boxes[4].width)).toBeLessThan(4);

    // Card 03 en Tablet debe apilar texto y visual verticalmente (sin columnas comprimidas)
    const card3Copy = await cards.nth(2).locator('.bento-card__copy').boundingBox();
    const card3Media = await cards.nth(2).locator('.bento-card__media').boundingBox();
    expect(card3Copy).not.toBeNull();
    expect(card3Media).not.toBeNull();
    expect(card3Copy.y + card3Copy.height).toBeLessThanOrEqual(card3Media.y + 1);
  });

  test('Escenario 2 — Clic en botón "↗" desplaza a #contacto y preselecciona el pilar en Tipo de proyecto', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const webCta = page.getByRole('button', { name: 'Cotizar Desarrollo Web Estratégico' });
    await webCta.scrollIntoViewIfNeeded();
    await webCta.click();

    const contactSection = page.locator('#contacto');
    const select = page.locator('#contact-type');

    await expect(select).toHaveValue('Desarrollo Web Estratégico');
    await expect(contactSection).toBeInViewport();
  });

  test('Escenario 3 — Móvil (< 768px): 1 columna en orden 01 al 05 sin recortar mockups ni desbordamiento', async ({ page, viewport }) => {
    test.skip(viewport.width >= 768, 'Mobile < 768px single-column check');

    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const grid = page.locator('#servicios .bento-grid');
    await grid.scrollIntoViewIfNeeded();

    const cards = grid.locator('.bento-card');
    await expect(cards).toHaveCount(5);

    const boxes = [];
    for (let i = 0; i < 5; i++) {
      const box = await cards.nth(i).boundingBox();
      expect(box).not.toBeNull();
      boxes.push(box);
    }

    // Todas en 1 sola columna y ordenadas verticalmente de la 01 a la 05
    for (let i = 0; i < 4; i++) {
      expect(Math.abs(boxes[i].x - boxes[i + 1].x)).toBeLessThan(2);
      expect(boxes[i].y).toBeLessThan(boxes[i + 1].y);
    }

    // Verificar que ningún mockup WebP se recorta ni excede su tarjeta
    const imgs = grid.locator('.bento-card__media img');
    const imgCount = await imgs.count();
    expect(imgCount).toBe(3);

    for (let i = 0; i < imgCount; i++) {
      const img = imgs.nth(i);
      await img.scrollIntoViewIfNeeded();
      await expect(img).toHaveAttribute('loading', 'lazy');
      await expect(img).toHaveAttribute('src', /\.webp$/);
      await expect
        .poll(async () =>
          img.evaluate((el) => el.complete && el.naturalWidth > 0)
        )
        .toBe(true);

      const imgBox = await img.boundingBox();
      expect(imgBox).not.toBeNull();
      expect(imgBox.x).toBeGreaterThanOrEqual(0);
      expect(imgBox.x + imgBox.width).toBeLessThanOrEqual(viewport.width + 1);
    }

    const noHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth
    );
    expect(noHorizontalOverflow).toBe(true);
  });

  test('Escenario 4 — Hover/Focus-Within resalta borde (rgba(132, 216, 255, 0.6)) y aria-label accesible', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const expectedLabels = [
      'Cotizar Desarrollo Web Estratégico',
      'Cotizar Aplicaciones Móviles',
      'Cotizar Consultoría UX/UI e Innovación',
      'Cotizar Software a Medida y Arquitectura',
      'Cotizar Soluciones con IA',
    ];

    const cards = page.locator('#servicios .bento-card');
    await expect(cards).toHaveCount(5);

    for (let i = 0; i < 5; i++) {
      const card = cards.nth(i);
      const cta = card.locator('.bento-card__cta');
      await expect(cta).toHaveAttribute('aria-label', expectedLabels[i]);

      await cta.scrollIntoViewIfNeeded();
      await card.hover();
      await expect(card).toHaveCSS('border-color', 'rgba(132, 216, 255, 0.6)');

      await page.mouse.move(0, 0);
      await cta.focus();

      // Esperar a que la transición de borde CSS termine
      await expect(card).toHaveCSS('border-color', 'rgba(132, 216, 255, 0.6)');
    }
  });
});
