const { chromium } = require('playwright')
const path = require('path')
const fs = require('fs')

const URL = 'http://localhost:3000'
const OUT = 'C:/tmp/mobile-audit/after/sections'

async function scrollFull(page) {
  await page.evaluate(async () => {
    await new Promise(resolve => {
      let pos = 0
      const id = setInterval(() => {
        window.scrollBy(0, 400)
        pos += 400
        if (pos >= document.body.scrollHeight) { clearInterval(id); window.scrollTo(0,0); resolve() }
      }, 100)
    })
  })
  await page.waitForTimeout(1200)
}

async function run() {
  const browser = await chromium.launch()

  for (const [name, w, h] of [['xs', 320, 568], ['sm', 375, 812]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } })
    await page.goto(URL, { waitUntil: 'networkidle', timeout: 30000 })
    await scrollFull(page)

    // Scroll to booking section, then scroll down to show the bottom (button area)
    await page.evaluate(() => {
      const el = document.getElementById('buchen')
      if (el) {
        const bottom = el.getBoundingClientRect().bottom + window.scrollY
        window.scrollTo(0, bottom - window.innerHeight + 20)
      }
    })
    await page.waitForTimeout(500)
    await page.screenshot({ path: path.join(OUT, `${name}-booking-btn.png`) })
    console.log(`✓ ${name} booking-btn`)

    // Scroll to show top of #buchen (step 1 + button)
    await page.evaluate(() => {
      const el = document.getElementById('buchen')
      if (el) el.scrollIntoView()
    })
    await page.waitForTimeout(400)
    await page.screenshot({ path: path.join(OUT, `${name}-booking-top.png`) })
    console.log(`✓ ${name} booking-top`)

    await page.close()
  }

  await browser.close()
  console.log('✅ Done')
}

run().catch(e => { console.error(e); process.exit(1) })
