import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'

const productionUrl = 'https://bitcoin.natefinck.com/'
const dist = new URL('../dist/', import.meta.url)

test('the built homepage contains production metadata and references built assets', async () => {
  const html = await readFile(new URL('index.html', dist), 'utf8')
  assert.match(html, /<title>Bitcoin, made approachable<\/title>/)
  assert.match(html, /name="description"\s+content="[^"]+"/)
  assert.ok(html.includes(`rel="canonical" href="${productionUrl}"`))
  assert.ok(html.includes(`property="og:url" content="${productionUrl}"`))
  assert.match(html, /name="twitter:card" content="summary_large_image"/)

  const script = html.match(/type="module"[^>]*src="\/(assets\/[^"]+)"/)?.[1]
  const stylesheet = html.match(/rel="stylesheet"[^>]*href="\/(assets\/[^"]+)"/)?.[1]
  const favicon = html.match(/rel="icon"[^>]*href="\/([^"]+)"/)?.[1]
  const touchIcon = html.match(/rel="apple-touch-icon" sizes="180x180" href="\/([^"]+)"/)?.[1]
  const socialImage = html.match(/property="og:image" content="([^"]+)"/)?.[1]
  assert.ok(script && stylesheet && favicon && touchIcon && socialImage?.startsWith(productionUrl))
  for (const path of [script, stylesheet, favicon, touchIcon, socialImage.slice(productionUrl.length)]) {
    assert.ok((await readFile(new URL(path, dist))).length > 0, path)
  }
})

test('robots.txt points to a sitemap listing the canonical homepage', async () => {
  const robots = await readFile(new URL('robots.txt', dist), 'utf8')
  const sitemap = await readFile(new URL('sitemap.xml', dist), 'utf8')
  assert.ok(robots.includes(`Sitemap: ${productionUrl}sitemap.xml`))
  assert.ok(sitemap.includes(`<loc>${productionUrl}</loc>`))
})
