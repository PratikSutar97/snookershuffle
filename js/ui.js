/* ==========================================================
   Snooker Shuffle v2
   ui.js
========================================================== */

/* ==========================================================
   DOM ELEMENTS
========================================================== */

const UI = {

    mainBall: $("#mainBall"),

    colorTitle: $("#colorTitle"),

    colorSubtitle: $("#colorSubtitle"),
    leftEye: $("#leftEye"),

    rightEye: $("#rightEye"),

    warningText: $("#warningText"),
    remainingCounter: $("#remainingCounter"),

    timer: $("#timerValue"),
    countdownSection: $("#countdownSection"),
    statusMessage: $("#statusMessage"),

    shuffleBtn: $("#shuffleBtn"),

    helpBtn: $("#helpBtn"),

    endResetBtn: $("#endResetBtn"),

    

    // historyBtn: $("#historyBtn"),

    historyCard: $("#historyCard"),

    historyList: $("#historyList"),

    summaryModal: $("#summaryModal"),

    summaryList: $("#summaryList"),

    helpModal: $("#helpModal"),

    adminPanel: $("#adminPanel"),

    closeHelp: $("#closeHelp"),

    

};

function showWarningAndEyes(){

    UI.leftEye.classList.remove("hidden");

    UI.rightEye.classList.remove("hidden");

    UI.warningText.classList.remove("hidden");

    UI.leftEye.classList.add("blink");

    UI.rightEye.classList.add("blink");

}

function hideWarningAndEyes(){

    UI.leftEye.classList.add("hidden");

    UI.rightEye.classList.add("hidden");

    UI.warningText.classList.add("hidden");

    UI.leftEye.classList.remove("blink");

    UI.rightEye.classList.remove("blink");

}

function showCountdown() {

    UI.countdownSection.classList.remove("hidden");

}

function hideCountdown() {

    UI.countdownSection.classList.add("hidden");

}
/* ==========================================================
   INITIALIZE UI
========================================================== */

function initializeUI() {
    hideCountdown();

    updateRemaining(colorsRemaining());

    updateTimer(3);

    // updateStatus("Ready to Start");

    resetMainBall();

    // resetAllBalls();

    clearHistory();

}


/* ==========================================================
   SHUFFLE BUTTON
========================================================== */

async function onShufflePressed() {
    
    if (colorsRemaining() === 0) {

    disableButton("#shuffleBtn");

    UI.shuffleBtn.innerHTML =
        "🏁 No Colors Remaining";

    showToast(
        "No colors remaining. End this game to reveal the assigned colors and start a new one.",
        "warning"
    );

    return;

}

    disableButton("#shuffleBtn");

    const color = pickRandomColor();

    if (!color) {

        finishUI();

        return;

    }

    showColor(color);
    showWarningAndEyes();
    showCountdown();
    playRevealAnimation();

    // markBallUsed(color);

    addHistoryItem(

        gameState.playerNumber - 1,

        color

    );

    updateRemaining(

        colorsRemaining()

    );

 

    await runCountdown();

}


/* ==========================================================
   COUNTDOWN
========================================================== */

async function runCountdown() {

    updateTimer(3);

    startCountdown((value) => {

        updateTimer(value);

    });

    await sleep(3000);
    hideWarningAndEyes();
    resetMainBall();

    hideCountdown();

    updateTimer(3);

    enableButton("#shuffleBtn");

    if (isGameFinished()) {

        finishUI();

    }

}


/* ==========================================================
   RESET GAME
========================================================== */

function onResetPressed() {

    stopCountdown();
    hideCountdown();
    resetGame();

    resetUI();

    showToast(

        "Game Reset",

        "success"

    );
    UI.shuffleBtn.innerHTML =
    "🎲 Shuffle Color";

enableButton("#shuffleBtn");

}


/* ==========================================================
   HELP
========================================================== */

function openHelp() {

    showModal("helpModal");

}

function closeHelp() {

    hideModal("helpModal");

}


/* ==========================================================
   HISTORY
========================================================== */

function toggleHistory() {

    UI.historyCard.classList.toggle(

        "hidden"

    );

}


/* ==========================================================
   SUMMARY
========================================================== */

function openSummary() {

    buildSummary();

    showModal(

        "summaryModal"

    );

}

function closeSummary() {

    hideModal(

        "summaryModal"

    );

}


/* ==========================================================
   ADMIN PANEL
========================================================== */

let logoClickCount = 0;

function unlockAdminPanel() {

    logoClickCount++;

    if (logoClickCount >= 5) {

        logoClickCount = 0;

        UI.adminPanel.classList.remove("hidden");

        showToast(
            "Admin Panel Unlocked",
            "success"
        );

    }

}




/* ==========================================================
   ADMIN ACTIONS
========================================================== */

function adminReveal() {

    buildSummary();

    openSummary();

}


function adminReset() {

    if (!confirm("Reset the current game?")) {

        return;

    }

    onResetPressed();

}


/* ==========================================================
   BUTTON EVENTS
========================================================== */

function bindButtons() {

    UI.shuffleBtn.addEventListener(
        "click",
        onShufflePressed
    );

    UI.helpBtn.addEventListener(
        "click",
        openHelp
    );

    UI.closeHelp.addEventListener(
        "click",
        closeHelp
    );

    // UI.historyBtn.addEventListener(
    //     "click",
    //     toggleHistory
    // );

    UI.endResetBtn.addEventListener(
        "click",
        onEndResetPressed
    );


    document
    .getElementById("confirmYes")
    .addEventListener(
        "click",
        confirmEndGame
    );

    document
    .getElementById("confirmNo")
    .addEventListener(
        "click",
        () => hideModal("confirmModal")
    );
    document
    .getElementById("resetAfterSummary")
    .addEventListener(
        "click",
        function(){

            hideModal("summaryModal");

            onResetPressed();

        }
    );

}
function animateBallsRandomly() {

    const balls = document.querySelectorAll(".mini-ball");

    balls.forEach(ball => {

        const duration = 1200 + Math.random() * 1800;

        const delay = Math.random() * 1500;

        ball.style.animationDuration = `${duration}ms`;

        ball.style.animationDelay = `${delay}ms`;

    });

}
function confirmEndGame() {

    hideModal("confirmModal");

    finishGame();

    buildSummary();

    showModal("summaryModal");

}

function onEndResetPressed() {

    if (gameState.pickedColors.length === 0) {

        showToast(
            "No game in progress.",
            "warning"
        );

        return;

    }
    document.querySelector(
        "#confirmModal p"
    ).textContent =
    `Assigned Colors: ${gameState.pickedColors.length}/6

    Are you sure you want to end the game?`;
    showModal("confirmModal");

}

/* ==========================================================
   ADMIN EVENTS
========================================================== */

function bindAdminEvents() {

    const logo = document.getElementById("logo");

    if (logo) {

        logo.addEventListener(
            "click",
            unlockAdminPanel
        );

    }

    const revealBtn =
        document.getElementById("adminReveal");

    if (revealBtn) {

        revealBtn.addEventListener(
            "click",
            adminReveal
        );

    }

    const resetBtn =
        document.getElementById("adminReset");

    if (resetBtn) {

        resetBtn.addEventListener(
            "click",
            adminReset
        );

    }

}


/* ==========================================================
   KEYBOARD SHORTCUTS
========================================================== */

function bindKeyboardShortcuts() {

    document.addEventListener(
        "keydown",
        function (event) {

            switch (event.key.toLowerCase()) {

                case " ":

                    event.preventDefault();

                    if (
                        !UI.shuffleBtn.disabled
                    ) {

                        onShufflePressed();

                    }

                    break;

                case "h":

                    openHelp();

                    break;

                case "r":

                    onResetPressed();

                    break;

                case "e":

                    onEndResetPressed();

                    break;

            }

        }
    );

}


/* ==========================================================
   UPDATE STATUS
========================================================== */

function refreshStatus() {

    updateRemaining(
        colorsRemaining()
    );

    if (isGameFinished()) {

        updateStatus(
            "All colors assigned"
        );

    }

}


/* ==========================================================
   INITIALIZE
========================================================== */

function initializePage() {

    initializeUI();

    bindButtons();

    bindAdminEvents();

    bindKeyboardShortcuts();

    refreshStatus();

}


/* ==========================================================
   EXPORT
========================================================== */

window.SnookerUI = {

    initializePage,

    refreshStatus,

    openHelp,

    closeHelp,

    openSummary,

    closeSummary,

    onShufflePressed,

    onResetPressed,

    onEndResetPressed

};