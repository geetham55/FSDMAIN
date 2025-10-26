// Function to calculate factorial
function factorial(n) {
    if (n === 0 || n === 1) return 1;
    let fact = 1;
    for (let i = 2; i <= n; i++) {
        fact *= i;
    }
    return fact;
}

// Function to generate Fibonacci series up to n terms
function fibonacci(n) {
    let series = [];
    let a = 0, b = 1;
    for (let i = 1; i <= n; i++) {
        series.push(a);
        let next = a + b;
        a = b;
        b = next;
    }
    return series;
}

// Function to check prime numbers up to n
function primeNumbers(n) {
    let primes = [];
    for (let i = 2; i <= n; i++) {
        let isPrime = true;
        for (let j = 2; j <= Math.sqrt(i); j++) {
            if (i % j === 0) {
                isPrime = false;
                break;
            }
        }
        if (isPrime) primes.push(i);
    }
    return primes;
}

// Function to check if a number is palindrome
function isPalindrome(n) {
    let str = n.toString();
    let reversed = str.split('').reverse().join('');
    return str === reversed;
}

// Functions to handle button events
function displayFactorial() {
    let n = parseInt(document.getElementById("numberInput").value);
    if (isNaN(n) || n < 0) {
        alert("Enter a valid non-negative number!");
        return;
    }
    document.getElementById("result").innerHTML = `Factorial of ${n} is ${factorial(n)}`;
}

function displayFibonacci() {
    let n = parseInt(document.getElementById("numberInput").value);
    if (isNaN(n) || n < 0) {
        alert("Enter a valid non-negative number!");
        return;
    }
    document.getElementById("result").innerHTML = `Fibonacci series up to ${n} terms: ${fibonacci(n).join(', ')}`;
}

function displayPrimes() {
    let n = parseInt(document.getElementById("numberInput").value);
    if (isNaN(n) || n < 2) {
        alert("Enter a number greater than 1!");
        return;
    }
    document.getElementById("result").innerHTML = `Prime numbers up to ${n}: ${primeNumbers(n).join(', ')}`;
}

function checkPalindrome() {
    let n = document.getElementById("numberInput").value;
    if (n === "") {
        alert("Enter a number!");
        return;
    }
    let resultText = isPalindrome(n) ? `${n} is a palindrome ✅` : `${n} is not a palindrome ❌`;
    document.getElementById("result").innerHTML = resultText;
}
