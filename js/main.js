// Click play Now button
const playNow = document.getElementById("playNowBtn");
playNow.addEventListener("click", playStart);

// Functionality with "Enter " key and "Play Now button"
document.addEventListener("keydown", function (event) {
   const key = event.key;
   if (key === "Enter") {
      playStart();
   }
});

// main function to start play
function playStart() {
   hideElementById("homeSection");
   hideElementById("final-score");
   showElementById("playSection");
   defaultScore("score", 0);
   defaultLife("life", 5);
   continueGame();
}
// Continue Game function
function continueGame() {
   const alphabet = getRandomNumber();
   const currentAlphabet = document.getElementById("current-alphabet");
   currentAlphabet.textContent = alphabet.toUpperCase();
   addBackgroundColor(alphabet);
}

// Event Listener Function for type expected alphabet in keyboard
document.addEventListener("keydown", function (event) {
   const expectedKey = document.getElementById("current-alphabet").textContent;
   const exKey = expectedKey.toLowerCase();
   const pressKey = event.key.toLowerCase();
   if (exKey === pressKey) {
      increaseScore();
      removeBackgroundColor(exKey);
      continueGame();
   } else {
      decreaseLife();
      removeBackgroundColor(exKey);
      addWarningColor(exKey);
   }
});

// Increase Score
function increaseScore() {
   const currentScoreElement = document.getElementById("score");
   const currentScoreText = currentScoreElement.innerText;
   let currentScore = parseInt(currentScoreText) || 0;
   currentScore++;
   currentScoreElement.innerText = currentScore;
}

// Decrease Life
function decreaseLife() {
   const currentLife = document.getElementById("life");
   const currentLifeText = currentLife.innerText;
   let life = parseInt(currentLifeText) || 0;
   if (life > 0) {
      life--;
   }
   currentLife.innerText = life;
   if (life === 0) {
      finalScore();
   }
}
// If life came into '0' then this function will be called
//  Final Score Function
function finalScore() {
   hideElementById("playSection");
   showElementById("final-score");
   // id of last score in play now section
   const element = document.getElementById("score");
   const finalScoreText = element.innerText;
   const fScore = parseInt(finalScoreText);
   // where to show this score in final score section
   const finalScoreElement = document.getElementById("total-score");
   finalScoreElement.innerText = fScore;
}
// Play Again button event listener
const a = document.getElementById("play-again");
a.addEventListener("click", playAgain);
// play again function
function playAgain() {
   console.log("clicked successfully");
   const ca = document.getElementById("current-alphabet");
   const caLowercase = ca.textContent.toLowerCase();
   removeBackgroundColor(caLowercase);
   playStart();
}

// Quit game button event listener
const element = document.getElementById("quit-game");
element.addEventListener("click", quitGame);
function quitGame() {
   hideElementById("final-score");
   hideElementById("playSection");
   showElementById("homeSection");
}
