// User-defined object: Student
function Student(name, roll, marks) {
    // Properties
    this.name = name;
    this.roll = roll;
    this.marks = marks;

    // Method to calculate grade
    this.calculateGrade = function() {
        if (this.marks >= 90) return 'A+';
        else if (this.marks >= 80) return 'A';
        else if (this.marks >= 70) return 'B+';
        else if (this.marks >= 60) return 'B';
        else if (this.marks >= 50) return 'C';
        else return 'F';
    };

    // Accessor (getter) for grade
    Object.defineProperty(this, 'grade', {
        get: function() {
            return this.calculateGrade();
        }
    });

    // Accessor (setter) for marks (validates input)
    Object.defineProperty(this, 'updateMarks', {
        set: function(newMarks) {
            if (newMarks < 0 || newMarks > 100) {
                alert("⚠️ Marks must be between 0 and 100");
            } else {
                this.marks = newMarks;
            }
        }
    });

    // Method to display student details
    this.display = function() {
        return `
            <strong>Name:</strong> ${this.name}<br>
            <strong>Roll Number:</strong> ${this.roll}<br>
            <strong>Marks:</strong> ${this.marks}<br>
            <strong>Grade:</strong> ${this.grade}
        `;
    };
}

// Function to create a student object and display details
function createStudent() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let marks = parseInt(document.getElementById("marks").value);

    if (!name || !roll || isNaN(marks)) {
        document.getElementById("output").innerHTML = "⚠️ Please enter valid details.";
        return;
    }

    // Create student object using constructor
    let student1 = new Student(name, roll, marks);

    // Example: Update marks using setter (optional)
    // student1.updateMarks = 95;

    // Display student details
    document.getElementById("output").innerHTML = student1.display();
}
