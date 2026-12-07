import { expect, test, type Page } from '@playwright/test';

const CHECKOUT_URL = 'https://minimoda-navy.vercel.app/checkout';

async function completarCheckout(page: Page, cvv: string) {
  await page.goto(CHECKOUT_URL);
  await page.getByRole('textbox', { name: 'Nombre' }).fill('Persona QA Sintética');
  await page.getByRole('textbox', { name: 'Dirección' }).fill('Calle Ficticia 123');
  await page.getByRole('textbox', { name: 'Email' }).fill('qa.pago@example.com');
  await page.getByRole('combobox', { name: 'País de envío' }).selectOption({ label: 'Argentina' });
  await page.getByRole('textbox', { name: 'Número de tarjeta' }).fill('4242424242424242');
  await page.getByRole('textbox', { name: 'Vencimiento (MM/AA)' }).fill('12/30');
  await page.getByRole('textbox', { name: 'CVV' }).fill(cvv);
  await page.getByRole('button', { name: 'Confirmar compra' }).click();
}

// PAGO-01: verifica la confirmacion de una compra con datos validos.
test('PAGO-01 compra con datos válidos', async ({ page }) => {
  await completarCheckout(page, '123');

  const confirmacion = page.getByRole('status');
  await expect(confirmacion).toBeVisible();
  await expect(confirmacion).toHaveText(
    /^✅ Compra confirmada\. Orden MM-\d+\. Envío a Argentina: \$[ \u00A0]3\.500\. Te enviamos un email de confirmación \(ver Bandeja\)\.$/,
  );
});

test('PAGO-0X valida el CVV de dos dígitos', async ({ page }) => {
  await completarCheckout(page, '12');

  const cvvAlert = page
    .getByRole('alert')
    .filter({ hasText: 'El CVV debe tener 3 o 4 dígitos.' });
  await expect(cvvAlert).toHaveText('El CVV debe tener 3 o 4 dígitos.');
  await expect(page.getByRole('textbox', { name: 'CVV' })).toHaveAttribute('aria-invalid', 'true');
  await expect(page).toHaveURL(CHECKOUT_URL);
  await expect(page.getByRole('status')).toHaveCount(0);
});
