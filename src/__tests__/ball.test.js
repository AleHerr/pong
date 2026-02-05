import { describe, it, expect, vi } from 'vitest';
import { resetBall, updateBall } from '../ball.js';

describe('ball logic', () => {
  const canvas = { width: 400, height: 600 };

  it('should reset ball to top center with downward movement', () => {
    const ball = { x: 0, y: 0, radius: 10, dx: 0, dy: 0 };

    resetBall(ball, canvas);

    expect(ball.x).toBe(200);
    expect(ball.y).toBe(ball.radius + 2);
    expect(Math.abs(ball.dx)).toBe(4);
    expect(ball.dy).toBe(4);
  });

  it('should move the ball', () => {
    const ball = { x: 100, y: 100, radius: 10, dx: 2, dy: 3 };

    updateBall(ball, canvas);

    expect(ball.x).toBe(102);
    expect(ball.y).toBe(103);
  });

  it('should bounce from left wall', () => {
    const ball = { x: 10, y: 100, radius: 10, dx: -4, dy: 0 };

    updateBall(ball, canvas);

    expect(ball.dx).toBe(4);
  });

  it('should bounce from right wall', () => {
    const ball = { x: 390, y: 100, radius: 10, dx: 4, dy: 0 };

    updateBall(ball, canvas);

    expect(ball.dx).toBe(-4);
  });

  it('should bounce from ceiling', () => {
    const ball = { x: 200, y: 10, radius: 10, dx: 0, dy: -4 };

    updateBall(ball, canvas);

    expect(ball.dy).toBe(4);
  });
});
