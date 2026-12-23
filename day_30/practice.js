// const URL = "https://dummyjson.com/products?select=title,price&limit=10&skip=25"

// async function getData() {
//     const res = await fetch(URL);
//     console.log(res);
//     const data = await res.json();
//     console.log(data)

// }

// getData()

// const URL = "https://dummyjson.com/products?select=title,price&limit=10&skip=25"
// async function getData(){
//     try{
//         const res = await fetch(URL);
//         console.log(res);
//         const data = await res.json();
//         console.log(data);

//     renderUI(data);
//     } catch{
//         alert("Something went wrong")
//     }
    
// }
// getData();

// function renderUI(data) {
//     console.log(data);
//     const {products} = data;
//     console.log(products);

//     const n = products.length;
//     let i = 0;

//     while (i<n) {
//         console.log(products[i].title);
        
//         const newDiv = document.createElement("div")
//         newDiv.innerHTML = `
//         <img src="${products[i].thumbnail}">
//         <h3>Hello</h3><p>Ok</p>`
        
//         const parent = document.getElementById("root");
//         parent.appendChild(newDiv)
//         i++;
//     }
// }


// const URL = "https://dummyjson.com/products?select=title,price&limit=10&skip=25"

// async function getData() {
//     const res = await fetch(URL);
//     console.log("A", res);
//     const data = await res.json();
//     console.log("B",data);

// }

// getData()