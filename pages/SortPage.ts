import { Page, Locator, expect } from "@playwright/test";

export class SortPage {
  readonly page: Page;
  readonly sortDropdown: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.productNames = page.locator('[data-test="inventory-item-name"]');
    this.productPrices = page.locator('[data-test="inventory-item-price"]');
  }

  async sortByNameAZ() {
    await this.sortDropdown.selectOption("az");
  }

  async sortByPriceHighToLow() {
    await this.sortDropdown.selectOption("hilo");
  }

  async verifyNameSortedAZ() {
    const names = await this.productNames.allTextContents();
    const sortedNames = [...names].sort();

    expect(names).toEqual(sortedNames);
  }

  async verifyPriceSortedHighToLow() {
    const pricesText = await this.productPrices.allTextContents();

    const prices = pricesText.map((price) =>
      Number(price.replace("$", ""))
    );

    const sortedPrices = [...prices].sort((a, b) => b - a);

    expect(prices).toEqual(sortedPrices);
  }
}