// capture_matrix.js
// Playwright script: screenshots every viewport × zoom combination
// Usage: node capture_matrix.js [baseURL] [outputDir]

const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const BASE_URL = process.argv[2] || 'http://localhost:3000';
const OUTPUT_DIR = process.argv[3] || '/tmp/qa-screenshots';
const PAGES = process.argv[4] ? process.argv[4].split(',') : ['/'];

const VIEWPORTS = [
  { name: 'mobile-sm',  width: 375,  height: 812  },
  { name: 'mobile-lg',  width: 430,  height: 932  },
  { name: 'tablet',     width: 768,  height: 1024 },
  { name: 'laptop',     width: 1280, height: 800  },
  { name: 'desktop',    width: 1440, height: 900  },
  { name: 'wide',       width: 1920, height: 1080 },
];

const ZOOMS = [0.75, 1.0, 1.25, 1.5, 1.75];

async function captureMatrix() {
  const browser = await chromium.launch();
  const results = [];

  for (const viewport of VIEWPORTS) {
    for (const zoom of ZOOMS) {
      const zoomLabel = `${Math.round(zoom * 100)}pct`;
      const dir = path.join(OUTPUT_DIR, `${viewport.name}-${zoomLabel}`);
      fs.mkdirSync(dir, { recursive: true });

      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        deviceScaleFactor: zoom,
      });

      const page = await context.newPage();

      // Inject zoom via CSS transform as fallback for browser zoom simulation
      await page.addInitScript((z) => {
        document.addEventListener('DOMContentLoaded', () => {
          document.body.style.zoom = z;
        });
      }, zoom);

      for (const route of PAGES) {
        const url = `${BASE_URL}${route}`;
        const safeName = route.replace(/\//g, '_').replace(/^_/, '') || 'home';
        const screenshotPath = path.join(dir, `${safeName}.png`);

        try {
          await page.goto(url, { waitUntil: 'networkidle', timeout: 15000 });
          
          // Wait for fonts and images
          await page.waitForTimeout(500);

          // Full-page screenshot
          await page.screenshot({
            path: screenshotPath,
            fullPage: true,
          });

          // Also capture viewport-only (above the fold)
          const foldPath = path.join(dir, `${safeName}-fold.png`);
          await page.screenshot({ path: foldPath, fullPage: false });

          results.push({
            viewport: viewport.name,
            zoom: `${Math.round(zoom * 100)}%`,
            page: route,
            path: screenshotPath,
            status: 'ok',
          });

          console.log(`✅ ${viewport.name} @ ${Math.round(zoom * 100)}% — ${route}`);
        } catch (err) {
          results.push({
            viewport: viewport.name,
            zoom: `${Math.round(zoom * 100)}%`,
            page: route,
            status: 'error',
            error: err.message,
          });
          console.error(`❌ ${viewport.name} @ ${Math.round(zoom * 100)}% — ${route}: ${err.message}`);
        }
      }

      await context.close();
    }
  }

  await browser.close();

  // Write results manifest
  const manifestPath = path.join(OUTPUT_DIR, 'manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(results, null, 2));
  console.log(`\n📋 Manifest written to ${manifestPath}`);
  console.log(`📸 Total screenshots: ${results.filter(r => r.status === 'ok').length}`);
  console.log(`❌ Errors: ${results.filter(r => r.status === 'error').length}`);
}

captureMatrix().catch(console.error);
