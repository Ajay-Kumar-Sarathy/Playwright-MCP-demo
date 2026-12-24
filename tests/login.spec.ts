import { expect, test } from '@playwright/test';
import { SauceDemoPage } from './pages/sauce-demo.page';
test.use({ storageState: { cookies: [], origins: [] } });
const loginCases = [
  {
    name: 'locked-out user is rejected',
    username: 'locked_out_user',
    password: 'secret_sauce',
    expectedError: 'Epic sadface: Sorry, this user has been locked out.',
  },
  {
    name: 'invalid credentials are rejected',
    username: 'standard_user',
    password: 'wrong_password',
    expectedError:
      'Epic sadface: Username and password do not match any user in this service',
  },
  {
    name: 'empty credentials are rejected',
    username: '',
    password: '',
    expectedError: 'Epic sadface: Username is required',
  },
] as const;

test('standard user can log in',{ tag: '@smoke' }, async ({ page }) => {
  const sauceDemo = new SauceDemoPage(page);
  await sauceDemo.loginAsStandardUser();
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
});

for (const { name, username, password, expectedError } of loginCases) {
  test(name, async ({ page }) => {
    const sauceDemo = new SauceDemoPage(page);
    await sauceDemo.open();
    await sauceDemo.login(username, password);

    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByTestId('error')).toContainText(expectedError);
  });
}
