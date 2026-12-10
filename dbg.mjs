import puppeteer from 'puppeteer-core'
import { createServer } from 'vite'

const server = await createServer({ server: { port: 5649 }, middlewareMode: false })
await server.listen()
const url = `http://localhost:${server.config.server.port}/`
const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
})
const page = await browser.newPage()
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
await page.setViewport({ width: 390, height: 844, isMobile: true })
await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 })

await page.waitForFunction(
  () => [...document.querySelectorAll('button')].some((b) => b.textContent.includes('Enter The Surprise')),
  { timeout: 60000 }
)
console.log('--- INTRO TEXT ---')
console.log(await page.evaluate(() => document.body.innerText.slice(0, 500)))

await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('Enter The Surprise'))
  b.click()
})
await new Promise((r) => setTimeout(r, 2600))

const sectionTop = (i) => page.evaluate((idx) => document.querySelectorAll('section')[idx]?.offsetTop ?? 0, i)

// personality: click options, print state after each
await page.evaluate((t) => window.scrollTo(0, t), await sectionTop(0))
await new Promise((r) => setTimeout(r, 600))
for (let i = 0; i < 4; i++) {
  const clicked = await page.evaluate(() => {
    const sec = document.querySelectorAll('section')[0]
    const btn = sec.querySelector('button:not([disabled])')
    if (!btn) return 'NO-BTN'
    btn.click()
    return 'OK'
  })
  await new Promise((r) => setTimeout(r, 2300))
  const state = await page.evaluate(() => {
    const sec = document.querySelectorAll('section')[0]
    return {
      hasConfirmed: sec.innerText.includes('Identity confirmed'),
      btnStates: [...sec.querySelectorAll('button')].map((b) => (b.disabled ? 'disabled' : 'enabled')),
    }
  })
  console.log(`personality click ${i}: ${clicked}`, JSON.stringify(state))
}

await page.evaluate((t) => window.scrollTo(0, t), await sectionTop(3))
await new Promise((r) => setTimeout(r, 700))
for (let i = 0; i < 5; i++) {
  const clicked = await page.evaluate(() => {
    const sec = document.querySelectorAll('section')[3]
    const btn = sec.querySelector('button:not([disabled])')
    if (!btn) return 'NO-BTN'
    btn.click()
    return 'OK'
  })
  await new Promise((r) => setTimeout(r, 2300))
  const state = await page.evaluate(() => {
    const sec = document.querySelectorAll('section')[3]
    return {
      hasScore: sec.innerText.includes('BEST FRIEND SCORE'),
      btnStates: [...sec.querySelectorAll('button')].map((b) => (b.disabled ? 'd' : 'e')).join(''),
    }
  })
  console.log(`quiz click ${i}: ${clicked}`, JSON.stringify(state))
}

console.log('errors', errors)
await browser.close()
await server.close()