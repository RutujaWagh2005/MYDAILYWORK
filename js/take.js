let url = new URLSearchParams(window.location.search);
let quizIndex = url.get("index");

let quizzes = JSON.parse(localStorage.getItem("quizzes"));
let quiz = quizzes[quizIndex];

document.getElementById("title").innerHTML = quiz.title;

let current = 0;
let userAnswers = [];

function showQuestion() {
    let q = quiz.questions[current];

    document.getElementById("questionBox").innerHTML = `
        <p>${q.question}</p>
        ${q.options.map((op, i) => `
            <label>
                <input type="radio" name="opt" value="${i+1}"> ${op}
            </label><br>
        `).join("")}
    `;
}
showQuestion();

function next() {
    let selected = document.querySelector("input[name='opt']:checked");

    if (!selected) {
        alert("Please select an answer.");
        return;
    }

    userAnswers.push(selected.value);

    current++;

    if (current < quiz.questions.length) {
        showQuestion();
    } else {
        localStorage.setItem("results", JSON.stringify({
            quizIndex,
            userAnswers
        }));
        window.location.href = "result.html";
    }
}
