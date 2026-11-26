import {test as base, request, expect, type Page} from '@playwright/test';
import {APIUtils, type OrdersPayload, type LoginPayload, type PlaceOrderResult} from '../utils/APIUtils.ts';

const loginPayload: LoginPayload = {
    userEmail: "rkshetty1@gmail.com",
    userPassword: "Iamking@000"
};

const placeOrderInput: OrdersPayload = {
  orders: [
    {
      country: "India",
      productOrderedId: "6960ea76c941646b7a8b3dd5",
    },
  ],
};

type OrderTestData = {
  productName: string;
};

type CustomFixtures = {
  authenticatedPage: Page;
  createOrder: PlaceOrderResult;
  testDataforOrder: OrderTestData;
};


export const customtest = base.extend<CustomFixtures>({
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
        const placeOrderResponse: PlaceOrderResult =  await apiUtils.placeOrder(placeOrderInput);
        await use(placeOrderResponse);
        await apiContext.dispose();
    },

    testDataforOrder: {
        productName: "iphone 13 pro"
    }
});