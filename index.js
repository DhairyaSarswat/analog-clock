const hourHand = document.querySelector(".hour-hand");
const minuteHand = document.querySelector(".minute-hand");
const secondHand = document.querySelector(".second-hand");
const ticksContainer = document.querySelector(".ticks");
const digitalTime = document.querySelector("#digital-time");
const dateLabel = document.querySelector("#date-label");
const zoneLabel = document.querySelector("#zone-label");

function createTicks() {
    if (!ticksContainer) return;

    for (let index = 0; index < 60; index += 1) {
        const tick = document.createElement("span");
        tick.className = index % 5 === 0 ? "tick major" : "tick";
        tick.style.transform = `rotate(${index * 6}deg)`;
        ticksContainer.appendChild(tick);
    }
}

function pad(value) {
    return String(value).padStart(2, "0");
}

function updateClock() {
    const now = new Date();

    const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
    const minutes = now.getMinutes() + seconds / 60;
    const hours = (now.getHours() % 12) + minutes / 60;

    if (secondHand) secondHand.style.transform = `rotate(${seconds * 6}deg)`;
    if (minuteHand) minuteHand.style.transform = `rotate(${minutes * 6}deg)`;
    if (hourHand) hourHand.style.transform = `rotate(${hours * 30}deg)`;

    if (digitalTime) {
        const timeText = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
        digitalTime.textContent = timeText;
        digitalTime.dateTime = now.toISOString();
    }

    if (dateLabel) {
        dateLabel.textContent = `${pad(now.getDate())} · ${pad(now.getMonth() + 1)} · ${now.getFullYear()}`;
    }

    if (zoneLabel) {
        const offsetMinutes = -now.getTimezoneOffset();
        const sign = offsetMinutes >= 0 ? "+" : "−";
        const absoluteMinutes = Math.abs(offsetMinutes);
        const hoursOffset = Math.floor(absoluteMinutes / 60);
        const minutesOffset = absoluteMinutes % 60;
        zoneLabel.textContent = `UTC ${sign}${pad(hoursOffset)}${minutesOffset ? ':' + pad(minutesOffset) : ''}`;
    }
}

createTicks();
updateClock();
setInterval(updateClock, 50);