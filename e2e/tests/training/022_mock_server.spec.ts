// @ts-check
import { test, expect } from '@playwright/test';

// The Battery Status API is a browser JavaScript API (navigator.getBattery()),
// not an HTTP endpoint: https://developer.mozilla.org/en-US/docs/Web/API/BatteryManager
// There is no public page that displays it, so we serve a small one ourselves.
const BATTERY_PAGE_URL = 'https://battery.test/';
const BATTERY_PAGE_HTML = `<!DOCTYPE html>
<html>
  <body>
    <h1>Battery</h1>
    <p>Level: <span class="battery-percentage"></span></p>
    <p>Power source: <span class="battery-status"></span></p>
    <p>Fully charged in: <span class="battery-fully"></span></p>
    <script>
      const hhmm = seconds => {
        if (!Number.isFinite(seconds)) return '--:--';
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
      };
      navigator.getBattery().then(battery => {
        document.querySelector('.battery-percentage').textContent = Math.round(battery.level * 100) + '%';
        document.querySelector('.battery-status').textContent = battery.charging ? 'Adapter' : 'Battery';
        document.querySelector('.battery-fully').textContent = hhmm(battery.chargingTime);
      });
    </script>
  </body>
</html>`;

// Configure mock API before each test.
test.beforeEach(async ({ page }) => {
  // Serve the battery page for our fake URL (no real server needed).
  await page.route(BATTERY_PAGE_URL, route =>
    route.fulfill({ contentType: 'text/html', body: BATTERY_PAGE_HTML }),
  );

  // Runs in the page before any of its scripts, so the page sees the mock.
  await page.addInitScript(() => {
    const mockBattery = {
      level: 0.90,
      charging: true,
      chargingTime: 1800, // seconds
      dischargingTime: Infinity,
      addEventListener: () => { }
    };
    // Override the method to always return mock battery info.
    // @ts-ignore - getBattery is not in TypeScript's Navigator type
    window.navigator.getBattery = async () => mockBattery;
  });
});

test('show battery status', async ({ page }) => {
  await page.goto(BATTERY_PAGE_URL);
  await expect(page.locator('.battery-percentage')).toHaveText('90%');
  await expect(page.locator('.battery-status')).toHaveText('Adapter');
  await expect(page.locator('.battery-fully')).toHaveText('00:30');
});
