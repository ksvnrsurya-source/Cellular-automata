let input = prompt("enter an array with 0s and 1s: ");
let cell = input.split("").map(Number)
console.log(cell)
for (let g = 1; g < 5; g++) {

    let newgen = [];

    for (let i = 0; i < cell.length; i++) {

        let left = 0;
        let right = 0;

        if (i > 0) {
            left = cell[i - 1];
        }

        if (i < cell.length - 1) {
            right = cell[i + 1];
        }

        if (left == 1 && right == 1) {
            let square = document.createElement("div")
			square.className = "cell1"
			document.body.appendChild(square)
        } else {
            let square = document.createElement("div")
			square.className = "cell2"
			document.body.appendChild(square)
        }
    }

    console.log("Generation", g, newgen);
    cell = newgen
}