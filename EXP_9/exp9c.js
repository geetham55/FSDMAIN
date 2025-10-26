function validateForm() {
    // Clear previous errors
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("mobileError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("successMessage").innerHTML = "";

    let name = document.getElementById("name").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let email = document.getElementById("email").value.trim();
    let isValid = true;

    // Validate Name
    // Starts with alphabet, followed by alphanumeric, min length 6
    let nameRegex = /^[A-Za-z][A-Za-z0-9]{5,}$/;
    if (!nameRegex.test(name)) {
        document.getElementById("nameError").innerHTML = "Name must start with a letter, have only letters/numbers, and be at least 6 characters.";
        isValid = false;
    }

    // Validate Mobile
    // Only numbers, length 10
    let mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(mobile)) {
        document.getElementById("mobileError").innerHTML = "Mobile must be 10 digits long and contain only numbers.";
        isValid = false;
    }

    // Validate Email
    // Simple email regex: xxxxx@xxxx.xxx
    let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
        document.getElementById("emailError").innerHTML = "Enter a valid email address (example: abc@xyz.com).";
        isValid = false;
    }

    if (isValid) {
        document.getElementById("successMessage").innerHTML = "Registration successful! ✅";
    }

    return false; // Prevent actual form submission for demo purposes
}
