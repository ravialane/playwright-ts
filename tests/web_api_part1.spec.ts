import {test, expect, request} from 'playwright/test';
const loginPayload = {userEmail: "rkshetty1@gmail.com", userPassword: "Iamking@000"};
const placeOrderInput = {"orders":[{"country":"India","productOrderedId":"6960ea76c941646b7a8b3dd5"}]};
import {APIUtils, type PlaceOrderResult} from '../utils/APIUtils.js';
let placeOrderResponse: PlaceOrderResult;

test.beforeAll( async() => {
    const apiContext =  await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload);
    placeOrderResponse =  await apiUtils.placeOrder(placeOrderInput);

});

test.beforeEach(async() => {

});

test('@Web @API web api login test', async({page}) => {

    const productTitle = "iphone 13 pro";

    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, placeOrderResponse.token);

    await page.goto("https://rahulshettyacademy.com/client/");
    const productCard = page.locator(".card-body");

    const productCardTitle = page.locator(".card-body b");
    await productCardTitle.last().waitFor();
    

    await page.goto("https://rahulshettyacademy.com/client/#/dashboard/myorders");
    // expect(await page.locator("tr th").textContent() == orderId).toBeTruthy();

    // const orderHistoryLink = page.locator("button[routerlink*='myorders']");
    // await orderHistoryLink.click();

    const ordersPage = page.locator("h1:has-text('Your Orders')");
    await ordersPage.waitFor();
    const orderList = page.locator("tbody tr");
    const orderCount = await orderList.count();

    let productMatch = false;
    for(let i=0 ; i< orderCount; i++){
        console.log(i);
        const actualOrderId = (await orderList.nth(i).locator("th").textContent())?.trim();
        console.log(actualOrderId);
        if(actualOrderId && placeOrderResponse.orderId.includes(actualOrderId)){
            expect(await orderList.nth(i).locator('td').nth(1).textContent() === productTitle).toBeTruthy();
            productMatch = true;
            break;
        }
    }
    expect(productMatch).toBeTruthy();
});