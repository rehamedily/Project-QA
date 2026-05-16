import { Page, Locator, expect } from "@playwright/test";

export class ProductsPage {
  readonly page: Page;
  readonly addBackpackButton: Locator;
  readonly addBikeLightButton: Locator;
  readonly cartIcon: Locator;
  readonly cartBadge: Locator;
  constructor(page: Page) {
    this.page = page;

    this.addBackpackButton = page.locator(
      '[data-test="add-to-cart-sauce-labs-backpack"]'
    );

    this.addBikeLightButton = page.locator(
      '[data-test="add-to-cart-sauce-labs-bike-light"]'
    );

    this.cartIcon = page.locator('[data-test="shopping-cart-link"]');

    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async addSingleItem() {
    await this.addBackpackButton.click();
  }

  async addMultipleItems() {
    await this.addBackpackButton.click();

    await this.addBikeLightButton.click();
  }

  async openCart() {
    await this.cartIcon.click();
  }

  async verifyCartCount(count: string) {
    await expect(this.cartBadge).toHaveText(count);
  }
}