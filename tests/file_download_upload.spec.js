const {writeToExcel} = require('../utils/excelUtil.js');
const {test, expect} = require('@playwright/test');

test("File download upload", async({page}) => {

    const searchText = "Apple";
    const updateValue = "400";
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const download = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download' }).click();
    const dl = await download;

    const filePath = "/Users/ravialane/Downloads/download.xlsx";
    await writeToExcel(searchText, updateValue, {row:0, col: 2}, filePath, "Sheet1");
    // writeToExcel("Apple", "415", {row:0, col: 2}, "excel_download_test.xlsx", "Sheet1");
    
    await page.locator('#fileinput').setInputFiles(filePath);
    const desiredRow = page.getByRole('row').filter({ has: page.getByText(searchText) });
    await expect(desiredRow.locator('#cell-4-undefined')).toContainText(updateValue);

})