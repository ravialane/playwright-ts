import {test, expect} from '@playwright/test'

test('register and login', async({page})=> {
    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator("#userEmail").fill("rkshetty1@gmail.com");
    await page.locator("#userPassword").fill("Iamking@000");
    await page.locator("#login").click();

    // await page.waitForLoadState('networkidle');
    await page.locator("div.card-body h5 b").last().waitFor();
    const titles = await page.locator("div.card-body h5 b").allTextContents();
    console.log(titles);

});

test('Add product to cart and checkout', async({page})=> {

    const productTitle = "iphone 13 pro";
    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator("#userEmail").fill("rkshetty1@gmail.com");
    await page.locator("#userPassword").fill("Iamking@000");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    const productCard = page.locator(".card-body");
    const productCardTitle = page.locator(".card-body b");
    await productCardTitle.last().waitFor();

    // Adding Required product to cart
    const productCount = await productCardTitle.count();
    let hasProductFound = false;
    for(let i=0; i<productCount; ++i){
        console.log(i);
        if(await productCard.nth(i).locator("b").textContent() === productTitle){
            await productCard.nth(i).locator("text= Add To Cart").click();
            console.log("Product added");
            hasProductFound = true;
            break;
        }
    }
    expect(hasProductFound).toBeTruthy();

    const cartLink = page.locator("[routerLink*=cart]");
    await cartLink.click();

    const cartSection = page.locator(".cart");
    await cartSection.waitFor();
    await page.locator("div.cart ul li").last().waitFor();
    const bool = await page.locator("h3:has-text('iphone 13 pro')").isVisible();
    expect(bool).toBeTruthy();
    const checkoutButton = page.locator("text=Checkout");
    await checkoutButton.click();

    const paymentPage = page.locator("div:has-text(' Payment Method ')");
    await paymentPage.last().waitFor();

    await page.getByPlaceholder("Select Country").pressSequentially('ind', {delay:150});
    const countryDropdown = page.locator(".ta-results");
    await countryDropdown.waitFor();
    const countryResultCount = await countryDropdown.locator("button").count();
    for(let i=0; i<countryResultCount; ++i){
        const country = await countryDropdown.locator("button").nth(i).textContent();
        if(country ===" India"){
            await countryDropdown.locator("button").nth(i).click();
            break;
        }
    }

    const placeOrder = page.locator("a:has-text('Place Order ')");
    await placeOrder.click();

    const orderConfirmationPage = page.locator(".hero-primary");
    await expect(orderConfirmationPage).toHaveText(' Thankyou for the order. ');

    const orderId = await page.locator(".ng-star-inserted .em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);
    const orderHistoryLink = page.locator("button[routerlink*='myorders']");
    await orderHistoryLink.click();

    const ordersPage = page.locator("h1:has-text('Your Orders')");
    await ordersPage.waitFor();
    const orderList = page.locator("tbody tr");
    const orderCount = await orderList.count();

    let productMatch = false;
    for(let i=0 ; i< orderCount; i++){
        console.log(i);
        const actualOrderId = (await orderList.nth(i).locator("th").textContent())?.trim();
        console.log(actualOrderId);
        if(actualOrderId && orderId && orderId.includes(actualOrderId)){
            expect(await orderList.nth(i).locator('td').nth(1).textContent() === productTitle).toBeTruthy();
            productMatch = true;
            break;
        }
    }
    expect(productMatch).toBeTruthy();

}
)