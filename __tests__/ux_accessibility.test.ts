import fs from 'fs';
import path from 'path';

describe('UX Accessibility Checks', () => {
  beforeAll(() => {
    // Read the index.html file
    const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');
    document.documentElement.innerHTML = html;
  });

  test('All .icon-btn and .glass-btn should have a non-empty aria-label', () => {
    const buttons = document.querySelectorAll('.icon-btn, .glass-btn');
    buttons.forEach((btn) => {
      const ariaLabel = btn.getAttribute('aria-label');
      expect(ariaLabel).toBeTruthy();
      expect(ariaLabel?.trim().length).toBeGreaterThan(0);
    });
  });

  test('All .tooltip-container should have a tooltip element with role="tooltip"', () => {
      const containers = document.querySelectorAll('.tooltip-container');
      containers.forEach(container => {
          const tooltip = container.querySelector('.tooltip');
          expect(tooltip).toBeTruthy();
          expect(tooltip?.getAttribute('role')).toBe('tooltip');
      });
  });
});
