const {expect} = require('@playwright/test')

class DashBoardPage{
    constructor(page){
        this.productCard = page.locator(".card-body");
        this.productCardTitle = page.locator(".card-body b");
        this.cartLink = page.locator("[routerLink*=cart1]");
    }

    async searchProductAddToCart(productName){
        await this.productCardTitle.last().waitFor();

        const productCount = await this.productCardTitle.count();
        let hasProductFound = false;
        for(let i=0; i<productCount; ++i){
            if(await this.productCard.nth(i).locator("b").textContent() === productName){
                await this.productCard.nth(i).locator("text= Add To Cart").click();
                console.log("Product added");
                hasProductFound = true;
                break;
            }
        }
        expect(hasProductFound).toBeTruthy();
    }

    async navigateToCart(){
        await this.cartLink.click();
    }
}

module.exports = {DashBoardPage};