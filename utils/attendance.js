function attendancePercentage(attended, total)
{
    if(total <= 0)
    {
        throw new Error("Total classes must be greater than 0");
    }

    return Number(
        ((attended / total) * 100).toFixed(2)
    );
}

module.exports = attendancePercentage;