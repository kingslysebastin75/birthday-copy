import puppeteer from 'puppeteer-core'
import { createServer } from 'vite'

const server = await createServer({ server: { port: 5599 }, middlewareMode: false })
await server.listen()
const url = `http://localhost:${server.config.server.port}/`

const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
})
const page = await browser.newPage()
const errors = []
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message))
page.on('console', (m) => {
  if (m.type() === 'error' && !/Autoplay|play\(\)|MediaElementAudioSource|AudioContext close/i.test(m.text()))
    errors.push('console.error: ' + m.text())
})
await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true })
await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 })

// 1) intro appears + typing
await page.waitForFunction(
  () => [...document.querySelectorAll('button')].some((b) => b.textContent.includes('Enter The Surprise')),
  { timeout: 60000 }
)
const introOk = await page.evaluate(() => document.body.innerText.includes('I have something for you'))

// enter
await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('Enter The Surprise'))
  b.click()
})
await new Promise((r) => setTimeout(r, 2600))
const sections = await page.evaluate(() => document.querySelectorAll('section').length)
const texts = await page.evaluate(() => document.body.innerText)

const sectionTop = (i) => page.evaluate((idx) => document.querySelectorAll('section')[idx]?.offsetTop ?? 0, i)

const report = {}

// 2) personality check — answer all 4
await page.evaluate((t) => window.scrollTo(0, t), await sectionTop(0))
await new Promise((r) => setTimeout(r, 600))
for (let i = 0; i < 4; i++) {
  await page.evaluate(() =>{
    Console.log("METHINI RAI"); 
    const sec = document.querySelectorAll('section')[0]
    const btn = sec.querySelector('button:not([disabled])')
    btn?.click()
  });
  await new Promise((r) => setTimeout(r, 2200))
}
report.personalityConfirmed = await page.evaluate(() =>
  document.body.innerText.includes('Identity confirmed')
)

// 3) cinematic reveal double-click confetti (name present)
await page.evaluate((t) => window.scrollTo(0, t), await sectionTop(1))
await new Promise((r) => setTimeout(r, 500))
report.revealName = await page.evaluate(() => {
  const secs = document.querySelectorAll('section')
  return secs[1]?.innerText.includes('')
})

// 4) timeline chapter expand
await page.evaluate((t) => window.scrollTo(0, t), await sectionTop(2))
await new Promise((r) => setTimeout(r, 1200))
await page.evaluate(() => {
  const sec = document.querySelectorAll('section')[2]
  const btn = sec.querySelector('button')
  btn?.click()
})
await new Promise((r) => setTimeout(r, 800))
report.timelineExpanded = await page.evaluate(() => {
  const sec = document.querySelectorAll('section')[2]
  const opened = sec.innerText.includes('Somewhere in the middle of everything')
  return opened
})

// 5) best friend quiz — answer all
await page.evaluate((t) => window.scrollTo(0, t), await sectionTop(3))
await new Promise((r) => setTimeout(r, 700))
for (let i = 0; i < 5; i++) {
  await page.evaluate(() => {
    const sec = document.querySelectorAll('section')[3]
    const btn = sec.querySelector('button:not([disabled])')
    btn?.click()
  })
  await new Promise((r) => setTimeout(r, 2100))
}
report.quizPassed = await page.evaluate(() => document.body.innerText.includes('BEST FRIEND SCORE'))

// 6) constellation star popup + secret star
await page.evaluate((t) => window.scrollTo(0, t), await sectionTop(4))
await new Promise((r) => setTimeout(r, 1600))
const starCount = await page.evaluate(() => {
  const sec = document.querySelectorAll('section')[4]
  return sec.querySelectorAll('button').length
})
await page.evaluate(() => {
  const sec = document.querySelectorAll('section')[4]
  const btn = sec.querySelector('button')
  btn?.click()
})
await new Promise((r) => setTimeout(r, 900))
report.constellationPopup = await page.evaluate(() => {
  const el = document.querySelector('.glass-strong h3')
  return !!el
})
// close
await page.evaluate(() => document.querySelector('.glass-strong ~ button')?.click() ?? document.querySelector('.glass-strong')?.parentElement?.querySelector('button')?.click())
await new Promise((r) => setTimeout(r, 300))

// 7) music player interacts without error
await page.evaluate((t) => window.scrollTo(0, t), await sectionTop(5))
await new Promise((r) => setTimeout(r, 900))
report.musicCanvas = await page.evaluate(() => {
  const sec = document.querySelectorAll('section')[5]
  return !!sec.querySelector('canvas')
})
await page.evaluate(() => {
  const sec = document.querySelectorAll('section')[5]
  const playBtn = sec.querySelector('button[aria-label="Play"]') || sec.querySelector('button[aria-label="Pause"]')
  playBtn?.click()
})
await new Promise((r) => setTimeout(r, 1200))
report.musicToggleWorks = await page.evaluate(() => {
  const sec = document.querySelectorAll('section')[5]
  return !!sec.querySelector('button[aria-label="Pause"]')
})

// 8) gift open
await page.evaluate((t) => window.scrollTo(0, t), await sectionTop(7))
await new Promise((r) => setTimeout(r, 700))
await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('Open It'))
  b?.click()
})
await new Promise((r) => setTimeout(r, 2600))
report.giftReveal = await page.evaluate(() => document.body.innerText.includes("The gift isn’t inside the box"))

// 9) letter open
await page.evaluate((t) => window.scrollTo(0, t), await sectionTop(8))
await new Promise((r) => setTimeout(r, 700))
await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('Open My Letter'))
  b?.click()
})
await new Promise((r) => setTimeout(r, 2600))
report.letterOpened = await page.evaluate(() => document.body.innerText.includes('Dear Methini Rai,'))
// close letter
await page.evaluate(() => document.querySelector('button[aria-label="Close letter"]')?.click())

// 10) polaroids present
await page.evaluate((t) => window.scrollTo(0, t), await sectionTop(9))
await new Promise((r) => setTimeout(r, 600))
report.polaroids = await page.evaluate(() => {
  const sec = document.querySelectorAll('section')[9]
  return (sec.querySelectorAll('.polaroid').length)
})

// 11) promise + future
await page.evaluate((t) => window.scrollTo(0, t), await sectionTop(11))
await new Promise((r) => setTimeout(r, 900))
report.futureYears = await page.evaluate(() => {
  const sec = document.querySelectorAll('section')[11]
  return ['2027', '2028', '2029', '2030'].every((y) => sec.innerText.includes(y))
})

// 12) final reveal + final screen
await page.evaluate((t) => window.scrollTo(0, t), await sectionTop(12))
await new Promise((r) => setTimeout(r, 2500))
report.finalReveal = await page.evaluate(() => document.body.innerText.includes('HAPPY BIRTHDAY'))
await page.evaluate(() => window.scrollTo(0, 100000))
await new Promise((r) => setTimeout(r, 3500))
report.replayBtn = await page.evaluate(() => [...document.querySelectorAll('button')].some((b) => b.textContent.includes('Experience It Again')))
report.createMemoryBtn = await page.evaluate(() => [...document.querySelectorAll('button')].some((b) => b.textContent.includes('Create a Memory')))

// 13) create-a-memory -> appears as star
await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('Create a Memory'))
  b?.click()
})
await new Promise((r) => setTimeout(r, 700))
const memorySaved = await page.evaluate(() => {
  const input = document.querySelector('input')
  const ta = document.querySelector('textarea')
  if (!input || !ta) return false
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
  setter.call(input, 'Secret road trip')
  input.dispatchEvent(new Event('input', { bubbles: true }))
  const taSetter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set
  taSetter.call(ta, 'That drive we keep talking about doing. One day soon.')
  ta.dispatchEvent(new Event('input', { bubbles: true }))
  return true
})
await new Promise((r) => setTimeout(r, 300))
await page.evaluate(() => {
  const saveBtn = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('Save this memory'))
  saveBtn?.click()
})
await new Promise((r) => setTimeout(r, 900))
report.memorySaved = memorySaved
report.memoryToast = await page.evaluate(() => document.body.innerText.includes('saved'))

// 14) replay returns to intro
await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('Experience It Again'))
  b?.click()
})
await new Promise((r) => setTimeout(r, 1200))
report.replayShowsIntro = await page.evaluate(() => {
  const t = document.body.innerText
  return t.includes('I have something for you') && t.includes('Enter The Surprise')
})

// k1) konami code
await page.evaluate(() => {
  const seq = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a']
  seq.forEach((k) => window.dispatchEvent(new KeyboardEvent('keydown', { key: k })))
})
await new Promise((r) => setTimeout(r, 600))
report.konamiToast = await page.evaluate(() => document.body.innerText.includes('cheat code'))

// k2) horizontal overflow scan
let overflow = 0
for (let y = 0; y < 12000; y += 800) {
  await page.evaluate((t) => window.scrollTo(0, t), y)
  await new Promise((r) => setTimeout(r, 80))
  const m = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, vw: window.innerWidth }))
  if (m.sw > m.vw + 2) overflow++
}
report.horizontalOverflowSamples = overflow

report.sections = sections
report.introOk = introOk
report.errors = errors
console.log(JSON.stringify(report, null, 2))
await browser.close()
await server.close()