
// Our starting date: April 21, 2026 at 10:59 PM
// Philippine time (UTC+8)

const startDate = new Date("2026-04-21T22:59:00+08:00");

function updateTimer() {
    const now = new Date();
    let difference = now - startDate;

    if (difference < 0) {
        document.getElementById("days").textContent = "0";
        document.getElementById("hours").textContent = "0";
        document.getElementById("minutes").textContent = "0";
        document.getElementById("seconds").textContent = "0";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateTimer();
setInterval(updateTimer, 1000);


// Clickable gifts

const messages = {
    1: "🎄Mahal, My Christmas wish is to spend more beautiful moments with you especially when we meet na po. You are my favorite gift from God. ❤️",

    2: "💝 Love, If I could choose someone all over again, I would still choose you. Every single time.",

    3: "🎀 Asawa ko, My New Year's resolution is to love you more, support you, and make more memories together with you my love. Iloveyousosomuch!"
};

function showGift(number) {
    const message = document.getElementById("giftMessage");

    message.style.display = "block";
    message.textContent = messages[number];
}


// Open and close love letter

function openLetter() {
    const letter = document.getElementById("loveLetter");

    if (letter.style.display === "block") {
        letter.style.display = "none";
    } else {
        letter.style.display = "block";
    }
}


// Falling snow

function createSnow() {
    const snow = document.createElement("div");

    snow.className = "snow";
    snow.textContent = "❄";
    snow.style.left = Math.random() * 100 + "vw";
    snow.style.animationDuration = (Math.random() * 5 + 5) + "s";
    snow.style.fontSize = (Math.random() * 12 + 10) + "px";

    document.body.appendChild(snow);

    setTimeout(() => {
        snow.remove();
    }, 10000);
}

setInterval(createSnow, 300);
