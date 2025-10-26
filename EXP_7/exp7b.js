// Display window properties
function showWindowInfo() {
    let info = `
        <strong>Window Width:</strong> ${window.innerWidth}px<br>
        <strong>Window Height:</strong> ${window.innerHeight}px<br>
        <strong>Screen Width:</strong> ${window.screen.width}px<br>
        <strong>Screen Height:</strong> ${window.screen.height}px<br>
        <strong>Current URL:</strong> ${window.location.href}
    `;
    document.getElementById("output").innerHTML = info;
}

// Use window.prompt() and window.alert()
function askUserName() {
    let name = window.prompt("Enter your name:");
    if (name) {
        window.alert("Hello, " + name + "! Welcome to the Window Object demo.");
    } else {
        window.alert("You didn't enter your name!");
    }
}

// Use window.open() to open a new window
function openNewWindow() {
    window.open("https://www.example.com", "_blank", "width=500,height=400");
}

// Use window.setTimeout() with alert
function showAlert() {
    window.setTimeout(() => {
        window.alert("This alert appeared after 3 seconds!");
    }, 3000);
}
