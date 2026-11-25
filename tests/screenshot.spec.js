const {test, expect} = require('@playwright/test');

test('screenshot', async({page}) => {

    // Create locators for the controls used in this test.
    const selectDropdown = page.locator("select.form-control");
    const radioButton = page.locator("#usertype");
    const checkBox = page.locator("#terms");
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
    await checkBox.screenshot({path: "screenshot_ele1.jpg"});
    await checkBox.click();
    // Verify that the checkbox is selected.
    await expect(checkBox).toBeChecked();
    await checkBox.screenshot({path: "screenshot_ele2.jpg"});
    await page.screenshot({path: "screenshot1.jpg"});
})

test('visual test', async({page}) => {

    await page.goto("https://google.com");
    expect(await page.screenshot()).toMatchSnapshot("google.png");

})