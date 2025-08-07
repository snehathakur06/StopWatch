let display = document.getElementById("display");
let startBtn = document.getElementById("startBtn");
let lapBtn = document.getElementById("lapBtn");
let laps = document.getElementById("laps");

let interval;
let startTime;
let running = false;
let lapCount = 0;

function formatTime(ms) {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const milliseconds = Math.floor((ms % 1000) / 10);
  return (
    (minutes < 10 ? "0" + minutes : minutes) + ":" +
    (seconds < 10 ? "0" + seconds : seconds) + ":" +
    (milliseconds < 10 ? "0" + milliseconds : milliseconds)
  );
}

function updateDisplay(ms) {
  display.textContent = formatTime(ms);
}

startBtn.addEventListener("click", () => {
  if (!running) {
    startTime = Date.now() - (startTime || 0);
    interval = setInterval(() => {
      updateDisplay(Date.now() - startTime);
    }, 10);
    running = true;
    startBtn.textContent = "Stop";
    startBtn.classList.add("stop");
    lapBtn.textContent = "Lap";
  } else {
    clearInterval(interval);
    running = false;
    startBtn.textContent = "Start";
    startBtn.classList.remove("stop");
    lapBtn.textContent = "Reset";
  }
});

lapBtn.addEventListener("click", () => {
  if (running) {
    lapCount++;
    const lapTime = formatTime(Date.now() - startTime);
    const li = document.createElement("li");
    li.innerHTML = `<span>Lap ${lapCount}</span><strong>${lapTime}</strong>`;
    laps.prepend(li);
  } else {
    // Reset everything
    clearInterval(interval);
    display.textContent = "00:00:00";
    laps.innerHTML = "";
    lapBtn.textContent = "Lap";
    startTime = 0;
    lapCount = 0;
  }
});
