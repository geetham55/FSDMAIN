// Create an array object
let fruits = ["Apple", "Banana", "Cherry", "Mango"];

// Function to display array
function showArray() {
    document.getElementById("arrayDisplay").innerHTML =
        "Current Array: " + fruits.join(", ") +
        "<br>Array Length: " + fruits.length;
}

// Add an element to the end of the array
function addElement() {
    fruits.push("Orange");
    document.getElementById("output").innerHTML =
        "After push(): " + fruits.join(", ");
}

// Remove the last element
function removeElement() {
    fruits.pop();
    document.getElementById("output").innerHTML =
        "After pop(): " + fruits.join(", ");
}

// Sort the array alphabetically
function sortArray() {
    fruits.sort();
    document.getElementById("output").innerHTML =
        "After sort(): " + fruits.join(", ");
}

// Reverse the array
function reverseArray() {
    fruits.reverse();
    document.getElementById("output").innerHTML =
        "After reverse(): " + fruits.join(", ");
}

// Join all elements into a single string
function joinArray() {
    let joined = fruits.join(" - ");
    document.getElementById("output").innerHTML =
        "After join(): " + joined;
}
