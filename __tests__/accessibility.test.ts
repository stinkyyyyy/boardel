import * as fs from 'fs';
import * as path from 'path';

describe('Accessibility Checks', () => {
  let html: string;

  beforeAll(() => {
    // Read the index.html file directly from the filesystem
    html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');
    // Set up the document body
    document.documentElement.innerHTML = html;
  });

  test('Main prompt input has aria-label', () => {
    const promptInput = document.getElementById('prompt-input');
    expect(promptInput).toBeTruthy();
    const ariaLabel = promptInput?.getAttribute('aria-label');
    expect(ariaLabel).toBe('Prompt input');
  });
});
