import {test, expect, request} from 'playwright/test';
const loginPayload = {userEmail: "rkshetty1@gmail.com", userPassword: "Iamking@000"};
const placeOrderInput = {"orders":[{"country":"India","productOrderedId":"6960ea76c941646b7a8b3dd5"}]};
import {APIUtils, type PlaceOrderResult} from '../utils/APIUtils.ts';
let placeOrderResponse: PlaceOrderResult;

test.beforeAll( async() => {
    const apiContext =  await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload);
    placeOrderResponse =  await apiUtils.placeOrder(placeOrderInput);

});

test.beforeEach(async() => {

});

test('web api login test', async({page}) => {

    const productTitle = "iphone 13 pro";

    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, placeOrderResponse.token);

    await page.goto("https://rahulshettyacademy.com/client/");

    await page.route("**/*.css", route => route.abort());

    page.on('request', request => console.log(request.url()));
    page.on('response', response => console.log(response.status()));
    await page.goto("https://rahulshettyacademy.com/client/");
    await page.route("**/*.{jpg, png, jpeg}", route => route.abort());
    await page.goto("https://rahulshettyacademy.com/client/");
    page.pause();
    await page.goto("https://rahulshettyacademy.com/client/");
});