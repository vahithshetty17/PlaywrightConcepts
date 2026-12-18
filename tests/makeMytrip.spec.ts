
import {test,expect} from "@playwright/test"

test("Make My trip", async({page})=>{

    // Launching website
    await page.goto("https://www.makemytrip.com/")

    await page.waitForLoadState('domcontentloaded',{timeout:6000})

    const closepopup = await page.locator('.commonModal__close')
   if(await closepopup.isVisible().catch(()=>false)){
    await closepopup.click()
   }

   //Select the source city
   await page.getByText('From',{exact:true}).click();
   await page.getByPlaceholder('From').fill("Bengaluru")
   await page.getByText('Mysore Airport').click();

   //Select destination
   await page.getByText('To',{exact:true}).click()
   await page.getByPlaceholder('To').fill("Managlore")
   await page.getByText('Mangalore, India').click()

   //Depature date calendar

   await page.getByText('Departure',{exact:true}).click()
  

   //const fares = await page.locator("//div[@class='DayPicker-Day']//p").count()
//    const presentMonthCalendar = await page.locator('(//div[@class="DayPicker-Month"])[1]')
   const fares =await page.locator(".DayPicker-Day:not(.DayPicker-Day--disabled)").evaluateAll((elements)=>{

    return elements.map((element)=>{
        const date=element.getAttribute('aria-label')
        const text =element.textContent || ' '
        console.log(date)
        console.log(text)
        text.match(/₹\s*[\d,]+/)

    })
   })
    

   
   

})