function calculateGrade(mark)
{
    if(mark >= 90) return "O";
    if(mark >= 80) return "A+";
    if(mark >= 70) return "A";
    if(mark >= 60) return "B+";
    if(mark >= 50) return "B";

    return "RA";
}

module.exports = calculateGrade;