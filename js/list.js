let quizzes = JSON.parse(localStorage.getItem("quizzes")) || [];

let container = document.getElementById("quizList");

quizzes.forEach((q, index) => {
    container.innerHTML += `
        <div>
            <h3>${q.title}</h3>
            <a href="take.html?index=${index}">Take Quiz</a>
        </div>
        <hr>
    `;
});
