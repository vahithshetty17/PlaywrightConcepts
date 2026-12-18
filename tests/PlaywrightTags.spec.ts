import {expect, test} from "@playwright/test"

test.use({
    headless:false
})

test.describe("Tags, @sanity",()=>{

    test("Login to the side @UI", async({page})=>{

    await page.goto("https://side.inc/")
    let title = await page.title()
    console.log(title)
})

test("Open the WFM @API", async({page})=>{

    await page.goto("https://wfmqa.ptw.com/")
    let title = await page.title()
    console.log(title)

})

test("spicejet @UI", async({page})=>{

    await page.goto("https://www.spicejet.com/")
    let title = await page.title()
    console.log(title)
})

})

test("login facebook @API", async({page})=>{

    await page.goto("https://www.facebook.com/")
    let title =await page.title()
    console.log(title)
})

test("login zendesk @UI", async({page})=>{

    await page.goto("https://itsupportptw.zendesk.com/")
    let title =await page.title()
    console.log(title)
})

test("Know Be4 @UI", async({page})=>{

    await page.goto("https://training.knowbe4.com/app/login")
    let title =await page.title()
    console.log(title)

})

test("cloud form @Smoke", async({page})=>{

    await page.goto("https://forms.cloud.microsoft/")
    let title =await page.title()
    console.log(title)
    
})


