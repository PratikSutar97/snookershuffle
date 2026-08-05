/* ==========================================================
   Snooker Shuffle v2
   utils.js
========================================================== */


/* ==========================================================
   DOM HELPERS
========================================================== */

const $ = (selector) => document.querySelector(selector);

const $$ = (selector) => document.querySelectorAll(selector);


/* ==========================================================
   SLEEP
========================================================== */

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}


/* ==========================================================
   RANDOM NUMBER
========================================================== */

function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


/* ==========================================================
   SHUFFLE ARRAY
========================================================== */

function shuffleArray(array) {

    const arr = [...array];

    for (let i = arr.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    return arr;
}


/* ==========================================================
   SHOW TOAST
========================================================== */

function showToast(message, type = "success") {

    const existing = document.querySelector(".toast");

    if (existing) {
        existing.remove();
    }

    const toast = document.createElement("div");

    toast.className = `toast ${type} toast-show`;

    toast.innerHTML = message;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.classList.remove("toast-show");

        toast.classList.add("toast-hide");

    }, 2500);

    setTimeout(() => {

        toast.remove();

    }, 3000);

}


/* ==========================================================
   SHOW MODAL
========================================================== */

function showModal(id) {

    const modal = document.getElementById(id);

    if (!modal) return;

    modal.classList.remove("hidden");

    modal.classList.add("modal-show");

}


/* ==========================================================
   HIDE MODAL
========================================================== */

function hideModal(id) {

    const modal = document.getElementById(id);

    if (!modal) return;

    modal.classList.remove("modal-show");

    modal.classList.add("modal-hide");

    setTimeout(() => {

        modal.classList.add("hidden");

        modal.classList.remove("modal-hide");

    }, 300);

}


/* ==========================================================
   UPDATE STATUS MESSAGE
========================================================== */

function updateStatus(message) {

    $("#statusMessage").textContent = message;

}


/* ==========================================================
   UPDATE TIMER
========================================================== */

function updateTimer(value) {

    $("#timerValue").textContent = value;

}


/* ==========================================================
   UPDATE REMAINING COUNT
========================================================== */

function updateRemaining(value) {

    $("#remainingCounter").textContent =
        `${value} Color${value === 1 ? "" : "s"} Remaining`;

}


/* ==========================================================
   RESET MAIN BALL
========================================================== */

function resetMainBall() {

    const ball = $("#mainBall");

    ball.className = "main-ball white";

    $("#colorTitle").textContent = "";

    $("#colorSubtitle").textContent =
        "Your assigned color will appear here.";

}


/* ==========================================================
   SHOW COLOR
========================================================== */

function showColor(color) {

    const ball = $("#mainBall");

    ball.className = `main-ball ${color.css} reveal-ball`;

    $("#colorTitle").textContent = color.name;

    $("#colorSubtitle").textContent =
        `Player ${gameState.playerNumber - 1}`;

}



/* ==========================================================
   RESET BALLS
========================================================== */

function resetAllBalls() {

    document
        .querySelectorAll(".mini-ball")
        .forEach(ball => {

            ball.classList.remove("used");

        });

}


/* ==========================================================
   HISTORY
========================================================== */

function addHistoryItem(player, color) {

    const list = $("#historyList");

    if (!list) return;

    if (list.textContent.includes("No colors")) {

        list.innerHTML = "";

    }

    const item = document.createElement("div");

    item.className = "history-item";

    item.innerHTML = `
        <span>Player ${player}</span>
        <strong>${color.name}</strong>
    `;

    list.appendChild(item);

}


/* ==========================================================
   RESET HISTORY
========================================================== */

function clearHistory() {

    $("#historyList").innerHTML =
        "No colors picked yet.";

}


/* ==========================================================
   GAME SUMMARY
========================================================== */

function buildSummary() {

    const summary = $("#summaryList");

    summary.innerHTML = "";

    gameState.pickedColors.forEach(item => {

        const row = document.createElement("div");

        row.className = "summary-item";

        row.innerHTML = `
            <span>Player ${item.player}</span>
            <strong>${item.color.name}</strong>
        `;

        summary.appendChild(row);

    });

}


/* ==========================================================
   ENABLE BUTTON
========================================================== */

function enableButton(id) {

    $(id).disabled = false;

}


/* ==========================================================
   DISABLE BUTTON
========================================================== */

function disableButton(id) {

    $(id).disabled = true;

}


/* ==========================================================
   PLAY REVEAL ANIMATION
========================================================== */

function playRevealAnimation() {

    const ball = $("#mainBall");

    ball.classList.remove("reveal-ball");

    void ball.offsetWidth;

    ball.classList.add("reveal-ball");

}


/* ==========================================================
   GAME FINISHED
========================================================== */

function finishUI() {

    disableButton("#shuffleBtn");

    UI.shuffleBtn.innerHTML =
        "🏁 No Colors Remaining";

    showToast(
        "No colors remaining. End this game to reveal the assigned colors and start a new one.",
        "warning"
    );

}


/* ==========================================================
   RESET UI
========================================================== */

function resetUI() {

    resetMainBall();

    resetAllBalls();

    clearHistory();

    updateRemaining(6);

    // updateStatus("Ready to Start");

    updateTimer(3);

    enableButton("#shuffleBtn");

}