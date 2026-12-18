

import {expect, test} from "@playwright/test"

test("Types of reports 1", async({page})=>{

    await page.goto("https://qahui.ptw.com/projects")
    const title = await page.title();
    console.log(title);
})

test("Types of reports 2", async({page})=>{

    await page.goto("https://sandbox-core5.clickworker.com/en/workplace/jobs")
    const title = await page.title();
    console.log(title);
})

test("Types of reports 3",async({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    const title = await page.title();
    console.log(title);
})

test("Tyoes of report 4", async({page})=>{

    await page.goto("https://ptwjira.atlassian.net/jira/software/projects/WDH/boards/1358?filter=&groupBy=none")
    const title = await page.title();
    console.log(title);
})