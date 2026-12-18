
import {test, expect} from "@playwright/test"
import fs from "fs"
import path from "path"

test("From data", async({request})=>{

   const response = await request.post("https://qahui.ptw.com/HuiClient/addclient",{

        headers:{
            Authorization:"Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJkMWQ1ZTUzNS1lZjc4LTExZjAtYTBkMS0wMjJmMzUxN2Y5N2IiLCJzZXNzaW9uX2lkIjoiOWY5OGIyNWYtY2E3MS00NGQwLTljOGItNTRmN2RmYWQyYTRjIiwiZW1haWwiOiJ2YWhpdGguc2hldHR5QHNpZGUuaW5jIiwibmFtZSI6IlZhaGl0aCBTaGV0dHkiLCJwcm9maWxlUGljdHVyZSI6Imh0dHBzOi8vaW1nLmZyZWVwaWsuY29tL2ZyZWUtdmVjdG9yL3VzZXItYmx1ZS1ncmFkaWVudF83ODM3MC00NjkyLmpwZyIsInJvbGUiOiJBZG1pbiIsInJvbGVJZCI6MywiaWF0IjoxNzk1NTgwMzgxLCJleHAiOjE3OTU2NjY3ODF9.XWGbUXUGKNqwQWkMG6jvU0njxxJGSJ9J5VfMWk-KdsI"
        },
        multipart:{
            clientId: 0,
            industryType:'2',
            clientName:"New Client ab4",
            website:"https://qahui.ptw.com/dashboard",
            clientLogo:{
                name:"SIDE_CRM_LOGO.jpg",
                mimeType:"image/jpg",
                buffer: fs.readFileSync("all-files\\SIDE_CRM_LOGO.jpg")
                
            }
        }
    })

    expect(response.status()).toBe(200)

    //fetch the response body
   let responseBody = await response.json()
   console.log(responseBody)
})