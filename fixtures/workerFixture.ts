import {test as base,chromium,Page} from "@playwright/test"

type crmloginworkerfixture ={

    crmlogin:void
}


export const test =base.extend<{},crmloginworkerfixture>({

    crmlogin:[async({},use)=>{
        const crmlogin =undefined
        const browser =await chromium.launch()
       const context = await browser.newContext()
       const page  = await context.newPage()
        await page.goto("https://crmqa.ptw.com/");
        await page.locator("//input[@id='username']").fill("Pochamreddy.Reddy@side.inc");
        await page.locator("//input[@id='password']").fill("P@ssw0rd");
        await page.locator("//input[@id='loginButton']").click();
        await use(crmlogin)


    },{scope:"worker"}]
})

export {expect}  from "@playwright/test"