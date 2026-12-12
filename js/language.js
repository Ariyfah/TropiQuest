const translations = {
    en: {
        back : "← Back",
        start : "Start Game",
        score : "Score:",
        highscore : "High Score:",
        restart : "Restart",
        coin : "Coin",
        buy:"Buy",
        backToStart:"Back to Start",
        passwordMismatch: "Passwords do not match!",
        userExists: "Username already exists!",
        accountCreated: "Account created successfully!",
        loginSuccess: "Login successful! Welcome back!",
        incorrectLogin: "Incorrect username or password!",
        useItem: "Use",
        powerUpActivated: "Power-up activated!",
        cannotUseItem: "You cannot use this item right now.",

        //index.html
        playAsGuest:"Play as Guest",
        logIn:"Log In",
        SignUp:"Sign Up",

        //login.html
        tropiQuestLogin:"TropiQuest - Log In",
        welcomeBack:"Welcome Back!",
        logInToContinue:"Log in to continue your adventure!",
        enterUsername:"Enter Your Username",
        enterPassword:"Enter Your Password",
        dontHaveAccount: "Don't have an account?",

        //signup.html
        tropiQuestSignup:"TropiQuest - Sign Up",
        createYourAcc:"Create Your Account!",
        joinTheIsland:"Join The Island Adventure!",
        username:"Username",
        chooseUsername:"Choose a username",
        password:"Password",
        createPassword:"Create a password",
        confirmPassword:"Confirm Password",
        enterPasswordAgain:"Enter your password again",
        createAccount:"Create Account",
        alreadyHaveAccount:"Already have an account?",


        //island.html
        tropiQuestMap : "TropiQuest - Map",
        MainIsland : "🏝️ Main Island",
        iceCreamShop : "🍦 Ice Cream Shop",
        spellingBee : "🐝 Spelling Bee",  //tropi Bowling
        riverEscape : "🦭 River Escape", //river Escape
        wordle : "🐢 Tropi Wordle", //wordle

        //riverEscape.html
        riverescapeGame:"River Escape Game",
        tropiQuestRiver: "TropiQuest - River Escape",
        instructionRiverEscape:"Use the arrow keys or on-screen buttons to move. Avoid the logs and survive as long as possible!",
        finalScore: "Final Score:",
        playAgain: "Play Again",

        //wordle.html
        wordleGame:"Wordle Game",
        tropiQuestWordle:"TropiQuest - Wordle",
        guess: "Guess",
        enterGuess: "Enter a five-letter word",

        //spellingBee.html
        spellingBeeGame: "Spelling Bee Game",
        tropiQuestSpellingBee: "TropiQuest - Spelling Bee",
        spellingInstruction: "Spell quickly, build your tower and stay above the water!",
        selectDifficulty: "Select Difficulty",
        easy: "Easy",
        medium: "Medium",
        hard: "Hard",
        random: "Random",
        enableDistractions: "Enable Distractions",
        round: "Round:",
        typeAnswer: "Type your answer...",
        submit: "Submit",
        pause: "Pause",
        resume: "Resume Game",
        gamePaused: "Game Paused",
        gameOver: "Game Over",
        resumeInstruction: "Resume your game or select a difficulty to start again.",
        correctSpelling: "Correct! Blocks:",
        wrongSpelling: "Incorrect! No blocks added.",
        timeUp: "Time's up!",
        coinsEarned: "Coins Earned:",
        waterFrozen: "Water Frozen:",
        spellingGameOverMessage: "The water reached your tower!",
        wordLoadError: "Words are not available. Please try again.",

        //spelling bee distractions
        letterSwapMessage: "Distraction: A appears as E!",
        reverseMessage: "Distraction: Your answer appears backwards!",
        mirrorMessage: "Distraction: Your answer is mirrored!",

        //spelling bee categories
        Food: "Food",
        Animals: "Animals",
        Nature: "Nature",
        Science: "Science",
        History: "History",
        Geography: "Geography",
        Technology: "Technology",


        //ice cream shop.html
        icecreamShop:"Ice Cream Shop",
        tropiQuestIcecream:"TropiQuest - Ice Cream Shop",
        welcomeIcecream:"Welcome to the Ice Cream Shop!",
        instructionIcecream:"Buy ice cream to unlock speacial power-ups!",
        vanillaBuy: "Vanilla - 50 coins",
        vanillaEffect:"Extra life in River Escape.",
        chocoBuy:"Chocolate - 55 coins",
        chocoEffect:"Extra attempt in Wordle.",
        strawberryBuy:"Strawberry - 100 coins",
        strawberryEffect:"Double coin rewards for one game.",
        mintchocBuy:"Mint Chocolate - 150 coins",
        mintchocEffect:"Freeze rising water for 3 rounds in Spelling Bee.",

        //ice cream shop js
        notEnoughCoins:"Not enough coins!",
        purchaseSuccess:"Purchase successful! Added to your backpack.",
        icecreamShopNote: "Purchased ice creams are stored in your backpack.",

        //backpack
        backpackTitle: "🎒 My Backpack",
        emptyBackpack: "Your backpack is empty!",
        vanillaName: "Vanilla",
        chocoName: "Chocolate",
        strawberryName: "Strawberry",
        mintchocName: "Mint Chocolate",


    },
   
    ko: {
        back : "← 뒤로",
        start : "게임 시작",
        score : "점수:",
        highscore : "최고 점수:",
        restart : "다시 시작" , 
        coin : "코인",
        buy: "구매하기",
        passwordMismatch: "비밀번호가 일치하지 않습니다!",
        userExists: "이미 존재하는 사용자 이름입니다!",
        accountCreated: "계정이 성공적으로 생성되었습니다!",
        loginSuccess: "로그인 성공! 다시 오신 것을 환영합니다!",
        incorrectLogin: "사용자 이름 또는 비밀번호가 올바르지 않습니다!",
        useItem: "사용하기",
        powerUpActivated: "아이템이 활성화되었습니다!",
        cannotUseItem: "지금은 이 아이템을 사용할 수 없습니다.",
        
        //index.html
        playAsGuest: "게스트로 플레이",
        logIn: "로그인",
        SignUp: "회원가입",

        //login.html
        tropiQuestLogin: "TropiQuest - 로그인",
        welcomeBack: "다시 오신 것을 환영합니다!",
        logInToContinue: "로그인하고 모험을 계속하세요!",
        enterUsername: "사용자 이름을 입력하세요",
        enterPassword: "비밀번호를 입력하세요",
        dontHaveAccount: "아직 계정이 없으신가요?",

        //signup.html
        tropiQuestSignup: "TropiQuest - 회원가입",
        createYourAcc: "계정을 만들어 보세요!",
        joinTheIsland: "섬 모험에 함께하세요!",
        username: "사용자 이름",
        chooseUsername: "사용자 이름을 입력하세요",
        password: "비밀번호",
        createPassword: "비밀번호를 설정하세요",
        confirmPassword: "비밀번호 확인",
        enterPasswordAgain: "비밀번호를 다시 입력하세요",
        createAccount: "계정 만들기",
        alreadyHaveAccount: "이미 계정이 있으신가요?",
        backToStart: "시작 화면으로 돌아가기",

        //island.html
        tropiQuestMap: "TropiQuest - 지도",
        MainIsland : "🏝️ 메인 아일랜드",
        iceCreamShop : "🍦 아이스크림 가게",
        spellingBee : "🐝 스펠링 비",  
        riverEscape : "🦭 리버 이스케이프", //river Escape
        wordle : "🐢 트로피 단어 퍼즐", //wordle

        //river Escape
        riverescapeGame:"리버 이스케이프 게임",
        tropiQuestRiver: "TropiQuest - 리버 이스케이프",
        instructionRiverEscape:"방향키 또는 화면의 버튼을 사용하여 이동하세요. 통나무를 피하고 최대한 오래 살아남으세요!",
        finalScore: "최종 점수:",
        playAgain: "다시 하기",

        //wordle
        wordleGame:"단어 퍼즐 게임",
        tropiQuestWordle:"TropiQuest - 단어 퍼즐",
        guess: "입력하기",
        enterGuess: "영어 단어 5글자를 입력하세요",

        //spelling bee
        spellingBeeGame: "스펠링 비 게임",
        tropiQuestSpellingBee: "TropiQuest - 스펠링 비",
        spellingInstruction: "빠르게 철자를 입력하고 탑을 쌓아 물을 피하세요!",
        selectDifficulty: "난이도 선택",
        easy: "쉬움",
        medium: "보통",
        hard: "어려움",
        random: "랜덤",
        enableDistractions: "방해 효과 활성화",
        round: "라운드:",
        typeAnswer: "정답을 입력하세요...",
        submit: "제출",
        pause: "일시 정지",
        resume: "게임 계속하기",
        gamePaused: "일시 정지",
        gameOver: "게임 종료",
        resumeInstruction: "게임을 계속하거나 난이도를 선택하여 다시 시작하세요.",
        correctSpelling: "정답! 추가 블록:",
        wrongSpelling: "오답! 블록이 추가되지 않습니다.",
        timeUp: "시간 초과!",
        coinsEarned: "획득한 코인:",
        waterFrozen: "물 상승 정지:",
        spellingGameOverMessage: "물이 탑의 높이까지 올라왔습니다!",
        wordLoadError: "단어를 불러올 수 없습니다. 다시 시도하세요.",

        //spelling bee distractions
        letterSwapMessage: "방해 효과: A가 E로 표시됩니다!",
        reverseMessage: "방해 효과: 입력한 단어가 역순으로 표시됩니다!",
        mirrorMessage: "방해 효과: 입력한 글자가 좌우 반전됩니다!",

        //spelling bee categories
        Food: "음식",
        Animals: "동물",
        Nature: "자연",
        Science: "과학",
        History: "역사",
        Geography: "지리",
        Technology: "기술",

        //ice cream shop
        icecreamShop: "아이스크림 가게",
        tropiQuestIcecream: "TropiQuest - 아이스크림 가게",
        welcomeIcecream: "아이스크림 가게에 오신 것을 환영합니다!",
        instructionIcecream: "아이스크림을 구매하여 특별한 파워업을 사용해 보세요!",
        vanillaBuy: "바닐라 - 50 코인",
        vanillaEffect: "리버 이스케이프에서 생명 1개 추가.",
        chocoBuy: "초콜릿 - 55 코인",
        chocoEffect: "단어 퍼즐에서 도전 기회 1회 추가.",
        strawberryBuy: "딸기 - 100 코인",
        strawberryEffect: "한 게임의 코인 보상 2배.",
        mintchocBuy: "민트초코 - 150 코인",
        mintchocEffect: "스펠링 비에서 3라운드 동안 물의 상승을 막아줍니다.",

        //ice cream shop js
        notEnoughCoins: "코인이 부족합니다!",
        purchaseSuccess: "구매 완료! 아이템이 가방에 추가되었습니다.",
        icecreamShopNote: "구매한 아이스크림은 가방에 보관됩니다.",

        //backpack
        backpackTitle: "🎒 내 가방",
        emptyBackpack: "가방이 비어 있습니다!",
        vanillaName: "바닐라",
        chocoName: "초콜릿",
        strawberryName: "딸기",
        mintchocName: "민트초코",



    }   
};

let currentLanguage = localStorage.getItem("language") || "en";

function changeLanguage(lang) {
    if (!translations[lang]) return;

    currentLanguage = lang;
    localStorage.setItem("language", lang);

    document.documentElement.lang = lang;

    // Translate normal text
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (translations[lang][key] !== undefined) {
            element.textContent = translations[lang][key];
        }
    });

    // Translate placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const key = element.dataset.i18nPlaceholder;

        if (translations[lang][key] !== undefined) {
            element.placeholder = translations[lang][key];
        }
    });
}

function translate(key) {
    return translations[currentLanguage][key] || key;
}

document.addEventListener("DOMContentLoaded", () => {
    changeLanguage(currentLanguage);
});