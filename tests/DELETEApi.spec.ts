import {test,expect} from "@playwright/test"
import campaigndata from "../test-data/campaignDataapi.json"
import { request } from "node:http";

let campaignId:number;
test.beforeEach("Add new Campiagn", async({request})=>{

   const postresponse =  await request.post("https://gatewayalbnonprod.ptw.com/qa/crm/campaign/",{
        headers:{
            Authorization:"Bearer eyJraWQiOiJjZGY3Y2JmNS00YWI2LTQ1Y2UtOGE3YS0xN2I0ODA4NTFhM2Nfc2lnX3JzMjU2IiwidHlwIjoiSldUIiwiYWxnIjoiUlMyNTYifQ.eyJhdWQiOiIxYjhkOGJhMi03NzQ2LTRkOWQtOGM1Ni02ZDNjZmYzYWM0NmUiLCJzdWIiOiJvNG1hVEtXX2l6V1hCWjRhV1BxSmZJZ19nQ3R5U3VqVmt5NnZuLWNKQzc4IiwieDV0I1MyNTYiOiIiLCJjb2RlIjoiMTMxYmU3ZDEtNTdjZS00NjJiLWI5MGItODYxZGFlYjRmNmU0IiwidXNlcl9pZCI6InBvY2hhbXJlZGR5LnJlZGR5QHNpZGUuaW5jIiwic2NvcGUiOlsic2lkZV91c2VyIiwic2lkZV9hZG1pbiIsInVzZXIiLCJtYW5hZ2VyIiwiYWRtaW4iXSwiaXNzIjoiaHR0cHM6Ly9nbHV1YWxibm9ucHJvZC5wdHcuY29tIiwidG9rZW5fdHlwZSI6ImJlYXJlciIsImV4cCI6MTc5NTU2MTg1NSwiaWF0IjoxNzk1NTAxODU1LCJjbGllbnRfaWQiOiIxYjhkOGJhMi03NzQ2LTRkOWQtOGM1Ni02ZDNjZmYzYWM0NmUifQ.S8j_ASJ0h_IAV6OmIRMyGTK0sK84eI1FypyX2Al9g1SFn6bRHYwvrFN39xnNgYZS88BjlbJN2kgylDdDu_j50vdlIZow3XMZ2PN4_axI0DsRNa4by_X7hXI3Y64Smt-GOGqYQqk7r09MvK6_XRIy65mSZPYzZ-fA3KW92A1d5z-1RLygpQuM_hVEcbCxvV2kz-hgLicgM-d7Fxt-GszKR7jefk_8Rye7QHaMEPug4FG_mY9I5u69lcEcGxQ2C-UZ87-hRYMCIKjEZWOqjjCmwUjsymGTHghGnBxQLDNO4IyEwuXtFgjVFe1TT7AADFKoJhHPM1jSmMFPpzhe8SM0gg"
        },
        data:{
    "description": "",
    "expectedPeriod": null,
    "expectedPeriodType": "",
    "expectedRevenue": null,
    "expectedCurrencyId": null,
    "budgetCost": null,
    "budgetCurrencyId": null,
    "actualCost": null,
    "actualCurrencyId": null,
    "statusId": "609",
    "typeId": "39",
    "endDate": 0,
    "startDate": 0,
    "ownerId": "9720",
    "name": "test Mad toxic"
        }
    })

  //Check the status
   expect(postresponse.status()).toBe(200)

   //GET the response Body
   const resbody =  await postresponse.json();
   console.log(resbody)


   //GET Campaign id
   campaignId = resbody.id
   console.log(campaignId)

   //Validate success Message
   expect(resbody.message).toEqual("Campaign created successfully.")

})

test("Delete the campaign", async({request})=>{

    const deleteRes = await request.delete(`https://gatewayalbnonprod.ptw.com/qa/crm/campaign/${campaignId}/`,{
        headers:{
            Authorization:"Bearer eyJraWQiOiJjZGY3Y2JmNS00YWI2LTQ1Y2UtOGE3YS0xN2I0ODA4NTFhM2Nfc2lnX3JzMjU2IiwidHlwIjoiSldUIiwiYWxnIjoiUlMyNTYifQ.eyJhdWQiOiIxYjhkOGJhMi03NzQ2LTRkOWQtOGM1Ni02ZDNjZmYzYWM0NmUiLCJzdWIiOiJvNG1hVEtXX2l6V1hCWjRhV1BxSmZJZ19nQ3R5U3VqVmt5NnZuLWNKQzc4IiwieDV0I1MyNTYiOiIiLCJjb2RlIjoiMTMxYmU3ZDEtNTdjZS00NjJiLWI5MGItODYxZGFlYjRmNmU0IiwidXNlcl9pZCI6InBvY2hhbXJlZGR5LnJlZGR5QHNpZGUuaW5jIiwic2NvcGUiOlsic2lkZV91c2VyIiwic2lkZV9hZG1pbiIsInVzZXIiLCJtYW5hZ2VyIiwiYWRtaW4iXSwiaXNzIjoiaHR0cHM6Ly9nbHV1YWxibm9ucHJvZC5wdHcuY29tIiwidG9rZW5fdHlwZSI6ImJlYXJlciIsImV4cCI6MTc5NTU2MTg1NSwiaWF0IjoxNzk1NTAxODU1LCJjbGllbnRfaWQiOiIxYjhkOGJhMi03NzQ2LTRkOWQtOGM1Ni02ZDNjZmYzYWM0NmUifQ.S8j_ASJ0h_IAV6OmIRMyGTK0sK84eI1FypyX2Al9g1SFn6bRHYwvrFN39xnNgYZS88BjlbJN2kgylDdDu_j50vdlIZow3XMZ2PN4_axI0DsRNa4by_X7hXI3Y64Smt-GOGqYQqk7r09MvK6_XRIy65mSZPYzZ-fA3KW92A1d5z-1RLygpQuM_hVEcbCxvV2kz-hgLicgM-d7Fxt-GszKR7jefk_8Rye7QHaMEPug4FG_mY9I5u69lcEcGxQ2C-UZ87-hRYMCIKjEZWOqjjCmwUjsymGTHghGnBxQLDNO4IyEwuXtFgjVFe1TT7AADFKoJhHPM1jSmMFPpzhe8SM0gg"
        }
    })

    expect(deleteRes.status()).toBe(200)

    const resbody = await deleteRes.json()
    console.log(resbody)
    expect(resbody.message).toEqual("Campaign deleted successfully.")
})