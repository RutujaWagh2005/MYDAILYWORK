let questions = [];

function addQuestion() {
    let question = prompt("Enter question");
    let opt1 = prompt("Option 1");
    let opt2 = prompt("Option 2");
    let opt3 = prompt("Option 3");
    let opt4 = prompt("Option 4");
    let correct = prompt("Correct option number (1-4)");

    questions.push({
        question,
        options: [opt1, opt2, opt3, opt4],
        correct
    });

    document.getElementById("questions").innerHTML = 
        `<p>${questions.length} questions added.</p>`;
}

function saveQuiz() {
    let title = document.getElementById("quizTitle").value;

    let allQuizzes = JSON.parse(localStorage.getItem("quizzes")) || [];

    allQuizzes.push({
        title: title,
        questions: questions
    });

    localStorage.setItem("quizzes", JSON.stringify(allQuizzes));
    alert("Quiz Saved!");
}
