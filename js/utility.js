// Getting random number function
function getRandomNumber() {
   const alphabetString = "abcdefghijklmnopqrstuvwxyz";
   const alphabets = alphabetString.split("");
   // random number generator
   const randomNumber = Math.round(Math.random() * 25);
   const index = alphabets[randomNumber];
   return index;
}

// Remove yellow Background color function
function removeBackgroundColor(elementId) {
   const element = document.getElementById(elementId);
   element.classList.remove("bg-yellow-700");
}

// Remove red and yellow Background color function
function removeBackgroundColor(elementId) {
   const element = document.getElementById(elementId);
   element.classList.remove("bg-yellow-700", "bg-red-800");
}

// add  yellow background color function
function addBackgroundColor(elementId) {
   const element = document.getElementById(elementId);
   element.classList.add("bg-yellow-700");
}
// add  red waring color function
function addWarningColor(elementId) {
   const wColor = document.getElementById(elementId);
   wColor.classList.add("bg-red-800");
}

// hide section  function
function hideElementById(elementId) {
   const element = document.getElementById(elementId);
   element.classList.add("hidden");
}
// Show section function
function showElementById(elementId) {
   const element = document.getElementById(elementId);
   element.classList.remove("hidden");
}

// setting default score  function
function defaultScore(elementId, value) {
   const element = document.getElementById(elementId, value);
   element.innerText = value;
}
// setting default life function
function defaultLife(elementId, value) {
   const element = document.getElementById(elementId, value);
   element.innerText = value;
}
