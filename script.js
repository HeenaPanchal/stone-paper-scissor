const choices = document.querySelectorAll(".choice");
const options = ["stone", "paper", "scissor"];
const userCountScore = document.getElementById("user-score");
const compCountScore = document.getElementById("comp-score");
const draw = document.querySelector(".draw");
const btn = document.querySelector(".btn");
let userCount = 0;
let compCount = 0;
const resetGame = () => {
  userCount = 0;
  compCount = 0;
  userCountScore.textContent = 0;
  compCountScore.textContent = 0;
  draw.classList.add("hide");
};
btn.addEventListener("click", resetGame);
const computerChoice = () => {
  const index = Math.floor(Math.random() * 3);
  return options[index];
};
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    draw.classList.add("hide");
    const userChoice = choice.getAttribute("id");
    const compChoice = computerChoice();
    if (userChoice === compChoice) {
      draw.classList.remove("hide");
    } else if (userChoice === "stone") {
      if (compChoice === "paper") {
        compCount++;
        compCountScore.textContent = compCount;
      } else {
        userCount++;
        userCountScore.textContent = userCount;
      }
    } else if (userChoice === "paper") {
      if (compChoice === "stone") {
        userCount++;
        userCountScore.textContent = userCount;
      } else {
        compCount++;
        compCountScore.textContent = compCount;
      }
    } else {
      if (compChoice === "stone") {
        compCount++;
        compCountScore.textContent = compCount;
      } else {
        userCount++;
        userCountScore.textContent = users = userCount;
      }
    }
  });
});
