function findLargest() {
    let n1 = parseInt(document.getElementById("num1").value);
    let n2 = parseInt(document.getElementById("num2").value);
    let n3 = parseInt(document.getElementById("num3").value);
    let output = document.getElementById("output");

    if (n1 === n2 && n2 === n3) {
        output.innerHTML = "EQUAL NUMBERS";
    } else {
        let largest = Math.max(n1, n2, n3);
        output.innerHTML = `LARGER NUMBER: ${largest}`;
        alert(`LARGER NUMBER: ${largest}`);
    }
}
