// Display Math object properties
function showProperties() {
    let result = `
        <strong>Math.PI:</strong> ${Math.PI}<br>
        <strong>Math.E:</strong> ${Math.E}<br>
        <strong>Math.SQRT2:</strong> ${Math.SQRT2}<br>
        <strong>Math.LN2:</strong> ${Math.LN2}
    `;
    document.getElementById("output").innerHTML = result;
}

// Round a number using Math methods
function roundNumber() {
    let num = parseFloat(document.getElementById("num").value);
    if (isNaN(num)) return alert("Please enter a valid number!");

    let result = `
        Original: ${num}<br>
        Math.round(): ${Math.round(num)}<br>
        Math.floor(): ${Math.floor(num)}<br>
        Math.ceil(): ${Math.ceil(num)}
    `;
    document.getElementById("output").innerHTML = result;
}

// Find square root
function squareRoot() {
    let num = parseFloat(document.getElementById("num").value);
    if (isNaN(num)) return alert("Please enter a valid number!");

    document.getElementById("output").innerHTML =
        `Square Root of ${num} is ${Math.sqrt(num)}`;
}

// Find power of a number
function powerNumber() {
    let num = parseFloat(document.getElementById("num").value);
    if (isNaN(num)) return alert("Please enter a valid number!");

    let power = prompt("Enter the exponent value:");
    let result = Math.pow(num, power);

    document.getElementById("output").innerHTML =
        `${num} raised to the power of ${power} = ${result}`;
}

// Generate random number between 1 and 100
function randomNumber() {
    let random = Math.floor(Math.random() * 100) + 1;
    document.getElementById("output").innerHTML =
        `Random Number (1–100): ${random}`;
}
