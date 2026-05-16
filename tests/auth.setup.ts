import { test as setup } from "@playwright/test";

setup("authenticate", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  await page.locator('[data-test="username"]').fill(
    process.env.USERNAME1 as string
  );

  await page.locator('[data-test="password"]').fill(
    process.env.PASSWORD1 as string
  );

  await page.locator('[data-test="login-button"]').click();

  await page.context().storageState({
    path: "playwright/.auth/user.json",
  });
});