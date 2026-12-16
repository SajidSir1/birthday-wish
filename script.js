
const heartBox = document.getElementById("hearts");
const starBox = document.getElementById("stars");

// Floating Hearts
function createHeart() {
    const heart = document.createElement("span");

    heart.className = "heart";
    heart.innerHTML = Math.random() > 0.5 ? "♡" : "♥";

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.animationDuration = (5 + Math.random() * 6) + "s";

    heartBox.appendChild(heart);

    setTimeout(() => heart.remove(), 12000);
}

setInterval(createHeart, 400);

// Stars
for (let i = 0; i < 80; i++) {
    const star = document.createElement("span");

    star.className = "star";

    const size = Math.random() * 3 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 2 + "s";

    starBox.appendChild(star);
}

// Open Birthday Letter
function showLetter() {
    document.getElementById("overlay").classList.add("show");
}

// Close Birthday Letter
function closeLetter() {
    document.getElementById("overlay").classList.remove("show");
}

// Gift
function makeHearts() {
    for (let i = 0; i < 25; i++) {
        setTimeout(createHeart, i * 100);
    }
}
