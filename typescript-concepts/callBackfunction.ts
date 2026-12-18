//Call back function
function sum(x:number,y:number):number{

  return (x+y)
}


function division(a:number,b:number,sum:(x:number,y:number)=>number){

  console.log(a/b)
  console.log(sum(50,10))
}

division(10,10,sum)