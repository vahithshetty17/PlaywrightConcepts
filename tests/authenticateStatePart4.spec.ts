import {test, expect} from "@playwright/test"

//This will avoid  the authenticate statte
test.use({storageState:{cookies:[],origins:[]}})



test.beforeEach("By global Set-up", async({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
    await page.locator("//input[@placeholder='Username']").fill("Admin")
    await page.locator("//input[@placeholder='Password']").fill("admin123")
    await page.locator("//button[normalize-space()='Login']").click();
    await page.waitForURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
    await expect(page.locator("//h6[normalize-space()='Dashboard']")).toBeVisible()
})

test("Navigate to Admin Module", async({page, context})=>{


    //avoid the authenticate statet for the particulat test caese
    await context.clearCookies()
    await page.locator("(//span[normalize-space()='Admin'])[1]").click()
    await expect(page.locator("//span[@class='oxd-topbar-header-breadcrumb']")).toBeVisible()
    await page.locator("(//button[normalize-space()='Add'])[1]").click();
    await page.locator("//button[normalize-space()='Cancel']").click()
})

test("Navigate to the time module", async({page})=>{

    await page.locator("body > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > aside:nth-child(1) > nav:nth-child(1) > div:nth-child(2) > ul:nth-child(2) > li:nth-child(4) > a:nth-child(1) > span:nth-child(2)").click()
    await expect(page.locator("(//h6[@class='oxd-text oxd-text--h6 oxd-topbar-header-breadcrumb-module'])[1]")).toBeVisible()
    await page.locator("(//input[@placeholder='Type for hints...'])[1]").fill("Vahith")
    await page.locator("//button[@type='submit']").click()
    await expect(page.locator("//span[@class='oxd-text oxd-text--span oxd-input-field-error-message oxd-input-group__message']")).toBeVisible()
})