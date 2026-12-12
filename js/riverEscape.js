
const startPauseBtn = document.getElementById("startPauseBtn");
const restartBtn = document.getElementById("restartBtn");
const pauseBtn = document.getElementById("pauseBtn");
const gameOverlay = document.getElementById("gameOverlay");
const overlayTitle = document.getElementById("overlayTitle");
const overlayMessage = document.getElementById("overlayMessage");
const gameControls = document.getElementById("gameControls");
const movementControls = document.getElementById("movementControls");
const finalScore = document.getElementById("finalScore");
const highScore = document.getElementById("highScore");

let character;
let obstacles = [];
let score = 0;
let gameStarted = false;
let isPaused = false;
let gameOver = false;
let highestScore = getHighScore();

let extraLives = 0;
let doubleReward = false;
let invincibleUntil = 0;

// START GAME
function startGame() {
    character = new component(80, 40, null, 10, 120, "seal");
    obstacles = [];
    score = new component("30px", "Consolas", "black", 280, 40, "text");

    gameStarted = true;
    isPaused = false;
    gameOver = false;
    gameOverlay.hidden = true;
    gameControls.hidden = false;
    movementControls.hidden = false;

    extraLives = 0;
    doubleReward = false;
    invincibleUntil = 0;

    myGameArea.start();
}


// GAME AREA
var myGameArea = {
    canvas: document.createElement("canvas"),

    init: function() {
        this.canvas.width = 800;
        this.canvas.height = 450;
        this.context = this.canvas.getContext("2d");
        document.getElementById("game-container").appendChild(this.canvas);
        this.frameNo = 0;
    },

    start: function() {
        this.clear();
        this.frameNo = 0;
        this.interval = setInterval(updateGameArea, 20);
    },

    clear: function() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    },

    stop: function() {
        clearInterval(this.interval);
    }
};


// GAME COMPONENTS
function component(width, height, color, x, y, type) {
    this.type = type;
    this.width = width;
    this.height = height;
    this.speedX = 0;
    this.speedY = 0;
    this.x = x;
    this.y = y;

    this.update = function() {
        const ctx = myGameArea.context;

        if (type === "seal") {
            drawSeal(ctx, this.x, this.y, this.width, this.height,
                this.speedX !== 0 || this.speedY !== 0);
        } else if (type === "text") {
            ctx.font = this.width + " " + this.height;
            ctx.fillStyle = color;
            ctx.fillText(this.text, this.x, this.y);
        } else {
            ctx.fillStyle = color;
            ctx.fillRect(this.x, this.y, this.width, this.height);
        }
    };

    this.newPos = function() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.type === "seal") {
            this.x = Math.max(0, Math.min(this.x, myGameArea.canvas.width - this.width));
            this.y = Math.max(0, Math.min(this.y, myGameArea.canvas.height - this.height));
        }
    };

    this.crashWith = function(otherobj) {
        var myleft = this.x;
        var myright = this.x + this.width;
        var mytop = this.y;
        var mybottom = this.y + this.height;
        var otherleft = otherobj.x;
        var otherright = otherobj.x + otherobj.width;
        var othertop = otherobj.y;
        var otherbottom = otherobj.y + otherobj.height;
        var crash = true;

        if (mybottom < othertop || mytop > otherbottom ||
            myright < otherleft || myleft > otherright) {
            crash = false;
        }

        return crash;
    };
}


// UPDATE HIGH SCORE DISPLAY
function updateHighScoreDisplay() {
    highScore.removeAttribute("data-i18n");
    highScore.innerHTML = `<span data-i18n="highscore">${translate("highscore")}</span> ${highestScore}`;
}


// UPDATE GAME AREA
function updateGameArea() {
    var x, height, gap;
    var minHeight, maxHeight, minGap, maxGap;

    // Check collisions
    for (let i = 0; i < obstacles.length; i++) {
        if (character.crashWith(obstacles[i]) &&
            Date.now() >= invincibleUntil) {

            // Vanilla power-up
            if (extraLives > 0) {
                extraLives--;
                invincibleUntil = Date.now() + 2000;
                continue;
            }

            myGameArea.stop();
            gameOver = true;

            // Calculate coin reward
            let reward = Math.floor(myGameArea.frameNo / 10);

            // Strawberry power-up
            if (doubleReward) {
                reward *= 2;
            }

            changeCoins(reward);
            doubleReward = false;

            // Save high score
            if (myGameArea.frameNo > highestScore) {
                highestScore = myGameArea.frameNo;
                saveHighScore(highestScore);
            }

            updateHighScoreDisplay();

            // Game over overlay
            gameOverlay.hidden = false;
            overlayTitle.dataset.i18n = "gameOver";
            overlayTitle.textContent = translate("gameOver");
            overlayMessage.hidden = true;
            finalScore.hidden = false;
            finalScore.removeAttribute("data-i18n");

            finalScore.innerHTML = `
                <span data-i18n="finalScore">${translate("finalScore")}</span> ${myGameArea.frameNo}
                <br>
                <span data-i18n="coinsEarned">${translate("coinsEarned")}</span> ${reward}
            `;

            startPauseBtn.dataset.i18n = "playAgain";
            startPauseBtn.textContent = translate("playAgain");
            gameControls.hidden = true;
            movementControls.hidden = true;

            return;
        }
    }

    myGameArea.clear();
    myGameArea.frameNo += 1;

    // Generate obstacles
    if (myGameArea.frameNo === 1 || everyinterval(250)) {
        x = myGameArea.canvas.width;
        minHeight = 20;
        maxHeight = 300;
        height = Math.floor(Math.random() * (maxHeight - minHeight + 1) + minHeight);

        minGap = 60;
        maxGap = Math.min(300, myGameArea.canvas.height - height - 20);
        gap = Math.floor(Math.random() * (maxGap - minGap + 1) + minGap);

        obstacles.push(new component(50, height, "#74442d", x, 0));
        obstacles.push(new component(50, myGameArea.canvas.height - height - gap,
            "#74442d", x, height + gap));
    }

    // Remove obstacles outside canvas
    obstacles = obstacles.filter(obstacle => obstacle.x + obstacle.width > 0);

    // Move obstacles
    for (let i = 0; i < obstacles.length; i++) {
        obstacles[i].x -= 1;
        obstacles[i].update();
    }

    // Update score
    score.text = translate("score") + " " + myGameArea.frameNo;
    score.update();
    character.newPos();
    character.update();
}

function everyinterval(n) {
    return (myGameArea.frameNo / n) % 1 === 0;
}


// MOVEMENT CONTROLS
function moveup() {
    character.speedY = -3;
}

function movedown() {
    character.speedY = 3;
}

function moveright() {
    character.speedX = 3;
}

function moveleft() {
    character.speedX = -3;
}

function stopMove() {
    character.speedX = 0;
    character.speedY = 0;
}


// KEYBOARD CONTROLS
document.addEventListener("keydown", function(event) {
    if (!gameStarted || isPaused || gameOver) {
        return;
    }

    if (["ArrowUp", "ArrowDown", "ArrowRight", "ArrowLeft"].includes(event.key)) {
        event.preventDefault();
    }

    if (event.key === "ArrowUp") {
        moveup();
    } else if (event.key === "ArrowDown") {
        movedown();
    } else if (event.key === "ArrowRight") {
        moveright();
    } else if (event.key === "ArrowLeft") {
        moveleft();
    }
});

document.addEventListener("keyup", function(event) {
    if (!gameStarted || isPaused || gameOver) {
        return;
    }

    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
        character.speedY = 0;
    } else if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        character.speedX = 0;
    }
});


// START AND RESUME BUTTON
startPauseBtn.addEventListener("click", function() {
    if (!gameStarted || gameOver) {
        startGame();
    } else if (isPaused) {
        myGameArea.interval = setInterval(updateGameArea, 20);
        isPaused = false;
        gameOverlay.hidden = true;
        movementControls.hidden = false;
    }
});


// PAUSE GAME
function pauseGame() {
    if (!gameStarted || isPaused || gameOver) {
        return;
    }

    myGameArea.stop();
    isPaused = true;
    stopMove();

    gameOverlay.hidden = false;
    overlayTitle.dataset.i18n = "gamePaused";
    overlayTitle.textContent = translate("gamePaused");
    overlayMessage.hidden = true;
    finalScore.hidden = true;
    startPauseBtn.dataset.i18n = "resume";
    startPauseBtn.textContent = translate("resume");
    movementControls.hidden = true;
}

// PAUSE BUTTON
pauseBtn.addEventListener("click", pauseGame);

// RESTART BUTTON
restartBtn.addEventListener("click", function() {
    myGameArea.stop();
    startGame();
});


// VANILLA POWER-UP
// Adds one extra life
function activateVanilla() {
    if (!gameStarted || gameOver) return false;
    if (extraLives > 0) return false;
    if (!useItem("Vanilla")) return false;

    extraLives++;
    return true;
}


// STRAWBERRY POWER-UP
// Doubles coin rewards
function activateStrawberry() {
    if (!gameStarted || gameOver) return false;
    if (doubleReward) return false;
    if (!useItem("Strawberry")) return false;

    doubleReward = true;
    return true;
}


// INITIALIZE GAME
myGameArea.init();
character = new component(80, 40, null, 10, 120, "seal");
character.update();
updateHighScoreDisplay();
