const quizData = [
  {
    q: "HTML stands for?",
    o: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Tool Markup",
      "Home Tool Language"
    ],
    a: 0
  },
  {
    q: "Which language is used for styling web pages?",
    o: ["HTML", "CSS", "Java", "Python"],
    a: 1
  },
  {
    q: "JavaScript is mainly used for?",
    o: ["Structure", "Styling", "Logic", "Design"],
    a: 2
  },
  {
    q: "Which tag is used to include JavaScript?",
    o: ["<js>", "<javascript>", "<script>", "<code>"],
    a: 2
  }
];

let index = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const nextBtn = document.getElementById("nextBtn");
const quizBox = document.getElementById("quiz");
const resultBox = document.getElementById("result");
const scoreEl = document.getElementById("score");

loadQuestion();

function loadQuestion() {
  answered = false;
  const q = quizData[index];
  questionEl.textContent = q.q;
  progressText.textContent = `Question ${index + 1} / ${quizData.length}`;
  progressFill.style.width = `${((index + 1) / quizData.length) * 100}%`;
  optionsEl.innerHTML = "";

  q.o.forEach((opt, i) => {
    const li = document.createElement("li");
    li.textContent = opt;
    li.onclick = () => selectAnswer(i, li);
    optionsEl.appendChild(li);
  });
}

function selectAnswer(i, li) {
  if (answered) return;
  answered = true;

  document.querySelectorAll("li").forEach(el => el.onclick = null);

  if (i === quizData[index].a) {
    score++;
    li.classList.add("correct");
  } else {
    li.classList.add("wrong");
    optionsEl.children[quizData[index].a].classList.add("correct");
  }
}

nextBtn.onclick = () => {
  if (!answered) return;
  index++;
  if (index < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
};

function showResult() {
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
  scoreEl.textContent = `Your Score: ${score} / ${quizData.length}`;
}

function restart() {
  location.reload();
}
