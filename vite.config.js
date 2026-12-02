import fs from 'node:fs/promises'
import path from 'node:path'
import { createServer, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Vite has no MIME type for `.apk`, so dev and preview serve the download with
 * an empty Content-Type. Set it here so testing the install locally matches
 * what a correctly configured host sends.
 */
function apkMimeType() {
  const setType = (req, res, next) => {
    if (req.url?.endsWith('.apk')) {
      res.setHeader('Content-Type', 'application/vnd.android.package-archive')
    }
    next()
  }
  // Both hooks treat a returned function as a post-hook to call later, so the
  // bodies must be braced rather than returning `middlewares.use`.
  return {
    name: 'apk-mime-type',
    configureServer(server) {
      server.middlewares.use(setType)
    },
    configurePreviewServer(server) {
      server.middlewares.use(setType)
    },
  }
}

function resolveSiteUrl() {
  const raw =
    process.env.VITE_SITE_URL ||
    process.env.URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : '') ||
    process.env.CF_PAGES_URL ||
    ''
  return raw.trim().replace(/\/+$/, '')
}

/**
 * Pre-renders <App /> into dist/index.html for non-JS crawlers and fast FCP,
 * and injects absolute canonical/OG URLs + sitemap.xml when a site URL is configured.
 */
function seoBuild() {
  let outDir = 'dist'
  let rootDir = process.cwd()

  return {
    name: 'seo-build',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
      rootDir = config.root
    },
    async closeBundle() {
      const distDir = path.resolve(rootDir, outDir)
      const htmlPath = path.join(distDir, 'index.html')
      let html = await fs.readFile(htmlPath, 'utf8')

      // Pre-render App HTML via Vite's SSR loader so crawlers receive full semantic HTML.
      const ssrServer = await createServer({
        root: rootDir,
        server: { middlewareMode: true, hmr: false },
        appType: 'custom',
        logLevel: 'silent',
      })
      try {
        const [{ createElement }, { renderToString }, { default: App }] =
          await Promise.all([
            import('react'),
            import('react-dom/server'),
            ssrServer.ssrLoadModule('/src/App.jsx'),
          ])
        const rendered = renderToString(createElement(App)).replace(
          /^(<link\s+rel="preload"[^>]*\/>)+/,
          '',
        )
        html = html.replace(
          '<div id="root"></div>',
          `<div id="root">${rendered}</div>`,
        )
      } finally {
        await ssrServer.close()
      }

      const siteUrl = resolveSiteUrl()
      if (siteUrl) {
        html = html
          .replace(
            '<!-- __SEO_CANONICAL__ -->',
            `<link rel="canonical" href="${siteUrl}/" />`,
          )
          .replace(
            '<!-- __SEO_OG_URL__ -->',
            `<meta property="og:url" content="${siteUrl}/" />`,
          )
          .replaceAll('content="/og-image.png"', `content="${siteUrl}/og-image.png"`)
          .replaceAll('"image": "/og-image.png"', `"image": "${siteUrl}/og-image.png"`)
          .replaceAll(
            '"downloadUrl": "/downloads/shes-safe.apk"',
            `"url": "${siteUrl}/",\n            "downloadUrl": "${siteUrl}/downloads/shes-safe.apk"`,
          )
          .replaceAll(
            '"softwareHelp": "#get"',
            `"softwareHelp": "${siteUrl}/#get"`,
          )
          .replace(
            '"@type": "WebSite",\n            "name": "She’s Safe",',
            `"@type": "WebSite",\n            "url": "${siteUrl}/",\n            "name": "She’s Safe",`,
          )

        const today = new Date().toISOString().slice(0, 10)
        const sitemap = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          '  <url>',
          `    <loc>${siteUrl}/</loc>`,
          `    <lastmod>${today}</lastmod>`,
          '    <changefreq>weekly</changefreq>',
          '    <priority>1.0</priority>',
          '  </url>',
          '</urlset>',
          '',
        ].join('\n')
        await fs.writeFile(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8')

        const robotsPath = path.join(distDir, 'robots.txt')
        try {
          const robots = await fs.readFile(robotsPath, 'utf8')
          if (!robots.includes('Sitemap:')) {
            await fs.writeFile(
              robotsPath,
              `${robots.trimEnd()}\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
              'utf8',
            )
          }
        } catch {
          // robots.txt not present; skip
        }
      } else {
        html = html
          .replace(/\s*<!-- __SEO_CANONICAL__ -->\r?\n/, '\n')
          .replace(/\s*<!-- __SEO_OG_URL__ -->\r?\n/, '\n')
      }

      await fs.writeFile(htmlPath, html, 'utf8')
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), apkMimeType(), seoBuild()],
})
