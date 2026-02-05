import { describe, it, expect } from 'vitest';
import { showStartButton, hideStartButton } from '../start-button.js';

describe('UI helpers', () => {
  it('should show start button', () => {
    const button = { style: { display: 'none' } };

    showStartButton(button);

    expect(button.style.display).toBe('block');
  });

  it('should hide start button', () => {
    const button = { style: { display: 'block' } };

    hideStartButton(button);

    expect(button.style.display).toBe('none');
  });
});
