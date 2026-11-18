// const btn = document.querySelector(".click");

// btn.addEventListener("click", () => {
//     if (btn.style.backgroundColor === "green") {
//         btn.style.backgroundColor = "";
//         btn.style.color = "";
//     } else {
//         btn.style.backgroundColor = "green";
//         btn.style.color = "white";
//     }
// });


//---------------------------------------------


const title = "My recent project";
const imgUrl =
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRV-n8b3tWTU94-xs9ibg5EzqDosGExhDrAE4_zwk-5Cw&s=10";

const titleElement = document.getElementById("post-1-title");

titleElement.innerText = title;


const imgElement = document.getElementById("post-1-img");
console.log(imgElement);
imgElement.src = imgUrl;
