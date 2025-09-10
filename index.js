const cellSize = 20;
let snake = [{x: 100, y: 100}];     // Start with one segment
let direction = "right";            // Initial movement
let food = randomFood();
let score = 0;
let gameOver = false;

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" && direction !== "down") direction = "up";
  if (e.key === "ArrowDown" && direction !== "up") direction = "down";
  if (e.key === "ArrowLeft" && direction !== "right") direction = "left";
  if (e.key === "ArrowRight" && direction !== "left") direction = "right";
});

function randomFood() {
  const maxCells = 400 / cellSize;
  return {
    x: Math.floor(Math.random() * maxCells) * cellSize,
    y: Math.floor(Math.random() * maxCells) * cellSize
  };
}

function update() {
  if (gameOver) return;

  // Get current head
  const head = snake[0];
  let newHead = {x: head.x, y: head.y};

  if (direction === "up") newHead.y -= cellSize;
  if (direction === "down") newHead.y += cellSize;
  if (direction === "left") newHead.x -= cellSize;
  if (direction === "right") newHead.x += cellSize;

  // Wall collision
  if(newHead.x < 0) newHead.x = 400 - cellSize;
  if(newHead.x >= 400) newHead.x = 0;
  if(newHead.y < 0) newHead.y = 400 - cellSize;
  if(newHead.y >= 400) newHead.y = 0;

  // Self-collision
  for (let i = 0; i < snake.length; i++) {
    if (snake[i].x === newHead.x && snake[i].y === newHead.y) {
      gameOver = true;
      return;
    }
  }

  // Add new head to snake
  snake.unshift(newHead);

  // Check food collision
  if (newHead.x === food.x && newHead.y === food.y) {
    score++;
    food = randomFood();  // Generate new food
  } else {
    snake.pop(); // Remove tail if no food eaten
  }
}

function draw() {
  graphics.clear();

  // Draw food
  graphics.drawRect(food.x, food.y, cellSize, cellSize, "red");

  // Draw snake
  snake.forEach(segment => {
    graphics.drawRect(segment.x, segment.y, cellSize, cellSize, "green");
  });

  // Draw score or game over text
  if (gameOver) {
    graphics.drawText("GAME OVER", 150, 200, "black", "20px Arial");
    graphics.drawText(`Score: ${score}`, 170, 230, "black");
  } else {
    graphics.drawText(`Score: ${score}`, 10, 20);
  }
}

function gameLoop() {
  update();
  draw();
  if (!gameOver) setTimeout(gameLoop, 150); // Snake speed
}

gameLoop();