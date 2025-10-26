// Define a RegExp pattern
let regex = /JavaScript/gi; // g = global, i = ignore case

// Check if text contains digits using test()
function checkPattern() {
    let text = document.getElementById("textInput").value;
    let pattern = /\d+/g; // Matches one or more digits
    let result = pattern.test(text);

    if (result) {
        document.getElementById("output").innerHTML = "✅ The text contains digits.";
    } else {
        document.getElementById("output").innerHTML = "❌ No digits found in the text.";
    }
}

// Find the word "JavaScript" using exec()
function findWord() {
    let text = document.getElementById("textInput").value;
    let result = regex.exec(text);

    if (result) {
        document.getElementById("output").innerHTML =
            `✅ Word found at position: ${result.index}`;
    } else {
        document.getElementById("output").innerHTML =
            "❌ The word 'JavaScript' was not found.";
    }
}

// Replace a word using replace()
function replaceText() {
    let text = document.getElementById("textInput").value;
    let newText = text.replace(/JavaScript/gi, "JS");
    document.getElementById("output").innerHTML =
        `After replacement: ${newText}`;
}

// Display RegExp object properties
function showRegExpProperties() {
    document.getElementById("output").innerHTML = `
        <strong>Pattern:</strong> ${regex.source}<br>
        <strong>Global:</strong> ${regex.global}<br>
        <strong>Ignore Case:</strong> ${regex.ignoreCase}<br>
        <strong>Multiline:</strong> ${regex.multiline}
    `;
}
