// Techy lines animation
const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");

let width = window.innerWidth;
let height = window.innerHeight;
canvas.width = width;
canvas.height = height;

let lines = [];

function createLine() {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    length: Math.random() * 100 + 50,
    speed: Math.random() * 0.5 + 0.2,
  };
}

for (let i = 0; i < 80; i++) {
  lines.push(createLine());
}

function animateLines() {
  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = "#00ffd5";
  ctx.lineWidth = 0.5;

  lines.forEach((line) => {
    ctx.beginPath();
    ctx.moveTo(line.x, line.y);
    ctx.lineTo(line.x + line.length, line.y);
    ctx.stroke();

    line.x += line.speed;
    if (line.x > width) {
      line.x = 0;
      line.y = Math.random() * height;
    }
  });

  requestAnimationFrame(animateLines);
}

animateLines();

window.addEventListener("resize", () => {
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width;
  canvas.height = height;
});
