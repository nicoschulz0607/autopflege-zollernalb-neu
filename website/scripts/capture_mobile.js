const { chromium } = require('playwright')
const path = require('path')
const fs = require('fs')

const VIEWPORTS = [
  { name: 'mobile-xs',   width: 320,  height: 568  }, // iPhone SE
  { name: 'mobile-sm',   width: 375,  height: 812  }, // iPhone 12/13 mini
  { name: 'mobile-md',   width: 390,  height: 844  }, // iPhone 14
  { name: 'mobile-lg',   width: 430,  height: 932  }, // iPhone 14 Plus
  { name: 'android-sm',  width: 360,  height: 800  }, // Samsung Galaxy A
  { name: 'android-lg',  width: 412,  height: 915  }, // Pixel 7
]

const URL = process.env.URL || 'http://localhost:3001'
const OUT_DIR = process.env.OUT_DIR || path.join('C:/tmp/mobile-audit', 'after')

async function run() {
  fs.mkdirSync(OUT_DIR, { recursive: true })

  const browser = await chromium.launch()

  for (const vp of VIEWPORTS) {
    console.log(`📱 Capturing ${vp.name} (${vp.width}×${vp.height})...`)
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } })

    // Full-page screenshot
    await page.goto(URL, { waitUntil: 'networkidle', timeout: 30000 })
    await page.waitForTimeout(1500) // animations settle

    const fullPath = path.join(OUT_DIR, `${vp.name}-fullpage.png`)
    await page.screenshot({ path: fullPath, fullPage: true })
    console.log(`  ✓ Full-page → ${fullPath}`)

    // Above-the-fold screenshot
    const foldPath = path.join(OUT_DIR, `${vp.name}-fold.png`)
    await page.screenshot({ path: foldPath, fullPage: false })
    console.log(`  ✓ Fold      → ${foldPath}`)

    await page.close()
  }

  await browser.close()
  console.log('\n✅ Alle Screenshots gespeichert in:', OUT_DIR)
}

run().catch(err => { console.error(err); process.exit(1) })
