const { chromium } = require('playwright')
const path = require('path')
const fs = require('fs')

const URL = 'http://localhost:3000'
const OUT = 'C:/tmp/mobile-audit/after/sections'
fs.mkdirSync(OUT, { recursive: true })

async function scrollAndCapture(page) {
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
  await page.waitForTimeout(1500)
}

async function safeClip(page, el, label, outFile, clipFromBottom = null) {
  try {
    await el.scrollIntoViewIfNeeded()
    await page.waitForTimeout(600)
    if (clipFromBottom !== null) {
      const box = await el.boundingBox()
      const clipH = Math.min(clipFromBottom, box.height)
      const clipY = Math.max(0, box.y + box.height - clipH)
      await page.screenshot({
        path: outFile,
        clip: { x: box.x, y: clipY, width: box.width, height: clipH }
      })
    } else {
      await el.screenshot({ path: outFile })
    }
    console.log(`  ✓ ${label}`)
  } catch (e) {
    console.log(`  ⚠ ${label}: ${e.message}`)
  }
}

async function run() {
  const browser = await chromium.launch()

  for (const [name, w, h] of [['xs', 320, 568], ['sm', 375, 812]]) {
    console.log(`\n📱 ${name} (${w}×${h})`)
    const page = await browser.newPage({ viewport: { width: w, height: h } })
    await page.goto(URL, { waitUntil: 'networkidle', timeout: 30000 })
    await scrollAndCapture(page)

    // WhyUs — 3rd section in main
    const sections = await page.$$('main section')
    if (sections[2]) {
      await safeClip(page, sections[2], 'whyus', path.join(OUT, `${name}-whyus.png`))
    }

    // Booking — full section
    const bookingEl = await page.$('#buchen')
    if (bookingEl) {
      await safeClip(page, bookingEl, 'booking-bottom (last 250px)', path.join(OUT, `${name}-booking-bottom.png`), 250)
    }

    // Contact — top 320px (CTA area)
    const contactEl = await page.$('#kontakt')
    if (contactEl) {
      await contactEl.scrollIntoViewIfNeeded()
      await page.waitForTimeout(600)
      const box = await contactEl.boundingBox()
      const clipH = Math.min(320, box.height)
      await page.screenshot({
        path: path.join(OUT, `${name}-contact-cta.png`),
        clip: { x: Math.max(0, box.x), y: Math.max(0, box.y), width: box.width, height: clipH }
      }).then(() => console.log('  ✓ contact-cta')).catch(e => console.log('  ⚠ contact-cta:', e.message))
    }

    await page.close()
  }

  await browser.close()
  console.log('\n✅ Fertig')
}

run().catch(err => { console.error(err); process.exit(1) })
