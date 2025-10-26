// Define a user-defined object
function BankDeposit(amount) {
    this.amount = amount;

    // Method to calculate denominations
    this.calculate = function () {
        let remaining = this.amount;

        let hundreds = Math.floor(remaining / 100);
        remaining %= 100;

        let fifties = Math.floor(remaining / 50);
        remaining %= 50;

        let twenties = Math.floor(remaining / 20);
        remaining %= 20;

        let tens = Math.floor(remaining / 10);
        remaining %= 10;

        let fives = Math.floor(remaining / 5);
        remaining %= 5;

        let twos = Math.floor(remaining / 2);
        remaining %= 2;

        let ones = remaining;

        // Return result as an object
        return {
            hundreds: hundreds,
            fifties: fifties,
            twenties: twenties,
            tens: tens,
            fives: fives,
            twos: twos,
            ones: ones
        };
    };
}

// Function to take input and display output
function calculateDenomination() {
    let amount = parseInt(document.getElementById("amount").value);
    if (isNaN(amount) || amount <= 0) {
        document.getElementById("output").innerHTML = "⚠️ Please enter a valid amount.";
        return;
    }

    let deposit = new BankDeposit(amount);
    let notes = deposit.calculate();

    let result = `
        Amount: ₹${amount}<br><br>
        100's: ${notes.hundreds}<br>
        50's: ${notes.fifties}<br>
        20's: ${notes.twenties}<br>
        10's: ${notes.tens}<br>
        5's: ${notes.fives}<br>
        2's: ${notes.twos}<br>
        1's: ${notes.ones}
    `;

    document.getElementById("output").innerHTML = result;
}
