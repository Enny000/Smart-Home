const _ = (e) => document.querySelector(e);
const CLASSES = {
  choices: "py-4 rounded-3xl border border-grey-100 flex",
  progess: "w-[20%] h-3 bg-blue-500 block rounded-2xl",
};
const QUESTIONS = [
  {
    question: "What would you like to improve first?",
    choices: ["A", "B", "C", "D"],
    answer: 1,
  },
];

const questionindex = 0;

const questionProgess = _("#questionProgress"),
  question = _("#question"),
  progressBar = _("#progress");

for (let index = 0; index < QUESTIONS.length; index++) {
  const progressIndicator = document.createElement("span");
  progressIndicator.className = CLASSES.progess;
  progressBar.append(progressIndicator);
}

function start() {
  questionProgess.textContent = `Question ${questionindex + 1} of ${QUESTIONS.length}`;
  question.textContent = QUESTIONS[questionindex].question;
}

start();
