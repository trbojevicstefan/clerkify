#!/usr/bin/env node
/**
 * Generates the static brand images in public/ with Playwright (Chromium),
 * using the same self-hosted fonts as the site:
 *   public/og.png                       1200 x 630 Open Graph image
 *   public/apple-touch-icon.png         180 x 180
 *   public/brand/clerkify-mark-512.png  512 x 512 (Organization logo in JSON-LD)
 *   public/favicon.ico                  32 x 32 (PNG inside an ICO container)
 * Run after changing the mark or the home H1:  npm run og
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';

const root = resolve(import.meta.dirname, '..');
const pub = join(root, 'public');
const font = (p) => readFileSync(join(root, 'node_modules', p)).toString('base64');

const besley = font('@fontsource-variable/besley/files/besley-latin-wght-normal.woff2');
const publicSans = font('@fontsource-variable/public-sans/files/public-sans-latin-wght-normal.woff2');
const mono = font('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2');

const mark = readFileSync(join(pub, 'brand', 'clerkify-mark.svg'), 'utf8');
const markInner = mark.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');

const fonts = `
  @font-face { font-family: 'Besley Variable'; src: url(data:font/woff2;base64,${besley}) format('woff2'); font-weight: 400 900; }
  @font-face { font-family: 'Public Sans Variable'; src: url(data:font/woff2;base64,${publicSans}) format('woff2'); font-weight: 100 900; }
  @font-face { font-family: 'IBM Plex Mono'; src: url(data:font/woff2;base64,${mono}) format('woff2'); font-weight: 500; }
`;

const ogHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
${fonts}
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { width: 1200px; height: 630px; }
body {
  background: #ffffff;
  color: #0f1419;
  font-family: 'Public Sans Variable', sans-serif;
  -webkit-font-smoothing: antialiased;
  position: relative;
  overflow: hidden;
}
.frame { position: absolute; inset: 0; padding: 64px 80px 56px; display: flex; flex-direction: column; }
.lockup { display: flex; align-items: center; gap: 16px; }
.lockup svg { width: 52px; height: 52px; display: block; }
.word { font-family: 'Besley Variable', serif; font-weight: 600; font-size: 36px; letter-spacing: -0.01em; transform: translateY(-1px); }
.by { margin-left: 6px; padding-left: 20px; border-left: 1px solid #d6d2c7; font-size: 21px; color: #5c6570; line-height: 30px; }
.copy { margin-top: auto; }
.eyebrow { font-size: 17px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #15503e; }
h1 {
  margin-top: 22px;
  font-family: 'Besley Variable', serif;
  font-weight: 500;
  font-size: 70px;
  line-height: 1.08;
  letter-spacing: -0.012em;
}
h1 span { display: block; }
.hl {
  display: inline;
  background-image: linear-gradient(#ffe680, #ffe680);
  background-repeat: no-repeat;
  background-position: 0 86%;
  background-size: 100% 0.46em;
  padding: 0 0.06em;
  margin: 0 -0.06em;
}
.foot {
  margin-top: 44px;
  padding-top: 22px;
  border-top: 1px solid #e6e3db;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 20px;
  color: #5c6570;
}
.foot b { color: #0f1419; font-weight: 600; }
.stamp {
  font-family: 'IBM Plex Mono', monospace;
  font-weight: 500;
  font-size: 16px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #15503e;
  border: 2px solid #1d6a52;
  border-radius: 5px;
  padding: 8px 14px;
  transform: rotate(-2deg);
}
.stamp i { font-style: normal; color: #1d6a52; margin: 0 6px; }
</style></head><body><div class="frame">
  <div class="lockup">
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">${markInner}</svg>
    <span class="word">Clerkify</span>
    <span class="by">by n8n Lab</span>
  </div>
  <div class="copy">
    <p class="eyebrow">AI clerks for law firms</p>
    <h1><span>You already did the work.</span><span>We make sure <span class="hl">it gets billed.</span></span></h1>
  </div>
  <div class="foot">
    <span><b>clerkify.io</b> &nbsp;·&nbsp; Attorney approval on every entry</span>
    <span class="stamp">Approved<i>·</i>Posted to Smokeball</span>
  </div>
</div></body></html>`;

// A square icon: full-bleed green (iOS rounds the corners itself), mark scaled to fill.
const squareIcon = (size, rounded) => `<!doctype html><html><head><style>
* { margin: 0; } html, body { width: ${size}px; height: ${size}px; background: transparent; }
svg { display: block; width: ${size}px; height: ${size}px; }
</style></head><body>
<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">${
  rounded ? markInner : markInner.replace(/rx="[\d.]+"/, 'rx="0"')
}</svg></body></html>`;

function pngToIco(png) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  const entry = Buffer.alloc(16);
  entry.writeUInt8(32, 0);
  entry.writeUInt8(32, 1);
  entry.writeUInt8(0, 2);
  entry.writeUInt8(0, 3);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(png.length, 8);
  entry.writeUInt32LE(22, 12);
  return Buffer.concat([header, entry, png]);
}

let browser;
try {
  try {
    browser = await chromium.launch();
  } catch {
    browser = await chromium.launch({ channel: 'msedge' });
  }
  const shot = async (html, width, height, opts = {}) => {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const buf = await page.screenshot({ type: 'png', omitBackground: Boolean(opts.transparent) });
    await page.close();
    return buf;
  };

  writeFileSync(join(pub, 'og.png'), await shot(ogHtml, 1200, 630));
  writeFileSync(join(pub, 'apple-touch-icon.png'), await shot(squareIcon(180, false), 180, 180));
  writeFileSync(join(pub, 'brand', 'clerkify-mark-512.png'), await shot(squareIcon(512, true), 512, 512, { transparent: true }));
  writeFileSync(join(pub, 'favicon.ico'), pngToIco(await shot(squareIcon(32, true), 32, 32, { transparent: true })));
  console.log('Wrote public/og.png, public/apple-touch-icon.png, public/brand/clerkify-mark-512.png, public/favicon.ico');
} finally {
  await browser?.close();
}
