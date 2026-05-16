import { Page, Locator, expect } from "@playwright/test";

export class CartPage {
  readonly page: Page;

  readonly removeBackpackButton: Locator;

  readonly removeBikeLightButton: Locator;

  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;

    this.removeBackpackButton = page.locator(
      '[data-test="remove-sauce-labs-backpack"]'
    );

    this.removeBikeLightButton = page.locator(
      '[data-test="remove-sauce-labs-bike-light"]'
    );

    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async removeSingleItem() {
    await this.removeBackpackButton.click();
  }

  async removeBikeLightItem() {
    await this.removeBikeLightButton.click();
  }

  async verifyEmptyCart() {
    await expect(this.cartBadge).toHaveCount(0);
  }

  async verifyCartCount(count: string) {
    await expect(this.cartBadge).toHaveText(count);
  }
}