'use strict';

const { test, expect } = require('@playwright/test');

async function scrollToContact(page) {
  await page.goto('/');
  const section = page.locator('#contacto');
  await section.scrollIntoViewIfNeeded();
  await expect(section).toBeVisible();
  return section;
}

test.describe('HU-EKOLabs-05: Formulario de Captación y Briefing de Proyecto (#contacto)', () => {
  test('Escenario 1 (Estado inicial del formulario): campos vacíos con placeholders, selects en opción inicial, botón habilitado y sin errores', async ({ page }) => {
    const section = await scrollToContact(page);

    await expect(section.locator('#contacto-title')).toHaveText('Tu próxima idea. Nuestro próximo reto.');
    await expect(section.locator('.contact-subtitle')).toHaveText(
      'Cuéntanos sobre tu proyecto y te responderemos en menos de 24 horas con una propuesta estratégica.'
    );
    await expect(section.locator('.contact-card__title')).toHaveText('Cuéntanos qué imaginas');

    const nameInput = page.getByLabel('Nombre');
    const emailInput = page.getByLabel('Correo electrónico');
    const typeSelect = page.getByLabel('Tipo de proyecto');
    const budgetSelect = page.getByLabel('Presupuesto estimado');
    const companyInput = page.getByLabel('Empresa o proyecto (opcional)');
    const messageTextarea = page.getByLabel('Detalles del proyecto');
    const submitBtn = page.locator('#contact-submit');

    await expect(nameInput).toHaveValue('');
    await expect(nameInput).toHaveAttribute('placeholder', 'Tu nombre');

    await expect(emailInput).toHaveValue('');
    await expect(emailInput).toHaveAttribute('placeholder', 'nombre@empresa.com');

    await expect(typeSelect).toHaveValue('');
    await expect(typeSelect.locator('option:checked')).toHaveText('Selecciona una opción');

    await expect(budgetSelect).toHaveValue('');
    await expect(budgetSelect.locator('option:checked')).toHaveText('Rango de inversión');

    await expect(companyInput).toHaveValue('');
    await expect(companyInput).toHaveAttribute('placeholder', 'Nombre de tu organización');

    await expect(messageTextarea).toHaveValue('');
    await expect(messageTextarea).toHaveAttribute(
      'placeholder',
      'Cuéntanos tus objetivos, plazos o funcionalidades clave...'
    );
    await expect(messageTextarea).toHaveAttribute('maxlength', '1000');

    await expect(section.locator('.form-legal')).toHaveText(
      'Al enviar este formulario aceptas nuestra política de privacidad.'
    );

    await expect(submitBtn).toBeEnabled();
    await expect(submitBtn).toHaveText('Enviar mensaje →');

    const errors = section.locator('.form-error');
    const errorCount = await errors.count();
    for (let i = 0; i < errorCount; i++) {
      await expect(errors.nth(i)).toBeHidden();
    }
    await expect(page.locator('#contact-message-limit')).toBeHidden();
    await expect(page.locator('#form-status')).toBeHidden();
  });

  test('Escenario 2 (Envío exitoso - Happy Path): estado "Enviando solicitud...", payload JSON POST, reset y alerta de éxito', async ({ page }) => {
    await scrollToContact(page);

    let capturedPayload = null;
    await page.route('**/api/contact', async (route) => {
      capturedPayload = route.request().postDataJSON();
      await new Promise((resolve) => setTimeout(resolve, 150));
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true }),
      });
    });

    await page.getByLabel('Nombre').fill('Carlos Méndez');
    await page.getByLabel('Correo electrónico').fill('carlos@empresa.com');
    await page.getByLabel('Tipo de proyecto').selectOption('Desarrollo Web Estratégico');
    await page.getByLabel('Presupuesto estimado').selectOption('$3,000 - $8,000 USD');
    await page.getByLabel('Detalles del proyecto').fill('Necesitamos rediseñar nuestro e-commerce');

    const submitBtn = page.locator('#contact-submit');
    await submitBtn.click();

    await expect(submitBtn).toBeDisabled();
    await expect(submitBtn).toHaveText('Enviando solicitud...');

    const statusEl = page.locator('#form-status');
    await expect(statusEl).toBeVisible();
    await expect(statusEl).toHaveText(
      '¡Mensaje enviado! Nuestro equipo revisará tu proyecto y te contactará en menos de 24 horas.'
    );

    expect(capturedPayload).toEqual({
      name: 'Carlos Méndez',
      email: 'carlos@empresa.com',
      projectType: 'Desarrollo Web Estratégico',
      budget: '$3,000 - $8,000 USD',
      company: '',
      message: 'Necesitamos rediseñar nuestro e-commerce',
    });

    await expect(submitBtn).toBeEnabled();
    await expect(submitBtn).toHaveText('Enviar mensaje →');
    await expect(page.getByLabel('Nombre')).toHaveValue('');
    await expect(page.getByLabel('Correo electrónico')).toHaveValue('');
    await expect(page.getByLabel('Tipo de proyecto')).toHaveValue('');
    await expect(page.getByLabel('Presupuesto estimado')).toHaveValue('');
    await expect(page.getByLabel('Detalles del proyecto')).toHaveValue('');
  });

  test('Manejo de error de red: muestra alerta de error y preserva los datos ingresados', async ({ page }) => {
    await scrollToContact(page);

    await page.route('**/api/contact', async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Internal Server Error' }),
      });
    });

    await page.getByLabel('Nombre').fill('Carlos Méndez');
    await page.getByLabel('Correo electrónico').fill('carlos@empresa.com');
    await page.getByLabel('Tipo de proyecto').selectOption('Desarrollo Web Estratégico');
    await page.getByLabel('Presupuesto estimado').selectOption('$3,000 - $8,000 USD');
    await page.getByLabel('Detalles del proyecto').fill('Proyecto crítico con backend propio');

    const submitBtn = page.locator('#contact-submit');
    await submitBtn.click();

    const statusEl = page.locator('#form-status');
    await expect(statusEl).toBeVisible();
    await expect(statusEl).toHaveText(
      'No pudimos enviar tu mensaje en este momento. Por favor intenta nuevamente.'
    );

    await expect(submitBtn).toBeEnabled();
    await expect(submitBtn).toHaveText('Enviar mensaje →');
    await expect(page.getByLabel('Nombre')).toHaveValue('Carlos Méndez');
    await expect(page.getByLabel('Detalles del proyecto')).toHaveValue('Proyecto crítico con backend propio');
  });

  test('Escenario 3 (Límite máximo alcanzado en Textarea): bloquea caracteres adicionales a 1000 y muestra alerta', async ({ page }) => {
    await scrollToContact(page);

    const textarea = page.getByLabel('Detalles del proyecto');
    await textarea.click();
    await textarea.fill('a'.repeat(1000));
    await textarea.press('b');
    await textarea.press('c');

    const value = await textarea.inputValue();
    expect(value.length).toBe(1000);

    const limitEl = page.locator('#contact-message-limit');
    await expect(limitEl).toBeVisible();
    await expect(limitEl).toHaveText('Has alcanzado el límite máximo de 1000 caracteres.');
  });

  test('Escenario 4 (Validación de entradas inválidas y campos obligatorios): cancela HTTP, enfoca primer error, borde #EF4444 y mensajes por campo', async ({ page }) => {
    await scrollToContact(page);

    let postCount = 0;
    await page.route('**/api/contact', async (route) => {
      postCount += 1;
      await route.abort();
    });

    const nameInput = page.getByLabel('Nombre');
    const emailInput = page.getByLabel('Correo electrónico');
    const typeSelect = page.getByLabel('Tipo de proyecto');

    await emailInput.fill('correo-invalido');
    await page.locator('#contact-submit').click();

    expect(postCount).toBe(0);

    await expect(nameInput).toBeFocused();
    await expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    await expect(emailInput).toHaveAttribute('aria-invalid', 'true');
    await expect(typeSelect).toHaveAttribute('aria-invalid', 'true');

    await expect(nameInput).toHaveCSS('border-color', 'rgb(239, 68, 68)');
    await expect(emailInput).toHaveCSS('border-color', 'rgb(239, 68, 68)');
    await expect(typeSelect).toHaveCSS('border-color', 'rgb(239, 68, 68)');

    await expect(page.locator('#error-contact-name')).toHaveText('Este campo es obligatorio.');
    await expect(page.locator('#error-contact-email')).toHaveText('Ingresa un correo electrónico válido.');
    await expect(page.locator('#error-contact-type')).toHaveText('Este campo es obligatorio.');
    await expect(page.locator('#error-contact-budget')).toHaveText('Este campo es obligatorio.');
    await expect(page.locator('#error-contact-message')).toHaveText('Este campo es obligatorio.');

    await nameInput.fill('Ana Gómez');
    await emailInput.fill('ana@empresa.com');
    await typeSelect.selectOption('Soluciones con IA');

    await expect(nameInput).not.toHaveAttribute('aria-invalid', 'true');
    await expect(emailInput).not.toHaveAttribute('aria-invalid', 'true');
    await expect(typeSelect).not.toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('#error-contact-name')).toHaveText('');
    await expect(page.locator('#error-contact-email')).toHaveText('');
    await expect(page.locator('#error-contact-type')).toHaveText('');
  });

  test('Responsividad móvil (< 768px): apilamiento a 1 columna, font-size >= 16px y cero desbordamiento horizontal', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile-360', 'Escenario específico de móvil (< 768px)');

    await scrollToContact(page);

    const nameBox = await page.locator('#contact-name').boundingBox();
    const emailBox = await page.locator('#contact-email').boundingBox();
    const typeBox = await page.locator('#contact-type').boundingBox();
    const budgetBox = await page.locator('#contact-budget').boundingBox();

    expect(nameBox).not.toBeNull();
    expect(emailBox).not.toBeNull();
    expect(typeBox).not.toBeNull();
    expect(budgetBox).not.toBeNull();

    // Filas apiladas a 1 columna
    expect(emailBox.y).toBeGreaterThan(nameBox.y + nameBox.height - 1);
    expect(budgetBox.y).toBeGreaterThan(typeBox.y + typeBox.height - 1);

    // font-size >= 16px en todos los inputs/selects/textarea
    const fontSizes = await page.locator('#contact-form .form-control').evaluateAll((els) =>
      els.map((el) => parseFloat(getComputedStyle(el).fontSize))
    );
    for (const size of fontSizes) {
      expect(size).toBeGreaterThanOrEqual(16);
    }

    // Cero desbordamiento horizontal
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth
    );
    expect(overflow).toBe(true);
  });

  test('Layout escritorio (>= 1024px): 2 columnas en #contacto y filas de 2 columnas en formulario', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop-1440', 'Escenario específico de escritorio (>= 1024px)');

    await scrollToContact(page);

    const introBox = await page.locator('.contact-intro').boundingBox();
    const cardBox = await page.locator('.contact-card').boundingBox();
    expect(introBox).not.toBeNull();
    expect(cardBox).not.toBeNull();
    expect(cardBox.x).toBeGreaterThan(introBox.x + introBox.width);

    const nameBox = await page.locator('#contact-name').boundingBox();
    const emailBox = await page.locator('#contact-email').boundingBox();
    expect(nameBox).not.toBeNull();
    expect(emailBox).not.toBeNull();
    expect(emailBox.x).toBeGreaterThan(nameBox.x + nameBox.width);
    expect(Math.abs(emailBox.y - nameBox.y)).toBeLessThan(5);
  });
});
