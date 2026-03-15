const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");
const lapsContainer = document.getElementById("laps");

let startTime = 0;
let elapsedTime = 0;
let interval = null;
let running = false;
let lapCounter = 0;

function formatTime(ms) {
    const milliseconds = ms % 1000;
    const totalSeconds = Math.floor(ms / 1000);
    const seconds = totalSeconds % 60;
    const minutes = Math.floor(totalSeconds / 60) % 60;
    const hours = Math.floor(totalSeconds / 3600);

    return (
        String(hours).padStart(2, '0') + ":" +
        String(minutes).padStart(2, '0') + ":" +
        String(seconds).padStart(2, '0') + "." +
        String(milliseconds).padStart(3, '0')
    );
}

function updateDisplay() {
    display.textContent = formatTime(elapsedTime);
}

function startStopwatch() {
    if (!running) {
        startTime = Date.now() - elapsedTime;
        interval = setInterval(() => {
            elapsedTime = Date.now() - startTime;
            updateDisplay();
        }, 10);

        running = true;
        startBtn.textContent = "Pause";
    } else {
        clearInterval(interval);
        running = false;
        startBtn.textContent = "Start";
    }
}

function resetStopwatch() {
    clearInterval(interval);
    running = false;
    elapsedTime = 0;
    lapCounter = 0;
    updateDisplay();
    lapsContainer.innerHTML = "";
    startBtn.textContent = "Start";
}

function addLap() {
    if (!running) return;

    lapCounter++;
    const li = document.createElement("li");
    li.innerHTML = `<span>Lap ${lapCounter}</span><span>${formatTime(elapsedTime)}</span>`;
    lapsContainer.prepend(li);
}

startBtn.addEventListener("click", startStopwatch);
resetBtn.addEventListener("click", resetStopwatch);
lapBtn.addEventListener("click", addLap);