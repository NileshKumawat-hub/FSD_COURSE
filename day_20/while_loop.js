// //while loop

// let i = 0;
// while (i < 10) {
//     console.log(i);
//     i++; // i += 1
// }


// console.log("---");
// console.log("while loop will not run in this condition")
// let n = 0;
// while (n < 0) {
//     console.log(i);
//     i++; // i += 1
// }
// console.log("---");




// console.log("---------------------");


// // do while loop
// let j = 0;
// do {
//     console.log(j);
//     j++; // j += 1
// } while (j < 10);

// console.log("do-while loop will run at least once no matter the condition")

// let k = 0;
// do {
//     console.log(j);
//     k++; // k += 1
// } while (k < 0);


// console.log("---------------------");

// // //take user input - prompt() function
// // //it takes string as default
// // let a = prompt();
// // console.log(a);
// // console.log(typeof a); /// ---> string
// console.log("prompt() - function for inputs used here")


// console.log("------------------------");

// // let name = prompt("What is your name?");
// // console.log(name);

// // console.log(`Hello, ${name}!`);

// console.log("MAIN TASK · STEP 1 — PROMPT & CONSOLE.LOG BASICS  |  MAIN TASK · STEP 2 — REWRITE WITH A TEMPLATE LITERAL");



// console.log("------------------------");

// console.log("MAIN TASK · STEP 3 — CONVERTING PROMPT INPUT TO A NUMBER")

// // let ageInput = prompt("How old are you?");
// // let age = parseInt(ageInput);
// // console.log(`Next year you'll be ${age + 1}.`); `` --> this is backtick and it is same as f string

// //or you can do

// // age = Number();
// // console.log(age);
// // console.log(typeof age);

// console.log("---parseInt---");
// // let age = prompt("What is your age?");
// // age = parseInt(age);
// // console.log(age);
// // console.log(typeof age);

// console.log("---Number---");
// // let height = prompt("What is your height?");
// // height = Number(height);
// // console.log(height);
// // console.log(typeof height);


// console.log("----------------------------------------");

//Maths functions
// let marks = [75, 63, 65, 63,74];
// const min_marks = Math.min(...marks);// ... is spread opreaters, here and entire arry is putted here like [75, 63, 65, 63,74] is spreaded to --> 75, 63, 65, 63,74
// const min_marks2 = Math.min(75, 63, 65, 63,74); // here values are indiviually compaired    
// console.log(min_marks);
// console.log(min_marks2);


// console.log(Math.ceil(4.435));
// console.log(Math.round(marks[2]));
// console.log(Math.floor(5.64332));



let total = 0;
let amount;
do {
    amount = prompt("Enter an expense (or type 'done' to finish):");
    if (amount !== "done") {
        total += parseFloat(amount);
    }                                       // else could also be used
} while (amount !== "done");
console.log(`Total expenses: ${total}`);