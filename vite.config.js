import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { readFileSync } from 'node:fs'
import { pages } from './src/data.js'
const routes = JSON.parse(readFileSync('./vercel.json', 'utf8'))

function redirect(req, res, next) {
  const [path, ...query] = req.url.split('?')
  const rule = routes.redirects.find((r) => r.source === path)
  const dest =
    rule?.destination ||
    (path.endsWith('/') && Object.hasOwn(pages, path.slice(0, -1)) && path.slice(0, -1))
  if (!dest) return next()
  res.writeHead(308, { Location: dest + (query.length ? '?' + query.join('?') : '') })
  res.end()
}
export default defineConfig({
  appType: 'mpa',
  plugins: [
    react(),
    {
      name: 'nursery-pages',
      configureServer(server) {
        server.middlewares.use(redirect)
        server.middlewares.use(async (req, res, next) => {
          const path = req.url.split('?')[0]
          if (!Object.hasOwn(pages, path)) return next()
          try {
            const { render } = await server.ssrLoadModule('/src/render.jsx')
            const template = await server.transformIndexHtml(path, readFileSync('index.html', 'utf8'))
            res.setHeader('Content-Type', 'text/html')
            res.end(render(template, path))
          } catch (e) {
            next(e)
          }
        })
      },
      configurePreviewServer(server) {
        server.middlewares.use(redirect)
        server.middlewares.use((req, res, next) => {
          const path = req.url.split('?')[0]
          const rewrite = routes.rewrites.find((r) => r.source === path)
          if (path === '/') req.url = '/index.html'
          else if (rewrite) req.url = rewrite.destination
          else if (path === '/404.html' || path === '/404') {
            res.writeHead(404, { 'Content-Type': 'text/html' })
            return res.end(readFileSync('dist/404.html'))
          }
          next()
        })
        return () =>
          server.middlewares.use((req, res, next) => {
            if (
              ['/index.html', '/contact.html', '/plants.html', '/googledb95578d337d84d5.html'].includes(
                req.url.split('?')[0],
              )
            )
              return next()
            res.writeHead(404, { 'Content-Type': 'text/html' })
            res.end(readFileSync('dist/404.html'))
          })
      },
    },
  ],
  server: { port: 9145, strictPort: true, host: '127.0.0.1' },
  preview: { port: 9145, strictPort: true, host: '127.0.0.1' },
  build: { ssrManifest: false },
  test: { environment: 'jsdom', globals: true, setupFiles: './src/setupTests.js' },
})
