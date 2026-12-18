
//Named function with rest parameter

function findElements(...elements:(number|string)[]):number|string{

  return elements.length

}

console.log(findElements(1,"vahith", 3, "shetty", 76))


function sum(...nums:number[]){

  let i:number;
  let sum:number=0
  for(i=0;i<nums.length;i++){

    sum = sum+nums[i];
  }
  console.log("sum of Number:",sum)
}

sum(1,2,3,4,5)

//function with optional Parameter

function elements(name:string, id:number, email?:string)
{

  console.log("name:",name)
  console.log("id:",id)
  if(email !== undefined){
    console.log("email",email)
  }
}

elements("Vahith Shetty", 66)

//Named function with default parameter
function intrestRates(price:number,rate:number=0.45){


  let discount:number=price*rate
  console.log(discount)
}
intrestRates(1000,.50)
intrestRates(2000)


//Anonmyous function
let name =function():string{

  return "Hi Vahith"
}

console.log(name())

let value =function(x:number,y:number):number{
    return x+y
}

console.log(value(3,5))


///Arrow function

let greet = ():void=>{

  console.log("vahith")
}

greet()

let sum1 =(x:number,y:number):number=>{

  return x+y;
}
console.log(sum1(10,30))

let emp = (id:number, name:string, emailId?:string):void=>{

  console.log("id:", id)
  console.log("name:", name)
  if(emailId!=undefined){

    console.log(emailId)
  }
}
emp(44,"vahith", "vahith.shrrt@side.inc")

let div= ():void=> console.log("vahith")
