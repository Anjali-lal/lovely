
function answerQuestion(choice) {
  const message = document.getElementById("answer-message");

  if (!message) return;

  if (choice === "me") {
    message.textContent = "The confidence! Someone needs a reality check. 😂";
  } else if (choice === "you") {
    message.textContent = "Correct answer. Excellent taste, by the way. 🤭";
  } else {
    message.textContent = "Okay, that was suspiciously sweet. 🥹❤️";
  }
}


function openSecret() {
  const letter = document.getElementById("secret-letter");
  const button = document.querySelector(".envelope-button");

  if (!letter || !button) return;

  letter.classList.add("show");
  button.style.display = "none";

  // Create floating hearts
  for (let i = 0; i < 18; i++) {
    const heart = document.createElement("span");

    heart.textContent = ["♡", "♥", "✧"][i % 3];
    heart.className = "floating-heart";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDelay = Math.random() * 2 + "s";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 5000);
  }

  letter.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

/* FLOATING DECORATIONS ON EVERY PAGE */

const decorations = [
  "♡", "♥", "❤", "💕",
  "✧", "✦", "⋆", "✨",
  "☆", "★", "˚", "ღ",
  "❀", "🩷", "💗"
];

function createDecoration() {
  const item = document.createElement("span");

  item.className = "ambient-decoration";
  item.textContent =
    decorations[Math.floor(Math.random() * decorations.length)];

  item.style.left = Math.random() * 100 + "vw";
  item.style.bottom = "-30px";
  item.style.fontSize = (12 + Math.random() * 20) + "px";
  item.style.animationDuration = (7 + Math.random() * 6) + "s";

  document.body.appendChild(item);

  setTimeout(() => item.remove(), 13000);
}

setInterval(createDecoration, 1100);

/* =================================
   MAGICAL CURSOR SPARKLES
================================= */

const sparkleSymbols = ["✦", "✧", "♡", "⋆", "✨"];

document.addEventListener("mousemove", function (event) {
  if (Math.random() > 0.75) return;

  createSparkle(event.clientX, event.clientY);
});

document.addEventListener("click", function (event) {
  for (let i = 0; i < 7; i++) {
    const x = event.clientX + (Math.random() - 0.5) * 100;
    const y = event.clientY + (Math.random() - 0.5) * 100;

    createSparkle(x, y);
  }
});

function createSparkle(x, y) {
  const sparkle = document.createElement("span");

  sparkle.className = "cursor-sparkle";

  sparkle.textContent =
    sparkleSymbols[Math.floor(Math.random() * sparkleSymbols.length)];

  sparkle.style.left = x + "px";
  sparkle.style.top = y + "px";

  document.body.appendChild(sparkle);

  setTimeout(function () {
    sparkle.remove();
  }, 1000);
}


