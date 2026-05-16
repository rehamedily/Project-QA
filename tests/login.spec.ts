import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

test.describe("Login Feature", () => {
  test("TC1 - Login with valid username and password", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotoLoginPage();
    await loginPage.login(
      process.env.USERNAME1 as string,
      process.env.PASSWORD1 as string
    );

    await loginPage.verifySuccessfulLogin();
  });

  test("TC2 - Login with invalid username and password", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotoLoginPage();
    await loginPage.login("wrong_user", "wrong_password");
    await loginPage.verifyInvalidLogin();
  });
});