// === Step 1: Game state ===
let player = { x: 50, y: 50, size: 20, speed: 5 };
let goal = { x: 300, y: 300, size: 20 };
let score = 0;
let keys = {};

// === Step 2: Handle input ===
document.addEventListener("keydown", e => keys[e.key] = true);
document.addEventListener("keyup", e => keys[e.key] = false);

// === Step 3: Update positions ===
function update() {
  if (keys["ArrowUp"]) player.y -= player.speed;
  if (keys["ArrowDown"]) player.y += player.speed;
  if (keys["ArrowLeft"]) player.x -= player.speed;
  if (keys["ArrowRight"]) player.x += player.speed;

  // Keep player within canvas bounds
  player.x = Math.max(0, Math.min(player.x, 400 - player.size));
  player.y = Math.max(0, Math.min(player.y, 400 - player.size));

  // Collision detection with goal
  if (Math.abs(player.x - goal.x) < player.size &&
      Math.abs(player.y - goal.y) < player.size) {
    score++;
    // Move goal to a random new position
    goal.x = Math.random() * (400 - goal.size);
    goal.y = Math.random() * (400 - goal.size);
  }
}

// === Step 4: Draw everything ===
function draw() {
  graphics.clear();
  graphics.drawRect(goal.x, goal.y, goal.size, goal.size, "green");
  graphics.drawRect(player.x, player.y, player.size, player.size, "blue");
  graphics.drawText(`Score: ${score}`, 10, 20);
}

// === Step 5: Game loop ===
function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();
