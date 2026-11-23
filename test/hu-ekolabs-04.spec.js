'use strict';

const { test, expect } = require('@playwright/test');

const EXPECTED_CARDS = [
  {
    category: 'SOFTWARE A MEDIDA · SAAS',
    title: 'Plataforma SaaS B2B',
    srcPart: 'project-saas.webp',
  },
  {
    category: 'DESARROLLO WEB · E-COMMERCE',
    title: 'Comercio digital',
    srcPart: 'project-ecommerce.webp',
  },
  {
    category: 'APP MÓVIL · UX/UI',
    title: 'Aplicación de servicios',
    srcPart: 'project-mobile.webp',
  },
];

async function scrollToProjects(page) {
  await page.goto('/');
  const section = page.locator('#proyectos');
  await section.scrollIntoViewIfNeeded();
  await expect(section).toBeVisible();
  // Ensure lazy-loaded images inside #proyectos load
  const imgs = section.locator('.project-card__img');
  const count = await imgs.count();
  for (let i = 0; i < count; i++) {
    await imgs.nth(i).scrollIntoViewIfNeeded();
    await expect(imgs.nth(i)).toHaveJSProperty('complete', true);
  }
}

test.describe('HU-EKOLabs-04: Casos de Estudio / Resultados Diseñados (#proyectos)', () => {
  test('Escenario 1 (Escritorio >= 1024px): 3 tarjetas de igual ancho (repeat(3, 1fr)), altura uniforme, imagen 16:10 y textos alineados a la izquierda', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop-1440', 'Escenario específico de escritorio (>= 1024px)');

    for (const vp of [
      { width: 1024, height: 768 },
      { width: 1440, height: 900 },
    ]) {
      await page.setViewportSize(vp);
      await scrollToProjects(page);

      const section = page.locator('#proyectos');
      await expect(section.locator('.projects-eyebrow')).toHaveText('PORTAFOLIO & CASOS DE ÉXITO');
      await expect(section.locator('#proyectos-title')).toHaveText('Resultados diseñados con estrategia y código');
      await expect(section.locator('.projects-subtitle')).toHaveText(
        'Casos reales donde combinamos diseño centrado en el usuario e ingeniería robusta.'
      );

      const grid = section.locator('.projects-grid');
      const gridStyles = await grid.evaluate((el) => {
        const cs = getComputedStyle(el);
        return {
          display: cs.display,
          alignItems: cs.alignItems,
          columns: cs.gridTemplateColumns.trim().split(/\s+/),
        };
      });

      expect(gridStyles.display).toBe('grid');
      expect(gridStyles.alignItems).toBe('stretch');
      expect(gridStyles.columns).toHaveLength(3);

      const colWidths = gridStyles.columns.map((c) => parseFloat(c));
      expect(Math.abs(colWidths[0] - colWidths[1])).toBeLessThanOrEqual(1);
      expect(Math.abs(colWidths[1] - colWidths[2])).toBeLessThanOrEqual(1);

      const cards = section.locator('.project-card');
      await expect(cards).toHaveCount(3);

      const boxes = [];
      for (let i = 0; i < 3; i++) {
        const card = cards.nth(i);
        await expect(card.locator('.project-card__category')).toHaveText(EXPECTED_CARDS[i].category);
        await expect(card.locator('.project-card__title')).toHaveText(EXPECTED_CARDS[i].title);

        const descText = (await card.locator('.project-card__desc').innerText()).trim();
        expect(descText.length).toBeGreaterThan(20);

        const textAlign = await card.evaluate((el) => getComputedStyle(el).textAlign);
        expect(textAlign).toBe('left');

        const box = await card.boundingBox();
        expect(box).not.toBeNull();
        boxes.push(box);

        // Verify 16:10 image container and loaded WebP with descriptive alt
        const media = card.locator('.project-card__media');
        const mediaBox = await media.boundingBox();
        expect(mediaBox).not.toBeNull();
        const ratio = mediaBox.width / mediaBox.height;
        expect(ratio).toBeGreaterThan(1.55);
        expect(ratio).toBeLessThan(1.65);

        const img = card.locator('.project-card__img');
        const src = await img.getAttribute('src');
        const alt = await img.getAttribute('alt');
        const naturalWidth = await img.evaluate((el) => el.naturalWidth);
        expect(src).toContain(EXPECTED_CARDS[i].srcPart);
        expect(alt && alt.trim().length).toBeGreaterThan(15);
        expect(naturalWidth).toBeGreaterThan(0);
      }

      // Uniform width and height across all 3 cards in the row
      expect(Math.abs(boxes[0].width - boxes[1].width)).toBeLessThanOrEqual(1);
      expect(Math.abs(boxes[1].width - boxes[2].width)).toBeLessThanOrEqual(1);
      expect(Math.abs(boxes[0].height - boxes[1].height)).toBeLessThanOrEqual(1);
      expect(Math.abs(boxes[1].height - boxes[2].height)).toBeLessThanOrEqual(1);
      // Same row (equal y)
      expect(Math.abs(boxes[0].y - boxes[1].y)).toBeLessThanOrEqual(1);
      expect(Math.abs(boxes[1].y - boxes[2].y)).toBeLessThanOrEqual(1);
    }
  });

  test('Escenario 2 (Tablet 768px y Móvil 375px): 1 columna (1fr), ancho máximo 100%, gap vertical 24px y relación 16:10 intacta', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === 'desktop-1440', 'Escenario específico de tablet y móvil');

    const viewport =
      testInfo.project.name === 'tablet-768'
        ? { width: 768, height: 1024 }
        : { width: 375, height: 812 };

    await page.setViewportSize(viewport);
    await scrollToProjects(page);

    const grid = page.locator('#proyectos .projects-grid');
    const gridInfo = await grid.evaluate((el) => {
      const cs = getComputedStyle(el);
      return {
        columns: cs.gridTemplateColumns.trim().split(/\s+/),
        rowGap: parseFloat(cs.rowGap),
        containerWidth: el.getBoundingClientRect().width,
      };
    });

    expect(gridInfo.columns).toHaveLength(1);
    expect(gridInfo.rowGap).toBe(24);

    const cards = page.locator('#proyectos .project-card');
    await expect(cards).toHaveCount(3);

    const boxes = [];
    for (let i = 0; i < 3; i++) {
      const box = await cards.nth(i).boundingBox();
      expect(box).not.toBeNull();
      expect(box.width).toBeLessThanOrEqual(gridInfo.containerWidth + 0.5);
      boxes.push(box);

      const mediaBox = await cards.nth(i).locator('.project-card__media').boundingBox();
      expect(mediaBox).not.toBeNull();
      const ratio = mediaBox.width / mediaBox.height;
      expect(ratio).toBeGreaterThan(1.55);
      expect(ratio).toBeLessThan(1.65);
    }

    // Stacked vertically with 24px gap
    expect(Math.abs(boxes[0].x - boxes[1].x)).toBeLessThanOrEqual(1);
    expect(Math.abs(boxes[1].x - boxes[2].x)).toBeLessThanOrEqual(1);
    expect(Math.abs(boxes[1].y - (boxes[0].y + boxes[0].height) - 24)).toBeLessThanOrEqual(1);
    expect(Math.abs(boxes[2].y - (boxes[1].y + boxes[1].height) - 24)).toBeLessThanOrEqual(1);

    // No horizontal overflow
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflow).toBe(false);
  });

  test('Escenario 3 (Caso de borde): Descripción > 3 líneas en escritorio crece en altura compartida sin desnivelar tarjetas', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop-1440', 'Escenario específico de escritorio (>= 1024px)');

    await page.setViewportSize({ width: 1440, height: 900 });
    await scrollToProjects(page);

    const cards = page.locator('#proyectos .project-card');
    const initialHeight = (await cards.nth(0).boundingBox()).height;

    await cards.nth(0).locator('.project-card__desc').evaluate((el) => {
      el.textContent =
        'Rediseñamos flujos operativos críticos, paneles analíticos en tiempo real y motores de automatización empresarial con integraciones ERP, reduciendo un 40% los tiempos de gestión diaria, eliminando cuellos de botella manuales y elevando la retención de equipos multidisciplinarios en múltiples regiones.';
    });

    const b0 = await cards.nth(0).boundingBox();
    const b1 = await cards.nth(1).boundingBox();
    const b2 = await cards.nth(2).boundingBox();

    expect(b0.height).toBeGreaterThan(initialHeight);
    expect(Math.abs(b0.height - b1.height)).toBeLessThanOrEqual(1);
    expect(Math.abs(b1.height - b2.height)).toBeLessThanOrEqual(1);
  });

  test('Escenario 4 (Interacción :hover): Imagen aplica scale(1.03) con transition 300ms ease sin desbordar overflow: hidden', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop-1440', 'Escenario de hover en escritorio');

    await page.setViewportSize({ width: 1440, height: 900 });
    await scrollToProjects(page);

    const cards = page.locator('#proyectos .project-card');
    for (let i = 0; i < 3; i++) {
      const card = cards.nth(i);
      const media = card.locator('.project-card__media');
      const img = card.locator('.project-card__img');

      const overflowStyles = await Promise.all([
        card.evaluate((el) => getComputedStyle(el).overflow),
        media.evaluate((el) => getComputedStyle(el).overflow),
        img.evaluate((el) => ({
          transitionDuration: getComputedStyle(el).transitionDuration,
          transitionProperty: getComputedStyle(el).transitionProperty,
        })),
      ]);

      expect(overflowStyles[0]).toBe('hidden');
      expect(overflowStyles[1]).toBe('hidden');
      expect(overflowStyles[2].transitionDuration).toBe('0.3s');

      const mediaBoxBefore = await media.boundingBox();
      await card.hover();
      await expect
        .poll(async () => img.evaluate((el) => getComputedStyle(el).transform))
        .toContain('matrix(1.03, 0, 0, 1.03');

      const mediaBoxAfter = await media.boundingBox();
      expect(Math.abs(mediaBoxAfter.width - mediaBoxBefore.width)).toBeLessThanOrEqual(0.5);
      expect(Math.abs(mediaBoxAfter.height - mediaBoxBefore.height)).toBeLessThanOrEqual(0.5);
    }
  });
});
