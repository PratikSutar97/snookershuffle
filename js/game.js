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

    gameState.countdown=3;

    callback(gameState.countdown);

    gameState.timer=setInterval(()=>{

        gameState.countdown--;

        callback(gameState.countdown);

        if(gameState.countdown<=0){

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