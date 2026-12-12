// HIGH SCORE SYSTEM
function getHighScore() {
    const account = getCurrentAccount();

    if (account) {
        return Number(account.riverHighScore) || 0;
    }

    return Number(sessionStorage.getItem("tropiquestGuestHighScore")) || 0;
}

function saveHighScore(score) {
    const account = getCurrentAccount();

    if (account) {
        updateCurrentAccount("riverHighScore", score);
    } else {
        sessionStorage.setItem("tropiquestGuestHighScore", score);
    }
}