const { test: base, expect } = require('@playwright/test');
const { LoginPage } = require('../pageobjects/LoginPage.js')
const { DashBoardPage} = require('../pageobjects/DashboardPage.js')
const { CartPage } = require('../pageobjects/CartPage.js')
const { PaymentPage} = require('../pageobjects/PaymentPage.js')

exports.test = base.extend({
    loginPage: async({page}, use) => {
        await use(new LoginPage(page));
    },
    dashboardPage: async({page}, use) => {
        await use(new DashBoardPage(page));
    },
    cartPage: async({page}, use) => {
        await use(new CartPage(page));
    },
    paymentPage: async({page}, use) => {
        await use(new PaymentPage(page));
    }
})

exports.expect = expect;