
// Questions Array
const questions = [
    {
        question: "Which language is used to structure a web page?",
        options: ["CSS", "HTML", "JavaScript", "Python"],
        answer: "HTML"
    },
    {
        question: "Which language is used to style a web page?",
        options: ["HTML", "Java", "CSS", "PHP"],
        answer: "CSS"
    },
    {
        question: "Which language adds interactivity to a website?",
        options: ["JavaScript", "HTML", "CSS", "SQL"],
        answer: "JavaScript"
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: "<a>"
    },
    {
        question: "Which symbol is used for an ID selector in CSS?",
        options: [".", "*", "#", "&"],
        answer: "#"
    }
];

// Variables
let shuffledQuestions = [];
let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer;

// HTML Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionElement = document.getElementById("question");
const questionNumber = document.getElementById("question-number");
const answerButtons = document.getElementById("answer-buttons");
const timerElement = document.getElementById("timer");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");

// Shuffle Questions
function shuffleQuestions() {
    shuffledQuestions = [...questions];

    for (let i = shuffledQuestions.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));

        [shuffledQuestions[i], shuffledQuestions[j]] =
        [shuffledQuestions[j], shuffledQuestions[i]];
    }
}

// Start Quiz
function startQuiz() {
    currentQuestion = 0;
    score = 0;

    shuffleQuestions();

    startScreen.hidden = true;
    resultScreen.hidden = true;
    quizScreen.hidden = false;

    displayQuestion();
    startTimer();
}

// Display Question
function displayQuestion() {
    clearInterval(timer);

    let current = shuffledQuestions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${shuffledQuestions.length}`;

    questionElement.textContent = current.question;

    answerButtons.innerHTML = "";

    feedback.textContent = "";
    feedback.className = "";

    nextButton.hidden = true;

    current.options.forEach(option => {
        const button = document.createElement("button");

        button.textContent = option;
        button.classList.add("answer-btn");

        button.addEventListener("click", () => {
            checkAnswer(option, button);
        });

        answerButtons.appendChild(button);
    });
}

// Start Timer
function startTimer() {
    clearInterval(timer);

    timeLeft = 15;
    timerElement.textContent = `Time: ${timeLeft}s`;

    timer = setInterval(() => {
        timeLeft--;

        timerElement.textContent = `Time: ${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(timer);
            checkAnswer(null, null);
        }

    }, 1000);
}

// Check Answer
function checkAnswer(selectedAnswer, selectedButton) {
    clearInterval(timer);

    const correctAnswer = shuffledQuestions[currentQuestion].answer;
    const buttons = answerButtons.querySelectorAll("button");

    buttons.forEach(button => {
        button.disabled = true;

        if (button.textContent === correctAnswer) {
            button.classList.add("correct");
        }
    });

    if (selectedAnswer === correctAnswer) {
        score++;

        feedback.textContent = "Correct! Well done!";
        feedback.className = "correct-text";

    } else if (selectedAnswer === null) {

        feedback.textContent = "Time is up! The correct answer is " + correctAnswer;
        feedback.className = "wrong-text";

    } else {

        feedback.textContent = "Incorrect! The correct answer is " + correctAnswer;
        feedback.className = "wrong-text";

        selectedButton.classList.add("wrong");
    }

    nextButton.hidden = false;
}

// Next Question
function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < shuffledQuestions.length) {
        displayQuestion();
        startTimer();

    } else {
        showResult();
    }
}

// Show Final Score
function showResult() {
    clearInterval(timer);

    quizScreen.hidden = true;
    resultScreen.hidden = false;

    document.getElementById("final-score").textContent =
        `Your score: ${score} / ${shuffledQuestions.length}`;
}

// Restart Quiz
function restartQuiz() {
    startQuiz();
}

// Button Events
document.getElementById("start-btn").addEventListener("click", startQuiz);

nextButton.addEventListener("click", nextQuestion);

document.getElementById("restart-btn").addEventListener("click", restartQuiz);
