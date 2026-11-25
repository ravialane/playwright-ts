const {test: base} = require('@playwright/test');
const {request} = require('@playwright/test');
const {APIUtils} = require('../utils/APIUtils.js');

const loginPayload = {userEmail: "rkshetty1@gmail.com", userPassword: "Iamking@000"};
const placeOrderInput = {"orders":[{"country":"India","productOrderedId":"6960ea76c941646b7a8b3dd5"}]};


exports.customtest = base.extend({
    authenticatedPage: async ({ page }, use) => {
        await page.goto('https://rahulshettyacademy.com/client/');
        await page.locator('#userEmail').fill('rkshetty1@gmail.com');
        await page.locator('#userPassword').fill('Iamking@000');
        await page.locator('#login').click();
        await page.waitForLoadState('networkidle');
        await use(page);

        //teardown
        console.log("teardown steps");
    },
    createOrder: async ({}, use) => {
        const apiContext =  await request.newContext();
        const apiUtils = new APIUtils(apiContext, loginPayload);
        const placeOrderResponse =  await apiUtils.placeOrder(placeOrderInput);
        await use(placeOrderResponse);
        await apiContext.close;
    },

    testDataforOrder: {
        productName: "iphone 13 pro"
    }
});