/*
  Best way to answer in an interview
You can say:

"Playwright provides three important methods for handling network requests. route.continue() allows the original request to 
reach the backend, route.fulfill() intercepts the request and returns a mocked response, 
and route.abort() blocks the request completely. I use these methods for monitoring API calls,
 mocking backend responses, and testing network failure scenarios."
*/
import { test, expect } from "@playwright/test";

test("Network Interception-fullfill", async ({ page }) => {

    // 1. Intercept Campaign API
    await page.route("**/qa/crm/campaign/**", async (route) => {

        console.log("Intercepted URL:", route.request().url());

        // 2. Mock JSON response
        const json = {
            count: 1,
            next: null,
            previous: null,

            result: [
                {
                    name: "Vahith shetty",
                    ownerId: 8081,
                    startDate: null,
                    endDate: null,
                    statusId: 609,
                    typeId: 39,
                    budgetCost: null,
                    budgetCurrencyId: null,
                    actualCost: null,
                    actualCurrencyId: null,
                    expectedRevenue: null,
                    expectedCurrencyId: null,
                    expectedPeriod: null,
                    expectedPeriodType: null,
                    description: null,
                    id: 100,
                    createdOn: "2026-12-09T13:13:48",
                    updatedOn: "2026-12-09T13:16:03",
                    createdBy: 8081,
                    ownerName: "Vilas Matte",
                    createdByName: "Vilas Matte",
                    formattedBudgetCost: null,
                    formattedActualCost: null,
                    formattedExpectedRevenue: null,

                    owner: {
                        id: 8081,
                        name: "Vilas Matte"
                    },

                    status: {
                        id: 609,
                        name: "Active"
                    },

                    type: {
                        id: 39,
                        name: "Conference"
                    },

                    budgetCurrency: null,
                    actualCurrency: null,
                    expectedCurrency: null,

                    "Created By": {
                        id: 8081,
                        name: "Vilas Matte"
                    }
                }
            ]
        };

        // 3. Fulfill intercepted request
        await route.fulfill({
            status: 200,
            contentType: "application/json",
            body: JSON.stringify(json)
        });

    });




    await page.goto("https://crmqa.ptw.com/dashboard");
        await page.locator("(//input[@id='username'])[1]").fill("Pochamreddy.Reddy@side.inc")
        await page.locator("//input[@id='password']").fill("P@ssw0rd")
        await page.locator("//input[@id='loginButton']").click();
        await page.locator("//span[normalize-space()='Campaigns']").click()
        await page.pause()
        
})

test("Network Interception-abort", async ({ page }) => {

    // 1. Intercept Campaign API
    await page.route("**/qa/crm/campaign/**", async (route) => {

        console.log("Intercepted URL:", route.request().url());

        // 2. Mock JSON response
        const json = {
            count: 1,
            next: null,
            previous: null,

            result: [
                {
                    name: "Vahith shetty",
                    ownerId: 8081,
                    startDate: null,
                    endDate: null,
                    statusId: 609,
                    typeId: 39,
                    budgetCost: null,
                    budgetCurrencyId: null,
                    actualCost: null,
                    actualCurrencyId: null,
                    expectedRevenue: null,
                    expectedCurrencyId: null,
                    expectedPeriod: null,
                    expectedPeriodType: null,
                    description: null,
                    id: 100,
                    createdOn: "2026-12-09T13:13:48",
                    updatedOn: "2026-12-09T13:16:03",
                    createdBy: 8081,
                    ownerName: "Vilas Matte",
                    createdByName: "Vilas Matte",
                    formattedBudgetCost: null,
                    formattedActualCost: null,
                    formattedExpectedRevenue: null,

                    owner: {
                        id: 8081,
                        name: "Vilas Matte"
                    },

                    status: {
                        id: 609,
                        name: "Active"
                    },

                    type: {
                        id: 39,
                        name: "Conference"
                    },

                    budgetCurrency: null,
                    actualCurrency: null,
                    expectedCurrency: null,

                    "Created By": {
                        id: 8081,
                        name: "Vilas Matte"
                    }
                }
            ]
        };

        // 3. abort intercepted request
        await route.abort();

    });




    await page.goto("https://crmqa.ptw.com/dashboard");
        await page.locator("(//input[@id='username'])[1]").fill("Pochamreddy.Reddy@side.inc")
        await page.locator("//input[@id='password']").fill("P@ssw0rd")
        await page.locator("//input[@id='loginButton']").click();
        await page.locator("//span[normalize-space()='Campaigns']").click()
        await page.pause()
        
})


test("Network Interception-continue", async ({ page }) => {

    // 1. Intercept Campaign API
    await page.route("**/qa/crm/campaign/**", async (route) => {

        console.log("Intercepted URL:", route.request().url());

        // 2. Mock JSON response
        const json = {
            count: 1,
            next: null,
            previous: null,

            result: [
                {
                    name: "Vahith shetty",
                    ownerId: 8081,
                    startDate: null,
                    endDate: null,
                    statusId: 609,
                    typeId: 39,
                    budgetCost: null,
                    budgetCurrencyId: null,
                    actualCost: null,
                    actualCurrencyId: null,
                    expectedRevenue: null,
                    expectedCurrencyId: null,
                    expectedPeriod: null,
                    expectedPeriodType: null,
                    description: null,
                    id: 100,
                    createdOn: "2026-12-09T13:13:48",
                    updatedOn: "2026-12-09T13:16:03",
                    createdBy: 8081,
                    ownerName: "Vilas Matte",
                    createdByName: "Vilas Matte",
                    formattedBudgetCost: null,
                    formattedActualCost: null,
                    formattedExpectedRevenue: null,

                    owner: {
                        id: 8081,
                        name: "Vilas Matte"
                    },

                    status: {
                        id: 609,
                        name: "Active"
                    },

                    type: {
                        id: 39,
                        name: "Conference"
                    },

                    budgetCurrency: null,
                    actualCurrency: null,
                    expectedCurrency: null,

                    "Created By": {
                        id: 8081,
                        name: "Vilas Matte"
                    }
                }
            ]
        };

        // 3. abort intercepted request
        await route.continue();

    });




    await page.goto("https://crmqa.ptw.com/dashboard");
        await page.locator("(//input[@id='username'])[1]").fill("Pochamreddy.Reddy@side.inc")
        await page.locator("//input[@id='password']").fill("P@ssw0rd")
        await page.locator("//input[@id='loginButton']").click();
        await page.locator("//span[normalize-space()='Campaigns']").click()
        await page.pause()
        
})

/*
//await page.route("****", async (route) => {

    await route.continue({
        headers: {
            ...route.request().headers(),
            "x-test-environment": "qa"
        }
    });

});
*/