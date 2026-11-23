'use strict';

const { test, expect } = require('@playwright/test');

function relativeLuminance(rgbString) {
  const match = rgbString.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!match) return 0;
  const [r, g, b] = [Number(match[1]), Number(match[2]), Number(match[3])].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(fgRgb, bgRgb) {
  const l1 = relativeLuminance(fgRgb);
  const l2 = relativeLuminance(bgRgb);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

async function scrollToFooter(page) {
  await page.goto('/');
  const footer = page.locator('footer.site-footer');
  await footer.scrollIntoViewIfNeeded();
  await expect(footer).toBeVisible();
  return footer;
}

test.describe('HU-EKOLabs-06: Cierre de Marca (Callout Final) y Footer Institucional', () => {
  test('Escenario 1 (Renderizado en escritorio >= 1024px): titular alineado a la izquierda sobre línea divisoria y Footer en 3 áreas', async ({ page }, testInfo) => {
    test.skip(page.viewportSize().width < 1024, `Solo aplica en escritorio (>= 1024px), viewport actual: ${testInfo.project.name}`);

    const footer = await scrollToFooter(page);
    const closing = page.locator('#cierre');
    await expect(closing).toBeVisible();

    await expect(closing.locator('.closing-callout__eyebrow')).toHaveText('¿LISTO PARA EMPEZAR?');
    const title = closing.locator('#closing-title');
    await expect(title).toHaveText("Let's build something that moves you forward.");
    await expect(closing.locator('.closing-callout__subtitle')).toHaveText(
      'Transformemos tu visión en un producto digital escalable y de alto rendimiento.'
    );

    const titleAlign = await title.evaluate((el) => getComputedStyle(el).textAlign);
    expect(titleAlign).toBe('left');

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasHorizontalOverflow).toBe(false);

    const footerBorderTop = await footer.evaluate((el) => parseFloat(getComputedStyle(el).borderTopWidth));
    expect(footerBorderTop).toBeGreaterThanOrEqual(1);

    const brand = footer.locator('.footer-brand');
    const nav = footer.locator('nav[aria-label="Navegación secundaria"]');
    const cta = nav.locator('.footer-cta');
    const copy = footer.locator('.footer-copy');

    await expect(brand).toContainText('EKO');
    await expect(brand).toContainText('Labs');
    await expect(nav).toBeVisible();
    await expect(nav.locator('.footer-nav__link')).toHaveText([
      'Servicios',
      'Proyectos',
      'Proceso',
      'Nosotros',
      'FAQ',
    ]);
    await expect(cta).toHaveText('Iniciar proyecto ↗');
    await expect(copy).toHaveText('© 2026 EKO Labs. Todos los derechos reservados.');

    const titleBox = await title.boundingBox();
    const brandBox = await brand.boundingBox();
    const navBox = await nav.boundingBox();
    const copyBox = await copy.boundingBox();

    expect(titleBox).not.toBeNull();
    expect(brandBox).not.toBeNull();
    expect(navBox).not.toBeNull();
    expect(copyBox).not.toBeNull();

    // Titular sobre el Footer
    expect(titleBox.y + titleBox.height).toBeLessThan(brandBox.y);

    // Barra del Footer distribuida horizontalmente en 3 áreas: Logo < Nav < Copyright
    expect(brandBox.x).toBeLessThan(navBox.x);
    expect(navBox.x + navBox.width).toBeLessThanOrEqual(copyBox.x + 2);
  });

  test('Escenario 2 (Acción del botón CTA del Footer): clic en "Iniciar proyecto ↗" desplaza suavemente a #contacto y enfoca #contact-name', async ({ page }) => {
    const footer = await scrollToFooter(page);
    const footerCta = footer.locator('.footer-cta');
    await expect(footerCta).toHaveText('Iniciar proyecto ↗');

    const scrollBefore = await page.evaluate(() => window.scrollY);
    await footerCta.click();

    await expect(page.locator('#contact-name')).toBeFocused();
    await page.waitForFunction(
      (prevY) => {
        const contact = document.getElementById('contacto');
        if (!contact) return false;
        const rect = contact.getBoundingClientRect();
        return window.scrollY < prevY && rect.top >= -120 && rect.top < window.innerHeight;
      },
      scrollBefore,
      { timeout: 3000 }
    );
  });

  test('Escenario 3 (Adaptabilidad en pantallas móviles - Límite mínimo 360px): clamp() sin desbordamiento y Footer apilado centrado con gap >= 16px', async ({ page }, testInfo) => {
    test.skip(page.viewportSize().width > 480, `Solo aplica en móvil (360px), viewport actual: ${testInfo.project.name}`);

    const footer = await scrollToFooter(page);
    const title = page.locator('#closing-title');

    const titleFontSize = await title.evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    // clamp(1.75rem, 4vw, 3rem) en 360px -> 1.75rem = 28px
    expect(titleFontSize).toBeGreaterThanOrEqual(28);
    expect(titleFontSize).toBeLessThanOrEqual(48);

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasHorizontalOverflow).toBe(false);

    const brand = footer.locator('.footer-brand');
    const nav = footer.locator('nav[aria-label="Navegación secundaria"]');
    const copy = footer.locator('.footer-copy');

    const brandBox = await brand.boundingBox();
    const navBox = await nav.boundingBox();
    const copyBox = await copy.boundingBox();

    expect(brandBox).not.toBeNull();
    expect(navBox).not.toBeNull();
    expect(copyBox).not.toBeNull();

    // Apilamiento vertical con espaciado mínimo de 16px entre bloques
    const gapBrandToNav = navBox.y - (brandBox.y + brandBox.height);
    const gapNavToCopy = copyBox.y - (navBox.y + navBox.height);
    expect(gapBrandToNav).toBeGreaterThanOrEqual(16);
    expect(gapNavToCopy).toBeGreaterThanOrEqual(16);

    // Centrado horizontal en el viewport de 360px
    const viewportCenter = page.viewportSize().width / 2;
    const brandCenter = brandBox.x + brandBox.width / 2;
    const navCenter = navBox.x + navBox.width / 2;
    const copyCenter = copyBox.x + copyBox.width / 2;
    expect(Math.abs(brandCenter - viewportCenter)).toBeLessThanOrEqual(12);
    expect(Math.abs(navCenter - viewportCenter)).toBeLessThanOrEqual(12);
    expect(Math.abs(copyCenter - viewportCenter)).toBeLessThanOrEqual(12);
  });

  test('Escenario 4 (Verificación de copyright y contraste): texto exacto y contraste >= 4.5:1 sobre fondo oscuro', async ({ page }) => {
    const footer = await scrollToFooter(page);
    const copy = footer.locator('.footer-copy');

    await expect(copy).toHaveText('© 2026 EKO Labs. Todos los derechos reservados.');

    const colors = await page.evaluate(() => {
      const copyEl = document.querySelector('.footer-copy');
      const bodyBg = getComputedStyle(document.body).backgroundColor;
      const copyFg = copyEl ? getComputedStyle(copyEl).color : '';
      return { copyFg, bodyBg };
    });

    const ratio = contrastRatio(colors.copyFg, colors.bodyBg);
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });
});
