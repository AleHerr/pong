/* Draw the ball */
export function drawBall(ctx, ball) {
  ctx.beginPath();
  ctx.fillStyle = 'white';
  ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
  ctx.fill();
}

/* Draw the paddle */
export function drawPaddle(ctx, paddle) {
  ctx.fillStyle = 'red';
  ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);
}

/* Draw canvas border */
export function drawBorder(ctx, canvas) {
  ctx.strokeStyle = 'white';
  ctx.lineWidth = 4;
  ctx.strokeRect(0, 0, canvas.width, canvas.height);
}
