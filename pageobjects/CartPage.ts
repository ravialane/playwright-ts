import type {Page, Locator} from '@playwright/test';
import {expect} from '@playwright/test';


export class CartPage{
    page: Page;
    cartSection: Locator
    lastProductInCart: Locator
    checkoutButton: Locator
    constructor(page: Page){
        this.page = page;
        this.cartSection = page.locator(".cart");
        this.lastProductInCart = page.locator("div.cart ul li").last();
        this.checkoutButton = page.locator("text=Checkout");
    }

    async checkProductInCart(productName: string){
        await this.cartSection.waitFor();
        await this.lastProductInCart.waitFor();
        const bool = await this.page.locator(`h3:has-text('${productName}')`).isVisible();
        expect(bool).toBeTruthy();
    }

    async clickCheckout(){
        await this.checkoutButton.click();
    }
}

export {expect};
