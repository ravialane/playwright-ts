import { test as base, expect} from '@playwright/test';
import { LoginPage } from '../pageobjects/LoginPage.ts';
import { DashBoardPage } from '../pageobjects/DashboardPage.ts';
import { CartPage } from '../pageobjects/CartPage.ts';
import { PaymentPage } from '../pageobjects/PaymentPage.ts';

type PageFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashBoardPage;
  cartPage: CartPage;
  paymentPage: PaymentPage;
};

export const test = base.extend<PageFixtures>({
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

export {expect};