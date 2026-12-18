// STUDENT DATA

let students = [
    { name: "Abebe", ip: 85, dbms: 78, os: 90 },
    { name: "Dawit", ip: 75, dbms: 88, os: 80 },
    { name: "Meron", ip: 92, dbms: 85, os: 87 },
    { name: " kaleab", ip: 95, dbms: 89, os: 90}
];


// SWITCH BETWEEN TIMETABLE AND GRADING MATRIX

function showSection(sectionId, button) {

    document.querySelectorAll(".section").forEach(section => {
        section.classList.remove("active");
    });

    document.getElementById(sectionId).classList.add("active");

    document.querySelectorAll("nav button").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
}


// FILTER TIMETABLE BY DAY

function filterDay() {

    const selectedDay = document.getElementById("dayFilter").value;

    document.querySelectorAll("#schedule tbody tr").forEach(row => {

        if (selectedDay === "all" || row.dataset.day === selectedDay) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });

}


// CALCULATE LETTER GRADE

function calculateGrade(average) {

    if (average >= 90) return "A+";
    if (average >= 80) return "A";
    if (average >= 70) return "B";
    if (average >= 60) return "C";
    if (average >= 50) return "D";

    return "F";
}


// DISPLAY GRADING MATRIX

function renderGrades() {

    const body = document.getElementById("gradeBody");
    const search = document.getElementById("searchStudent").value.toLowerCase();

    body.innerHTML = "";

    let totalSum = 0;
    let averageSum = 0;
    let highest = 0;

    students.forEach((student, index) => {

        const total = student.ip + student.dbms + student.os;
        const average = total / 3;
        const grade = calculateGrade(average);

        totalSum += total;
        averageSum += average;
        highest = Math.max(highest, total);

        if (!student.name.toLowerCase().includes(search)) {
            return;
        }

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;
        row.appendChild(nameCell);

        ["ip", "dbms", "os"].forEach(subject => {

            const cell = document.createElement("td");
            const input = document.createElement("input");

            input.type = "number";
            input.min = "0";
            input.max = "100";
            input.value = student[subject];

            input.addEventListener("change", function() {
                updateMark(index, subject, input.value);
            });

            cell.appendChild(input);
            row.appendChild(cell);

        });

        const totalCell = document.createElement("td");
        totalCell.textContent = total;
        row.appendChild(totalCell);

        const averageCell = document.createElement("td");
        averageCell.textContent = average.toFixed(2);
        row.appendChild(averageCell);

        const gradeCell = document.createElement("td");
        gradeCell.textContent = grade;
        row.appendChild(gradeCell);

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.onclick = function() {
            deleteStudent(index);
        };

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        body.appendChild(row);

    });

    const classAverage = students.length ? averageSum / students.length : 0;

    document.getElementById("studentCount").textContent = students.length;
    document.getElementById("classAverage").textContent = classAverage.toFixed(2);
    document.getElementById("highestTotal").textContent = highest;
    document.getElementById("grandTotal").textContent = totalSum;
    document.getElementById("overallAverage").textContent = classAverage.toFixed(2);

}


// UPDATE MARKS

function updateMark(index, subject, value) {

    const mark = Number(value);

    if (value.trim() === "" || !Number.isFinite(mark) || mark < 0 || mark > 100) {

        alert("Enter a mark between 0 and 100.");

        renderGrades();
        return;
    }

    students[index][subject] = mark;

    renderGrades();

}


// ADD STUDENT

function addStudent() {

    const name = document.getElementById("newName").value.trim();

    if (name === "") {
        alert("Please enter a student name.");
        return;
    }

    students.push({
        name: name,
        ip: 0,
        dbms: 0,
        os: 0
    });

    document.getElementById("newName").value = "";

    renderGrades();

}


// DELETE STUDENT

function deleteStudent(index) {

    if (confirm("Are you sure you want to delete this student?")) {

        students.splice(index, 1);

        renderGrades();

    }

}


// INITIALIZE THE GRADING MATRIX

document.addEventListener("DOMContentLoaded", function() {
    renderGrades();
});
