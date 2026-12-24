import { expect, type Locator, type Page } from '@playwright/test';

export class SauceDemoPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    await this.page.getByTestId('username').fill(username);
    await this.page.getByTestId('password').fill(password);
    await this.page.getByTestId('login-button').click();
  }

  async loginAsStandardUser() {
    await this.open();
    await this.login('standard_user', 'secret_sauce');
    await expect(this.page).toHaveURL(/\/inventory\.html$/);
  }

  async addBackpackAndOpenCart() {
    await this.page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await this.page.getByRole('button', { name: 'Cart, 1 items' }).click();
    await expect(this.page).toHaveURL(/\/cart\.html$/);
  }

  async startCheckout() {
    await this.page.getByTestId('checkout').click();
    await expect(this.page).toHaveURL(/\/checkout-step-one\.html$/);
  }

  async fillCheckout(firstName: string, lastName: string, postalCode: string) {
    await this.page.getByPlaceholder('First Name').fill(firstName);
    await this.page.getByPlaceholder('Last Name').fill(lastName);
    await this.page.getByPlaceholder('Zip/Postal Code').fill(postalCode);
  }

  async completeCheckout(firstName: string, lastName: string, postalCode: string) {
    await this.fillCheckout(firstName, lastName, postalCode);
    await this.page.getByTestId('continue').click();
    await expect(this.page).toHaveURL(/\/checkout-step-two\.html$/);
  }

  async productPrices(): Promise<number[]> {
    const prices: Locator = this.page.locator('.inventory_item_price');
    return (await prices.allTextContents()).map((text) => {
      const amount = text.match(/\$(\d+)\.(\d{2})/);
      if (!amount) {
        throw new Error(`Could not parse a product price from "${text}"`);
      }
      return Number(amount[1]) * 100 + Number(amount[2]);
    });
  }
}
