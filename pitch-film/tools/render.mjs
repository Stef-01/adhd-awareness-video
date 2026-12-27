// Drives index.html in headless Chromium. Every frame is window.seek(t).
//
//   node tools/render.mjs stills  <out-dir> <t1,t2,...>     one PNG per time, no motion blur
//   node tools/render.mjs events  <out.json>               the sound cues the film defines
//   node tools/render.mjs frames  <out-dir> [from] [to]    PNG per frame at 30 fps, 2 blended subframes
//
// FILM picks the film directory (default: space). CHROMIUM_PATH overrides the browser.
// WebGL runs on SwiftShader when no GPU is present.
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const film = process.env.FILM || 'space';
const page_url = pathToFileURL(path.resolve(here, '..', film, 'index.html')).href;
const exe = process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';

async function open() {
  const browser = await chromium.launch({
    executablePath: exe,
    headless: true,
    // the 2D canvas rasterises on the CPU (5x faster than through SwiftShader); WebGL stays on SwiftShader
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl', '--disable-gpu-sandbox', '--force-color-profile=srgb', '--disable-accelerated-2d-canvas'],
  });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(page_url);
  await page.waitForFunction(() => window.READY !== undefined);
  await page.evaluate(() => window.READY);
  const initError = await page.evaluate(() => window.INIT_ERROR || null);
  if (initError) throw new Error(initError);
  if (errors.length) throw new Error(errors.join('\n'));
  return { browser, page, errors };
}

// PNG straight from the output canvas: lossless, and faster than a page screenshot
async function shot(page, file) {
  const url = await page.evaluate(() => document.getElementById('out').toDataURL('image/png'));
  fs.writeFileSync(file, Buffer.from(url.slice(url.indexOf(',') + 1), 'base64'));
}

const [mode, a, b, c] = process.argv.slice(2);
const { browser, page, errors } = await open();
try {
  if (mode === 'stills') {
    fs.mkdirSync(a, { recursive: true });
    for (const t of b.split(',').map(Number)) {
      await page.evaluate(t => window.seek(t, { blur: false }), t);
      await shot(page, path.join(a, `t${t.toFixed(2).padStart(6, '0')}.png`));
    }
  } else if (mode === 'events') {
    const info = await page.evaluate(() => ({ sfx: window.SFX, duration: window.DURATION, beats: window.BEATS, fps: window.FPS, rw: window.RW }));
    fs.writeFileSync(a, JSON.stringify(info, null, 1));
  } else if (mode === 'frames') {
    fs.mkdirSync(a, { recursive: true });
    const fps = await page.evaluate(() => window.FPS);
    const duration = await page.evaluate(() => window.DURATION);
    const total = Math.round(duration * fps);
    const from = b ? Number(b) : 0, to = c ? Number(c) : total;
    const t0 = Date.now();
    for (let f = from; f < to; f++) {
      const file = path.join(a, `f${String(f).padStart(5, '0')}.png`);
      if (fs.existsSync(file)) continue;
      await page.evaluate(t => window.seek(t), f / fps);
      await shot(page, file + '.tmp.png');
      fs.renameSync(file + '.tmp.png', file);
      if ((f - from) % 30 === 0) console.error(`frame ${f}/${to} ${((Date.now() - t0) / 1000 / (f - from + 1)).toFixed(2)} s/frame`);
    }
  } else {
    throw new Error(`unknown mode ${mode}`);
  }
  if (errors.length) throw new Error(errors.join('\n'));
} finally {
  await browser.close();
}
