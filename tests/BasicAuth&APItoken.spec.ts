
import {expect, test} from "@playwright/test"

let projectOwnerName:string;
let projectId:string;
test("Basic Auth test", async({request})=>{

    const postresaddproj = await request.post("https://qahui.ptw.com/HuiClient/addproject",{

        headers:{
            Authorization:"Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJkMWQ1ZTUzNS1lZjc4LTExZjAtYTBkMS0wMjJmMzUxN2Y5N2IiLCJzZXNzaW9uX2lkIjoiMGZiYTY5ZDgtOTA0Yi00M2MyLTlhZmMtZWExMjliNzFkNTg3IiwiZW1haWwiOiJ2YWhpdGguc2hldHR5QHNpZGUuaW5jIiwibmFtZSI6IlZhaGl0aCBTaGV0dHkiLCJwcm9maWxlUGljdHVyZSI6Imh0dHBzOi8vaW1nLmZyZWVwaWsuY29tL2ZyZWUtdmVjdG9yL3VzZXItYmx1ZS1ncmFkaWVudF83ODM3MC00NjkyLmpwZyIsInJvbGUiOiJBZG1pbiIsInJvbGVJZCI6MywiaWF0IjoxNzk1MTUyMTc0LCJleHAiOjE3OTUyMzg1NzR9.l_nVN124gRJnYbXKMGDZU0J1z8M8EE9_XsIFC-U8GWE"
        },
        data:{
    "distributionType": "HUI",
    "reason": "",
    "projectDescription": "tets",
    "reviewTypeId": "21,11,9,18,10,26,15,14,20,1,17,8,24,13,5,2,3,4,25,6,7,23,22,12,19,27,16",
    "projectOwnerId": "d1d5e535-ef78-11f0-a0d1-022f3517f97b",
    "clientId": "0ec7eaba-adc3-11f1-8367-0a2792a03ac9",
    "endDate": "2026-09-30",
    "startDate": "2026-12-31",
    "projectName": "Playwright demo 15 ",
    "projectId": 0,
    "projectManagerId": "d1d5e535-ef78-11f0-a0d1-022f3517f97b",
    "updatedBy": "d1d5e535-ef78-11f0-a0d1-022f3517f97b",
    "getAccessKey": "",
    "postAccessKey": ""
}
    })


    const responsebodyaddproj=await postresaddproj.json()
    console.log(responsebodyaddproj);
    expect(await postresaddproj.status()).toBe(200)

    projectOwnerName= responsebodyaddproj.projectData.project_name
    console.log(projectOwnerName)

    projectId = responsebodyaddproj.projectData.project_id

})


test.describe("validating",async()=>{

    test("Validating Dublicate project error message", async({request})=>{

    const postTest =await request.post("https://qahui.ptw.com/HuiClient/addproject",{
        headers:{
            Authorization:"Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJkMWQ1ZTUzNS1lZjc4LTExZjAtYTBkMS0wMjJmMzUxN2Y5N2IiLCJzZXNzaW9uX2lkIjoiMGZiYTY5ZDgtOTA0Yi00M2MyLTlhZmMtZWExMjliNzFkNTg3IiwiZW1haWwiOiJ2YWhpdGguc2hldHR5QHNpZGUuaW5jIiwibmFtZSI6IlZhaGl0aCBTaGV0dHkiLCJwcm9maWxlUGljdHVyZSI6Imh0dHBzOi8vaW1nLmZyZWVwaWsuY29tL2ZyZWUtdmVjdG9yL3VzZXItYmx1ZS1ncmFkaWVudF83ODM3MC00NjkyLmpwZyIsInJvbGUiOiJBZG1pbiIsInJvbGVJZCI6MywiaWF0IjoxNzk1MTUyMTc0LCJleHAiOjE3OTUyMzg1NzR9.l_nVN124gRJnYbXKMGDZU0J1z8M8EE9_XsIFC-U8GWE"

        },
        data:{

    "distributionType": "HUI",
    "reason": "",
    "projectDescription": "tets",
    "reviewTypeId": "21,11,9,18,10,26,15,14,20,1,17,8,24,13,5,2,3,4,25,6,7,23,22,12,19,27,16",
    "projectOwnerId": "d1d5e535-ef78-11f0-a0d1-022f3517f97b",
    "clientId": "0ec7eaba-adc3-11f1-8367-0a2792a03ac9",
    "endDate": "2026-09-30",
    "startDate": "2026-12-31",
    "projectName": projectOwnerName,
    "projectId": 0,
    "projectManagerId": "d1d5e535-ef78-11f0-a0d1-022f3517f97b",
    "updatedBy": "d1d5e535-ef78-11f0-a0d1-022f3517f97b",
    "getAccessKey": "",
    "postAccessKey": ""

    }
    })

    expect(await postTest.status()).toBe(409)
    const body =await postTest.json()
    console.log(body)
   const errorMsg = body.error;
   console.log(errorMsg)
   expect(errorMsg).toBe('Project name already exist');
})

test("Delete the project",async({request})=>{

    const bodyres = await request.post("https://qahui.ptw.com/HuiClient/addproject",{
        headers:{
            Authorization:"Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJkMWQ1ZTUzNS1lZjc4LTExZjAtYTBkMS0wMjJmMzUxN2Y5N2IiLCJzZXNzaW9uX2lkIjoiMGZiYTY5ZDgtOTA0Yi00M2MyLTlhZmMtZWExMjliNzFkNTg3IiwiZW1haWwiOiJ2YWhpdGguc2hldHR5QHNpZGUuaW5jIiwibmFtZSI6IlZhaGl0aCBTaGV0dHkiLCJwcm9maWxlUGljdHVyZSI6Imh0dHBzOi8vaW1nLmZyZWVwaWsuY29tL2ZyZWUtdmVjdG9yL3VzZXItYmx1ZS1ncmFkaWVudF83ODM3MC00NjkyLmpwZyIsInJvbGUiOiJBZG1pbiIsInJvbGVJZCI6MywiaWF0IjoxNzk1MTUyMTc0LCJleHAiOjE3OTUyMzg1NzR9.l_nVN124gRJnYbXKMGDZU0J1z8M8EE9_XsIFC-U8GWE"

        },
        data:{
             
        "updatedBy": "d1d5e535-ef78-11f0-a0d1-022f3517f97b",
         "projectId":"P00505",
         "status": 0

        }
    })

    const responseBody = await bodyres.json()
    console.log(responseBody)
    expect(bodyres.status()).toBe(200)

    
    const successMsg = responseBody.msg;
    expect(successMsg).toBe("Project Archieved successfully")

})

})


