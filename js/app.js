/* ==========================================================
   Snooker Shuffle v2
   app.js
========================================================== */

/* ==========================================================
   APPLICATION
========================================================== */

const App = {

    version: "2.0.0",

    initialized: false

};


/* ==========================================================
   START
========================================================== */

function startApplication() {

    if (App.initialized) {
        return;
    }

    // Restore the previous game before initializing the UI
    const restored = loadGameState();

    console.log(
        restored
            ? "Previous game restored successfully."
            : "Starting a new game."
    );

    initializePage();

    attachWindowEvents();

    App.initialized = true;

    console.log(
        `Snooker Shuffle v${App.version} Started`
    );

}


/* ==========================================================
   WINDOW EVENTS
========================================================== */

function attachWindowEvents() {

    window.addEventListener(

        "beforeunload",

        function (event) {

            if (gameState.pickedColors.length > 0 &&
                !gameState.gameFinished) {

                event.preventDefault();

                event.returnValue = "";

            }

        }

    );



    window.addEventListener(

        "resize",

        debounce(function () {

            console.log(

                "Screen:",

                window.innerWidth,

                "x",

                window.innerHeight

            );

        }, 200)

    );



    document.addEventListener(

        "visibilitychange",

        function () {

            if (document.hidden) {

                console.log("Paused");

            } else {

                console.log("Active");

            }

        }

    );

}


/* ==========================================================
   DEBOUNCE
========================================================== */

function debounce(callback, delay) {

    let timer;

    return function () {

        clearTimeout(timer);

        timer = setTimeout(

            callback,

            delay

        );

    };

}


/* ==========================================================
   OPTIONAL SOUND
========================================================== */

const Sound = {

    enabled: false,

    play(name) {

        if (!this.enabled) {

            return;

        }

        console.log(

            "Play Sound:",

            name

        );

    }

};


/* ==========================================================
   OPTIONAL STORAGE
========================================================== */

function saveSettings() {

    const settings = {

        sound: Sound.enabled

    };

    localStorage.setItem(

        "snooker_shuffle_settings",

        JSON.stringify(settings)

    );

}


function loadSettings() {

    const settings = localStorage.getItem(

        "snooker_shuffle_settings"

    );

    if (!settings) {

        return;

    }

    const data = JSON.parse(settings);

    Sound.enabled = data.sound;

}


/* ==========================================================
   SERVICE FUNCTIONS
========================================================== */

function restartApplication() {

    resetGame();

    resetUI();

}


function showVersion() {

    showToast(

        `Version ${App.version}`,

        "success"

    );

}


/* ==========================================================
   INIT
========================================================== */

window.addEventListener(

    "DOMContentLoaded",

    function () {

        loadSettings();

        startApplication();

    }

);


/* ==========================================================
   GLOBAL
========================================================== */

window.SnookerShuffle = {

    restartApplication,

    showVersion,

    saveSettings,

    loadSettings,

    gameState,

    App

};
