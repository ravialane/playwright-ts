const {test,expect} = require('@playwright/test')

test('test iframe handling', async({page}) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    const framesPage = page.frameLocator("#courses-iframe");
    await framesPage.getByRole("link", {name: 'NEW All Access plan', exact: true}).click();

})