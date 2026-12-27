// Tapping the A and the V makes them jump and throws confetti.
const duo = document.querySelector(".duo");
const colors = ["#ff6420", "#2a3be0", "#ffd52e", "#ffffff"];
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function throwPiece(x, y) {
  const piece = document.createElement("i");
  piece.className = "confetti";
  piece.style.left = `${x}px`;
  piece.style.top = `${y}px`;
  piece.style.background = colors[Math.floor(Math.random() * colors.length)];
  document.body.append(piece);

  const across = (Math.random() - 0.5) * Math.min(innerWidth, 900);
  const up = -120 - Math.random() * 260;
  const turn = (Math.random() - 0.5) * 1440;
  piece.animate(
    [
      { transform: "translate(0, 0)", easing: "cubic-bezier(0.1, 0.7, 0.4, 1)" },
      { transform: `translate(${across * 0.7}px, ${up}px) rotate(${turn / 2}deg)`, offset: 0.35, easing: "cubic-bezier(0.5, 0, 0.9, 0.6)" },
      { transform: `translate(${across}px, ${innerHeight}px) rotate(${turn}deg)` },
    ],
    { duration: 1800 + Math.random() * 900 }
  ).onfinish = () => piece.remove();
}

duo.addEventListener("click", () => {
  if (reducedMotion.matches) return;

  const box = duo.getBoundingClientRect();
  for (let i = 0; i < 40; i++) {
    throwPiece(box.left + box.width / 2, box.top + box.height / 2);
  }

  duo.querySelector(".letters").animate(
    [
      { transform: "none" },
      { transform: "scale(1.05, 0.88) translateY(6%)" },
      { transform: "translateY(-16%)" },
      { transform: "none" },
    ],
    { duration: 520, easing: "ease-out" }
  );
});
