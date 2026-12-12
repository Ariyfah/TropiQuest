
console.log("WELCOME TO TROPIQUEST!!!");

// INITIAL SERVER DATA
const STARTING_COINS = 500;

async function initializeDefaultAccounts() {
    try {
        const response = await fetch("/api/default-accounts");
        if (!response.ok) throw new Error("Cannot load default accounts");

        const defaultAccounts = await response.json();
        const accounts = JSON.parse(localStorage.getItem("tropiquestAccounts")) || [];

        defaultAccounts.forEach(defaultAccount => {
            const exists = accounts.some(account =>
                account.username.toLowerCase() === defaultAccount.username.toLowerCase()
            );

            if (!exists) {
                accounts.push(defaultAccount);
            }
        });

        localStorage.setItem("tropiquestAccounts", JSON.stringify(accounts));
        updateCoinDisplay();
    } catch (error) {
        console.warn("Default accounts could not be loaded:", error);
    }
}

const accountsReady = initializeDefaultAccounts();

// START SCREEN BUTTONS
const loginBtn = document.getElementById("LogInbtn");
const signupBtn = document.getElementById("SignUpbtn");

if (loginBtn) {
    loginBtn.addEventListener("click", function() {
        window.location.href = "login.html";
    });
}

if (signupBtn) {
    signupBtn.addEventListener("click", function() {
        window.location.href = "signup.html";
    });
}

// SIGNUP FUNCTION
const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", async function(event) {
        event.preventDefault();
        await accountsReady;

        const username = document.getElementById("signupUsername").value.trim();
        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const message = document.getElementById("signupMessage");

        if (password !== confirmPassword) {
            message.dataset.i18n = "passwordMismatch";
            message.textContent = translate("passwordMismatch");
            message.style.color = "red";
            return;
        }

        const accounts = JSON.parse(localStorage.getItem("tropiquestAccounts")) || [];

        const existingUser = accounts.find(account =>
            account.username.toLowerCase() === username.toLowerCase()
        );

        if (existingUser) {
            message.dataset.i18n = "userExists";
            message.textContent = translate("userExists");
            message.style.color = "red";
            return;
        }

        const newAccount = {
            username: username,
            password: password,
            coins: STARTING_COINS,
            inventory: {},
            decorations: [],
            riverHighScore: 0
        };

        accounts.push(newAccount);
        localStorage.setItem("tropiquestAccounts", JSON.stringify(accounts));

        message.dataset.i18n = "accountCreated";
        message.textContent = translate("accountCreated");
        message.style.color = "green";

        setTimeout(function() {
            window.location.href = "login.html";
        }, 1500);
    });
}

// LOGIN FUNCTION
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function(event) {
        event.preventDefault();
        await accountsReady;

        const username = document.getElementById("loginUsername").value.trim();
        const password = document.getElementById("loginPassword").value;
        const message = document.getElementById("loginMessage");

        const accounts = JSON.parse(localStorage.getItem("tropiquestAccounts")) || [];

        const currentUser = accounts.find(account =>
            account.username.toLowerCase() === username.toLowerCase()
            && account.password === password
        );

        if (currentUser) {
            localStorage.setItem("tropiquestCurrentUser", currentUser.username);

            message.dataset.i18n = "loginSuccess";
            message.textContent = translate("loginSuccess");
            message.style.color = "green";

            setTimeout(function() {
                window.location.href = "island.html";
            }, 1000);
        } else {
            message.dataset.i18n = "incorrectLogin";
            message.textContent = translate("incorrectLogin");
            message.style.color = "red";
        }
    });
}

// CURRENT ACCOUNT
function getCurrentAccount() {
    const username = localStorage.getItem("tropiquestCurrentUser");
    const accounts = JSON.parse(localStorage.getItem("tropiquestAccounts")) || [];

    return accounts.find(account => account.username === username);
}

function updateCurrentAccount(property, value) {
    const username = localStorage.getItem("tropiquestCurrentUser");
    const accounts = JSON.parse(localStorage.getItem("tropiquestAccounts")) || [];
    const account = accounts.find(user => user.username === username);

    if (account) {
        account[property] = value;
        localStorage.setItem("tropiquestAccounts", JSON.stringify(accounts));
    }
}

// GUEST SESSION
function playAsGuest() {
    localStorage.removeItem("tropiquestCurrentUser");
    sessionStorage.setItem("tropiquestGuestCoins", STARTING_COINS);
    sessionStorage.setItem("tropiquestGuestInventory", "{}");
    sessionStorage.setItem("tropiquestGuestDecorations", "[]");
    sessionStorage.setItem("tropiquestGuestHighScore", "0");
    window.location.href = "island.html";
}

// TROPIQUEST COIN SYSTEM
function getCoins() {
    const username = localStorage.getItem("tropiquestCurrentUser");

    if (!username) {
        return Number(sessionStorage.getItem("tropiquestGuestCoins") ?? STARTING_COINS);
    }

    const account = getCurrentAccount();
    return account?.coins ?? STARTING_COINS;
}

function saveCoins(amount) {
    const username = localStorage.getItem("tropiquestCurrentUser");

    if (!username) {
        sessionStorage.setItem("tropiquestGuestCoins", amount);
    } else {
        updateCurrentAccount("coins", amount);
    }

    updateCoinDisplay();
}

function updateCoinDisplay() {
    document.querySelectorAll(".coin-amount").forEach(element => {
        element.textContent = getCoins();
    });
}

function changeCoins(amount) {
    const newBalance = getCoins() + amount;

    if (newBalance < 0) {
        return false;
    }

    saveCoins(newBalance);
    return true;
}

updateCoinDisplay();

// MAIN ISLAND SHOP PANEL
const openShop = document.getElementById("openShop");
const closeShop = document.getElementById("closeShop");
const shopPanel = document.getElementById("shopPanel");

if (openShop && closeShop && shopPanel) {
    openShop.addEventListener("click", function() {
        shopPanel.hidden = false;
        openShop.hidden = true;
    });

    closeShop.addEventListener("click", function() {
        shopPanel.hidden = true;
        openShop.hidden = false;
    });
}

// TROPIQUEST INVENTORY
function getInventory() {
    const username = localStorage.getItem("tropiquestCurrentUser");

    if (!username) {
        return JSON.parse(sessionStorage.getItem("tropiquestGuestInventory")) || {};
    }

    return getCurrentAccount()?.inventory || {};
}

function saveInventory(inventory) {
    const username = localStorage.getItem("tropiquestCurrentUser");

    if (!username) {
        sessionStorage.setItem("tropiquestGuestInventory", JSON.stringify(inventory));
    } else {
        updateCurrentAccount("inventory", inventory);
    }
}

function addItem(item) {
    const inventory = getInventory();
    inventory[item] = (inventory[item] || 0) + 1;
    saveInventory(inventory);
}

function getItemQuantity(item) {
    return getInventory()[item] || 0;
}

function useItem(item) {
    const inventory = getInventory();

    if (!inventory[item] || inventory[item] <= 0) {
        return false;
    }

    inventory[item]--;

    if (inventory[item] === 0) {
        delete inventory[item];
    }

    saveInventory(inventory);
    return true;
}

// ISLAND DECORATION STORAGE
function getDecorations() {
    const username = localStorage.getItem("tropiquestCurrentUser");

    if (!username) {
        return JSON.parse(sessionStorage.getItem("tropiquestGuestDecorations")) || [];
    }

    return getCurrentAccount()?.decorations || [];
}

function saveDecorations(decorations) {
    const username = localStorage.getItem("tropiquestCurrentUser");

    if (!username) {
        sessionStorage.setItem("tropiquestGuestDecorations", JSON.stringify(decorations));
    } else {
        updateCurrentAccount("decorations", decorations);
    }
}
