import {test as base, chromium,Page} from "@playwright/test"

type crmLoginFixture = {

    crmlogin:void
}

export const test =base.extend<crmLoginFixture>({

    crmlogin: async({page},use)=>{ 

       const crmlogin=undefined

        await page.goto("https://crmqa.ptw.com/");
        await page.locator("//input[@id='username']").fill("Pochamreddy.Reddy@side.inc");
        await page.locator("//input[@id='password']").fill("P@ssw0rd");
        await page.locator("//input[@id='loginButton']").click();

        await use(crmlogin)

        await page.locator("//button[@id='headlessui-popover-button-:ra:']").click();
        await page.locator("//button[normalize-space()='Logout']").click()
    }
})