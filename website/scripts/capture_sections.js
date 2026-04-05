const { chromium } = require('playwright')
const path = require('path')
const fs = require('fs')

const URL = 'http://localhost:3000'
const OUT = 'C:/tmp/mobile-audit/after/sections'
fs.mkdirSync(OUT, { recursive: true })

const VIEWPORTS = [
  { name: 'xs',  width: 320, height: 568 },
  { name: 'sm',  width: 375, height: 812 },
  { name: 'md',  width: 390, height: 844 },
]

const SECTIONS = [
  { id: 'leistungen',  label: 'services' },
  { id: 'bewertungen', label: 'testimonials' },
  { id: 'buchen',      label: 'booking' },
  { id: 'faq',         label: 'faq' },
  { id: 'kontakt',     label: 'contact' },
]

async function run() {
  const browser = await chromium.launch()

  for (const vp of VIEWPORTS) {
    console.log(`\n📱 ${vp.name} (${vp.width}×${vp.height})`)
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } })
    await page.goto(URL, { waitUntil: 'networkidle', timeout: 30000 })

    // Scroll through the whole page slowly to trigger lazy-loading
    await page.evaluate(async () => {
      await new Promise(resolve => {
        let pos = 0
        const step = 400
        const id = setInterval(() => {
          window.scrollBy(0, step)
          pos += step
          if (pos >= document.body.scrollHeight) {
            clearInterval(id)
            window.scrollTo(0, 0)
            resolve()
          }
        }, 120)
      })
    })
    await page.waitForTimeout(2000) // let images & animations settle

    for (const section of SECTIONS) {
      const el = await page.$(`#${section.id}`)
      if (!el) { console.log(`  ⚠ #${section.id} not found`); continue }

      // Scroll element into view, then screenshot
      await el.scrollIntoViewIfNeeded()
      await page.waitForTimeout(600)

      const file = path.join(OUT, `${vp.name}-${section.label}.png`)
      await el.screenshot({ path: file })
      console.log(`  ✓ ${section.label}`)
    }

    await page.close()
  }

  await browser.close()
  console.log('\n✅ Fertig — ' + OUT)
}

run().catch(err => { console.error(err); process.exit(1) })
