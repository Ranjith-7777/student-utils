const {
    calculateCGPA,
    calculatePercentage,
    calculateGrade,
    attendancePercentage
} = require("./index");

console.log("CGPA:", calculateCGPA([9, 8.5, 7.5, 8]));

console.log(
    "Percentage:",
    calculatePercentage(450,500)
);

console.log(
    "Grade:",
    calculateGrade(87)
);

console.log(
    "Attendance:",
    attendancePercentage(72,90)
);