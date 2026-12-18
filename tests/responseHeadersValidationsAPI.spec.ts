
import {test, expect} from "@playwright/test"
import console from "node:console"
import { request } from "node:http"

test("Validate the response headers", async({request})=>{

   const getresp= await request.get("https://qahui.ptw.com/HuiClient/getallclients?pageNumber=null&searchKey=&status=1&",{

        headers:{
            Authorization:"Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI1MmZmYjVlZS1kOGZiLTExZjEtODE1Ni0wYWZmZmJkZjNiNTMiLCJzZXNzaW9uX2lkIjoiMjhmYmUzMTUtZmUwMC00NjRiLTk4YTAtZDVjOTZjNzE2MTBhIiwiZW1haWwiOiJWYWhpdGguc2hldHR5KzIyMDBAc2lkZS5pbmMiLCJuYW1lIjoiVmFoaXRoIFNoZXR0eSArIDIyMDAgKEEpIiwicHJvZmlsZVBpY3R1cmUiOm51bGwsInJvbGUiOiJBZG1pbiIsInJvbGVJZCI6MywiaWF0IjoxNzk1NDA3NzY2LCJleHAiOjE3OTU0OTQxNjZ9.mxSYCCT26REEBDeO12UYVoABVNFxr6_MuPIGy8LAl04"
        }
    })

    //Verify the status Code
    expect(getresp.status()).toBe(200)

    //Fetch all responseHeaders
    const responseHeaders = getresp.headers()
    console.log(responseHeaders)

    //Verify the response headers
    expect(responseHeaders.server).toEqual("nginx")
    expect(responseHeaders.connection).toEqual("keep-alive")
    expect(responseHeaders["access-control-allow-credentials"]).toEqual("true")
    expect(responseHeaders["x-powered-by"]).toEqual("Express")

})

test("Validate response headders in array", async({request})=>{


    const getResponse =await request.get("https://qahui.ptw.com/HuiClient/getallclients?pageNumber=null&searchKey=&status=1&",{
        headers:{
            Authorization:"Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI1MmZmYjVlZS1kOGZiLTExZjEtODE1Ni0wYWZmZmJkZjNiNTMiLCJzZXNzaW9uX2lkIjoiMjhmYmUzMTUtZmUwMC00NjRiLTk4YTAtZDVjOTZjNzE2MTBhIiwiZW1haWwiOiJWYWhpdGguc2hldHR5KzIyMDBAc2lkZS5pbmMiLCJuYW1lIjoiVmFoaXRoIFNoZXR0eSArIDIyMDAgKEEpIiwicHJvZmlsZVBpY3R1cmUiOm51bGwsInJvbGUiOiJBZG1pbiIsInJvbGVJZCI6MywiaWF0IjoxNzk1NDA3NzY2LCJleHAiOjE3OTU0OTQxNjZ9.mxSYCCT26REEBDeO12UYVoABVNFxr6_MuPIGy8LAl04"
        }
    })

    //Fetch Response header by headersAarray
    const responseHeaders = getResponse.headersArray()
    console.log(responseHeaders)

    //Verify the count of response headers
    expect(responseHeaders.length).toBe(9)

    //Fetch each response headers through for each
    responseHeaders.forEach((headers)=>{
        console.log(headers.name + "::"+ headers.value)
    })

})