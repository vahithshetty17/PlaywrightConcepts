
import {test,expect} from "@playwright/test"

test("CRM test", async ({page})=>{

   // await page.goto("https://crmqa.ptw.com/login")

   //Take the screen shot of the page
   // await expect(page).toHaveScreenshot()

   //Taking a screen shot with .png/.webp
   // await expect(page).toHaveScreenshot("CRM.webp")

   //Creating a folder storing the images
   // await expect(page).toHaveScreenshot(["ParentFolder/ChildFolder","CRM.png"])
    // await expect(page).toHaveScreenshot(["Child1","abc","CRM 2.png"])

   //Taking full page screen shot
   // await expect(page).toHaveScreenshot("CRMFullPageScreenshot.png",{fullPage:true})

   //Pixel related testing 
   // await expect(page).toHaveScreenshot("MaxdiffPixelCRM.png",{maxDiffPixels:4000})
   // await expect(page).toHaveScreenshot("MaxdiffPixelratioCRM.png", {maxDiffPixelRatio:0.1})

   //Masking
   // await expect(page).toHaveScreenshot("UserNameMasking.png",{mask:[page.locator("//input[@id='username']")]})
   // await expect(page).toHaveScreenshot("MultiMask.png",{mask:[page.locator("//input[@id='username']"), page.locator("//input[@id='password']")]})

   //Particular screen elemnet/table etc ss and masking
   //await expect(page.locator("(//div[@class='login_bx_1'])[1]")).toHaveScreenshot("loginblock.png")
   // await expect(page.locator("(//div[@class='login_bx_1'])[1]")).toHaveScreenshot("loginblockMasking.png",{mask:[page.locator("//input[@id='username']")]})

   //Taking screen shot on the mobile phone
   // await expect(page).toHaveScreenshot("Mobilescrrenshot.png")

   //updating the screen shot
   // await page.goto("https://qahui.ptw.com/login")
   //npx playwright test tests/CompareScreenshotanddetectUIChanges.spec.ts --update-snapshots

   // await expect(page).toHaveScreenshot("UpdateScreenshot.png")

   //To hide the frames in the website
   await page.goto("https://seleniumbase.io/w3schools/iframes")
   await expect(page).toHaveScreenshot("hideFrames.png",{stylePath:"screenshot.css"})

   //NON Image screen shot
   //await page.goto("https://qahui.ptw.com/login")
   //expect(await page.locator("(//p[@class='text-white/60 font-24 leading-relaxed pl-2'])[1]").textContent()).toMatchSnapshot("headers.text")



   await page.pause()

   
   
})