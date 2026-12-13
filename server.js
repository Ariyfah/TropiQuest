const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

// DEFAULT DEMO DATA
const defaultAccounts = [
    {
        username: "test",
        password: "test123",
        coins: 500,
        riverHighScore: 0,
        inventory: {
            Vanilla: 1,
            Chocolate: 1
        },
        decorations: []
    },
    {
        username: "admin",
        password: "admin123",
        coins: 5000,
        riverHighScore: 1500,
        inventory: {
            Vanilla: 3,
            Chocolate: 3,
            Strawberry: 3,
            MintChoc: 3
        },
        decorations: [
            {
                id: "demo1",
                type: "PalmTree",
                x: 20,
                y: 50
            },
            {
                id: "demo2",
                type: "Flowers",
                x: 35,
                y: 75
            },
            {
                id: "demo3",
                type: "Bench",
                x: 65,
                y: 65
            },
            {
                id: "demo4",
                type: "BeachHut",
                x: 78,
                y: 48
            }
        ]
    }
];

// INITIAL DATA API
app.get("/api/default-accounts", (req, res) => {
    res.json(defaultAccounts);
});

// STATIC ASSETS
app.use("/css", express.static(path.join(__dirname, "css")));
app.use("/js", express.static(path.join(__dirname, "js")));
app.use("/assets", express.static(path.join(__dirname, "assets")));
app.use("/data", express.static(path.join(__dirname, "data")));

// WEBSITE PAGES
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

const pages = [
    "index.html",
    "login.html",
    "signup.html",
    "island.html",
    "wordle.html",
    "riverEscape.html",
    "spellingBee.html",
    "icecreamShop.html",
    "main-island.html"
];

pages.forEach(page => {
    app.get("/" + page, (req, res) => {
        res.sendFile(path.join(__dirname, page));
    });
});

// START SERVER
app.listen(PORT, () => {
    console.log(`TropiQuest server is running at http://localhost:${PORT}`);
});