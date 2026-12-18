
import {test,expect} from "@playwright/test"
import projectdetails from "../test-data/projectData.json"
import projectResponse from "../test-data/getProjectResponseBody.json";
import { request } from "node:http"

let projectId:string;
test.beforeEach("Add project api", async({request})=>{

   const postRes = await  request.post("https://qahui.ptw.com/HuiClient/addproject",{
        headers:{
            Authorization:"Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJkMWQ1ZTUzNS1lZjc4LTExZjAtYTBkMS0wMjJmMzUxN2Y5N2IiLCJzZXNzaW9uX2lkIjoiZjQwZmEwZWMtNWY1Ny00NDIwLWEwN2ItYmNkYjlmYmRkY2FjIiwiZW1haWwiOiJ2YWhpdGguc2hldHR5QHNpZGUuaW5jIiwibmFtZSI6IlZhaGl0aCBTaGV0dHkiLCJwcm9maWxlUGljdHVyZSI6Imh0dHBzOi8vaW1nLmZyZWVwaWsuY29tL2ZyZWUtdmVjdG9yL3VzZXItYmx1ZS1ncmFkaWVudF83ODM3MC00NjkyLmpwZyIsInJvbGUiOiJBZG1pbiIsInJvbGVJZCI6MywiaWF0IjoxNzk1NTE2NjgzLCJleHAiOjE3OTU2MDMwODN9.PunNNd_guScgsGlKeE9HqUroRy4Rxt3BDKc9Hj5Jjn0"
        },
        data:projectdetails.ProjectPayload
    })

    //verify the status code
    expect(postRes.status()).toBe(200)

    //Fetch the response
    const resbody =await postRes.json()
    console.log(resbody)

    //get the project id from the response
    projectId = resbody.projectData.project_id
    console.log(projectId)
})

test("Get project based on the projetc id : hui", async({request})=>{

   const getResp= await request.get("https://qahui.ptw.com/HuiClient/getallprojects?pageNumber=1&status=1&roleId=3&userId=d1d5e535-ef78-11f0-a0d1-022f3517f97b",{
        headers:{
            Authorization:"Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJkMWQ1ZTUzNS1lZjc4LTExZjAtYTBkMS0wMjJmMzUxN2Y5N2IiLCJzZXNzaW9uX2lkIjoiZjQwZmEwZWMtNWY1Ny00NDIwLWEwN2ItYmNkYjlmYmRkY2FjIiwiZW1haWwiOiJ2YWhpdGguc2hldHR5QHNpZGUuaW5jIiwibmFtZSI6IlZhaGl0aCBTaGV0dHkiLCJwcm9maWxlUGljdHVyZSI6Imh0dHBzOi8vaW1nLmZyZWVwaWsuY29tL2ZyZWUtdmVjdG9yL3VzZXItYmx1ZS1ncmFkaWVudF83ODM3MC00NjkyLmpwZyIsInJvbGUiOiJBZG1pbiIsInJvbGVJZCI6MywiaWF0IjoxNzk1NTE2NjgzLCJleHAiOjE3OTU2MDMwODN9.PunNNd_guScgsGlKeE9HqUroRy4Rxt3BDKc9Hj5Jjn0"

        },
        params:{
            searchKey:`${projectId}`
        }
    })

    //verify the status code
    expect(getResp.status()).toBe(200)

    //Fetch the response the body
    const resBody =await getResp.json()
    

    //get the totalCount
    let count:number =resBody.total_count

    if(count === 1){
        console.log(resBody)

    }
    else{
        console.log("Records Not found")
    }

    //
    //expect(resBody).toMatchObject(projectResponse)


})