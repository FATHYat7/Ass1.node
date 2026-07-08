// Q:1
// let x = "123";

// let sum = Number(x);
// console.log(sum + 7);

//Q:2
// let value=0;

// if(!value){
//     console.log('Invalid');
// }

//Q:3
// for (let i = 1; i <= 10; i++) {
//   if (i % 2 == 0) {
//     continue;
//   }
//   console.log(i);
// }

//Q:4
// let numbers=[1,2,3,4,5]
// let evenNumbers=numbers.filter( function(num){
//     return num% 2 ===0;
// })
// console.log(evenNumbers);

// Q:5
// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];

// let mergeArray = [...arr1, ...arr2];
// console.log(mergeArray);

//Q:6
// let day = 3;

// switch (day) {
//   case 1:
//     console.log("Sunday");
//     break;
//   case 2:
//     console.log("Monday");
//     break;

//   case 3:
//     console.log("Tuseday");
//     break;

//   case 4:
//     console.log("Wed");
//     break;

//   case 5:
//     console.log("Tus");
//     break;

//   case 6:
//     console.log("Fri");
//     break;

//   case 7:
//     console.log("Sta");
//     break;
//   default:
//     " Invaild Day";
// }

// Q:7
// let words = ["a", "ab", "abc"];

// let lengths = words.map(function (word) {
//   return word.length;
// });
// console.log(lengths);

// Q:8
// function checkNumber(num) {
//   if (num % 3 === 0 && num % 5 === 0) {
//     return "Divisible by both";
//   } else {
//     return "Not divisible by both";
//   }
// }
// console.log(checkNumber(15));

// Q:9
// let square = (num) => {
//   return num * num;
// };

// console.log(square(5));

// Q:10
// const person = {
//   name: "John",
//   age: 25,
// };

// function getPerson({ name, age }) {
//   return `${name} is ${age} years old`;
// }

// console.log(getPerson(person));

// // Q:11
// function sum() {
//   let total = 0;

//   for (let i = 0; i < arguments.length; i++) {
//     total += arguments[i];
//   }

//   return total;
// }

// console.log(sum(1, 2, 3, 4, 5));

// Q:12
// function getMessage(callback) {
//   setTimeout(function () {
//     callback("Success");
//   }, 3000);
// }

// getMessage(function (result) {
//   console.log(result);
// });

// Q:13
// function findLargest(numbers) {
//   let largest = numbers[0];

//   for (let i = 1; i < numbers.length; i++) {
//     if (numbers[i] > largest) {
//       largest = numbers[i];
//     }
//   }

//   return largest;
// }

// console.log(findLargest([1, 3, 7, 2, 4]));

// Q:14
// function getKeys(obj) {
//   return Object.keys(obj);
// }

// const person = {
//   name: "John",
//   age: 30,
// };

// console.log(getKeys(person));

// Q:15
// function splitWords(str) {
//   return str.split(" ");
// }

// console.log(splitWords("The quick brown fox"));



// B

// 1-What is the difference between forEach and for...of? When would you use each?

// forEach :is an array method used to execute a function for each element in an array. It cannot be stopped using break or continue
// for...of :is a loop used to iterate over iterable objects like arrays and strings. It allows using break and continue.

// When use
// Use forEach when you want to perform an action on every array element.
// Use for...of when you need more control over the loop, such as stopping or skipping elements.












// 2-What is hoisting and what is the Temporal Dead Zone (TDZ)?

// Hoisting is JavaScript behavior of moving variable and function declarations to the top of their scope before execution,
//      sayHello()
// function sayHello() {
//   console.log("Hello");
// }


//Temporal Dead Zone (TDZ) is the time between entering a scope and declaring a variable using let or const.
//  






// 3. What are the main differences between == and ===?

// == compares values after converting their types if needed. -- 5 == "5" ->true
//  compares both value and type without conversion.         --5 === "5"->false



// 4. Explain how try-catch works and why it is important in async operations.

// try-catch is used to handle errors and prevent the program from crashing....If an error happens inside try, the code inside catch will run.








// 5.What’s the difference between type conversion and coercion?
// Type conversion → done manually by the developer.
// Type coercion → done automatically by JavaScript.

