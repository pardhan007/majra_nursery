import { readFile, writeFile } from 'node:fs/promises'
import { render } from '../dist-ssr/render.js'
import { pages, origin } from '../src/data.js'

const html = await readFile('dist/index.html', 'utf8')
if (!html.includes('<!--content-->') || !html.includes('<!--metadata-->'))
  throw Error('Missing HTML template markers')
for (const path of [...Object.keys(pages), '/404']) {
  await writeFile('dist' + (path === '/' ? '/index' : path) + '.html', render(html, path))
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(pages)
  .map((path) => '  <url><loc>' + origin + path + '</loc></url>')
  .join('\n')}
</urlset>
`
await writeFile('dist/sitemap.xml', sitemap)
await writeFile(
  'dist/robots.txt',
  `User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`,
)
