import {test, expect, request} from 'playwright/test';
const loginPayload = {userEmail: "rkshetty1@gmail.com", userPassword: "Iamking@000"};
const placeOrderInput = {"orders":[{"country":"India","productOrderedId":"6960ea76c941646b7a8b3dd5"}]};
import {APIUtils, type PlaceOrderResult} from '../utils/APIUtils.ts';
let placeOrderResponse: PlaceOrderResult;
const fakePayLoadOrders = { data: [], message: "No Orders" };

test.beforeAll( async() => {
    const apiContext =  await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload);
    placeOrderResponse =  await apiUtils.placeOrder(placeOrderInput);

});

test('web api login test', async({page}) => {

    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, placeOrderResponse.token);

    await page.goto("https://rahulshettyacademy.com/client/");

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            const response = await page.request.fetch(route.request());
            let body = JSON.stringify(fakePayLoadOrders);
            route.fulfill({
                response,
                body
            });
        }
    )
    await page.locator("button[routerlink*='myorders']").click();
    // page.pause();
    // await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    
    console.log(await page.locator(".mt-4").textContent());

})