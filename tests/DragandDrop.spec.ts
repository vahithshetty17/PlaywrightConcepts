import {test,expect} from "@playwright/test"

 test("Drag and Drop in Manual WAy",{tag:"@UI"}, async ({ page }) => {

     await page.goto("https://crmqa.ptw.com/dashboard");
        await page.locator("(//input[@id='username'])[1]").fill("Pochamreddy.Reddy@side.inc")
        await page.locator("//input[@id='password']").fill("P@ssw0rd")
        await page.locator("//input[@id='loginButton']").click();
        await page.locator("//span[normalize-space()='Contacts']").click()
        await page.locator("//img[@alt='Rearrange Columns']").click()

        //Drag and dorp

       await page.waitForTimeout(2000) 

        await page.locator("//label[normalize-space()='Email']").hover()
        await page.mouse.down()
        await page.locator("//label[@for='designation']").hover()
        await page.mouse.up()

        await page.waitForTimeout(3000) 

        
 })

  test("Drag and Drop using drag drop mtd",{tag:"@UI"}, async ({ page }) => {

     await page.goto("https://crmqa.ptw.com/dashboard");
        await page.locator("(//input[@id='username'])[1]").fill("Pochamreddy.Reddy@side.inc")
        await page.locator("//input[@id='password']").fill("P@ssw0rd")
        await page.locator("//input[@id='loginButton']").click();
        await page.locator("//span[normalize-space()='Contacts']").click()
        await page.locator("//img[@alt='Rearrange Columns']").click()

        //Drag and dorp

       await page.waitForTimeout(2000) 

       //Giveing the postion
        await page.locator("//label[normalize-space()='Email']").dragTo(page.locator("//label[@for='designation']"),{
              sourcePosition:{x:0,y:0},
              targetPosition:{x:0,y:0}


        })
       
        //normal drag and drop
       // await page.locator("//label[normalize-space()='Email']").dragTo(page.locator("//label[@for='designation']"))

        await page.waitForTimeout(3000) 

        
 })