import {test, expect,chromium} from "@playwright/test"

test("vah", async({})=>{

const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://devhui.ptw.com/login');
  await page.locator("//input[@placeholder='Email']").fill('vahith.shetty@side.inc');
  await page.locator("//input[@placeholder='Password']").fill('Testing@123');
  await page.locator("//button[normalize-space()='LOGIN']").click();

  const otp = '000000';
  const boxes = page.locator('input[inputmode="numeric"][maxlength="1"]');

  await expect(boxes).toHaveCount(6, { timeout: 15000 }); // waits for OTP screen

  await boxes.first().click();
  await page.keyboard.type(otp, { delay: 100 });

  await page.getByRole('button', { name: 'VERIFY' }).click();
  await page.waitForURL("https://devhui.ptw.com/login-as", { timeout: 3000 })
  await page.context().storageState({path:"./Playwright/.auth/auth.json"})
})