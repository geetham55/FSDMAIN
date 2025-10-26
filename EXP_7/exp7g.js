// Display current date and time
function showCurrentDate() {
    let now = new Date();
    document.getElementById("output").innerHTML =
        `Current Date and Time: ${now}`;
}

// Display individual date components
function showDateParts() {
    let now = new Date();
    let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    let months = ["January", "February", "March", "April", "May", "June",
                  "July", "August", "September", "October", "November", "December"];

    let result = `
        <strong>Day:</strong> ${days[now.getDay()]}<br>
        <strong>Date:</strong> ${now.getDate()}<br>
        <strong>Month:</strong> ${months[now.getMonth()]}<br>
        <strong>Year:</strong> ${now.getFullYear()}<br>
        <strong>Time:</strong> ${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}
    `;
    document.getElementById("output").innerHTML = result;
}

// Display formatted date
function showFormattedDate() {
    let now = new Date();
    document.getElementById("output").innerHTML = `
        <strong>toDateString():</strong> ${now.toDateString()}<br>
        <strong>toLocaleDateString():</strong> ${now.toLocaleDateString()}<br>
        <strong>toLocaleTimeString():</strong> ${now.toLocaleTimeString()}<br>
        <strong>toLocaleString():</strong> ${now.toLocaleString()}
    `;
}

// Set and show a custom date
function setCustomDate() {
    let myDate = new Date();
    myDate.setFullYear(2025);
    myDate.setMonth(11); // December (0-based)
    myDate.setDate(25); // 25th
    document.getElementById("output").innerHTML =
        `Custom Date Set: ${myDate.toDateString()} 🎄`;
}
