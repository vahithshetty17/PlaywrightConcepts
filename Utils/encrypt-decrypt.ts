import CryptoJS from "crypto-js";

//HUIQACreds
let secretKey = process.env.SECRET_KEY?process.env.SECRET_KEY:""
export function encrypt(data:string){

    return CryptoJS.AES.encrypt(data, secretKey).toString()
}
export function decrypt(data:string){

    return CryptoJS.AES.decrypt(data, secretKey).toString(CryptoJS.enc.Utf8)
}
