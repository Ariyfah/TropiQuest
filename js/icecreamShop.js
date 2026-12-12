const iceCreamPrices = {
    Vanilla: 50,
    Chocolate: 55,
    Strawberry: 100,
    MintChoc: 150
};

function buyIceCream(flavor) {
    const price = iceCreamPrices[flavor];
    const message = document.getElementById("purchaseMessage");

    if (price === undefined) {
        return;
    }

    // Check and deduct coins
    if (!changeCoins(-price)) {
        message.textContent = translate("notEnoughCoins");
        message.style.color = "red";
        return;
    }

    // Add ice cream to inventory
    addItem(flavor);

    // Show successful purchase message
    message.textContent = translate("purchaseSuccess");
    message.style.color = "green";
}