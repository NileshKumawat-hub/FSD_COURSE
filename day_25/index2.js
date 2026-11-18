// function calculateMax(arr){
//     if(Array.isArray(arr)==false){
//         console.log(`not a array`);
//         return;
//     }
//     if(arr.length ==0){

// const { captureOwnerStack } = require("react");

//     }

//     let i = 0;
//     let max = arr[0];
//     while(i<arr.length){
//         if(arr[i]>max){
//             max = arr[i];
//         }
//         i++;
//     }
//     return max
// }

// calculateMax([1,2,3,4]);



function calculator(a,b,operator){
    operator("Hello World");
    return operator(a,b);
}

function sum(x,y){
    return x + y;
}
function sub(x,y){
    return x - y;
}
calculator(5,10,sum);
console.log(calculator(5,10,sum));
calculator(5,10,sub);
console.log(calculator(5,10,sub));

console.log(calculator(5,10,console.log));

