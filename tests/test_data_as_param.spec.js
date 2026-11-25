const { mergeTests } = require('@playwright/test');
const {test: pomanager} = require('../fixtures/pomanager.fixture.js');
const {test: testdata} = require('../fixtures/testdata.fixture.js');
const dataSets = JSON.parse(JSON.stringify(require('../data/place_array_orders_test_data.json')));

const test = mergeTests(pomanager, testdata);

for (const data of dataSets) {
    test(`test data with for loop ${data.productName}`, async ({ loginPage, cartPage, dashboardPage, paymentPage}) => {
        await loginPage.goToLoginPage();
        await loginPage.login(data.userName, data.password);

        // Search for required product title and add to Cart
        await dashboardPage.searchProductAddToCart(data.productName);
        // Navigate to Cart
        await dashboardPage.navigateToCart();

        // check for added product in cart page
        await cartPage.checkProductInCart(data.productName);
        // Chekcout the product
        await cartPage.clickCheckout();

        // Check of payments page
        await paymentPage.checkPaymentPageLoaded();
        // Add require details and select country and place the order
        await paymentPage.selectCountry("India");
        await paymentPage.placeTheOrder();
    }
    )
}

test('test data from fixture' , async ({ loginPage, cartPage, dashboardPage, paymentPage, testDataForOrder}) => {
        await loginPage.goToLoginPage();
        await loginPage.login(testDataForOrder.userName, testDataForOrder.password);

        // Search for required product title and add to Cart
        await dashboardPage.searchProductAddToCart(testDataForOrder.productName);
        // Navigate to Cart
        await dashboardPage.navigateToCart();

        // check for added product in cart page
        await cartPage.checkProductInCart(testDataForOrder.productName);
        // Chekcout the product
        await cartPage.clickCheckout();

        // Check of payments page
        await paymentPage.checkPaymentPageLoaded();
        // Add require details and select country and place the order
        await paymentPage.selectCountry("India");
        await paymentPage.placeTheOrder();
    }
    )