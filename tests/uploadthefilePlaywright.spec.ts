import { test, expect } from "@playwright/test"

test("uploading the single file", { tag: "@UI" }, async ({ page }) => {

    await page.goto("https://itsupportptw.zendesk.com/hc/en-us")
    await page.locator("(//input[@id='i0116'])[1]").fill("vahith.shetty@side.inc")
    await page.locator("(//input[@id='idSIButton9'])[1]").click()
    await page.locator("(//input[@id='i0118'])[1]").fill("R38$sky$THAR#2026")
    await page.locator("(//input[@id='idSIButton9'])[1]").click()
    await page.locator("//input[@id='idSIButton9']").click();
    await page.locator("(//a[@class='blocks-item-link'])[3]").click()

    //uplodaing the file
    await page.locator("//input[@id='request-attachments']").scrollIntoViewIfNeeded();
    await page.locator("//input[@id='request-attachments']").setInputFiles("C:\\Users\\vahith.shetty\\Downloads\\pexels-pixabay-357514 (1).webp")
    // await page.locator("//input[@id='request-attachments']").setInputFiles([])

})

test("uploading the multiple file file", { tag: "@UI" }, async ({ page }) => {

    await page.goto("https://itsupportptw.zendesk.com/hc/en-us")
    await page.locator("(//input[@id='i0116'])[1]").fill("vahith.shetty@side.inc")
    await page.locator("(//input[@id='idSIButton9'])[1]").click()
    await page.locator("(//input[@id='i0118'])[1]").fill("R38$sky$THAR#2026")
    await page.locator("(//input[@id='idSIButton9'])[1]").click()
    await page.locator("//input[@id='idSIButton9']").click();
    await page.locator("(//a[@class='blocks-item-link'])[3]").click()

    //uplodaing the multiple file
    await page.locator("//input[@id='request-attachments']").scrollIntoViewIfNeeded();
    await page.locator("//input[@id='request-attachments']").setInputFiles(["C:\\Users\\vahith.shetty\\Downloads\\pexels-pixabay-357514 (1).webp", "C:\\Users\\vahith.shetty\\Downloads\\Cover photo.png"])
    // await page.locator("//input[@id='request-attachments']").setInputFiles([])

    await page.pause()



})

test("Different scenario incase html tag does not have 'input tag'", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/upload")

    const waitPromise = page.waitForEvent('filechooser')
    await page.locator("//div[@id='drag-drop-upload']").click();
    const promiseResolved = await waitPromise
    await promiseResolved.setFiles("all-files\\jobset-J02479.csv")
    await page.pause()
})

test("Verify the downloaded file", async ({ page }) => {

    await page.goto("https://github.com/varaprasadreddy9676/open-reports/blob/claude/upbeat-volta-pe84n7/.claude/launch.json")

    const waitPromise = page.waitForEvent('download')
    await page.locator(".octicon.octicon-download").click()
    const promiseResolved = await waitPromise
    expect(promiseResolved.suggestedFilename()).toBe("launch.json")

})