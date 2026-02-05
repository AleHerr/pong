import './style.css';

import { resetBall, updateBall } from './ball.js';
import { movePaddle } from './paddle.js';
import { checkPaddleCollision } from './collision.js';
import { drawBall, drawPaddle, drawBorder } from './renderer.js';
import { showStartButton, hideStartButton } from './start-button.js';

const canvas = document.getElementById('pong');
const ctx = canvas.getContext('2d');
const startBtn = document.getElementById('startBtn');

canvas.width = 400;
canvas.height = 600;

let isRunning = false;

const ball = {
  x: canvas.width / 2,
  y: 0,
  radius: 10,
  dx: 0,
  dy: 0,
};

const paddle = {
  width: 100,
  height: 15,
  x: (canvas.width - 100) / 2,
  y: canvas.height - 30,
};

function startGame() {
  resetBall(ball, canvas);
  isRunning = true;
  hideStartButton(startBtn);
}

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (isRunning) {
    updateBall(ball, canvas);

    if (checkPaddleCollision(ball, paddle)) {
      ball.dy *= -1;
      const hitRatio = (ball.x - paddle.x) / paddle.width - 0.5;
      ball.dx = hitRatio * 8;
    }

    if (ball.y - ball.radius > canvas.height) {
      isRunning = false;
      showStartButton(startBtn);
    }
  }

  drawBall(ctx, ball);
  drawPaddle(ctx, paddle);
  drawBorder(ctx, canvas);

  requestAnimationFrame(gameLoop);
}

gameLoop();

canvas.addEventListener('mousemove', e => movePaddle(paddle, canvas, e));

startBtn.addEventListener('click', () => {
  if (!isRunning) startGame();
});

showStartButton(startBtn);
