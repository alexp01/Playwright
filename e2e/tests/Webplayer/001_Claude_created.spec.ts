import { test, expect, Page } from '@playwright/test';

// Player x1o6qi has automatic recommendations enabled (More Content carousel).
const PLAYER_URL = 'https://geo.dailymotion.com/player/x1o6qi.html?video=xc7at8a';
const SEEK_TARGET = 20; // seconds

// "1:05" -> 65
const toSeconds = (label: string) =>
  label.trim().split(':').reduce((acc, part) => acc * 60 + Number(part), 0);

const elapsed = (page: Page) => page.getByRole('timer', { name: 'Elapsed time' });
const duration = (page: Page) => page.getByLabel('Duration', { exact: true });
const seekBar = (page: Page) => page.getByRole('slider', { name: 'Video progress' });
const videoTitle = (page: Page) => page.locator('.video_title_link .title');

const currentTime = async (page: Page) => toSeconds(await elapsed(page).innerText());

// The controls auto-hide; moving the mouse over the player brings them back.
const showControls = async (page: Page) => {
  await page.mouse.move(300, 300);
  await page.mouse.move(320, 320);
};

// Playback is running when the elapsed time keeps advancing.
const expectPlaybackProgresses = async (page: Page, timeout = 15_000) => {
  const start = await currentTime(page);
  await expect.poll(() => currentTime(page), { timeout }).toBeGreaterThan(start);
};

test('Webplayer: play, seek to 0:20, pick 2nd reco', async ({ page, browserName }) => {
  // Playwright's Firefox build can't decode this stream: the player shows "Playback error".
  test.skip(browserName === 'firefox', 'Playback error in Playwright Firefox (codec support)');
  test.setTimeout(2 * 60_000); // player load + possible ads

  await page.goto(PLAYER_URL);

  // 1. Video plays
  await expect(elapsed(page)).toBeVisible({ timeout: 60_000 });
  await expectPlaybackProgresses(page, 60_000);

  // 2. Seek to 0:20 with the seekbar (range input 0-100 = % of duration)
  const total = toSeconds(await duration(page).innerText());
  const seekPercent = Math.round((SEEK_TARGET / total) * 100);
  await showControls(page);
  await seekBar(page).fill(String(seekPercent));

  // 3. Timeline + seekbar updated, playback continues
  await expect.poll(() => currentTime(page)).toBeGreaterThanOrEqual(SEEK_TARGET - 1);
  expect(await currentTime(page)).toBeLessThan(SEEK_TARGET + 3);
  expect(Number(await seekBar(page).inputValue())).toBeGreaterThanOrEqual(seekPercent);
  await expectPlaybackProgresses(page);

  // 4. Open More Content and select the 2nd video in the reco carousel
  await showControls(page);
  await page.getByRole('button', { name: 'Recommended' }).click();
  const moreContent = page.getByRole('dialog', { name: 'More videos' });
  await expect(moreContent).toBeVisible();
  const secondCard = moreContent.getByTestId('carousel-video-card').nth(1);
  const selectedTitle = (await secondCard.getAttribute('aria-label'))!;
  await secondCard.click();

  await expect(videoTitle(page)).toHaveText(selectedTitle, { timeout: 60_000 });
  await expectPlaybackProgresses(page, 60_000);
});
