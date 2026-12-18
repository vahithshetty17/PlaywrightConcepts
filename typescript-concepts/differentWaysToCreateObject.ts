//Using object type-"Directly define the values of variable"
//The 'Typescript' object type represents all the values that or not in primitive data type

let employees={
    name:'Vahith',
    age:29,
    salary:3000,
    getDetatils:function(){
      return `${this.name} my age is ${this.age} and salary of ${this.salary}`

    }
}

console.log(employees.name)
console.log(employees.getDetatils())
console.log(employees["name"], employees["salary"])// using bracket notation
console.log(employees["getDetatils"]())//// using bracket notation

//Modify the value
employees.name ="Manju" //or employees["name"]='aDVAITH'
console.log(employees.name)


//Inline Type Object=we define data types as keys

let student:{
    name:string,
    marks:number,
    grade:string,
    getStudentDetails:()=>{}

}={

    name:'Ankit',
    marks:85,
    grade:"A+",
    getStudentDetails:function(){
        return `My name is ${this.name}, my marks is ${this.marks} and grade is {this.grade}`
    }

}
console.log(student.getStudentDetails())


//Type Alias:

type Product={
    name:string,
    price: number,
    getProductDetails:()=>{}
}

let apple:Product={
    name: 'Iphone 18+',
    price:10000,
    getProductDetails:function(){
        return `Produce name ${this.name} and price is ${this.price}`
    }


}

let fridge:Product={

    name:'samsung',
    price:50000,
    getProductDetails:function(){
        return `${this.name} and ${this.price}`
    }
}

console.log(fridge.getProductDetails())