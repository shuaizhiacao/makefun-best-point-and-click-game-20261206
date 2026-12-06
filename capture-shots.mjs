// Capture reachable stills of Transfer Window with headless Chrome.
// Each page must set window.__shotReady. No compositing, no borrowed frames.

import { spawn } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const chrome = process.env.CHROME || '/usr/bin/google-chrome';
const base = process.env.GAME_URL || 'http://127.0.0.1:8091/';
const outDir = resolve(process.env.SHOT_DIR || resolve(here, 'screenshots'));
const port = Number(process.env.CHROME_PORT || 9223);

const shots = [
  { name: '1-cover.jpg', query: '?shot=cover&seed=1' },
  { name: '2-stamped.jpg', query: '?shot=stamped&seed=1' },
  { name: '3-memory.jpg', query: '?shot=memory&seed=1' },
  { name: '4-signal.jpg', query: '?shot=signal&seed=1' },
];

mkdirSync(outDir, { recursive: true });
const profile = resolve('/tmp', `tw-chrome-${port}`);
rmSync(profile, { recursive: true, force: true });

const chromeProc = spawn(
  chrome,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-sandbox',
    '--force-device-scale-factor=1',
    `--window-size=1280,720`,
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    'about:blank',
  ],
  { stdio: ['ignore', 'pipe', 'pipe'] },
);

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function debuggerUrl() {
  for (let i = 0; i < 40; i += 1) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (res.ok) {
        const body = await res.json();
        return body.webSocketDebuggerUrl;
      }
    } catch {
      // Chrome is still binding the port.
    }
    await sleep(100);
  }
  throw new Error('Chrome DevTools did not open');
}

function connect(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let id = 0;
  /** @type {Map<number, {resolve: Function, reject: Function}>} */
  const pending = new Map();
  const opened = new Promise((resolve, reject) => {
    ws.addEventListener('open', () => resolve());
    ws.addEventListener('error', () => reject(new Error('devtools socket failed')));
  });
  ws.addEventListener('message', (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const waiter = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) waiter.reject(new Error(msg.error.message || 'cdp error'));
      else waiter.resolve(msg.result);
    }
  });
  function send(method, params = {}) {
    id += 1;
    const seq = id;
    ws.send(JSON.stringify({ id: seq, method, params }));
    return new Promise((resolve, reject) => pending.set(seq, { resolve, reject }));
  }
  return { ws, opened, send };
}

async function pageSocket() {
  for (let i = 0; i < 40; i += 1) {
    const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    const hit = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
    if (hit) return hit.webSocketDebuggerUrl;
    await sleep(100);
  }
  throw new Error('no page target');
}

async function capture(page, shot) {
  const url = new URL(shot.query, base).href;
  const nav = await page.send('Page.navigate', { url });
  process.stdout.write(`nav ${shot.name} ${JSON.stringify(nav)}\n`);
  let ready = false;
  let lastUrl = '';
  for (let i = 0; i < 80; i += 1) {
    const probe = await page.send('Runtime.evaluate', {
      expression: '({ready: Boolean(window.__shotReady), href: location.href})',
      returnByValue: true,
    });
    lastUrl = probe.result?.value?.href ?? '';
    if (probe.result?.value?.ready === true && lastUrl.includes('shot=')) {
      ready = true;
      break;
    }
    await sleep(50);
  }
  if (!ready) {
    const probe = await page.send('Runtime.evaluate', {
      expression: `({
        href: location.href,
        canvas: Boolean(document.getElementById('game')),
        scripts: [...document.scripts].map(s => s.src),
        body: document.body ? document.body.innerText.slice(0, 200) : ''
      })`,
      returnByValue: true,
    });
    throw new Error(`${shot.name} not ready ${JSON.stringify(probe.result?.value)}`);
  }
  const clip = await page.send('Runtime.evaluate', {
    expression: `(() => {
      const c = document.getElementById('game');
      const r = c.getBoundingClientRect();
      return { x: r.x, y: r.y, width: r.width, height: r.height, dpr: window.devicePixelRatio };
    })()`,
    returnByValue: true,
  });
  const box = clip.result.value;
  const scale = 1280 / box.width;
  const shotResult = await page.send('Page.captureScreenshot', {
    format: 'jpeg',
    quality: 72,
    fromSurface: true,
    clip: { x: box.x, y: box.y, width: box.width, height: box.height, scale },
  });
  writeFileSync(resolve(outDir, shot.name), Buffer.from(shotResult.data, 'base64'));
  process.stdout.write(`wrote ${shot.name}\n`);
}

try {
  await debuggerUrl();
  const page = connect(await pageSocket());
  await page.opened;
  await page.send('Page.enable');
  await page.send('Runtime.enable');
  await page.send('Emulation.setDeviceMetricsOverride', {
    width: 1280,
    height: 720,
    deviceScaleFactor: 1,
    mobile: false,
  });
  for (const shot of shots) await capture(page, shot);
  page.ws.close();
} finally {
  chromeProc.kill('SIGTERM');
}

writeFileSync(
  resolve(here, 'shots.json'),
  `${JSON.stringify(
    shots.map((s) => ({ name: s.name, query: s.query })),
    null,
    2,
  )}\n`,
);
process.stdout.write('done\n');
