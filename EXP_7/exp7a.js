// Function to display document information
function showDocumentInfo() {
    var output = document.getElementById("output");
    output.innerHTML = `
        <strong>Document Title:</strong> ${document.title}<br>
        <strong>Document URL:</strong> ${document.URL}<br>
        <strong>Last Modified:</strong> ${document.lastModified}
    `;
}

// Function to change heading text using document methods
function changeContent() {
    var heading = document.getElementById("heading");
    heading.innerHTML = "The content has been changed using the document object!";
    document.title = "Updated Page Title"; // modifies document property
}

// Function to change background color using document property
function changeBackground() {
    document.body.style.backgroundColor = "lightgreen";
}
