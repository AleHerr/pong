import { describe, it, expect } from 'vitest';
import { checkPaddleCollision } from '../collision.js';

describe('paddle collision', () => {
  const paddle = {
    x: 150,
    y: 550,
    width: 100,
    height: 15,
  };

  it('should detect collision', () => {
    const ball = {
      x: 200,
      y: 545,
      radius: 10,
    };

    expect(checkPaddleCollision(ball, paddle)).toBe(true);
  });

  it('should not detect collision when ball is far away', () => {
    const ball = {
      x: 50,
      y: 100,
      radius: 10,
    };

    expect(checkPaddleCollision(ball, paddle)).toBe(false);
  });
});
