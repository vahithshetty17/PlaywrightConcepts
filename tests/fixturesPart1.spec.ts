import {test} from "../fixtures/customFixtures"

test("Custom fixture -Contacts module", async({page,crmlogin})=>{

    
    await page.locator ("//span[normalize-space()='Contacts']").click()
   
})

test("Custom fixture - Accoundt module",async({page,crmlogin})=>{

    await page.locator ("//span[normalize-space()='Accounts']").click()
})