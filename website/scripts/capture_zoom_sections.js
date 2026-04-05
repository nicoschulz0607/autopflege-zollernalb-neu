const { chromium } = require('playwright')
const path = require('path')
const fs = require('fs')

const URL = 'http://localhost:3000'
const OUT = 'C:/tmp/qa-zoom'

// Key zoom levels to test
const COMBOS = [
  { vp: 'mobile-sm',  w: 375,  h: 812,  zooms: [1.0, 1.25, 1.5, 1.75] },
  { vp: 'tablet',     w: 768,  h: 1024, zooms: [1.0, 1.25, 1.5] },
  { vp: 'laptop',     w: 1280, h: 800,  zooms: [1.0, 1.25, 1.5, 1.75] },
  { vp: 'desktop',    w: 1440, h: 900,  zooms: [1.0, 1.25] },
]

const SECTIONS = ['leistungen', 'buchen', 'faq', 'kontakt']

async function triggerLazyLoad(page) {
  await page.evaluate(async () => {
    const total = document.body.scrollHeight
    let pos = 0
    while (pos < total) {
      window.scrollTo(0, pos)
      await new Promise(r => setTimeout(r, 80))
      pos += 300
    }
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(1500)
}

async function run() {
  fs.mkdirSync(OUT, { recursive: true })
  const browser = await chromium.launch()

  for (const { vp, w, h, zooms } of COMBOS) {
    for (const zoom of zooms) {
      const zLabel = `${Math.round(zoom * 100)}pct`
      const dir = path.join(OUT, `${vp}-${zLabel}`)
      fs.mkdirSync(dir, { recursive: true })

      console.log(`\n📱 ${vp} @ ${zLabel}`)
      const ctx = await browser.newContext({
        viewport: { width: w, height: h },
        deviceScaleFactor: zoom,
      })
      const page = await ctx.newPage()
      await page.goto(URL, { waitUntil: 'networkidle', timeout: 30000 })

      // Trigger lazy loading by scrolling
      await triggerLazyLoad(page)

      // Fold (hero above-the-fold)
      await page.screenshot({ path: path.join(dir, 'fold.png'), fullPage: false })
      console.log(`  ✓ fold`)

      // Per-section: scroll to it, capture viewport
      for (const id of SECTIONS) {
        const el = await page.$(`#${id}`)
        if (!el) continue

        await el.scrollIntoViewIfNeeded()
        await page.waitForTimeout(400)

        await page.screenshot({
          path: path.join(dir, `${id}.png`),
          fullPage: false,
        })
        console.log(`  ✓ ${id}`)
      }

      await ctx.close()
    }
  }

  await browser.close()
  console.log('\n✅ Fertig → ' + OUT)
}

run().catch(e => { console.error(e); process.exit(1) })
