function checkArmstrong() {
    let num = parseInt(document.getElementById("armstrongNum").value);
    let sum = 0;
    let temp = num;
    let digits = num.toString().length;

    while (temp > 0) {
        let rem = temp % 10;
        sum += Math.pow(rem, digits);
        temp = Math.floor(temp / 10);
    }

    let output = document.getElementById("armOutput");
    if (sum === num) {
        output.innerHTML = `${num} is an Armstrong number ✅`;
    } else {
        output.innerHTML = `${num} is NOT an Armstrong number ❌`;
    }
}
