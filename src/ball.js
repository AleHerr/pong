/* Reset ball to initial position and speed */
export function resetBall(ball, canvas) {
  ball.x = canvas.width / 2;
  ball.y = ball.radius + 2;
  ball.dx = 4 * (Math.random() > 0.5 ? 1 : -1);
  ball.dy = 4;
}

/* Update ball position and handle wall collisions */
export function updateBall(ball, canvas) {
  ball.x += ball.dx;
  ball.y += ball.dy;

  // Left and right wall collision
  if (ball.x - ball.radius <= 0 || ball.x + ball.radius >= canvas.width) {
    ball.dx *= -1;
  }

  // Ceiling collision
  if (ball.y - ball.radius <= 0) {
    ball.dy *= -1;
  }
}
