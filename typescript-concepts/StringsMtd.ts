let str:string = "My name is Vahith"
console.log(str.length)

//upper Case and Lower Case
console.log(str.toUpperCase())
console.log(str.toLowerCase())

//CharAT() and indexOf
console.log(str.charAt(3))
console.log(str.indexOf("is"))

let str1:string="Vahith"
console.log(str1.indexOf("hith"))

//substring()

console.log(str.substring(11,17))

//includes()==returns boolean
console.log(str.includes("name"))
console.log(str.includes("Advaith"))
console.log(str.includes("VAHITH"))

//StratsWith() and EndsWith()==returns true or false
console.log(str.startsWith("My"))
console.log(str.endsWith("Vahith"))

//replace
console.log(str.replace("Vahith", "Advaith"))


let str:string = "My name is Vahith"

let segg:string[] =str.split(" ")
console.log(segg)
console.log(segg[3])

let str1:string="Oragneg,Cherry,berries.Mango"
let a:string[]=str1.split(",")
console.log(a)
console.log(a[0])

//trim(), trimstart() and trimend()

let place:string="   I am going to Belgavi   ";
console.log(place.trim())// removes the space from start and end
//console.log(place.trimStart())// remove the space from start
//console.log(place.trim.End())// reomove ths space at the end

//concat()
let village:string="Hello Belgavi"
let country:string="I am India"

console.log(village.concat(country))
console.log("Hello Belgavi".concat("India"))
console.log(village.concat("Bengaluru"))

//String is immutable--Cause you cannot change the orignal string

//multiline

let abc:string=`Hi My name is Vahith
I am from bnaglore`