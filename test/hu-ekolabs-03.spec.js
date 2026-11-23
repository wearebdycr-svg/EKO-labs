'use strict';

const { test, expect } = require('@playwright/test');

const EXPECTED_STEPS = [
  {
    num: '01',
    title: 'Descubrimiento & Estrategia',
    desc: 'Analizamos tus objetivos de negocio, usuarios y requerimientos técnicos para definir un alcance claro, prioridades y hoja de ruta sin ambigüedades.',
  },
  {
    num: '02',
    title: 'Prototipado UX/UI & Validación',
    desc: 'Diseñamos flujos y prototipos visuales interactivos para validar la experiencia de usuario y las decisiones clave antes de escribir una línea de código.',
  },
  {
    num: '03',
    title: 'Desarrollo & Arquitectura',
    desc: 'Construimos con código limpio, arquitectura escalable, pruebas automatizadas e integraciones seguras bajo entregas iterativas y medibles.',
  },
  {
    num: '04',
    title: 'Lanzamiento & Evolución',
    desc: 'Desplegamos a producción con monitoreo continuo, métricas de rendimiento y soporte evolutivo para acompañar el crecimiento del producto.',
  },
];

const EXPECTED_TECHS = [
  'Figma',
  'React',
  'Next.js',
  'Node.js',
  'TypeScript',
  'Flutter',
  'Python',
  'AWS',
  'OpenAI',
];

const DESKTOP_VIEWPORTS = [
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];

const MOBILE_VIEWPORTS = [
  { width: 360, height: 800 },
  { width: 640, height: 800 },
];

async function verifyContrastAA(page) {
  const results = await page
    .locator(
      '#proceso .process-intro__desc, #proceso .process-step__desc, #proceso .tech-strip__label, #proceso .tech-pill'
    )
    .evaluateAll((els) => {
      function parseRgba(str) {
        const m = str.match(/rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\s*\)/);
        if (!m) return null;
        return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] !== undefined ? Number(m[4]) : 1];
      }

      function compositeOver(fg, bg) {
        const a = fg[3];
        return [
          fg[0] * a + bg[0] * (1 - a),
          fg[1] * a + bg[1] * (1 - a),
          fg[2] * a + bg[2] * (1 - a),
        ];
      }

      function relativeLuminance([r, g, b]) {
        const linearize = (v) => {
          const s = v / 255;
          return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
        };
        const [R, G, B] = [linearize(r), linearize(g), linearize(b)];
        return 0.2126 * R + 0.7152 * G + 0.0722 * B;
      }

      function getEffectiveBg(el) {
        const layers = [];
        let cur = el;
        while (cur) {
          const bg = window.getComputedStyle(cur).backgroundColor;
          if (bg && bg !== 'transparent') {
            const parsed = parseRgba(bg);
            if (parsed && parsed[3] > 0) {
              layers.push(parsed);
              if (parsed[3] >= 1) break;
            }
          }
          cur = cur.parentElement;
        }
        let result = [11, 11, 20];
        for (let i = layers.length - 1; i >= 0; i--) {
          result = compositeOver(layers[i], result);
        }
        return result;
      }

      return els.map((el) => {
        const fgRaw = parseRgba(window.getComputedStyle(el).color);
        const bg = getEffectiveBg(el);
        const fg = fgRaw[3] < 1 ? compositeOver(fgRaw, bg) : [fgRaw[0], fgRaw[1], fgRaw[2]];
        const l1 = relativeLuminance(fg);
        const l2 = relativeLuminance(bg);
        const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
        return { fg, bg, ratio };
      });
    });

  expect(results).toHaveLength(15);
  for (const r of results) {
    expect(r.ratio).toBeGreaterThanOrEqual(4.5);
  }
}

test.describe('HU-EKOLabs-03: Metodología de Trabajo y Stack Tecnológico', () => {
  test('Escenario 1 — Escritorio (>= 1024px): layout 40%/60% sticky y 4 pasos ordenados con divisores sutiles', async ({ page, viewport }) => {
    test.skip(viewport.width < 1200, 'Se ejecuta en el proyecto desktop para probar 1024px, 1440px y 1920px');

    for (const vp of DESKTOP_VIEWPORTS) {
      await page.setViewportSize(vp);
      await page.goto('/', { waitUntil: 'domcontentloaded' });

      const section = page.locator('#proceso');
      await page.evaluate(() => {
        const el = document.querySelector('#proceso');
        window.scrollTo({ top: Math.max(0, el.offsetTop - 120), behavior: 'instant' });
      });
      await expect(section).toHaveAttribute('aria-labelledby', 'proceso-title');
      await expect(section.locator('#proceso-title')).toHaveText(
        'De la idea al lanzamiento, sin improvisaciones.'
      );

      const intro = section.locator('.process-intro');
      const list = section.locator('ol.process-list');
      const steps = list.locator('> li.process-step');

      await expect(steps).toHaveCount(4);

      for (let i = 0; i < EXPECTED_STEPS.length; i++) {
        const step = steps.nth(i);
        await expect(step.locator('.process-step__num')).toHaveText(EXPECTED_STEPS[i].num);
        await expect(step.locator('.process-step__title')).toHaveText(EXPECTED_STEPS[i].title);
        await expect(step.locator('.process-step__desc')).toHaveText(EXPECTED_STEPS[i].desc);

        const borders = await step.evaluate((el) => {
          const s = window.getComputedStyle(el);
          return {
            borderTopWidth: s.borderTopWidth,
            borderTopStyle: s.borderTopStyle,
            borderBottomWidth: s.borderBottomWidth,
          };
        });
        expect(borders.borderTopWidth).toBe('1px');
        expect(borders.borderTopStyle).toBe('solid');
        if (i === EXPECTED_STEPS.length - 1) {
          expect(borders.borderBottomWidth).toBe('1px');
        }
      }

      const introStyles = await intro.evaluate((el) => {
        const s = window.getComputedStyle(el);
        return { position: s.position, top: s.top };
      });
      expect(introStyles.position).toBe('sticky');
      expect(introStyles.top).toBe('104px');

      const introBox = await intro.boundingBox();
      const listBox = await list.boundingBox();
      expect(introBox).not.toBeNull();
      expect(listBox).not.toBeNull();

      expect(introBox.x).toBeLessThan(listBox.x);
      expect(Math.abs(introBox.y - listBox.y)).toBeLessThan(2);

      const totalWidth = introBox.width + listBox.width;
      expect(introBox.width / totalWidth).toBeGreaterThan(0.38);
      expect(introBox.width / totalWidth).toBeLessThan(0.42);

      await page.evaluate(() => {
        const layout = document.querySelector('#proceso .process-layout');
        const targetTop = layout.getBoundingClientRect().top + window.scrollY - 104 + 180;
        window.scrollTo({ top: targetTop, behavior: 'instant' });
      });
      const scrolledIntroBox = await intro.boundingBox();
      const scrolledListBox = await list.boundingBox();
      expect(scrolledIntroBox).not.toBeNull();
      expect(scrolledListBox).not.toBeNull();
      expect(scrolledListBox.y).toBeLessThan(listBox.y - 100);
      expect(Math.abs(scrolledIntroBox.y - 104)).toBeLessThanOrEqual(4);
    }
  });

  test('Escenario 2 — Escritorio (>= 1024px): 9 píldoras tecnológicas con SVG 16x16 alineadas en una sola fila centrada', async ({ page, viewport }) => {
    test.skip(viewport.width < 1200, 'Se ejecuta en el proyecto desktop para probar 1024px, 1440px y 1920px');

    for (const vp of DESKTOP_VIEWPORTS) {
      await page.setViewportSize(vp);
      await page.goto('/', { waitUntil: 'domcontentloaded' });

      const strip = page.locator('#proceso .tech-strip');
      await strip.scrollIntoViewIfNeeded();

      await expect(strip.locator('.tech-strip__label')).toHaveText(
        'TECNOLOGÍAS CON LAS QUE CONSTRUIMOS'
      );

      const list = strip.locator('ul.tech-list');
      const pills = list.locator('> li.tech-pill');
      await expect(pills).toHaveCount(9);

      const listStyles = await list.evaluate((el) => {
        const s = window.getComputedStyle(el);
        return {
          display: s.display,
          flexWrap: s.flexWrap,
          justifyContent: s.justifyContent,
        };
      });
      expect(listStyles.display).toBe('flex');
      expect(listStyles.flexWrap).toBe('nowrap');
      expect(listStyles.justifyContent).toBe('center');

      const containerBox = await page.locator('#proceso .container').boundingBox();
      expect(containerBox).not.toBeNull();

      const boxes = [];
      for (let i = 0; i < EXPECTED_TECHS.length; i++) {
        const pill = pills.nth(i);
        await expect(pill.locator('span')).toHaveText(EXPECTED_TECHS[i]);

        const svg = pill.locator('svg');
        await expect(svg).toHaveAttribute('aria-hidden', 'true');
        await expect(svg).toHaveAttribute('width', '16');
        await expect(svg).toHaveAttribute('height', '16');

        const box = await pill.boundingBox();
        expect(box).not.toBeNull();
        boxes.push(box);

        expect(box.x).toBeGreaterThanOrEqual(containerBox.x - 1);
        expect(box.x + box.width).toBeLessThanOrEqual(containerBox.x + containerBox.width + 1);
      }

      for (const box of boxes) {
        expect(Math.abs(box.y - boxes[0].y)).toBeLessThanOrEqual(2);
      }

      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(hasOverflow).toBe(false);
    }
  });

  test('Escenario 3a — Móvil (<= 640px: 360x800 y 640x800): píldoras envueltas centradas con gap 10px, altura >= 40px y sin scroll horizontal', async ({ page, viewport }) => {
    test.skip(viewport.width !== 360, 'Se ejecuta en el proyecto mobile para probar 360x800 y 640x800');

    for (const vp of MOBILE_VIEWPORTS) {
      await page.setViewportSize(vp);
      await page.goto('/', { waitUntil: 'domcontentloaded' });

      const section = page.locator('#proceso');
      await section.scrollIntoViewIfNeeded();

      const introBox = await section.locator('.process-intro').boundingBox();
      const stepsBox = await section.locator('ol.process-list').boundingBox();
      expect(introBox).not.toBeNull();
      expect(stepsBox).not.toBeNull();
      expect(introBox.y + introBox.height).toBeLessThanOrEqual(stepsBox.y + 1);

      const list = section.locator('ul.tech-list');
      const pills = list.locator('> li.tech-pill');
      await expect(pills).toHaveCount(9);

      const listStyles = await list.evaluate((el) => {
        const s = window.getComputedStyle(el);
        return {
          display: s.display,
          flexWrap: s.flexWrap,
          justifyContent: s.justifyContent,
          rowGap: s.rowGap,
          columnGap: s.columnGap,
        };
      });
      expect(listStyles.display).toBe('flex');
      expect(listStyles.flexWrap).toBe('wrap');
      expect(listStyles.justifyContent).toBe('center');
      expect(listStyles.rowGap).toBe('10px');
      expect(listStyles.columnGap).toBe('10px');

      const boxes = [];
      for (let i = 0; i < 9; i++) {
        const box = await pills.nth(i).boundingBox();
        expect(box).not.toBeNull();
        expect(box.height).toBeGreaterThanOrEqual(40);
        boxes.push(box);
      }

      expect(boxes[boxes.length - 1].y).toBeGreaterThan(boxes[0].y + 4);

      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(hasOverflow).toBe(false);
    }
  });

  test('Escenario 3b — Tablet (768x1024): 1 columna en proceso y píldoras centradas sin scroll horizontal', async ({ page, viewport }) => {
    test.skip(viewport.width !== 768, 'Se ejecuta en el proyecto tablet 768x1024');

    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const section = page.locator('#proceso');
    await section.scrollIntoViewIfNeeded();

    const introBox = await section.locator('.process-intro').boundingBox();
    const stepsBox = await section.locator('ol.process-list').boundingBox();
    expect(introBox).not.toBeNull();
    expect(stepsBox).not.toBeNull();
    expect(introBox.y + introBox.height).toBeLessThanOrEqual(stepsBox.y + 1);

    const list = section.locator('ul.tech-list');
    const listStyles = await list.evaluate((el) => {
      const s = window.getComputedStyle(el);
      return {
        display: s.display,
        flexWrap: s.flexWrap,
        justifyContent: s.justifyContent,
        rowGap: s.rowGap,
        columnGap: s.columnGap,
      };
    });
    expect(listStyles.display).toBe('flex');
    expect(listStyles.flexWrap).toBe('wrap');
    expect(listStyles.justifyContent).toBe('center');
    expect(listStyles.rowGap).toBe('16px');
    expect(listStyles.columnGap).toBe('16px');

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasOverflow).toBe(false);
  });

  test('Escenario 4 — Contraste WCAG AA (>= 4.5:1) en descripciones de las 4 fases (360px a 1920px)', async ({ page, viewport }) => {
    let viewportsToCheck;
    if (viewport.width === 360) {
      viewportsToCheck = MOBILE_VIEWPORTS;
    } else if (viewport.width === 768) {
      viewportsToCheck = [{ width: 768, height: 1024 }];
    } else {
      viewportsToCheck = DESKTOP_VIEWPORTS;
    }

    for (const vp of viewportsToCheck) {
      await page.setViewportSize(vp);
      await page.goto('/', { waitUntil: 'domcontentloaded' });
      await page.locator('#proceso').scrollIntoViewIfNeeded();
      await verifyContrastAA(page);
    }
  });
});
