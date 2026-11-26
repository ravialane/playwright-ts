import {test} from '../fixtures/pomanager.fixture.js';
import rawDataSet from "../data/place_order_test_data.json" with { type: "json" };

test('POM example', async({loginPage, dashboardPage, cartPage, paymentPage})=> {

    const productTitle = rawDataSet.productName;
    const userName = rawDataSet.userName;
    const password = rawDataSet.password;

    // Login
    await loginPage.goToLoginPage();
    await loginPage.login(userName, password);

    // Search for required product title and add to Cart
    await dashboardPage.searchProductAddToCart(productTitle);
    // Navigate to Cart
    await dashboardPage.navigateToCart();

    // check for added product in cart page
    await cartPage.checkProductInCart(productTitle);
    // Chekcout the product
    await cartPage.clickCheckout();

    // Check of payments page
    await paymentPage.checkPaymentPageLoaded();
    // Add require details and select country and place the order
    await paymentPage.selectCountry("India");
    await paymentPage.placeTheOrder();

})