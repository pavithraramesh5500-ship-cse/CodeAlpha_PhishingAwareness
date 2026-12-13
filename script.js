
document.getElementById("quiz-form").addEventListener("submit", function(event) {

    event.preventDefault();

    // Correct answers
    let answers = {
        q1: "b",
        q2: "b",
        q3: "a"
    };

    let score = 0;

    // Check each answer
    for (let question in answers) {

        let selected = document.querySelector(
            'input[name="' + question + '"]:checked'
        );

        if (selected.value === answers[question]) {
            score++;
        }
    }

    // Display result
    let result = document.getElementById("quiz-result");

    result.innerHTML =
        "<h2>Your Score: " + score + " / 3</h2>" +
        "<p>" +
        (score === 3
            ? "Excellent! You understand phishing attacks!"
            : "Good try! Review the lessons and try again.") +
        "</p>";
});
