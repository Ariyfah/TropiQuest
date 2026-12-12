
/* TROPIQUEST MAIN ISLAND */

// CREATE ISLAND LANDSCAPE AND PETS
const islandArea = document.getElementById("islandArea");
islandArea.innerHTML = `
    <div class="island-land"></div>
    <div class="island-pond"></div>
    <div class="island-sun">☀️</div>
    <div class="island-cloud cloud-one">☁️</div>
    <div class="island-cloud cloud-two">☁️</div>
    <div class="island-pet" id="capybara">
        <div class="capy-body"></div>
        <div class="capy-head">
            <div class="capy-ear"></div>
            <div class="capy-eye"></div>
            <div class="capy-nose"></div>
        </div>
        <div class="capy-leg leg-one"></div>
        <div class="capy-leg leg-two"></div>
        <span class="pet-name" data-i18n="capybaraName">${translate("capybaraName")}</span>
    </div>
    <div class="island-pet" id="oyen">
        <div class="cat-tail"></div>
        <div class="cat-leg cat-leg-one"></div>
        <div class="cat-leg cat-leg-two"></div>
        <div class="cat-body"></div>
        <div class="cat-leg cat-leg-three"></div>
        <div class="cat-leg cat-leg-four"></div>
        <div class="cat-head">
            <div class="cat-ear ear-left"></div>
            <div class="cat-ear ear-right"></div>
            <div class="cat-eye eye-left"></div>
            <div class="cat-eye eye-right"></div>
            <div class="cat-nose"></div>
        </div>
        <span class="pet-name" data-i18n="oyenName">${translate("oyenName")}</span>
    </div>
    <div id="decorationLayer"></div>
`;

// ISLAND ELEMENTS
const decorationLayer = document.getElementById("decorationLayer");
const decorationItems = document.getElementById("decorationItems");
const islandMessage = document.getElementById("islandMessage");
const moveDecorationBtn = document.getElementById("moveDecoration");
const removeDecorationBtn = document.getElementById("removeDecoration");
const cancelEditingBtn = document.getElementById("cancelEditing");
const capybara = document.getElementById("capybara");
const oyen = document.getElementById("oyen");

// DECORATION CATALOG
const decorationCatalog = {
    PalmTree: {emoji: "🌴", name: "palmTree", price: 100},
    Flowers: {emoji: "🌺", name: "flowers", price: 50},
    Bench: {emoji: "🪑", name: "bench", price: 150},
    Fountain: {emoji: "⛲", name: "fountain", price: 250},
    Hammock: {emoji: "🛏️", name: "hammock", price: 180},
    Umbrella: {emoji: "⛱️", name: "beachUmbrella", price: 120},
    BeachHut: {emoji: "🛖", name: "beachHut", price: 300}
};

// ISLAND STATE
let decorations = getDecorations();
let editingMode = "none";
let selectedDecoration = null;
let selectedType = null;

// DISPLAY MESSAGE
function showIslandMessage(key) {
    islandMessage.dataset.i18n = key;
    islandMessage.textContent = translate(key);
}

// DISPLAY DECORATION SHOP
function displayDecorationShop() {
    decorationItems.innerHTML = "";

    Object.entries(decorationCatalog).forEach(([type, item]) => {
        const card = document.createElement("div");
        card.className = "shop-item";
        card.innerHTML = `
            <span>${item.emoji}</span>
            <h3 data-i18n="${item.name}">${translate(item.name)}</h3>
            <p>🪙 ${item.price}</p>
            <button data-i18n="buy">${translate("buy")}</button>
        `;
        card.querySelector("button").addEventListener("click", function() {
            selectDecoration(type);
        });
        decorationItems.appendChild(card);
    });
}

// SELECT DECORATION TO PURCHASE
function selectDecoration(type) {
    const item = decorationCatalog[type];

    if (getCoins() < item.price) {
        alert(translate("notEnoughCoins"));
        return;
    }

    editingMode = "place";
    selectedType = type;
    selectedDecoration = null;
    shopPanel.hidden = true;
    openShop.hidden = false;
    showIslandMessage("placeDecorationInstruction");
    updateEditingMode();
    renderDecorations();
}

// DISPLAY SAVED DECORATIONS
function renderDecorations() {
    decorationLayer.innerHTML = "";

    decorations.forEach(decoration => {
        const item = decorationCatalog[decoration.type];
        if (!item) return;

        const element = document.createElement("div");
        element.className = "placed-decoration";
        element.textContent = item.emoji;
        element.style.left = decoration.x + "%";
        element.style.top = decoration.y + "%";
        element.title = translate(item.name);

        if (selectedDecoration === decoration.id) {
            element.classList.add("selected-decoration");
        }

        element.addEventListener("click", function(event) {
            if (editingMode === "place") return;
            event.stopPropagation();
            handleDecorationClick(decoration);
        });
        decorationLayer.appendChild(element);
    });
}

// SELECT OR REMOVE DECORATION
function handleDecorationClick(decoration) {
    if (editingMode === "move") {
        selectedDecoration = decoration.id;
        showIslandMessage("chooseNewPosition");
        renderDecorations();
    } else if (editingMode === "remove") {
        if (!confirm(translate("confirmRemoveDecoration"))) return;

        decorations = decorations.filter(item => item.id !== decoration.id);
        saveDecorations(decorations);
        cancelEditing();
        showIslandMessage("decorationRemoved");
    }
}

// GET ISLAND POSITION
function getIslandPosition(event) {
    const rect = islandArea.getBoundingClientRect();
    return {
        x: Math.max(12, Math.min(88, (event.clientX - rect.left) / rect.width * 100)),
        y: Math.max(42, Math.min(85, (event.clientY - rect.top) / rect.height * 100))
    };
}

// PLACE OR MOVE DECORATIONS
islandArea.addEventListener("click", function(event) {
    const position = getIslandPosition(event);

    if (editingMode === "place" && selectedType) {
        const item = decorationCatalog[selectedType];

        if (!changeCoins(-item.price)) {
            alert(translate("notEnoughCoins"));
            cancelEditing();
            return;
        }

        decorations.push({
            id: Date.now().toString() + Math.random().toString(36).slice(2, 7),
            type: selectedType,
            x: position.x,
            y: position.y
        });

        saveDecorations(decorations);
        cancelEditing();
        showIslandMessage("decorationPlaced");
    } else if (editingMode === "move" && selectedDecoration) {
        const decoration = decorations.find(item => item.id === selectedDecoration);

        if (decoration) {
            decoration.x = position.x;
            decoration.y = position.y;
            saveDecorations(decorations);
        }

        cancelEditing();
        showIslandMessage("decorationMoved");
    }
});

// EDITING MODE
function updateEditingMode() {
    islandArea.style.cursor = editingMode === "none" ? "default" : "crosshair";
    moveDecorationBtn.classList.toggle("active-tool", editingMode === "move");
    removeDecorationBtn.classList.toggle("active-tool", editingMode === "remove");
}

function cancelEditing() {
    editingMode = "none";
    selectedDecoration = null;
    selectedType = null;
    updateEditingMode();
    renderDecorations();
    showIslandMessage("islandWelcome");
}

// EDITING BUTTONS
moveDecorationBtn.addEventListener("click", function() {
    cancelEditing();
    editingMode = "move";
    showIslandMessage("selectDecorationToMove");
    updateEditingMode();
});

removeDecorationBtn.addEventListener("click", function() {
    cancelEditing();
    editingMode = "remove";
    showIslandMessage("selectDecorationToRemove");
    updateEditingMode();
});

cancelEditingBtn.addEventListener("click", cancelEditing);

// INITIAL PET POSITIONS
capybara.style.left = "30%";
capybara.style.top = "60%";
oyen.style.left = "65%";
oyen.style.top = "75%";

// AUTOMATIC PET MOVEMENT
function movePet(pet) {
    if (pet.dataset.dragging === "true") return;
    if (Date.now() < Number(pet.dataset.restUntil || 0)) return;

    const x = 15 + Math.random() * 70;
    const y = 45 + Math.random() * 35;
    const previousX = parseFloat(pet.style.left) || 50;
    const duration = pet.id === "capybara" ? 5000 : 3000;

    pet.classList.toggle("facing-left", x < previousX);
    pet.classList.add("walking");
    pet.style.left = x + "%";
    pet.style.top = y + "%";

    setTimeout(() => {
        pet.classList.remove("walking");
    }, duration);
}

// DRAG AND DROP PETS
function enablePetDragging(pet) {
    let dragging = false;
    let activePointer = null;

    pet.addEventListener("pointerdown", function(event) {
        if (dragging || event.button !== 0) return;
        event.preventDefault();
        event.stopPropagation();

        const petRect = pet.getBoundingClientRect();
        const islandRect = islandArea.getBoundingClientRect();
        const x = (petRect.left + petRect.width / 2 - islandRect.left) / islandRect.width * 100;
        const y = (petRect.top + petRect.height / 2 - islandRect.top) / islandRect.height * 100;

        dragging = true;
        activePointer = event.pointerId;
        pet.dataset.dragging = "true";
        pet.classList.add("dragging-pet");
        pet.style.left = x + "%";
        pet.style.top = y + "%";
        pet.setPointerCapture(event.pointerId);
    });

    pet.addEventListener("pointermove", function(event) {
        if (!dragging || event.pointerId !== activePointer) return;

        const position = getIslandPosition(event);
        pet.style.left = position.x + "%";
        pet.style.top = position.y + "%";
    });

    function releasePet(event) {
        if (!dragging || event.pointerId !== activePointer) return;

        dragging = false;
        activePointer = null;
        pet.dataset.dragging = "false";
        pet.dataset.restUntil = Date.now() + 3000;
        pet.classList.remove("dragging-pet");

        if (pet.hasPointerCapture(event.pointerId)) {
            pet.releasePointerCapture(event.pointerId);
        }
    }

    pet.addEventListener("pointerup", releasePet);
    pet.addEventListener("pointercancel", releasePet);
    pet.addEventListener("lostpointercapture", releasePet);
    pet.addEventListener("click", function(event) {
        event.stopPropagation();
    });
}

// INITIALIZE MAIN ISLAND
displayDecorationShop();
renderDecorations();
enablePetDragging(capybara);
enablePetDragging(oyen);

setInterval(() => movePet(capybara), 6000);
setInterval(() => movePet(oyen), 4000);

accountsReady.then(function() {
    decorations = getDecorations();
    renderDecorations();
});
