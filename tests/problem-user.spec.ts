import { expect, test } from '@playwright/test';
import { SauceDemoPage } from './pages/sauce-demo.page';
test.use({ storageState: { cookies: [], origins: [] } });
test('BUG-123: Last Name input overwrites First Name', async ({ page }) => {
  test.fail();
  const sauceDemo = new SauceDemoPage(page);
  await sauceDemo.open();
  await sauceDemo.login('problem_user', 'secret_sauce');
  await expect(page).toHaveURL(/\/inventory\.html$/);

  await sauceDemo.addBackpackAndOpenCart();
  await sauceDemo.startCheckout();

  const firstName = page.getByPlaceholder('First Name');
  const lastName = page.getByPlaceholder('Last Name');
  const postalCode = page.getByPlaceholder('Zip/Postal Code');

  await sauceDemo.fillCheckout('Test', 'Problem', '12345');

  await expect(firstName).toHaveValue('Test');
  await expect(lastName).toHaveValue('Problem');
  await expect(postalCode).toHaveValue('12345');

  await page.getByTestId('continue').click();
  await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
  await expect(
    page.getByRole('heading', { name: 'Checkout: Overview' }),
  ).toBeVisible();
});
