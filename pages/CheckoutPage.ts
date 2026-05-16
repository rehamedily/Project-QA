import { Page, Locator, expect } from "@playwright/test";

export class CheckoutPage {
  readonly page: Page;

  readonly checkoutButton: Locator;

  readonly firstNameInput: Locator;

  readonly lastNameInput: Locator;

  readonly postalCodeInput: Locator;

  readonly continueButton: Locator;

  readonly finishButton: Locator;

  readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    this.checkoutButton = page.locator('[data-test="checkout"]');

    this.firstNameInput = page.locator('[data-test="firstName"]');

    this.lastNameInput = page.locator('[data-test="lastName"]');

    this.postalCodeInput = page.locator('[data-test="postalCode"]');

    this.continueButton = page.locator('[data-test="continue"]');

    this.finishButton = page.locator('[data-test="finish"]');

    this.successMessage = page.locator(
      '[data-test="complete-header"]'
    );
  }

  async checkoutInformation() {
    await this.firstNameInput.fill(
      process.env.FIRST_NAME as string
    );

    await this.lastNameInput.fill(
      process.env.LAST_NAME as string
    );

    await this.postalCodeInput.fill(
      process.env.POSTAL_CODE as string
    );
  }

  async completeCheckout() {
    await this.checkoutButton.click();

    await this.checkoutInformation();

    await this.continueButton.click();

    await this.finishButton.click();
  }

  async verifySuccessfulCheckout() {
    await expect(this.successMessage).toHaveText(
      "Thank you for your order!"
    );
  }
}