
import {test,expect} from "@playwright/test"

// test("login Setup", async({page})=>{

// //        await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
// //         await page.locator("//input[@placeholder='Username']").fill("Admin")
// //         await page.locator("//input[@placeholder='Password']").fill("admin123")
// //         await page.locator("//button[normalize-space()='Login']").click();
// //         await page.waitForURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
// //         await expect(page.locator("//h6[normalize-space()='Dashboard']")).toBeVisible()
// //         await page.context().storageState({path:"./play/.auth/oth.json"})

//   await page.goto('https://devhui.ptw.com/login');
//   await page.locator("//input[@placeholder='Email']").fill('vahith.shetty@side.inc');
//   await page.locator("//input[@placeholder='Password']").fill('Testing@123');
//   await page.locator("//button[normalize-space()='LOGIN']").click();

//   const otp = '000000';
//   const boxes = page.locator('input[inputmode="numeric"][maxlength="1"]');

//   await expect(boxes).toHaveCount(6, { timeout: 15000 }); // waits for OTP screen

//   await boxes.first().click();
//   await page.keyboard.type(otp, { delay: 100 });
//   await page.getByRole('button', { name: 'VERIFY' }).click();
//   await page.getByText("Select Role").click();
//   await page.getByText("Admin").click();
//   await page.locator("button:has-text(\"CONTINUE\")").click();
//   await page.waitForURL("https://devhui.ptw.com/manager-dashboard", { timeout: 3000 })
//   await page.context().storageState({path:"./Playwright/.auth/auth.json"})
//})