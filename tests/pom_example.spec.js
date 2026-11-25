const {test} = require('../fixtures/pomanager.fixture.js');
const dataSet = JSON.parse(JSON.stringify(require('../data/place_order_test_data.json')));


test('POM example', async({loginPage, dashboardPage, cartPage, paymentPage})=> {

    const productTitle = dataSet.productName;
    const userName = dataSet.userName;
    const password = dataSet.password;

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