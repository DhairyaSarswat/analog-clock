const hourHand = document.querySelector(".hour-hand");
const minuteHand = document.querySelector(".minute-hand");
const secondHand = document.querySelector(".second-hand");

function updateClock() {
    const now = new Date();

    const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
    const minutes = now.getMinutes() + seconds / 60;
    const hours = (now.getHours() % 12) + minutes / 60;

    if (secondHand) {
        secondHand.style.transform = `rotate(${seconds * 6}deg)`;
    }

    if (minuteHand) {
        minuteHand.style.transform = `rotate(${minutes * 6}deg)`;
    }

    if (hourHand) {
        hourHand.style.transform = `rotate(${hours * 30}deg)`;
    }
}

updateClock();
setInterval(updateClock, 100);