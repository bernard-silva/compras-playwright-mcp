import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'https://www.saucedemo.com',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    // Padrão: Chrome instalado na máquina (não precisa baixar navegador).
    // Opcional: PW_CHANNEL=chromium usa o Chromium do Playwright; msedge usa o Edge.
    channel: process.env.PW_CHANNEL || 'chrome',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
