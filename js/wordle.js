
const gameBoard = document.getElementById("gameBoard");
const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const restartBtn = document.getElementById("restartBtn");

const wordLength = 5;
let maxAttempts = 6;
let chocolateUsed = false;
let doubleReward = false;

const rewards = [100, 80, 60, 40, 20, 10, 10];

let currentRow = 0;
let words = [];
let validWords = [];
let secretWord = "";
let gameOver = false;

guessBtn.disabled = true;
restartBtn.disabled = true;

// Load words
fetch("data/answer.json")
    .then(response => response.json())
    .then(data => {
        words = data;
        secretWord = words[Math.floor(Math.random() * words.length)];
        return fetch("data/validWords.json");
    })
    .then(response => response.json())
    .then(data => {
        validWords = data;
        guessBtn.disabled = false;
        restartBtn.disabled = false;
    })
    .catch(error => console.error("Cannot load words:", error));


// Create game board
for (let i = 0; i < wordLength * maxAttempts; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    gameBoard.appendChild(cell);
}


// Guess button
guessBtn.addEventListener("click", function() {

    if (gameOver || currentRow >= maxAttempts) {
        return;
    }

    const guess = guessInput.value.toUpperCase().trim();

    // Check word length
    if (guess.length !== wordLength) {
        alert(translate("invalidLength"));
        return;
    }

    // Check valid word
    if (!validWords.includes(guess) && !words.includes(guess)) {
        alert(translate("invalidWord"));
        return;
    }

    const cells = gameBoard.querySelectorAll(".cell");
    const remainingLetters = secretWord.split("");

    // Check correct letters
    for (let i = 0; i < wordLength; i++) {
        const cellIndex = currentRow * wordLength + i;

        cells[cellIndex].textContent = guess[i];

        if (guess[i] === secretWord[i]) {
            cells[cellIndex].classList.add("correct");
            remainingLetters[i] = null;
        }
    }

    // Check remaining letters
    for (let i = 0; i < wordLength; i++) {
        const cellIndex = currentRow * wordLength + i;

        if (guess[i] === secretWord[i]) {
            continue;
        }

        const letterIndex = remainingLetters.indexOf(guess[i]);

        if (letterIndex !== -1) {
            cells[cellIndex].classList.add("semi-correct");
            remainingLetters[letterIndex] = null;
        } else {
            cells[cellIndex].classList.add("incorrect");
        }
    }

    currentRow++;
    guessInput.value = "";

    // Player wins
    if (guess === secretWord) {
        gameOver = true;
        let reward = rewards[currentRow - 1];

        // Strawberry power-up
        if (doubleReward) {
            reward *= 2;
        }

        doubleReward = false;
        changeCoins(reward);

        alert(
            translate("wordleWin").replace("{reward}", reward)
        );

    // Player loses
    } else if (currentRow >= maxAttempts) {
        gameOver = true;
        doubleReward = false;

        alert(
            translate("wordleLose").replace("{word}", secretWord)
        );
    }
});


// Submit guess using Enter
guessInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        guessBtn.click();
    }
});


// Restart game
restartBtn.addEventListener("click", function() {
    currentRow = 0;
    maxAttempts = 6;
    chocolateUsed = false;
    doubleReward = false;
    gameOver = false;

    // Remove extra row from Chocolate power-up
    while (gameBoard.children.length > wordLength * 6) {
        gameBoard.lastElementChild.remove();
    }

    secretWord = words[Math.floor(Math.random() * words.length)];
    guessInput.value = "";
    const cells = gameBoard.querySelectorAll(".cell");
    cells.forEach(function(cell) {
        cell.textContent = "";

        cell.classList.remove(
            "correct",
            "semi-correct",
            "incorrect"
        );
    });
});


// CHOCOLATE POWER-UP
// Adds one extra attempt
function activateChocolate() {
    if (gameOver || guessBtn.disabled) return false;
    if (chocolateUsed) return false;
    if (!useItem("Chocolate")) return false;
    chocolateUsed = true;
    maxAttempts++;

    // Create an additional row
    for (let i = 0; i < wordLength; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        gameBoard.appendChild(cell);
    }

    return true;
}


// STRAWBERRY POWER-UP
// Doubles coin rewards for one game
function activateStrawberry() {
    if (gameOver || guessBtn.disabled) return false;
    if (doubleReward) return false;
    if (!useItem("Strawberry")) return false;
    doubleReward = true;
    return true;
}
