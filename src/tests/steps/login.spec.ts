import { Given, Then, When } from "../../fixtures/fixtures.ts";

Given('The user visits Demoblaze page', async ({ loginPage }) => {
  await loginPage.visit();
});

Then('The user clicks on the "Log in" button', async ({ loginPage }) => {
  await loginPage.clickLoginButton();
});

When('The user enters the username {string}', async ({ loginPage }, username: string) => {
  await loginPage.completeUsername(username);
});

When('The user enters the password {string}', async ({ loginPage }, password: string) => {
  await loginPage.completePassword(password);
});

When('The user clicks on the "Log in" button to submit', async ({ loginPage }) => {
  await loginPage.clickLoginButtonPopup();
});

Then('The user is logged in successfully', async ({ loginPage }) => {
  await loginPage.validateLoginSuccess();
} );

Given('The user clicks on the "Log out" button', async ({ loginPage }) => {
  await loginPage.clickLogoutButton();
});

Then('The user is logged out successfully', async ({ loginPage }) => {
  await loginPage.validateLogoutSuccess();
});