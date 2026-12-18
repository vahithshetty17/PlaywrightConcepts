import { test, expect } from "@playwright/test"
import { parse } from "csv-parse/sync";
import { DataProvider } from "../Utils/dataProvider";
import fs from "fs"

const records = parse(fs.readFileSync("test-data\\campaigndata.csv"), {
    columns: true,
    skip_empty_lines: true,
    // delimiter:

})

records.forEach((data:any) => {

    test(`Read the data from the csv file ${data.id}`, async ({ page }) => {

        //NEED TO INSTALL "npm i csv-parse"




        await page.goto("https://crmqa.ptw.com/dashboard");
        await page.locator("(//input[@id='username'])[1]").fill("Pochamreddy.Reddy@side.inc")
        await page.locator("//input[@id='password']").fill("P@ssw0rd")
        await page.locator("//input[@id='loginButton']").click();
        await page.locator("//span[normalize-space()='Campaigns']").click()

        await page.locator("//button[normalize-space()='Create Campaign']").click();

        await page.locator("//input[@id='create_campaign_name']").fill(data.CampaignName,{timeout:30000})
        await page.locator("//input[@id='create_campaign_budget_cost']").fill(data.BudgetedCost,{timeout:30000})
        await page.locator("//input[@id='create_campaign_expected_rev']").fill(data.ExpectedRevenue,{timeout:30000})
        await page.locator("//textarea[@id='create_campaign_description']").pressSequentially(data.Description,{delay:3000})





    })



})


for(const record of records as any){

    test(`Read the data from the csv file 2 ${record.id}`, async ({ page }) => {

        //NEED TO INSTALL "npm i csv-parse"




        await page.goto("https://crmqa.ptw.com/dashboard");
        await page.locator("(//input[@id='username'])[1]").fill("Pochamreddy.Reddy@side.inc")
        await page.locator("//input[@id='password']").fill("P@ssw0rd")
        await page.locator("//input[@id='loginButton']").click();
        await page.locator("//span[normalize-space()='Campaigns']").click()

        await page.locator("//button[normalize-space()='Create Campaign']").click();

        await page.locator("//input[@id='create_campaign_name']").fill(record.CampaignName,{timeout:30000})
        await page.locator("//input[@id='create_campaign_budget_cost']").fill(record.BudgetedCost,{timeout:30000})
        await page.locator("//input[@id='create_campaign_expected_rev']").fill(record.ExpectedRevenue,{timeout:30000})
        await page.locator("//textarea[@id='create_campaign_description']").pressSequentially(record.Description,{delay:3000})





    })
}

const values = DataProvider.readCsv("test-data\\campaigndata.csv")

for(const value of values as any){

     test(`Read the data from the csv file 3 ${value.id}`, async ({ page }) => {

        //NEED TO INSTALL "npm i csv-parse"




        await page.goto("https://crmqa.ptw.com/dashboard");
        await page.locator("(//input[@id='username'])[1]").fill("Pochamreddy.Reddy@side.inc")
        await page.locator("//input[@id='password']").fill("P@ssw0rd")
        await page.locator("//input[@id='loginButton']").click();
        await page.locator("//span[normalize-space()='Campaigns']").click()

        await page.locator("//button[normalize-space()='Create Campaign']").click();

        await page.locator("//input[@id='create_campaign_name']").fill(value.CampaignName,{timeout:30000})
        await page.locator("//input[@id='create_campaign_budget_cost']").fill(value.BudgetedCost,{timeout:30000})
        await page.locator("//input[@id='create_campaign_expected_rev']").fill(value.ExpectedRevenue,{timeout:30000})
        await page.locator("//textarea[@id='create_campaign_description']").pressSequentially(value.Description,{delay:3000})





    })
}


