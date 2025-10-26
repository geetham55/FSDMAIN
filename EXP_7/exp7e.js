function showProperties() {
    let text = document.getElementById("textInput").value;
    document.getElementById("output").innerHTML =
        `The length of the string is: ${text.length}`;
}

function convertCase() {
    let text = document.getElementById("textInput").value;
    let result = `
        <strong>Uppercase:</strong> ${text.toUpperCase()}<br>
        <strong>Lowercase:</strong> ${text.toLowerCase()}
    `;
    document.getElementById("output").innerHTML = result;
}

function findPosition() {
    let text = document.getElementById("textInput").value;
    let word = prompt("Enter the word to find:");
    let pos = text.indexOf(word);
    if (pos !== -1) {
        document.getElementById("output").innerHTML =
            `"${word}" found at position: ${pos}`;
    } else {
        document.getElementById("output").innerHTML =
            `"${word}" not found in the text.`;
    }
}

function replaceWord() {
    let text = document.getElementById("textInput").value;
    let oldWord = prompt("Enter the word to replace:");
    let newWord = prompt("Enter the new word:");
    let newText = text.replace(oldWord, newWord);
    document.getElementById("output").innerHTML =
        `After replacing: ${newText}`;
}

function extractSubstring() {
    let text = document.getElementById("textInput").value;
    let start = parseInt(prompt("Enter start position:"));
    let end = parseInt(prompt("Enter end position:"));
    let part = text.substring(start, end);
    document.getElementById("output").innerHTML =
        `Extracted substring: "${part}"`;
}

function trimSpaces() {
    let text = document.getElementById("textInput").value;
    let trimmed = text.trim();
    document.getElementById("output").innerHTML =
        `Before trim: "${text}"<br>After trim: "${trimmed}"`;
}
