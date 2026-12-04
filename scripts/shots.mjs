#!/usr/bin/env node
/**
 * Build the site, serve dist/ on http://localhost:4319, and capture full-page
 * screenshots of routes at several widths into .shots/. The server and the
 * browser are always stopped at the end, also on errors and Ctrl+C.
 *
 * Usage:
 *   npm run shots                         # home page at 375, 768, 1280, 1536
 *   npm run shots -- / /security/         # several routes
 *   npm run shots -- / --widths=375,1024  # other widths
 *   npm run shots -- / --no-build         # reuse the current dist/
 *   npm run shots -- / --slices           # also cut each page into viewport-high slices
 *   npm run shots -- / --el="#calculator" # also capture one element per width
 *   npm run shots -- / --state=menu       # mobile menu open (widths < 1024)
 *   npm run shots -- / --state=panel      # practice-areas panel open (widths >= 1024)
 *   npm run shots -- / --motion           # do not emulate reduced motion
 *   npm run shots -- / --scale=2          # device pixel ratio (sharper element captures)
 *   npm run shots -- / --nojs             # JavaScript disabled
 *   npm run shots -- / --click="[data-goto='1']" --at=".hloop"   # click something first
 *   npm run shots -- / --widths=1366x768 --probe=".hloop-cap"        # where elements sit against the fold
 *   npm run shots -- / --motion --frames=1500,4000,7000   # viewport captures over time (loops)
 *   npm run shots -- / --motion --at="[data-story-step='4']|#calculator"   # viewport shots with each element centred
 *
 * Output names: .shots/<route>-<width>.png, e.g. home-375.png, security-1280.png.
 * Also reports console errors and any request to a host other than localhost.
 */
import { spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const dist = join(root, 'dist');
const outDir = join(root, '.shots');
const PORT = Number(process.env.SHOTS_PORT || 4319);
const ORIGIN = `http://localhost:${PORT}`;

const args = process.argv.slice(2);
const flag = (name) => args.find((a) => a === `--${name}` || a.startsWith(`--${name}=`));
const value = (name, fallback) => {
  const f = flag(name);
  return f && f.includes('=') ? f.slice(f.indexOf('=') + 1) : fallback;
};
// Git Bash rewrites "/security/" into "C:/Program Files/Git/security/": undo that,
// and accept bare names ("security") or "home".
const toRoute = (r) => {
  const msys = r.match(/^[A-Za-z]:[\\/].*?Git[\\/](.*)$/);
  let p = msys ? `/${msys[1]}` : r;
  p = p.replace(/\\/g, '/');
  if (p === 'home') p = '/';
  if (!p.startsWith('/')) p = `/${p}`;
  if (!p.endsWith('/') && !extname(p)) p = `${p}/`;
  return p;
};
const routes = args.filter((a) => !a.startsWith('--')).map(toRoute);
if (routes.length === 0) routes.push('/');
const defaultHeight = Number(value('height', '900'));
// --widths=375,1280x800,1366x768: a width, or WIDTHxHEIGHT for a specific viewport
const sizes = value('widths', '375,768,1280,1536')
  .split(',')
  .map((w) => w.trim())
  .filter(Boolean)
  .map((w) => {
    const [a, b] = w.split('x').map(Number);
    return { width: a, height: b || defaultHeight, tag: b ? `${a}x${b}` : String(a) };
  })
  .filter((v) => v.width > 0);
// --probe='sel1|sel2': print where each element sits relative to the first screen (no scrolling)
// --click='sel': click an element (e.g. a scene's dot) before the captures
const clickSel = value('click', '');
const probes = value('probe', '').split('|').map((x) => x.trim()).filter(Boolean);
const slices = Boolean(flag('slices'));
const element = value('el', '');
const state = value('state', '');
const motion = Boolean(flag('motion'));
const scale = Number(value('scale', '1'));
const nojs = Boolean(flag('nojs'));
// --at='sel1|sel2': scroll each element to the middle of the viewport and capture the viewport
const atList = value('at', '').split('|').map((x) => x.trim()).filter(Boolean);
// --frames=800,2500,6000: viewport captures at these times (ms) after load, no scrolling (for loops)
const frames = value('frames', '').split(',').map(Number).filter((n) => n > 0);

// 1. Build
if (!flag('no-build')) {
  console.log('Building...');
  const r = spawnSync('npm', ['run', 'build'], { cwd: root, stdio: 'inherit', shell: true });
  if (r.status !== 0) {
    console.error('Build failed.');
    process.exit(r.status ?? 1);
  }
}
if (!existsSync(dist)) {
  console.error('dist/ does not exist. Run without --no-build.');
  process.exit(1);
}

// 2. Static server for dist/
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
};
const server = createServer((req, res) => {
  const url = new URL(req.url ?? '/', ORIGIN);
  let file = normalize(join(dist, decodeURIComponent(url.pathname)));
  if (!file.startsWith(dist)) {
    res.writeHead(403).end();
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!existsSync(file)) {
    res.writeHead(404, { 'content-type': types['.html'] });
    res.end(existsSync(join(dist, '404.html')) ? readFileSync(join(dist, '404.html')) : 'Not found');
    return;
  }
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
});

let browser;
let closed = false;
async function cleanup() {
  if (closed) return;
  closed = true;
  try {
    await browser?.close();
  } catch {}
  await new Promise((r) => server.close(() => r()));
  server.closeAllConnections?.();
}
process.on('SIGINT', async () => {
  await cleanup();
  process.exit(130);
});

const slug = (route) => (route === '/' ? 'home' : route.replace(/^\/|\/$/g, '').replace(/\//g, '_'));

try {
  await new Promise((r, j) => server.listen(PORT, r).on('error', j));
  console.log(`Serving dist/ at ${ORIGIN}`);

  const { chromium } = await import('playwright');
  try {
    browser = await chromium.launch();
  } catch {
    // Fall back to an installed Edge or Chrome if Playwright's Chromium is not downloaded.
    try {
      browser = await chromium.launch({ channel: 'msedge' });
    } catch {
      browser = await chromium.launch({ channel: 'chrome' });
    }
  }
  mkdirSync(outDir, { recursive: true });

  const problems = [];
  for (const route of routes) {
    for (const { width, height, tag } of sizes) {
      const context = await browser.newContext({
        viewport: { width, height },
        deviceScaleFactor: scale,
        reducedMotion: motion ? 'no-preference' : 'reduce',
        javaScriptEnabled: !nojs,
      });
      const page = await context.newPage();
      page.on('console', (msg) => {
        if (msg.type() === 'error') problems.push(`${route} @${width}: console error: ${msg.text()}`);
      });
      page.on('pageerror', (err) => problems.push(`${route} @${width}: page error: ${err.message}`));
      page.on('request', (req) => {
        const u = new URL(req.url());
        if (u.protocol.startsWith('http') && u.host !== `localhost:${PORT}`) {
          problems.push(`${route} @${width}: external request: ${req.url()}`);
        }
      });

      await page.goto(`${ORIGIN}${route}`, { waitUntil: 'networkidle' });
      if (!nojs) await page.evaluate(() => document.fonts.ready);
      if (frames.length) {
        // with --at, the timer starts once the first element is centred (a loop below the fold)
        if (atList.length) {
          await page.evaluate((sel) => {
            const el = document.querySelector(sel);
            if (el) el.scrollIntoView({ block: 'center' });
          }, atList[0]);
        }
        const t0 = Date.now();
        for (const [k, ms] of frames.entries()) {
          await page.waitForTimeout(Math.max(0, ms - (Date.now() - t0)));
          await page.screenshot({ path: join(outDir, `${slug(route)}-${tag}-f${k + 1}.png`) });
          console.log(`  ${slug(route)}-${tag}-f${k + 1}.png (${ms} ms)`);
        }
        await context.close();
        continue;
      }
      if (probes.length) {
        const rows = await page.evaluate((sels) => sels.map((sel) => {
          const el = document.querySelector(sel);
          if (!el) return `${sel}: not found`;
          const r = el.getBoundingClientRect();
          const fold = window.innerHeight;
          return `${sel}: top ${Math.round(r.top)}, bottom ${Math.round(r.bottom)} of ${fold} ${r.bottom <= fold ? 'ABOVE the fold' : 'BELOW the fold by ' + Math.round(r.bottom - fold) + 'px'}`;
        }), probes);
        console.log(`  ${route} @${tag}:`);
        rows.forEach((row) => console.log(`    ${row}`));
      }
      // Load lazy images before a full-page capture
      if (!nojs) await page.evaluate(async () => {
        for (const img of Array.from(document.images)) img.loading = 'eager';
        await Promise.all(Array.from(document.images).map((img) => (img.complete ? null : img.decode().catch(() => null))));
      });
      if (motion) {
        // Scroll through the page so every reveal fires, then settle back at the top.
        await page.evaluate(async () => {
          const step = Math.round(window.innerHeight * 0.6);
          for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 160));
          }
          window.scrollTo(0, 0);
        });
        await page.waitForTimeout(2500);
      }

      if (clickSel) {
        await page.locator(clickSel).first().click();
        await page.waitForTimeout(600);
      }
      const base = `${slug(route)}-${tag}${nojs ? '-nojs' : ''}`;
      if (state === 'menu' && width < 1024) {
        await page.click('[data-menu-toggle]');
        await page.waitForTimeout(150);
        await page.screenshot({ path: join(outDir, `${base}-menu.png`) });
        console.log(`  ${base}-menu.png`);
      } else if (state === 'panel' && width >= 1024) {
        await page.click('[data-panel-trigger]');
        await page.waitForTimeout(150);
        await page.screenshot({ path: join(outDir, `${base}-panel.png`) });
        console.log(`  ${base}-panel.png`);
      } else if (state === 'focus') {
        for (let i = 0; i < 4; i++) await page.keyboard.press('Tab');
        await page.screenshot({ path: join(outDir, `${base}-focus.png`) });
        console.log(`  ${base}-focus.png`);
      }

      if (atList.length) {
        let k = 1;
        for (const sel of atList) {
          const loc = page.locator(sel).first();
          if (!(await loc.count())) {
            problems.push(`${route} @${width}: --at selector not found: ${sel}`);
            continue;
          }
          await loc.evaluate((el) => {
            const r = el.getBoundingClientRect();
            window.scrollBy(0, r.top + r.height / 2 - window.innerHeight / 2);
          });
          await page.waitForTimeout(motion ? 2600 : 300);
          await page.screenshot({ path: join(outDir, `${base}-at${k}.png`) });
          console.log(`  ${base}-at${k}.png (${sel})`);
          k += 1;
        }
      }

      if (!state && !atList.length) {
        await page.screenshot({ path: join(outDir, `${base}.png`), fullPage: true });
        console.log(`  ${base}.png`);
        if (slices) {
          const total = await page.evaluate(() => document.documentElement.scrollHeight);
          let n = 1;
          for (let y = 0; y < total; y += height) {
            const name = `${base}-s${String(n).padStart(2, '0')}.png`;
            await page.screenshot({
              path: join(outDir, name),
              fullPage: true,
              clip: { x: 0, y, width, height: Math.min(height, total - y) },
            });
            n += 1;
          }
          console.log(`  ${base}-s01..s${String(n - 1).padStart(2, '0')}.png`);
        }
        if (element) {
          const loc = page.locator(element).first();
          if (await loc.count()) {
            const name = `${base}-el.png`;
            await loc.screenshot({ path: join(outDir, name) });
            console.log(`  ${name}`);
          } else {
            problems.push(`${route} @${width}: element not found: ${element}`);
          }
        }
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        if (overflow > 0) {
          const culprits = await page.evaluate(() => {
            const W = document.documentElement.clientWidth;
            const out = [];
            for (const el of document.querySelectorAll('body *')) {
              const r = el.getBoundingClientRect();
              if (r.width > 0 && r.right > W + 1 && !(el.parentElement && el.parentElement.getBoundingClientRect().right > W + 1)) {
                const cls = typeof el.className === 'string' ? el.className.split(' ').filter((c) => !c.startsWith('astro-')).slice(0, 2).join('.') : '';
                out.push(`${el.tagName.toLowerCase()}${cls ? '.' + cls : ''} (right edge ${Math.round(r.right)}px)`);
              }
            }
            return out.slice(0, 6);
          });
          problems.push(`${route} @${width}: horizontal overflow of ${overflow}px: ${culprits.join(', ')}`);
        }
      }
      await context.close();
    }
  }

  if (problems.length) {
    console.log('\nProblems found:');
    for (const p of [...new Set(problems)]) console.log(`  - ${p}`);
  } else {
    console.log('\nNo console errors, no external requests, no horizontal overflow.');
  }
} catch (err) {
  console.error(err);
  process.exitCode = 1;
} finally {
  await cleanup();
  console.log('Server and browser stopped.');
}
