const {customtest} = require('../fixtures/fixtures.js');
const {expect} = require('@playwright/test');


customtest('Fixtures login test', async({authenticatedPage, createOrder, testDataforOrder})=>{
    await authenticatedPage.goto("https://rahulshettyacademy.com/client/");
    const myOrders = await authenticatedPage.locator("button[routerlink*='myorders']");
    await myOrders.click();

    const ordersPage = await authenticatedPage.locator("h1:has-text('Your Orders')");
    await ordersPage.waitFor();
    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
    console.log(testDataforOrder.productName);

});