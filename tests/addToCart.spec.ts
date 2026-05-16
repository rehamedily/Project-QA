import { test, expect } from "@playwright/test";
import { ProductsPage } from "../pages/ProductsPage";

test.describe("Add To Cart Feature", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/inventory.html");
  });

  test("TC1 - Add single item to cart", async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.addSingleItem();
    await productsPage.verifyCartCount("1");
    await productsPage.openCart();

    await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();
  });

  test("TC2 - Add multiple items to cart", async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.addMultipleItems();
    await productsPage.verifyCartCount("2");
    await productsPage.openCart();
    await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();
    await expect(page.getByText("Sauce Labs Bike Light")).toBeVisible();
  });
});