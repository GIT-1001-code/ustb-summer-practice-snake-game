const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const statusEl = document.getElementById("status");
const startButton = document.getElementById("startButton");
const restartButton = document.getElementById("restartButton");

const gridSize = 24;
const tileCount = canvas.width / gridSize;
const tickMs = 130;

let snake;
let food;
let direction;
let nextDirection;
let score;
let timerId;
let isRunning;
let isGameOver;

function resetGame() {
  snake = [
    { x: 9, y: 10 },
    { x: 8, y: 10 },
    { x: 7, y: 10 }
  ];
  direction = { x: 1, y: 0 };
  nextDirection = { x: 1, y: 0 };
  score = 0;
  isRunning = false;
  isGameOver = false;
  food = createFood();
  updateScore();
  setStatus("点击开始游戏。");
  draw();
}

function startGame() {
  if (isRunning) {
    return;
  }

  if (isGameOver) {
    resetGame();
  }

  isRunning = true;
  setStatus("游戏进行中。");
  timerId = window.setInterval(update, tickMs);
}

function restartGame() {
  stopTimer();
  resetGame();
  startGame();
}

function stopTimer() {
  if (timerId) {
    window.clearInterval(timerId);
    timerId = null;
  }
}

function update() {
  direction = nextDirection;

  const head = {
    x: snake[0].x + direction.x,
    y: snake[0].y + direction.y
  };

  if (hasCollision(head)) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score += 10;
    updateScore();
    food = createFood();
  } else {
    snake.pop();
  }

  draw();
}

function hasCollision(head) {
  const hitsWall = head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount;
  const hitsSelf = snake.some((part) => part.x === head.x && part.y === head.y);
  return hitsWall || hitsSelf;
}

function createFood() {
  let candidate;

  do {
    candidate = {
      x: Math.floor(Math.random() * tileCount),
      y: Math.floor(Math.random() * tileCount)
    };
  } while (snake.some((part) => part.x === candidate.x && part.y === candidate.y));

  return candidate;
}

function draw() {
  ctx.fillStyle = "#111827";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  drawGrid();
  drawFood();
  drawSnake();
}

function drawGrid() {
  ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
  ctx.lineWidth = 1;

  for (let i = 0; i <= tileCount; i += 1) {
    const pos = i * gridSize;
    ctx.beginPath();
    ctx.moveTo(pos, 0);
    ctx.lineTo(pos, canvas.height);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, pos);
    ctx.lineTo(canvas.width, pos);
    ctx.stroke();
  }
}

function drawFood() {
  ctx.fillStyle = "#ef4444";
  ctx.fillRect(food.x * gridSize + 4, food.y * gridSize + 4, gridSize - 8, gridSize - 8);
}

function drawSnake() {
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#22c55e" : "#86efac";
    ctx.fillRect(part.x * gridSize + 2, part.y * gridSize + 2, gridSize - 4, gridSize - 4);
  });
}

function endGame() {
  stopTimer();
  isRunning = false;
  isGameOver = true;
  setStatus(`游戏结束，最终得分：${score}。点击重新开始再玩一次。`);
}

function updateScore() {
  scoreEl.textContent = String(score);
}

function setStatus(message) {
  statusEl.textContent = message;
}

function changeDirection(newDirection) {
  const isReverse = newDirection.x + direction.x === 0 && newDirection.y + direction.y === 0;

  if (!isReverse) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", (event) => {
  const keyMap = {
    ArrowUp: { x: 0, y: -1 },
    w: { x: 0, y: -1 },
    W: { x: 0, y: -1 },
    ArrowDown: { x: 0, y: 1 },
    s: { x: 0, y: 1 },
    S: { x: 0, y: 1 },
    ArrowLeft: { x: -1, y: 0 },
    a: { x: -1, y: 0 },
    A: { x: -1, y: 0 },
    ArrowRight: { x: 1, y: 0 },
    d: { x: 1, y: 0 },
    D: { x: 1, y: 0 }
  };

  if (keyMap[event.key]) {
    event.preventDefault();
    changeDirection(keyMap[event.key]);
  }
});

startButton.addEventListener("click", startGame);
restartButton.addEventListener("click", restartGame);

resetGame();
