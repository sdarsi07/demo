// Simple graphics API to draw on the canvas
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const graphics = {
  clear: () => ctx.clearRect(0, 0, canvas.width, canvas.height),
  drawRect: (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  },
  drawText: (text, x, y, color = "black", font = "16px Arial") => {
    ctx.fillStyle = color;
    ctx.font = font;
    ctx.fillText(text, x, y);
  }
};