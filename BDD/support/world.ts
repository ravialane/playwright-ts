import { setWorldConstructor, World, type IWorldOptions } from "@cucumber/cucumber";
import type { Page } from "@playwright/test";
import { LoginPage } from "../../pageobjects/LoginPage.ts";
import { CartPage } from "../../pageobjects/CartPage.ts";
import { DashBoardPage } from "../../pageobjects/DashboardPage.ts";
import { PaymentPage } from "../../pageobjects/PaymentPage.ts";

export class CustomWorld extends World{
    page!: Page;
    loginPage!: LoginPage;
    cartPage!: CartPage;
    dashboardPage!: DashBoardPage;
    paymentPage!: PaymentPage;

    constructor(options: IWorldOptions){
        super(options);
    }

    initializePageObjects(page: Page){
        this.page = page;

        this.loginPage = new LoginPage(page);
        this.cartPage = new CartPage(page);
        this.dashboardPage = new DashBoardPage(page);
        this.paymentPage = new PaymentPage(page);
    }
}

setWorldConstructor(CustomWorld);