
const inputBox = document.getElementById("inputText");
const botten = document.getElementById("botten");


// Function 1: Calculate the next generation
function generateNextGeneration(cell) {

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
            newgen.push(1);
        } else {
            newgen.push(0);
        }
    }

    return newgen;
}


// Function 2: Display the generation
function displayGeneration(cell) {

    for (let i = 0; i < cell.length; i++) {

        let square = document.createElement("div");

        if (cell[i] == 1) {
            square.className = "cell1";
        } else {
            square.className = "cell2";
        }

        document.body.appendChild(square);
    }

    // Separate generations
    let blank = document.createElement("div");
    blank.className = "blank";
    document.body.appendChild(blank);
}


// Function 3: Handle button click
botten.addEventListener("click", function () {

    let input = inputBox.value;

    // Convert input string into an array
    let cell = input.split("").map(Number);

    let n = 5;

    // Clear previous generations
    document.getElementById("world").innerHTML = "";

    // Generate generations
    for (let g = 0; g < n; g++) {

        console.log("Generation", g, cell);

        displayGeneration(cell);

        cell = generateNextGeneration(cell);
    }

});
