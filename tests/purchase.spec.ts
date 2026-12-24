import { expect, test } from '@playwright/test';
import { SauceDemoPage } from './pages/sauce-demo.page';

function toCents(text: string): number {
  const amount = text.match(/\$(\d+)\.(\d{2})/);
  if (!amount) {
    throw new Error(`Could not parse a dollar amount from "${text}"`);
  }

  return Number(amount[1]) * 100 + Number(amount[2]);
}

test('standard user can purchase the Sauce Labs Backpack',{ tag: '@smoke' }, async ({ page }) => {
  const sauceDemo = new SauceDemoPage(page);
  await sauceDemo.loginAsStandardUser();
  await sauceDemo.addBackpackAndOpenCart();
  await expect(
    page.getByRole('button', { name: 'View details for Sauce Labs Backpack' }),
  ).toBeVisible();
  await sauceDemo.startCheckout();
  await sauceDemo.completeCheckout('Test', 'User', '12345');

  const itemTotal = page.getByTestId('subtotal-label');
  const tax = page.getByTestId('tax-label');
  const total = page.getByTestId('total-label');

  await expect(itemTotal).toHaveText('Item total: $29.99');
  await expect(tax).toHaveText('Tax: $2.40');
  await expect(total).toHaveText('Total: $32.39');

  const [itemTotalText, taxText, totalText] = await Promise.all([
    itemTotal.innerText(),
    tax.innerText(),
    total.innerText(),
  ]);
  expect(toCents(itemTotalText) + toCents(taxText)).toBe(toCents(totalText));

  await page.getByTestId('finish').click();
  await expect(page).toHaveURL(/\/checkout-complete\.html$/);
  await expect(
    page.getByRole('heading', { name: 'Thank you for your order!' }),
  ).toBeVisible();
});
