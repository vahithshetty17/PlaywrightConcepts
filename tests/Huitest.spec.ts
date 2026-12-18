import {test} from "@playwright/test"

test.beforeEach("By global Set-up", async({page})=>{

    await page.goto("https://devhui.ptw.com/manager-dashboard")
})

test("Navigate to the project Module", async({page})=>{

    await page.locator("//a[contains(text(),'Projects')]").click()
    // await page.locator("//button[normalize-space()='+ NEW PROJECT']").click()
    await page.locator("body > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(3) > main:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > table:nth-child(1) > tbody:nth-child(2) > tr:nth-child(1) > td:nth-child(8) > button:nth-child(1)").click()

    const searchUser = await page.getByPlaceholder('Search User',{ exact: true })
    await searchUser.fill("vahith shetty")
    
    let newUser3:string= 'vahith.shetty+6000@side.inc'
    let mewUser:string='vahith.shetty+4000@side.inc'
    let mewUser2:string='vahith.shetty+5000@side.inc'
    let exsistingUser:string='Vahith Shetty7'
    await page.getByRole('button', { name: exsistingUser }).click()

    searchUser.clear()
    searchUser.fill("vahith.shetty+4000@side.inc")
    await page.getByRole('button', { name: mewUser }).click()

    searchUser.clear()
    searchUser.fill("vahith.shetty+5000@side.inc")
    await page.getByRole('button', { name: mewUser2 }).click()

    searchUser.clear()
    searchUser.fill("vahith.shetty+6000@side.inc")
    await page.getByRole('button', { name: newUser3 }).click()

    await page.getByRole('button', { name: 'Reviewer' }).nth(3).click({force:true});
  await page.getByRole('button', { name: 'Project Manager' }).nth(1).click({force:true});

     await page.pause()


})

test("Navigate to the project Module", async({page})=>{

    await page.goto("https://devhui.ptw.com/manager-dashboard")
    


})