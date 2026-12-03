import { Given, When, Then } from '@cucumber/cucumber';
import { CustomWorld } from './world';

Given('I am on login page', async function (this: CustomWorld) {
  await this.loginPage.goto();
});

When('I enter {string} and {string}', async function (this: CustomWorld, username: string, password: string) {
  await this.loginPage.enterCredentials(username, password);
});

When('the user clicks the submit button', async function (this: CustomWorld) {
  await this.loginPage.clickSubmit();
});

Then('I should see the message {string}', async function (this: CustomWorld, message: string) {
  await this.loginPage.expectSuccess(message);
});

Then('I should see the error {string}', async function (this: CustomWorld, message: string) {
  await this.loginPage.expectError(message);
});

When('the user clicks the submit', () => {
  // Write code here that turns the phrase above into concrete actions
})

/*
The POM implementation separates test steps from browser interactions:

LoginPage.ts contains locators and login-page actions:
goto()
enterCredentials()
clickSubmit()
expectSuccess()
expectError()
BasePage.ts provides a shared page-object foundation.
world.ts creates one LoginPage instance for each scenario, preventing page state from leaking between scenarios.
login.steps.ts now contains only Cucumber step mappings and delegates browser actions to this.loginPage.

For example, I enter "student" and "Password123" calls LoginPage.enterCredentials(), while I should see the error "..." calls LoginPage.expectError(). This makes selectors and UI behavior easier to maintain independently of Gherkin steps.
*/