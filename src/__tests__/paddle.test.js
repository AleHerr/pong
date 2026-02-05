import { describe, it, expect } from 'vitest';
import { movePaddle } from '../paddle.js';

describe('paddle movement', () => {
  const canvas = {
    width: 400,
    getBoundingClientRect: () => ({ left: 0 }),
  };

  it('should center paddle on mouse position', () => {
    const paddle = { width: 100, x: 0 };

    movePaddle(paddle, canvas, { clientX: 200 });

    expect(paddle.x).toBe(150);
  });

  it('should clamp paddle to left edge', () => {
    const paddle = { width: 100, x: 0 };

    movePaddle(paddle, canvas, { clientX: 0 });

    expect(paddle.x).toBe(0);
  });

  it('should clamp paddle to right edge', () => {
    const paddle = { width: 100, x: 0 };

    movePaddle(paddle, canvas, { clientX: 500 });

    expect(paddle.x).toBe(300);
  });
});
