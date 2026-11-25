const {test, expect} = require('@playwright/test')

test('alert dialog tests', async({page}) =>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    page.on('dialog', dialog => dialog.accept());
    await page.locator("#confirmbtn").click();

    await page.getByRole('button', {name: 'Mouse Hover'}).hover();
    page.pause();

})