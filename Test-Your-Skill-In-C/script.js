const quiz = [
    {
        question: "Who developed C language?",
        options: ["Dennis Ritchie", "James Gosling", "Bjarne Stroustrup", "Guido van Rossum"],
        answer: 0
    },
    {
        question: "C language was developed in which year?",
        options: ["1972", "1980", "1995", "2000"],
        answer: 0
    },
    {
        question: "Which symbol is used to end a statement in C?",
        options: [".", ",", ";", ":"],
        answer: 2
    }
];

let current = 0;
let score = 0;

function loadQuestion() {
    document.getElementById("question").innerText = quiz[current].question;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    quiz[current].options.forEach((option, index) => {
        const btn = document.createElement("button");
        btn.innerText = option;
        btn.onclick = () => checkAnswer(index);
        optionsDiv.appendChild(btn);
    });
}

function checkAnswer(index) {
    if (index === quiz[current].answer) {
        score++;
    }
}

function nextQuestion() {
    current++;
    if (current < quiz.length) {
        loadQuestion();
    } else {
        document.getElementById("result").innerText =
            "Your Score: " + score + "/" + quiz.length;
    }
}

loadQuestion();
