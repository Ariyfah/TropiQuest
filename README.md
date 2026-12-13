
# 🌴 TropiQuest

[English](README.md) | [한국어](README.ko.md)

TropiQuest is a tropical island-themed mini-game website developed using HTML, CSS, and JavaScript. Players can enjoy various mini-games, earn coins, purchase items, and decorate their own island.

## 1. Project Background and Objectives

This project was inspired by a game called Tropix, where players can enjoy various mini-games and decorate their own island. I wanted to create a website with a similar concept but with different mini-games.

The main objective of this project is to provide multiple mini-games within a single website. Players can earn coins by playing mini-games and use them to purchase items or decorate their island.

The website also provides account registration, login, guest mode, user-specific data storage, and English and Korean language support.

## 2. Live Website

- Website: https://tropiquest.onrender.com/
- GitHub: https://github.com/Ariyfah/TropiQuest

The website is deployed on Render and can be accessed through a web browser without installing additional software.

## 3. Main Features

| Feature | Description |
|---|---|
| Sign Up and Login | Create an account and save individual game progress. |
| Guest Mode | Play without creating an account. |
| Island Map | Navigate between mini-games, shops, and Main Island. |
| Wordle | Guess a five-letter English word. |
| River Escape | Control a character and avoid obstacles. |
| Spelling Bee | Spell English words within a time limit. |
| Ice Cream Shop | Purchase items using coins. |
| Main Island | Purchase, place, move, and remove decorations. |
| Backpack | View and use purchased items. |
| Coin System | Earn and spend coins. |
| Language Settings | Switch between English and Korean. |
| Data Storage | Save account-specific game progress in the browser. |

## 4. Mini-Games

### 4.1 Wordle

Players must guess a five-letter English word within six attempts.

- A random answer is selected from a JSON file.
- The validity of the entered word is checked.
- Green indicates a correct letter in the correct position.
- Yellow indicates a correct letter in the wrong position.
- Gray indicates a letter that is not in the answer.
- Coins are awarded based on the number of attempts used.
- Chocolate provides one additional attempt.
- Strawberry doubles the coin reward.

### 4.2 River Escape

Players control a character and avoid obstacles in a river.

- The game is implemented using HTML Canvas and JavaScript.
- Players earn coins based on their final score.
- High scores are saved separately for each account.
- Pause and restart functions are available.
- Vanilla provides an additional life.
- Strawberry doubles the coin reward.

The game ends when the player collides with an obstacle without an additional life.

### 4.3 Spelling Bee

Players must correctly spell English words within a time limit.

- Multiple difficulty levels are available.
- English words are loaded from JSON data.
- Players have 15 seconds to answer each question.
- Faster correct answers provide more blocks.
- The water level increases as the rounds progress.
- The game ends when the water reaches the height of the blocks.
- Coins are awarded based on the final score.
- MintChoc prevents the water level from increasing for three rounds.
- Strawberry doubles the coin reward.
- High scores are saved separately for each account.

## 5. Coin and Item System

Players earn coins by completing mini-games. These coins can be used to purchase power-up items and island decorations.

### 5.1 Ice Cream Shop

| Item | Price | Effect |
|---|---:|---|
| Vanilla | 50 coins | Provides an additional life in River Escape. |
| Chocolate | 55 coins | Provides an additional attempt in Wordle. |
| Strawberry | 100 coins | Doubles the coin reward in a mini-game. |
| MintChoc | 150 coins | Prevents the water level from increasing for three rounds in Spelling Bee. |

The system checks the player's coin balance before completing a purchase. Purchased items are added to the Backpack.

### 5.2 Backpack

The Backpack displays the player's purchased items, quantities, and item effects.

Players can activate supported items during mini-games. The item quantity decreases after successful activation.

## 6. Main Island

Main Island allows players to decorate their own tropical island using coins earned from mini-games.

Players can:

- Purchase decoration items from the Decoration Shop.
- Place decorations at selected locations.
- Move existing decorations.
- Remove decorations.
- Interact with the capybara and cat characters by dragging them.

The characters also move automatically around the island.

Decoration types and positions are saved separately for each registered account.

## 7. Website Structure

| File | Description |
|---|---|
| index.html | Start screen |
| login.html | Login page |
| signup.html | Account registration page |
| island.html | Island map |
| wordle.html | Wordle mini-game |
| riverEscape.html | River Escape mini-game |
| spellingBee.html | Spelling Bee mini-game |
| icecreamShop.html | Ice Cream Shop |
| main-island.html | Island decoration page |

### Common JavaScript Modules

| File | Description |
|---|---|
| main.js | Account data, coins, inventory, and decoration management |
| backpack.js | Backpack display and item usage |
| language.js | English and Korean language settings |
| highScore.js | River Escape high score management |
| server.js | Express web server and initial account data API |

## 8. Data Management

This project does not use a separate database. Game data is managed using browser storage and JSON files.

### localStorage

The following data is stored separately for registered accounts:

- Account information
- Coin balance
- Item inventory
- River Escape and Spelling Bee high score
- Island decoration data

Players can retrieve their previous game progress when logging in again using the same browser.

The selected website language is also stored in localStorage.

### sessionStorage

Guest mode uses sessionStorage to temporarily store game data.

Guest game data is reset when a new guest session is started through the start screen.

### JSON Data

English word data for Wordle and Spelling Bee is stored in JSON files and loaded using JavaScript.

### Initial Account Data

The web server provides default account data through the following API endpoint:

`/api/default-accounts`

Initial account data includes coins, items, high scores, and decorations.

## 9. Default Demo Accounts

The following accounts are provided for testing the website.

| Username | Password | Initial Coins | Initial River Escape High Score |
|---|---|---:|---:|
| test | test123 | 500 | 0 |
| admin | admin123 | 5000 | 1500 |

The admin demo account includes additional items and pre-placed island decorations.

These accounts are intended for demonstration and testing purposes only. The admin account is a demo account, not a privileged administrator account.

## 10. Technologies Used

### Frontend

- HTML
- CSS
- JavaScript
- HTML Canvas

### Web Server

- Node.js
- Express

### Data Management

- localStorage
- sessionStorage
- JSON

### Version Control and Deployment

- Git
- GitHub
- Render

## 11. Installation and Local Execution

### Requirements

- Node.js
- npm

### Step 1: Clone the Repository

```bash
git clone https://github.com/Ariyfah/TropiQuest.git
cd TropiQuest
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Start the Web Server

```bash
npm start
```

### Step 4: Open the Website

Open the following address in a web browser:

http://localhost:3000/

## 12. Web Server and Cloud Deployment

The web server was implemented using Node.js and Express.

The server provides HTML pages, CSS files, JavaScript files, images, JSON data, and initial demo account data.

The website was tested locally before being uploaded to GitHub and deployed to Render.


## 13. Current Limitations

- Account and game data are stored in the browser.
- Existing game progress cannot be synchronized between different browsers or devices.
- The account system is a prototype for demonstration purposes and does not provide production-level authentication or password security.


## 14. References and Acknowledgements

- [W3Schools](https://www.w3schools.com/) – Learning reference for web development.
- [English Words Dataset](https://github.com/dwyl/english-words) – The `words_alpha.txt` file was filtered to obtain five-letter English words and converted into `validWords.json` for Wordle.
- ChatGPT – Assistance with code development, debugging, design, translation, and generation of the Wordle answer list (`answer.json`).
- Tropix – Inspiration for the overall website concept.


## 15. License

Copyright (c) 2026 Ariyfah.

This project is licensed under the GNU General Public License v3.0.
 
See the [LICENSE](LICENSE) file for details.
