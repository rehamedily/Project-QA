import { test, expect } from "@playwright/test";
import { ProductsPage } from "../pages/ProductsPage";
import { CheckoutPage } from "../pages/CheckoutPage";

test.describe("Checkout Feature", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/inventory.html");
  });

  test("TC1 - Checkout with single item", async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const checkoutPage = new CheckoutPage(page);

    await productsPage.addSingleItem();

    await productsPage.openCart();

    await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();

    await checkoutPage.completeCheckout();

    await checkoutPage.verifySuccessfulCheckout();
  });

  test("TC2 - Checkout with multiple items", async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const checkoutPage = new CheckoutPage(page);

    await productsPage.addMultipleItems();

    await productsPage.openCart();

    await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();

    await expect(page.getByText("Sauce Labs Bike Light")).toBeVisible();

    await checkoutPage.completeCheckout();

    await checkoutPage.verifySuccessfulCheckout();
  });
});
