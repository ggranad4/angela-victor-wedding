// Tapping the monogram scatters petals.
const monogram = document.querySelector(".monogram");
const colors = ["#c2371c", "#1d2763", "#f0b840", "#fff6ea"];
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function throwPetal(x, y) {
  const petal = document.createElement("i");
  petal.className = "petal";
  petal.style.left = `${x}px`;
  petal.style.top = `${y}px`;
  petal.style.background = colors[Math.floor(Math.random() * colors.length)];
  document.body.append(petal);

  const across = (Math.random() - 0.5) * Math.min(innerWidth, 900);
  const up = -120 - Math.random() * 260;
  const turn = (Math.random() - 0.5) * 720;
  petal.animate(
    [
      { transform: "translate(0, 0)", easing: "cubic-bezier(0.1, 0.7, 0.4, 1)" },
      { transform: `translate(${across * 0.7}px, ${up}px) rotate(${turn / 2}deg)`, offset: 0.3, easing: "cubic-bezier(0.4, 0, 0.8, 0.8)" },
      { transform: `translate(${across}px, ${innerHeight}px) rotate(${turn}deg)` },
    ],
    { duration: 2600 + Math.random() * 1400 }
  ).onfinish = () => petal.remove();
}

monogram.addEventListener("click", () => {
  if (reducedMotion.matches) return;

  const box = monogram.getBoundingClientRect();
  for (let i = 0; i < 32; i++) {
    throwPetal(box.left + box.width / 2, box.top + box.height / 2);
  }
});
