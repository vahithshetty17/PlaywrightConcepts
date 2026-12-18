//Step 1: install "npm i crypto-js" in the terminal
//Step2: install "npm i --save-dev @types/crypto-js"

import {test} from "@playwright/test";
import CryptoJS from "crypto-js"
import { encrypt, decrypt } from "../Utils/encrypt-decrypt"
import encrypteddata from "../test-data/encryptedValues.json"

test.use({ headless: false });

test("Encrypt & Decrypt Revision", async({page})=>{

    /*
    //Encrypting the email ID(Only one time setup)
    const encryptEmailId =CryptoJS.AES.encrypt("vahith.shetty@side.inc", "HUIQACreds").toString()
    console.log(encryptEmailId)

     //Encrypting the password(Only one time setup)
    const encryptPassword =CryptoJS.AES.encrypt("vahith.shetty", "HUIQACreds").toString()
    console.log(encryptPassword)
    */

    

    //Encrypted Email Id
    let emailId = "U2FsdGVkX1/xYWvHxE+JodgULpCYemcdOV/vL6Shmo2J8GC3tf045u8kUQabzI3R"


    //encrpypted password
    let password = "U2FsdGVkX1+xXRh98/n/gXxc3Hl2sqUkxyWWY37t/wU="

    //Now decrypting the email Id and password

   const decryptedEmailId = CryptoJS.AES.decrypt(emailId, "HUIQACreds").toString(CryptoJS.enc.Utf8)
   console.log(decryptedEmailId)

   const decryptedPassword = CryptoJS.AES.decrypt(password, "HUIQACreds").toString(CryptoJS.enc.Utf8)
   console.log(decryptedPassword)


   await page.goto("https://qahui.ptw.com/")
   
   await page.locator("//input[@placeholder='Email']").fill(decryptedEmailId);
   await page.locator("//input[@placeholder='Password']").fill(decryptedPassword)
   await page.locator("//button[normalize-space()='LOGIN']").click();

})


test("Encrypt & Decrypt mtd 2", async({page})=>{

   //Encrypted Email Id
    let emailId = "U2FsdGVkX1/xYWvHxE+JodgULpCYemcdOV/vL6Shmo2J8GC3tf045u8kUQabzI3R"


    //encrpypted password
    let password = "U2FsdGVkX1+xXRh98/n/gXxc3Hl2sqUkxyWWY37t/wU="

/*
  //Mtd 1: Not hardcoding the value instead using 'SECRET_KEY"
   const decryptedEmailId = CryptoJS.AES.decrypt(emailId, process.env.SECRET_KEY as string).toString(CryptoJS.enc.Utf8)
   console.log(decryptedEmailId)

   const decryptedPassword = CryptoJS.AES.decrypt(password, process.env.SECRET_KEY as string).toString(CryptoJS.enc.Utf8)
   console.log(decryptedPassword)

*/ 

//Mtd 1: Not hardcoding the value instead using 'SECRET_KEY"
   const secretkey:any=process.env.SECRET_KEY
   const decryptedEmailId = CryptoJS.AES.decrypt(emailId, secretkey).toString(CryptoJS.enc.Utf8)
   console.log(decryptedEmailId)

   const decryptedPassword = CryptoJS.AES.decrypt(password, secretkey).toString(CryptoJS.enc.Utf8)
   console.log(decryptedPassword)

   await page.goto("https://qahui.ptw.com/")
   await page.locator("//input[@placeholder='Email']").fill(decryptedEmailId);
   await page.locator("//input[@placeholder='Password']").fill(decryptedPassword)
    await page.pause();



})

test("Encrypt and Decrypt using Utilis", async({page})=>{

    // let  encryptedemailId = encrypt("vahith.shetty@side.inc").toString()
    // console.log(encryptedemailId)

    // let  encryptedpassword = encrypt("vahith.shetty").toString()
    // console.log(encryptedpassword)

    let emailId = "U2FsdGVkX19cXHL70kyApc43+WwDVlO1lOQWxywh3iqwUtSwxf8Q6JO0r+rUOsok"
    let password ="U2FsdGVkX18FW6J/j2i3pnOT7tc5uBxsEtU6d5Lz1Zk="

    let decryptedEmailId = decrypt(emailId)
    console.log(decryptedEmailId)

    let decryptedpassword = decrypt(password)
    console.log(decryptedpassword)

    await page.goto("https://qahui.ptw.com/")
   await page.locator("//input[@placeholder='Email']").fill(decryptedEmailId);
   await page.locator("//input[@placeholder='Password']").fill(decryptedpassword)
    await page.pause();

})

test("Encrypt and Decrypt using env files", async({page})=>{

    //install npm i dotenv

    let encryptedEmailId:any=process.env.EMAILID
    console.log(encryptedEmailId)
    let encryptedPassword:any=process.env.PASSWORD
    console.log(encryptedPassword)

    const decryptedEmailId =decrypt(encryptedEmailId)
    console.log(decryptedEmailId)

    const decryptedPassword =decrypt(encryptedPassword)
    console.log(decryptedPassword)

     await page.goto("https://qahui.ptw.com/")
   await page.locator("//input[@placeholder='Email']").fill(decryptedEmailId);
   await page.locator("//input[@placeholder='Password']").fill(decryptedPassword)
    await page.pause();


})

test("Encrypt and decrypt using json", async({page})=>{

   const decryptedEmailId =decrypt(encrypteddata.EMAILID)
    console.log(decryptedEmailId)

    const decryptedPassword =decrypt(encrypteddata.PASSWORD)
    console.log(decryptedPassword)

    await page.goto("https://qahui.ptw.com/")
   await page.locator("//input[@placeholder='Email']").fill(decryptedEmailId);
   await page.locator("//input[@placeholder='Password']").fill(decryptedPassword)
    await page.pause();
})
