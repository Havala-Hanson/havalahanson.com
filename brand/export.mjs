// Rebuilds the PNG files from the artwork in this folder.
// Needs Microsoft Edge and playwright-core (npm install --no-save playwright-core).
// Run from the project root: node brand/export.mjs
import { chromium } from 'playwright-core';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import sharp from 'sharp';

const url = (f) => pathToFileURL(resolve('brand', f)).href;
const b = await chromium.launch({ channel: 'msedge' });
const card = await b.newPage({ viewport: { width: 1200, height: 630 } });
await card.goto(url('social-card.html'));
await card.evaluate(() => document.fonts.ready);
await card.screenshot({ path: 'public/social-card.png' });
const lock = await b.newPage({ viewport: { width: 1200, height: 500 }, deviceScaleFactor: 3 });
await lock.goto(url('lockup.html'));
await lock.evaluate(() => document.fonts.ready);
for (const c of ['burgundy', 'ivory']) {
  await lock.locator('#' + c).screenshot({ path: `brand/logo-name-${c}.png`, omitBackground: true });
  await sharp(`brand/logo-${c}.svg`, { density: 300 }).resize(1600).png().toFile(`brand/logo-${c}.png`);
}
await b.close();
await sharp('public/favicon.svg', { density: 400 }).resize(180).flatten({ background: '#76263E' }).png().toFile('public/apple-touch-icon.png');
