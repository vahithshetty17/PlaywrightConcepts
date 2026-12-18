import { test } from "@playwright/test"

test("Side portal", {
    annotation: {
        type: "SIDE PORTAL WEBSITE TESTING",
        description: "https://side.inc/"
    }
}, async ({ page }) => {

    await page.goto("https://poletowininternational.sharepoint.com/sites/SidePortal")
    let title = await page.title()
    console.log(title)

})

test("Open the WFM with multiple annotations", {
    annotation: [{
        type: "WFM portal website",
        description: "https://wfm.ptw.com/ess/attendance/timesheet"

    }, {
        type: "JIRA BUG TICKET",
        description: "https://ptwjira.atlassian.net/browse/WDH-745"
    }]
}, async ({ page }) => {

    await page.goto("https://wfmqa.ptw.com/")
    let title = await page.title()
    console.log(title)

})


test("spicejet with annotation and tags", {
    annotation: [{
        type: "SpiceJet portal website",
        description: "https://www.spicejet.com/"

    }, {
        type: "JIRA BUG TICKET",
        description: "https://ptwjira.atlassian.net/browse/WDH-745"
    }], tag: "@UI"
}, async ({ page }) => {

    await page.goto("https://www.spicejet.com/")
    let title = await page.title()
    console.log(title)

})

test.describe("annotations and tags", {
    tag: ['@Smoke', "@API"],
    annotation: {
        type: "All Website",
        description: "https://wfmqa.ptw.com/",

    }
}, async () => {

    test("Open the WFM", { tag: "@UI" }, async ({ page }) => {

        await page.goto("https://wfmqa.ptw.com/")
        let title = await page.title()
        console.log(title)

    })

    test("spicejet", { tag: "@API" }, async ({ page }) => {

        await page.goto("https://www.spicejet.com/")
        let title = await page.title()
        console.log(title)
    })
})

