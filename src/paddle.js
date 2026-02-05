/* Move paddle based on mouse position */
export function movePaddle(paddle, canvas, event) {
  const rect = canvas.getBoundingClientRect();
  paddle.x = event.clientX - rect.left - paddle.width / 2;

  // Clamp paddle inside canvas
  paddle.x = Math.max(0, Math.min(canvas.width - paddle.width, paddle.x));
}
