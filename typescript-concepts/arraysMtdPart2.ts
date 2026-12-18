let fruits:string[]=["Mango", "Apple","Grapes", "Orange", "Chikku", "pear", "tomato"]

//length-attribute
console.log(fruits.length)

//push method-add new element at the last
fruits.push("jackfruits")
console.log(fruits)

//pop method-removes last element of array
fruits.pop()
console.log(fruits)

//shift-removes the first element of array
let removedElements=fruits.shift()
console.log(removedElements)
console.log(fruits)

//unshift-add element at starting of an array
fruits.unshift("butterFruit")
console.log(fruits)

//concat-adding two arrays with same types

// let newFruits:string[]=["Kiwi", "bannana"]
// let combinedFruits =fruits.concat(newFruits)
// let allfruits =fruits.concat(["cherry","leachi","peach"])
// console.log(allfruits)
// console.log(combinedFruits)

//slice-extracts section of array
//starting index satrts from zero, ending will exclusive like if its 3 the it is 2(n-1)
console.log(fruits)
let slicetest =fruits.slice(1,4)
console.log(slicetest)


//Splice-add/removes element of an array
// let splicetest =fruits.splice(1,2)
// console.log(splicetest)
// console.log(fruits)

//Ex:2: nozt removed only added
// let splicetest2 =fruits.splice(1,0,"amla","berries")
// console.log(fruits)

//EX:3 reomved and added
fruits.splice(1,2,"green apple")
console.log(fruits)





//indexOf:find the index of element of an array,if not found return -1
// let grapeIndex = fruits.indexOf("Grapes")
// console.log(grapeIndex)

// let berries =fruits.indexOf("berries")
// console.log(berries)

let lastindextest = fruits.lastIndexOf("Mango")
console.log(lastindextest)

//inclues-checks elements presnt in array, return true and false

console.log(fruits.includes("Orange"))

//toString()-converts array to string
let num:number[]=[1, 2,4,5,6,7,8]
let numinstring =num.toString()
console.log(numinstring)