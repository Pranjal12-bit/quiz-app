const questions = [
  {
    question: "What is the capital of India?",
    answers: [
      { text: "Mumbai", correct: false },
      { text: "New Delhi", correct: true },
      { text: "Kolkata", correct: false },
      { text: "Chennai", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Earth", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Venus", correct: false },
    ],
  },
  {
    question: "Who wrote 'Ramayana'?",
    answers: [
      { text: "Tulsidas", correct: false },
      { text: "Valmiki", correct: true },
      { text: "Kalidas", correct: false },
      { text: "Ved Vyas", correct: false },
    ],
  },
  {
    question: "Which is the largest ocean?",
    answers: [
      { text: "Atlantic", correct: false },
      { text: "Indian", correct: false },
      { text: "Pacific", correct: true },
      { text: "Arctic", correct: false },
    ],
  },
];
const total = questions.length;
let questionElement = document.getElementById("questions");
let allInputs = document.querySelectorAll("input[type='radio']");
let nextElement = document.getElementById("submit");
let currquesInd = 0;
let score = 0;
let correct = 0;
let incorrect = 0;
const loadQuestion = () => {
  if (currquesInd == total) {
    return quizEnd();
  }
  reset();
  const data = questions[currquesInd];
  questionElement.innerHTML = `${currquesInd + 1} ${questions[currquesInd].question}`;
  allInputs[0].nextElementSibling.innerText = data.answers[0].text;
  allInputs[1].nextElementSibling.innerText = data.answers[1].text;
  allInputs[2].nextElementSibling.innerText = data.answers[2].text;
  allInputs[3].nextElementSibling.innerText = data.answers[3].text;
};
const reset = () => {
  allInputs.forEach((e) => {
    e.checked = false;
  });
};

nextElement.addEventListener("click", () => {
  const data = questions[currquesInd];
  const answer = getAnswer();
  const correctAnswer = data.answers.find((a) => a.correct);

  if (answer == correctAnswer.text) {
    correct++;
  } else {
    incorrect++;
  }
  currquesInd++;
  loadQuestion();
});
const getAnswer = () => {
  let ans;
  allInputs.forEach((e) => {
    if (e.checked) {
      ans = e.nextElementSibling.innerText;
    }
  });
  return ans;
};
const quizEnd = () => {
  document.getElementsByClassName("box")[0].innerHTML = `
  <div class="w-100">
  <h3 >Hi The quiz is ended your score is ${correct} / ${total}</h3>
  </div>
  `;
};
loadQuestion(currquesInd);
