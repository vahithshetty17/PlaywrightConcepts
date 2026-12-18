/*
Step 1: Install 'npm install -D allure-playwright'
Step2

*/
import {test} from "@playwright/test"

test("Allure Report", async({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator("//input[@placeholder='Username']").fill("Admin")
    await page.locator("//input[@placeholder='Password']").fill("admin123")
    await page.locator("//button[normalize-space()='Login']").click()
})