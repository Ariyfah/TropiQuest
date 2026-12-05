function getHighScore(){
    return Number(localStorage.getItem("riverHighScore")) || 0;
}

function saveHighScore(score){
    localStorage.setItem("riverHighScore", score);
}