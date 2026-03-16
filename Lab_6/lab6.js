function ageCheck(age)
{
    if(age<18) return "Access denied";
    else return "Access allowed";
}

function square(number)
{
    return number*number;
}

let a=10, b=5;
console.log("Task 1: a = ", a, ", b = ",b," + -> ", a+b," - -> ", a-b," * -> ", a*b," / -> ", a/b);
let firstName = "John", lastName = "Doe";
let fullName = firstName + " " + lastName;
console.log("Task 2: Hello, " + fullName + " !");
console.log("Task 3: 14 - ", ageCheck(14), ", 18 - ", ageCheck(18),", 22 - ", ageCheck(22));
console.log("Task 4:");
for(i=0; i<10; i++){
    console.log(i+1 + " ");
}
console.log("Task 5: 5^2 = ", square(5));
console.log("Task 6:");
let fruits = ["banana", "dragonfruit", "mango"]
console.log(fruits);
fruits.push("clementine");
console.log(fruits);
