# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: encryptDecryptRevison.spec.ts >> Another method
- Location: tests\encryptDecryptRevison.spec.ts:39:1

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "://qahui.ptw.com/123", waiting until "load"

```

# Test source

```ts
  1  | //Step 1: install "npm i crypto-js" in the terminal
  2  | //Step2: install "npm i --save-dev @types/crypto-js"
  3  | 
  4  | import {test} from "@playwright/test";
  5  | import CryptoJS, { AES } from "crypto-js"
  6  | import { encrypt,decrypt } from "../Utils/encrypt-decrypt";
  7  | 
  8  | test("Encrypt & Decrypt Revision", async({page})=>{
  9  | 
  10 |     await page.goto("https://qahui.ptw.com/")
  11 | 
  12 | //    const encryptUserName =  CryptoJS.AES.encrypt("vahith.shetty@side.inc", "HUICred").toString();
  13 | //    console.log(encryptUserName);
  14 | 
  15 | //    const username="U2FsdGVkX1+91d3JCZQ15HLW4PkdGfSFtiHSChNII16Mj+hIiksU9Wm0r2I6bKJQ"
  16 | 
  17 | //    const decryptedUserName =CryptoJS.AES.decrypt(username, "HUICred").toString(CryptoJS.enc.Utf8)
  18 | //    console.log(decryptedUserName)
  19 | 
  20 | //    const encyptedPass =  CryptoJS.AES.encrypt("vahith.shetty", "HUICred").toString();
  21 | //    console.log(encyptedPass);
  22 |  
  23 | //    const password ="U2FsdGVkX1/UDjf7UR66zG79/3/Ii4MYtsEbCB7Z+xQ=";
  24 | 
  25 | //    const decryptedPassword = CryptoJS.AES.decrypt(password, "HUICred").toString(CryptoJS.enc.Utf8);
  26 | //    console.log(decryptedPassword);
  27 | 
  28 | 
  29 | //    const secretKey = process.env.SECRET_KEY?process.env.SECRET_KEY:""
  30 | //    const decryptedPassword = CryptoJS.AES.decrypt(password,secretKey).toString(CryptoJS.enc.Utf8);
  31 | //    console.log(decryptedPassword);
  32 | 
  33 | 
  34 | 
  35 | 
  36 | 
  37 | })
  38 | 
  39 | test("Another method", async({page})=>{
  40 | 
> 41 |     await page.goto("://qahui.ptw.com/123");
     |                ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  42 | 
  43 |     // const decryptedUsername =encrypt("vahith.shetty@ptw.com");
  44 |     const username="U2FsdGVkX1/gjWF9ENXl19fKGo1/0jdOtbMJRsTbkKdxvjXkvVVKSl8Q6Ap1QBXU"
  45 | 
  46 |     const encryptName =decrypt(username)
  47 |     console.log(encryptName)
  48 |     
  49 | 
  50 |    
  51 |     
  52 | 
  53 | 
  54 | 
  55 | })
  56 | 
  57 | 
```