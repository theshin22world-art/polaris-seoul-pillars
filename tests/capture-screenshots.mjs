// Exact Full-Document Top-to-Bottom Screenshot Renderer via Chrome DevTools Protocol (Node v24 native WebSocket)
// Renders true 1280px Desktop and true 390px Mobile viewports from y=0 (topbar) to bottom footer without clipping.
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createAppServer } from '../server.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '..', '..', 'screenshots');
const TMP_PROFILE = path.join(OUT_DIR, '.cdp-profile');
fs.mkdirSync(TMP_PROFILE, { recursive: true });

const BROWSER = fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
  ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const server = createAppServer();
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const { port } = server.address();

const debugPort = 19222 + Math.floor(Math.random() * 500);
const chrome = spawn(
  BROWSER,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--hide-scrollbars',
    '--lang=en-US',
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${TMP_PROFILE}`,
    'about:blank',
  ],
  { stdio: 'ignore', windowsHide: true }
);

async function getPageWsUrl() {
  for (let i = 0; i < 40; i++) {
    try {
      const list = await fetch(`http://127.0.0.1:${debugPort}/json/list`).then((r) => r.json());
      const page = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(150);
  }
  throw new Error('CDP endpoint did not start in time');
}

try {
  const wsUrl = await getPageWsUrl();
  const ws = new WebSocket(wsUrl);
  await new Promise((res, rej) => {
    ws.addEventListener('open', res, { once: true });
    ws.addEventListener('error', rej, { once: true });
  });

  let seq = 0;
  const pending = new Map();
  ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(String(ev.data));
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    }
  });

  const cdp = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++seq;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });

  await cdp('Page.enable');

  const shots = [
    { file: 'pc-full-1280.png', width: 1280, height: 900, mobile: false, scale: 1, url: `http://127.0.0.1:${port}/?autorun=1` },
    { file: 'mobile-full-390.png', width: 390, height: 844, mobile: true, scale: 2, url: `http://127.0.0.1:${port}/?autorun=1` },
    { file: 'pc-couple-1280.png', width: 1280, height: 900, mobile: false, scale: 1, url: `http://127.0.0.1:${port}/?hook=h4&autorun=1` },
  ];

  for (const s of shots) {
    await cdp('Emulation.setDeviceMetricsOverride', {
      width: s.width,
      height: s.height,
      deviceScaleFactor: s.scale,
      mobile: s.mobile,
    });
    await cdp('Page.navigate', { url: s.url });
    await sleep(900);

    const evalHeight = await cdp('Runtime.evaluate', {
      expression: 'Math.ceil(document.documentElement.scrollHeight)',
      returnByValue: true,
    });
    const fullHeight = Math.max(s.height, Number(evalHeight.result.value) || 2600);

    const shot = await cdp('Page.captureScreenshot', {
      format: 'png',
      fromSurface: true,
      captureBeyondViewport: true,
      clip: { x: 0, y: 0, width: s.width, height: fullHeight, scale: 1 },
    });

    const outPath = path.join(OUT_DIR, s.file);
    fs.writeFileSync(outPath, Buffer.from(shot.data, 'base64'));
    console.log(`CAPTURED_FULL: ${s.file} (${s.width}x${fullHeight}, ${fs.statSync(outPath).size} bytes)`);
  }

  ws.close();
} finally {
  chrome.kill();
  server.closeAllConnections?.();
  server.close();
  await sleep(300);
  fs.rmSync(TMP_PROFILE, { recursive: true, force: true });
}
