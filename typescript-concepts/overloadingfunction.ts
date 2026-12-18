function message(name:string):string;
function message(id:number):string;

function message(param:string|number):string{

    if(typeof param =="number"){

      return `User id is ${param}`
    }
    else{
      return `User name is ${param}`
    }
}

console.log(message("Vahith"))
console.log(message(36))

//Different Number of parameter

function add(x:number,y:number,z?:number):number;
function add(a:number,b:number):number;

function add(r:number, j:number,k?:number){

  if(k!== undefined){

    return (r+j+k)

  }
  else{

    return (r+j)
  }
}

console.log(add(10,20,30))
console.log(add(10,20))

//different types

function processInput(input:string):string;
function processInput(input:number):number

function processInput(input:string|number):string|number{

  if(typeof input=="string"){
    return input.toUpperCase()
  }
  else
  {
    return input*2
  }
}
console.log(processInput("shetty"))
console.log(processInput(2))
