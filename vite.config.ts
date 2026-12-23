import { fileURLToPath, URL } from 'node:url'

import { defineConfig, type Plugin, type PreviewServer, type ViteDevServer } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

/* Las páginas estáticas que viven en public/<carpeta>/index.html (como
   /automatizacion-reformas/) no las sirve Vite en su URL limpia: cae al fallback
   SPA y devuelve la app Vue. Este middleware reescribe la URL a su index.html
   real antes de que se resuelva el fallback. */
const STATIC_DIR_INDEX = /^\/automatizacion-reformas\/?(\?.*)?$/

export function rewriteStaticDirectoryIndex(url: string | undefined): string | undefined {
  if (!url || !STATIC_DIR_INDEX.test(url)) return url
  const query = url.includes('?') ? url.slice(url.indexOf('?')) : ''
  return `/automatizacion-reformas/index.html${query}`
}

function staticDirectoryIndex(): Plugin {
  const middleware = (req: { url?: string }, _res: unknown, next: () => void) => {
    req.url = rewriteStaticDirectoryIndex(req.url)
    next()
  }
  return {
    name: 'static-directory-index',
    configureServer(server: ViteDevServer) {
      server.middlewares.use(middleware)
    },
    configurePreviewServer(server: PreviewServer) {
      server.middlewares.use(middleware)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    staticDirectoryIndex(),
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
