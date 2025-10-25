let scoreDisplay = document.getElementById("score-display");
let gameContainer = document.getElementById("game-container");
let colors = [
  "#4FC3F7", // Sky Blue
  "#81C784", // Lime Green
  "#FFD54F", // Sunflower Yellow
  "#FF8A65", // Coral
  "#BA68C8", // Lavender
  "#4DD0E1", // Aqua
  "#FFB74D", // Peach
  "#F06292", // Rose Pink
  "#1DE9B6", // Turquoise
  "#FFCA28", // Amber
  "#673AB7", // Deep Purple
  "#E53935"  // Crimson
];
let score = 0;

function createColorBox(color) {
  let box = document.createElement("div");
  box.classList.add("color-box");
  box.style.backgroundColor = color;
  box.addEventListener("click", checkColor);
  gameContainer.appendChild(box);
  return box;
}

function checkColor(event) {
  let clickedBox = event.target;
  let randomColor = colors[Math.floor(Math.random() * colors.length)];
  if (clickedBox.style.backgroundColor === randomColor) {
    score++;
    scoreDisplay.textContent = `Score : ${score} `;
    alert("Yay! You match the color! 🎉 ");
  } else {
    alert(`Oops! the color was ${randomColor} .Try again 😊`);
  }
}
for (let i = 0; i < colors.length; i++) {
  createColorBox(colors[i]);
}
