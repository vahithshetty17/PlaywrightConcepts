import {test,expect} from "@playwright/test"

 test("KeyBorad Feature test",{tag:"@UI"}, async ({ page }) => {

        await page.goto("https://itsupportptw.zendesk.com/hc/en-us")
        await page.locator("(//input[@id='i0116'])[1]").fill("vahith.shetty@side.inc")
        await page.locator("(//input[@id='idSIButton9'])[1]").click()
        await page.locator("(//input[@id='i0118'])[1]").fill("R38$sky$THAR#2026")
        await page.locator("(//input[@id='idSIButton9'])[1]").click()
        await page.locator("//input[@id='idSIButton9']").click();
        await page.locator("(//a[@class='blocks-item-link'])[3]").click()

        const textBox = page.locator("//div[@aria-label='Description. Press Alt+0 for help.']")
        await textBox.press('V+A+H+I+T+H')
        await textBox.press('Control+a+x')

        const subjectTextBox = await page.locator("//input[@id='request_subject']")
        await subjectTextBox.press('Control+v')
        await subjectTextBox.press('ArrowLeft')

        await page.keyboard.press('Control+a')
        await page.keyboard.press('Backspace')
        await page.keyboard.press('s+h+e+t+t+y')


        await  page.pause()

       

        


    })