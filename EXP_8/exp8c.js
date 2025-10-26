let output = document.getElementById("loopOutput");

// Using for loop
let forLoop = "For loop: ";
for (let i = 1; i <= 10; i++) {
    forLoop += i + " ";
}

// Using while loop
let whileLoop = "While loop: ";
let j = 1;
while (j <= 10) {
    whileLoop += j + " ";
    j++;
}

// Using do-while loop
let doWhileLoop = "Do-While loop: ";
let k = 1;
do {
    doWhileLoop += k + " ";
    k++;
} while (k <= 10);

document.getElementById("loopOutput").innerHTML = `${forLoop}<br>${whileLoop}<br>${doWhileLoop}`;
