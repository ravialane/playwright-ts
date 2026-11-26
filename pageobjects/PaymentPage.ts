import type {Page, Locator} from '@playwright/test';
import { expect } from '@playwright/test';

export class PaymentPage {
    page: Page;
    paymentMethod: Locator;
    selectCountryPlaceHolder: Locator;
    countryDropdown: Locator;
    placeOrder: Locator;
    constructor(page: Page) {
        this.paymentMethod = page.locator("div:has-text(' Payment Method ')");
        this.selectCountryPlaceHolder = page.getByPlaceholder("Select Country");
        this.countryDropdown = page.locator(".ta-results");
        this.placeOrder = page.locator("a:has-text('Place Order ')");
        this.page = page;
    }

    async checkPaymentPageLoaded() {
        await this.paymentMethod.last().waitFor();
    }

    async selectCountry(country: string) {
        await this.selectCountryPlaceHolder.pressSequentially(country, { delay: 150 });
        await this.countryDropdown.waitFor();
        const countryResultCount = await this.countryDropdown.locator("button").count();
        for (let i = 0; i < countryResultCount; ++i) {
            const c = await this.countryDropdown.locator("button").nth(i).textContent();
            if (c === " " + country) {
                await this.countryDropdown.locator("button").nth(i).click();
                break;
            }
        }
    }

    async placeTheOrder() {
        await this.placeOrder.click();
    }
}

export {expect};