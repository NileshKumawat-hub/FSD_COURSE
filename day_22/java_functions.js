
// function cubeNumber (n) {
//     cubeof = n*n*n;
//     return cubeof;
// }

// alert(cubeNumber(prompt(`Enter a number:`)));

// //---------------------------------------\\

// function isAdult (age) {
//     if (age >= 18){
//         return true
//     }
//     else{
//         return false
//     }
// }

// console.log(isAdult(prompt(`Enter your age:`)));

// //-----------------------------------------\\


// let bmi;
// function calculateBMI(weight, height) {
//     // let bmi;
//     bmi = weight / (height * height);
//     return bmi;
// }

// let a = parseFloat(prompt(`Enter the weight:`));
// let b = parseFloat(prompt(`Enter the height:`));
// calculateBMI(a, b);
// console.log(bmi);


// //--------------------------------------------------\\

// function gradeFromMarks(marks) {
//     marks = Number(marks);
//     if (marks >= 90) {
//         return "A";
//     } else if (marks >= 75) {
//         return "B";
//     } else if (marks >= 50) {
//         return "C";
//     } else if (marks < 50) {
//         return "F";
//     }
// }

// console.log(gradeFromMarks(prompt("Enter your marks:")));


// //-----------------------------------------------------\\

// function applyDiscount(price, isMember = false) {
//     price = Number(price);
//     if (isMember === true) {
//         const discount = price * 0.10;
//         return price - discount;
//     } else {
//         return price;
//     }
// }

// let price = prompt(`Enter the price:`);
// let memberInput = prompt(`Are you a member? (true/false):`);
// let isMember = memberInput.trim().toLowerCase() === "true";
// console.log(applyDiscount(price, isMember));


// function applyDiscount(price, isMember = false) {
//     if (isMember =="true"){
//         return (price - (price*0.1));
//     }
//     else{
//         return price;
//     }
// }
// console.log(applyDiscount(prompt(`Enter the price:`), prompt(`Are you a member? (true/false):`)));


//----------------------------------------------\\

function countVowels(word) {
    let count = 0;
    for (let i = 0; i < word.length; i++) {
        let ch = word[i];
        if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
            count++;
        }
    }
    return count;
}

let word = prompt(`Enter a word:`);
console.log(countVowels(word));