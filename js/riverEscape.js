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
// var sound;
//var backgroundMusic;

function startGame(){
    character = new component(80, 40,null,10,120,"seal");
    obstacles = [];
    score = new component("30px", "Consolas", "black", 280, 40,"text");
    //sound = new sound("sound/riverEscape.mp3");
    //backgroundMusic.play();
    myGameArea.start();
    gameStarted = true;
    isPaused = false;
    gameOver = false;
    gameOverlay.hidden = true;
    gameControls.hidden = false;
    movementControls.hidden = false;
}

var myGameArea = {
    canvas : document.createElement("canvas"),
    init : function() {
        this.canvas.width = 800;
        this.canvas.height = 450;
        this.context = this.canvas.getContext("2d");
        document.getElementById("game-container").appendChild(this.canvas);
        this.frameNo = 0;
    },
    start : function() {
        this.clear();
        this.frameNo = 0;
        this.interval = setInterval(updateGameArea, 20);
    },
    clear : function() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }, 
    stop : function() {
        clearInterval(this.interval);
    }
};

function component(width,height, color,x,y, type){
    this.type = type;
    this.width = width;
    this.height = height;
    this.speedX = 0;
    this.speedY = 0;
    this.x = x;
    this.y = y;
    this.update = function(){
        const ctx = myGameArea.context;
        if(type == "seal"){
            drawSeal(ctx, this.x, this.y, this.width, this.height, this.speedX !==0 || this.speedY !==0);
        }else if(type == "text"){
            ctx.font = this.width + " " + this.height;
            ctx.fillStyle = color;
            ctx.fillText(this.text, this.x, this.y);
        }
        else{
            ctx.fillStyle = color;
            ctx.fillRect(this.x,this.y,this.width,this.height);
        }
    }
    this.newPos = function(){
        this.x += this.speedX;
        this.y += this.speedY;

        if(this.type == "seal"){
            this.x =  Math.max(0, Math.min(this.x, myGameArea.canvas.width - this.width));
            this.y =  Math.max(0, Math.min(this.y, myGameArea.canvas.height - this.height));
        }
    }
    this.crashWith = function(otherobj){
        var myleft = this.x;
        var myright = this.x + (this.width);
        var mytop = this.y;
        var mybottom = this.y + (this.height);
        var otherleft = otherobj.x;
        var otherright = otherobj.x + (otherobj.width);
        var othertop = otherobj.y;
        var otherbottom = otherobj.y + (otherobj.height);
        var crash = true;
        if (mybottom < othertop || mytop > otherbottom || myright < otherleft || myleft > otherright) {
            crash = false;
        }
        return crash;
    }
}

function updateGameArea(){
    var x, height, gap, minHeight, maxHeight, minGap, maxGap;
    for (let i = 0; i < obstacles.length; i += 1){
        if(character.crashWith(obstacles[i])){
            myGameArea.stop();
            gameOver = true;
            if(myGameArea.frameNo > highestScore){
                highestScore = myGameArea.frameNo;
                saveHighScore(highestScore);
            }

            highScore.textContent = "High Score: " + highestScore;

            gameOverlay.hidden = false;
            overlayTitle.textContent = "Game Over!";
            overlayMessage.hidden = true;
            finalScore.hidden = false;
            finalScore.textContent = "Final Score: " + myGameArea.frameNo;
            startPauseBtn.textContent = "Play Again";

            gameControls.hidden = true;
            movementControls.hidden = true;
            return;
        }
    }
    myGameArea.clear();
    myGameArea.frameNo += 1;
    if (myGameArea.frameNo == 1 || everyinterval(250)){
        x = myGameArea.canvas.width;
        minHeight = 20;
        maxHeight = 300;
        height = Math.floor(Math.random()*(maxHeight-minHeight+1)+minHeight);
        minGap = 60;
        maxGap = Math.min(300, myGameArea.canvas.height - height - 20);
        gap = Math.floor(Math.random()*(maxGap-minGap+1)+minGap);
        obstacles.push(new component(50, height, "#74442d", x, 0));
        obstacles.push(new component(50, myGameArea.canvas.height - height - gap, "#74442d", x, height + gap));
    }
    obstacles = obstacles.filter(obstacle => obstacle.x + obstacle.width > 0);
    for (let i = 0; i < obstacles.length; i += 1){
        obstacles[i].x += -1;
        obstacles[i].update();
    }
    score.text = "SCORE: " + myGameArea.frameNo;
    score.update();
    character.newPos();
    character.update();
}

function everyinterval(n){
    if ((myGameArea.frameNo / n) % 1 == 0){
        return true;
    }
    return false;
}

function moveup(){
    character.speedY = -3;
}
function movedown(){
    character.speedY = 3;
}
function moveright(){
    character.speedX = 3;
}
function moveleft(){
    character.speedX = -3;
}

document.addEventListener("keydown", function(event){
    if(!gameStarted || isPaused || gameOver){
        return;
    }
    if(["ArrowUp", "ArrowDown", "ArrowRight", "ArrowLeft"].includes(event.key)){
        event.preventDefault();
    }
    if(event.key === "ArrowUp"){
        moveup();
    } else if(event.key === "ArrowDown"){
        movedown();
    } else if(event.key === "ArrowRight"){
        moveright();
    } else if(event.key === "ArrowLeft"){
        moveleft();
    }
});

document.addEventListener("keyup", function(event){
    if(!gameStarted || isPaused || gameOver){
        return;
    }
    if(event.key === "ArrowUp" || event.key === "ArrowDown"){
        character.speedY = 0;
    } else if(event.key === "ArrowRight" || event.key === "ArrowLeft"){
        character.speedX = 0;
    }
});

/*
function sound(src){
    this.sound = document.createElement("audio");
    this.sound.src = src;
    this.sound.setAttribute("preload", "auto");
    this.sound.setAttribute("controls", "none");
    this.sound.style.display = "none";
    document.body.appendChild(this.sound);
    this.play = function(){
        this.sound.play();
    }   
    this.stop = function(){
        this.sound.pause();
    }
}*/

startPauseBtn.addEventListener("click", function(){
    if(!gameStarted || gameOver){
        startGame();
    } else if(isPaused){
        myGameArea.interval = setInterval(updateGameArea, 20);
        isPaused = false;
        gameOverlay.hidden = true;
        movementControls.hidden = false;
    }
});

pauseBtn.addEventListener("click", function(){
    if(isPaused || gameOver) return;

    myGameArea.stop();
    isPaused = true;
    stopMove();

    gameOverlay.hidden = false;
    overlayTitle.textContent = "Paused";
    overlayMessage.hidden = true;
    finalScore.hidden = true;
    startPauseBtn.textContent = "Resume";
    movementControls.hidden = true;
});

restartBtn.addEventListener("click", function() {
    myGameArea.stop();
    startGame();
});

myGameArea.init();

character = new component(80, 40, null, 10, 120, "seal");
character.update();

function stopMove(){
    character.speedX = 0;
    character.speedY = 0;
}
highestScore.textContent = "High Score: " + highestScore;