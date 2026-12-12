
/* TROPIQUEST BACKPACK */

// Create backpack popup
document.body.insertAdjacentHTML("beforeend", `
    <dialog id="backpackPopup" class="backpack-popup">

        <div class="backpack-header">
            <h2 data-i18n="backpackTitle">🎒 My Backpack</h2>
            <button id="closeBackpack" aria-label="Close">✕</button>
        </div>

        <div id="backpackItems" class="backpack-items">
        </div>

    </dialog>
`);

const backpackPopup = document.getElementById("backpackPopup");
const openBackpack = document.getElementById("openBackpack");
const closeBackpack = document.getElementById("closeBackpack");
const backpackItems = document.getElementById("backpackItems");

// Item information
const itemDetails = {
    Vanilla: {
        emoji: "🍦",
        name: "vanillaName",
        effect: "vanillaEffect"
    },

    Chocolate: {
        emoji: "🍫",
        name: "chocoName",
        effect: "chocoEffect"
    },

    Strawberry: {
        emoji: "🍓",
        name: "strawberryName",
        effect: "strawberryEffect"
    },

    MintChoc: {
        emoji: "🌿🍫",
        name: "mintchocName",
        effect: "mintchocEffect"
    }
};


// GET POWER-UP FUNCTION
function getPowerUpAction(item) {
    switch (item) {
        case "Vanilla":
            return typeof activateVanilla === "function" ? activateVanilla : null;

        case "Chocolate":
            return typeof activateChocolate === "function" ? activateChocolate : null;

        case "Strawberry":
            return typeof activateStrawberry === "function" ? activateStrawberry : null;

        case "MintChoc":
            return typeof activateMintChocolate === "function" ? activateMintChocolate : null;

        default:
            return null;
    }
}


// DISPLAY INVENTORY
function displayBackpack() {
    const inventory = getInventory();

    backpackItems.innerHTML = "";

    // Check empty inventory
    if (Object.keys(inventory).length === 0) {
        backpackItems.innerHTML = `
            <p data-i18n="emptyBackpack">${translate("emptyBackpack")}</p>
        `;
        return;
    }

    // Display each item
    Object.entries(inventory).forEach(([item, quantity]) => {
        const details = itemDetails[item];

        if (!details) return;

        const card = document.createElement("div");
        card.className = "backpack-item";

        card.innerHTML = `
            <div class="item-icon">${details.emoji}</div>
            <h3 data-i18n="${details.name}">${translate(details.name)}</h3>
            <p data-i18n="${details.effect}">${translate(details.effect)}</p>
            <strong class="item-quantity">×${quantity}</strong>
        `;

        // Check whether the item can be used in the current game
        const action = getPowerUpAction(item);

        if (action) {
            const useBtn = document.createElement("button");
            useBtn.className = "use-item-btn";
            useBtn.dataset.i18n = "useItem";
            useBtn.textContent = translate("useItem");

            useBtn.addEventListener("click", function() {
                if (action()) {
                    alert(translate("powerUpActivated"));
                    displayBackpack();
                } else {
                    alert(translate("cannotUseItem"));
                }
            });

            card.appendChild(useBtn);
        }

        backpackItems.appendChild(card);
    });
}


// OPEN BACKPACK
if (openBackpack) {
    openBackpack.addEventListener("click", function() {

        // Pause the current game if supported
        if (typeof pauseGame === "function") {
            pauseGame();
        }

        displayBackpack();
        backpackPopup.showModal();
    });
}


// CLOSE BACKPACK
closeBackpack.addEventListener("click", function() {
    backpackPopup.close();
});


// CLOSE WHEN CLICKING OUTSIDE
backpackPopup.addEventListener("click", function(event) {
    if (event.target === backpackPopup) {
        const rect = backpackPopup.getBoundingClientRect();

        if (event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom) {
            backpackPopup.close();
        }
    }
});
