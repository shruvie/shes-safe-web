import { defineConfig } from 'vite'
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

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), apkMimeType()],
})
