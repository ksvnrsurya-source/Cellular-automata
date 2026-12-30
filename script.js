let input = prompt("enter an array with 0s and 1s: ");
let cell = input.split("").map(Number)
console.log(cell)

let n = prompt("enter how many generation?")

for (let g = 0; g < n; g++) {
    // we add this hear because, Every generation gets a fresh empty array.
    //one thing to remeber is for each every generation for loop loops thorw each element in the cell array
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
            newgen.push(1)
        } else {
            let square = document.createElement("div")
			square.className = "cell2"
			document.body.appendChild(square)
            newgen.push(0)
        }
    }
    //once an generation is over it creats an blank div which is white so we can't see it
    let blank = document.createElement("div")
    blank.className = "blank"
    document.body.appendChild(blank)

    console.log("Generation", g, newgen);
    cell = newgen
}