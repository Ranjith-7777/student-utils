function calculateCGPA(grades)
{
    if(!Array.isArray(grades))
    {
        throw new Error("Input must be an array");
    }

    if(grades.length === 0)
    {
        throw new Error("Grades array cannot be empty");
    }

    const total = grades.reduce(
        (sum, grade) => sum + grade,
        0
    );

    return Number(
        (total / grades.length).toFixed(2)
    );
}

module.exports = calculateCGPA;