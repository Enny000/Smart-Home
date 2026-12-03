const _ = (e) => document.querySelector(e);
const CLASSES = {
  choices: "choice w-full py-4 rounded-3xl border border-slate-200 bg-white text-slate-900 flex items-center justify-center hover:bg-blue-50",
  progess: "w-[20%] h-3 block rounded-2xl",
};
const QUESTIONS = [
  {
    question: "What would you like to improve first?",
    choices: ["A", "B", "C", "D"],
    answer: 1,
  },

    {
    question: "What would you like to improve second?",
    choices: ["A", "B", "C", "D"],
    answer: 1,
  },

    {
    question: "What would you like to improve Third?",
    choices: ["A", "B", "C", "D"],
    answer: 1,
  },
];

let questionindex = 0;

const questionProgess = _("#questionProgress"),
  question = _("#question"),
  choice = _("#choices"),
  progressBar = _("#progress span");


function start() {
  questionProgess.textContent = `Question ${questionindex + 1} of ${QUESTIONS.length}`;
  question.textContent = QUESTIONS[questionindex].question;
  progressIndicators[questionindex].classList.add("bg-blue-500")
  choice.innerHTML = ""
  
  for (let i = 0; i < QUESTIONS[questionindex].choices.length; i++) {
    const choiceText = QUESTIONS[questionindex].choices[i];
    const choiceButton = document.createElement("button");
    choiceButton.className = CLASSES.choices;
    choiceButton.textContent = choiceText;
    choiceButton.dataset.choice = choiceText
    choice.append(choiceButton);
  }
}

_("#submit").addEventListener("click", e => {
  const percent = (((questionindex + 1) / QUESTIONS.length)*100)
  if(percent <= 100) progressBar.style.width = (percent)+"%"
  if(questionindex === QUESTIONS.length - 1) {
    
  } 
  questionindex += 1
  start()
})

document.addEventListener("click", e => {
  const choicebtn = e.target.closest(".choice")
  
    if(choicebtn){
      const activechoice = document.querySelector("#choices .\\!border-blue-500")
      if(activechoice)activechoice.classList.remove("!border-blue-500")
      const answer = choicebtn.dataset.choice
      choicebtn.classList.add("!border-blue-500")
    }
})

const progressIndicators = Array.from(document.querySelectorAll("#progress span")) 

start();

const choices =  document.querySelectorAll("#choices button")