// STATE
let currentLevel = 1;

// ELEMENTS
const input = document.getElementById("guess");
const message = document.getElementById("message");
const levelText = document.getElementById("level");
const panel = document.getElementById("panel");
const fill = document.getElementById("fill");

// START GAME ON LOAD
window.addEventListener("DOMContentLoaded", () => {
    fetch("/api/game/start")
        .then(res => res.text())
        .then(text => {
            updateMessage(text);
            updateLevelUI(1);
            updateProgress(0);
        });
});

//ENTER KEY SUPPORT
input.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        sendGuess();
    }
});

// SEND GUESS (CONNECTED TO SPRING)
function sendGuess() {
    const guess = Number(input.value);

    //  SAFETY CHECK 1–20 only
    if (!guess || guess < 1 || guess > 20) {
        updateMessage("❌ Enter a number between 1 and 20");
        panel.classList.add("shake");
        setTimeout(() => panel.classList.remove("shake"), 400);
        return;
    }

    fetch(`/api/game/guess?guess=${guess}`, {
        method: "POST"
    })
        .then(res => res.text())
        .then(text => {
            updateMessage(text);
            input.value = "";
            fetchLevel(); // update level from backend
        });
}

// RESET GAME
function playAgain() {
    fetch("/api/game/reset", {method: "POST"})
        .then(res => res.text())
        .then(text => {
            updateMessage(text);
            updateLevelUI(1);
            updateProgress(0);
        });
}

// FETCH LEVEL FROM BACKEND
function fetchLevel() {
    fetch("/api/game/level")
        .then(res => res.text())
        .then(level => {
            currentLevel = level;
            updateLevelUI(level);

            if (level == 1) updateProgress(25);
            else if (level == 2) updateProgress(60);
        });
}

// UI HELPERS
function updateLevelUI(level) {
    levelText.textContent = "LEVEL " + level;
}

function updateMessage(text) {
    message.classList.remove("update");
    panel.classList.remove("shake", "win");
    void message.offsetWidth;

    message.textContent = text;
    message.classList.add("update");

    if (text.includes("Correct") || text.includes("WON")) {
        panel.classList.add("win");
    } else if (text.includes("Wrong")) {
        panel.classList.add("shake");
        setTimeout(() => panel.classList.remove("shake"), 400);
    }
}

function updateProgress(percent) {
    fill.style.width = percent + "%";
}

// INPUT VALIDATION 1–20 ONLY
input.addEventListener("input", () => {
    let value = Number(input.value);

    if (isNaN(value)) {
        input.value = "";
        return;
    }

    if (value < 0) input.value = 0;
    if (value > 20) input.value = 20;
});

// BLOCK INVALID KEYS
input.addEventListener("keydown", e => {
    if (
        e.key === "-" ||
        e.key === "e" ||
        e.key === "E" ||
        e.key === "+" ||
        e.key === "."
    ) {
        e.preventDefault();
    }
});
