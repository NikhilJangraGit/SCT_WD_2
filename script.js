let startTime, updatedTime, difference, tInterval;
let running = false;
let lapsContainer = document.getElementById("laps");

function start() {
if (!running) {
    startTime = new Date().getTime() - (difference || 0);
    tInterval = setInterval(updateTime, 100);
    running = true;
}
}

function stop() {
if (running) {
    clearInterval(tInterval);
    difference = new Date().getTime() - startTime;
    running = false;
}
}

function reset() {
clearInterval(tInterval);
running = false;
difference = 0;
document.getElementById("display").innerText = "00:00:00.0";
lapsContainer.innerHTML = "";
}

function lap() {
if (running) {
    let currentTime = document.getElementById("display").innerText;
    let li = document.createElement("li");
    li.innerText = "Lap: " + currentTime;
    lapsContainer.appendChild(li);
}
}

function updateTime() {
updatedTime = new Date().getTime() - startTime;
let hours = Math.floor((updatedTime / (1000 * 60 * 60)) % 24);
let minutes = Math.floor((updatedTime / (1000 * 60)) % 60);
let seconds = Math.floor((updatedTime / 1000) % 60);
let ms = Math.floor((updatedTime % 1000) / 100);

hours = (hours < 10) ? "0" + hours : hours;
minutes = (minutes < 10) ? "0" + minutes : minutes;
seconds = (seconds < 10) ? "0" + seconds : seconds;

document.getElementById("display").innerText =
    hours + ":" + minutes + ":" + seconds + "." + ms;
}
