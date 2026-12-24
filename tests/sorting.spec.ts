import { expect, test } from '@playwright/test';
import { SauceDemoPage } from './pages/sauce-demo.page';

test('products can be sorted by price from low to high', async ({ page }) => {
  const sauceDemo = new SauceDemoPage(page);
  await sauceDemo.loginAsStandardUser();

  const sort = page.getByRole('combobox', { name: 'Sort products' });
  await sort.selectOption('lohi');
  await expect(sort).toHaveValue('lohi');

  await expect
    .poll(() => sauceDemo.productPrices())
    .toEqual([799, 999, 1599, 1599, 2999, 4999]);
});
