'use strict';

const { test, expect } = require('@playwright/test');

test.describe('HU-EKOLabs-01: EKO Labs Landing Page', () => {
  test('Escenario 1 — Escritorio >= 1024px: Navbar y Hero 2 columnas above the fold', async ({ page, viewport }) => {
    test.skip(viewport.width < 1024, 'Desktop-only above-the-fold 2-column check');

    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const header = page.locator('.site-header');
    const nav = page.locator('nav[aria-label="Navegación principal"]');
    await expect(header).toBeVisible();
    await expect(nav).toBeVisible();
    await expect(nav.locator('.brand')).toContainText('EKO');
    await expect(nav.locator('.brand')).toContainText('Labs');

    const expectedLinks = ['Servicios', 'Proyectos', 'Proceso', 'Nosotros', 'FAQ'];
    for (const label of expectedLinks) {
      await expect(nav.locator('.nav-link', { hasText: label })).toBeVisible();
    }
    await expect(nav.locator('a.nav-cta', { hasText: 'Iniciar proyecto ↗' })).toBeVisible();

    const heroTitle = page.locator('h1.hero__title');
    const heroSubtitle = page.locator('.hero__subtitle');
    const ctaPrimary = page.locator('a.btn--cyan', { hasText: 'Cotizar proyecto →' });
    const ctaSecondary = page.locator('a.btn--dark', { hasText: 'Explorar soluciones ⌄' });
    const heroVisual = page.locator('.hero-visual');
    const heroImg = page.locator('#hero-3d-img');

    await expect(heroTitle).toHaveText('Estudio de desarrollo e innovación digital');
    await expect(heroTitle).toBeVisible();
    await expect(heroSubtitle).toBeVisible();
    await expect(ctaPrimary).toBeVisible();
    await expect(ctaSecondary).toBeVisible();
    await expect(heroVisual).toBeVisible();
    await expect(heroImg).toBeVisible();

    const naturalWidth = await heroImg.evaluate((img) => img.naturalWidth);
    expect(naturalWidth).toBeGreaterThan(0);

    const contentBox = await page.locator('.hero__content').boundingBox();
    const visualBox = await heroVisual.boundingBox();
    expect(contentBox).not.toBeNull();
    expect(visualBox).not.toBeNull();

    // 2-column side-by-side layout
    expect(visualBox.x).toBeGreaterThan(contentBox.x);
    expect(Math.abs(visualBox.y - contentBox.y)).toBeLessThan(120);

    // Above the fold within 1440x900
    expect(Math.max(contentBox.y + contentBox.height, visualBox.y + visualBox.height)).toBeLessThanOrEqual(900);
  });

  test('Escenario 2 — Navegación por anclas con scroll suave hacia #contacto', async ({ page, viewport }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const scrollBehavior = await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior
    );
    expect(scrollBehavior).toBe('smooth');

    // Click primary Hero CTA: "Cotizar proyecto →"
    await page.locator('a.btn--cyan[href="#contacto"]').click();
    await expect(page.locator('#contacto')).toBeInViewport();
    await expect(page.locator('#contact-form')).toBeInViewport();

    // Reload to reset scroll position, then test Navbar CTA: "Iniciar proyecto ↗"
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const navToggle = page.locator('#nav-toggle');
    if (viewport.width < 1024) {
      await expect(navToggle).toBeVisible();
      await navToggle.click();
      await expect(navToggle).toHaveAttribute('aria-expanded', 'true');
    }

    await page.locator('a.nav-cta[href="#contacto"]').click();
    await expect(page.locator('#contacto')).toBeInViewport();
    await expect(page.locator('#contact-form')).toBeInViewport();

    if (viewport.width < 1024) {
      await expect(navToggle).toHaveAttribute('aria-expanded', 'false');
    }
  });

  test('Escenario 3 — Adaptabilidad móvil 360x800 y tablet 768x1024 sin desbordamiento', async ({ page, viewport }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const hasNoOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth
    );
    expect(hasNoOverflow).toBe(true);

    if (viewport.width === 360) {
      const contentBox = await page.locator('.hero__content').boundingBox();
      const visualBox = await page.locator('.hero-visual').boundingBox();
      expect(contentBox).not.toBeNull();
      expect(visualBox).not.toBeNull();

      // Hero stacks into 1 column on 360x800
      expect(visualBox.y).toBeGreaterThanOrEqual(contentBox.y + contentBox.height - 2);
      expect(Math.abs(visualBox.x - contentBox.x)).toBeLessThanOrEqual(20);
    }

    if (viewport.width < 1024) {
      const navToggle = page.locator('#nav-toggle');
      const navMenu = page.locator('#nav-menu');

      await expect(navToggle).toBeVisible();
      await expect(navToggle).toHaveAttribute('aria-expanded', 'false');
      await expect(navToggle).toHaveAttribute('aria-controls', 'nav-menu');

      await navToggle.click();
      await expect(navToggle).toHaveAttribute('aria-expanded', 'true');
      await expect(navMenu).toHaveClass(/is-open/);

      await page.keyboard.press('Escape');
      await expect(navToggle).toHaveAttribute('aria-expanded', 'false');
      await expect(navMenu).not.toHaveClass(/is-open/);
    }
  });

  test('Escenario 4A — Resiliencia 3D ante error HTTP 500', async ({ page, viewport }) => {
    await page.route('**/assets/hero-3d.jpg', (route) =>
      route.fulfill({ status: 500, body: 'Error' })
    );

    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const heroVisual = page.locator('.hero-visual');
    const heroImg = page.locator('#hero-3d-img');

    await expect(heroVisual).toHaveClass(/hero-visual--fallback/);
    await expect(heroImg).toHaveAttribute('aria-hidden', 'true');

    const minHeight = await heroVisual.evaluate((el) => getComputedStyle(el).minHeight);
    expect(minHeight).toBe('320px');

    const visualBox = await heroVisual.boundingBox();
    const contentBox = await page.locator('.hero__content').boundingBox();
    expect(visualBox).not.toBeNull();
    expect(contentBox).not.toBeNull();
    expect(visualBox.height).toBeGreaterThanOrEqual(320);
    expect(contentBox.x).toBeGreaterThanOrEqual(0);

    if (viewport.width >= 1024) {
      expect(contentBox.x).toBeLessThan(visualBox.x);
    } else {
      expect(contentBox.y + contentBox.height).toBeLessThanOrEqual(visualBox.y + 2);
    }
  });

  test('Escenario 4B — Resiliencia 3D ante timeout > 3000ms', async ({ page, viewport }) => {
    await page.clock.install();

    // Keep the SVG request pending beyond the 3000ms threshold
    await page.route('**/assets/hero-3d.jpg', () => {});

    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.clock.runFor(3100);

    const heroVisual = page.locator('.hero-visual');
    const heroImg = page.locator('#hero-3d-img');

    await expect(heroVisual).toHaveClass(/hero-visual--fallback/);
    await expect(heroImg).toHaveAttribute('aria-hidden', 'true');

    const minHeight = await heroVisual.evaluate((el) => getComputedStyle(el).minHeight);
    expect(minHeight).toBe('320px');

    const visualBox = await heroVisual.boundingBox();
    const contentBox = await page.locator('.hero__content').boundingBox();
    expect(visualBox).not.toBeNull();
    expect(contentBox).not.toBeNull();
    expect(visualBox.height).toBeGreaterThanOrEqual(320);
    expect(contentBox.x).toBeGreaterThanOrEqual(0);

    if (viewport.width >= 1024) {
      expect(contentBox.x).toBeLessThan(visualBox.x);
    } else {
      expect(contentBox.y + contentBox.height).toBeLessThanOrEqual(visualBox.y + 2);
    }
  });
});
