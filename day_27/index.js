// console.log(8);
// console.log(`hello`);
// console.log(8);
// console.log(`hello`);

// function helloWorld() {
//     console.log(`hello 2`);
// }
// console.log(`hello 1`);
// setTimeout(helloWorld, 5000);
// console.log(`hello 3`);


// function adding(a,b) {
//     let x=a + b;
//     return x;
// }
// adding(2,3)

// function test1() {
//     let y = adding();
//     return y;
// }

// test1()


// function add(a,b) {
//     const ans = a+b;
//     return ans;
// }

// function calculate(a,b,cb) {
//     const res = cb(a,b);
//     console.log(res);
// }

// const m = 10;
// const n = 20;

// calculate(m,n,add);

// console.log(`END`);


//===================================================

// console.log(`Start`);

// function show() {
//     console.log(`Hello`);
// }

// setTimeout(show, 5000);

// console.log(`End`);


//============================================

function helper() {
    const timeElement = document.getElementById(`time`);
    const oldValue = timeElement.innerText;
    const newValue = Number(oldValue) + 1;
    timeElement.innerText = newValue;
}



function startStopwatch() {
    setInterval(helper, 5000);
}

