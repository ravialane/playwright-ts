import {Given, When, Then} from '@cucumber/cucumber';
import { CustomWorld } from '../support/world.ts';

Given('Login into E-commerce application with {string} and {string}', async function (this:CustomWorld, username, password) {
  await this.loginPage.goToLoginPage();
  await this.loginPage.login(username, password);
});

When('Add {string} to cart', async function (productName) {
  // Search for required product title and add to Cart
    await this.dashboardPage.searchProductAddToCart(productName);
    // Navigate to Cart
    await this.dashboardPage.navigateToCart();
});

Then('Validate product {string} is displayed in cart', async function (this:CustomWorld, productName) {
  // check for added product in cart page
  await this.cartPage.checkProductInCart(productName);
});

When('Enter valid details and place order', async function (this:CustomWorld) {
  // Chekcout the product
    await this.cartPage.clickCheckout();

    // Check of payments page
    await this.paymentPage.checkPaymentPageLoaded();
    // Add require details and select country and place the order
    await this.paymentPage.selectCountry("India");
    await this.paymentPage.placeTheOrder();
});

Then('Validate order details in order history page', function (this:CustomWorld) {
  // Write code here that turns the phrase above into concrete actions
});