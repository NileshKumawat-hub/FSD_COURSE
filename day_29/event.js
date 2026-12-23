// function show(p) {
//     p.target.style.background = p.target.value;

//     console.log(p.target.value);
// }

// function show(p) {    
// //     const oldValue = e.target.value;
// //     const newValue = oldValue.toUpperCase();
// //     e.target.value = newValue;
//     console.log(e);
// }


function show(e) {
    const alpha = e.key.toLowerCase();
    if (alpha == 'h'){
        e.target.value = "Hinton"
    } else if (alpha == "b") {
        e.target.value = 'Bangio'
    } else if (alpha == "l") {
        e.target.value = "Lecun"
    } else if (alpha == "o") {
        e.target.value = "Other"
    }
}

