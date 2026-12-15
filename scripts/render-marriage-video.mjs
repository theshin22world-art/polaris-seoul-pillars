// Standalone Cinematic Real-Human Marriage Saju Hero Video Encoder
// Encodes:
//   - public/assets/yongyong/marriage_vid_01_rain.jpg
//   - public/assets/yongyong/marriage_vid_02_cafe.jpg
//   - public/assets/yongyong/marriage_vid_03_walk.jpg
// into:
//   - public/assets/yongyong/marriage_encounter.webm (9.6s, 30fps, 720x1280 VP9/VP8)
//   - public/assets/yongyong/marriage_encounter_poster.jpg (720x1280 poster frame)

import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(APP_ROOT, 'public');
const YONGYONG_DIR = path.join(PUBLIC_DIR, 'assets', 'yongyong');

const INPUT_FILES = [
  'marriage_vid_01_rain.jpg',
  'marriage_vid_02_cafe.jpg',
  'marriage_vid_03_walk.jpg',
];

const OUT_WEBM = path.join(YONGYONG_DIR, 'marriage_encounter.webm');
const OUT_POSTER = path.join(YONGYONG_DIR, 'marriage_encounter_poster.jpg');

async function loadPlaywrightChromium() {
  const localEntry = 'C:/Users/user/Desktop/New opic/ocanspic-dev/node_modules/playwright/index.mjs';
  if (fs.existsSync(localEntry)) {
    const mod = await import(pathToFileURL(localEntry).href);
    return mod.chromium;
  }
  const mod = await import('playwright');
  return mod.chromium;
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.webm': 'video/webm',
};

function buildStageHtml() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 720px;
      height: 1280px;
      overflow: hidden;
      background: #0b0b0d;
    }
    canvas {
      display: block;
      width: 720px;
      height: 1280px;
    }
  </style>
</head>
<body>
  <canvas id="stage" width="720" height="1280"></canvas>
  <script>
    const W = 720;
    const H = 1280;
    const FPS = 30;
    const DURATION_SEC = 9.6;
    const DURATION_MS = DURATION_SEC * 1000;

    const canvas = document.getElementById('stage');
    const ctx = canvas.getContext('2d', { alpha: false });

    function clamp01(v) {
      return Math.max(0, Math.min(1, v));
    }

    function smoothstep(edge0, edge1, x) {
      const t = clamp01((x - edge0) / (edge1 - edge0));
      return t * t * (3 - 2 * t);
    }

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    // Deterministic pseudo-random particles for rain & golden bokeh
    function makePrng(seed) {
      let s = seed >>> 0;
      return () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
    }

    const rand = makePrng(880039);
    const RAIN_DROPS = Array.from({ length: 78 }, () => ({
      x: rand() * (W + 180) - 90,
      y: rand() * H,
      len: 22 + rand() * 36,
      speed: 760 + rand() * 520,
      drift: -54 - rand() * 32,
      alpha: 0.11 + rand() * 0.22,
      width: 0.9 + rand() * 1.15,
    }));

    const BOKEH_MOTES = Array.from({ length: 34 }, () => ({
      x: rand() * W,
      y: rand() * H,
      r: 10 + rand() * 38,
      vx: (rand() - 0.5) * 22,
      vy: -14 - rand() * 26,
      phase: rand() * Math.PI * 2,
      freq: 1.2 + rand() * 1.8,
      hue: rand() > 0.35 ? '255, 214, 150' : '255, 188, 120',
      baseAlpha: 0.045 + rand() * 0.095,
    }));

    function drawCoverImage(img, { scale = 1, focusX = 0.5, focusY = 0.5, panX = 0, panY = 0, alpha = 1 }) {
      if (alpha <= 0.001) return;
      ctx.save();
      ctx.globalAlpha = clamp01(alpha);

      const baseScale = Math.max(W / img.naturalWidth, H / img.naturalHeight);
      const drawW = img.naturalWidth * baseScale * scale;
      const drawH = img.naturalHeight * baseScale * scale;

      const overflowX = Math.max(0, drawW - W);
      const overflowY = Math.max(0, drawH - H);

      const x = -overflowX * focusX + panX;
      const y = -overflowY * focusY + panY;

      ctx.drawImage(img, x, y, drawW, drawH);
      ctx.restore();
    }

    function drawRainLayer(tSec, weight) {
      if (weight <= 0.005) return;
      ctx.save();
      ctx.lineCap = 'round';
      for (const d of RAIN_DROPS) {
        const curY = ((d.y + tSec * d.speed) % (H + 90)) - 45;
        const curX = ((d.x + tSec * d.drift) % (W + 160) + (W + 160)) % (W + 160) - 80;
        const grad = ctx.createLinearGradient(curX, curY, curX + d.drift * 0.045, curY + d.len);
        grad.addColorStop(0, 'rgba(235, 244, 255, 0)');
        grad.addColorStop(0.55, 'rgba(235, 244, 255, ' + (d.alpha * weight).toFixed(3) + ')');
        grad.addColorStop(1, 'rgba(255, 240, 215, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = d.width;
        ctx.beginPath();
        ctx.moveTo(curX, curY);
        ctx.lineTo(curX + d.drift * 0.045, curY + d.len);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawWarmBokehLayer(tSec, weight) {
      if (weight <= 0.005) return;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (const b of BOKEH_MOTES) {
        const cx = ((b.x + tSec * b.vx) % (W + 120) + (W + 120)) % (W + 120) - 60;
        const cy = ((b.y + tSec * b.vy) % (H + 120) + (H + 120)) % (H + 120) - 60;
        const pulse = 0.62 + 0.38 * Math.sin(tSec * b.freq + b.phase);
        const a = b.baseAlpha * pulse * weight;
        const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, b.r);
        rg.addColorStop(0, 'rgba(' + b.hue + ', ' + a.toFixed(4) + ')');
        rg.addColorStop(0.55, 'rgba(' + b.hue + ', ' + (a * 0.42).toFixed(4) + ')');
        rg.addColorStop(1, 'rgba(' + b.hue + ', 0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(cx, cy, b.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawSoftFilmBloom(intensity) {
      if (intensity <= 0.005) return;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const rg = ctx.createRadialGradient(W * 0.52, H * 0.34, 20, W * 0.5, H * 0.45, H * 0.72);
      rg.addColorStop(0, 'rgba(255, 224, 172, ' + (0.19 * intensity).toFixed(4) + ')');
      rg.addColorStop(0.55, 'rgba(235, 186, 118, ' + (0.08 * intensity).toFixed(4) + ')');
      rg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }

    function drawSubtleCinemaVignette() {
      ctx.save();
      const vg = ctx.createLinearGradient(0, 0, 0, H);
      vg.addColorStop(0, 'rgba(6, 6, 8, 0.22)');
      vg.addColorStop(0.28, 'rgba(6, 6, 8, 0.02)');
      vg.addColorStop(0.72, 'rgba(6, 6, 8, 0.08)');
      vg.addColorStop(1, 'rgba(6, 6, 8, 0.46)');
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }

    function renderFrame(tSec, imgs) {
      const [imgRain, imgCafe, imgWalk] = imgs;
      ctx.fillStyle = '#0b0b0d';
      ctx.fillRect(0, 0, W, H);

      // Timeline (9.6s total, seamless loop back to t=0):
      // Act 1 (0.00 .. 3.45s): Rain umbrella bookstore encounter
      // Dissolve 1 (2.65 .. 3.45s): Rain to Cafe
      // Act 2 (2.65 .. 6.70s): Warm cafe coffee & open book encounter
      // Dissolve 2 (5.90 .. 6.70s): Cafe to Garden wedding walk
      // Act 3 (5.90 .. 9.60s): Candid wedding couple walk
      // Loop Dissolve (8.85 .. 9.60s): Garden walk to Rain t=0 state

      const d1 = smoothstep(2.65, 3.45, tSec);
      const d2 = smoothstep(5.90, 6.70, tSec);
      const dLoop = smoothstep(8.85, 9.60, tSec);

      // Scene 1 base layer (active 0..3.45s)
      if (tSec <= 3.5) {
        const p1 = clamp01(tSec / 3.45);
        const ease1 = p1 * (2 - p1);
        drawCoverImage(imgRain, {
          scale: lerp(1.015, 1.082, ease1),
          focusX: 0.5,
          focusY: 0.34,
          panX: lerp(-6, 7, ease1),
          panY: lerp(4, -9, ease1),
          alpha: 1,
        });
      }

      // Scene 2 cafe layer (active 2.65..6.75s)
      if (tSec >= 2.62 && tSec <= 6.75) {
        const p2 = clamp01((tSec - 2.65) / 4.05);
        const ease2 = smoothstep(0, 1, p2);
        drawCoverImage(imgCafe, {
          scale: lerp(1.075, 1.015, ease2),
          focusX: 0.5,
          focusY: 0.38,
          panX: lerp(9, -8, ease2),
          panY: lerp(-5, 6, ease2),
          alpha: d1,
        });
      }

      // Scene 3 wedding walk layer (active 5.88..9.60s)
      if (tSec >= 5.88) {
        const p3 = clamp01((tSec - 5.90) / 3.70);
        const ease3 = smoothstep(0, 1, p3);
        drawCoverImage(imgWalk, {
          scale: lerp(1.02, 1.078, ease3),
          focusX: lerp(0.495, 0.525, ease3),
          focusY: 0.32,
          panX: lerp(-8, 8, ease3),
          panY: lerp(3, -6, ease3),
          alpha: d2,
        });
      }

      // Seamless loop wrap back into exact t=0 Rain frame (8.85..9.60s)
      if (dLoop > 0.001) {
        drawCoverImage(imgRain, {
          scale: 1.015,
          focusX: 0.5,
          focusY: 0.34,
          panX: -6,
          panY: 4,
          alpha: dLoop,
        });
      }

      // Atmospheric Rain overlay (strong in Act 1 & loop wrap, subtle window mist in Act 2)
      const rainWeight = Math.max((1 - d1) * 0.95 + (1 - d2) * d1 * 0.22, dLoop * 0.95);
      drawRainLayer(tSec, rainWeight);

      // Warm Golden Bokeh light shimmer (rich in Cafe & Sunlit Wedding Walk, soft bookstore glow in Act 1)
      const bokehWeight = lerp(0.38, 1.0, d1) * (1 - dLoop * 0.62);
      drawWarmBokehLayer(tSec, bokehWeight);

      // Warm film cross-dissolve light bloom peaks at transitions
      const bloom1 = Math.sin(clamp01((tSec - 2.65) / 0.8) * Math.PI);
      const bloom2 = Math.sin(clamp01((tSec - 5.90) / 0.8) * Math.PI);
      const bloom3 = Math.sin(clamp01((tSec - 8.85) / 0.75) * Math.PI) * 0.65;
      drawSoftFilmBloom(Math.max(bloom1, bloom2, bloom3));

      drawSubtleCinemaVignette();
    }

    async function loadImages() {
      const urls = [
        '/assets/yongyong/marriage_vid_01_rain.jpg',
        '/assets/yongyong/marriage_vid_02_cafe.jpg',
        '/assets/yongyong/marriage_vid_03_walk.jpg',
      ];
      const loaded = await Promise.all(
        urls.map(
          (u) =>
            new Promise((resolve, reject) => {
              const img = new Image();
              img.crossOrigin = 'anonymous';
              img.onload = async () => {
                try {
                  if (img.decode) await img.decode();
                } catch {}
                resolve(img);
              };
              img.onerror = () => reject(new Error('Failed to load ' + u));
              img.src = u;
            })
        )
      );
      return loaded;
    }

    window.__prepareAndEncode = async function () {
      const imgs = await loadImages();

      // Paint initial frame 0 and capture poster JPEG
      renderFrame(0, imgs);
      const posterDataUrl = canvas.toDataURL('image/jpeg', 0.92);

      const candidates = [
        'video/webm;codecs=vp9',
        'video/webm;codecs=vp8',
        'video/webm',
      ];
      const mimeType = candidates.find((m) => MediaRecorder.isTypeSupported(m)) || 'video/webm';

      const stream = canvas.captureStream(FPS);
      const videoTrack = stream.getVideoTracks()[0];
      const recorder = new MediaRecorder(stream, {
        mimeType,
        videoBitsPerSecond: 5200000,
      });

      const chunks = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };

      const stoppedPromise = new Promise((resolve, reject) => {
        recorder.onerror = (e) => reject(e.error || new Error('MediaRecorder error'));
        recorder.onstop = () => resolve();
      });

      recorder.start(200);
      const tStart = performance.now();

      await new Promise((resolve) => {
        const tick = () => {
          const elapsedMs = performance.now() - tStart;
          const clampedSec = Math.min(DURATION_SEC, elapsedMs / 1000);
          renderFrame(clampedSec, imgs);
          if (videoTrack && typeof videoTrack.requestFrame === 'function') {
            try { videoTrack.requestFrame(); } catch {}
          }
          if (elapsedMs >= DURATION_MS) {
            resolve();
            return;
          }
          setTimeout(tick, Math.round(1000 / FPS));
        };
        tick();
      });

      recorder.stop();
      await stoppedPromise;
      stream.getTracks().forEach((tr) => tr.stop());

      const blob = new Blob(chunks, { type: mimeType });
      const arrayBuf = await blob.arrayBuffer();
      const bytes = new Uint8Array(arrayBuf);
      let binary = '';
      const chunkSize = 0x8000;
      for (let i = 0; i < bytes.length; i += chunkSize) {
        binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
      }
      const webmBase64 = btoa(binary);

      return {
        mimeType,
        byteLength: bytes.length,
        webmBase64,
        posterDataUrl,
      };
    };
  </script>
</body>
</html>`;
}

function startLocalAssetServer() {
  const stageHtml = buildStageHtml();
  const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
    if (reqUrl.pathname === '/__marriage_video_stage') {
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      res.end(stageHtml);
      return;
    }

    const safeRel = path.normalize(decodeURIComponent(reqUrl.pathname)).replace(/^(\.\.[/\\])+/, '');
    const absPath = path.join(PUBLIC_DIR, safeRel);
    if (!absPath.startsWith(PUBLIC_DIR) || !fs.existsSync(absPath) || fs.statSync(absPath).isDirectory()) {
      res.writeHead(404);
      res.end('Not Found');
      return;
    }

    const ext = path.extname(absPath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
    });
    fs.createReadStream(absPath).pipe(res);
  });

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${port}` });
    });
  });
}

async function main() {
  for (const filename of INPUT_FILES) {
    const full = path.join(YONGYONG_DIR, filename);
    if (!fs.existsSync(full)) {
      console.error(`[MISSING INPUT] ${full} does not exist yet.`);
      process.exit(1);
    }
  }

  const chromium = await loadPlaywrightChromium();
  const { server, baseUrl } = await startLocalAssetServer();
  const browser = await chromium.launch({
    headless: true,
    args: [
      '--autoplay-policy=no-user-gesture-required',
      '--disable-background-timer-throttling',
      '--disable-renderer-backgrounding',
      '--disable-backgrounding-occluded-windows',
    ],
  });

  try {
    const context = await browser.newContext({
      viewport: { width: 720, height: 1280 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    await page.goto(`${baseUrl}/__marriage_video_stage`, { waitUntil: 'networkidle' });

    console.log('[RENDER] Encoding 9.6s 30fps 720x1280 cinematic WebM (rain, cafe, walk, seamless loop)...');
    const result = await page.evaluate(async () => {
      return await window.__prepareAndEncode();
    });

    const webmBuf = Buffer.from(result.webmBase64, 'base64');
    // Verify EBML WebM magic bytes (0x1A 0x45 0xDF 0xA3)
    assert.equal(
      webmBuf.subarray(0, 4).toString('hex'),
      '1a45dfa3',
      'Invalid WebM EBML header generated'
    );
    assert.ok(webmBuf.length > 100_000, `Encoded WebM unexpectedly small (${webmBuf.length} bytes)`);

    fs.writeFileSync(OUT_WEBM, webmBuf);

    const posterBase64 = result.posterDataUrl.replace(/^data:image\/jpeg;base64,/, '');
    const posterBuf = Buffer.from(posterBase64, 'base64');
    assert.equal(posterBuf.subarray(0, 2).toString('hex'), 'ffd8', 'Invalid JPEG header for poster');
    fs.writeFileSync(OUT_POSTER, posterBuf);

    console.log(
      `[WEBM OK]   ${OUT_WEBM} (${result.mimeType}, 720x1280, 9.6s @ 30fps, ${(webmBuf.length / 1024).toFixed(1)} KB)`
    );
    console.log(
      `[POSTER OK] ${OUT_POSTER} (720x1280, ${(posterBuf.length / 1024).toFixed(1)} KB)`
    );

    await context.close();
  } finally {
    await browser.close();
    server.close();
  }
}

await main();
