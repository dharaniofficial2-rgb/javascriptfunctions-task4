// section1-Functions//
// 1 //
function greetUser(){
    console.log("Welcome to Stackly");
}
greetUser()
// 2 //
function calculateSalary(basic,bonus){
    return basic+bonus;
}
let total=calculateSalary(30000,2000);
console.log(total);
// 3 //
function checkEvenOdd(num){
    if (num%2 == 0){
        return "Even";
    }else{
        return "Odd";
    }
}
console.log(checkEvenOdd(10));
// 4 //
function findMax(a,b,c){
    if(a>=b && a>=c){
        return a;
    }
    else if(b>=a && b>=c){
            return b;
        }
        else{
            return c;
        }
    }
    console.log(findMax(10,20,30));
// 5 //

function calculateGST(price){
    return price + (price * 18 / 100);
    
    } 
console.log(calculateGST(20000));  
// 6 //
function login(username, password){
    console.log(username,password);
} 
console.log("admin",1234);
// section2 -Default Parameter//
// 1 //

function createEmployee(name,role="Trainee"){
    console.log("Name: "+name);
    console.log("Role: "+role);
}
createEmployee("Dharani");
// 2 //
function calculateDiscount(price,discount=10){
    let finalprice=price-(price*discount/100);
    return finalprice;
    
}
console.log(calculateDiscount(1000));
// 3 //
function orderFood(item,quantity=1){
    console.log("Item: " +item);
    console.log("Quantity: "+quantity);

}
orderFood("Biryani");
// section3-Scope//
// 1 //
let company="stackly";
function scopecheck(){
    console.log(company);
}
scopecheck();
// 2 //
function block(){
    if(true){
        var one1="globalscope"
        let two2="blockscope"
        const three3="blockscope"
        console.log(two2);
        console.log(three3);
    }
    console.log(one1);
}
block();
// 3 //
function showname(){
    let name1="Dharani";
    console.log(name1);

}
showname()

// section4-Hoisting//
// 1 //
//console.log(a12);//
//var a12="Hello"//
// 2 //
//console.log(b12);//
//let b12="Welcome"//
// 3 //
greet()
function greet(){
    console.log("Hello Welcome");
}
// section5-Function Types//
// 1 //
function named(parameter){
    console.log(parameter);
}
named("Named Function");
// 2 //
let annoynmous=function(a,b){
    console.log(a*b);
} 
annoynmous(5,4)
// 3 //
const square = (num1)=>{
    return num1 * num1;
};
console.log(square(5));
// section6-callback&HOF//
// 1 //
function function1(){
    console.log("processed data");
}
function function2(){
    console.log("Data processed")
}
function1(function2())
// 2 //
function calculate(a,b,operation){
    return operation(a,b);
}
function add(x,y){
    return x+y;
}
function subtract(x,y){
    return x-y;
}
console.log("Addition: ",calculate(4,5, add));
console.log("Subtraction: ",calculate(4,5, subtract));
// 3 //
function calculate(b2,c2,callback){
    let result=b2+c2;
    console.log("result: ", result);
    callback();
}
function taskcompleted(){
    console.log("Task Completed");
}
calculate(10,5,taskcompleted);
// 4 //
function userdata(callback){
    let user={
        name2:"Dharani",
        age:22
        
    }
    callback(user);
}
    function printuserdata(data){
        console.log("Name:", data.name2);
        console.log("Age:",data.age);
    }
    userdata(printuserdata);
// section7-currying//
// 1 //
function add(a4){
    return function(b4){
        return function(c4){
            return a4+b4+c4;
            
        }
    }
} 
console.log(add(10)(20)(30)); 
// 2 //
function multiply(a5){
    return function(b5){
        return function (c5){
            console.log(a5*b5*c5);
        }
    }

} 
multiply(10)(20)(30);

// section8-IIFE//
// 1 //
;(function(){
    alert("Website Loaded");
})();
// 2 //
(function(price,discountpercent){
    let discountamount=(price*discountpercent)/100;
    let finalprice=price-discountamount;
    alert("Original Price: "+ price);
    alert("Discount Percentage: "+discountpercent + "%");
    alert("Discount Amount: "+discountamount);
    alert("Final price: "+finalprice);
})(1000,20);
    
// section9-Generator Functions//
// 1 //
function*gen(){
    yield "50 %  flat offer u got" 
    yield "100% cashback"
    yield "try again better luck next time"
}
let genval=gen()
console.log(genval.next().value);
console.log(genval.next().value); 
console.log(genval.next().value);
console.log(genval.next());

// 2 //
function*gen(){
    yield "Keep Coding"
    yield "Practice makes perfect"
    yield "Debug and grow"
}
let genvalue=gen();
let result=genvalue.next();
while(!result.done){
    console.log(result.value);
    result=genvalue.next();
}






// section10-spread operator//
// 1 //
let arr1=[1,2,3];
let arr2=[4,5,6];
let Total=[...arr1, ...arr2]
console.log(Total);
// 2 //
let arr3=[10,20,30];
let arr4=[...arr1];
console.log(arr4);
// 3 //
let obj1 ={ name: "john"};
let obj2 ={ role: "developer"};
let mergeobj={ ...obj1, ...obj2};
console.log(mergeobj);
// section11-rest operator//
// 1 //
function sumAll(...numbers){
    let sum=0;
    for (let num of numbers){
        sum += num;
    }
    return sum;
}
console.log(sumAll(10, 20, 30, 40));
// 2  //
function showArgs(first, ...rest){
    console.log("First arguments:", first);
    console.log("Rest arguments:", rest);
}
showArgs(10,20,30,40);
// 3 //
function totalBill( ...prices){
    let total=0;
    for (let i of prices){
        total += i;
    }
    console.log(total);
}
totalBill(100,200,300,400);
// section12-Destructuring//
// 1 //
let arr=[10,20,30,40]
let [a, b, c, d]=arr;
console.log(a);
console.log(b);
console.log(c);
console.log(d);
// 2 //
let employee={
    name5:"Naveen",
    role:"Developer",
    salary:"40000",
}
let d1=employee.name5;
let d2=employee.role;
let d3=employee.salary;
console.log(d1,d2,d3);
// 3 //
let array =[10,20,30,40];
let first = array[0];
let last = array[array.length-1];
console.log(first);
console.log(last);
// 4 //
let array1 =[1,2,[3,4]];
let [a6,b6,[c6,d6]]=array1;
console.log(a6);
console.log(b6);
console.log(c6);
console.log(d6);
// section13-ArrayManipulation//
// 1 //
let check=[1,2,3,4];
check.pop();
console.log("After pop: ",check);
check.push(5);
console.log("After push: ",check);
check.shift();
console.log("after shift: ",check);
check.unshift(0,1);
console.log("unshift:",check);
// 2 //
let example=[1,2,3,40,50,6]
console.log(example);
example.splice(3,2,4,5);










