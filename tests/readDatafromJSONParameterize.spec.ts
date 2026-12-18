
import {test,expect} from "@playwright/test"
import accdata from "../test-data/accountData.json"
import multidata from "../test-data/multipleaccdata.json"
import {DataProvider} from "../Utils/dataProvider"
import path from "path"

test.use({storageState:{cookies:[],origins:[]}})

test("readData from json Scenario 1 when there is single data", async({page})=>{

    await page.goto("https://crmqa.ptw.com/dashboard");
    await page.locator("(//input[@id='username'])[1]").fill("Pochamreddy.Reddy@side.inc")
    await page.locator("//input[@id='password']").fill("P@ssw0rd")
    await page.locator("//input[@id='loginButton']").click();
    await page.locator("//span[normalize-space()='Accounts']").click()
    await page.locator("//button[normalize-space()='Add Account']").click()


    await page.locator("//input[@id='add_account_name']").fill(accdata.accountName)
    await page.locator("//input[@id='add_account_finance_id']").fill(accdata.financeID)
    await page.locator("(//input[@id='add_account_phone'])[1]").fill(accdata.phoneNumber)
    await page.locator("(//input[@id='add_account_phone'])[2]").fill(accdata.mobileNumber)
    await page.locator("(//input[@id='add_account_website'])[1]").fill(accdata.Website)
    await page.locator("//input[@id='add_account_employee_count']").fill(accdata.noOfEmployees)
    await page.locator("(//input[@id='add_account_billing_addr_line_1'])[1]").fill(accdata.addressLine1)
    await page.locator("//input[@id='add_account_postcode']").fill(accdata.postalCode)

  

    await page.locator("//button[@class='btn modal-button crmModalCloseIcon']").click()
})

for(const data of multidata){

    test(`readData from json Scenario 2 ${data.accountName}`, async({page})=>{

    await page.goto("https://crmqa.ptw.com/dashboard");
    await page.locator("(//input[@id='username'])[1]").fill("Pochamreddy.Reddy@side.inc")
    await page.locator("//input[@id='password']").fill("P@ssw0rd")
    await page.locator("//input[@id='loginButton']").click();
    await page.locator("//span[normalize-space()='Accounts']").click()
    await page.locator("//button[normalize-space()='Add Account']").click()


    await page.locator("//input[@id='add_account_name']").fill(data.accountName)
    await page.locator("//input[@id='add_account_finance_id']").fill(data.financeID)
    await page.locator("(//input[@id='add_account_phone'])[1]").fill(data.phoneNumber)
    await page.locator("(//input[@id='add_account_phone'])[2]").fill(data.mobileNumber)
    await page.locator("(//input[@id='add_account_website'])[1]").fill(data.Website)
    await page.locator("//input[@id='add_account_employee_count']").fill(data.noOfEmployees)
    await page.locator("(//input[@id='add_account_billing_addr_line_1'])[1]").fill(data.addressLine1)
    await page.locator("//input[@id='add_account_postcode']").fill(data.postalCode)

   

    await page.locator("//button[@class='btn modal-button crmModalCloseIcon']").click()
})

}


multidata.forEach((data)=>{

    test(`readData from json Scenario 3 ${data.accountName}`, async({page})=>{

    await page.goto("https://crmqa.ptw.com/dashboard");
    await page.locator("(//input[@id='username'])[1]").fill("Pochamreddy.Reddy@side.inc")
    await page.locator("//input[@id='password']").fill("P@ssw0rd")
    await page.locator("//input[@id='loginButton']").click();
    await page.locator("//span[normalize-space()='Accounts']").click()
    await page.locator("//button[normalize-space()='Add Account']").click()


    await page.locator("//input[@id='add_account_name']").fill(data.accountName)
    await page.locator("//input[@id='add_account_finance_id']").fill(data.financeID)
    await page.locator("(//input[@id='add_account_phone'])[1]").fill(data.phoneNumber)
    await page.locator("(//input[@id='add_account_phone'])[2]").fill(data.mobileNumber)
    await page.locator("(//input[@id='add_account_website'])[1]").fill(data.Website)
    await page.locator("//input[@id='add_account_employee_count']").fill(data.noOfEmployees)
    await page.locator("(//input[@id='add_account_billing_addr_line_1'])[1]").fill(data.addressLine1)
    await page.locator("//input[@id='add_account_postcode']").fill(data.postalCode)

   

    await page.locator("//button[@class='btn modal-button crmModalCloseIcon']").click()
})

})


// calling the method from the utils/datataprovider
const providerMultidata:any = DataProvider.readJson(path.resolve(__dirname,"../test-data/dataProviderAccdata.json"))

for(const values of providerMultidata.dataAcc){

test(`readData from json Scenario 4 ${values.accountName}`, async({page})=>{

    await page.goto("https://crmqa.ptw.com/dashboard");
    await page.locator("(//input[@id='username'])[1]").fill("Pochamreddy.Reddy@side.inc")
    await page.locator("//input[@id='password']").fill("P@ssw0rd")
    await page.locator("//input[@id='loginButton']").click();
    await page.locator("//span[normalize-space()='Accounts']").click()
    await page.locator("//button[normalize-space()='Add Account']").click()


    await page.locator("//input[@id='add_account_name']").fill(values.accountName)
    await page.locator("//input[@id='add_account_finance_id']").fill(values.financeID)
    await page.locator("(//input[@id='add_account_phone'])[1]").fill(values.phoneNumber)
    await page.locator("(//input[@id='add_account_phone'])[2]").fill(values.mobileNumber)
    await page.locator("(//input[@id='add_account_website'])[1]").fill(values.Website)
    await page.locator("//input[@id='add_account_employee_count']").fill(values.noOfEmployees)
    await page.locator("(//input[@id='add_account_billing_addr_line_1'])[1]").fill(values.addressLine1)
    await page.locator("//input[@id='add_account_postcode']").fill(values.postalCode)

   

    await page.locator("//button[@class='btn modal-button crmModalCloseIcon']").click()
})

}



