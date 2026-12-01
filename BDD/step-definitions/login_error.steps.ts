import { Given, Then } from "@cucumber/cucumber";
import type { CustomWorld } from "../support/world.ts";
import { expect } from "@playwright/test";

Given('Login into E-commerce2 application with {string} and {string}', async function (this: CustomWorld, username, password) {
  await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/');
      // Enter an invalid username and password.
      await this.page.locator('#username').fill(username);
      await this.page.locator('#password').fill(password);
      // Submit the login form.
      await this.page.locator('#signInBtn').click();
      
});

Then('Validate login error message', async function (this:CustomWorld) {
  // Verify that the invalid login displays an error message.
      await expect(this.page.locator("div[class^='alert alert-danger'][style*='block']")).toContainText("Incorrect username/password.");
  
});