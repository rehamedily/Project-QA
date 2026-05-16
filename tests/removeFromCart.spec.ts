import { test, expect } from "@playwright/test";
import { ProductsPage } from "../pages/ProductsPage";
import { CartPage } from "../pages/CartPage";

test.describe("Remove From Cart Feature", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/inventory.html");
  });

  test("TC1 - Remove single item from cart", async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.addSingleItem();

    await productsPage.verifyCartCount("1");

    await productsPage.openCart();

    await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();

    await cartPage.removeSingleItem();

    await cartPage.verifyEmptyCart();
  });

  test("TC2 - Remove multiple items from cart one by one", async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.addMultipleItems();

    await productsPage.verifyCartCount("2");

    await productsPage.openCart();

    await cartPage.removeSingleItem();

    await cartPage.verifyCartCount("1");

    await expect(page.getByText("Sauce Labs Bike Light")).toBeVisible();

    await cartPage.removeBikeLightItem();

    await cartPage.verifyEmptyCart();
  });
});