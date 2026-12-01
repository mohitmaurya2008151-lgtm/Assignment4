const quizQuestions = [
  { question: "What does HTML stand for?", answer: "hypertext markup language" },
  { question: "Which language adds interactivity to a webpage?", answer: "javascript" },
  { question: "Which keyword declares a variable that can change?", answer: "let" },
  { question: "Which method changes text to lowercase?", answer: "tolowercase" },
  { question: "Which method removes extra spaces at the ends of text?", answer: "trim" }
];

function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    const input = prompt(quizQuestions[i].question);
    const answer = (input || "").trim().toLowerCase();

    if (answer === quizQuestions[i].answer) {
      score++;
      alert("Correct!");
    } else {
      alert("Incorrect. The answer is: " + quizQuestions[i].answer);
    }
  }

  alert("Your score: " + score + " out of " + quizQuestions.length);
}

runQuiz();