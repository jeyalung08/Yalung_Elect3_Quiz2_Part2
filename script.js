const quizQuestions = [
    {
        question: "Which language is used to style web pages?",
        options: ["HTML", "CSS", "JavaScript", "Python"],
        correct: 1
    },
    {
        question: "Which HTML tag is used to display a paragraph?",
        options: ["<p>", "<div>", "<span>", "<a>"],
        correct: 0
    },
    {
        question: "Which of the following is a JavaScript framework?",
        options: ["Django", "React", "Laravel", "Bootstrap"],
        correct: 1
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "<!-- -->", "/* */", "#"],
        correct: 0
    },
    {
        question: "Which property is used to change text color in CSS?",
        options: ["color", "background-color", "font-style", "text-align"],
        correct: 0
    }
];

let currentQuestion = 0;
let score = 0;

// Start Quiz
$("#start-btn").click(() => {
    $("#landing-section").hide();
    $("#quiz-section").show();
    displayQuestion();
    updateProgress();
});

// Display Question
function displayQuestion() {
    const q = quizQuestions[currentQuestion];
    $("#question-text").text(q.question);
    q.options.forEach((opt, index) => {
        $(`#option${index}`).text(opt);
        $(`#answer-form input[value="${index}"]`).prop("checked", false);
        $(`#answer-form label`).removeClass("correct incorrect");
    });
    $("#feedback").text("");
}

// Submit Answer
$("#submit-btn").click(() => {
    const selected = $('input[name="answer"]:checked').val();
    if (selected === undefined) {
        alert("Please select an answer before submitting!");
        return;
    }

    const q = quizQuestions[currentQuestion];
    if (parseInt(selected) === q.correct) {
        score++;
        $(`#answer-form input[value="${selected}"]`).parent().addClass("correct");
        $("#feedback").text("Correct!").css("color", "#2e7d32");
    } else {
        $(`#answer-form input[value="${selected}"]`).parent().addClass("incorrect");
        $("#feedback").text(`Incorrect! The correct answer is "${q.options[q.correct]}"`).css("color", "#d32f2f");
    }

    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quizQuestions.length) {
            displayQuestion();
            updateProgress();
        } else {
            showResult();
        }
    }, 1000);
});

// Update Progress Bar
function updateProgress() {
    const percent = ((currentQuestion) / quizQuestions.length) * 100;
    $("#progress-bar").css("width", percent + "%");
}

// Show Result
function showResult() {
    $("#quiz-section").hide();
    $("#result-section").show();
    $("#score-text").text(`You scored ${score} out of ${quizQuestions.length}`);
    $("#progress-bar").css("width", "100%");
}

// Restart Quiz
$("#restart-btn").click(() => {
    currentQuestion = 0;
    score = 0;
    $("#result-section").hide();
    $("#landing-section").show();
    $("#progress-bar").css("width", "0%");
});
