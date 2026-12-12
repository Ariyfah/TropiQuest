
const canvas = document.getElementById("spellingCanvas");
const ctx = canvas.getContext("2d");
const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const restartBtn = document.getElementById("restartBtn");
const submitBtn = document.getElementById("submitBtn");
const answerForm = document.getElementById("answerForm");
const answerInput = document.getElementById("answerInput");
const currentWord = document.getElementById("currentWord");
const timeLeft = document.getElementById("timeLeft");
const timerProgress = document.getElementById("timerProgress");
const wordDifficulty = document.getElementById("wordDifficulty");
const wordCategory = document.getElementById("wordCategory");
const gameOverlay = document.getElementById("gameOverlay");
const questionPopup = document.getElementById("questionPopup");
const gameControls = document.getElementById("gameControls");
const overlayTitle = document.getElementById("overlayTitle");
const overlayMessage = document.getElementById("overlayMessage");
const finalScore = document.getElementById("finalScore");
const coinsEarned = document.getElementById("coinsEarned");
const scoreDisplay = document.getElementById("score");
const highScoreDisplay = document.getElementById("highScore");
const roundDisplay = document.getElementById("roundNumber");
const enableDistractions = document.getElementById("enableDistractions");
const distractionMessage = document.getElementById("distractionMessage");
const distortedAnswer = document.getElementById("distortedAnswer");
const answerFeedback = document.getElementById("answerFeedback");
const frozenStatus = document.getElementById("frozenStatus");
const frozenRoundsDisplay = document.getElementById("frozenRounds");


// GAME VARIABLES

let towerHeight = 0;
let waterHeight = 0;
let frozenRounds = 0;
let currentRound = 0;
let score = 0;

let words = [];
let remainingWords = [];
let spellingWord;
let selectedDifficulty;
let distractionsEnabled = false;
let currentDistraction = "none";

let remainingTime = 15000;
let deadline = 0;
let timerInterval;
let nextRoundTimeout;

let gameState = "menu";
let roundAnswered = false;
let doubleReward = false;

// Design variables
const blockHeight = 12;
const blockWidth = 85;
const groundY = canvas.height - 65;

let cameraY = 0;
let animationTime = 0;


// LOAD WORD BANK

fetch("data/spellingWords.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Cannot load word bank");
        }

        return response.json();
    })
    .then(data => {
        words = data;
    })
    .catch(error => {
        console.error("Cannot load words:", error);
    });


// CANVAS DESIGN

function drawBackground() {
    const sky = ctx.createLinearGradient(
        0, 0, 0, canvas.height
    );

    sky.addColorStop(0, "#83cdeb");
    sky.addColorStop(1, "#e3f5ed");

    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Sun
    ctx.fillStyle = "#ffe49a";
    ctx.beginPath();
    ctx.arc(880, 75, 42, 0, Math.PI * 2);
    ctx.fill();

    // Clouds
    drawCloud(120, 80);
    drawCloud(370, 130);
    drawCloud(680, 65);
}

function drawCloud(x, y) {
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";

    ctx.beginPath();
    ctx.arc(x, y, 25, 0, Math.PI * 2);
    ctx.arc(x + 30, y - 12, 32, 0, Math.PI * 2);
    ctx.arc(x + 65, y, 25, 0, Math.PI * 2);
    ctx.fill();
}

function drawGrass() {
    ctx.fillStyle = "#99734e";
    ctx.fillRect(0, groundY, canvas.width, 65);

    ctx.fillStyle = "#79b85c";
    ctx.fillRect(0, groundY, canvas.width, 18);

    ctx.fillStyle = "#99d374";
    ctx.fillRect(0, groundY, canvas.width, 7);
}

function drawFlower(x, y, color) {
    // Stem
    ctx.strokeStyle = "#438347";
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - 20);
    ctx.stroke();

    // Petals
    ctx.fillStyle = color;

    for (let i = 0; i < 5; i++) {
        const angle = i * Math.PI * 2 / 5;

        ctx.beginPath();
        ctx.arc(
            x + Math.cos(angle) * 6,
            y - 20 + Math.sin(angle) * 6,
            5, 0, Math.PI * 2
        );
        ctx.fill();
    }

    // Flower centre
    ctx.fillStyle = "#ffd65c";
    ctx.beginPath();
    ctx.arc(x, y - 20, 4, 0, Math.PI * 2);
    ctx.fill();
}

function drawFlowers() {
    const colors = [
        "#f6a6bd",
        "#ffffff",
        "#c4a2ed",
        "#ffb477"
    ];

    for (let i = 0; i < 24; i++) {
        const x = 20 + i * 42;

        drawFlower(
            x,
            groundY + 5,
            colors[i % colors.length]
        );
    }
}

function drawBee(x, y) {
    ctx.save();
    ctx.translate(x, y);

    // Wings
    ctx.fillStyle = "rgba(255, 255, 255, 0.85)";

    ctx.beginPath();
    ctx.ellipse(-5, -10, 7, 10, -0.5, 0, Math.PI * 2);
    ctx.ellipse(5, -10, 7, 10, 0.5, 0, Math.PI * 2);
    ctx.fill();

    // Body
    ctx.fillStyle = "#ffd34d";
    ctx.beginPath();
    ctx.ellipse(0, 0, 13, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Stripes
    ctx.fillStyle = "#493b29";
    ctx.fillRect(-5, -7, 4, 14);
    ctx.fillRect(3, -7, 4, 14);

    // Eye
    ctx.beginPath();
    ctx.arc(9, -2, 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

function drawBees() {
    for (let i = 0; i < 5; i++) {
        const x = 100 + i * 195
            + Math.sin(animationTime + i) * 45;

        const y = 180 + (i % 3) * 70
            + Math.cos(animationTime * 2 + i) * 20;

        drawBee(x, y);
    }
}

function drawTower() {
    const x = (canvas.width - blockWidth) / 2;

    for (let i = 0; i < towerHeight; i++) {
        const y = groundY - (i + 1) * blockHeight;

        ctx.fillStyle = i % 2 === 0
            ? "#d6b38a"
            : "#c69b70";

        ctx.fillRect(x, y, blockWidth, blockHeight);

        ctx.strokeStyle = "#98704c";
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, blockWidth, blockHeight);

        ctx.fillStyle = "#e9cba6";
        ctx.fillRect(x + 2, y + 2, blockWidth - 4, 2);
    }
}

// Bear character
function drawPlayer() {
    const x = canvas.width / 2;
    const y = groundY - towerHeight * blockHeight;

    ctx.save();
    ctx.translate(x, y);

    function ellipse(x, y, rx, ry, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    // Shadow
    ellipse(0, 0, 23, 4, "rgba(0, 0, 0, 0.15)");

    // Feet
    ellipse(-12, -6, 10, 7, "#805331");
    ellipse(12, -6, 10, 7, "#805331");

    // Body
    ellipse(0, -23, 22, 25, "#a87549");

    // Belly
    ellipse(0, -21, 14, 17, "#e6c39b");

    // Arms
    ellipse(-22, -27, 8, 15, "#95643d");
    ellipse(22, -27, 8, 15, "#95643d");

    // Ears
    ellipse(-19, -65, 11, 11, "#95643d");
    ellipse(19, -65, 11, 11, "#95643d");

    // Inner ears
    ellipse(-19, -65, 6, 6, "#dfb58c");
    ellipse(19, -65, 6, 6, "#dfb58c");

    // Head
    ellipse(0, -48, 27, 24, "#a87549");

    // Muzzle
    ellipse(0, -40, 15, 11, "#efd4b0");

    // Eyes
    ellipse(-10, -52, 3, 4, "#33251d");
    ellipse(10, -52, 3, 4, "#33251d");

    // Nose
    ellipse(0, -43, 5, 3.5, "#493025");

    // Cheeks
    ellipse(-17, -43, 5, 3, "#d99582");
    ellipse(17, -43, 5, 3, "#d99582");

    // Mouth
    ctx.strokeStyle = "#493025";
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.moveTo(0, -40);
    ctx.lineTo(0, -36);
    ctx.quadraticCurveTo(-4, -32, -7, -36);

    ctx.moveTo(0, -36);
    ctx.quadraticCurveTo(4, -32, 7, -36);
    ctx.stroke();

    ctx.restore();
}

function drawWater() {
    if (waterHeight <= 0) return;

    const y = groundY - waterHeight * blockHeight;

    ctx.fillStyle = frozenRounds > 0
        ? "rgba(170, 230, 250, 0.90)"
        : "rgba(45, 157, 210, 0.80)";

    ctx.beginPath();
    ctx.moveTo(0, y);

    for (let x = 0; x <= canvas.width; x += 5) {
        const wave = frozenRounds > 0
            ? 0
            : Math.sin(x * 0.025 + animationTime * 3) * 4;

        ctx.lineTo(x, y + wave);
    }

    ctx.lineTo(canvas.width, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.closePath();
    ctx.fill();

    // Water reflections
    ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
    ctx.lineWidth = 3;

    for (let i = 0; i < 12; i++) {
        const x = i * 95;
        const lineY = y + 25 + (i % 3) * 18;

        ctx.beginPath();
        ctx.moveTo(x, lineY);
        ctx.lineTo(x + 45, lineY);
        ctx.stroke();
    }
}

function renderGame() {
    if (gameState !== "paused") {
        animationTime += 0.025;

        const targetCameraY = Math.max(
            0,
            towerHeight * blockHeight - 300
        );

        cameraY += (targetCameraY - cameraY) * 0.06;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawBackground();
    drawBees();

    ctx.save();
    ctx.translate(0, cameraY);

    drawGrass();
    drawFlowers();
    drawTower();
    drawPlayer();
    drawWater();

    ctx.restore();

    requestAnimationFrame(renderGame);
}

// HIGH SCORE

function getHighScoreKey() {
    const username = localStorage.getItem(
        "tropiquestCurrentUser"
    );

    return "spellingBeeHighScore_" + (username || "guest");
}

function getSpellingHighScore() {
    const storage = localStorage.getItem("tropiquestCurrentUser") ? localStorage : sessionStorage;
    return Number(storage.getItem(getHighScoreKey())) || 0;
}

function saveSpellingHighScore() {
    const storage = localStorage.getItem(
        "tropiquestCurrentUser"
    ) ? localStorage : sessionStorage;

    if (score > getSpellingHighScore()) {
        storage.setItem(getHighScoreKey(), score);
    }

    highScoreDisplay.textContent = getSpellingHighScore();
}


// START GAME

function startGame(difficulty) {
    if (words.length === 0) {
        alert(translate("wordLoadError"));
        return;
    }

    const pool = difficulty === "random"
        ? words
        : words.filter(item => item.difficulty === difficulty);

    if (pool.length === 0) {
        alert(translate("wordLoadError"));
        return;
    }

    clearInterval(timerInterval);
    clearTimeout(nextRoundTimeout);

    selectedDifficulty = difficulty;
    distractionsEnabled = enableDistractions.checked;
    remainingWords = [...pool];

    towerHeight = 0;
    waterHeight = 0;
    frozenRounds = 0;
    currentRound = 1;
    score = 0;
    cameraY = 0;

    doubleReward = false;
    gameState = "playing";

    gameOverlay.hidden = true;
    gameControls.hidden = false;
    pauseBtn.disabled = false;
    finalScore.hidden = true;
    coinsEarned.hidden = true;
    resumeBtn.hidden = true;

    updateHUD();
    nextQuestion();
}

function updateHUD() {
    scoreDisplay.textContent = score;
    roundDisplay.textContent = currentRound;

    frozenStatus.hidden = frozenRounds === 0;
    frozenRoundsDisplay.textContent = frozenRounds;
}

// QUESTION SELECTION

function nextQuestion() {
    if (gameState !== "playing") return;

    clearInterval(timerInterval);

    if (remainingWords.length === 0) {
        remainingWords = selectedDifficulty === "random"? [...words]: words.filter(item => item.difficulty === selectedDifficulty);
    }

    const randomIndex = Math.floor(
        Math.random() * remainingWords.length
    );

    spellingWord = remainingWords.splice(randomIndex, 1)[0];

    currentWord.textContent = spellingWord.word.toUpperCase();

    wordCategory.dataset.i18n = spellingWord.category;
    wordCategory.textContent = translate(spellingWord.category);

    wordDifficulty.dataset.i18n = spellingWord.difficulty;
    wordDifficulty.textContent = translate(spellingWord.difficulty);
    wordDifficulty.className = spellingWord.difficulty;

    answerInput.value = "";
    answerInput.disabled = false;
    submitBtn.disabled = false;

    answerFeedback.textContent = "";
    answerFeedback.classList.remove("correct", "wrong");

    roundAnswered = false;
    remainingTime = 15000;

    setupDistraction();

    questionPopup.hidden = false;
    answerInput.focus();

    startTimer();
}

// TIMER

function updateTimerDisplay() {
    timeLeft.textContent = Math.ceil(remainingTime / 1000);

    timerProgress.style.width =
        (remainingTime / 15000 * 100) + "%";

    if (remainingTime <= 5000) {
        timerProgress.style.background = "#d65c5c";
    } else if (remainingTime <= 10000) {
        timerProgress.style.background = "#e69b40";
    } else {
        timerProgress.style.background = "#65b575";
    }
}

function startTimer() {
    clearInterval(timerInterval);
    deadline = performance.now() + remainingTime;
    updateTimerDisplay();
    timerInterval = setInterval(function() {
        if (gameState !== "playing") return;
        remainingTime = Math.max(0,deadline - performance.now());
        updateTimerDisplay();
        if (remainingTime <= 0) {
            finishRound(false, true);
        }
    }, 50);
}

// ANSWER VALIDATION

answerForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if (gameState !== "playing" || roundAnswered) return;
    remainingTime = Math.max(0,deadline - performance.now());

    if (remainingTime <= 0) {
        finishRound(false, true);
        return;
    }

    const guess = answerInput.value.toUpperCase().trim();
    const correctWord = spellingWord.word.toUpperCase();
    if (guess === "") return;
    finishRound(guess === correctWord, false);
});

function calculateBlocks(seconds) {
    if (seconds <= 3) return 13;
    if (seconds <= 6) return 9;
    if (seconds <= 9) return 5;
    if (seconds <= 12) return 3;
    if (seconds <= 15) return 1;

    return 0;
}

// ROUND RESULT

function finishRound(correct, timeout) {
    if (roundAnswered || gameState !== "playing") return;
    roundAnswered = true;
    clearInterval(timerInterval);
    answerInput.disabled = true;
    submitBtn.disabled = true;
    updateTimerDisplay();
    const elapsedSeconds = (15000 - remainingTime) / 1000;
    let earnedBlocks = 0;

    if (correct) {
        earnedBlocks = calculateBlocks(elapsedSeconds);
        towerHeight += earnedBlocks;
        score += earnedBlocks;
        answerFeedback.textContent = translate("correctSpelling") + " +" + earnedBlocks;
        answerFeedback.classList.add("correct");
    } else {
        answerFeedback.textContent = timeout? translate("timeUp"): translate("wrongSpelling");
        answerFeedback.classList.add("wrong");
    }

    // Water progression
    if (frozenRounds > 0) {
        frozenRounds--;
    }else {
        waterHeight += currentRound + 2;
    }

    updateHUD();
    saveSpellingHighScore();

    gameState = "transition";
    pauseBtn.disabled = true;

    // Show answer feedback
    nextRoundTimeout = setTimeout(function() {
        questionPopup.hidden = true;

        nextRoundTimeout = setTimeout(function() {
            if (waterHeight > 0 && waterHeight >= towerHeight) {
                gameOver();
                return;
            }

            currentRound++;
            gameState = "playing";
            pauseBtn.disabled = false;
            updateHUD();
            nextQuestion();
        }, 700);
    }, 800);
}

// PAUSE, RESUME AND RESTART

function setOverlayText(element, key) {
    element.dataset.i18n = key;
    element.textContent = translate(key);
}

function pauseGame() {
    if (gameState !== "playing") return;
    remainingTime = Math.max(0,deadline - performance.now());

    if (remainingTime <= 0) {
        finishRound(false, true);
        return;
    }

    clearInterval(timerInterval);
    gameState = "paused";
    questionPopup.hidden = true;
    gameOverlay.hidden = false;
    resumeBtn.hidden = false;
    setOverlayText(overlayTitle, "gamePaused");
    setOverlayText(overlayMessage, "resumeInstruction");
}

function resumeGame() {
    if (gameState !== "paused") return;
    gameState = "playing";
    gameOverlay.hidden = true;
    questionPopup.hidden = false;
    resumeBtn.hidden = true;
    answerInput.focus();
    startTimer();
}

function restartGame() {
    clearInterval(timerInterval);
    clearTimeout(nextRoundTimeout);
    gameState = "menu";
    towerHeight = 0;
    waterHeight = 0;
    frozenRounds = 0;
    currentRound = 0;
    score = 0;
    cameraY = 0;
    doubleReward = false;
    roundAnswered = false;
    questionPopup.hidden = true;
    gameOverlay.hidden = false;
    gameControls.hidden = true;
    resumeBtn.hidden = true;
    finalScore.hidden = true;
    coinsEarned.hidden = true;
    pauseBtn.disabled = false;
    setOverlayText(overlayTitle, "spellingBeeGame");
    setOverlayText(overlayMessage, "spellingInstruction");

    updateHUD();
}

pauseBtn.addEventListener("click", pauseGame);
resumeBtn.addEventListener("click", resumeGame);
restartBtn.addEventListener("click", restartGame);

// DISTRACTIONS

function setupDistraction() {
    currentDistraction = "none";
    distractionMessage.hidden = true;
    distortedAnswer.hidden = true;
    answerInput.classList.remove("distorted-input");
    distortedAnswer.classList.remove("mirror");
    if (!distractionsEnabled) return;
    const chances = {
        easy: 0.10,
        medium: 0.25,
        hard: 0.50
    };

    const chance = chances[spellingWord.difficulty] || 0;
    if (Math.random() >= chance) return;
    const effects = [
        "letterSwap",
        "reverse",
        "mirror"
    ];

    currentDistraction = effects[Math.floor(Math.random() * effects.length)];

    const messages = {
        letterSwap: "letterSwapMessage",
        reverse: "reverseMessage",
        mirror: "mirrorMessage"
    };

    setOverlayText(distractionMessage,messages[currentDistraction]);
    distractionMessage.hidden = false;
    updateDistortedAnswer();
}

function updateDistortedAnswer() {
    if (currentDistraction === "none") return;
    const actualAnswer = answerInput.value;
    distortedAnswer.hidden = actualAnswer.length === 0;
    answerInput.classList.toggle("distorted-input",actualAnswer.length > 0);
    distortedAnswer.classList.remove("mirror");

    switch (currentDistraction) {
        case "letterSwap":
            distortedAnswer.textContent = actualAnswer.replace(/a/gi, letter => letter === "A" ? "E" : "e");
            break;

        case "reverse":
            distortedAnswer.textContent = actualAnswer.split("").reverse().join("");
            break;

        case "mirror":
            distortedAnswer.textContent = actualAnswer;
            distortedAnswer.classList.add("mirror");
            break;
    }
}

answerInput.addEventListener("input", updateDistortedAnswer);

// GAME OVER AND COIN REWARDS

function gameOver() {
    if (gameState === "over") return;
    gameState = "over";
    clearInterval(timerInterval);
    clearTimeout(nextRoundTimeout);
    questionPopup.hidden = true;
    gameOverlay.hidden = false;
    gameControls.hidden = true;
    resumeBtn.hidden = true;
    pauseBtn.disabled = false;

    let reward = Math.floor(score / 2);

    if (doubleReward) {
        reward *= 2;
    }

    changeCoins(reward);
    updateCoinDisplay();
    saveSpellingHighScore();

    setOverlayText(overlayTitle, "gameOver");
    setOverlayText(overlayMessage, "spellingGameOverMessage");

    finalScore.removeAttribute("data-i18n");
    coinsEarned.removeAttribute("data-i18n");

    finalScore.innerHTML = `<span data-i18n="finalScore">${translate("finalScore")}</span> ${score}`;
    coinsEarned.innerHTML = `<span data-i18n="coinsEarned">${translate("coinsEarned")}</span> ${reward}`;

    finalScore.hidden = false;
    coinsEarned.hidden = false;
    doubleReward = false;
}

// ICE CREAM POWER-UP

// Mint Chocolate: Freeze water for 3 rounds
function activateMintChocolate() {
    if (gameState !== "playing" && gameState !== "paused") {
        return false;
    }

    if (frozenRounds > 0) return false;
    if (!useItem("MintChoc")) return false;

    frozenRounds = 3;
    updateHUD();
    return true;
}


// Strawberry: Double coin rewards
function activateStrawberry() {
    if (gameState !== "playing" && gameState !== "paused") {
        return false;
    }

    if (doubleReward) return false;
    if (!useItem("Strawberry")) return false;

    doubleReward = true;
    return true;
}


highScoreDisplay.textContent = getSpellingHighScore();
updateHUD();
renderGame();