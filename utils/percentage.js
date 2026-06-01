function calculatePercentage(obtained, total)
{
    if(total <= 0)
    {
        throw new Error("Total marks must be greater than 0");
    }

    return Number(
        ((obtained / total) * 100).toFixed(2)
    );
}

module.exports = calculatePercentage;