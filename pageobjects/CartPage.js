const {expect} = require('@playwright/test')

class CartPage{
    constructor(page){
        this.cartSection = page.locator(".cart");
        this.lastProductInCart = page.locator("div.cart ul li").last();
        this.checkoutButton = page.locator("text=Checkout");
        this.page = page;
    }

    async checkProductInCart(productName){
        await this.cartSection.waitFor();
        await this.lastProductInCart.waitFor();
        const bool = await this.page.locator(`h3:has-text('${productName}')`).isVisible();
        expect(bool).toBeTruthy();
    }

    async clickCheckout(){
        await this.checkoutButton.click();
    }

}
module.exports = {CartPage};