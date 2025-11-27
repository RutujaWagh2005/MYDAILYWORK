let quizzes = JSON.parse(localStorage.getItem("quizzes"));
let resultData = JSON.parse(localStorage.getItem("results"));

let quiz = quizzes[resultData.quizIndex];
let user = resultData.userAnswers;

let score = 0;

quiz.questions.forEach((q, i) => {
    if (q.correct == user[i]) score++;
});

document.getElementById("result").innerHTML = `
    <h3>Final Score: ${score}/${quiz.questions.length}</h3>
    <hr>
    ${quiz.questions.map((q, i) => `
        <p><b>Q: ${q.question}</b></p>
        <p>Your Answer: ${user[i]}</p>
        <p>Correct Answer: ${q.correct}</p>
        <hr>
    `).join("")}
`;
