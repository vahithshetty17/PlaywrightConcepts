
//install npm i dotenv


import {test, expect} from "@playwright/test"

test.use({headless:false})

test("multiple env", async({page})=>{

    console.log(process.env.URL)

     await page.goto(process.env.URL!)
   await page.locator("//input[@placeholder='Email']").fill(process.env.EMAILID!);
   await page.locator("//input[@placeholder='Password']").fill(process.env.PASSWORD!)
    await page.pause();


})

test("Multiple env from cross env", async({page})=>{

    //install cross env

      console.log(process.env.URL)

   await page.goto(process.env.URL!)
   await page.locator("//input[@placeholder='Email']").fill(process.env.EMAILID!);
   await page.locator("//input[@placeholder='Password']").fill(process.env.PASSWORD!)
   await page.pause();
})