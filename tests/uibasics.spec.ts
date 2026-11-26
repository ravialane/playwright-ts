import {test, expect} from '@playwright/test';

test.describe.configure({mode: 'parallel'})
test('@Web My first playwright test with browser context', async ({browser})=>
{
    // Create a new browser context to isolate this test.
    const context = await browser.newContext();
    // Open a new page in the browser context.
    const page = await context.newPage();
    // Navigate to the Playwright website.
    await page.goto('https://playwright.dev/');

});

test('@Web My playwright test without browser context', async ({page})=>
{
    // Navigate to the Playwright website using the built-in page fixture.
    await page.goto('https://playwright.dev/');
    // Print the page title for visibility during the test run.
    console.log(await page.title());
    // Verify that the page has the expected title.
    await expect(page).toHaveTitle('Fast and reliable end-to-end testing for modern web apps | Playwright');

});

test('@Web My first test with locators and actions', async ({page})=>
{
    // Open the practice login page.
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    // Enter an invalid username and password.
    await page.locator('#username').fill('ravi');
    await page.locator('#password').fill('pswd');
    // Submit the login form.
    await page.locator('#signInBtn').click();
    // Verify that the invalid login displays an error message.
    await expect(page.locator("div[class^='alert alert-danger'][style*='block']")).toContainText("Incorrect username/password.");

    // Enter valid login credentials.
    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('#password').fill('Learning@830$3mK2');
    // Submit the login form with the valid credentials.
    await page.locator('#signInBtn').click();

    // Locate all product title links displayed on the page.
    const prodTitles = page.locator('div.card-body h4.card-title a');

    // Print the first two product titles.
    console.log(await prodTitles.first().textContent());
    console.log(await prodTitles.nth(1).textContent());

    // Read and print all product titles.
    const titles = await prodTitles.allTextContents();
    console.log(titles);
});

test('@web UI controls', async({page}) => {

    // Create locators for the controls used in this test.
    const username = page.locator('#username');
    const password = page.locator('#password');
    const selectDropdown = page.locator("select.form-control");
    const radioButton = page.locator("#usertype");
    const checkBox = page.locator("#terms");
    const blinkingText = page.locator("[href*='documents-request']");
    // Open the practice login page.
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    // Select the consultant option from the user type dropdown.
    await selectDropdown.selectOption("consult");

    // Select the last user type radio button.
    await radioButton.last().click();
    // Confirm the radio button selection in the browser dialog.
    await page.locator("#okayBtn").click();
    // Verify that the radio button is selected.
    await expect(radioButton.last()).toBeChecked();
    // Print the current checked state of the radio button.
    console.log(await radioButton.last().isChecked());

    // Check the terms and conditions checkbox.
    await checkBox.click();
    // Verify that the checkbox is selected.
    await expect(checkBox).toBeChecked();

    // Uncheck the terms and conditions checkbox.
    await checkBox.uncheck();
    // Verify that the checkbox is not selected.
    expect(await checkBox.isChecked()).toBeFalsy();

    // Check the terms and conditions checkbox again.
    await checkBox.check();
    // Verify that the checkbox is selected again.
    await expect(checkBox).toBeChecked();

    // Verify that the document link has the expected CSS class.
    await expect(blinkingText).toHaveAttribute("class", "blinkingText");
});

test('@Web Window handles', async({browser}) => {

    // Create a new browser context and page for the window-handling test.
    const context = await browser.newContext();
    const page = await context.newPage();
    // Open the practice login page.
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    // Locate the link that opens the document in a new page.
    const documentLink = page.locator("[href*='documents-request']");


    // Wait for the new page while clicking the document link.
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        documentLink.click()
    ])

    // Read the text displayed on the newly opened page.
    const textInRedFont = newPage.locator(".red");
    const text = await textInRedFont.textContent();
    // Print the text found on the new page.
    console.log(text);

    // Extract the email address from the page text.
    const match = text?.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    const email = match?.[0];
    if(!email){
        throw new Error("No valid email address found in text");
    }
    
    // Enter the extracted email address on the original page.
    const username = page.locator('#username');
    await username.fill(email);
    // Print the value entered into the username field.
    console.log(await username.inputValue());
    
});