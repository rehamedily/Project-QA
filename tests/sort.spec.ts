import { test } from "@playwright/test";
import { SortPage } from "../pages/SortPage";

test.describe("Sort Feature", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/inventory.html");
  });

  test("TC1 - Sort products from A to Z", async ({ page }) => {
    const sortPage = new SortPage(page);

    await sortPage.sortByNameAZ();

    await sortPage.verifyNameSortedAZ();
  });

  test("TC2 - Sort products by price high to low", async ({ page }) => {
    const sortPage = new SortPage(page);

    await sortPage.sortByPriceHighToLow();

    await sortPage.verifyPriceSortedHighToLow();
  });
});