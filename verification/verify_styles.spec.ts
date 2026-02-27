import { test, expect } from '@playwright/test';
import path from 'path';

test('verify tooltip and focus styles', async ({ page }) => {
  // Load the index.html file directly
  // We need to set a background color because the app is transparent by default
  await page.setContent(`
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8" />
        <link rel="stylesheet" href="src/styles/tooltips.css" />
        <link rel="stylesheet" href="src/styles/main.css" />
        <style>
          body { background-color: #333; padding: 50px; }
          /* Ensure we can see the focus ring */
          :root { --accent: #0078d7; }
        </style>
      </head>
      <body>
        <div id="prompt-area">
          <div class="controls-column">
            <div class="tooltip-container">
              <button class="new-chat-toggle icon-btn" aria-label="New Chat">
                ➕
              </button>
              <span class="tooltip" role="tooltip">Open New Chat</span>
            </div>
            <div class="tooltip-container">
              <button class="theme-toggle icon-btn" aria-label="Toggle light/dark theme">
                🌙
              </button>
              <span class="tooltip" role="tooltip">Toggle theme</span>
            </div>
          </div>

          <div class="button-group" style="margin-top: 20px;">
            <div class="tooltip-container">
              <button class="glass-btn">
                Glass Button
              </button>
              <span class="tooltip" role="tooltip">Glass Button Tooltip</span>
            </div>
          </div>
        </div>
      </body>
    </html>
  `);

  // Focus the first button to verify focus ring and tooltip
  const newChatBtn = page.locator('.new-chat-toggle');
  await newChatBtn.focus();

  // Take a screenshot of the focused button with tooltip
  await page.screenshot({ path: 'verification/focus_tooltip_check.png' });

  // Verify tooltip visibility via CSS
  const tooltip = page.locator('.tooltip').first();
  await expect(tooltip).toBeVisible();

  // Focus the glass button to verify its focus ring
  const glassBtn = page.locator('.glass-btn');
  await glassBtn.focus();

  await page.screenshot({ path: 'verification/glass_focus_check.png' });
});
