
//foreach
let fruits:string[]=["Mango", "Apple","Grapes", "Orange", "Chikku", "pear", "tomato"]

//this anonmayous function
fruits.forEach(function(element){
    console.log(element.toLowerCase())
})

//this is arrow function
fruits.forEach((element)=>{

    console.log(element.toUpperCase())
    
})

fruits.forEach((element, index)=>{

    console.log(`${index}, ${element}`) 
})

//Map-Creates new array, call a every function of an array

let num:number[]=[2,4,6,8,10]
num.map((input)=>{
    console.log(input*2)
})

let newNum=num.map((input)=>{
    return input/2
})

console.log(newNum)


//filter-1. What is filter()?
//filter() is an array method that returns a new array containing only the elements that satisfy a given condition.
let num1:number[]=[1, 2,4,3,5,6,7,8,10,9]

let res =num1.filter((input)=>{

    return (input%2==0)
})

console.log(res)

let i:number=0;
let res1 =num.filter((input)=>{

   return (input>3)
})

console.log(res1)

//. What is reduce()?
//reduce() takes all the elements in an array and combines them into a single value.

let sum =num.reduce((total,input)=>{

    return total+input
},0)
console.log(sum)

/*
- total = Accumulator (stores the previous result).
- input = Current array element.
- 0 = Initial value of the accumulator.
*/

//. What is some()?
//some() checks whether at least one element in an array satisfies a given condition.
//- If at least one element matches → true
//- If no elements match → false

let som:number[]=[1,2,33,5,56,77]
let hasnegtive =som.some((input)=>{
    return input<0
})
console.log(hasnegtive)

let age:number[]=[10,20,11,13,14,18,]
let hasage =age.some((input)=>{
   return input>=18

})
console.log(hasage)

//1. What is every()?
//every() checks whether all elements in an array satisfy a given condition.
//- If all elements satisfy the condition → true
//- If even one element fails → false
//It always returns a Boolean (true or false).

