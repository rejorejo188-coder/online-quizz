```javascript
const questions = [

    {
        question: "Which language is primarily used for Java Servlets?",
        options: ["Python", "Java", "C++", "PHP"],
        answer: 1
    },

    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1
    },

    {
        question: "Which technology is used to style HTML pages?",
        options: ["JavaScript", "SQL", "CSS", "Servlet"],
        answer: 2
    },

    {
        question: "Which language provides interactivity to a webpage?",
        options: ["HTML", "CSS", "JavaScript", "SQL"],
        answer: 2
    },

    {
        question: "Which database is commonly used with Java applications?",
        options: ["MySQL", "HTML", "CSS", "XML"],
        answer: 0
    },

    {
        question: "What does JDBC stand for?",
        options: [
            "Java Database Connectivity",
            "Java Data Control",
            "Java Database Controller",
            "Java Development Connection"
        ],
        answer: 0
    },

    {
        question: "Which server is commonly used to run Java Servlets?",
        options: [
            "Apache Tomcat",
            "MySQL",
            "Chrome",
            "Node.js"
        ],
        answer: 0
    },

    {
        question: "Which HTTP method is commonly used to submit form data?",
        options: ["GET", "POST", "SEND", "PUSH"],
        answer: 1
    },

    {
        question: "Which symbol is used for an ID selector in CSS?",
        options: [".", "#", "*", "&"],
        answer: 1
    },

    {
        question: "Which keyword is used to declare a constant in JavaScript?",
        options: ["var", "let", "const", "static"],
        answer: 2
    }

];


let currentQuestion = 0;

let score = 0;

let userAnswers = new Array(questions.length).fill(null);

let timeLeft = 600;

let timerInterval;


/* ELEMENTS */

const questionElement =
    document.getElementById("question");

const optionsElement =
    document.getElementById("options");

const feedbackElement =
    document.getElementById("feedback");

const scoreElement =
    document.getElementById("score");

const questionNumber =
    document.getElementById("question-number");

const progressBar =
    document.getElementById("progress-bar");

const progressText =
    document.getElementById("progress-text");

const timerElement =
    document.getElementById("timer");

const navigation =
    document.getElementById("question-navigation");


/* LOAD QUIZ */

function loadQuestion() {

    const question = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    questionElement.textContent =
        question.question;

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    progressText.textContent =
        `${Math.round(((currentQuestion + 1) / questions.length) * 100)}%`;

    feedbackElement.textContent = "";

    optionsElement.innerHTML = "";

    question.options.forEach((option, index) => {

        const button =
            document.createElement("button");

        button.className = "option";

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${option}`;

        button.onclick = () =>
            selectAnswer(index);

        optionsElement.appendChild(button);

    });


    /* Restore previous answer */

    if (userAnswers[currentQuestion] !== null) {

        showAnswer(
            userAnswers[currentQuestion],
            false
        );

    }

    updateNavigation();

    updateButtons();
}


/* SELECT ANSWER */

function selectAnswer(selectedIndex) {

    if (userAnswers[currentQuestion] !== null) {
        return;
    }

    userAnswers[currentQuestion] =
        selectedIndex;

    if (
        selectedIndex ===
        questions[currentQuestion].answer
    ) {

        score++;

        scoreElement.textContent =
            score;

        feedbackElement.textContent =
            "✓ Correct! Great job.";

        feedbackElement.style.color =
            "#16a34a";

    } else {

        feedbackElement.textContent =
            `✗ Incorrect. Correct answer: ${
                questions[currentQuestion]
                    .options[
                        questions[currentQuestion].answer
                    ]
            }`;

        feedbackElement.style.color =
            "#dc2626";
    }

    showAnswer(selectedIndex, true);

    updateNavigation();

}


/* SHOW ANSWER */

function showAnswer(selectedIndex, showFeedback) {

    const buttons =
        document.querySelectorAll(".option");

    const correctIndex =
        questions[currentQuestion].answer;

    buttons.forEach((button, index) => {

        button.classList.add("disabled");

        if (index === correctIndex) {
            button.classList.add("correct");
        }

        if (
            index === selectedIndex &&
            index !== correctIndex
        ) {
            button.classList.add("wrong");
        }

    });

    if (showFeedback) {

        if (selectedIndex === correctIndex) {

            feedbackElement.textContent =
                "✓ Correct! Great job.";

            feedbackElement.style.color =
                "#16a34a";

        } else {

            feedbackElement.textContent =
                "✗ Incorrect answer.";

            feedbackElement.style.color =
                "#dc2626";
        }
    }
}


/* NEXT */

function nextQuestion() {

    if (currentQuestion <
        questions.length - 1) {

        currentQuestion++;

        loadQuestion();

    } else {

        showResult();
    }
}


/* PREVIOUS */

function previousQuestion() {

    if (currentQuestion > 0) {

        currentQuestion--;

        loadQuestion();
    }
}


/* BUTTON STATE */

function updateButtons() {

    const previousButton =
        document.getElementById("previous-btn");

    const nextButton =
        document.getElementById("next-btn");


    previousButton.disabled =
        currentQuestion === 0;

    if (
        currentQuestion ===
        questions.length - 1
    ) {

        nextButton.textContent =
            "Finish Quiz ✓";

    } else {

        nextButton.textContent =
            "Next Question →";
    }
}


/* NAVIGATION */

function createNavigation() {

    navigation.innerHTML = "";

    questions.forEach((_, index) => {

        const button =
            document.createElement("button");

        button.className =
            "nav-question";

        button.textContent =
            index + 1;

        button.onclick = () => {

            currentQuestion = index;

            loadQuestion();

        };

        navigation.appendChild(button);

    });
}


/* UPDATE NAVIGATION */

function updateNavigation() {

    const buttons =
        document.querySelectorAll(".nav-question");

    buttons.forEach((button, index) => {

        button.classList.remove(
            "current",
            "answered"
        );

        if (index === currentQuestion) {

            button.classList.add("current");

        } else if (
            userAnswers[index] !== null
        ) {

            button.classList.add("answered");

        }

    });
}


/* TIMER */

function startTimer() {

    timerInterval =
        setInterval(() => {

            timeLeft--;

            let minutes =
                Math.floor(timeLeft / 60);

            let seconds =
                timeLeft % 60;

            timerElement.textContent =
                `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;


            if (timeLeft <= 0) {

                clearInterval(timerInterval);

                showResult();

            }

        }, 1000);
}


/* RESULT */

function showResult() {

    clearInterval(timerInterval);

    const total =
        questions.length;

    const wrong =
        total - score;

    const percentage =
        Math.round((score / total) * 100);


    document.getElementById("final-score")
        .textContent = score;

    document.getElementById("correct-answers")
        .textContent = score;

    document.getElementById("wrong-answers")
        .textContent = wrong;

    document.getElementById("percentage")
        .textContent = `${percentage}%`;


    const performance =
        document.getElementById("performance");


    if (percentage >= 80) {

        performance.textContent =
            "🏆 Excellent Performance!";

    } else if (percentage >= 60) {

        performance.textContent =
            "👍 Good Performance!";

    } else if (percentage >= 40) {

        performance.textContent =
            "📚 Keep Practicing!";

    } else {

        performance.textContent =
            "💪 Don't Give Up! Try Again.";

    }


    document.getElementById("result-screen")
        .style.display = "flex";
}


/* RESTART */

function restartQuiz() {

    currentQuestion = 0;

    score = 0;

    userAnswers =
        new Array(questions.length).fill(null);

    timeLeft = 600;

    scoreElement.textContent = "0";

    document.getElementById("result-screen")
        .style.display = "none";

    loadQuestion();

    startTimer();
}


/* START */

createNavigation();

loadQuestion();

startTimer();
```
