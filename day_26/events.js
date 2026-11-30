// function sayHello() {
//     console.log("Hello!");
// }
// const greet = sayHello;
// console.log(greet);
// greet();

// console.log(sayHello);

// const abcd = function (txt) {
//     console.log("Bye", txt);
// };

//=================================================

function add(a, b) {
    console.log(`Inside add function`);
    return a + b;
}
function multiply(a, b) {
    console.log(`Inside multiple function`);
    return a * b;
}
function sub(a,b) {
    return a - b
}
function calculate(a, b, operation) {
    console.log(`Inside operation function`);
    return operation(a, b);
}
console.log(calculate(4, 5, add));
console.log(calculate(4, 5, multiply));
console.log(calculate(4, 5, sub));
