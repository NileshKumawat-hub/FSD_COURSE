// setTimeout(function () {
//     console.log("Woke up");
//     setTimeout(function () {
//         console.log("Brushed teeth");
//         setTimeout(function () {
//             console.log("Had breakfast");
//         }, 1000);
//     }, 1000);
// }, 1000);


const URL = "https://dummyjson.com/products?select=title,price&limit=10&skip=25";

function gitData() {
    fetch(URL);
}