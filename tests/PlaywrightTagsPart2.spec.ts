import { expect, test } from "@playwright/test"

test.use({
    headless: false
})

test.describe("Tags", { tag: "@sanity" }, () => {

   test("Side portal",{tag:['@UI','@API']},async({page})=>{

    await page.goto("https://poletowininternational.sharepoint.com/sites/SidePortal")
        let title = await page.title()
        console.log(title)

   })

    test("Open the WFM",{tag:"@UI"}, async ({ page }) => {

        await page.goto("https://wfmqa.ptw.com/")
        let title = await page.title()
        console.log(title)

    })

    test("spicejet",{tag:"@API"}, async ({ page }) => {

        await page.goto("https://www.spicejet.com/")
        let title = await page.title()
        console.log(title)
    })

})

test("login facebook @API", async ({ page }) => {

    await page.goto("https://www.facebook.com/")
    let title = await page.title()
    console.log(title)
})

test("login zendesk",{tag:'@UI'}, async ({ page }) => {

    await page.goto("https://itsupportptw.zendesk.com/")
    let title = await page.title()
    console.log(title)
})

test("Know Be4 @UI",{tag:['@API','@Smoke']}, async ({ page }) => {

    await page.goto("https://training.knowbe4.com/app/login")
    let title = await page.title()
    console.log(title)

})

test("cloud form",{tag:'@Smoke'}, async ({ page }) => {

    await page.goto("https://forms.cloud.microsoft/")
    let title = await page.title()
    console.log(title)

})
