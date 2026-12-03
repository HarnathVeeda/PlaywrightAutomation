import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly submitButton: Locator;
  private readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByLabel('Username'); //identify the username input field by its label
    this.passwordInput = page.getByLabel('Password');//identify the password input field by its label
    this.submitButton = this.getByRole('button', { name: 'Submit' }); //identify the submit button by its role and name 
    this.errorMessage = page.locator('#error');//identify the error message element by its ID
  }

  async goto(): Promise<void> {
    await this.page.goto(
      'https://practicetestautomation.com/practice-test-login'
    );
  }

  async enterCredentials(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
  }

  async clickSubmit(): Promise<void> {
    await this.submitButton.click();
  }

  async login(username: string, password: string): Promise<void> {
    await this.enterCredentials(username, password);
    await this.clickSubmit();
  }

  async submit(): Promise<void> {
    await this.clickSubmit();
  }

  async expectSuccess(message: string): Promise<void> {
    await expect(this.page.getByText(message)).toBeVisible();
  }

  async verifySuccessMessage(message: string): Promise<void> {
    await this.expectSuccess(message);
  }

  async expectError(message: string): Promise<void> {
    await expect(this.errorMessage).toContainText(message);
  }
}

/*
LoginPage.ts represents the login page and encapsulates its locators and behavior.

It creates locators once: username, password, submit button, and error message.
goto() opens the login URL.
enterCredentials() fills the username and password.
clickSubmit() submits the form.
login() combines entering credentials and submitting.
expectSuccess() and expectError() verify the resulting UI.
BasePage.ts is inherited for shared page functionality.
It keeps selectors and assertions in the POM instead of login.steps.ts, so future UI changes require updating this page object rather than Gherkin step definitions.
*/