// 1 ___________________________________

const num = Number("123") + 7;

console.log(num);

// 2 ___________________________________

    let x = 0;

    if (!x) {
    console.log("Invalid");
}


// 3 ___________________________________

for (let i = 1; i <= 10; i++) {
    if(i % 2 === 0) {
        continue;
    }

  console.log(i);
}

// 4 ___________________________________


const Array = [1, 2, 3, 4, 5];

const FilteredArray = Array.filter ((num) => num % 2 === 0);
FilteredArray.forEach((num) => console.log(num));  

console.log(FilteredArray); 

// 5 ___________________________________

const arr1 = [ 1, 2, 3];

const arr2 = [ 4, 5, 6];

const combinedArr = [...arr1, ...arr2];

console.log(combinedArr);

// 6 ___________________________________

let day=2;

if(day===1){
    console.log("Sunday");
}
else if(day===2){
    console.log("Monday");
}
else if(day===3){
    console.log("Tuesday");
}
else if (day===4){
    console.log("Wednesday");
}
else if (day===5){
    console.log("Thursday");
}
else if (day===6){
    console.log("Friday");
}
else if (day===7){
    console.log("Saturday");
}
else{
    console.log("Invalid day");
}


// 7 ___________________________________

const Arry = ["a", "ab" , "abc"];

const ArryLengths = Arry.map((item) => item.length);

console.log(ArryLengths);


// 8 ___________________________________

function checkNumber(num) {
    if (num % 3 === 0 && num % 5 === 0) {
        console.log("Divisible by both 3 and 5");
}
else {
    console.log("Not divisible by both 3 and 5");
}
}

checkNumber(5); // Not divisible by both 3 and 5
checkNumber(15); // Divisible by both 3 and 5

// 9 ___________________________________

const square = (num) => num * num;

console.log(square(5));

// 10 ___________________________________

const person = {
    name: "John",
    age: 25,
};

function getPersonInfo(person) {

    const { name,age } = person;
    return `${name} is ${age} years old `;
}

console.log(getPersonInfo(person));

// 11 ___________________________________

function sum(...numbers) {
    let total = 0;
    for (let i=0 ; i < numbers.length; i++) {
        total += numbers[i];
    }
    return total;
}

console.log(sum(1, 2, 3, 4, 5)); // 15

// 12 ___________________________________

function getSuccessMessage() {
    return new Promise((resolve, reject ) => {
        setTimeout(() => {
            resolve("Success");
        }, 3000 );
    })
}

getSuccessMessage().then((message) => {
    console.log(message);
});

// 13 ___________________________________

const numbers = [1, 3 , 7 , 2 , 4];

function findMaxNumber(numbers){
    let largest = numbers[0];
    for(let i=1; i<numbers.length; i++){
        if(numbers[i] > largest){
            largest = numbers[i];
        }
    }
    return largest;
} 

console.log(findMaxNumber(numbers)); // 7

// 14 ___________________________________


function getKeys(ob){
    return Object.keys(ob);
}

const human = {
    name: "John",
    age: 30
};

console.log(getKeys(human)); // ["name", "age"]

// 15 ___________________________________

function splitWords(str1){
    return str1.split(" ");
}

const sentence = "The quick brown fox";

console.log(splitWords(sentence)); // ["The", "quick", "brown", "fox"]

// ______________________________________
/* Essay Questions */

// 1______________________________________

// For Each:-

// Used only with arrays.
// Executes a function for each element.
    
// For Of:-

// Used to iterate over iterable objects like arrays and strings.
// Gives more control over the loop.

// When to use each?
// Use forEach when you simply want to perform an action on every element.
// Use for...of when you need more control, such as using break or continue.



// 2______________________________________

// Hoisting:-

// Hoisting is JavaScript's behavior of moving declarations to the top of their scope before execution.

// Temporal Dead Zone (TDZ):-

// Variables declared with let and const are also hoisted, but they cannot be accessed before they are initialized.

// 3______________________________________


// == (Loose Equality):-

// Compares values only.

// === (Strict Equality):-

// Compares both value and data type.


// 4______________________________________

// try...catch is used to handle errors without stopping the program.
// If an error happens inside try, JavaScript immediately jumps to the catch block.

// Why is it important in async operations?

// When using async/await, try...catch allows us to handle errors from asynchronous code, such as failed API requests.
// ** Without try...catch, the program may stop or the error may not be handled properly.



// 5______________________________________

// Type Conversion: Manual conversion performed by the programmer.
// Type Coercion: Automatic conversion performed by JavaScript.