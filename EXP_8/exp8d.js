// Sample object
let student = {
    name: "Alice",
    roll: 101,
    marks: 88
};

// 1️⃣ Using for-in loop
let forInText = "For-in loop: ";
for (let key in student) {
    forInText += `${key} = ${student[key]}  `;
}
document.getElementById("forInOutput").innerHTML = forInText;

// 2️⃣ Using for-of loop (iterate over object values)
let forOfText = "For-of loop: ";
for (let value of Object.values(student)) {
    forOfText += value + "  ";
}
document.getElementById("forOfOutput").innerHTML = forOfText;

// 3️⃣ Using forEach loop (on object entries)
let forEachText = "forEach loop: ";
Object.entries(student).forEach(([key, value]) => {
    forEachText += `${key} = ${value}  `;
});
document.getElementById("forEachOutput").innerHTML = forEachText;
