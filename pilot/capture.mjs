// Run from the repository root: node pilot/capture.mjs /path/to/playwright-runtime
// The runtime directory must contain node_modules/playwright-core. No app server is needed.
import { readFile, writeFile, access } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { createHash } from 'node:crypto'
import { platform, release } from 'node:os'

const runtime = process.argv[2]
if (!runtime) throw new Error('Provide the directory containing playwright-core')
const { chromium } = await import(pathToFileURL(resolve(runtime, 'node_modules/playwright-core/index.mjs')))
const root = process.cwd()
const targets = [
  ['baseline', 'pilot/baseline.html', 'pilot/evidence/baseline-pilot-1280x900.png'],
  ['a', 'pilot/runs/a/revision.html', 'pilot/evidence/revision-a-1280x900.png'],
  ['b', 'pilot/runs/b/revision.html', 'pilot/evidence/revision-b-1280x900.png'],
]
for (const [, input, output] of targets) {
  await access(resolve(root, input))
  try {
    await access(resolve(root, output))
    throw new Error(`Refusing to overwrite evidence: ${output}`)
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
}
const browser = await chromium.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
})
const records = {
  capturedAtUtc: new Date().toISOString(),
  browser: await browser.version(),
  automation: JSON.parse(await readFile(resolve(runtime, 'node_modules/playwright-core/package.json'))).version,
  os: `${platform()} ${release()}`,
  viewport: { width: 1280, height: 900 },
  deviceScaleFactor: 1,
  zoom: '100% (fresh browser context)',
  scroll: { x: 0, y: 0 },
  pages: [],
}
try {
  for (const [condition, input, output] of targets) {
    const context = await browser.newContext({
      viewport: records.viewport, deviceScaleFactor: 1, colorScheme: 'light',
      locale: 'en-GB', timezoneId: 'Europe/Stockholm',
    })
    const page = await context.newPage()
    const errors = []
    const externalRequests = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('request', request => {
      if (/^https?:/.test(request.url())) externalRequests.push(request.url())
    })
    await page.goto(pathToFileURL(resolve(root, input)).href)
    await page.evaluate(() => document.fonts.ready)
    await page.evaluate(() => window.scrollTo(0, 0))
    const inspection = await page.evaluate(() => {
      const describe = element => {
        const css = getComputedStyle(element)
        const box = element.getBoundingClientRect()
        return {
          tag: element.tagName.toLowerCase(), id: element.id, class: element.className,
          text: element.innerText.trim(), display: css.display,
          fontFamily: css.fontFamily, fontSize: css.fontSize, fontWeight: css.fontWeight,
          color: css.color, background: css.backgroundColor, borderRadius: css.borderRadius,
          box: { x: box.x, y: box.y, width: box.width, height: box.height, bottom: box.bottom },
        }
      }
      return {
        title: document.title,
        bodyText: document.body.innerText,
        bodyStyle: {
          fontFamily: getComputedStyle(document.body).fontFamily,
          color: getComputedStyle(document.body).color,
          background: getComputedStyle(document.body).backgroundColor,
        },
        documentHeight: document.documentElement.scrollHeight,
        documentWidth: document.documentElement.scrollWidth,
        headings: [...document.querySelectorAll('h1,h2,h3')].map(describe),
        articles: [...document.querySelectorAll('article')].map(describe),
        tableRows: [...document.querySelectorAll('tr')].map(describe),
        sections: [...document.querySelectorAll('section,header,footer')].map(describe),
        links: [...document.querySelectorAll('a')].map(element => ({
          ...describe(element), href: element.getAttribute('href'),
        })),
      }
    })
    await page.screenshot({ path: resolve(root, output), fullPage: false })
    const sha256 = bytes => createHash('sha256').update(bytes).digest('hex')
    records.pages.push({
      condition, input, screenshot: output,
      sourceSha256: sha256(await readFile(resolve(root, input))),
      screenshotSha256: sha256(await readFile(resolve(root, output))),
      errors, externalRequests, ...inspection,
    })
    await context.close()
  }
} finally {
  await browser.close()
}
await writeFile(resolve(root, 'pilot/evidence/render-inspection.json'), JSON.stringify(records, null, 2) + '\n')
console.log(JSON.stringify(records.pages.map(page => ({
  condition: page.condition, screenshot: page.screenshot,
  documentHeight: page.documentHeight, articles: page.articles.length,
  tableRows: page.tableRows.length, errors: page.errors,
})), null, 2))
