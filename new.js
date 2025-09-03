let userScore = 0;
let compScore = 0;
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userpara = document.querySelector("#user-score");
const comppara = document.querySelector("#comp-score");

const showwinner = (userwin) => {
  if (userwin) {
    userScore += 2;
    userpara.innerText = userScore;
    msg.innerText = "you win";
    msg.style.background = "green";
  } else {
    compScore += 2;
    comppara.innerText = compScore;
    msg.innerText = "you lost";
    msg.style.background = "red";
  }
};

const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const drawgame = () => {
  userScore++;
  compScore++;
  userpara.innerText = userScore;
  comppara.innerText = compScore;
  msg.innerText = "game draw";
  msg.style.background = "pink";
};

const playgame = (userchoice) => {
  const compchoice = genCompChoice();
  if (userchoice === compchoice) {
    drawgame();
  } else {
    let userwin = true;
    if (userchoice === "rock") {
      userwin = compchoice === "paper" ? false : true;
    } else if (userchoice === "paper") {
      userwin = compchoice === "scissors" ? false : true;
    } else {
      userwin = compchoice === "rock" ? false : true;
    }
    showwinner(userwin);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userchoice = choice.getAttribute("id");
    playgame(userchoice);
  });
});
