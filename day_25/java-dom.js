const posts=[{
    id:1,
    author:"abc",
    postURL:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQELG4lzZXMCi24GKvk8NV5Aj3cjCU1wCDVGqCohVkpkXyl3ejMaqfsLg&s=10",
    caption: "cutu"
},{
    id:2,
    author:"ccp",
    postURL:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQELG4lzZXMCi24GKvk8NV5Aj3cjCU1wCDVGqCohVkpkXyl3ejMaqfsLg&s=10",
    caption: "cutu"
},{
    id:3,
    author:"efg",
    postURL:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQELG4lzZXMCi24GKvk8NV5Aj3cjCU1wCDVGqCohVkpkXyl3ejMaqfsLg&s=10",
    caption: "lol"
}]

// const newDiv=document.createElement("div")
// newDiv.className="card"
// newDiv.innerHTML=`
// <h4>${posts[0].author}</h4>
// <img src=${posts[0].postURL}/>
// <p>${posts[0].caption}</p>
// `
// const parent = document.getElementById("root");
// parent.appendChild(newDiv);

let i = 0;
while(i<posts.length){
    const newDiv=document.createElement("div")
    newDiv.className="card";
    newDiv.innerHTML=`
    <h4>${posts[i].author}</h4>
    <img src=${posts[i].postURL}/>
    <p>${posts[i].caption}</p>
    `
    const parent = document.getElementById("root");
    parent.appendChild(newDiv);
    i++;
    
}