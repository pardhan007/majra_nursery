import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { preview } from 'vite'
import { JSDOM } from 'jsdom'
import { pages, business, origin } from '../src/data.js'

assert.equal(origin, 'https://majra-nursery.vercel.app')
const live = process.argv.includes('--live')
const server = live
  ? null
  : await preview({ preview: { host: '127.0.0.1', port: 0, strictPort: false, open: false } })
const base = live ? origin : 'http://127.0.0.1:' + server.httpServer.address().port
async function get(path, status = 200) {
  const response = await fetch(base + path, { redirect: 'manual' })
  assert.equal(response.status, status, path + ' returned ' + response.status)
  if (status === 200)
    assert.doesNotMatch(response.headers.get('x-robots-tag') || '', /noindex|none/i, path)
  return response
}
const body = async (path, status) => (await get(path, status)).text()
const paths = Object.keys(pages)
const assets = new Set(),
  titles = new Set(),
  descriptions = new Set()
const docs = new Map()
try {
  const robots = await body('/robots.txt')
  assert.match(robots, /User-agent:\s*\*/)
  assert.doesNotMatch(robots, /Disallow:[ \t]*\//i)
  assert.ok(robots.includes('Sitemap: ' + origin + '/sitemap.xml'))
  const xml = new JSDOM(await body('/sitemap.xml'), { contentType: 'text/xml' }).window.document
  assert.equal(xml.documentElement.namespaceURI, 'http://www.sitemaps.org/schemas/sitemap/0.9')
  assert.deepEqual(
    [...xml.querySelectorAll('urlset > url > loc')].map((el) => el.textContent).sort(),
    paths.map((p) => origin + p).sort(),
  )
  const verification = '/googledb95578d337d84d5.html'
  assert.equal(
    (await body(verification)).trim(),
    (await readFile('public' + verification, 'utf8')).trim(),
  )
  for (const path of paths) {
    const raw = await body(path)
    assert.doesNotMatch(
      raw,
      /localhost|127\.0\.0\.1|lorem ipsum|example\.com|\bTODO\b|coming soon|\[verified/i,
    )
    const d = new JSDOM(raw, { url: origin + path }).window.document
    docs.set(path, d)
    function one(selector) {
      const nodes = d.querySelectorAll(selector)
      assert.equal(nodes.length, 1, path + ' expected one ' + selector)
      return nodes[0]
    }
    const title = one('title').textContent.trim()
    const description = one('meta[name=description]').content.trim()
    assert.ok(
      title && description && !titles.has(title) && !descriptions.has(description),
      path + ' missing or duplicate metadata',
    )
    titles.add(title)
    descriptions.add(description)
    assert.equal(one('link[rel=canonical]').getAttribute('href'), origin + path)
    assert.equal(one('meta[property="og:url"]').content, origin + path)
    for (const m of d.querySelectorAll('meta[name="robots" i],meta[name="googlebot" i]'))
      assert.doesNotMatch(m.content, /noindex|none|nofollow/i)
    assert.ok(one('h1').textContent.trim())
    assert.match(d.body.textContent, /Majra Nursery/)
    if (path === '/') assert.match(one('h1').textContent, /Majra Nursery/)
    const graph = JSON.parse(one('script[type="application/ld+json"]').textContent)['@graph']
    const store = graph.find((v) => v['@type'] === 'GardenStore')
    assert.equal(store['@id'], origin + '/#nursery')
    assert.equal(store.telephone, business.phone)
    assert.equal(store.hasMap, business.mapsUrl)
    assert.equal(store.geo.latitude, business.latitude)
    assert.equal(store.geo.longitude, business.longitude)
    const maps = d.querySelectorAll('a[href^="https://maps.app.goo.gl/"]')
    if (path === '/contact') assert.ok(maps.length, 'Missing Google Maps link')
    for (const link of maps) assert.equal(link.href, business.mapsUrl)
    const routes = d.querySelectorAll('a[href^="https://www.google.com/maps/dir/"]')
    assert.ok(routes.length, path + ' missing directions')
    for (const link of routes) {
      assert.equal(new URL(link.href).searchParams.get('destination'), business.latitude + ',' + business.longitude)
    }
    assert.ok(graph.some((v) => v.url === origin + path && v.about?.['@id'] === store['@id']))
    for (const img of d.querySelectorAll('img,source')) {
      if (img.tagName === 'IMG') assert.ok(img.hasAttribute('alt') && img.width && img.height, img.src)
      for (const variant of img.srcset.split(',').filter(Boolean))
        assets.add(variant.trim().split(' ')[0])
    }
    for (const el of d.querySelectorAll(
      'img,script[src],link:not([rel=canonical]),meta[property="og:image"],meta[name="twitter:image"]',
    )) {
      const url = new URL(el.src || el.href || el.content, origin)
      assert.equal(url.origin, origin)
      assets.add(url.pathname)
    }
    console.log('HTML & schema OK', path)
  }
  for (const [path, d] of docs)
    for (const a of d.querySelectorAll('a[href]')) {
      const u = new URL(a.href)
      if (u.protocol === 'tel:') assert.equal(u.pathname, business.phone)
      if (u.hostname === 'wa.me') assert.equal(u.pathname, '/' + business.phone.slice(1))
      if (u.origin !== origin) continue
      if (u.pathname.startsWith('/images/')) assets.add(u.pathname)
      else {
        const target = docs.get(u.pathname)
        assert.ok(target, path + ' unknown internal URL ' + a.href)
        if (u.hash) assert.ok(target.getElementById(decodeURIComponent(u.hash.slice(1))), a.href)
      }
    }
  for (const asset of assets) {
    const response = await get(asset)
    assert.doesNotMatch(response.headers.get('content-type') || '', /text\/html/, asset)
    await response.body.cancel()
  }
  for (const path of paths) {
    for (const from of path === '/' ? ['/index.html'] : [path + '/', path + '.html']) {
      const r = await get(from, 308)
      assert.equal(new URL(r.headers.get('location'), base).href, base + path)
    }
  }
  const missing = await body('/nursery-qa-missing-url', 404)
  assert.match(missing, /Page not found/i)
  console.log(
    'PASS',
    base,
    assets.size,
    'assets, internal links, contacts, redirects, 404, sitemap, robots and Google verification',
  )
} finally {
  if (server) await server.close()
}
