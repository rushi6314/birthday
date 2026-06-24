// Name saving UI and localStorage removed per user request.

const canvas = document.querySelector("[data-confetti]");
const context = canvas ? canvas.getContext("2d") : null;
let pieces = [];
const colors = ["#e84d6a", "#ff7a59", "#f5b642", "#58c7a7", "#4f7cff", "#7556d9"];

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth * window.devicePixelRatio;
  canvas.height = window.innerHeight * window.devicePixelRatio;
  context.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
}

function fireConfetti(amount = 90) {
  if (!context) return;
  for (let index = 0; index < amount; index += 1) {
    pieces.push({
      x: Math.random() * window.innerWidth,
      y: -20 - Math.random() * window.innerHeight * 0.25,
      size: 5 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: 2 + Math.random() * 5,
      drift: -2 + Math.random() * 4,
      spin: Math.random() * Math.PI,
      spinSpeed: -0.18 + Math.random() * 0.36
    });
  }
}

function animateConfetti() {
  if (!context) return;
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  pieces = pieces.filter((piece) => piece.y < window.innerHeight + 30);
  pieces.forEach((piece) => {
    piece.y += piece.speed;
    piece.x += piece.drift;
    piece.spin += piece.spinSpeed;
    context.save();
    context.translate(piece.x, piece.y);
    context.rotate(piece.spin);
    context.fillStyle = piece.color;
    context.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.58);
    context.restore();
  });
  requestAnimationFrame(animateConfetti);
}

resizeCanvas();
animateConfetti();
window.addEventListener("resize", resizeCanvas);
window.addEventListener("load", () => fireConfetti(80));

document.querySelectorAll("[data-burst]").forEach((button) => {
  button.addEventListener("click", () => fireConfetti(150));
});

const openGift = document.querySelector("[data-open-gift]");
const gift = document.querySelector("[data-gift]");
const message = document.querySelector("[data-surprise-message]");
if (openGift && gift && message) {
  const stage = gift.closest(".gift-stage");
  openGift.addEventListener("click", () => {
    stage.classList.add("open");
    openGift.textContent = "Gift opened";
    fireConfetti(220);
  });
}
