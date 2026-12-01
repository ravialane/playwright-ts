import { Before, After, setDefaultTimeout } from "@cucumber/cucumber";
import { chromium } from "@playwright/test";
import type { Browser, BrowserContext, Page } from '@playwright/test';
import { CustomWorld } from "./world.ts";

setDefaultTimeout(60 * 1000);

let browser: Browser;

Before(async function(this: CustomWorld){
    browser ??= await chromium.launch({
        headless: true
    });

    const context: BrowserContext = await browser.newContext();
    const page: Page = await context.newPage();

    this.initializePageObjects(page);
});

After(async function (this: CustomWorld) {
  await this.page?.context().close();
});