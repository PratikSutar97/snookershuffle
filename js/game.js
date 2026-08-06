/* ==========================================================
   Snooker Shuffle
   Game Engine
========================================================== */

const COLORS = [
    {
        id: 2,
        name: "Yellow",
        css: "yellow"
    },
    {
        id: 3,
        name: "Green",
        css: "green"
    },
    {
        id: 4,
        name: "Brown",
        css: "brown"
    },
    {
        id: 5,
        name: "Blue",
        css: "blue"
    },
    {
        id: 6,
        name: "Pink",
        css: "pink"
    },
    {
        id: 7,
        name: "Black",
        css: "black"
    }
];


/* ==========================================================
   GAME STATE
========================================================== */

const gameState = {

    availableColors: [...COLORS],

    pickedColors: [],

    currentColor: null,

    countdown: 3,

    timer: null,

    gameFinished: false,

    historyVisible: false,

    adminUnlocked: false,

    playerNumber: 1

};


/* ==========================================================
   RESET GAME
========================================================== */

function resetGame() {

    gameState.availableColors = [...COLORS];

    gameState.pickedColors = [];

    gameState.currentColor = null;

    gameState.countdown = 3;

    gameState.gameFinished = false;

    gameState.playerNumber = 1;

    clearSavedGame();
}


/* ==========================================================
   COLORS LEFT
========================================================== */

function colorsRemaining() {

    return gameState.availableColors.length;

}


/* ==========================================================
   IS GAME OVER
========================================================== */

function isGameFinished() {

    return gameState.availableColors.length === 0;

}


/* ==========================================================
   PICK RANDOM COLOR
========================================================== */

function pickRandomColor() {

    if (isGameFinished()) {

        return null;

    }

    const randomIndex = Math.floor(

        Math.random() *

        gameState.availableColors.length

    );

    const color = gameState.availableColors[randomIndex];

    gameState.availableColors.splice(randomIndex, 1);

    gameState.currentColor = color;

    gameState.pickedColors.push({

        player: gameState.playerNumber,

        color: color

    });

    gameState.playerNumber++;

saveGameState();

return color;

}


/* ==========================================================
   GAME SUMMARY
========================================================== */

function getSummary() {

    return gameState.pickedColors;

}


/* ==========================================================
   FIND COLOR
========================================================== */

function findColorById(id){

    return COLORS.find(

        color=>color.id===id

    );

}


/* ==========================================================
   GET AVAILABLE COLORS
========================================================== */

function getAvailableColors(){

    return gameState.availableColors;

}


/* ==========================================================
   GET PICKED COLORS
========================================================== */

function getPickedColors(){

    return gameState.pickedColors;

}


/* ==========================================================
   START COUNTDOWN
========================================================== */

function startCountdown(callback){

    clearInterval(gameState.timer);

    gameState.countdown = 3;

    callback(gameState.countdown);

    playSound("reveal");      // 3

    gameState.timer = setInterval(() => {

        gameState.countdown--;

        callback(gameState.countdown);

        if(gameState.countdown > 0){

            // playSound("tick");      // 2, 1

        }else{

            clearInterval(gameState.timer);

        }

    },1000);

}


/* ==========================================================
   STOP COUNTDOWN
========================================================== */

function stopCountdown(){

    clearInterval(

        gameState.timer

    );

}


/* ==========================================================
   LOCK GAME
========================================================== */

function finishGame(){

    gameState.gameFinished=true;

}


/* ==========================================================
   UNLOCK GAME
========================================================== */

function reopenGame(){

    gameState.gameFinished=false;

}


/* ==========================================================
   GAME STATUS
========================================================== */

function getGameStatus(){

    return{

        remaining:

            colorsRemaining(),

        picked:

            gameState.pickedColors.length,

        finished:

            gameState.gameFinished

    };

}

/* ==========================================================
   SAVE / LOAD GAME
========================================================== */

function saveGameState(){

    localStorage.setItem(

        "snookerShuffleGame",

        JSON.stringify({

            availableColors: gameState.availableColors,

            pickedColors: gameState.pickedColors,

            currentColor: gameState.currentColor,

            playerNumber: gameState.playerNumber,

            gameFinished: gameState.gameFinished

        })

    );

}

function loadGameState(){

    const saved = localStorage.getItem(

        "snookerShuffleGame"

    );

    if(!saved){

        return false;

    }

    const data = JSON.parse(saved);

    gameState.availableColors = data.availableColors;

    gameState.pickedColors = data.pickedColors;

    gameState.currentColor = data.currentColor;

    gameState.playerNumber = data.playerNumber;

    gameState.gameFinished = data.gameFinished;

    return true;

}

function clearSavedGame(){

    localStorage.removeItem(

        "snookerShuffleGame"

    );

}