let a:number[]=[1,2,3,4,5]
let b:Array<number|string>=["vahith", 1, "Shetty", 4,"Tina"]
console.log(b[1])

let c:number[]=[]
c[0]=2
c[1]=56
c[2]=40


for(let  i in b){
  console.log(b[i])
}

for(let value of b){
  console.log(value)
}

function newArray(arr:string[]):string[]{

  let result:string[]=[]
  for(let i in arr){

    result[i]=arr[i].toUpperCase()


  }
  return result
  
}
console.log(newArray(["vahith","Shetty","test"]))


let person:[string,number]=["vahith",22]
console.log(person[0])
console.log(person[1])

//tuple with multiple value
let user:[string,number,boolean]=["vahith",22,true]

for(let i in user){
  console.log(user[i])
}

for(let value of user)
{
  console.log(value)
}

//tuple array(arrays of tuple)

let user2:[string,number][]=[["vahith", 1],["Manju",2]]
console.log(user2[0])
console.log(user2[0][0])