type QuizSummary = {
    total: number;
    average: number;
};

function getQuizSummary(scores: number[]): QuizSummary {
    const total = scores.reduce((sum, score) => sum + score, 0);
    const average = scores.length > 0 ? total / scores.length : 0;

    return { total, average };
}

console.log(getQuizSummary([0]));