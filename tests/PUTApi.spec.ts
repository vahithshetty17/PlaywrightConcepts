import {test,  expect } from "@playwright/test";
import  campaigndata from "../test-data/campaignDataapi.json";
import { request } from "node:http";


test.describe("Add and Update Campaign", async()=>{

let campiagnId:number;
test.beforeEach("Add the Campiagn", async({request})=>{

    const postRes =await request.post("https://gatewayalbnonprod.ptw.com/qa/crm/campaign/",{
        headers:{
            Authorization:"Bearer eyJraWQiOiJjZGY3Y2JmNS00YWI2LTQ1Y2UtOGE3YS0xN2I0ODA4NTFhM2Nfc2lnX3JzMjU2IiwidHlwIjoiSldUIiwiYWxnIjoiUlMyNTYifQ.eyJhdWQiOiIxYjhkOGJhMi03NzQ2LTRkOWQtOGM1Ni02ZDNjZmYzYWM0NmUiLCJzdWIiOiJvNG1hVEtXX2l6V1hCWjRhV1BxSmZJZ19nQ3R5U3VqVmt5NnZuLWNKQzc4IiwieDV0I1MyNTYiOiIiLCJjb2RlIjoiMTMxYmU3ZDEtNTdjZS00NjJiLWI5MGItODYxZGFlYjRmNmU0IiwidXNlcl9pZCI6InBvY2hhbXJlZGR5LnJlZGR5QHNpZGUuaW5jIiwic2NvcGUiOlsic2lkZV91c2VyIiwic2lkZV9hZG1pbiIsInVzZXIiLCJtYW5hZ2VyIiwiYWRtaW4iXSwiaXNzIjoiaHR0cHM6Ly9nbHV1YWxibm9ucHJvZC5wdHcuY29tIiwidG9rZW5fdHlwZSI6ImJlYXJlciIsImV4cCI6MTc5NTU2MTg1NSwiaWF0IjoxNzk1NTAxODU1LCJjbGllbnRfaWQiOiIxYjhkOGJhMi03NzQ2LTRkOWQtOGM1Ni02ZDNjZmYzYWM0NmUifQ.S8j_ASJ0h_IAV6OmIRMyGTK0sK84eI1FypyX2Al9g1SFn6bRHYwvrFN39xnNgYZS88BjlbJN2kgylDdDu_j50vdlIZow3XMZ2PN4_axI0DsRNa4by_X7hXI3Y64Smt-GOGqYQqk7r09MvK6_XRIy65mSZPYzZ-fA3KW92A1d5z-1RLygpQuM_hVEcbCxvV2kz-hgLicgM-d7Fxt-GszKR7jefk_8Rye7QHaMEPug4FG_mY9I5u69lcEcGxQ2C-UZ87-hRYMCIKjEZWOqjjCmwUjsymGTHghGnBxQLDNO4IyEwuXtFgjVFe1TT7AADFKoJhHPM1jSmMFPpzhe8SM0gg"
        },
        data:campaigndata.campaignPayload
})

//Verify the status Code
expect(postRes.status()).toBe(200)

//GEt the Response Body
const resBody =await postRes.json()
console.log(resBody)

//Get the success Message
expect(resBody.message).toEqual("Campaign created successfully.")

//Get the id of the campaign
campiagnId = resBody.id
console.log(campiagnId)


})

test("Update the Campaign", async({request})=>{

   const putRes= await  request.put(`https://gatewayalbnonprod.ptw.com/qa/crm/campaign/${campiagnId}/`,{

        headers:{
           Authorization:"Bearer eyJraWQiOiJjZGY3Y2JmNS00YWI2LTQ1Y2UtOGE3YS0xN2I0ODA4NTFhM2Nfc2lnX3JzMjU2IiwidHlwIjoiSldUIiwiYWxnIjoiUlMyNTYifQ.eyJhdWQiOiIxYjhkOGJhMi03NzQ2LTRkOWQtOGM1Ni02ZDNjZmYzYWM0NmUiLCJzdWIiOiJvNG1hVEtXX2l6V1hCWjRhV1BxSmZJZ19nQ3R5U3VqVmt5NnZuLWNKQzc4IiwieDV0I1MyNTYiOiIiLCJjb2RlIjoiMTMxYmU3ZDEtNTdjZS00NjJiLWI5MGItODYxZGFlYjRmNmU0IiwidXNlcl9pZCI6InBvY2hhbXJlZGR5LnJlZGR5QHNpZGUuaW5jIiwic2NvcGUiOlsic2lkZV91c2VyIiwic2lkZV9hZG1pbiIsInVzZXIiLCJtYW5hZ2VyIiwiYWRtaW4iXSwiaXNzIjoiaHR0cHM6Ly9nbHV1YWxibm9ucHJvZC5wdHcuY29tIiwidG9rZW5fdHlwZSI6ImJlYXJlciIsImV4cCI6MTc5NTU2MTg1NSwiaWF0IjoxNzk1NTAxODU1LCJjbGllbnRfaWQiOiIxYjhkOGJhMi03NzQ2LTRkOWQtOGM1Ni02ZDNjZmYzYWM0NmUifQ.S8j_ASJ0h_IAV6OmIRMyGTK0sK84eI1FypyX2Al9g1SFn6bRHYwvrFN39xnNgYZS88BjlbJN2kgylDdDu_j50vdlIZow3XMZ2PN4_axI0DsRNa4by_X7hXI3Y64Smt-GOGqYQqk7r09MvK6_XRIy65mSZPYzZ-fA3KW92A1d5z-1RLygpQuM_hVEcbCxvV2kz-hgLicgM-d7Fxt-GszKR7jefk_8Rye7QHaMEPug4FG_mY9I5u69lcEcGxQ2C-UZ87-hRYMCIKjEZWOqjjCmwUjsymGTHghGnBxQLDNO4IyEwuXtFgjVFe1TT7AADFKoJhHPM1jSmMFPpzhe8SM0gg"
        }, 
        data:campaigndata.UpdateCampaignPayload


    })

    //Get the status Code
    expect(putRes.status()).toBe(200)

    //Get the response body
   const resBody=  await putRes.json()
   console.log(resBody)

   //Get the success message
   expect(resBody.message).toEqual("Campaign updated successfully.")

   


})


})

test("GET the campiagn based on the search String", async({request})=>{

    const getRes = await request.get("https://gatewayalbnonprod.ptw.com/qa/crm/campaign/",{

        headers:{
            Authorization:"Bearer eyJraWQiOiJjZGY3Y2JmNS00YWI2LTQ1Y2UtOGE3YS0xN2I0ODA4NTFhM2Nfc2lnX3JzMjU2IiwidHlwIjoiSldUIiwiYWxnIjoiUlMyNTYifQ.eyJhdWQiOiIxYjhkOGJhMi03NzQ2LTRkOWQtOGM1Ni02ZDNjZmYzYWM0NmUiLCJzdWIiOiJvNG1hVEtXX2l6V1hCWjRhV1BxSmZJZ19nQ3R5U3VqVmt5NnZuLWNKQzc4IiwieDV0I1MyNTYiOiIiLCJjb2RlIjoiMTMxYmU3ZDEtNTdjZS00NjJiLWI5MGItODYxZGFlYjRmNmU0IiwidXNlcl9pZCI6InBvY2hhbXJlZGR5LnJlZGR5QHNpZGUuaW5jIiwic2NvcGUiOlsic2lkZV91c2VyIiwic2lkZV9hZG1pbiIsInVzZXIiLCJtYW5hZ2VyIiwiYWRtaW4iXSwiaXNzIjoiaHR0cHM6Ly9nbHV1YWxibm9ucHJvZC5wdHcuY29tIiwidG9rZW5fdHlwZSI6ImJlYXJlciIsImV4cCI6MTc5NTU2MTg1NSwiaWF0IjoxNzk1NTAxODU1LCJjbGllbnRfaWQiOiIxYjhkOGJhMi03NzQ2LTRkOWQtOGM1Ni02ZDNjZmYzYWM0NmUifQ.S8j_ASJ0h_IAV6OmIRMyGTK0sK84eI1FypyX2Al9g1SFn6bRHYwvrFN39xnNgYZS88BjlbJN2kgylDdDu_j50vdlIZow3XMZ2PN4_axI0DsRNa4by_X7hXI3Y64Smt-GOGqYQqk7r09MvK6_XRIy65mSZPYzZ-fA3KW92A1d5z-1RLygpQuM_hVEcbCxvV2kz-hgLicgM-d7Fxt-GszKR7jefk_8Rye7QHaMEPug4FG_mY9I5u69lcEcGxQ2C-UZ87-hRYMCIKjEZWOqjjCmwUjsymGTHghGnBxQLDNO4IyEwuXtFgjVFe1TT7AADFKoJhHPM1jSmMFPpzhe8SM0gg"

        },
        params:{
            searchString:campaigndata.UpdateCampaignPayload.name
        }
    })

    //GET the status code
    expect(getRes.status()).toBe(200)

    //GET the Body
    const resBody = await getRes.json()
    // console.log(resBody);

    //get the count
    let count:number =resBody.count

  

    if(count===1)
    {
        console.log(resBody);
    }
    else{
        console.log("No records found")
    }
})


