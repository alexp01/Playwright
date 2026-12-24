import { defineConfig, devices } from '@playwright/test';
import fs from 'fs';
import os from 'os';
import path from 'path';

// The corporate Zscaler proxy re-signs HTTPS traffic. Browsers trust it via the macOS
// keychain, but Node (used by the `request` fixture) does not. Test workers are spawned
// after this file loads, so they inherit this setting and trust the Zscaler root.
const zscalerCert = path.join(os.homedir(), '.zscaler-root.pem');
if (!process.env.NODE_EXTRA_CA_CERTS && fs.existsSync(zscalerCert)) {
  process.env.NODE_EXTRA_CA_CERTS = zscalerCert;
}

export default defineConfig({
  testDir: '.',
  testMatch: '**/*.@(spec|test).ts',
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    // Trailing slash matters: relative paths like 'api/products.php' resolve under /practice/
    baseURL: 'https://www.w3schools.com/playwright/practice/',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
